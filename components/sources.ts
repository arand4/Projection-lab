import { MapLayer, OverlayLayer } from '../types';
import { TileSource, esriPlaceholderCheck } from './tiles';

/* All map tile sources. None of them needs an API key. */

const ESRI = 'https://server.arcgisonline.com/ArcGIS/rest/services';
const GIBS = 'https://gibs.earthdata.nasa.gov/wmts/epsg3857/best';
const abc = (x: number, y: number) => 'abc'[(x + y) % 3];

/** Yesterday's date (NASA daily imagery is complete by then). */
export const viirsDate = () => {
  const date = new Date();
  date.setDate(date.getDate() - 1);
  return date.toISOString().split('T')[0];
};

export interface BaseMap {
  name: string;
  source: TileSource;
  /** Whole-world picture used when zoomed out (equirectangular). */
  staticUrl?: string;
  imagery: boolean;
  thumb: string;
}

export const BASE_MAPS: Record<MapLayer, BaseMap> = {
  BLUE_MARBLE: {
    name: 'Satellite',
    // Blue Marble for the whole Earth, Esri World Imagery (to ~30 cm) when zoomed in
    staticUrl: `${import.meta.env.BASE_URL}blue-marble.jpg`,
    source: { url: (z, x, y) => `${ESRI}/World_Imagery/MapServer/tile/${z}/${y}/${x}`, minZoom: 5, maxZoom: 19, validate: esriPlaceholderCheck },
    imagery: true,
    thumb: `${import.meta.env.BASE_URL}blue-marble.jpg`,
  },
  NASA_VIIRS: {
    name: 'NASA daily',
    source: { url: (z, x, y) => `${GIBS}/VIIRS_NOAA20_CorrectedReflectance_TrueColor/default/${viirsDate()}/GoogleMapsCompatible_Level9/${z}/${y}/${x}.jpg`, minZoom: 0, maxZoom: 9 },
    imagery: true,
    thumb: `${GIBS}/VIIRS_NOAA20_CorrectedReflectance_TrueColor/default/${viirsDate()}/GoogleMapsCompatible_Level9/0/0/0.jpg`,
  },
  SENTINEL2: {
    name: 'Sentinel-2',
    source: { url: (z, x, y) => `https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/${z}/${y}/${x}.jpg`, minZoom: 0, maxZoom: 14 },
    imagery: true,
    thumb: 'https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/0/0/0.jpg',
  },
  NASA_RELIEF: {
    name: 'Relief and sea floor',
    source: { url: (z, x, y) => `${GIBS}/BlueMarble_ShadedRelief_Bathymetry/default/2004-08-01/GoogleMapsCompatible_Level8/${z}/${y}/${x}.jpeg`, minZoom: 0, maxZoom: 8 },
    imagery: true,
    thumb: `${GIBS}/BlueMarble_ShadedRelief_Bathymetry/default/2004-08-01/GoogleMapsCompatible_Level8/0/0/0.jpeg`,
  },
  OPENTOPOMAP: {
    name: 'Topographic',
    source: { url: (z, x, y) => `https://${abc(x, y)}.tile.opentopomap.org/${z}/${x}/${y}.png`, minZoom: 0, maxZoom: 17 },
    imagery: false,
    thumb: 'https://a.tile.opentopomap.org/0/0/0.png',
  },
  STANDARD: {
    name: 'OpenStreetMap',
    source: { url: (z, x, y) => `https://tile.openstreetmap.org/${z}/${x}/${y}.png`, minZoom: 0, maxZoom: 19 },
    imagery: false,
    thumb: 'https://tile.openstreetmap.org/0/0/0.png',
  },
  OSM_DE: {
    name: 'OSM Germany',
    source: { url: (z, x, y) => `https://tile.openstreetmap.de/${z}/${x}/${y}.png`, minZoom: 0, maxZoom: 18 },
    imagery: false,
    thumb: 'https://tile.openstreetmap.de/0/0/0.png',
  },
  ESRI_STREET: {
    name: 'Esri Streets',
    source: { url: (z, x, y) => `${ESRI}/World_Street_Map/MapServer/tile/${z}/${y}/${x}`, minZoom: 0, maxZoom: 19, validate: esriPlaceholderCheck },
    imagery: false,
    thumb: `${ESRI}/World_Street_Map/MapServer/tile/0/0/0`,
  },
  ESRI_TOPO: {
    name: 'Esri Topo',
    source: { url: (z, x, y) => `${ESRI}/World_Topo_Map/MapServer/tile/${z}/${y}/${x}`, minZoom: 0, maxZoom: 19, validate: esriPlaceholderCheck },
    imagery: false,
    thumb: `${ESRI}/World_Topo_Map/MapServer/tile/0/0/0`,
  },
  NATGEO: {
    name: 'National Geographic',
    source: { url: (z, x, y) => `${ESRI}/NatGeo_World_Map/MapServer/tile/${z}/${y}/${x}`, minZoom: 0, maxZoom: 16, validate: esriPlaceholderCheck },
    imagery: false,
    thumb: `${ESRI}/NatGeo_World_Map/MapServer/tile/0/0/0`,
  },
  PHYSICAL: {
    name: 'Physical',
    source: { url: (z, x, y) => `${ESRI}/World_Physical_Map/MapServer/tile/${z}/${y}/${x}`, minZoom: 0, maxZoom: 8 },
    imagery: false,
    thumb: `${ESRI}/World_Physical_Map/MapServer/tile/0/0/0`,
  },
  SHADED_RELIEF: {
    name: 'Shaded relief',
    source: { url: (z, x, y) => `${ESRI}/World_Shaded_Relief/MapServer/tile/${z}/${y}/${x}`, minZoom: 0, maxZoom: 13 },
    imagery: false,
    thumb: `${ESRI}/World_Shaded_Relief/MapServer/tile/0/0/0`,
  },
  OCEAN: {
    name: 'Ocean',
    source: { url: (z, x, y) => `${ESRI}/Ocean/World_Ocean_Base/MapServer/tile/${z}/${y}/${x}`, minZoom: 0, maxZoom: 13, validate: esriPlaceholderCheck },
    imagery: false,
    thumb: `${ESRI}/Ocean/World_Ocean_Base/MapServer/tile/0/0/0`,
  },
  LIGHT: {
    name: 'Light grey',
    source: { url: (z, x, y) => `${ESRI}/Canvas/World_Light_Gray_Base/MapServer/tile/${z}/${y}/${x}`, minZoom: 0, maxZoom: 16 },
    imagery: false,
    thumb: `${ESRI}/Canvas/World_Light_Gray_Base/MapServer/tile/0/0/0`,
  },
  DARK: {
    name: 'Dark',
    source: { url: (z, x, y) => `${ESRI}/Canvas/World_Dark_Gray_Base/MapServer/tile/${z}/${y}/${x}`, minZoom: 0, maxZoom: 16 },
    imagery: false,
    thumb: `${ESRI}/Canvas/World_Dark_Gray_Base/MapServer/tile/0/0/0`,
  },
};

export const OVERLAYS: Record<Exclude<OverlayLayer, 'NONE'>, TileSource> = {
  PLACE_LABELS: { url: (z, x, y) => `${ESRI}/Reference/World_Boundaries_and_Places/MapServer/tile/${z}/${y}/${x}`, minZoom: 0, maxZoom: 19 },
  ROADS: { url: (z, x, y) => `${ESRI}/Reference/World_Transportation/MapServer/tile/${z}/${y}/${x}`, minZoom: 0, maxZoom: 19 },
  BORDERS: { url: (z, x, y) => `${GIBS}/Coastlines_15m/default/GoogleMapsCompatible_Level13/${z}/${y}/${x}.png`, minZoom: 0, maxZoom: 13 },
  SEAMARKS: { url: (z, x, y) => `https://tiles.openseamap.org/seamark/${z}/${x}/${y}.png`, minZoom: 0, maxZoom: 18 },
  PISTES: { url: (z, x, y) => `https://tiles.opensnowmap.org/pistes/${z}/${x}/${y}.png`, minZoom: 0, maxZoom: 18 },
  HIKING_TRAILS: { url: (z, x, y) => `https://tile.waymarkedtrails.org/hiking/${z}/${x}/${y}.png`, minZoom: 0, maxZoom: 18 },
  CYCLING_ROUTES: { url: (z, x, y) => `https://tile.waymarkedtrails.org/cycling/${z}/${x}/${y}.png`, minZoom: 0, maxZoom: 18 },
  MTB_TRAILS: { url: (z, x, y) => `https://tile.waymarkedtrails.org/mtb/${z}/${x}/${y}.png`, minZoom: 0, maxZoom: 18 },
  OPEN_RAILWAY_MAP: { url: (z, x, y) => `https://${abc(x, y)}.tiles.openrailwaymap.org/standard/${z}/${x}/${y}.png`, minZoom: 0, maxZoom: 18 },
};

/** Elevation in metres, encoded as Terrarium PNGs (AWS Terrain Tiles; SRTM, GMTED, ETOPO1 and more). */
export const ELEVATION: TileSource = {
  url: (z, x, y) => `https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${z}/${x}/${y}.png`,
  minZoom: 0,
  maxZoom: 15,
};

/** Land/water map from OpenStreetMap coastlines and lakes (NASA GIBS). Water light grey, land dark grey. */
export const WATER_MASK: TileSource = {
  url: (z, x, y) => `${GIBS}/OSM_Land_Water_Map/default/GoogleMapsCompatible_Level9/${z}/${y}/${x}.png`,
  minZoom: 0,
  maxZoom: 9,
};

/** Order the base maps appear in the panel. */
export const BASE_ORDER: MapLayer[] = ['BLUE_MARBLE', 'SENTINEL2', 'NASA_VIIRS', 'NASA_RELIEF', 'OPENTOPOMAP', 'STANDARD', 'OSM_DE', 'ESRI_STREET', 'ESRI_TOPO', 'NATGEO', 'PHYSICAL', 'SHADED_RELIEF', 'OCEAN', 'LIGHT', 'DARK'];

/** City lights at night (NASA Black Marble). */
export const NIGHT_LIGHTS: TileSource = {
  url: (z, x, y) => `${GIBS}/VIIRS_Black_Marble/default/2016-01-01/GoogleMapsCompatible_Level8/${z}/${y}/${x}.png`,
  minZoom: 0,
  maxZoom: 8,
};


/* ------------------------------------------------------------------ */
/* Ski resorts (OpenSkiMap): markers while zoomed out, piste map close up */
/* ------------------------------------------------------------------ */

const PISTE_ZOOM = 10; // OpenSnowMap draws pistes from about here
let resorts: { lon: number; lat: number; name: string; km: number }[] | null = null;
let resortsLoading = false;
const resortWaiters: (() => void)[] = [];

function loadResorts(onReady?: () => void) {
  if (onReady) resortWaiters.push(onReady);
  if (resorts || resortsLoading) return;
  resortsLoading = true;
  fetch('https://tiles.openskimap.org/geojson/ski_areas.geojson')
    .then((r) => r.json())
    .then((fc: { features: { geometry?: { type: string; coordinates: number[] }; properties?: Record<string, any> }[] }) => {
      resorts = [];
      for (const f of fc.features || []) {
        const g = f.geometry, p = f.properties || {};
        if (!g || g.type !== 'Point' || p.status === 'abandoned' || p.status === 'disused') continue;
        const acts: string[] = p.activities || [];
        if (!acts.includes('downhill')) continue;
        const runs = p.statistics?.runs?.byActivity?.downhill?.byDifficulty || {};
        let km = 0;
        for (const d of Object.values(runs) as { lengthInKm?: number }[]) km += d.lengthInKm || 0;
        resorts.push({ lon: g.coordinates[0], lat: g.coordinates[1], name: p.name || '', km });
      }
      resorts.sort((a, b) => b.km - a.km); // big resorts first, so they win when markers crowd
      resortWaiters.splice(0).forEach((cb) => cb());
    })
    .catch((e) => console.warn('Ski areas unavailable:', e))
    .finally(() => { resortsLoading = false; });
}

function drawResortTile(z: number, x: number, y: number): HTMLCanvasElement | null {
  if (z >= PISTE_ZOOM) return null; // close up: real piste map
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  if (!resorts) return c; // still loading: empty for now
  const ctx = c.getContext('2d')!;
  const n = 2 ** z;
  const taken: [number, number][] = [];
  const minKm = z <= 3 ? 40 : z <= 5 ? 15 : z <= 7 ? 3 : 0; // fewer, bigger resorts when far out
  ctx.font = '600 10px system-ui, sans-serif';
  ctx.textAlign = 'center';
  for (const r of resorts) {
    if (r.km < minKm) continue;
    const lat = Math.max(Math.min(r.lat, 85), -85) * Math.PI / 180;
    const px = (((r.lon + 180) / 360) * n - x) * 256;
    const py = ((1 - Math.log(Math.tan(Math.PI / 4 + lat / 2)) / Math.PI) / 2 * n - y) * 256;
    if (px < -40 || px > 296 || py < -20 || py > 276) continue;
    if (taken.some(([tx, ty]) => Math.abs(tx - px) < 13 && Math.abs(ty - py) < 13)) continue;
    taken.push([px, py]);
    const big = r.km >= 60;
    const rad = big ? 6 : 4.5;
    ctx.beginPath();
    ctx.arc(px, py, rad + 1.5, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.95)';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(px, py, rad, 0, Math.PI * 2);
    ctx.fillStyle = big ? '#1d6fe0' : '#3b8cf0';
    ctx.fill();
    // a tiny snowflake
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 1;
    for (let k = 0; k < 3; k++) {
      const a = (k * Math.PI) / 3;
      ctx.beginPath();
      ctx.moveTo(px - Math.cos(a) * (rad - 1.5), py - Math.sin(a) * (rad - 1.5));
      ctx.lineTo(px + Math.cos(a) * (rad - 1.5), py + Math.sin(a) * (rad - 1.5));
      ctx.stroke();
    }
    if (z >= 7 && r.name) {
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(0,0,0,0.7)';
      ctx.strokeText(r.name, px, py - rad - 4);
      ctx.fillStyle = '#fff';
      ctx.fillText(r.name, px, py - rad - 4);
    }
  }
  return c;
}

/** Ski pistes overlay: resort markers until zoomed in, then OpenSnowMap's pistes. */
export function skiResortSource(onLoaded?: () => void): TileSource {
  if (!resorts) loadResorts(onLoaded);
  return { ...OVERLAYS.PISTES, render: drawResortTile };
}
