import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import { MapSettings } from '../types';
import AttributionOverlay from './AttributionOverlay';
import { ClipLayer, clipGlsl, tileLoader, groundHeight } from './tiles';
import { MapControls } from './controls';
import { BASE_MAPS, OVERLAYS, ELEVATION, WATER_MASK, NIGHT_LIGHTS, skiResortSource } from './sources';

interface MapCanvasProps {
  settings: MapSettings;
  sidebarOffset: number;
  resetOrbitTrigger: number;
}

const easeInOutCubic = (t: number): number => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const smooth = (t: number) => t * t * (3 - 2 * t);

const REV_SHAPES = ['sphere', 'cylinder', 'cone', 'disc'] as const;
type RevShape = typeof REV_SHAPES[number];
const REV_OF: Record<string, RevShape> = { SPHERE: 'sphere', CYLINDER: 'cylinder', CONE: 'cone', DISC: 'disc' };
const PROJ_2D = ['mercator', 'gallPeters', 'sinusoidal', 'robinson', 'infinite'] as const;
type Proj2D = typeof PROJ_2D[number];
const MODES_3D = ['SPHERE', 'TORUS', 'CYLINDER', 'CONE', 'DISC'];

const MESH_SCALE = 5.0;
const SPHERE_RADIUS = 10.0 * MESH_SCALE; // 50 world units = 6371 km
const EARTH_M = 6371000;
const EQUATOR_M = 40075016.7;

/** Camera position looking down on the flat disc at a comfortable angle. */
const discViewPosition = (target: THREE.Vector3, distance: number) => {
  const elev = THREE.MathUtils.degToRad(52);
  return new THREE.Vector3(target.x, target.y + distance * Math.sin(elev), target.z + distance * Math.cos(elev));
};

const mercV = (v: number) => {
  const lat = (Math.min(Math.max(v, 0.005), 0.995) - 0.5) * Math.PI;
  return (Math.log(Math.tan(Math.PI / 4 + lat / 2)) / Math.PI + 1) / 2;
};

// Slow motion for checking morphs: add ?morphspeed=0.2 to the address
const MORPH_SPEED = (() => {
  const v = parseFloat(new URLSearchParams(window.location.search).get('morphspeed') || '1');
  return Number.isFinite(v) && v > 0 ? v : 1;
})();

const WAVE_LENGTHS = [2400, 700, 210, 64, 20]; // metres

/* ------------------------------------------------------------------ */
/* Shader code                                                          */
/* ------------------------------------------------------------------ */

const levelDecl = (p: string, count: number) =>
  Array.from({ length: count }, (_, i) => `uniform sampler2D ${p}${i}T; uniform vec4 ${p}${i}L; uniform vec4 ${p}${i}N;`).join('\n');

const commonGlsl = /* glsl */ `
  #define PI 3.14159265359
  uniform float uMercatorT;
  uniform float uGallPetersT;
  uniform float uInfiniteT;
  uniform vec4 uRef; // tiles at reference zoom, origin x, origin y, zoom

  float mercV(float v) {
    float latRad = (clamp(v, 0.005, 0.995) - 0.5) * PI;
    return (log(tan(PI / 4.0 + latRad / 2.0)) / PI + 1.0) / 2.0;
  }

  // Geographic (equirectangular) coordinates of a map point, for the current projection
  vec2 geoUv(vec2 uv) {
    float phiT = (uv.y - 0.5) * 2.0 * PI;
    float thT = (uv.x - 0.5) * PI;
    vec3 p = vec3(sin(thT), cos(thT) * sin(phiT), cos(thT) * cos(phiT));
    vec2 uvInf = vec2(atan(p.x, p.z) / (2.0 * PI) + 0.5, asin(clamp(p.y, -1.0, 1.0)) / PI + 0.5);
    float mLat = 2.0 * atan(exp((uv.y - 0.5) * 2.0 * PI)) - PI / 2.0;
    vec2 uvMerc = vec2(uv.x, mLat / PI + 0.5);
    vec2 uvGP = vec2(uv.x, asin(clamp((uv.y - 0.5) * 2.0, -1.0, 1.0)) / PI + 0.5);
    vec2 g = uv;
    g = mix(g, uvInf, uInfiniteT);
    g = mix(g, uvMerc, uMercatorT);
    g = mix(g, uvGP, uGallPetersT);
    return g;
  }

  // Position in reference tile units (Web Mercator), wrapped around the view
  vec2 refTile(vec2 g) {
    float tx = g.x * uRef.x - uRef.y;
    tx -= uRef.x * floor(tx / uRef.x + 0.5);
    return vec2(tx, (1.0 - mercV(g.y)) * uRef.x - uRef.z);
  }

  // Terrarium PNG -> metres
  float decodeH(vec4 c) {
    vec3 r = c.rgb / max(c.a, 1e-4);
    return r.r * 65280.0 + r.g * 255.0 + r.b * (255.0 / 256.0) - 32768.0;
  }

  ${clipGlsl}
`;

// Noise and cover lookup shared by the clouds and their shadows on the ground
const cloudNoiseGlsl = /* glsl */ `
  float cHash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float cNoise(vec3 x) {
    vec3 i = floor(x); vec3 f = fract(x); f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);   // smoother: no visible grid
    return mix(mix(mix(cHash(i), cHash(i + vec3(1,0,0)), f.x), mix(cHash(i + vec3(0,1,0)), cHash(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(cHash(i + vec3(0,0,1)), cHash(i + vec3(1,0,1)), f.x), mix(cHash(i + vec3(0,1,1)), cHash(i + vec3(1,1,1)), f.x), f.y), f.z);
  }
  // how much of an octave of this size can be seen (fades out below a pixel)
  float cloudDetail(float footprint, float freq) { return 1.0 - smoothstep(0.3, 0.9, footprint * freq); }
  // drifting, gently warped domain so shapes look organic
  vec3 cloudDomain(vec3 p, float time) {
    vec3 q = p + vec3(time * 0.0012, 0.0, time * 0.0007);
    // big slow swirls (weather-system size), then a smaller wobble
    q += (vec3(cNoise(q * 0.12), cNoise(q * 0.12 + 7.3), cNoise(q * 0.12 + 13.1)) - 0.5) * 2.2;
    q += (vec3(cNoise(q * 0.9), cNoise(q * 0.9 + 7.3), cNoise(q * 0.9 + 13.1)) - 0.5) * 0.45;
    return q;
  }
  // billowy shape: octaves fade to their average when smaller than a pixel (no sparkle from afar)
  float cloudShape(vec3 q, float footprint, float rough) {
    // five octaves from weather-system size (~900 km) down to ~5 km; each fades out once it is smaller than a pixel
    const mat3 R1 = mat3(0.80, 0.36, -0.48, -0.60, 0.48, -0.64, 0.0, 0.80, 0.60);
    float w0 = cloudDetail(footprint, 0.14), w1 = cloudDetail(footprint, 0.45), w2 = cloudDetail(footprint, 1.4);
    float w3 = cloudDetail(footprint, 4.2), w4 = cloudDetail(footprint, 12.5), w5 = cloudDetail(footprint, 38.0);
    vec3 q1 = R1 * q, q2 = R1 * q1, q3 = R1 * q2, q4 = R1 * q3, q5 = R1 * q4;
    float n = mix(0.5, cNoise(q * 0.14), w0) * 0.22;
    n += mix(0.5, cNoise(q1 * 0.45), w1) * 0.25;
    n += (w2 > 0.0 ? mix(0.5, mix(cNoise(q2 * 1.4), 1.0 - abs(cNoise(q2 * 1.4) * 2.0 - 1.0), rough * 0.6), w2) : 0.5) * 0.24;
    n += (w3 > 0.0 ? mix(0.5, 1.0 - abs(cNoise(q3 * 4.2) * 2.0 - 1.0), w3 * rough) : 0.5) * 0.17;
    n += (w4 > 0.0 ? mix(0.5, 1.0 - abs(cNoise(q4 * 12.5) * 2.0 - 1.0), w4 * (0.4 + 0.6 * rough)) : 0.5) * 0.12;
    n += (w5 > 0.0 ? mix(0.5, cNoise(q5 * 38.0), w5) : 0.5) * 0.08;
    return n;
  }
  // smoothed cover lookup (wobbled so the 10 degree data grid never shows)
  vec3 coverAt(vec3 dir, sampler2D tex) {
    dir = normalize(dir + (vec3(cNoise(dir * 3.0), cNoise(dir * 3.0 + 11.0), cNoise(dir * 3.0 + 23.0)) - 0.5) * 0.16
                    + (vec3(cNoise(dir * 9.0), cNoise(dir * 9.0 + 5.0), cNoise(dir * 9.0 + 17.0)) - 0.5) * 0.05);
    float lat = asin(clamp(dir.y, -1.0, 1.0)) * 180.0 / PI;
    float lon = atan(dir.x, dir.z) * 180.0 / PI;
    vec2 uv = vec2((lon + 185.0) / 360.0, clamp((lat + 85.0) / 170.0, 0.0, 1.0));
    return texture2D(tex, uv).rgb;
  }
`;

const mapVertexShader = /* glsl */ `
  ${commonGlsl}
  ${levelDecl('uE', 4)}

  varying vec2 vUv;
  varying vec2 vT0;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying float vShape3D;

  uniform float uRevT;
  uniform float uSphereW;
  uniform float uCylinderW;
  uniform float uConeW;
  uniform float uDiscW;
  uniform float uTorusT;
  uniform float uSinusoidalT;
  uniform float uRobinsonT;
  uniform float uRelief; // local units per metre of height (0 = off)
  uniform float uInflate; // push outwards along the surface normal (glow shell)
  uniform vec4 uUvRect;   // the part of the map this mesh covers (detail mesh) 
  uniform float uVertSpacing; // map width between neighbouring vertices

  float ease(float t) {
    return t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) / 2.0;
  }
  // 1 - cos(x), without precision loss for small x
  float omc(float x) { float s = sin(0.5 * x); return 2.0 * s * s; }
  uniform float uWarp;      // >1: vertices bunch up in the middle of the mesh (detail mesh)
  float lodFor(vec4 Ln, float spacing) { return max(0.0, log2(Ln.x * 256.0 * spacing)); }

  const float robX[19] = float[19](1.0, 0.9986, 0.9954, 0.99, 0.9822, 0.973, 0.963, 0.951, 0.9394, 0.9264, 0.911, 0.8935, 0.8735, 0.85, 0.8235, 0.793, 0.758, 0.7185, 0.5322);
  const float robY[19] = float[19](0.0, 0.062, 0.124, 0.186, 0.248, 0.31, 0.372, 0.434, 0.4958, 0.5571, 0.6176, 0.6769, 0.7346, 0.7903, 0.8435, 0.8936, 0.9394, 0.9761, 1.0);

  vec2 robinson(float latDeg) {
    float f = abs(latDeg) / 5.0;
    int i = clamp(int(floor(f)), 0, 17);
    float t = fract(f);
    float x = mix(robX[i], robX[i + 1], t);
    float y = mix(robY[i], robY[i + 1], t);
    return vec2(x, latDeg < 0.0 ? -y : y);
  }

  void main() {
    vec2 uvw;
    float spacing = uVertSpacing;
    if (uWarp > 1.0) {
      vec2 cc = uv * 2.0 - 1.0;
      vec2 wv = sign(cc) * pow(abs(cc), vec2(uWarp));
      uvw = uUvRect.xy + (wv * 0.5 + 0.5) * uUvRect.zw;
      spacing = uVertSpacing * (uWarp * pow(max(abs(cc.x), abs(cc.y)), uWarp - 1.0) + 0.02);
    } else {
      uvw = uUvRect.xy + uv * uUvRect.zw;
    }
    vUv = uvw;
    float R = 10.0;
    float W = 2.0 * PI * R;

    float H = PI * R;
    H = mix(H, W, uMercatorT);
    H = mix(H, 2.0 * R, uGallPetersT);
    H = mix(H, W, uInfiniteT);
    H = mix(H, W / 1.97, uRobinsonT);

    float lat = (uvw.y - 0.5) * PI;
    float lon = (uvw.x - 0.5) * 2.0 * PI;

    // ---------- flat map ----------
    float widthF = mix(1.0, cos(lat), uSinusoidalT);
    vec3 flatPos = vec3((uvw.x - 0.5) * W * widthF, (uvw.y - 0.5) * H, 0.0);
    vec2 rp = robinson(lat * 180.0 / PI);
    vec3 robPos = vec3((uvw.x - 0.5) * W * 0.8487 * rp.x, 1.3523 * rp.y * R, 0.0);
    flatPos = mix(flatPos, robPos, uRobinsonT);

    vec3 pos = flatPos;
    vec3 nrm = vec3(0.0, 0.0, 1.0);

    // ---------- globe, cylinder, cone, disc ----------
    // All four wrap the map around the same vertical axis. uRevT bends them out
    // of the flat map; the weights blend directly from one finished shape to another.
    if (uRevT > 0.0) {
      float t = max(uRevT, 1e-5);
      float a = lon * t;
      vec3 P = vec3(0.0);
      vec3 Nn = vec3(0.0);
      if (uSphereW > 0.0) {
        float Rs = R / t;
        float la = lat * t;
        vec3 d = vec3(cos(la) * sin(a), sin(la), cos(la) * cos(a));
        vec3 p = vec3(Rs * cos(la) * sin(a), Rs * sin(la), -Rs * (omc(la) + cos(la) * omc(a)) + R * t);
        P += p * uSphereW; Nn += d * uSphereW;
      }
      if (uCylinderW > 0.0) {
        float Rc = R / t;
        vec3 p = vec3(Rc * sin(a), flatPos.y, -Rc * omc(a) + R * t);
        P += p * uCylinderW; Nn += vec3(sin(a), 0.0, cos(a)) * uCylinderW;
      }
      if (uConeW > 0.0) {
        float r = R * (1.1 - uvw.y);
        float rho = mix(R, r, t) / t;
        vec3 p = vec3(rho * sin(a), flatPos.y, -rho * omc(a) + r * t);
        P += p * uConeW; Nn += normalize(vec3(sin(a), (R / H) * t, cos(a))) * uConeW;
      }
      if (uDiscW > 0.0) {
        float rho = mix((1.0 - uvw.y) * H, 2.0 * R * (1.0 - uvw.y), t);
        float L = R * (1.0 - t) / t;
        float x = (rho + L) * sin(a);
        float y = mix(H * 0.5, 0.0, t) - rho + (rho + L) * omc(a);
        float th = -0.5 * PI * ease(t);
        P += vec3(x, y * cos(th), y * sin(th)) * uDiscW;
        Nn += vec3(0.0, -sin(th), cos(th)) * uDiscW;
      }
      pos = P;
      nrm = length(Nn) > 1e-5 ? normalize(Nn) : vec3(0.0, 0.0, 1.0);
    }

    // ---------- torus: roll into a tube, then bend the tube into a ring ----------
    if (uTorusT > 0.0) {
      vec3 rect = vec3((uvw.x - 0.5) * W, (uvw.y - 0.5) * H, 0.0);
      float rTube = H / (2.0 * PI);
      float RHole = 14.0; // equator on the outside, both poles meet on the inside
      float tRoll = ease(clamp(uTorusT * 2.0, 0.0, 1.0));
      float tWrap = ease(clamp(uTorusT * 2.0 - 1.0, 0.0, 1.0));
      float phi = (uvw.y - 0.5) * 2.0 * PI;
      vec3 rolled = vec3(rect.x, mix(rect.y, rTube * sin(phi), tRoll), mix(0.0, rTube * (cos(phi) - 1.0), tRoll));
      vec3 nRoll = normalize(mix(vec3(0.0, 0.0, 1.0), vec3(0.0, sin(phi), cos(phi)), tRoll));
      float xs = mix(rolled.x, (uvw.x - 0.5) * 2.0 * PI * RHole, tWrap);
      float w = xs / RHole;
      float dist = RHole + rolled.z;
      vec3 ring = vec3(dist * sin(w), rolled.y, dist * cos(w) - RHole);
      pos = mix(rolled, ring, tWrap);
      vec3 nRing = vec3(nRoll.z * sin(w), nRoll.y, nRoll.z * cos(w));
      nrm = normalize(mix(nRoll, nRing, tWrap));
    }

    vec2 g = geoUv(uvw);
    vT0 = refTile(g);

    // ---------- terrain relief ----------
    if (uRelief > 0.0) {
      float w;
      float h = 0.0;
      vec4 c = clipSampleLod(uE3T, vT0, uE3L, uE3N, lodFor(uE3N, spacing), w); h = mix(h, decodeH(c), w);
      c = clipSampleLod(uE2T, vT0, uE2L, uE2N, lodFor(uE2N, spacing), w); h = mix(h, decodeH(c), w);
      c = clipSampleLod(uE1T, vT0, uE1L, uE1N, lodFor(uE1N, spacing), w); h = mix(h, decodeH(c), w);
      c = clipSampleLod(uE0T, vT0, uE0L, uE0N, lodFor(uE0N, spacing), w); h = mix(h, decodeH(c), w);
      pos += nrm * max(h, 0.0) * uRelief;
    }
    pos += nrm * uInflate;

    vShape3D = clamp(uRevT + uTorusT, 0.0, 1.0);
    vec4 world = modelMatrix * vec4(pos, 1.0);
    vWorldPos = world.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * nrm);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const mapFragmentShader = /* glsl */ `
  ${commonGlsl}
  ${levelDecl('uB', 4)}
  ${levelDecl('uO', 2)}
  ${levelDecl('uE', 4)}
  ${levelDecl('uW', 2)}
  ${levelDecl('uN', 2)}

  varying vec2 vUv;
  varying vec2 vT0;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying float vShape3D;

  uniform sampler2D uTexture;   // whole-world picture (Blue Marble)
  uniform float uUseStatic;
  uniform float uOverlayOn;
  uniform float uShowGrid;
  uniform float uShowDayNight;
  uniform float uIsImagery;
  uniform float uAtmosphere;
  uniform float uHaze;          // edge haze, only when looking at the globe from afar
  uniform float uWaterFx;
  uniform float uReliefShade;   // 0..1 fade of hillshading
  uniform float uShadeZ;        // hillshade exaggeration
  uniform float uHeightColors;  // 0..1
  uniform float uTerrainOn;
  uniform float uShadows;       // 0..1
  uniform float uTime;
  uniform vec4 uWave[5];        // per octave: scale, unused, offset x, offset y
  uniform vec3 uSunDirection;
  uniform vec3 uFogColor;     // haze far away when low down (linear)
  uniform float uFogAmount;
  uniform float uFogDist;     // distance at which about 63% of the haze shows
  uniform sampler2D uCloudCover;
  uniform float uCloudShadow;  // 0..1, globe with clouds on
  uniform float uCloudR;       // radius of the cloud layer the shadows come from
  uniform vec4 uDetailRect;   // x0, y0, x1, y1 in map uv
  uniform float uDetailOn;
  uniform float uIsDetail;

  ${cloudNoiseGlsl}

  vec4 sampleWrapped(sampler2D tex, vec2 uv) {
    vec2 dx = dFdx(uv), dy = dFdy(uv);
    vec2 uv2 = vec2(fract(uv.x + 0.5), uv.y);
    vec2 dx2 = dFdx(uv2), dy2 = dFdy(uv2);
    if (dot(dx2, dx2) + dot(dy2, dy2) < dot(dx, dx) + dot(dy, dy)) { dx = dx2; dy = dy2; }
    return textureGrad(tex, uv, dx, dy);
  }

  float elevAt(vec2 t, vec2 dx, vec2 dy) {
    float w, ins;
    float h = 0.0;
    vec4 c = clipSample(uE3T, t, dx, dy, uE3L, uE3N, w, ins); h = mix(h, decodeH(c), w);
    c = clipSample(uE2T, t, dx, dy, uE2L, uE2N, w, ins); h = mix(h, decodeH(c), w);
    c = clipSample(uE1T, t, dx, dy, uE1L, uE1N, w, ins); h = mix(h, decodeH(c), w);
    c = clipSample(uE0T, t, dx, dy, uE0L, uE0N, w, ins); h = mix(h, decodeH(c), w);
    return h;
  }

  // Height at a point, from the finest tile window that has it, blurred to match the step size
  float elevLod(vec2 t, float stepTiles) {
    float w;
    vec4 c = clipSampleLod(uE0T, t, uE0L, uE0N, max(0.0, log2(max(stepTiles * 256.0 * uE0L.x, 1e-6))), w);
    if (w > 0.98) return decodeH(c);
    c = clipSampleLod(uE1T, t, uE1L, uE1N, max(0.0, log2(max(stepTiles * 256.0 * uE1L.x, 1e-6))), w);
    if (w > 0.98) return decodeH(c);
    c = clipSampleLod(uE2T, t, uE2L, uE2N, max(0.0, log2(max(stepTiles * 256.0 * uE2L.x, 1e-6))), w);
    if (w > 0.98) return decodeH(c);
    c = clipSampleLod(uE3T, t, uE3L, uE3N, max(0.0, log2(max(stepTiles * 256.0 * uE3L.x, 1e-6))), w);
    return w > 0.01 ? decodeH(c) : -1e5;
  }

  // Terrain shadow: walk from this point towards the sun and see if the ground rises above the ray.
  // Uses true heights (no exaggeration), the Earth's curvature and the size of the sun's disc.
  float terrainShadow(vec2 t, float h0, vec3 S, vec3 geoN, vec3 east, vec3 north, float lat, float pixTiles) {
    float sUp = dot(S, geoN);
    if (sUp <= -0.015) return 1.0;
    vec2 horiz = vec2(dot(S, east), dot(S, north));
    float hl = length(horiz);
    if (hl < 1e-5) return 0.0;
    vec2 dirT = vec2(horiz.x, -horiz.y) / hl;  // tile y grows southwards
    float tanE = sUp / hl;
    float mPerTile = EQUATOR / uRef.x * max(cos(lat), 0.02);
    float startM = max(pixTiles * mPerTile * 1.5, 3.0);
    float maxM = clamp(9000.0 / max(tanE, 0.015), startM * 8.0, 300000.0);
    const int STEPS = 56;
    float r = pow(maxM / startM, 1.0 / float(STEPS));
    float distM = startM;
    float occl = 0.0;
    h0 = max(h0, 0.0) + 1.5;
    for (int i = 0; i < STEPS; i++) {
      vec2 p = t + dirT * (distM / mPerTile);
      float hT = max(elevLod(p, distM * (r - 1.0) / mPerTile), 0.0) - distM * distM / 12742000.0;
      float hR = h0 + distM * tanE;
      float pen = distM * 0.0093 + 1.0; // the sun's disc is about half a degree wide
      occl = max(occl, clamp((hT - hR) / pen + 0.5, 0.0, 1.0));
      if (occl >= 0.999) break;
      distM *= r;
    }
    return max(occl, smoothstep(0.02, -0.015, sUp));
  }

  // Colour by height (sRGB stops, converted to linear)
  vec3 hyps(float h) {
    vec3 c;
    if (h < 0.0) {
      float d = -h;
      c = d < 200.0 ? mix(vec3(0.62, 0.84, 0.93), vec3(0.36, 0.64, 0.85), d / 200.0)
        : d < 2000.0 ? mix(vec3(0.36, 0.64, 0.85), vec3(0.16, 0.42, 0.70), (d - 200.0) / 1800.0)
        : mix(vec3(0.16, 0.42, 0.70), vec3(0.05, 0.13, 0.32), clamp((d - 2000.0) / 6000.0, 0.0, 1.0));
    } else {
      c = h < 300.0 ? mix(vec3(0.24, 0.52, 0.26), vec3(0.50, 0.70, 0.36), h / 300.0)
        : h < 1000.0 ? mix(vec3(0.50, 0.70, 0.36), vec3(0.85, 0.80, 0.50), (h - 300.0) / 700.0)
        : h < 2000.0 ? mix(vec3(0.85, 0.80, 0.50), vec3(0.72, 0.52, 0.32), (h - 1000.0) / 1000.0)
        : h < 3500.0 ? mix(vec3(0.72, 0.52, 0.32), vec3(0.55, 0.50, 0.48), (h - 2000.0) / 1500.0)
        : mix(vec3(0.55, 0.50, 0.48), vec3(0.97, 0.97, 0.98), clamp((h - 3500.0) / 2000.0, 0.0, 1.0));
    }
    return pow(c, vec3(2.2));
  }

  // Periodic value noise with derivatives (period 256)
  float hash2(vec2 p) { p = mod(p, 256.0); return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  vec3 noised(vec2 x) {
    vec2 i = floor(x);
    vec2 f = fract(x);
    vec2 u = f * f * (3.0 - 2.0 * f);
    vec2 du = 6.0 * f * (1.0 - f);
    float a = hash2(i), b = hash2(i + vec2(1.0, 0.0)), c = hash2(i + vec2(0.0, 1.0)), d = hash2(i + vec2(1.0, 1.0));
    float k = a - b - c + d;
    return vec3(a + (b - a) * u.x + (c - a) * u.y + k * u.x * u.y, du * vec2(b - a + k * u.y, c - a + k * u.x));
  }

  // Wave slope in tile directions (x east, y south); octaves smaller than a pixel fade out
  vec2 waveSlope(vec2 t, float pix) {
    vec2 grad = vec2(0.0);
    for (int i = 0; i < 5; i++) {
      float s = uWave[i].x;
      float fade = 1.0 - smoothstep(0.2, 0.8, pix * s);
      if (fade <= 0.0) continue;
      vec2 q = t * s + uWave[i].zw;
      float tt = uTime * (0.30 + 0.07 * float(i));
      vec3 n1 = noised(q + vec2(tt, tt * 0.55));
      vec3 n2 = noised(q * 1.37 + vec2(-tt * 0.8, tt * 0.9) + 17.0);
      grad += (n1.yz + n2.yz) * fade * 0.075;
    }
    return grad;
  }

  void main() {
    if (uDetailOn > 0.5 && uIsDetail < 0.5) {
      vec4 r = uDetailRect;
      vec2 m = (r.zw - r.xy) * 0.08; // overlap a little so no gap shows
      if (vUv.x > r.x + m.x && vUv.x < r.z - m.x && vUv.y > r.y + m.y && vUv.y < r.w - m.y) discard;
    }
    vec2 g = geoUv(vUv);

    // Precise tile position from the vertex shader, recomputed here across the date line
    vec2 tLow = refTile(g);
    vec2 dd = vT0 - tLow;
    dd.x -= uRef.x * floor(dd.x / uRef.x + 0.5);
    float thr = clamp(uRef.x * 0.02, 0.05, 2.0);
    vec2 t = (abs(dd.x) < thr && abs(dd.y) < thr) ? vT0 : tLow;
    vec2 dRx = dFdx(t), dRy = dFdy(t);
    dRx.x -= uRef.x * floor(dRx.x / uRef.x + 0.5);
    dRy.x -= uRef.x * floor(dRy.x / uRef.x + 0.5);
    float pix = max(length(dRx), length(dRy)); // reference tiles per screen pixel
    float groundFoot = max(length(dFdx(vWorldPos)), length(dFdy(vWorldPos))); // world units per pixel

    // ---------- base map: whole-world picture, then ever finer tile windows ----------
    vec3 col = vec3(0.03, 0.07, 0.12);
    if (uUseStatic > 0.5) col = sampleWrapped(uTexture, g).rgb;
    float w, ins;
    vec4 c;
    c = clipSample(uB3T, t, dRx, dRy, uB3L, uB3N, w, ins); col = mix(col, c.rgb / max(c.a, 1e-4), w);
    c = clipSample(uB2T, t, dRx, dRy, uB2L, uB2N, w, ins); col = mix(col, c.rgb / max(c.a, 1e-4), w);
    c = clipSample(uB1T, t, dRx, dRy, uB1L, uB1N, w, ins); col = mix(col, c.rgb / max(c.a, 1e-4), w);
    c = clipSample(uB0T, t, dRx, dRy, uB0L, uB0N, w, ins); col = mix(col, c.rgb / max(c.a, 1e-4), w);
    vec3 baseCol = col;

    // ---------- geography ----------
    float lon = (g.x - 0.5) * 2.0 * PI;
    float lat = (g.y - 0.5) * PI;
    vec3 geoN = vec3(cos(lat) * sin(lon), sin(lat), cos(lat) * cos(lon));
    vec3 east = vec3(cos(lon), 0.0, -sin(lon));
    vec3 north = cross(geoN, east);
    vec3 S = normalize(uSunDirection);
    float d = dot(geoN, S);
    float dayMix = smoothstep(-0.10, 0.10, d);
    vec3 lightFixed = normalize(-east * 0.5 + north * 0.55 + geoN * 0.7);
    vec3 L = normalize(mix(lightFixed, S, uShowDayNight));

    vec3 N = normalize(vWorldNormal) * (gl_FrontFacing ? 1.0 : -1.0);
    vec3 V = normalize(cameraPosition - vWorldPos);

    // ---------- water ----------
    float lum = dot(baseCol, vec3(0.2126, 0.7152, 0.0722));
    float guess = smoothstep(0.07, 0.025, lum) * smoothstep(1.15, 1.8, baseCol.b / max(baseCol.r, 0.004)) * uIsImagery;
    float mv = 0.0, mw = 0.0;
    c = clipSample(uW1T, t, dRx, dRy, uW1L, uW1N, w, ins); mv = mix(mv, c.r / max(c.a, 1e-4), w); mw = max(mw, w);
    c = clipSample(uW0T, t, dRx, dRy, uW0L, uW0N, w, ins); mv = mix(mv, c.r / max(c.a, 1e-4), w); mw = max(mw, w);
    float water = mix(guess, smoothstep(0.36, 0.45, mv), mw);
    // the land/water map is only ~300 m detailed: when zoomed in further on imagery, also require water-like colour
    float maskCoarse = smoothstep(9.0, 12.0, uRef.w) * uIsImagery;
    float looksWet = smoothstep(0.12, 0.04, lum) * smoothstep(0.9, 1.4, (baseCol.b + baseCol.g * 0.5) / max(baseCol.r * 1.5, 0.004));
    water *= mix(1.0, looksWet, maskCoarse);

    // ---------- terrain: colour by height and hillshading ----------
    float shadow = 0.0;
    if (uTerrainOn > 0.5) {
      float h = elevAt(t, dRx, dRy);
      if (uShadows > 0.001) shadow = terrainShadow(t, h, S, geoN, east, north, lat, pix) * uShadows;
      if (uHeightColors > 0.001) {
        float shadeLum = mix(1.0, clamp(lum * 3.0 + 0.55, 0.6, 1.25), uIsImagery * 0.5);
        col = mix(col, hyps(h) * shadeLum, 0.85 * uHeightColors);
      }
      if (uReliefShade > 0.001) {
        float sFine = uE0N.z > 0.5 ? uE0L.x : (uE1N.z > 0.5 ? uE1L.x : (uE2N.z > 0.5 ? uE2L.x : uE3L.x));
        float dlt = max(pix * 1.2, 1.0 / (256.0 * sFine));
        float hE = elevAt(t + vec2(dlt, 0.0), dRx, dRy);
        float hW = elevAt(t - vec2(dlt, 0.0), dRx, dRy);
        float hN = elevAt(t - vec2(0.0, dlt), dRx, dRy);
        float hS = elevAt(t + vec2(0.0, dlt), dRx, dRy);
        float metres = dlt * EQUATOR / uRef.x * max(cos(lat), 0.02);
        float zf = uShadeZ * mix(1.0, 3.0, clamp((6.0 - uRef.w) / 6.0, 0.0, 1.0)); // stronger when zoomed out
        vec2 slope = vec2(hE - hW, hN - hS) / (2.0 * metres) * zf;
        vec3 nT = normalize(geoN - east * slope.x - north * slope.y);
        float ratio = clamp(max(dot(nT, L), 0.0) / max(dot(geoN, L), 0.2), 0.15, 1.9);
        float amt = uReliefShade * (h < 0.0 ? 0.45 : 1.0) * (1.0 - water * uWaterFx * 0.8);
        col *= mix(1.0, ratio, amt);
      }
    }

    // ---------- water effect: deeper colour, moving ripples, sky reflection ----------
    vec3 Nw = N;
    float wfx = water * uWaterFx;
    if (wfx > 0.001) {
      vec2 sl = waveSlope(t, pix);
      vec3 nGeo = normalize(geoN - east * sl.x + north * sl.y);
      // tangent directions of the actual surface (works on every shape)
      vec3 dp1 = dFdx(vWorldPos), dp2 = dFdy(vWorldPos);
      vec3 dp2perp = cross(dp2, N), dp1perp = cross(N, dp1);
      vec3 Tx = dp2perp * dRx.x + dp1perp * dRy.x;
      vec3 Ty = dp2perp * dRx.y + dp1perp * dRy.y;
      if (dot(Tx, Tx) > 1e-20 && dot(Ty, Ty) > 1e-20) {
        Nw = normalize(N - normalize(Tx) * sl.x * 1.2 - normalize(Ty) * sl.y * 1.2);
      }
      vec3 deep = vec3(0.006, 0.03, 0.065);
      vec3 waterCol = mix(col, deep, uIsImagery > 0.5 ? 0.5 : 0.3);
      float rip = clamp(0.8 + 1.4 * (dot(nGeo, L) - dot(geoN, L)), 0.55, 1.35);
      col = mix(col, waterCol * rip, wfx);
    }

    // ---------- cloud shadows (globe): look up the low/mid cloud above, towards the sun ----------
    float sUpC = dot(geoN, S);
    if (uCloudShadow > 0.001 && sUpC > 0.0) {
      // the point on the cloud layer that lies between this spot and the sun
      vec3 pc = geoN * 50.0 + S * (uCloudR - 50.0) / max(sUpC, 0.12);
      vec3 cov = coverAt(normalize(pc), uCloudCover);
      vec3 q = cloudDomain(pc, uTime);
      float lowS = smoothstep(1.0 - cov.r, 1.0 - cov.r + 0.3, cloudShape(q, groundFoot, 1.0)) * (0.6 + 0.4 * cov.r);
      float midS = smoothstep(1.0 - cov.g, 1.0 - cov.g + 0.35, cloudShape(q * 0.7, groundFoot * 0.7, 0.55)) * 0.5;
      float shade = max(lowS, midS) * uCloudShadow * smoothstep(0.0, 0.15, sUpC);
      col *= 1.0 - shade * 0.45;
    }

    // ---------- shadows: like a shade map, cool and see-through ----------
    if (shadow > 0.001) {
      float dim = mix(1.0, 0.0, uShowDayNight * (1.0 - dayMix)); // no double darkening at night
      col = mix(col, col * vec3(0.16, 0.2, 0.32) + vec3(0.004, 0.008, 0.02), shadow * dim);
    }

    // ---------- day / night ----------
    if (uShowDayNight > 0.001) {
      float sunlight = mix(0.45, 1.0, smoothstep(-0.05, 0.45, d));
      float twilight = exp(-pow(d / 0.09, 2.0));
      vec3 day = col * sunlight * mix(vec3(1.0), vec3(1.0, 0.68, 0.45), twilight * 0.55);

      vec3 night = col * mix(0.045, 0.28, 1.0 - uIsImagery);
      float lw, lins;
      vec3 lrgb = vec3(0.0);
      vec4 lc = clipSample(uN1T, t, dRx, dRy, uN1L, uN1N, lw, lins); lrgb = mix(lrgb, lc.rgb / max(lc.a, 1e-4), lw);
      lc = clipSample(uN0T, t, dRx, dRy, uN0L, uN0N, lw, lins); lrgb = mix(lrgb, lc.rgb / max(lc.a, 1e-4), lw);
      // the lights data stops at ~1 km detail: let them fade back when zoomed in further
      float lightsZoomFade = mix(1.0, 0.25, smoothstep(9.0, 13.0, uRef.w));
      float lightLum = dot(lrgb, vec3(0.3, 0.5, 0.2));
      lrgb *= smoothstep(0.06, 0.25, lightLum);
      vec3 lights = pow(lrgb, vec3(1.15)) * vec3(1.0, 0.76, 0.45) * mix(0.9, 2.2, uIsImagery) * lightsZoomFade;
      night += lights;

      // Sun glint on water (3D shapes)
      vec3 Hv = normalize(S + V);
      float glintMask = max(water * uIsImagery, wfx) * (1.0 - 0.6 * smoothstep(0.25, 0.6, lum)) * (1.0 - shadow);
      if (wfx > 0.001) {
        float nh = max(dot(Nw, Hv), 0.0);
        // sharp sparkles only once the waves are big enough to see; from afar a soft sheen
        float waveVis = 1.0 - smoothstep(0.2, 0.8, pix * uWave[2].x);
        float sparkle = mix(pow(nh, 220.0) * 0.4, pow(nh, 600.0) * 3.0, waveVis);
        day += vec3(1.0, 0.9, 0.72) * (sparkle + pow(nh, 40.0) * 0.06) * glintMask * vShape3D * dayMix;
      } else {
        float nh = max(dot(N, Hv), 0.0);
        day += vec3(1.0, 0.88, 0.68) * (pow(nh, 220.0) * 0.4 + pow(nh, 30.0) * 0.05) * glintMask * vShape3D * dayMix;
      }
      vec3 lit = mix(night, day, dayMix);
      col = mix(col, lit, uShowDayNight);
    }

    // sky reflected in the water, strongest at grazing angles
    if (wfx > 0.001) {
      float fres = 0.02 + 0.98 * pow(1.0 - max(dot(Nw, V), 0.0), 5.0);
      vec3 sky = mix(vec3(0.20, 0.36, 0.62), vec3(0.55, 0.68, 0.85), fres);
      float skyLight = mix(1.0, 0.05 + 0.95 * dayMix, uShowDayNight);
      col += sky * min(fres, 0.6) * 0.35 * skyLight * wfx;
    }

    // ---------- overlay (trails, railways, place names) ----------
    if (uOverlayOn > 0.5) {
      vec3 orgb = vec3(0.0);
      float oa = 0.0;
      c = clipSample(uO1T, t, dRx, dRy, uO1L, uO1N, w, ins); orgb = mix(orgb, c.rgb / max(c.a, 1e-4), ins * step(1e-3, c.a)); oa = mix(oa, c.a, ins);
      c = clipSample(uO0T, t, dRx, dRy, uO0L, uO0N, w, ins); orgb = mix(orgb, c.rgb / max(c.a, 1e-4), ins * step(1e-3, c.a)); oa = mix(oa, c.a, ins);
      float keep = mix(1.0, 0.35 + 0.65 * dayMix, uShowDayNight * 0.5); // labels stay readable at night
      col = mix(col, orgb * keep, oa);
    }

    // ---------- atmosphere haze along the globe's edge ----------
    if (uAtmosphere > 0.001) {
      float rim = pow(1.0 - max(dot(N, V), 0.0), 3.0);
      float light = mix(1.0, 0.15 + 0.85 * dayMix, uShowDayNight);
      col = mix(col, vec3(0.32, 0.58, 1.0) * light, rim * 0.6 * uAtmosphere * uHaze);
    }

    // ---------- haze: distant land fades into the sky colour when you are low down ----------
    if (uFogAmount > 0.001) {
      float fd = length(cameraPosition - vWorldPos);
      col = mix(col, uFogColor, uFogAmount * (1.0 - exp(-fd / uFogDist)));
    }

    // ---------- graticule: thin anti-aliased lines every 15 degrees ----------
    if (uShowGrid > 0.5) {
      vec2 gg = g * vec2(24.0, 12.0);
      vec2 fw = max(fwidth(gg), vec2(1e-6));
      vec2 dist = abs(fract(gg - 0.5) - 0.5) / fw;
      float line = 1.0 - min(min(dist.x, dist.y), 1.0);
      vec2 ge = abs(g - 0.5) / max(fwidth(g), vec2(1e-7));
      float equator = 1.0 - min(ge.y / 1.2, 1.0);
      float strength = max(line * 0.11, equator * 0.24);
      col = mix(col, vec3(0.85, 0.92, 1.0), strength);
    }

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`.replace(/EQUATOR/g, EQUATOR_M.toFixed(1));

// Picking: geographic position (for choosing tile detail) or world position (for dragging)
const pickFragmentShader = /* glsl */ `
  ${commonGlsl}
  varying vec2 vUv;
  varying vec2 vT0;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying float vShape3D;
  uniform float uPickMode;
  uniform vec4 uDetailRect;
  uniform float uDetailOn;
  uniform float uIsDetail;
  void main() {
    if (uDetailOn > 0.5 && uIsDetail < 0.5) {
      vec4 r = uDetailRect;
      vec2 m = (r.zw - r.xy) * 0.08;
      if (vUv.x > r.x + m.x && vUv.x < r.z - m.x && vUv.y > r.y + m.y && vUv.y < r.w - m.y) discard;
    }
    if (uPickMode < 0.5) gl_FragColor = vec4(geoUv(vUv), vUv.x, vUv.y + 10.0);
    else gl_FragColor = vec4(vWorldPos, 1.0);
  }
`;

// Glow shell around the globe: brightness depends on how close the view ray
// passes to the surface, lit on the day side, orange at sunrise/sunset.
const atmosphereVertexShader = /* glsl */ `
  varying vec3 vWorld;
  void main() {
    vec4 w = modelMatrix * vec4(position, 1.0);
    vWorld = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`;

const atmosphereFragmentShader = /* glsl */ `
  varying vec3 vWorld;
  uniform float uIntensity;
  uniform float uRadius;
  uniform float uAtmoRadius;
  uniform float uDayNight;
  uniform vec3 uSunDir;
  void main() {
    vec3 ro = cameraPosition;
    vec3 rd = normalize(vWorld - ro);
    float tc = max(dot(-ro, rd), 0.0);
    vec3 cp = ro + rd * tc;
    float dist = length(cp);
    float h = clamp((dist - uRadius) / (uAtmoRadius - uRadius), 0.0, 1.0);
    // rays that would hit the ground are hidden by it; fading them avoids a flickering bright rim
    float glow = pow(1.0 - h, 3.2) * smoothstep(uRadius * 0.997, uRadius * 1.002, dist);
    float sunF = dot(normalize(cp), normalize(uSunDir));
    float lit = mix(1.0, smoothstep(-0.35, 0.25, sunF), uDayNight);
    float sunset = exp(-pow(sunF / 0.2, 2.0)) * uDayNight;
    vec3 col = mix(vec3(0.28, 0.56, 1.0), vec3(1.0, 0.5, 0.25), sunset * 0.55);
    float a = glow * (0.08 + 0.92 * lit) * uIntensity;
    gl_FragColor = vec4(col, a);
  }
`;

const starVertexShader = /* glsl */ `
  attribute float aSize;
  attribute float aBright;
  attribute vec3 aColor;
  attribute float aPhase;
  uniform float uPixelRatio;
  uniform float uTime;
  varying vec3 vColor;
  varying float vBright;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    float twinkle = 0.88 + 0.12 * sin(uTime * (0.6 + fract(aPhase) * 1.4) + aPhase * 6.283);
    vColor = aColor;
    vBright = aBright * twinkle;
    gl_PointSize = aSize * uPixelRatio;
  }
`;

const starFragmentShader = /* glsl */ `
  uniform float uOpacity;
  varying vec3 vColor;
  varying float vBright;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float r2 = dot(c, c) * 4.0;
    float a = exp(-r2 * 5.0) * vBright * uOpacity;
    if (a < 0.003) discard;
    gl_FragColor = vec4(vColor, a);
  }
`;

const skyVertexShader = /* glsl */ `
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const skyFragmentShader = /* glsl */ `
  varying vec3 vDir;
  uniform vec3 uGalNormal;
  uniform vec3 uGalCenter;
  uniform float uOpacity;
  float hash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float noise(vec3 x) {
    vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
  }
  float fbm(vec3 p) { float v = 0.0; float a = 0.5; for (int i = 0; i < 5; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; } return v; }
  void main() {
    vec3 d = normalize(vDir);
    float h = dot(d, uGalNormal);
    float band = exp(-pow(h / 0.17, 2.0));
    float core = exp(-pow(distance(d, uGalCenter) / 0.55, 2.0));
    float clouds = fbm(d * 4.0);
    float dust = smoothstep(0.45, 0.75, fbm(d * 7.0 + 3.1)) * exp(-pow(h / 0.05, 2.0));
    float glow = band * (0.35 + 0.9 * clouds) * (0.55 + 0.9 * core) * (1.0 - 0.75 * dust);
    vec3 col = mix(vec3(0.42, 0.5, 0.75), vec3(0.95, 0.82, 0.68), core * 0.7) * glow * 0.085;
    col += vec3(0.35, 0.18, 0.45) * smoothstep(0.62, 0.85, fbm(d * 2.2 + 7.0)) * 0.02;
    gl_FragColor = vec4(col * uOpacity, 1.0);
  }
`;

// Daytime sky seen from low down: blue overhead, pale at the horizon, warm towards a low sun
const daySkyVertexShader = /* glsl */ `
  varying vec3 vDir;
  void main() {
    vDir = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const daySkyFragmentShader = /* glsl */ `
  varying vec3 vDir;
  uniform vec3 uUp;
  uniform vec3 uSun;
  uniform float uAmount;
  uniform float uDay;
  uniform float uDip; // sine of how far the horizon sits below level
  void main() {
    vec3 d = normalize(vDir);
    float e = (dot(d, uUp) + uDip) / (1.0 + uDip);
    float sunE = dot(uSun, uUp);
    vec3 zenith = vec3(0.16, 0.38, 0.78);
    vec3 horizon = vec3(0.66, 0.80, 0.95);
    vec3 col = mix(horizon, zenith, pow(clamp(e, 0.0, 1.0), 0.45));
    // warm glow along the horizon on the side of a low sun
    vec3 hd = d - uUp * e;
    vec3 hs = uSun - uUp * sunE;
    float sunSide = (length(hd) > 1e-4 && length(hs) > 1e-4) ? max(dot(normalize(hd), normalize(hs)), 0.0) : 0.0;
    float low = 1.0 - smoothstep(0.0, 0.35, sunE);
    col = mix(col, vec3(1.0, 0.56, 0.30), low * pow(sunSide, 3.0) * exp(-max(e, 0.0) * 7.0) * 0.85);
    // the sun and the bright haze around it
    float cs = max(dot(d, uSun), 0.0);
    col += vec3(1.0, 0.92, 0.75) * (pow(cs, 900.0) * 6.0 + pow(cs, 14.0) * 0.22) * step(-0.02, sunE);
    col *= mix(0.03, 1.0, uDay);
    gl_FragColor = vec4(col, uAmount * uDay);
  }
`;

// Glow around any 3D shape: drawn on the inside of a slightly larger copy of the shape
const haloFragmentShader = /* glsl */ `
  varying vec2 vUv;
  varying vec2 vT0;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying float vShape3D;
  uniform float uHaloIntensity;
  uniform float uDayNight;
  uniform vec3 uSunDirection;
  void main() {
    vec3 N = normalize(vWorldNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    float edge = clamp(-dot(N, V), 0.0, 1.0);    // 0 at the outer edge of the glow, rising inwards
    float glow = pow(edge, 1.6) * (1.0 - smoothstep(0.55, 1.0, edge) * 0.6);
    float lit = mix(1.0, smoothstep(-0.4, 0.3, dot(N, normalize(uSunDirection))), uDayNight);
    vec3 col = vec3(0.30, 0.56, 1.0);
    gl_FragColor = vec4(col, glow * (0.1 + 0.9 * lit) * uHaloIntensity * 0.9);
  }
`;

// Ice hanging from the rim of the disc world: uneven icicles, pale blue, glinting
const iceVertexShader = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vWorld;
  void main() {
    vUv = uv;
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vec4 w = modelMatrix * vec4(position, 1.0);
    vWorld = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`;

const iceFragmentShader = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vWorld;
  uniform float uOpacity;
  uniform float uDayNight;
  uniform vec3 uSunDirection;
  float h1(float x) { return fract(sin(x * 127.1) * 43758.5453); }
  float n1(float x) { float i = floor(x); float f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(h1(i), h1(i + 1.0), f); }
  void main() {
    float a = vUv.x * 1440.0;
    // icicles: a thin sheet of ice everywhere, long spikes here and there
    float spike = pow(n1(a * 0.9), 3.0) * 0.85 + n1(a * 0.21) * 0.12;
    float tip = 0.06 + spike;
    float down = 1.0 - vUv.y;                       // 0 at the rim, 1 at the bottom of the band
    float width = fract(a * 0.9);
    float taper = 1.0 - abs(width - 0.5) * 2.0;     // icicles narrow towards their tips
    float len = mix(0.06, tip, smoothstep(0.0, 0.25, taper));
    if (down > len) discard;
    vec3 V = normalize(cameraPosition - vWorld);
    vec3 N = normalize(vNormalW) * (gl_FrontFacing ? 1.0 : -1.0);
    float fres = pow(1.0 - abs(dot(N, V)), 2.0);
    float light = mix(1.0, 0.25 + 0.75 * max(dot(N, normalize(uSunDirection)) * 0.5 + 0.5, 0.0), uDayNight);
    vec3 col = mix(vec3(0.62, 0.80, 0.95), vec3(0.92, 0.97, 1.0), fres) * light;
    col *= mix(1.0, 0.75, down / max(len, 1e-3));   // a little deeper blue towards the tips
    gl_FragColor = vec4(col, uOpacity * (0.82 + 0.18 * fres));
  }
`;

// Auroras: vertical curtains, green low down and red/purple higher up, rippling slowly
const auroraVertexShader = /* glsl */ `
  attribute float aAngle;
  attribute float aHeight;
  attribute float aBand;
  varying float vAngle;
  varying float vHeight;
  varying float vBand;
  varying vec3 vWorld;
  void main() {
    vAngle = aAngle;
    vHeight = aHeight;
    vBand = aBand;
    vec4 w = modelMatrix * vec4(position, 1.0);
    vWorld = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`;

const auroraFragmentShader = /* glsl */ `
  varying float vAngle;
  varying float vHeight;
  varying float vBand;
  varying vec3 vWorld;
  uniform float uTime;
  uniform float uIntensity;
  uniform vec3 uSun;
  float h1(float x) { return fract(sin(x * 91.7) * 43758.5453); }
  float n1(float x) { float i = floor(x); float f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(h1(i), h1(i + 1.0), f); }
  void main() {
    float t = uTime;
    float a = vAngle;
    // bright folds that drift along the oval, with fine vertical rays
    float folds = n1(a * 9.0 + t * 0.05) * 0.7 + n1(a * 23.0 - t * 0.09) * 0.5;
    float rays = 0.55 + 0.45 * n1(a * 420.0 + n1(a * 30.0 + t * 0.2) * 8.0);
    float h = vHeight;
    float lower = smoothstep(0.0, 0.06, h) * exp(-h * 3.2);       // sharp bottom edge, fading upwards
    vec3 green = vec3(0.25, 1.0, 0.55) * lower;
    vec3 red = vec3(0.75, 0.15, 0.45) * smoothstep(0.25, 0.7, h) * (1.0 - h) * 0.6;
    if (vBand > 0.5) {
      // seen from above: a soft green ribbon, brightest in the middle
      float across = exp(-h * h * 3.0);
      green = vec3(0.25, 1.0, 0.55) * across * 0.55;
      red = vec3(0.6, 0.15, 0.4) * across * 0.12;
      rays = 1.0;
    }
    float glowAmt = (0.25 + smoothstep(0.35, 0.9, folds)) * rays;
    // only seen in a dark sky
    float sunUp = dot(normalize(vWorld), normalize(uSun));
    float dark = smoothstep(0.02, -0.18, sunUp);
    gl_FragColor = vec4((green + red) * glowAmt * uIntensity * dark * 2.2, 1.0);
  }
`;

// Volumetric clouds around the globe, shaped by current cloud cover (low / mid / high layers)
const cloudVertexShader = /* glsl */ `
  varying vec3 vWorld;
  void main() {
    vec4 w = modelMatrix * vec4(position, 1.0);
    vWorld = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`;

const cloudFragmentShader = /* glsl */ `
  varying vec3 vWorld;
  uniform sampler2D uCover;     // r = low, g = mid, b = high cloud cover (0..1), equirectangular
  uniform float uOpacity;
  uniform float uR;             // ground
  uniform float uRb;            // cloud base
  uniform float uRt;            // cloud top
  uniform vec3 uSun;
  uniform float uDayNight;
  uniform float uTime;
  uniform float uPixelAngle;    // radians per screen pixel
  #define PI 3.14159265359
  ${cloudNoiseGlsl}

  float hg(float c, float g) { float g2 = g * g; return (1.0 - g2) / pow(1.0 + g2 - 2.0 * g * c, 1.5) / (4.0 * PI); }

  // Cloud density. Low cloud: puffy heaps. Mid: smooth sheets. High: thin streaks along the wind.
  float density(vec3 p, float footprint) {
    float r = length(p);
    float h = (r - uRb) / (uRt - uRb);              // 0 at cloud base, 1 at the top
    if (h < 0.0 || h > 1.0) return 0.0;
    vec3 n = p / r;
    vec3 cov = coverAt(n, uCover);
    float lowT = smoothstep(0.0, 0.04, h) * (1.0 - smoothstep(0.16, 0.34, h));
    float midT = smoothstep(0.26, 0.34, h) * (1.0 - smoothstep(0.52, 0.62, h));
    float highT = smoothstep(0.7, 0.78, h) * (1.0 - smoothstep(0.92, 1.0, h));
    float lowC = cov.r * lowT, midC = cov.g * midT, highC = cov.b * highT;
    if (max(max(lowC, midC), highC) < 0.02) return 0.0;
    vec3 q = cloudDomain(p, uTime);
    float d = 0.0;
    if (lowC > 0.0) {
      // heaps: rounder tops, flat bases
      float sh = cloudShape(q, footprint, 1.0);
      float top = 1.0 - smoothstep(0.0, 0.32, h) * 0.55;      // heaps narrow towards their tops
      float e0 = 1.0 - lowC * top;
      float edge = smoothstep(e0, e0 + mix(0.26, 0.07, cloudDetail(footprint, 12.5)), sh);
      float core = smoothstep(e0, e0 + 0.4, sh);                 // thicker towards the middle of each heap
      d = max(d, edge * (0.18 + 1.6 * core * core) * (0.55 + 0.45 * lowC));
    }
    if (midC > 0.0) {
      float sh = cloudShape(q * 0.7, footprint * 0.7, 0.55);
      d = max(d, smoothstep(1.0 - midC, 1.0 - midC + 0.26, sh) * (0.18 + 0.37 * smoothstep(1.0 - midC, 1.0 - midC + 0.5, sh)));
    }
    if (highC > 0.0) {
      // streaks: squash the noise along the local east-west direction
      vec3 east = normalize(cross(vec3(0.0, 1.0, 0.0), n) + 1e-5);
      vec3 qs = q - east * dot(q, east) * 0.8;
      float sh = cloudShape(qs * 1.4, footprint * 1.4, 0.7);
      d = max(d, smoothstep(1.0 - highC * 0.8, 1.0 - highC * 0.8 + 0.3, sh) * 0.22);
    }
    return d;
  }

  vec2 sphereHit(vec3 ro, vec3 rd, float R) {
    float b = dot(ro, rd);
    float c = dot(ro, ro) - R * R;
    float d = b * b - c;
    if (d < 0.0) return vec2(1e9, -1e9);
    float s = sqrt(d);
    return vec2(-b - s, -b + s);
  }

  void main() {
    vec3 ro = cameraPosition;
    vec3 rd = normalize(vWorld - ro);
    vec2 top = sphereHit(ro, rd, uRt);
    if (top.y < 0.0) discard;
    float t0 = max(top.x, 0.0);
    float t1 = top.y;
    vec2 ground = sphereHit(ro, rd, uR);
    if (ground.x > 0.0) t1 = min(t1, ground.x);
    vec2 base = sphereHit(ro, rd, uRb);
    if (base.x > t0 && base.x < t1) t1 = base.x;
    if (t1 <= t0) discard;

    const int STEPS = 24;
    float dt = (t1 - t0) / float(STEPS);
    // jitter the start a little per pixel so the steps don't show as bands
    float jit = 0.5;
    float trans = 1.0;
    vec3 col = vec3(0.0);
    vec3 S = normalize(uSun);
    float cosA = dot(rd, S);
    float phase = mix(hg(cosA, 0.6), hg(cosA, -0.2), 0.35) * 4.0 * PI;   // bright rim towards the sun
    float thick = uRt - uRb;
    for (int i = 0; i < STEPS; i++) {
      float t = t0 + (float(i) + jit) * dt;
      vec3 p = ro + rd * t;
      float foot = t * uPixelAngle;
      float d = density(p, foot);
      if (d <= 0.002) continue;
      // light reaching this point: cloud between it and the sun (two samples)
      float tow = density(p + S * thick * 0.18, foot * 4.0) + density(p + S * thick * 0.5, foot * 8.0) * 0.7;
      float sunUp = dot(normalize(p), S);
      float day = mix(1.0, smoothstep(-0.12, 0.06, sunUp), uDayNight);
      vec3 sunCol = mix(vec3(1.0, 0.55, 0.32), vec3(1.0, 0.97, 0.92), smoothstep(-0.02, 0.35, sunUp));
      float beer = max(exp(-tow * 4.0), 0.22 * exp(-tow * 0.6));   // multiple scattering keeps cores from going grey
      float powder = 1.0 - exp(-d * 6.0);                      // thin edges glow, dense cores are darker
      float hNorm = clamp((length(p) - uRb) / thick, 0.0, 1.0);
      vec3 amb = mix(vec3(0.42, 0.48, 0.58), vec3(0.7, 0.78, 0.9), hNorm);   // darker cloud bases
      vec3 c = sunCol * beer * mix(0.6, 1.0, powder) * mix(1.0, phase, 0.6) * 1.1 * day + amb * 0.55 * mix(0.05, 1.0, day);
      float a = 1.0 - exp(-d * dt * 190.0);
      col += trans * a * c;
      trans *= 1.0 - a;
      if (trans < 0.015) break;
    }
    float alpha = (1.0 - trans) * uOpacity;
    if (alpha < 0.003) discard;
    gl_FragColor = vec4(col / max(1.0 - trans, 1e-4), alpha);
  }
`;

function createGlowTexture(stops: [number, string][]): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  stops.forEach(([o, c]) => g.addColorStop(o, c));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function loadStaticTexture(url: string): Promise<THREE.Texture> {
  return new Promise((resolve, reject) => {
    new THREE.TextureLoader().load(url, (t) => {
      t.colorSpace = THREE.SRGBColorSpace;
      t.wrapS = THREE.RepeatWrapping;
      t.wrapT = THREE.ClampToEdgeWrapping;
      t.minFilter = THREE.LinearMipmapLinearFilter;
      t.magFilter = THREE.LinearFilter;
      t.anisotropy = 8;
      resolve(t);
    }, undefined, reject);
  });
}

/* ------------------------------------------------------------------ */
/* Component                                                            */
/* ------------------------------------------------------------------ */

interface Layers {
  base: ClipLayer;
  overlay: ClipLayer;
  elev: ClipLayer;
  water: ClipLayer;
  night: ClipLayer;
}

const MapCanvas: React.FC<MapCanvasProps> = ({ settings, sidebarOffset, resetOrbitTrigger }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const materialRef = useRef<THREE.ShaderMaterial | null>(null);
  const controlsRef = useRef<MapControls | null>(null);
  const layersRef = useRef<Layers | null>(null);
  const settingsRef = useRef<MapSettings>(settings);
  const sidebarOffsetRef = useRef<number>(sidebarOffset);
  const currentSidebarOffsetRef = useRef<number>(sidebarOffset);
  const orbitResetTargetRef = useRef<THREE.Vector3 | null>(null);
  const lodKickRef = useRef(0);
  const staticLoadingRef = useRef(false);   // Blue Marble picture loading
  const switchAtRef = useRef(0);            // when the map or overlay was last switched
  const [sceneId, setSceneId] = useState(0);
  const compassRef = useRef<HTMLDivElement>(null);
  const tiltLabelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    settingsRef.current = settings;
    sidebarOffsetRef.current = sidebarOffset;
    lodKickRef.current++;
  }, [settings, sidebarOffset]);

  // Reset view: swing the camera back in front of the target, keeping zoom
  useEffect(() => {
    if (resetOrbitTrigger > 0 && controlsRef.current) {
      const controls = controlsRef.current;
      const camera = rendererRef.current ? (controls as any).camera as THREE.PerspectiveCamera : null;
      if (!camera) return;
      const target = controls.target.clone();
      const distance = controls.base.distanceTo(target);
      controls.resetTilt();
      orbitResetTargetRef.current = settingsRef.current.viewMode === 'DISC'
        ? discViewPosition(target, distance)
        : new THREE.Vector3(target.x, target.y, target.z + distance);
    }
  }, [resetOrbitTrigger]);

  // Base map
  useEffect(() => {
    let cancelled = false;
    const layers = layersRef.current;
    const material = materialRef.current;
    if (!layers || !material) return;
    const map = BASE_MAPS[settings.mapLayer] ?? BASE_MAPS.BLUE_MARBLE;
    layers.base.setSource(map.source);
    switchAtRef.current = performance.now();
    material.uniforms.uIsImagery.value = map.imagery ? 1 : 0;
    lodKickRef.current++;
    if (map.staticUrl) {
      staticLoadingRef.current = true;
      loadStaticTexture(map.staticUrl).then((tex) => {
        if (cancelled || !materialRef.current) { tex.dispose(); return; }
        const u = materialRef.current.uniforms;
        (u.uTexture.value as THREE.Texture)?.dispose();
        u.uTexture.value = tex;
        u.uUseStatic.value = 1;
        staticLoadingRef.current = false;
      }).catch(() => { staticLoadingRef.current = false; });
    } else {
      material.uniforms.uUseStatic.value = 0;
    }
    return () => { cancelled = true; };
  }, [settings.mapLayer, sceneId]);

  // Overlay
  useEffect(() => {
    const layers = layersRef.current;
    const material = materialRef.current;
    if (!layers || !material) return;
    const src = settings.overlayLayer === 'NONE' ? null : settings.overlayLayer === 'PISTES' ? skiResortSource(() => { layersRef.current?.overlay.setSource(skiResortSource()); lodKickRef.current++; }) : OVERLAYS[settings.overlayLayer];
    layers.overlay.setSource(src);
    switchAtRef.current = performance.now();
    material.uniforms.uOverlayOn.value = src ? 1 : 0;
    lodKickRef.current++;
  }, [settings.overlayLayer, sceneId]);

  // Elevation (relief or colour by height)
  const terrainOn = settings.showRelief || settings.showHeightColors || settings.shading !== 'NONE';
  useEffect(() => {
    const layers = layersRef.current;
    if (!layers) return;
    layers.elev.setSource(terrainOn ? ELEVATION : null);
    lodKickRef.current++;
  }, [terrainOn, sceneId]);

  // Water mask: needed for sun glint (day/night) and the water effect
  const waterNeeded = settings.showDayNight || settings.showWater;
  useEffect(() => {
    const layers = layersRef.current;
    if (!layers || !waterNeeded || layers.water.enabled) return;
    layers.water.setSource(WATER_MASK);
    layers.night.setSource(NIGHT_LIGHTS);
    lodKickRef.current++;
  }, [waterNeeded, sceneId]);

  useEffect(() => {
    if (!containerRef.current || rendererRef.current) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x01020a);
    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 20000);
    {
      // Start far enough back that the globe fits on narrow (phone) screens too
      const tanHalf = Math.tan(THREE.MathUtils.degToRad(22.5));
      camera.position.set(0, 0, Math.max(250, (SPHERE_RADIUS * 1.3) / (tanHalf * camera.aspect)));
    }

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;
    const canPickFloat = renderer.extensions.has('EXT_color_buffer_float');

    // ---------- tile layers ----------
    const layers: Layers = {
      base: new ClipLayer([{ N: 8, dz: 0 }, { N: 8, dz: -2 }, { N: 8, dz: -4 }, { N: 8, fixedZ: 3 }], false),
      overlay: new ClipLayer([{ N: 8, dz: 0 }, { N: 8, dz: -2 }], false),
      elev: new ClipLayer([{ N: 8, dz: 0 }, { N: 8, dz: -2 }, { N: 8, dz: -4 }, { N: 8, fixedZ: 3 }], true),
      water: new ClipLayer([{ N: 4, dz: -1 }, { N: 8, fixedZ: 3 }], true),
      night: new ClipLayer([{ N: 8, dz: -1 }, { N: 8, fixedZ: 3 }], false),
    };
    layersRef.current = layers;
    const levelUniforms = (p: string, layer: ClipLayer) => {
      const u: Record<string, any> = {};
      layer.levels.forEach((l, i) => { u[`${p}${i}T`] = l.uTex; u[`${p}${i}L`] = l.uL; u[`${p}${i}N`] = l.uLn; });
      return u;
    };

    // ---------- the map surface ----------
    const empty = new THREE.DataTexture(new Uint8Array([10, 20, 35, 255]), 1, 1);
    empty.needsUpdate = true;
    const uniforms: Record<string, THREE.IUniform> = {
      uRevT: { value: 0 }, uSphereW: { value: 0 }, uCylinderW: { value: 0 }, uConeW: { value: 0 }, uDiscW: { value: 0 }, uTorusT: { value: 0 },
      uMercatorT: { value: 0 }, uGallPetersT: { value: 0 }, uSinusoidalT: { value: 0 }, uRobinsonT: { value: 0 }, uInfiniteT: { value: 0 },
      uRef: { value: new THREE.Vector4(1, 0, 0, 0) },
      uRelief: { value: 0 },
      uTexture: { value: empty },
      uUseStatic: { value: 0 },
      uOverlayOn: { value: 0 },
      uShowGrid: { value: settingsRef.current.showGrid ? 1 : 0 },
      uShowDayNight: { value: settingsRef.current.showDayNight ? 1 : 0 },
      uIsImagery: { value: BASE_MAPS[settingsRef.current.mapLayer]?.imagery ? 1 : 0 },
      uAtmosphere: { value: 0 },
      uHaze: { value: 1 },
      uWaterFx: { value: 0 },
      uReliefShade: { value: 0 },
      uShadeZ: { value: 2 },
      uHeightColors: { value: 0 },
      uTerrainOn: { value: 0 },
      uShadows: { value: 0 },
      uInflate: { value: 0 },
      uWarp: { value: 1 },
      uUvRect: { value: new THREE.Vector4(0, 0, 1, 1) },
      uVertSpacing: { value: 1 / 720 },
      uDetailRect: { value: new THREE.Vector4(0, 0, 0, 0) },
      uFogColor: { value: new THREE.Vector3(0.35, 0.58, 0.89) },
      uFogAmount: { value: 0 },
      uFogDist: { value: 1.5 },
      uCloudCover: { value: null as unknown as THREE.Texture },
      uCloudShadow: { value: 0 },
      uCloudR: { value: SPHERE_RADIUS * (1 + 2.5 / 6371) },
      uDetailOn: { value: 0 },
      uIsDetail: { value: 0 },
      uTime: { value: 0 },
      uWave: { value: WAVE_LENGTHS.map(() => new THREE.Vector4()) },
      uSunDirection: { value: new THREE.Vector3(1, 0, 0) },
      ...levelUniforms('uB', layers.base),
      ...levelUniforms('uO', layers.overlay),
      ...levelUniforms('uE', layers.elev),
      ...levelUniforms('uW', layers.water),
      ...levelUniforms('uN', layers.night),
    };
    const material = new THREE.ShaderMaterial({ vertexShader: mapVertexShader, fragmentShader: mapFragmentShader, uniforms, side: THREE.DoubleSide });
    materialRef.current = material;

    const geometry = new THREE.PlaneGeometry(1, 1, 720, 360);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.scale.setScalar(MESH_SCALE);
    mesh.frustumCulled = false; // the shader moves vertices far outside the plane's bounds
    scene.add(mesh);

    // ---------- detail mesh: a fine grid around the view, for real 3D relief close up ----------
    const DETAIL_SEG = 384;
    const detailRect = new THREE.Vector4(0, 0, 1, 1); // offset u, offset v, width, height
    const detailUniforms = { uUvRect: { value: detailRect }, uVertSpacing: { value: 1 / DETAIL_SEG }, uIsDetail: { value: 1 }, uWarp: { value: 2.6 } };
    const detailGeometry = new THREE.PlaneGeometry(1, 1, DETAIL_SEG, DETAIL_SEG);
    const detailMaterial = new THREE.ShaderMaterial({ vertexShader: mapVertexShader, fragmentShader: mapFragmentShader, uniforms: { ...uniforms, ...detailUniforms }, side: THREE.DoubleSide });
    const detailMesh = new THREE.Mesh(detailGeometry, detailMaterial);
    detailMesh.scale.setScalar(MESH_SCALE);
    detailMesh.frustumCulled = false;
    detailMesh.visible = false;
    scene.add(detailMesh);

    // ---------- picking (same geometry, tiny float render targets) ----------
    const pickScene = new THREE.Scene();
    const pickMaterial = new THREE.ShaderMaterial({
      vertexShader: mapVertexShader,
      fragmentShader: pickFragmentShader,
      uniforms: { ...uniforms, uPickMode: { value: 0 } },
      side: THREE.DoubleSide,
    });
    const pickMesh = new THREE.Mesh(geometry, pickMaterial);
    pickMesh.scale.setScalar(MESH_SCALE);
    pickMesh.frustumCulled = false;
    pickScene.add(pickMesh);
    const pickDetailMaterial = new THREE.ShaderMaterial({
      vertexShader: mapVertexShader,
      fragmentShader: pickFragmentShader,
      uniforms: { ...uniforms, ...detailUniforms, uPickMode: pickMaterial.uniforms.uPickMode },
      side: THREE.DoubleSide,
    });
    const pickDetailMesh = new THREE.Mesh(detailGeometry, pickDetailMaterial);
    pickDetailMesh.scale.setScalar(MESH_SCALE);
    pickDetailMesh.frustumCulled = false;
    pickDetailMesh.visible = false;
    pickScene.add(pickDetailMesh);
    const GRID_W = 48, GRID_H = 28;
    const rtType = canPickFloat ? THREE.FloatType : THREE.HalfFloatType;
    const gridTarget = new THREE.WebGLRenderTarget(GRID_W, GRID_H, { type: rtType, format: THREE.RGBAFormat, depthBuffer: true });
    const pointTarget = new THREE.WebGLRenderTarget(1, 1, { type: rtType, format: THREE.RGBAFormat, depthBuffer: true });
    const gridBuf = new Float32Array(GRID_W * GRID_H * 4);
    const pointBuf = new Float32Array(4);
    const halfBuf = new Uint16Array(GRID_W * GRID_H * 4);
    const clearColor = new THREE.Color();

    const renderPick = (target: THREE.WebGLRenderTarget, mode: number) => {
      pickMaterial.uniforms.uPickMode.value = mode;
      // Near plane just in front of the closest surface. Too small a near plane ruins
      // depth precision and the pick can land on the far side of the globe.
      const near = camera.near, far = camera.far;
      camera.near = pickNear();
      camera.updateProjectionMatrix();
      const prevTarget = renderer.getRenderTarget();
      renderer.getClearColor(clearColor);
      const prevAlpha = renderer.getClearAlpha();
      renderer.setRenderTarget(target);
      renderer.setClearColor(0x000000, 0);
      renderer.clear();
      renderer.render(pickScene, camera);
      renderer.setRenderTarget(prevTarget);
      renderer.setClearColor(clearColor, prevAlpha);
      camera.near = near;
      camera.far = far;
      camera.updateProjectionMatrix();
    };
    const readTarget = (target: THREE.WebGLRenderTarget, w: number, h: number, out: Float32Array) => {
      if (canPickFloat) { renderer.readRenderTargetPixels(target, 0, 0, w, h, out); return; }
      const tmp = w * h * 4 === halfBuf.length ? halfBuf : new Uint16Array(w * h * 4);
      renderer.readRenderTargetPixels(target, 0, 0, w, h, tmp);
      for (let i = 0; i < w * h * 4; i++) out[i] = THREE.DataUtils.fromHalfFloat(tmp[i]);
    };
    const offsetX = () => currentSidebarOffsetRef.current / 2;
    const reliefMax = () => (material.uniforms.uRelief.value as number) * 9000 * MESH_SCALE; // Everest, in world units
    const globeSettled = () => progress.rev > 0.99 && weights.sphere > 0.99;
    const flatNow = () => progress.rev < 1e-4 && progress.torus < 1e-4;
    const pickNear = () => {
      let closest = camera.near * 2;
      if (globeSettled()) closest = camera.position.length() - SPHERE_RADIUS - reliefMax();
      else if (flatNow()) closest = camera.position.z - reliefMax();
      return Math.max(closest * 0.5, 1e-5);
    };
    const pickRaycaster = new THREE.Raycaster();
    const pickNdc = new THREE.Vector2();

    /** World position of the surface under a screen point (client pixels), or null. */
    const pickWorld = (clientX: number, clientY: number): THREE.Vector3 | null => {
      const W = window.innerWidth, H = window.innerHeight;
      const ox = offsetX();
      camera.setViewOffset(W, H, ox + clientX, clientY, 1, 1);
      renderPick(pointTarget, 1);
      camera.setViewOffset(W, H, ox, 0, W, H);
      readTarget(pointTarget, 1, 1, pointBuf);
      let hit = pointBuf[3] < 0.5 ? null : new THREE.Vector3(pointBuf[0], pointBuf[1], pointBuf[2]);
      if (globeSettled()) {
        // Safety net on the globe: the visible point must be on the near side
        camera.updateMatrixWorld();
        pickNdc.set((clientX / W) * 2 - 1, -(clientY / H) * 2 + 1);
        pickRaycaster.setFromCamera(pickNdc, camera);
        const ray = pickRaycaster.ray;
        const front = ray.intersectSphere(new THREE.Sphere(new THREE.Vector3(), SPHERE_RADIUS), new THREE.Vector3());
        const slack = reliefMax() * 2 + SPHERE_RADIUS * 0.002;
        if (hit && (hit.dot(camera.position) <= 0 || (front && hit.distanceTo(camera.position) > front.distanceTo(camera.position) + slack))) {
          hit = front;
        } else if (!hit && front) {
          hit = front;
        }
      }
      return hit;
    };

    // ---------- controls ----------
    const controls = new MapControls(camera, renderer.domElement);
    (controls as any).camera = camera;
    controlsRef.current = controls;
    controls.pickWorld = pickWorld;
    controls.onStart = () => { orbitResetTargetRef.current = null; };

    // ---------- atmosphere glow shell (globe only) ----------
    const ATMO_RADIUS = SPHERE_RADIUS * 1.14;
    const atmoMaterial = new THREE.ShaderMaterial({
      vertexShader: atmosphereVertexShader,
      fragmentShader: atmosphereFragmentShader,
      uniforms: {
        uIntensity: { value: 0 },
        uRadius: { value: SPHERE_RADIUS },
        uAtmoRadius: { value: ATMO_RADIUS },
        uDayNight: { value: 1 },
        uSunDir: { value: new THREE.Vector3(1, 0, 0) },
      },
      transparent: true,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      // the shader already knows where the Earth blocks the glow; a depth test here fought with
      // the globe's edge and made the rim shimmer
      depthTest: false,
    });
    const atmoGeometry = new THREE.SphereGeometry(ATMO_RADIUS, 96, 64);
    const atmosphere = new THREE.Mesh(atmoGeometry, atmoMaterial);
    atmosphere.visible = false;
    scene.add(atmosphere);

    // ---------- star field + Milky Way (kept centred on the camera = infinitely far) ----------
    const sky = new THREE.Group();
    scene.add(sky);
    const galNormal = new THREE.Vector3(0.35, 0.86, 0.38).normalize();
    const galCenter = new THREE.Vector3(0.82, -0.2, -0.53).normalize().projectOnPlane(galNormal).normalize();
    const skyMaterial = new THREE.ShaderMaterial({
      vertexShader: skyVertexShader,
      fragmentShader: skyFragmentShader,
      uniforms: { uGalNormal: { value: galNormal }, uGalCenter: { value: galCenter }, uOpacity: { value: 1 } },
      side: THREE.BackSide,
      depthWrite: false,
      depthTest: false,
    });
    const skyGeometry = new THREE.SphereGeometry(5050, 64, 32);
    const skyMesh = new THREE.Mesh(skyGeometry, skyMaterial);
    skyMesh.renderOrder = -2;
    sky.add(skyMesh);

    const STAR_COUNT = 9000;
    const BAND_COUNT = 9000;
    const total = STAR_COUNT + BAND_COUNT;
    const starPos = new Float32Array(total * 3);
    const starSize = new Float32Array(total);
    const starBright = new Float32Array(total);
    const starColor = new Float32Array(total * 3);
    const starPhase = new Float32Array(total);
    const e1 = new THREE.Vector3().crossVectors(galNormal, new THREE.Vector3(0, 0, 1)).normalize();
    const e2 = new THREE.Vector3().crossVectors(galNormal, e1).normalize();
    const tmp = new THREE.Vector3();
    const gauss = () => { let s = 0; for (let k = 0; k < 4; k++) s += Math.random(); return (s - 2) / 0.577; };
    const palette = [new THREE.Color(0.68, 0.78, 1.0), new THREE.Color(0.85, 0.9, 1.0), new THREE.Color(1, 1, 1), new THREE.Color(1.0, 0.93, 0.8), new THREE.Color(1.0, 0.8, 0.6)];
    for (let i = 0; i < total; i++) {
      const inBand = i >= STAR_COUNT;
      if (inBand) {
        const a = Math.random() * Math.PI * 2;
        tmp.copy(e1).multiplyScalar(Math.cos(a)).addScaledVector(e2, Math.sin(a)).addScaledVector(galNormal, gauss() * 0.07).normalize();
      } else {
        const theta = 2 * Math.PI * Math.random();
        const phi = Math.acos(2 * Math.random() - 1);
        tmp.set(Math.sin(phi) * Math.cos(theta), Math.sin(phi) * Math.sin(theta), Math.cos(phi));
      }
      tmp.multiplyScalar(5000);
      starPos.set([tmp.x, tmp.y, tmp.z], i * 3);
      const m = Math.pow(Math.random(), inBand ? 9 : 6);
      starSize[i] = (inBand ? 1.6 : 2.0) + m * 7.0;
      starBright[i] = (inBand ? 0.22 : 0.3) + m * 0.9 + Math.random() * 0.2;
      const c = palette[Math.min(palette.length - 1, Math.floor(Math.pow(Math.random(), 1.4) * palette.length))];
      starColor.set([c.r, c.g, c.b], i * 3);
      starPhase[i] = Math.random() * 10;
    }
    const starGeometry = new THREE.BufferGeometry();
    starGeometry.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    starGeometry.setAttribute('aSize', new THREE.BufferAttribute(starSize, 1));
    starGeometry.setAttribute('aBright', new THREE.BufferAttribute(starBright, 1));
    starGeometry.setAttribute('aColor', new THREE.BufferAttribute(starColor, 3));
    starGeometry.setAttribute('aPhase', new THREE.BufferAttribute(starPhase, 1));
    const starMaterial = new THREE.ShaderMaterial({
      vertexShader: starVertexShader,
      fragmentShader: starFragmentShader,
      uniforms: { uPixelRatio: { value: renderer.getPixelRatio() }, uTime: { value: 0 }, uOpacity: { value: 1 } },
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const stars = new THREE.Points(starGeometry, starMaterial);
    stars.renderOrder = -1;
    stars.frustumCulled = false;
    sky.add(stars);

    // ---------- daytime sky, for low views ----------
    const daySkyMaterial = new THREE.ShaderMaterial({
      vertexShader: daySkyVertexShader,
      fragmentShader: daySkyFragmentShader,
      uniforms: { uUp: { value: new THREE.Vector3(0, 1, 0) }, uSun: { value: new THREE.Vector3(1, 0, 0) }, uAmount: { value: 0 }, uDay: { value: 1 }, uDip: { value: 0 } },
      side: THREE.BackSide,
      transparent: true,
      depthWrite: false,
    });
    const daySkyGeometry = new THREE.SphereGeometry(1, 64, 32);
    const daySky = new THREE.Mesh(daySkyGeometry, daySkyMaterial);
    daySky.renderOrder = 1; // after the stars, behind the ground (depth test)
    daySky.frustumCulled = false;
    daySky.visible = false;
    scene.add(daySky);


    // ---------- glow shell for the other 3D shapes (same shape, pushed outwards) ----------
    const haloMaterial = new THREE.ShaderMaterial({
      vertexShader: mapVertexShader,
      fragmentShader: haloFragmentShader,
      uniforms: { ...uniforms, uInflate: { value: 0.55 }, uRelief: { value: 0 }, uHaloIntensity: { value: 0 }, uDayNight: { value: 1 } },
      transparent: true,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const halo = new THREE.Mesh(geometry, haloMaterial);
    halo.scale.setScalar(MESH_SCALE);
    halo.frustumCulled = false;
    halo.visible = false;
    scene.add(halo);

    // ---------- disc world: ice hanging off the rim ----------
    const iceGeometry = new THREE.CylinderGeometry(1, 1, 1, 1440, 24, true);
    iceGeometry.translate(0, -0.5, 0); // top edge at y = 0
    const iceMaterial = new THREE.ShaderMaterial({
      vertexShader: iceVertexShader,
      fragmentShader: iceFragmentShader,
      uniforms: { uOpacity: { value: 0 }, uSunDirection: uniforms.uSunDirection, uDayNight: { value: 1 } },
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: true,
    });
    const ice = new THREE.Mesh(iceGeometry, iceMaterial);
    ice.scale.set(2 * SPHERE_RADIUS, 22, 2 * SPHERE_RADIUS); // the disc's rim is twice the globe's radius
    ice.visible = false;
    scene.add(ice);

    // ---------- auroras: curtains of light around both magnetic poles ----------
    const auroraMaterial = new THREE.ShaderMaterial({
      vertexShader: auroraVertexShader,
      fragmentShader: auroraFragmentShader,
      uniforms: { uTime: uniforms.uTime, uSun: { value: new THREE.Vector3(1, 0, 0) }, uIntensity: { value: 0 } },
      transparent: true,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const aurora = new THREE.Mesh(new THREE.BufferGeometry(), auroraMaterial);
    aurora.frustumCulled = false;
    aurora.visible = false;
    aurora.renderOrder = 3; // after the clouds: the aurora is far above them
    scene.add(aurora);
    let auroraKp = 3;
    const buildAurora = (kp: number) => {
      // geomagnetic poles (IGRF, 2025): north 80.8N 72.6W, south 80.8S 107.4E
      const poles = [[80.8, -72.6], [-80.8, 107.4]];
      const ovalLat = 67 - 1.8 * Math.max(kp - 3, 0); // the oval grows towards the equator in storms
      const SEG = 900;
      const pos: number[] = [], ang: number[] = [], hgt: number[] = [], band: number[] = [], idx: number[] = [];
      const toVec = (latD: number, lonD: number) => {
        const la = latD * Math.PI / 180, lo = lonD * Math.PI / 180;
        return new THREE.Vector3(Math.cos(la) * Math.sin(lo), Math.sin(la), Math.cos(la) * Math.cos(lo));
      };
      poles.forEach(([pla, plo], o) => {
        const p = toVec(pla, plo);
        const e1 = new THREE.Vector3().crossVectors(p, new THREE.Vector3(0, 1, 0)).normalize();
        const e2 = new THREE.Vector3().crossVectors(p, e1).normalize();
        const base = pos.length / 3;
        for (let i = 0; i <= SEG; i++) {
          const a = (i / SEG) * Math.PI * 2;
          // gentle folds in the oval
          const lat = ovalLat + 2.2 * Math.sin(3 * a + o) + 1.1 * Math.sin(7 * a + 2 * o) + 0.5 * Math.sin(17 * a);
          const c = (90 - lat) * Math.PI / 180;
          const dir = p.clone().multiplyScalar(Math.cos(c)).add(e1.clone().multiplyScalar(Math.sin(c) * Math.cos(a))).add(e2.clone().multiplyScalar(Math.sin(c) * Math.sin(a))).normalize();
          for (const [h, km] of [[0, 95], [1, 330]]) {
            const r = SPHERE_RADIUS * (1 + km / 6371);
            pos.push(dir.x * r, dir.y * r, dir.z * r);
            ang.push(a + o * 10);
            hgt.push(h);
            band.push(0);
          }
          if (i < SEG) {
            const k = base + i * 2;
            idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
          }
        }
        // glowing band along the oval at about 110 km: what you see looking down from space
        const bandBase = pos.length / 3;
        const ROWS = [-1, -0.5, 0, 0.5, 1];
        for (let i = 0; i <= SEG; i++) {
          const a = (i / SEG) * Math.PI * 2;
          const lat0 = ovalLat + 2.2 * Math.sin(3 * a + o) + 1.1 * Math.sin(7 * a + 2 * o) + 0.5 * Math.sin(17 * a);
          for (const across of ROWS) {
            const c = (90 - (lat0 + across * 2.4)) * Math.PI / 180;
            const dir = p.clone().multiplyScalar(Math.cos(c)).add(e1.clone().multiplyScalar(Math.sin(c) * Math.cos(a))).add(e2.clone().multiplyScalar(Math.sin(c) * Math.sin(a))).normalize();
            const r = SPHERE_RADIUS * (1 + 110 / 6371);
            pos.push(dir.x * r, dir.y * r, dir.z * r);
            ang.push(a + o * 10);
            hgt.push(across);
            band.push(1);
          }
          if (i < SEG) {
            for (let rr = 0; rr < ROWS.length - 1; rr++) {
              const k = bandBase + i * ROWS.length + rr;
              const kn = k + ROWS.length;
              idx.push(k, k + 1, kn, k + 1, kn + 1, kn);
            }
          }
        }
      });
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute('aAngle', new THREE.Float32BufferAttribute(ang, 1));
      g.setAttribute('aHeight', new THREE.Float32BufferAttribute(hgt, 1));
      g.setAttribute('aBand', new THREE.Float32BufferAttribute(band, 1));
      g.setIndex(idx);
      aurora.geometry.dispose();
      aurora.geometry = g;
    };
    buildAurora(auroraKp);
    // live activity (planetary K index) from NOAA, used when the time is "now"
    fetch('https://services.swpc.noaa.gov/json/planetary_k_index_1m.json')
      .then((r) => r.json())
      .then((rows: { kp_index?: number; estimated_kp?: number }[]) => {
        const last = rows[rows.length - 1];
        const kp = last?.estimated_kp ?? last?.kp_index;
        if (typeof kp === 'number' && isFinite(kp)) { auroraKp = kp; buildAurora(kp); }
      })
      .catch(() => { /* offline: keep a typical level */ });

    // ---------- volumetric clouds from current weather (globe) ----------
    // cover data arrives on a 10 degree grid (36 x 17); shown smoothed on a 4x finer grid
    const CW = 144, CH = 68;
    const coverRaw = new Float32Array(36 * 17 * 3);
    const coverData = new Uint8Array(CW * CH * 4);
    const coverTex = new THREE.DataTexture(coverData, CW, CH);
    coverTex.wrapS = THREE.RepeatWrapping;
    coverTex.wrapT = THREE.ClampToEdgeWrapping;
    coverTex.magFilter = THREE.LinearFilter;
    coverTex.minFilter = THREE.LinearFilter;
    coverTex.needsUpdate = true;
    const R_CLOUD_TOP = SPHERE_RADIUS * (1 + 12 / 6371);
    material.uniforms.uCloudCover.value = coverTex;
    const cloudMaterial = new THREE.ShaderMaterial({
      vertexShader: cloudVertexShader,
      fragmentShader: cloudFragmentShader,
      uniforms: {
        uCover: { value: coverTex }, uOpacity: { value: 0 },
        uR: { value: SPHERE_RADIUS }, uRb: { value: SPHERE_RADIUS * (1 + 1.5 / 6371) }, uRt: { value: R_CLOUD_TOP },
        uSun: { value: new THREE.Vector3(1, 0, 0) }, uDayNight: { value: 1 }, uTime: uniforms.uTime, uPixelAngle: { value: 0.001 },
      },
      transparent: true,
      depthWrite: false,
    });
    const clouds = new THREE.Mesh(new THREE.SphereGeometry(R_CLOUD_TOP, 160, 80), cloudMaterial);
    clouds.visible = false;
    clouds.renderOrder = 2;
    scene.add(clouds);
    let cloudsLoaded = false;
    let cloudsLoading = false;
    let cloudsFetchedAt = 0;
    function upsampleCover() {
      // Catmull-Rom upsampling (wraps around in longitude)
      const cr = (p0: number, p1: number, p2: number, p3: number, t: number) =>
        0.5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t * t * t);
      const raw = (i: number, j: number, c: number) => coverRaw[(Math.min(Math.max(j, 0), 16) * 36 + ((i % 36) + 36) % 36) * 3 + c];
      for (let y = 0; y < CH; y++) for (let x = 0; x < CW; x++) {
        const fx = (x + 0.5) / 4 - 0.5, fy = (y + 0.5) / 4 - 0.5;
        const ix = Math.floor(fx), iy = Math.floor(fy), tx = fx - ix, ty = fy - iy;
        for (let c = 0; c < 3; c++) {
          const rowsI = [-1, 0, 1, 2].map((dj) => cr(raw(ix - 1, iy + dj, c), raw(ix, iy + dj, c), raw(ix + 1, iy + dj, c), raw(ix + 2, iy + dj, c), tx));
          const v = cr(rowsI[0], rowsI[1], rowsI[2], rowsI[3], ty);
          coverData[(y * CW + x) * 4 + c] = Math.round(Math.min(Math.max(v, 0), 1) * 255);
        }
        coverData[(y * CW + x) * 4 + 3] = 255;
      }
      coverTex.needsUpdate = true;
    }
    const CLOUD_CACHE = 'projection-lab-clouds-v1';
    const CLOUD_REFRESH = 3 * 60 * 60 * 1000;
    const applyCover = (rows: number[][]) => {
      rows.forEach((c, k) => { coverRaw[k * 3] = c[0]; coverRaw[k * 3 + 1] = c[1]; coverRaw[k * 3 + 2] = c[2]; });
      upsampleCover();
      cloudsLoaded = true;
    };
    try {
      const cached = JSON.parse(localStorage.getItem(CLOUD_CACHE) || 'null');
      if (cached && Array.isArray(cached.rows) && cached.rows.length === 612) {
        applyCover(cached.rows);
        cloudsFetchedAt = performance.now() - (Date.now() - cached.at);
      }
    } catch { /* no cache */ }
    const loadClouds = () => {
      if (cloudsLoading) return;
      cloudsLoading = true;
      const lats: number[] = [], lons: number[] = [];
      for (let j = 0; j < 17; j++) for (let i = 0; i < 36; i++) { lats.push(-80 + j * 10); lons.push(-180 + i * 10); }
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${lats.join(',')}&longitude=${lons.join(',')}&current=cloud_cover_low,cloud_cover_mid,cloud_cover_high`;
      fetch(url)
        .then((r) => r.json())
        .then((rows: { current?: { cloud_cover_low?: number; cloud_cover_mid?: number; cloud_cover_high?: number } }[]) => {
          if (!Array.isArray(rows)) throw new Error('unexpected reply');
          const vals = rows.map((row) => {
            const c = row.current || {};
            return [(c.cloud_cover_low ?? 0) / 100, (c.cloud_cover_mid ?? 0) / 100, (c.cloud_cover_high ?? 0) / 100];
          });
          try { localStorage.setItem(CLOUD_CACHE, JSON.stringify({ at: Date.now(), rows: vals })); } catch { /* full */ }
          applyCover(vals);
          cloudsFetchedAt = performance.now();
          return;

        })
        .catch((e) => console.warn('Cloud data unavailable:', e))
        .finally(() => { cloudsLoading = false; });
    };

    // ---------- the sun (3D shapes where it makes sense) ----------
    const sunGlowTex = createGlowTexture([[0, 'rgba(255,255,245,1)'], [0.06, 'rgba(255,246,215,1)'], [0.14, 'rgba(255,214,140,0.55)'], [0.35, 'rgba(255,170,80,0.16)'], [1, 'rgba(255,140,60,0)']]);
    const sun = new THREE.Sprite(new THREE.SpriteMaterial({ map: sunGlowTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
    sun.scale.setScalar(150);
    sun.visible = false;
    scene.add(sun);

    // ---------- animation state ----------
    const progress = {
      rev: 0, torus: 0,
      mercator: 0, gallPeters: 0, sinusoidal: 0, robinson: 0, infinite: 0,
    } as Record<'rev' | 'torus' | Proj2D, number>;
    const weights: Record<RevShape, number> = { sphere: 1, cylinder: 0, cone: 0, disc: 0 };
    if (import.meta.env.DEV) (window as any).__lab = { progress, weights, controls, camera, layers, groundHeight: (lon: number, lat: number) => groundHeight(ELEVATION, lon, lat) };
    let atmoFade = 0;
    let dayNightFade = settingsRef.current.showDayNight ? 1 : 0;
    let reliefFade = 0;
    let heightColorFade = 0;
    let waterFade = 0;
    let shadowFade = 0;
    let hillFade = 0;
    let skyCover = 0; // daytime sky in front of the stars (0..1)
    let lastMode = '';
    let lastTime = 0;
    let rafId = 0;
    let recenterTarget: THREE.Vector3 | null = null;
    controls.onStart = () => {
      orbitResetTargetRef.current = null;
      if (!controls.is3D()) recenterTarget = null;
    };
    const desiredTarget = new THREE.Vector3();
    const sunDirection = new THREE.Vector3();
    const ref = { z: 0, x: 0, y: 0 };
    let lastLod = 0;
    let lastLodKick = -1;
    const lastCam = new THREE.Vector3();
    const lastTgt = new THREE.Vector3();
    let surfaceDist = 200;
    let zWanted = 2;
    let spinnerOn = false;

    // ---------- choosing tile detail from what is on screen ----------
    const zSample = new Float32Array(GRID_W * GRID_H);
    const updateDetail = (now: number) => {
      const W = window.innerWidth;
      renderPick(gridTarget, 0);
      readTarget(gridTarget, GRID_W, GRID_H, gridBuf);
      const isHit = (i: number, j: number) => i >= 0 && j >= 0 && i < GRID_W && j < GRID_H && gridBuf[(j * GRID_W + i) * 4 + 3] >= 5;
      const U = (i: number, j: number) => { const x = gridBuf[(j * GRID_W + i) * 4]; return ((x % 1) + 1) % 1; };
      const V = (i: number, j: number) => 1 - mercV(gridBuf[(j * GRID_W + i) * 4 + 1]);
      const pxPerCell = (W / GRID_W) * renderer.getPixelRatio();
      const diff = (i: number, j: number, i2: number, j2: number) => {
        if (!isHit(i2, j2)) return Infinity;
        let du = Math.abs(U(i, j) - U(i2, j2));
        du = Math.min(du, 1 - du);
        return Math.max(du, Math.abs(V(i, j) - V(i2, j2)));
      };

      // How much detail each part of the screen needs (tilted views need more nearby, less far away)
      const hits: number[] = [];
      for (let j = 0; j < GRID_H; j++) for (let i = 0; i < GRID_W; i++) {
        const idx = j * GRID_W + i;
        zSample[idx] = -1;
        if (!isHit(i, j)) continue;
        // nearest neighbour on each side, so the edges of hills don't count
        const dx = Math.min(diff(i, j, i + 1, j), diff(i, j, i - 1, j));
        const dy = Math.min(diff(i, j, i, j + 1), diff(i, j, i, j - 1));
        if (!isFinite(dx) || !isFinite(dy) || dx <= 0 || dy <= 0) continue;
        zSample[idx] = Math.log2(pxPerCell / (Math.sqrt(dx * dy) * 256));
        hits.push(idx);
      }
      if (hits.length) {
        const zs = hits.map((h) => zSample[h]).sort((x, y) => x - y);
        // only follow real changes: tiny wobbles at a level boundary made tiles swap back and forth
        const zRaw = Math.min(Math.max(zs[Math.floor((zs.length - 1) * 0.95)] + 0.3, 0), 21);
        if (Math.abs(zRaw - zWanted) > 0.45) zWanted = zRaw;

        // Each tile window centres on the part of the screen that wants (at least) its detail
        const centreCache = new Map<number, [number, number]>();
        const centreFor = (z: number): [number, number] => {
          const key = Math.floor(z);
          const cached = centreCache.get(key);
          if (cached) return cached;
          let sx = 0, sy = 0, sv = 0, n = 0;
          for (const h of hits) {
            if (zSample[h] < key - 1) continue;
            const i = h % GRID_W, j = Math.floor(h / GRID_W);
            const ang = U(i, j) * 2 * Math.PI;
            sx += Math.cos(ang); sy += Math.sin(ang); sv += V(i, j); n++;
          }
          let r: [number, number];
          if (!n) {
            // nothing needs this much: use the hit nearest the middle of the view
            const cx = ((W - sidebarOffsetRef.current) / 2 / W) * GRID_W;
            let best = hits[0], bd = Infinity;
            for (const h of hits) {
              const d = (h % GRID_W + 0.5 - cx) ** 2 + (Math.floor(h / GRID_W) + 0.5 - GRID_H / 2) ** 2;
              if (d < bd) { bd = d; best = h; }
            }
            r = [U(best % GRID_W, Math.floor(best / GRID_W)), V(best % GRID_W, Math.floor(best / GRID_W))];
          } else {
            r = [((Math.atan2(sy, sx) / (2 * Math.PI)) % 1 + 1) % 1, sv / n];
          }
          centreCache.set(key, r);
          return r;
        };

        // reference grid for precise tile coordinates
        const zr = Math.min(Math.max(Math.floor(zWanted), 0), 20);
        const [cu, cv] = centreFor(zr);
        const n = 2 ** zr;
        let dxRef = cu * n - ref.x;
        dxRef -= n * Math.round(dxRef / n);
        if (zr !== ref.z || Math.abs(dxRef) > 256 || Math.abs(cv * n - ref.y) > 256) {
          ref.z = zr;
          ref.x = Math.floor(cu * n);
          ref.y = Math.floor(cv * n);
        }
        layers.base.update(centreFor, zWanted);
        layers.overlay.update(centreFor, zWanted);
        layers.elev.update(centreFor, zWanted);
        layers.water.update(centreFor, zWanted);
        layers.night.update(centreFor, zWanted);

        // detail mesh around the part of the view that needs the most detail (only needed for relief)
        let mu = 0, mvv = 0, mn = 0, latSum = 0;
        for (const h of hits) {
          if (zSample[h] < zWanted - 2) continue;
          mu += gridBuf[h * 4 + 2]; mvv += gridBuf[h * 4 + 3] - 10; latSum += gridBuf[h * 4 + 1]; mn++;
        }
        const wantDetail = reliefFade > 0.001 && zWanted >= 6 && mn > 0;
        if (wantDetail) {
          let muv = [mu / mn, mvv / mn];
          if (globeSettled()) {
            // globe: centre on the ground between the camera and where it looks (from the camera itself,
            // not from what is drawn, which moved the mesh, which changed what is drawn, and so on)
            const m = camera.position.clone().normalize().add(controls.base.clone().normalize()).normalize();
            muv = [Math.atan2(m.x, m.z) / (2 * Math.PI) + 0.5, Math.asin(Math.min(Math.max(m.y, -1), 1)) / Math.PI + 0.5];
          }
          // wide enough to reach the horizon of a tilted view; the stretched grid keeps the middle dense
          const spanU = Math.min(1, 120 / 2 ** (zWanted - 1));
          const latC = (latSum / mn - 0.5) * Math.PI;
          const spanV = Math.min(1, spanU * 2 * Math.max(Math.cos(latC), 0.05));
          const cx = detailRect.x + detailRect.z / 2, cy = detailRect.y + detailRect.w / 2;
          const far = Math.abs(muv[0] - cx) > detailRect.z * 0.03 || Math.abs(muv[1] - cy) > detailRect.w * 0.03
            || Math.abs(Math.log2(detailRect.z / spanU)) > 0.6 || !detailMesh.visible;
          if (far) {
            const x0 = Math.min(Math.max(muv[0] - spanU / 2, 0), 1 - spanU);
            const y0 = Math.min(Math.max(muv[1] - spanV / 2, 0), 1 - spanV);
            detailRect.set(x0, y0, spanU, spanV);
            detailUniforms.uVertSpacing.value = spanU / DETAIL_SEG;
          }
        }
        detailMesh.visible = pickDetailMesh.visible = wantDetail;
        material.uniforms.uDetailOn.value = wantDetail ? 1 : 0;
        (material.uniforms.uDetailRect.value as THREE.Vector4).set(detailRect.x, detailRect.y, detailRect.x + detailRect.z, detailRect.y + detailRect.w);
      }
      // distance to the surface straight ahead, for the near clipping plane
      const W2 = window.innerWidth, H2 = window.innerHeight;
      const hit = pickWorld((W2 - sidebarOffsetRef.current) / 2, H2 / 2);
      const low = pickWorld((W2 - sidebarOffsetRef.current) / 2, H2 - 4);
      surfaceDist = hit ? camera.position.distanceTo(hit) : camera.position.distanceTo(controls.target) * 0.5;
      if (low) surfaceDist = Math.min(surfaceDist, camera.position.distanceTo(low));
      // the spot tilting turns around: the surface straight below the untilted camera
      if (globeSettled()) controls.pivotRadius = SPHERE_RADIUS;
      else if (hit && controls.tilt < 0.01) controls.pivotRadius = hit.distanceTo(controls.target);
      lastLod = now;
    };

    const animate = (time: number, manual = false) => {
      const dt = lastTime === 0 ? 0.016 : Math.min(Math.max((time - lastTime) / 1000, 0), 0.1);
      lastTime = time;
      const s = settingsRef.current;
      const mode = s.viewMode;
      const is3DMode = MODES_3D.includes(mode);
      const EPS = 0.0005;

      // Sidebar: shift the view so the map stays centred in the free space
      currentSidebarOffsetRef.current += (sidebarOffsetRef.current - currentSidebarOffsetRef.current) * Math.min(dt * 5, 1);
      camera.setViewOffset(window.innerWidth, window.innerHeight, offsetX(), 0, window.innerWidth, window.innerHeight);

      if (mode !== lastMode) {
        const was3D = MODES_3D.includes(lastMode);
        if (!is3DMode) {
          // Any switch to a flat map: glide back to a straight-on view that fits the whole map
          const freeWidth = Math.max(200, window.innerWidth - sidebarOffsetRef.current);
          const aspect = freeWidth / window.innerHeight;
          const tanHalf = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
          const mapW = 2 * Math.PI * SPHERE_RADIUS;
          const mapH = mode === 'MERCATOR' || mode === 'INFINITE' ? mapW : mode === 'GALL_PETERS' ? 2 * SPHERE_RADIUS : Math.PI * SPHERE_RADIUS;
          const fit = Math.max(mapH / 2 / tanHalf, mapW / 2 / (tanHalf * aspect)) * 1.08;
          recenterTarget = new THREE.Vector3(0, 0, 0);
          orbitResetTargetRef.current = new THREE.Vector3(0, 0, fit);
        } else if (lastMode !== '' && was3D !== is3DMode) {
          recenterTarget = new THREE.Vector3(0, 0, 0);
        }
        if (mode === 'DISC') {
          orbitResetTargetRef.current = discViewPosition(new THREE.Vector3(0, 0, 0), Math.max(280, controls.base.distanceTo(controls.target)));
        } else if (lastMode === 'DISC' && is3DMode) {
          orbitResetTargetRef.current = new THREE.Vector3(0, 0, Math.max(250, controls.base.distanceTo(controls.target)));
        }
        controls.stopFling();
        if (lastMode !== '') controls.resetTilt();
        lastMode = mode;
        lodKickRef.current++;
      }

      // ---------- morph progress ----------
      const any2D = PROJ_2D.some((k) => progress[k] > EPS);
      const revTarget = REV_OF[mode];

      // flat projections
      for (const k of PROJ_2D) {
        const target = k === 'infinite' ? (mode === 'INFINITE' ? 1 : 0)
          : (k === 'mercator' && mode === 'MERCATOR') || (k === 'gallPeters' && mode === 'GALL_PETERS') || (k === 'sinusoidal' && mode === 'SINUSOIDAL') || (k === 'robinson' && mode === 'ROBINSON') ? 1 : 0;
        const cur = progress[k];
        if (target > cur) {
          const blocked = progress.rev > EPS || progress.torus > EPS;
          if (!blocked) progress[k] = Math.min(1, cur + dt * 1.5 * MORPH_SPEED);
        } else if (target < cur) {
          const blocked = false;
          if (!blocked) progress[k] = Math.max(0, cur - dt * 1.6 * MORPH_SPEED);
        }
      }

      // torus: needs the transverse map first
      if (mode === 'TORUS') {
        const blocked = progress.rev > EPS || PROJ_2D.some((k) => progress[k] > EPS);
        if (!blocked) progress.torus = Math.min(1, progress.torus + dt * 0.45 * MORPH_SPEED);
      } else {
        if (atmoFade <= 0.02) progress.torus = Math.max(0, progress.torus - dt * 0.6 * MORPH_SPEED);
      }

      // globe / cylinder / cone / disc: bend out of the map, or blend directly between them
      if (revTarget) {
        if (progress.rev <= EPS) {
          REV_SHAPES.forEach((k) => { weights[k] = k === revTarget ? 1 : 0; });
        } else if (weights[revTarget] < 1) {
          if (atmoFade <= 0.02) {
            const cur = weights[revTarget];
            const nw = Math.min(1, cur + dt * 0.9 * MORPH_SPEED);
            const restOld = 1 - cur;
            REV_SHAPES.forEach((k) => {
              if (k === revTarget) weights[k] = nw;
              else weights[k] = restOld > 1e-6 ? weights[k] * (1 - nw) / restOld : 0;
            });
          }
        }
        const blocked = progress.torus > EPS || any2D;
        if (!blocked) progress.rev = Math.min(1, progress.rev + dt * 1.1 * MORPH_SPEED);
      } else {
        const blocked = atmoFade > 0.02;
        if (!blocked) progress.rev = Math.max(0, progress.rev - dt * 1.6 * MORPH_SPEED);
      }
      const is3DActive = progress.rev > EPS || progress.torus > EPS;
      controls.is3D = () => is3DMode || is3DActive;

      // Atmosphere: fades in once the globe is complete, out before it changes
      const shapeDone = (revTarget && progress.rev > 0.995 && weights[revTarget] > 0.995) || (mode === 'TORUS' && progress.torus > 0.995);
      const atmoTarget = s.showAtmosphere && shapeDone ? 1 : 0;
      // (when already at the target, stay there: the old version dipped every few frames, which flickered)
      if (atmoTarget > atmoFade) atmoFade = Math.min(atmoTarget, atmoFade + dt * 2.5);
      else if (atmoTarget < atmoFade) atmoFade = Math.max(atmoTarget, atmoFade - dt * 6);

      const fadeTo = (v: number, target: number, speed: number) => v + Math.sign(target - v) * Math.min(Math.abs(target - v), dt * speed);
      dayNightFade = fadeTo(dayNightFade, s.showDayNight ? 1 : 0, 2.5);
      reliefFade = fadeTo(reliefFade, s.showRelief ? 1 : 0, 2.5);
      heightColorFade = fadeTo(heightColorFade, s.showHeightColors ? 1 : 0, 2.5);
      waterFade = fadeTo(waterFade, s.showWater ? 1 : 0, 2.5);
      shadowFade = fadeTo(shadowFade, s.shading === 'SHADOWS' ? 1 : 0, 2.5);
      hillFade = fadeTo(hillFade, s.shading === 'HILLSHADE' ? 1 : 0, 2.5);

      // ---------- sun position from time and date ----------
      const hours = s.timeOfDay ?? 12;
      const dayOfYear = s.dayOfYear ?? 1;
      // NOAA solar position: declination and equation of time (accurate to about a minute)
      const gam = (2 * Math.PI / 365) * (dayOfYear - 1 + (hours - 12) / 24);
      const decl = 0.006918 - 0.399912 * Math.cos(gam) + 0.070257 * Math.sin(gam) - 0.006758 * Math.cos(2 * gam)
        + 0.000907 * Math.sin(2 * gam) - 0.002697 * Math.cos(3 * gam) + 0.00148 * Math.sin(3 * gam);
      const eqTime = 229.18 * (0.000075 + 0.001868 * Math.cos(gam) - 0.032077 * Math.sin(gam) - 0.014615 * Math.cos(2 * gam) - 0.040849 * Math.sin(2 * gam));
      const sunLon = (-15 * (hours - 12 + eqTime / 60)) * (Math.PI / 180);
      sunDirection.set(Math.cos(decl) * Math.sin(sunLon), Math.sin(decl), Math.cos(decl) * Math.cos(sunLon)).normalize();

      const settled = revTarget && progress.rev > 0.98 && weights[revTarget] > 0.98;
      const sunMode = settled && (mode === 'SPHERE' || mode === 'CYLINDER' || mode === 'CONE');
      const sunMat = sun.material as THREE.SpriteMaterial;
      sunMat.opacity += ((sunMode ? dayNightFade : 0) - sunMat.opacity) * Math.min(dt * 4, 1);
      sun.visible = sunMat.opacity > 0.01;
      if (mode === 'SPHERE') sun.position.copy(sunDirection).multiplyScalar(420);
      else if (mode === 'CYLINDER' || mode === 'CONE') sun.position.set(Math.sin(sunLon) * 420, Math.sin(decl) * SPHERE_RADIUS * 0.5, Math.cos(sunLon) * 420);

      // ---------- uniforms ----------
      const u = material.uniforms;
      u.uInfiniteT.value = easeInOutCubic(progress.infinite);
      u.uMercatorT.value = easeInOutCubic(progress.mercator);
      u.uGallPetersT.value = easeInOutCubic(progress.gallPeters);
      u.uSinusoidalT.value = easeInOutCubic(progress.sinusoidal);
      u.uRobinsonT.value = easeInOutCubic(progress.robinson);
      u.uRevT.value = easeInOutCubic(progress.rev);
      {
        const sw = REV_SHAPES.map((k) => smooth(weights[k]));
        const sum = sw.reduce((a, b) => a + b, 0) || 1;
        u.uSphereW.value = sw[0] / sum;
        u.uCylinderW.value = sw[1] / sum;
        u.uConeW.value = sw[2] / sum;
        u.uDiscW.value = sw[3] / sum;
      }
      u.uTorusT.value = progress.torus;
      u.uShowGrid.value = s.showGrid ? 1 : 0;
      u.uShowDayNight.value = dayNightFade;
      u.uAtmosphere.value = atmoFade;
      u.uSunDirection.value.copy(sunDirection);
      u.uWaterFx.value = waterFade;
      u.uReliefShade.value = hillFade;
      u.uHeightColors.value = heightColorFade;
      u.uTerrainOn.value = (reliefFade > 0.001 || heightColorFade > 0.001 || shadowFade > 0.001 || hillFade > 0.001) && layers.elev.enabled ? 1 : 0;
      u.uShadows.value = shadowFade;
      u.uShadeZ.value = Math.min(Math.max((s.reliefScale ?? 15) / 6, 1.2), 6);
      // local mesh units per metre of height (the globe radius is 10 local units)
      // exaggeration applies when zoomed out and fades to true heights close up
      const camAlt = Math.max(controls.base.distanceTo(controls.target) - controls.pivotRadius, 0);
      const closeness = THREE.MathUtils.smoothstep(camAlt, 0.4, 12);
      const exag = 1 + ((s.reliefScale ?? 15) - 1) * closeness;
      u.uRelief.value = reliefFade > 0.001 && layers.elev.enabled ? reliefFade * exag * (10 / EARTH_M) : 0;
      u.uHaze.value = mode === 'SPHERE' ? THREE.MathUtils.smoothstep(Math.max(camera.position.length() - SPHERE_RADIUS, 0), 2, 20) : 1;
      u.uTime.value = time / 1000;

      // space glow hands over to the low-altitude sky (same altitude measure, overlapping fades)
      const viewAlt = Math.max(camera.position.length() - SPHERE_RADIUS, 0);
      atmoMaterial.uniforms.uIntensity.value = atmoFade * 1.15 * THREE.MathUtils.smoothstep(viewAlt, 0.5, 2.5);
      atmoMaterial.uniforms.uDayNight.value = dayNightFade;
      atmoMaterial.uniforms.uSunDir.value.copy(sunDirection);
      atmosphere.visible = atmoFade > 0.005 && mode === 'SPHERE';
      atmosphere.material.visible = atmosphere.visible;
      // other shapes: a glow shell that follows the shape
      halo.visible = atmoFade > 0.005 && mode !== 'SPHERE' && is3DMode;
      haloMaterial.uniforms.uHaloIntensity.value = atmoFade;
      haloMaterial.uniforms.uDayNight.value = dayNightFade;

      // Disc world ice
      {
        const discDone = progress.rev > 0.99 && weights.disc > 0.99;
        const target = discDone && mode === 'DISC' ? 1 : 0;
        const io = iceMaterial.uniforms.uOpacity;
        io.value += (target - io.value) * Math.min(dt * 3, 1);
        ice.visible = io.value > 0.01;
        iceMaterial.uniforms.uDayNight.value = dayNightFade;
      }
      // Auroras: night side only, stronger around the equinoxes
      {
        const globeDone = mode === 'SPHERE' && progress.rev > 0.99 && weights.sphere > 0.99;
        const season = 1 + 0.3 * Math.abs(Math.cos((2 * Math.PI * (dayOfYear - 80)) / 182.6));
        const strength = (0.35 + 0.13 * auroraKp) * season;
        const target = globeDone && s.showAurora ? strength : 0;
        const ai = auroraMaterial.uniforms.uIntensity;
        ai.value += (target - ai.value) * Math.min(dt * 2, 1);
        aurora.visible = ai.value > 0.01;
        auroraMaterial.uniforms.uSun.value.copy(sunDirection);
      }

      // Clouds: globe only, refreshed every 30 minutes
      {
        const globeDone = mode === 'SPHERE' && progress.rev > 0.99 && weights.sphere > 0.99;
        if (s.showClouds && (!cloudsLoaded || performance.now() - cloudsFetchedAt > CLOUD_REFRESH)) loadClouds();
        const target = globeDone && s.showClouds && cloudsLoaded ? 1 : 0;
        const co = cloudMaterial.uniforms.uOpacity;
        co.value += (target - co.value) * Math.min(dt * 2, 1);
        clouds.visible = co.value > 0.01;
        material.uniforms.uCloudShadow.value = co.value * (s.showDayNight ? 1 : 0.6);
        if (clouds.visible) {
          cloudMaterial.uniforms.uSun.value.copy(sunDirection);
          cloudMaterial.uniforms.uDayNight.value = dayNightFade;
          cloudMaterial.uniforms.uPixelAngle.value = (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))) / (window.innerHeight * renderer.getPixelRatio());
          // inside the cloud layer we see the inside of the shell
          cloudMaterial.side = camera.position.length() < R_CLOUD_TOP ? THREE.BackSide : THREE.FrontSide;
        }
      }

      // Stars
      starMaterial.uniforms.uTime.value = time / 1000;
      const so = starMaterial.uniforms.uOpacity;
      const starTarget = s.showStars ? 1 - THREE.MathUtils.smoothstep(skyCover, 0.02, 0.35) : 0;
      so.value += (starTarget - so.value) * Math.min(dt * 4, 1);
      skyMaterial.uniforms.uOpacity.value = so.value;
      sky.visible = so.value > 0.01;
      sky.rotation.y += dt * 0.004;

      // ---------- camera ----------
      if (orbitResetTargetRef.current) {
        controls.base.lerp(orbitResetTargetRef.current, Math.min(dt * 4, 1));
        if (controls.base.distanceTo(orbitResetTargetRef.current) < 0.05) orbitResetTargetRef.current = null;
      }

      // 3D shapes turn around their own centre (the torus ring centre moves back as it forms)
      if (is3DMode || is3DActive) {
        const tw = Math.max(0, Math.min(1, progress.torus * 2 - 1));
        const easedWrap = tw < 0.5 ? 4 * tw * tw * tw : 1 - Math.pow(-2 * tw + 2, 3) / 2;
        desiredTarget.set(0, 0, -14 * MESH_SCALE * easedWrap);
        recenterTarget = desiredTarget.clone();
      }
      if (recenterTarget) {
        const delta = recenterTarget.clone().sub(controls.target).multiplyScalar(Math.min(dt * 5, 1));
        controls.target.add(delta);
        controls.base.add(delta);
        if (controls.target.distanceTo(recenterTarget) < 0.0005 && !is3DMode && !is3DActive) recenterTarget = null;
      }

      controls.autoRotate = s.autoRotate;
      controls.update(dt);
      const cb = controls.base;

      // Keep the camera out of the surface
      const gap = controls.minGap;
      if (progress.rev > 0.5 && weights.sphere > 0.5) {
        const min = SPHERE_RADIUS * (progress.rev > 0.99 && weights.sphere > 0.99 ? 1 : 1.1) + gap;
        if (cb.length() < min) cb.setLength(min);
      } else if (progress.torus > 0.5) {
        const R_HOLE = 14 * MESH_SCALE;
        const R_TUBE = 5 * MESH_SCALE;
        const c = cb.clone().sub(new THREE.Vector3(0, 0, -R_HOLE));
        const ring = Math.abs(Math.hypot(c.x, c.z) - R_HOLE);
        const g = Math.hypot(ring, c.y) - R_TUBE;
        if (g < 0.05) cb.add(c.normalize().multiplyScalar(0.05 - g));
      } else if (!is3DMode && !is3DActive) {
        if (controls.target.z !== 0) controls.target.z = 0;
        if (cb.z < gap) cb.z = gap;
      }
      controls.apply();
      // stay above the ground (relief): read the height under the camera
      if (u.uRelief.value > 0) {
        // true heights: exaggeration grows with altitude, so using it here would keep pushing the camera up
        const metresToWorld = Math.min(u.uRelief.value as number, reliefFade * 1.5 * (10 / EARTH_M)) * MESH_SCALE;
        const clearance = Math.max(gap * 2, 0.0015);
        if (progress.rev > 0.99 && weights.sphere > 0.99) {
          const p = camera.position;
          const r = p.length();
          const lat = Math.asin(p.y / r) * 180 / Math.PI;
          const lon = Math.atan2(p.x, p.z) * 180 / Math.PI;
          const gh = groundHeight(ELEVATION, lon, lat);
          if (gh !== null) {
            const minR = SPHERE_RADIUS + Math.max(gh, 0) * metresToWorld + clearance;
            if (r < minR) { cb.setLength(cb.length() + (minR - r) / Math.max(Math.cos(controls.tilt), 0.2)); controls.apply(); }
          }
        } else if (!is3DMode && !is3DActive && mode === 'STANDARD') {
          const p = camera.position;
          const lon = (p.x / (2 * Math.PI * SPHERE_RADIUS)) * 360;
          const lat = (p.y / (Math.PI * SPHERE_RADIUS)) * 180;
          const gh = groundHeight(ELEVATION, lon, lat);
          if (gh !== null) {
            const minZ = Math.max(gh, 0) * metresToWorld + clearance;
            if (p.z < minZ) { cb.z += (minZ - p.z) / Math.max(Math.cos(controls.tilt), 0.2); controls.apply(); }
          }
        }
      }
      if (compassRef.current) {
        compassRef.current.style.transform = `rotate(${(controls.heading * 180) / Math.PI}deg)`;
        const tiltDeg = Math.round((controls.tilt * 180) / Math.PI);
        const parent = compassRef.current.parentElement as HTMLElement;
        parent.dataset.active = tiltDeg > 0 || Math.abs(controls.heading) > 0.01 ? '1' : '0';
        if (tiltLabelRef.current) tiltLabelRef.current.textContent = tiltDeg > 0 ? `${tiltDeg}°` : '';
      }

      // Near/far planes follow the distance to the surface, so you can zoom right in
      let closest = surfaceDist;
      if (progress.rev > 0.99 && weights.sphere > 0.99) closest = Math.min(closest, camera.position.length() - SPHERE_RADIUS);
      else if (!is3DMode && !is3DActive) closest = Math.min(closest, Math.max(camera.position.z, 0));
      const nearGoal = Math.min(Math.max(closest * 0.25, 0.0002), 2);
      // ease towards smaller values quickly (never clip what is close), larger values slowly
      const near = !(camera.near > 0) || nearGoal < camera.near ? nearGoal : camera.near + (nearGoal - camera.near) * Math.min(dt * 3, 1);
      const far = camera.position.distanceTo(controls.target) + 800;
      if (Math.abs(camera.near - near) / near > 0.05 || camera.far !== far) {
        camera.near = near;
        camera.far = far;
        camera.updateProjectionMatrix();
      }
      sky.position.copy(camera.position);
      sky.scale.setScalar((far * 0.88) / 5000); // stars and Milky Way always sit behind the shapes

      // Low down on the globe or a flat map: blue sky and distance haze
      {
        const globe = progress.rev > 0.99 && weights.sphere > 0.99;
        const flat = !is3DMode && !is3DActive;
        let amount = 0;
        const upV = daySkyMaterial.uniforms.uUp.value as THREE.Vector3;
        if (globe) {
          upV.copy(camera.position).normalize();
          const rr = camera.position.length();
          daySkyMaterial.uniforms.uDip.value = Math.sqrt(Math.max(0, 1 - (SPHERE_RADIUS / rr) ** 2));
          amount = 1 - THREE.MathUtils.smoothstep(camera.position.length() - SPHERE_RADIUS, 0.5, 2.5);
        } else if (flat) {
          upV.set(0, 0, 1);
          daySkyMaterial.uniforms.uDip.value = 0;
          amount = 1 - THREE.MathUtils.smoothstep(camera.position.z, 0.5, 2.5);
        }
        // the sun as seen from here (flat maps: the sun over the spot below the camera)
        const sunUp = sunDirection.dot(globe ? upV : new THREE.Vector3(0, 0, 1));
        const day = s.showDayNight ? THREE.MathUtils.smoothstep(sunUp, -0.12, 0.1) : 1;
        daySkyMaterial.uniforms.uSun.value.copy(sunDirection);
        daySkyMaterial.uniforms.uAmount.value = amount;
        daySkyMaterial.uniforms.uDay.value = day;
        daySky.visible = amount > 0.001;
        skyCover = amount * day;
        daySky.position.copy(camera.position);
        daySky.scale.setScalar(far * 0.85);
        // haze: about 200 km visibility near the ground, thinner from higher up
        const hazeAlt = globe ? Math.max(camera.position.length() - SPHERE_RADIUS, 0) : Math.max(camera.position.z, 0);
        u.uFogAmount.value = amount * 0.7;
        (u.uFogColor.value as THREE.Vector3).set(0.35, 0.58, 0.89).multiplyScalar(Math.max(day, 0.03));
        u.uFogDist.value = 1.6 + hazeAlt * 10;
      }

      // ---------- tile detail ----------
      const moved = camera.position.distanceToSquared(lastCam) > 1e-10 || controls.target.distanceToSquared(lastTgt) > 1e-10;
      const morphing = progress.rev > EPS && progress.rev < 1 - EPS;
      if ((moved || morphing || lodKickRef.current !== lastLodKick) ? time - lastLod > 120 : time - lastLod > 1000) {
        updateDetail(time);
        lastCam.copy(camera.position);
        lastTgt.copy(controls.target);
        lastLodKick = lodKickRef.current;
      }
      const nRef = 2 ** ref.z;
      u.uRef.value.set(nRef, ref.x, ref.y, ref.z);
      for (const layer of Object.values(layers)) layer.sync(ref.z, ref.x, ref.y, time);
      // waves: scale and offset per octave, computed in double precision here
      const tileMetres = EQUATOR_M / nRef;
      (u.uWave.value as THREE.Vector4[]).forEach((v, i) => {
        const sc = tileMetres / WAVE_LENGTHS[i];
        v.set(sc, 0, ((ref.x * sc) % 256 + 256) % 256, ((ref.y * sc) % 256 + 256) % 256);
      });
      // shared loading spinner (Webapps/Hub/loading.js) while a newly chosen map or overlay loads
      const busy = tileLoader.busy > 0 || staticLoadingRef.current;
      const switching = time - switchAtRef.current < 600 || (spinnerOn && busy);
      const L = (window as any).Loading;
      if (L && containerRef.current) {
        if (switching && busy && !spinnerOn) { L.spinner(containerRef.current); spinnerOn = true; }
        else if (spinnerOn && !busy) { L.spinnerDone(containerRef.current); spinnerOn = false; }
      }

      renderer.render(scene, camera);
      if (!manual) rafId = requestAnimationFrame((t) => animate(t));
    };
    if (import.meta.env.DEV) Object.assign((window as any).__lab, { frame: (t: number) => animate(t, true), renderer, aurora, auroraMaterial, clouds, ice, halo, debug: () => ({ atmoFade, skyCover, stars: starMaterial.uniforms.uOpacity.value, atmoI: atmoMaterial.uniforms.uIntensity.value, daySky: daySkyMaterial.uniforms.uAmount.value, dayV: daySkyMaterial.uniforms.uDay.value, fog: material.uniforms.uFogAmount.value, sun: (sun.material as THREE.SpriteMaterial).opacity, camAlt: camera.position.length() - SPHERE_RADIUS }) });
    rafId = requestAnimationFrame((t) => animate(t));
    setSceneId((n) => n + 1);

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      starMaterial.uniforms.uPixelRatio.value = renderer.getPixelRatio();
      lodKickRef.current++;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      controls.dispose();
      Object.values(layers).forEach((l) => l.dispose());
      renderer.dispose();
      gridTarget.dispose();
      pointTarget.dispose();
      [geometry, detailGeometry, daySkyGeometry, iceGeometry, aurora.geometry, clouds.geometry, atmoGeometry, skyGeometry, starGeometry].forEach((g) => g.dispose());
      [material, detailMaterial, daySkyMaterial, haloMaterial, iceMaterial, auroraMaterial, cloudMaterial, pickDetailMaterial, pickMaterial, atmoMaterial, skyMaterial, starMaterial, sun.material].forEach((m) => m.dispose());
      sunGlowTex.dispose();
      coverTex.dispose();
      renderer.domElement.remove();
      rendererRef.current = null;
      materialRef.current = null;
      layersRef.current = null;
    };
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full bg-[#01020a] cursor-grab active:cursor-grabbing" style={{ touchAction: 'none' }}>
      <button
        type="button"
        data-active="0"
        onClick={() => controlsRef.current?.resetTilt()}
        title="Compass: click to face north and look straight down. Tilt: Shift, Ctrl or right-drag; two fingers up/down on touch."
        className="group absolute bottom-4 left-4 z-20 flex items-center gap-2 pl-1 pr-3 py-1 rounded-full bg-zinc-900/70 backdrop-blur-md border border-white/10 text-zinc-300 hover:bg-zinc-800/90 transition-[opacity,background] duration-300 data-[active='0']:opacity-60 hover:opacity-100"
      >
        <span className="relative w-8 h-8 rounded-full border border-white/15 bg-zinc-950/60 grid place-items-center">
          <div ref={compassRef} className="w-8 h-8 grid place-items-center">
            <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden>
              <path d="M16 4 L20 16 L16 14.5 L12 16 Z" fill="#f87171" />
              <path d="M16 28 L12 16 L16 17.5 L20 16 Z" fill="#a1a1aa" />
              <text x="16" y="10.5" textAnchor="middle" fontSize="0" fill="white">N</text>
            </svg>
          </div>
        </span>
        <span className="text-[11px] tabular-nums min-w-[2.2em]"><span ref={tiltLabelRef}></span></span>
      </button>
      <AttributionOverlay
        mapLayer={settings.mapLayer}
        overlayLayer={settings.overlayLayer}
        sidebarOffset={sidebarOffset}
        showNightLights={settings.showDayNight}
        showWaterCredit={settings.showDayNight || settings.showWater}
        showTerrain={settings.showRelief || settings.showHeightColors || settings.shading !== 'NONE'}
        showClouds={settings.showClouds && settings.viewMode === 'SPHERE'}
        showAurora={settings.showAurora && settings.viewMode === 'SPHERE'}
      />
    </div>
  );
};

export default MapCanvas;
