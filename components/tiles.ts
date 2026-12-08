import * as THREE from 'three';

/*
 * Zoom-dependent map detail ("clipmaps").
 *
 * Every map layer keeps a few square windows of Web Mercator tiles around the
 * point the camera looks at: the finest at the zoom the screen needs, then
 * 4x coarser ones around it. Each window is drawn into a canvas texture. The
 * shader works in geographic coordinates, so this works on every projection
 * and every 3D shape.
 */

export const TILE = 256;

export interface TileSource {
  url: (z: number, x: number, y: number) => string;
  minZoom: number;   // dynamic levels below this zoom stay off
  maxZoom: number;
  /** Return false for "no data" placeholder images so a coarser tile is used instead. */
  validate?: (img: HTMLImageElement, z: number) => boolean;
  /** Draw a tile instead of downloading it (return null to download the url as usual). */
  render?: (z: number, x: number, y: number) => HTMLCanvasElement | null;
}

/* ------------------------------------------------------------------ */
/* Shared loader: cache, priority queue, limited parallel requests      */
/* ------------------------------------------------------------------ */

type Callback = (img: HTMLImageElement | null) => void;
interface Job { url: string; priority: number; cbs: Callback[]; validate?: TileSource['validate']; z: number }

class TileLoader {
  private cache = new Map<string, HTMLImageElement>();
  private failed = new Map<string, number>(); // url -> when it failed; tried again after a minute
  private pending = new Map<string, Job>();
  private queue: Job[] = [];
  private active = 0;
  private maxActive = 18;
  private maxCache = 1200;
  private checkCanvas: HTMLCanvasElement | null = null;

  get busy() { return this.active + this.queue.length; }

  /** A loaded image from the cache, without requesting it. */
  peek(url: string) { return this.cache.get(url) ?? null; }

  request(url: string, z: number, priority: number, cb: Callback, validate?: TileSource['validate']) {
    const hit = this.cache.get(url);
    if (hit) { this.cache.delete(url); this.cache.set(url, hit); cb(hit); return; }
    const failedAt = this.failed.get(url);
    if (failedAt !== undefined && performance.now() - failedAt < 60_000) { cb(null); return; }
    this.failed.delete(url);
    const job = this.pending.get(url);
    if (job) { job.cbs.push(cb); job.priority = Math.min(job.priority, priority); return; }
    const j: Job = { url, priority, cbs: [cb], validate, z };
    this.pending.set(url, j);
    this.queue.push(j);
    this.pump();
  }

  /** Drop queued (not yet started) requests nobody needs any more. */
  prune(wanted: (url: string) => boolean) {
    this.queue = this.queue.filter((j) => {
      if (wanted(j.url)) return true;
      this.pending.delete(j.url);
      return false;
    });
  }

  isPlaceholder(img: HTMLImageElement) {
    // Esri's "map data not yet available" tiles are flat light grey with text
    if (!this.checkCanvas) { this.checkCanvas = document.createElement('canvas'); this.checkCanvas.width = 16; this.checkCanvas.height = 16; }
    const ctx = this.checkCanvas.getContext('2d', { willReadFrequently: true })!;
    ctx.clearRect(0, 0, 16, 16);
    ctx.drawImage(img, 0, 0, 16, 16);
    const d = ctx.getImageData(0, 0, 16, 16).data;
    let grey = 0;
    for (let i = 0; i < d.length; i += 4) {
      const r = d[i], g = d[i + 1], b = d[i + 2];
      if (Math.abs(r - g) < 8 && Math.abs(g - b) < 8 && r > 185 && r < 240) grey++;
    }
    return grey > 200;
  }

  private pump() {
    if (this.queue.length > 1) this.queue.sort((a, b) => a.priority - b.priority);
    while (this.active < this.maxActive && this.queue.length) {
      const job = this.queue.shift()!;
      this.active++;
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.decoding = 'async';
      let done = false;
      const finish = (ok: boolean) => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        this.active--;
        this.pending.delete(job.url);
        if (ok && job.validate && !job.validate(img, job.z)) ok = false;
        if (ok) {
          this.cache.set(job.url, img);
          if (this.cache.size > this.maxCache) this.cache.delete(this.cache.keys().next().value as string);
        } else {
          this.failed.set(job.url, performance.now());
        }
        job.cbs.forEach((cb) => cb(ok ? img : null));
        this.pump();
      };
      const timer = setTimeout(() => finish(false), 15000);
      img.onload = () => finish(true);
      img.onerror = () => finish(false);
      img.src = job.url;
    }
  }
}

export const tileLoader = new TileLoader();
export const esriPlaceholderCheck = (img: HTMLImageElement, z: number) => z < 9 || !tileLoader.isPlaceholder(img);

/* ------------------------------------------------------------------ */
/* One window of tiles                                                  */
/* ------------------------------------------------------------------ */

export interface LevelSpec {
  N: number;          // window size in tiles (canvas = N * 256 px)
  dz?: number;        // dynamic: zoom = wanted zoom + dz
  fixedZ?: number;    // fixed: always this zoom (must cover the whole world: 2^z <= N)
}

const spareCanvases = new Map<number, HTMLCanvasElement[]>();
const takeCanvas = (size: number) => {
  const list = spareCanvases.get(size);
  const c = list && list.pop();
  if (c) return c;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  return canvas;
};
const giveCanvas = (c: HTMLCanvasElement) => {
  const list = spareCanvases.get(c.width) || [];
  if (list.length < 2) list.push(c);
  spareCanvases.set(c.width, list);
};

class ClipLevel {
  canvas: HTMLCanvasElement | null = null;
  texture: THREE.CanvasTexture | null = null;
  z = -1;
  ox = 0;
  oy = 0;
  w = 0;
  active = false;
  dirty = false;
  lastUpload = 0;
  gen = 0;
  wanted = new Set<string>();
  // shader uniforms (the same objects for the layer's whole life)
  uTex: { value: THREE.Texture };
  uL = { value: new THREE.Vector4() };   // scale, offX, offY, window size
  uLn = { value: new THREE.Vector4() };  // n (tiles at this zoom), N, active, zoom

  constructor(public spec: LevelSpec, private isData: boolean, emptyTexture: THREE.Texture) {
    this.uTex = { value: emptyTexture };
  }

  ensureTexture() {
    if (this.texture && this.canvas) return;
    this.canvas = takeCanvas(this.spec.N * TILE);
    this.canvas.getContext('2d')!.clearRect(0, 0, this.canvas.width, this.canvas.height);
    const t = new THREE.CanvasTexture(this.canvas);
    t.colorSpace = this.isData ? THREE.NoColorSpace : THREE.SRGBColorSpace;
    t.wrapS = THREE.ClampToEdgeWrapping;
    t.wrapT = THREE.ClampToEdgeWrapping;
    t.minFilter = THREE.LinearMipmapLinearFilter;
    t.magFilter = THREE.LinearFilter;
    t.anisotropy = 8;
    this.texture = t;
  }

  dispose(emptyTexture: THREE.Texture) {
    this.texture?.dispose();
    if (this.canvas) giveCanvas(this.canvas);
    this.texture = null;
    this.canvas = null;
    this.uTex.value = emptyTexture;
    this.uLn.value.z = 0;
    this.active = false;
    this.gen++;
    this.wanted.clear();
  }
}

/* ------------------------------------------------------------------ */
/* A map layer: several windows, coarse to fine                         */
/* ------------------------------------------------------------------ */

const allLayers = new Set<ClipLayer>();

export class ClipLayer {
  levels: ClipLevel[];
  source: TileSource | null = null;
  enabled = false;
  private empty: THREE.Texture;

  constructor(public specs: LevelSpec[], public isData: boolean) {
    this.empty = new THREE.DataTexture(new Uint8Array([0, 0, 0, 0]), 1, 1);
    this.empty.needsUpdate = true;
    this.levels = specs.map((spec) => new ClipLevel(spec, isData, this.empty));
    allLayers.add(this);
  }

  setSource(source: TileSource | null) {
    this.source = source;
    this.enabled = !!source;
    this.levels.forEach((l) => l.dispose(this.empty));
    pruneLoader();
  }

  /** Move the windows to follow the view. centreFor(z): Web Mercator 0..1 (v from the top) of the area that needs zoom z. */
  update(centreFor: (z: number) => [number, number], zWanted: number) {
    const src = this.source;
    if (!src) return;
    this.levels.forEach((level, k) => {
      const spec = level.spec;
      let z: number;
      if (spec.fixedZ !== undefined) {
        if (spec.fixedZ < src.minZoom) return; // e.g. Satellite: Blue Marble covers the zoomed-out view
        z = Math.min(spec.fixedZ, src.maxZoom);
      } else {
        z = Math.min(src.maxZoom, Math.floor(zWanted) + (spec.dz ?? 0));
        if (z < src.minZoom || z < 0) {
          if (level.active) { level.active = false; level.gen++; level.wanted.clear(); level.uLn.value.z = 0; }
          return;
        }
      }
      const n = 2 ** z;
      const N = spec.N;
      const [cu, cv] = centreFor(z);
      let ox = 0, oy = 0, w = n;
      if (n > N) {
        w = N;
        // keep the window if the view is still near its middle (avoids constant redraws)
        if (level.active && level.z === z) {
          let dx = cu * n - (level.ox + N / 2);
          dx -= n * Math.round(dx / n);
          const dy = cv * n - (level.oy + N / 2);
          const edgeY = (level.oy === 0 && dy < 0) || (level.oy === n - N && dy > 0);
          if (Math.abs(dx) < N * 0.2 && (Math.abs(dy) < N * 0.2 || edgeY)) return;
        }
        ox = Math.floor(cu * n - N / 2 + 0.5);
        ox = ((ox % n) + n) % n;
        oy = Math.min(Math.max(Math.round(cv * n - N / 2), 0), n - N);
      } else if (level.active && level.z === z) {
        return;
      }
      this.relayout(level, k, z, ox, oy, w);
    });
  }

  private relayout(level: ClipLevel, k: number, z: number, ox: number, oy: number, w: number) {
    const src = this.source!;
    const wasActive = level.active && !!level.canvas;
    level.ensureTexture();
    const size = level.canvas!.width;
    const fresh = takeCanvas(size);
    const ctx = fresh.getContext('2d')!;
    ctx.clearRect(0, 0, size, size);
    ctx.imageSmoothingEnabled = true;

    // Re-use what the old window showed (scaled) until the new tiles arrive
    if (wasActive) {
      const s = 2 ** (z - level.z);
      const n = 2 ** z;
      let dx = level.ox * s - ox;
      dx -= n * Math.round(dx / n);
      const dy = level.oy * s - oy;
      const span = level.w * TILE;
      for (const wrap of [0, -n, n]) {
        const px = (dx + wrap) * TILE;
        if (px + span * s < 0 || px > size) continue;
        ctx.drawImage(level.canvas!, 0, 0, span, span, px, dy * TILE, span * s, span * s);
      }
    }
    giveCanvas(level.canvas!);
    level.canvas = fresh;
    level.texture!.image = fresh;
    level.z = z;
    level.ox = ox;
    level.oy = oy;
    level.w = w;
    level.active = true;
    level.dirty = true;
    level.lastUpload = 0;
    const gen = ++level.gen;
    level.uLn.value.set(2 ** z, level.spec.N, 1, z);
    level.uTex.value = level.texture!;

    // Request tiles, middle first, fine levels before coarse ones
    const n = 2 ** z;
    const jobs: { tx: number; ty: number; d: number }[] = [];
    for (let ty = 0; ty < w; ty++) for (let tx = 0; tx < w; tx++) {
      jobs.push({ tx, ty, d: Math.hypot(tx - w / 2 + 0.5, ty - w / 2 + 0.5) });
    }
    jobs.sort((a, b) => a.d - b.d);
    level.wanted.clear();
    const fixedBonus = level.spec.fixedZ !== undefined ? -500 : 0; // world overview first
    for (const j of jobs) {
      const X = (ox + j.tx) % n;
      const Y = oy + j.ty;
      const drawn = src.render ? src.render(z, X, Y) : null;
      if (drawn) {
        const c = level.canvas!.getContext('2d')!;
        c.clearRect(j.tx * TILE, j.ty * TILE, TILE, TILE);
        c.drawImage(drawn, j.tx * TILE, j.ty * TILE, TILE, TILE);
        level.dirty = true;
        continue;
      }
      const url = src.url(z, X, Y);
      level.wanted.add(url);
      tileLoader.request(url, z, fixedBonus + k * 100 + j.d, (img) => {
        if (level.gen !== gen) return;
        if (!level.canvas) return;
        const c = level.canvas.getContext('2d')!;
        if (!img) {
          // tile failed: stretch the nearest coarser tile we already have, rather than leave a hole
          for (let up = 1; up <= 6 && z - up >= 0; up++) {
            const pz = z - up, s = 2 ** up;
            const parent = tileLoader.peek(src.url(pz, Math.floor(X / s), Math.floor(Y / s)));
            if (!parent) continue;
            const sub = TILE / s;
            c.clearRect(j.tx * TILE, j.ty * TILE, TILE, TILE);
            c.drawImage(parent, (X % s) * sub, (Y % s) * sub, sub, sub, j.tx * TILE, j.ty * TILE, TILE, TILE);
            level.dirty = true;
            break;
          }
          return;
        }
        c.clearRect(j.tx * TILE, j.ty * TILE, TILE, TILE);
        c.drawImage(img, j.tx * TILE, j.ty * TILE, TILE, TILE);
        level.dirty = true;
      }, src.validate);
    }
    pruneLoader();
  }

  /** Per frame: shader uniforms relative to the shared reference grid, and texture uploads. */
  sync(zRef: number, oRefX: number, oRefY: number, now: number) {
    for (const level of this.levels) {
      if (!level.active) { level.uLn.value.z = 0; continue; }
      const n = 2 ** level.z;
      const scale = 2 ** (level.z - zRef);
      let offX = oRefX * scale - level.ox;
      offX -= n * Math.round(offX / n);
      level.uL.value.set(scale, offX, oRefY * scale - level.oy, level.w);
      if (level.dirty && level.texture && now - level.lastUpload > 140) {
        level.texture.needsUpdate = true;
        level.dirty = false;
        level.lastUpload = now;
      }
    }
  }

  wants(url: string) {
    return this.levels.some((l) => l.wanted.has(url));
  }

  dispose() {
    this.levels.forEach((l) => l.dispose(this.empty));
    allLayers.delete(this);
  }
}

function pruneLoader() {
  tileLoader.prune((url) => {
    for (const layer of allLayers) if (layer.wants(url)) return true;
    return false;
  });
}

/* ------------------------------------------------------------------ */
/* GLSL helpers matching the uniforms above                             */
/* ------------------------------------------------------------------ */

export const clipGlsl = /* glsl */ `
  // Sample one tile window. tRef: position in reference tile units.
  // Returns the colour; w = how much to trust it (inside the window, tile loaded, away from the edge).
  vec4 clipSample(sampler2D tex, vec2 tRef, vec2 dRx, vec2 dRy, vec4 L, vec4 Ln, out float w, out float inside) {
    w = 0.0; inside = 0.0;
    if (Ln.z < 0.5) return vec4(0.0);
    vec2 t = tRef * L.x + L.yz;
    float n = Ln.x;
    float N = Ln.y;
    float ww = L.w;
    t.x -= n * floor(t.x / n);
    if (t.x >= ww || t.y < 0.0 || t.y >= ww) return vec4(0.0);
    vec2 uv = vec2(t.x / N, 1.0 - t.y / N);
    vec4 c = textureGrad(tex, uv, dRx * (L.x / N), dRy * (L.x / N));
    inside = ww < n ? clamp(min(min(t.x, ww - t.x), min(t.y, ww - t.y)) * 2.0, 0.0, 1.0) : 1.0;
    w = c.a * inside;
    return c;
  }

  // Same, for the vertex shader (no derivatives): fixed mip level
  vec4 clipSampleLod(sampler2D tex, vec2 tRef, vec4 L, vec4 Ln, float lod, out float w) {
    w = 0.0;
    if (Ln.z < 0.5) return vec4(0.0);
    vec2 t = tRef * L.x + L.yz;
    float n = Ln.x;
    float N = Ln.y;
    float ww = L.w;
    t.x -= n * floor(t.x / n);
    if (t.x >= ww || t.y < 0.0 || t.y >= ww) return vec4(0.0);
    vec4 c = textureLod(tex, vec2(t.x / N, 1.0 - t.y / N), lod);
    w = c.a;
    return c;
  }
`;

/* ------------------------------------------------------------------ */
/* Ground height on the CPU (keeps the camera above mountains)          */
/* ------------------------------------------------------------------ */

const pixelCache = new Map<string, Uint8ClampedArray>();
let pixelCanvas: HTMLCanvasElement | null = null;

/** Height in metres at a place, from the finest Terrarium tile already loaded; null if none. */
export function groundHeight(source: TileSource, lonDeg: number, latDeg: number): number | null {
  const lat = Math.max(Math.min(latDeg, 85), -85) * Math.PI / 180;
  const u = ((lonDeg + 180) / 360) % 1;
  const v = (1 - Math.log(Math.tan(Math.PI / 4 + lat / 2)) / Math.PI) / 2;
  for (let z = source.maxZoom; z >= 0; z--) {
    const n = 2 ** z;
    const x = Math.floor(((u % 1) + 1) % 1 * n), y = Math.floor(v * n);
    const url = source.url(z, x, y);
    let data = pixelCache.get(url);
    if (!data) {
      const img = tileLoader.peek(url);
      if (!img) continue;
      if (!pixelCanvas) { pixelCanvas = document.createElement('canvas'); pixelCanvas.width = TILE; pixelCanvas.height = TILE; }
      const ctx = pixelCanvas.getContext('2d', { willReadFrequently: true })!;
      ctx.clearRect(0, 0, TILE, TILE);
      ctx.drawImage(img, 0, 0, TILE, TILE);
      data = ctx.getImageData(0, 0, TILE, TILE).data;
      pixelCache.set(url, data);
      if (pixelCache.size > 48) pixelCache.delete(pixelCache.keys().next().value as string);
    }
    const px = Math.min(TILE - 1, Math.floor((u * n - x) * TILE));
    const py = Math.min(TILE - 1, Math.floor((v * n - y) * TILE));
    const i = (py * TILE + px) * 4;
    return data[i] * 256 + data[i + 1] + data[i + 2] / 256 - 32768;
  }
  return null;
}
