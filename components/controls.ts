import * as THREE from 'three';

/*
 * Map-style camera controls, like Google Earth / Google Maps.
 *  - Drag: the point you grabbed stays exactly under the cursor/finger.
 *    No drift afterwards, unless you let go while still moving (a fling).
 *  - Wheel / pinch: zoom towards the cursor, right down to street level.
 *  - Shift-drag, Ctrl-drag, right-drag or middle-drag: tilt (up/down) and turn (left/right)
 *    around the spot in the middle of the view.
 *  - Touch: two fingers pinch to zoom, twist to turn, slide up/down together to tilt.
 *
 * The camera is described by an untilted position ("base": straight above the
 * centre spot, looking down) plus tilt and heading applied around that spot.
 */

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const wrapPi = (a: number) => a - 2 * Math.PI * Math.round(a / (2 * Math.PI));
const Y = new THREE.Vector3(0, 1, 0);

interface Sample { t: number; a: number; b: number; rot?: THREE.Vector3 }

export class MapControls {
  target = new THREE.Vector3();          // centre of the shape (3D) or point on the map plane (flat)
  base = new THREE.Vector3(0, 0, 250);   // camera position before tilt and heading
  tilt = 0;                              // 0 = looking straight down
  heading = 0;                           // 0 = north up
  pivotRadius = 50;                      // distance from target to the surface below the camera (3D)
  maxTilt = THREE.MathUtils.degToRad(80);
  autoRotate = false;
  minGap = 0.003;                        // closest the camera may get to the surface (world units)
  maxDistance = 2500;
  onStart: () => void = () => {};
  /** World position of the surface under a screen point, or null. */
  pickWorld: (clientX: number, clientY: number) => THREE.Vector3 | null = () => null;
  /** True while showing a 3D shape (turn around the centre), false for flat maps (pan). */
  is3D: () => boolean = () => true;

  private pointers = new Map<number, { x: number; y: number }>();
  private mode: 'none' | 'grab' | 'turn' | 'tilt' | 'pinch' | 'pinch?' | 'tilt2' = 'none';
  private grabPoint: THREE.Vector3 | null = null;
  private last = { x: 0, y: 0 };
  private pinchStart: { x: number; y: number }[] = [];
  private pinchDist = 0;
  private pinchAngle = 0;
  private samples: Sample[] = [];
  private fling: { a: number; b: number; plane: boolean; spin?: THREE.Vector3 } | null = null;
  private tiltGoal: { tilt: number; heading: number } | null = null;
  private raycaster = new THREE.Raycaster();
  private ndc = new THREE.Vector2();

  constructor(public camera: THREE.PerspectiveCamera, private dom: HTMLElement) {
    this.base.copy(camera.position);
    dom.addEventListener('pointerdown', this.onDown);
    dom.addEventListener('pointermove', this.onMove);
    dom.addEventListener('pointerup', this.onUp);
    dom.addEventListener('pointercancel', this.onUp);
    dom.addEventListener('wheel', this.onWheel, { passive: false });
    dom.addEventListener('contextmenu', this.onContext);
  }

  dispose() {
    this.dom.removeEventListener('pointerdown', this.onDown);
    this.dom.removeEventListener('pointermove', this.onMove);
    this.dom.removeEventListener('pointerup', this.onUp);
    this.dom.removeEventListener('pointercancel', this.onUp);
    this.dom.removeEventListener('wheel', this.onWheel);
    this.dom.removeEventListener('contextmenu', this.onContext);
  }

  get interacting() { return this.mode !== 'none'; }

  /** Smoothly return to looking straight down with north up. */
  resetTilt() { this.tiltGoal = { tilt: 0, heading: 0 }; }

  /* ---------- camera placement ---------- */

  /** Place the camera from base + tilt + heading. */
  apply() {
    const cam = this.camera;
    let up: THREE.Vector3, spot: THREE.Vector3, alt: number;
    if (this.is3D()) {
      const off = this.base.clone().sub(this.target);
      const dist = Math.max(off.length(), 1e-6);
      up = off.divideScalar(dist);
      const pr = Math.min(this.pivotRadius, dist - 1e-5);
      spot = this.target.clone().addScaledVector(up, pr);
      alt = dist - pr;
    } else {
      up = new THREE.Vector3(0, 0, 1);
      spot = this.target.clone();
      alt = Math.max(this.base.z - this.target.z, 1e-5);
    }
    let east = new THREE.Vector3().crossVectors(Y, up);
    if (east.lengthSq() < 1e-10) east.set(1, 0, 0);
    east.normalize();
    const north = new THREE.Vector3().crossVectors(up, east);
    const facing = north.multiplyScalar(Math.cos(this.heading)).addScaledVector(east, Math.sin(this.heading));
    const t = this.tilt;
    cam.position.copy(spot)
      .addScaledVector(up, Math.cos(t) * alt)
      .addScaledVector(facing, -Math.sin(t) * alt);
    cam.up.copy(facing).multiplyScalar(Math.cos(t)).addScaledVector(up, Math.sin(t)).normalize();
    cam.lookAt(spot);
    cam.updateMatrixWorld();
  }

  /** Local frame (up, east, north) at the spot below the untilted camera. */
  private frame() {
    const up = this.base.clone().sub(this.target).normalize();
    const east = new THREE.Vector3().crossVectors(Y, up);
    if (east.lengthSq() < 1e-10) east.set(1, 0, 0);
    east.normalize();
    const north = new THREE.Vector3().crossVectors(up, east);
    return { up, east, north };
  }

  /** Turn the whole camera rig about the centre, keeping what is "up" on screen (no sudden swings at the poles). */
  private rotateRig(q: THREE.Quaternion) {
    const f0 = this.frame();
    const facing = f0.north.clone().multiplyScalar(Math.cos(this.heading)).addScaledVector(f0.east, Math.sin(this.heading)).applyQuaternion(q);
    const off = this.base.clone().sub(this.target).applyQuaternion(q);
    this.base.copy(this.target).add(off);
    const f1 = this.frame();
    this.heading = Math.atan2(facing.dot(f1.east), facing.dot(f1.north));
  }

  /** The untilted camera as angles around the target (Y up). */
  getAngles() {
    const off = this.base.clone().sub(this.target);
    const dist = off.length();
    return { theta: Math.atan2(off.x, off.z), elev: Math.asin(clamp(off.y / Math.max(dist, 1e-9), -1, 1)), dist };
  }

  setAngles(theta: number, elev: number, dist: number) {
    dist = clamp(dist, 1e-4, this.maxDistance);
    if (!this.is3D()) {
      this.base.set(this.target.x, this.target.y, this.target.z + dist);
    } else {
      elev = clamp(elev, -1.553, 1.553);
      this.base.set(
        this.target.x + dist * Math.cos(elev) * Math.sin(theta),
        this.target.y + dist * Math.sin(elev),
        this.target.z + dist * Math.cos(elev) * Math.cos(theta)
      );
    }
    this.apply();
  }

  private ray(clientX: number, clientY: number) {
    const r = this.dom.getBoundingClientRect();
    this.ndc.set(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1);
    this.camera.updateMatrixWorld();
    this.raycaster.setFromCamera(this.ndc, this.camera);
    return this.raycaster.ray;
  }

  /* ---------- grabbing ---------- */

  /** Move the view so that world point P sits under the screen point. */
  private solveGrab(P: THREE.Vector3, x: number, y: number) {
    if (!this.is3D()) {
      const hit = this.ray(x, y).intersectPlane(new THREE.Plane(new THREE.Vector3(0, 0, 1), -P.z), new THREE.Vector3());
      if (!hit) return null;
      const d = P.clone().sub(hit);
      d.z = 0;
      this.base.add(d);
      this.target.add(d);
      this.apply();
      return d;
    }
    const r = P.clone().sub(this.target).length();
    if (r < 1e-6) return null;
    const to = P.clone().sub(this.target).normalize();
    const total = new THREE.Quaternion();
    for (let it = 0; it < 3; it++) {
      const ray = this.ray(x, y);
      let hit = ray.intersectSphere(new THREE.Sphere(this.target, r), new THREE.Vector3());
      if (!hit) {
        // cursor beyond the edge: use the nearest point of the sphere
        const cp = ray.closestPointToPoint(this.target, new THREE.Vector3());
        hit = cp.sub(this.target).setLength(r).add(this.target);
      }
      const from = hit.sub(this.target).normalize();
      const ang = from.angleTo(to);
      if (ang < 1e-9) break;
      const q = new THREE.Quaternion().setFromUnitVectors(from, to);
      if (ang > 0.5) q.slerp(new THREE.Quaternion(), 1 - 0.5 / ang); // no wild jumps past the edge
      this.rotateRig(q);
      this.apply();
      total.premultiply(q);
    }
    // as a rotation vector (axis * angle), for flings
    const w = Math.min(Math.max(total.w, -1), 1);
    const angle = 2 * Math.acos(w);
    const sn = Math.sqrt(Math.max(1 - w * w, 0));
    return sn > 1e-9 ? new THREE.Vector3(total.x, total.y, total.z).multiplyScalar(angle / sn) : new THREE.Vector3();
  }

  /* ---------- zoom ---------- */

  zoomAt(x: number, y: number, factor: number) {
    const P = this.pickWorld(x, y);
    if (!this.is3D()) {
      const anchor = P ?? this.target.clone();
      const alt = Math.max(this.base.z - this.target.z, 1e-5);
      const camDist = this.camera.position.distanceTo(anchor);
      const f = clamp(camDist * factor, this.minGap, this.maxDistance) / Math.max(camDist, 1e-9);
      const fromAnchor = this.target.clone().sub(anchor);
      this.target.copy(anchor).addScaledVector(fromAnchor, f);
      this.target.z = 0;
      this.base.set(this.target.x, this.target.y, alt * f);
      this.apply();
      return;
    }
    const off = this.base.clone().sub(this.target);
    const dist = off.length();
    const surfaceDist = P ? this.camera.position.distanceTo(P) : Math.max(dist * 0.5, 1);
    const newSurface = Math.max(surfaceDist * factor, this.minGap);
    const minDist = this.pivotRadius + this.minGap;
    const nd = Math.min(Math.max(dist - (surfaceDist - newSurface), minDist), this.maxDistance);
    this.base.copy(this.target).add(off.setLength(nd));
    this.apply();
    if (P) this.solveGrab(P, x, y);
  }

  /* ---------- tilt and turn ---------- */

  private tiltTurn(dx: number, dy: number) {
    this.tiltGoal = null;
    this.heading = wrapPi(this.heading - dx * 0.006);
    this.tilt = clamp(this.tilt - dy * 0.006, 0, this.maxTilt);
    this.apply();
  }

  /* ---------- per frame (the caller applies the camera afterwards) ---------- */

  update(dt: number) {
    if (this.fling && this.mode === 'none') {
      const f = this.fling;
      if (f.plane) {
        const d = new THREE.Vector3(f.a * dt, f.b * dt, 0);
        this.base.add(d);
        this.target.add(d);
      } else if (f.spin) {
        const ang = f.spin.length() * dt;
        if (ang > 0) { this.rotateRig(new THREE.Quaternion().setFromAxisAngle(f.spin.clone().normalize(), ang)); this.apply(); }
      } else {
        const a = this.getAngles();
        this.setAngles(a.theta + f.a * dt, a.elev + f.b * dt, a.dist);
      }
      const decay = Math.exp(-3.2 * dt);
      f.a *= decay;
      f.b *= decay;
      f.spin?.multiplyScalar(decay);
      const speed = f.spin ? f.spin.length() : Math.hypot(f.a, f.b);
      if (speed < (f.plane ? 0.02 : 0.0005)) this.fling = null;
    }
    if (this.autoRotate && this.mode === 'none' && !this.fling && this.is3D()) {
      // slower the closer you are, so the ground never races past
      const alt = Math.max(this.base.distanceTo(this.target) - this.pivotRadius, 0);
      this.rotateRig(new THREE.Quaternion().setFromAxisAngle(Y, dt * 0.12 * Math.min(1, alt / 150)));
      this.apply();
    }
    if (this.tiltGoal) {
      const k = Math.min(dt * 5, 1);
      this.tilt += (this.tiltGoal.tilt - this.tilt) * k;
      this.heading += wrapPi(this.tiltGoal.heading - this.heading) * k;
      if (Math.abs(this.tilt - this.tiltGoal.tilt) < 1e-4 && Math.abs(wrapPi(this.heading - this.tiltGoal.heading)) < 1e-4) {
        this.tilt = this.tiltGoal.tilt;
        this.heading = this.tiltGoal.heading;
        this.tiltGoal = null;
      }
    }
  }

  stopFling() { this.fling = null; }

  /* ---------- events ---------- */

  private onContext = (e: Event) => e.preventDefault();

  private onDown = (e: PointerEvent) => {
    try { this.dom.setPointerCapture(e.pointerId); } catch { /* not a real pointer */ }
    this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    this.fling = null;
    this.samples = [];
    this.onStart();
    if (this.pointers.size === 2) {
      const [p1, p2] = [...this.pointers.values()];
      this.pinchStart = [{ ...p1 }, { ...p2 }];
      this.pinchDist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
      this.pinchAngle = Math.atan2(p2.y - p1.y, p2.x - p1.x);
      this.last = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
      this.grabPoint = this.pickWorld(this.last.x, this.last.y);
      this.mode = 'pinch?'; // decide between pinch/turn and two-finger tilt once the fingers move
      return;
    }
    this.last = { x: e.clientX, y: e.clientY };
    if (e.button === 2 || e.button === 1 || e.shiftKey || e.ctrlKey || e.metaKey) { this.mode = 'tilt'; return; }
    this.grabPoint = this.pickWorld(e.clientX, e.clientY);
    if (!this.grabPoint && !this.is3D()) {
      // grabbed empty space next to a flat map: use the map's plane
      this.grabPoint = this.ray(e.clientX, e.clientY).intersectPlane(new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), new THREE.Vector3());
    }
    this.mode = this.grabPoint ? 'grab' : 'turn';
  };

  private onMove = (e: PointerEvent) => {
    if (!this.pointers.has(e.pointerId)) return;
    this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const now = performance.now();

    if ((this.mode === 'pinch?' || this.mode === 'pinch' || this.mode === 'tilt2') && this.pointers.size >= 2) {
      const [p1, p2] = [...this.pointers.values()];
      const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
      const angle = Math.atan2(p2.y - p1.y, p2.x - p1.x);
      const mid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
      if (this.mode === 'pinch?') {
        const [s1, s2] = this.pinchStart;
        const m1 = { x: p1.x - s1.x, y: p1.y - s1.y };
        const m2 = { x: p2.x - s2.x, y: p2.y - s2.y };
        if (Math.hypot(m1.x, m1.y) + Math.hypot(m2.x, m2.y) < 12) return;
        const vertical = Math.abs(m1.y) > 2 * Math.abs(m1.x) && Math.abs(m2.y) > 2 * Math.abs(m2.x) && Math.sign(m1.y) === Math.sign(m2.y);
        const sameDistance = Math.abs(dist - this.pinchDist) < 0.15 * this.pinchDist;
        this.mode = vertical && sameDistance ? 'tilt2' : 'pinch';
      }
      if (this.mode === 'tilt2') {
        this.tiltTurn(0, mid.y - this.last.y);
      } else {
        if (this.pinchDist > 0 && dist > 0) this.zoomAt(mid.x, mid.y, this.pinchDist / dist);
        const twist = wrapPi(angle - this.pinchAngle);
        if (Math.abs(twist) > 1e-4) { this.heading = wrapPi(this.heading + twist); this.apply(); }
        if (this.grabPoint) this.solveGrab(this.grabPoint, mid.x, mid.y);
      }
      this.pinchDist = dist;
      this.pinchAngle = angle;
      this.last = mid;
      return;
    }

    const dx = e.clientX - this.last.x;
    const dy = e.clientY - this.last.y;
    if (this.mode === 'grab' && this.grabPoint) {
      const moved = this.solveGrab(this.grabPoint, e.clientX, e.clientY);
      if (moved) this.samples.push(this.is3D() ? { t: now, a: 0, b: 0, rot: moved } : { t: now, a: moved.x, b: moved.y });
    } else if (this.mode === 'tilt') {
      this.tiltTurn(dx, dy);
    } else if (this.mode === 'turn' && this.is3D()) {
      const a = this.getAngles();
      const da = -dx * 0.006;
      const db = dy * 0.006;
      this.setAngles(a.theta + da, a.elev + db, a.dist);
      this.samples.push({ t: now, a: da, b: db });
    }
    this.last = { x: e.clientX, y: e.clientY };
    this.samples = this.samples.filter((s) => now - s.t < 100);
  };

  private onUp = (e: PointerEvent) => {
    this.pointers.delete(e.pointerId);
    try { if (this.dom.hasPointerCapture(e.pointerId)) this.dom.releasePointerCapture(e.pointerId); } catch { /* ignore */ }
    if (this.pointers.size === 1 && (this.mode === 'pinch' || this.mode === 'pinch?' || this.mode === 'tilt2')) {
      // one finger left: keep dragging with it
      const [p] = [...this.pointers.values()];
      this.last = { x: p.x, y: p.y };
      this.grabPoint = this.pickWorld(p.x, p.y);
      this.mode = this.grabPoint ? 'grab' : 'none';
      this.samples = [];
      return;
    }
    if (this.pointers.size > 0) return;

    // Fling only if the pointer was still moving when released
    const now = performance.now();
    const recent = this.samples.filter((s) => now - s.t < 80);
    if (recent.length >= 2 && (this.mode === 'grab' || this.mode === 'turn')) {
      const span = Math.max((now - recent[0].t) / 1000, 0.016);
      const a = recent.reduce((s, r) => s + r.a, 0) / span;
      const b = recent.reduce((s, r) => s + r.b, 0) / span;
      const plane = !this.is3D() && this.mode === 'grab';
      const spin = recent.some((r) => r.rot) ? recent.reduce((v, r) => (r.rot ? v.add(r.rot) : v), new THREE.Vector3()).divideScalar(span) : undefined;
      if (spin) { if (spin.length() > 0.08) this.fling = { a: 0, b: 0, plane: false, spin }; }
      else if (Math.hypot(a, b) > (plane ? 0.5 : 0.08)) this.fling = { a, b, plane };
    }
    this.mode = 'none';
    this.grabPoint = null;
    this.samples = [];
  };

  private onWheel = (e: WheelEvent) => {
    e.preventDefault();
    this.fling = null;
    this.onStart();
    let dy = e.deltaY;
    if (e.deltaMode === 1) dy *= 16;
    else if (e.deltaMode === 2) dy *= 400;
    if (e.ctrlKey && Math.abs(dy) < 30 && !Number.isInteger(e.deltaY)) {
      // trackpad pinch arrives as ctrl+wheel with small fractional steps
      dy *= 4;
    }
    const factor = clamp(Math.exp(dy * 0.0016), 0.4, 2.5);
    this.zoomAt(e.clientX, e.clientY, factor);
  };
}
