import { useReducedMotion } from './useReducedMotion';
import { useCallback, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RotateCcw, Move3d, Pause, Play } from 'lucide-react';

interface Watershed3DProps {
  hintText: string;
  resetText: string;
  ariaLabel: string;
  fallbackCaption: string;
  isRtl?: boolean;
}

const DEFAULT_VIEW_DIR = new THREE.Vector3(5.3, 4.1, 5.6).normalize();
const DEFAULT_TARGET = new THREE.Vector3(0.0, 0.12, 0.08);
const HERO_WIDTH_FILL = 0.74; // targets ~70–75% of model column width on desktop
const HERO_HEIGHT_FILL = 0.76; // targets ~70–80% of model column height on desktop
const FRAMING_SCALE = 1.48; // brings default framing ~1.5x closer than prior fit
const EDGE_NDC_LIMIT = 0.96; // only nudges outward right near viewport edges
const MAX_SAFE_DISTANCE = 15.0;
const FPS_SAMPLE_WINDOW_MS = 2000;

// ---------------------------------------------------------------------------
// Diorama layout constants
// ---------------------------------------------------------------------------
const HALF = 2.85; // half-size of the square diorama block
const SEG = 96; // terrain grid resolution (shared by terrain, walls and water)
const BASE_Y = -1.15; // bottom of the geological cutaway
const RIVER_SOURCE_Z = -2.42; // snowmelt spring in the upper cirque

// Retention basin (irregular oval) west of the river, joined by a short inlet
const BASIN_X = -1.3;
const BASIN_Z = 0.48;
const BASIN_RX = 0.7;
const BASIN_RZ = 0.56;

// ---------------------------------------------------------------------------
// Deterministic noise helpers (no randomness: the same landscape every load)
// ---------------------------------------------------------------------------
function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function hash2(x: number, z: number): number {
  const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

// Lattice values for the noise below, tabulated once (64 KB) for the range
// the landscape uses; anything outside falls back to hashing directly
const LATTICE = 128;
const LATTICE_OFF = 64;
let latticeTable: Float32Array | null = null;

function latticeHash(ix: number, iz: number): number {
  const a = ix + LATTICE_OFF;
  const b = iz + LATTICE_OFF;
  if (a >= 0 && a < LATTICE && b >= 0 && b < LATTICE) {
    if (!latticeTable) {
      latticeTable = new Float32Array(LATTICE * LATTICE);
      for (let i = 0; i < LATTICE; i++) {
        for (let j = 0; j < LATTICE; j++) {
          latticeTable[i * LATTICE + j] = hash2(i - LATTICE_OFF, j - LATTICE_OFF);
        }
      }
    }
    return latticeTable[a * LATTICE + b];
  }
  return hash2(ix, iz);
}

// Value noise with quintic fade: C2-smooth, so no creases along the noise grid
function valueNoise(x: number, z: number): number {
  const ix = Math.floor(x);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fz = z - iz;
  const ux = fx * fx * fx * (fx * (fx * 6 - 15) + 10);
  const uz = fz * fz * fz * (fz * (fz * 6 - 15) + 10);

  const a = latticeHash(ix, iz);
  const b = latticeHash(ix + 1, iz);
  const c = latticeHash(ix, iz + 1);
  const d = latticeHash(ix + 1, iz + 1);

  return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
}

// Fractal noise; each octave is rotated ~37° so features never line up on a grid
function fbm(x: number, z: number, octaves = 4): number {
  let val = 0;
  let amp = 0.5;
  let px = x;
  let pz = z;
  for (let i = 0; i < octaves; i++) {
    val += amp * (valueNoise(px, pz) * 2 - 1);
    const nx = px * 1.6 - pz * 1.2 + 3.1;
    pz = px * 1.2 + pz * 1.6 + 1.7;
    px = nx;
    amp *= 0.5;
  }
  return val;
}

// Ridged multifractal (0..1): sharp crests and smooth gullies, like eroded rock
function ridgedNoise(x: number, z: number, octaves = 3): number {
  let sum = 0;
  let norm = 0;
  let amp = 0.55;
  let weight = 1;
  let px = x;
  let pz = z;
  for (let i = 0; i < octaves; i++) {
    let r = 1 - Math.abs(valueNoise(px, pz) * 2 - 1);
    r *= r * weight;
    weight = clamp01(r * 1.8);
    sum += r * amp;
    norm += amp;
    const nx = px * 1.6 - pz * 1.2 - 2.3;
    pz = px * 1.2 + pz * 1.6 + 4.1;
    px = nx;
    amp *= 0.5;
  }
  return sum / norm;
}

// Polynomial smooth min / max: blends landforms without hard creases
function smin(a: number, b: number, k: number): number {
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.min(a, b) - h * h * k * 0.25;
}

function smax(a: number, b: number, k: number): number {
  return -smin(-a, -b, k);
}

// Rotated, slightly asymmetric landform with concave lower flanks
interface Landform {
  px: number;
  pz: number;
  c: number;
  s: number;
  isx: number;
  isz: number;
  height: number;
  exp: number;
  skew: number;
}

function landform(
  px: number,
  pz: number,
  sx: number,
  sz: number,
  rot: number,
  height: number,
  sharp: number,
  skew: number,
): Landform {
  return {
    px,
    pz,
    c: Math.cos(rot),
    s: Math.sin(rot),
    isx: 1 / sx,
    isz: 1 / sz,
    height,
    exp: sharp * 0.5,
    skew,
  };
}

function peak(x: number, z: number, f: Landform): number {
  const dx = x - f.px;
  const dz = z - f.pz;
  let u = (dx * f.c - dz * f.s) * f.isx;
  const v = (dx * f.s + dz * f.c) * f.isz;
  if (u > 0) u *= f.skew; // one face steeper than the other
  const r2 = u * u + v * v;
  if (r2 > 30) return 0; // negligible this far out
  return f.height * Math.exp(-Math.pow(r2, f.exp));
}

// Alpine massif (back) and foothills (front/sides)
const PEAK_A = landform(0.7, -2.1, 1.1, 0.75, 0.5, 1.2, 1.35, 1.3);
const PEAK_B = landform(2.3, -1.35, 0.78, 1.05, -0.35, 1.0, 1.45, 1.25);
const PEAK_C = landform(-1.15, -2.5, 1.2, 0.62, 0.15, 0.62, 1.6, 1.2);
const PEAK_D = landform(2.5, -2.6, 0.85, 0.75, 0.2, 0.78, 1.5, 1.15);
// Narrow, sharp-crested ridges and spurs that tie the peaks into a range
const RIDGES = [
  landform(-0.45, -2.55, 1.05, 0.26, 0.1, 0.62, 1.1, 1.2),
  landform(0.05, -1.5, 0.8, 0.2, -0.75, 0.46, 1.1, 1.25),
  landform(2.4, -0.55, 0.7, 0.2, 1.45, 0.4, 1.15, 1.3),
  landform(2.6, -2.05, 0.7, 0.24, 1.15, 0.6, 1.15, 1.2),
];
const HILL_E = landform(1.95, 1.3, 1.0, 0.85, 0.6, 0.42, 1.8, 1.25);
const HILL_M = landform(1.05, 0.0, 0.7, 0.55, -0.5, 0.24, 1.9, 1.2);
const HILL_W = landform(-2.1, -0.75, 0.95, 1.2, -0.3, 0.36, 1.9, 1.15);
const HILL_F = landform(-2.2, 2.1, 1.0, 0.8, 0.0, 0.18, 2.0, 1.0);
// Small rounded knolls that break up the lowland
const KNOLLS = [
  landform(-0.55, -1.05, 0.45, 0.35, 0.4, 0.14, 2.0, 1.1),
  landform(0.95, 1.0, 0.5, 0.4, -0.3, 0.12, 2.0, 1.15),
  landform(-2.35, 0.55, 0.45, 0.5, 0.2, 0.16, 2.0, 1.1),
  landform(2.35, 2.35, 0.5, 0.45, 0.7, 0.14, 2.0, 1.2),
  landform(-0.35, -0.55, 0.4, 0.3, -0.6, 0.1, 2.0, 1.1),
];

// ---------------------------------------------------------------------------
// River: centerline, width, water level
// ---------------------------------------------------------------------------
function riverCenterX(z: number): number {
  const t = (z + 3.0) / 6.0;
  return (
    1.35 * (1 - t) -
    0.35 * t +
    Math.sin(t * Math.PI * 2.15) * 0.62 +
    Math.sin(z * 2.6 + 0.8) * 0.045
  );
}

function riverSlopeAt(z: number): number {
  return (riverCenterX(z + 0.01) - riverCenterX(z - 0.01)) / 0.02;
}

interface RiverSample {
  side: number;
  dist: number;
  along: number;
  curv: number;
}

function sampleRiver(x: number, z: number, out: RiverSample): RiverSample {
  const cm = riverCenterX(z - 0.01);
  const c0 = riverCenterX(z);
  const cp = riverCenterX(z + 0.01);
  const s = (cp - cm) / 0.02;
  const inv = 1 / Math.sqrt(1 + s * s);
  const dx = x - c0;
  out.side = dx * inv;
  out.dist = Math.abs(out.side);
  out.along = z + dx * s * inv * inv;
  out.curv = (cp - 2 * c0 + cm) / 0.0001;
  return out;
}

function riverProgress(along: number): number {
  return clamp01((along - RIVER_SOURCE_Z) / (HALF - RIVER_SOURCE_Z));
}

function riverHalfWidth(along: number, side: number): number {
  const t = riverProgress(along);
  const base = 0.072 + 0.23 * Math.pow(t, 1.2);
  const n =
    side > 0
      ? valueNoise(along * 2.3 + 13.7, 5.5)
      : valueNoise(along * 2.3 + 3.1, 9.2);
  return base * (0.8 + 0.4 * n);
}

function riverLevelAt(along: number): number {
  const t = riverProgress(along);
  return 0.07 + 0.78 * Math.pow(1 - t, 2.1);
}

function pointBarAt(rs: RiverSample): number {
  if (rs.side * rs.curv <= 0) return 0;
  return smoothstep(0.3, 0.9, Math.abs(rs.curv)) * smoothstep(0.3, 0.65, riverProgress(rs.along));
}

const BASIN_LEVEL = riverLevelAt(0.45);
const INLET_AX = BASIN_X + 0.5;
const INLET_AZ = BASIN_Z + 0.02;
const INLET_BZ = 0.45;
const INLET_BX = riverCenterX(INLET_BZ);

function basinRadius(x: number, z: number): number {
  const dx = (x - BASIN_X) / BASIN_RX;
  const dz = (z - BASIN_Z) / BASIN_RZ;
  const r = Math.sqrt(dx * dx + dz * dz);
  const a = Math.atan2(dz, dx);
  return r / (1 + 0.1 * Math.sin(a * 2 + 0.7) + 0.06 * Math.sin(a * 3 - 1.3));
}

function inletDistance(x: number, z: number): number {
  const vx = INLET_BX - INLET_AX;
  const vz = INLET_BZ - INLET_AZ;
  const t = clamp01(((x - INLET_AX) * vx + (z - INLET_AZ) * vz) / (vx * vx + vz * vz));
  const dx = x - (INLET_AX + vx * t);
  const dz = z - (INLET_AZ + vz * t);
  return Math.sqrt(dx * dx + dz * dz);
}

function waterSurfaceAt(
  x: number,
  z: number,
  along: number,
  br = basinRadius(x, z),
  id = inletDistance(x, z),
): number {
  const m = Math.max(1 - smoothstep(1.0, 1.3, br), 1 - smoothstep(0.08, 0.18, id));
  return lerp(riverLevelAt(along), BASIN_LEVEL, m);
}

// ---------------------------------------------------------------------------
// Terrain height field
// ---------------------------------------------------------------------------
function baseTerrainAt(x: number, z: number): number {
  const wx = x + fbm(x * 0.45 + 5.2, z * 0.45 - 3.1, 3) * 0.5;
  const wz = z + fbm(x * 0.45 - 7.4, z * 0.45 + 2.6, 3) * 0.5;

  const tilt =
    0.3 + smoothstep(1.2, -2.8, wz) * 0.24 + smoothstep(-1.5, 2.8, wx) * 0.1;

  let massif = smax(
    smax(peak(wx, wz, PEAK_A), peak(wx, wz, PEAK_B), 0.22),
    smax(peak(wx, wz, PEAK_C), peak(wx, wz, PEAK_D), 0.22),
    0.22,
  );
  for (const r of RIDGES) massif = smax(massif, peak(wx, wz, r), 0.12);
  const ridges = ridgedNoise(x * 1.05 + 1.7, z * 1.05 - 0.4);
  massif *= 0.74 + ridges * 0.58;
  massif += (ridges - 0.5) * 0.14 * smoothstep(0.3, 0.9, massif);
  if (massif > 0.45) {
    massif += (ridgedNoise(x * 2.2 - 3.3, z * 2.2 + 1.9, 2) - 0.45) * 0.09 * smoothstep(0.45, 1.0, massif);
  }

  let hills = smax(
    smax(peak(wx, wz, HILL_E), peak(wx, wz, HILL_M), 0.15),
    smax(peak(wx, wz, HILL_W), peak(wx, wz, HILL_F), 0.15),
    0.15,
  );
  for (const k of KNOLLS) hills = smax(hills, peak(wx, wz, k), 0.08);

  const lowland = 1 - smoothstep(0.25, 0.7, massif);
  const roll = fbm(x * 0.9 + 3.1, z * 0.9 - 1.7, 3) * 0.08;
  const swell = lowland > 0 ? fbm(x * 1.8 + 9.2, z * 1.8 - 6.4, 2) * 0.035 * lowland : 0;
  const fine = fbm(x * 2.3 - 4.4, z * 2.3 + 8.1, 2) * (0.01 + massif * 0.045);

  return tilt + smax(massif, hills, 0.18) + roll + swell + fine;
}

const _rsTerrain: RiverSample = { side: 0, dist: 0, along: 0, curv: 0 };
const _carve = { hw: 0, br: 0, id: 0, bar: 0 };

function mainTerrainAt(x: number, z: number): number {
  let h = baseTerrainAt(x, z);

  const rs = sampleRiver(x, z, _rsTerrain);
  const t = riverProgress(rs.along);
  const level = riverLevelAt(rs.along);
  const d = rs.dist;
  const hw = riverHalfWidth(rs.along, rs.side);
  const bar = pointBarAt(rs);
  _carve.hw = hw;
  _carve.bar = bar;
  const valleyStart = smoothstep(RIVER_SOURCE_Z - 0.55, RIVER_SOURCE_Z - 0.05, rs.along);
  const wallSlope = lerp(1.3, 0.2, smoothstep(0.0, 0.7, t));
  const floodplain = level + 0.05 - 0.024 * bar * (1 - smoothstep(hw * 0.9, hw * 2.8, d));
  const valley =
    floodplain + wallSlope * d + lerp(0.9, 0.5, t) * d * d + (1 - valleyStart) * 1.5;
  h = smin(h, valley, 0.16);

  const u = d / hw;
  const chStart = smoothstep(RIVER_SOURCE_Z - 0.05, RIVER_SOURCE_Z + 0.4, rs.along);
  const depth = lerp(0.09, 0.15, t) * chStart * (1 - 0.35 * bar);
  const channel = level - depth + Math.max(depth, 0.03) * u * u + (1 - chStart) * 0.06;
  h = smin(h, channel, 0.035);

  const br = basinRadius(x, z);
  _carve.br = br;
  if (br < 2.2) {
    const bowl = BASIN_LEVEL - 0.16 + 0.16 * br * br;
    h = smin(h, bowl, 0.06);
  }

  const id = inletDistance(x, z);
  _carve.id = id;
  if (id < 0.6) {
    const inlet = BASIN_LEVEL - 0.08 + 0.08 * (id / 0.085) ** 2;
    h = smin(h, inlet, 0.03);
  }

  return h;
}

// ---------------------------------------------------------------------------
// Tributaries
// ---------------------------------------------------------------------------
interface TributaryDef {
  pts: [number, number][];
  hw0: number;
  hw1: number;
  endLevel: number;
}

const TRIB_JOIN_1 = -0.2;
const TRIB_JOIN_3 = 2.15;
const TRIBUTARY_DEFS: TributaryDef[] = [
  {
    pts: [[2.6, -0.62], [2.1, -0.5], [1.55, -0.44], [1.1, -0.32], [riverCenterX(TRIB_JOIN_1), TRIB_JOIN_1]],
    hw0: 0.022,
    hw1: 0.045,
    endLevel: riverLevelAt(TRIB_JOIN_1),
  },
  {
    pts: [[-0.78, -2.3], [-0.95, -1.75], [-1.2, -1.1], [-1.36, -0.5], [-1.3, 0.02]],
    hw0: 0.02,
    hw1: 0.04,
    endLevel: BASIN_LEVEL,
  },
  {
    pts: [[2.3, 1.2], [1.75, 1.52], [1.1, 1.84], [0.45, 2.0], [riverCenterX(TRIB_JOIN_3), TRIB_JOIN_3]],
    hw0: 0.02,
    hw1: 0.042,
    endLevel: riverLevelAt(TRIB_JOIN_3),
  },
];

interface Tributary {
  xs: Float32Array;
  zs: Float32Array;
  len: Float32Array;
  level: Float32Array;
  total: number;
  hw0: number;
  hw1: number;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

interface TribSample {
  dist: number;
  t: number;
  s: number;
  level: number;
  hw: number;
}

const TRIB_SAMPLES = 56;
let tributaryCache: Tributary[] | null = null;

function getTributaries(): Tributary[] {
  if (tributaryCache) return tributaryCache;
  tributaryCache = TRIBUTARY_DEFS.map((def) => {
    const curve = new THREE.CatmullRomCurve3(
      def.pts.map(([x, z]) => new THREE.Vector3(x, 0, z)),
      false,
      'centripetal',
    );
    const pts = curve.getSpacedPoints(TRIB_SAMPLES);
    const n = pts.length;
    const xs = new Float32Array(n);
    const zs = new Float32Array(n);
    const len = new Float32Array(n);
    const level = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      xs[i] = pts[i].x;
      zs[i] = pts[i].z;
      if (i > 0) len[i] = len[i - 1] + Math.hypot(xs[i] - xs[i - 1], zs[i] - zs[i - 1]);
      level[i] = mainTerrainAt(xs[i], zs[i]) - 0.045;
    }
    for (let i = 1; i < n; i++) level[i] = Math.min(level[i], level[i - 1] - 0.0015);
    for (let i = 0; i < n; i++) {
      const tEnd = smoothstep(0.75, 1, i / (n - 1));
      level[i] = Math.max(lerp(level[i], def.endLevel, tEnd), def.endLevel);
    }
    let minX = Infinity;
    let maxX = -Infinity;
    let minZ = Infinity;
    let maxZ = -Infinity;
    for (let i = 0; i < n; i++) {
      minX = Math.min(minX, xs[i]);
      maxX = Math.max(maxX, xs[i]);
      minZ = Math.min(minZ, zs[i]);
      maxZ = Math.max(maxZ, zs[i]);
    }
    const pad = 0.45;
    return {
      xs,
      zs,
      len,
      level,
      total: len[n - 1],
      hw0: def.hw0,
      hw1: def.hw1,
      minX: minX - pad,
      maxX: maxX + pad,
      minZ: minZ - pad,
      maxZ: maxZ + pad,
    };
  });
  return tributaryCache;
}

function sampleTributaries(x: number, z: number, out: TribSample): TribSample {
  out.dist = 9;
  out.t = 0;
  out.s = 0;
  out.level = 0;
  out.hw = 0.03;
  for (const tr of getTributaries()) {
    if (x < tr.minX || x > tr.maxX || z < tr.minZ || z > tr.maxZ) continue;
    const n = tr.xs.length;
    let best = 0;
    let bestD = Infinity;
    for (let i = 0; i < n; i += 4) {
      const d2 = (x - tr.xs[i]) ** 2 + (z - tr.zs[i]) ** 2;
      if (d2 < bestD) {
        bestD = d2;
        best = i;
      }
    }
    const i0 = Math.max(0, best - 5);
    const i1 = Math.min(n - 1, best + 5);
    for (let i = i0; i < i1; i++) {
      const ax = tr.xs[i];
      const az = tr.zs[i];
      const vx = tr.xs[i + 1] - ax;
      const vz = tr.zs[i + 1] - az;
      const f = clamp01(((x - ax) * vx + (z - az) * vz) / (vx * vx + vz * vz));
      const dx = x - (ax + vx * f);
      const dz = z - (az + vz * f);
      const dd = Math.sqrt(dx * dx + dz * dz);
      if (dd < out.dist) {
        out.dist = dd;
        out.s = lerp(tr.len[i], tr.len[i + 1], f);
        out.t = out.s / tr.total;
        out.level = lerp(tr.level[i], tr.level[i + 1], f);
        out.hw = lerp(tr.hw0, tr.hw1, out.t);
      }
    }
  }
  return out;
}

const _tsTerrain: TribSample = { dist: 9, t: 0, s: 0, level: 0, hw: 0.03 };

function terrainHeightAt(x: number, z: number, tsOut?: TribSample): number {
  let h = mainTerrainAt(x, z);
  const ts = sampleTributaries(x, z, tsOut ?? _tsTerrain);
  if (ts.dist < 0.45) {
    const spring = smoothstep(0.0, 0.14, ts.t);
    const ravine =
      ts.level + 0.03 + 0.85 * ts.dist + 1.3 * ts.dist * ts.dist + (1 - spring) * 0.12;
    h = smin(h, ravine, 0.06);
    const depth = 0.03 * spring;
    const bed = ts.level - depth + Math.max(depth, 0.02) * (ts.dist / ts.hw) ** 2;
    h = smin(h, bed, 0.02);
  }
  return h;
}

// ---------------------------------------------------------------------------
// Shader detail (procedural, no textures)
// ---------------------------------------------------------------------------
type ColorUniform = { value: THREE.Color };

const GLSL_NOISE = /* glsl */ `
float wsHash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float wsNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(wsHash(i), wsHash(i + vec2(1.0, 0.0)), u.x),
             mix(wsHash(i + vec2(0.0, 1.0)), wsHash(i + vec2(1.0, 1.0)), u.x), u.y);
}
vec3 wsBump(vec3 n, vec3 viewPos, float h) {
#if __VERSION__ >= 300
  vec3 sx = dFdx(viewPos);
  vec3 sy = dFdy(viewPos);
  vec3 r1 = cross(sy, n);
  vec3 r2 = cross(n, sx);
  float det = dot(sx, r1);
  vec3 grad = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2);
  return normalize(abs(det) * n - grad);
#else
  return n;
#endif
}
`;

function applyTerrainDetail(
  mat: THREE.MeshStandardMaterial,
  u: { uRockA: ColorUniform; uRockB: ColorUniform; uSnow: ColorUniform },
) {
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, u);
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
         attribute vec3 aSurf;
         varying vec3 vSurf;
         varying vec3 vTerrainPos;`,
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
         vSurf = aSurf;
         vTerrainPos = position;`,
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
         uniform vec3 uRockA;
         uniform vec3 uRockB;
         uniform vec3 uSnow;
         varying vec3 vSurf;
         varying vec3 vTerrainPos;
         ${GLSL_NOISE}`,
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
         vec2 tp = vTerrainPos.xz;
         float tnA = wsNoise(tp * 6.5);
         float tnB = wsNoise(tp * 21.0 + 7.3);
         float tnC = wsNoise(tp * 58.0 - 3.1);
         float tAo = vSurf.z;
         diffuseColor.rgb *= 0.9 + 0.12 * tnB + 0.08 * (tnC - 0.5);
         float tRock = smoothstep(0.4, 0.56, vSurf.x + ((tnA - 0.5) * 0.5 + (tnB - 0.5) * 0.18) * smoothstep(0.1, 0.35, vSurf.x));
         float tBeds = wsNoise(vec2(dot(tp, vec2(2.3, 1.7)), vTerrainPos.y * 30.0));
         vec3 tRockCol = mix(uRockA, uRockB, tnA) * (0.76 + 0.32 * tBeds + 0.1 * (tnC - 0.5)) * tAo;
         diffuseColor.rgb = mix(diffuseColor.rgb, tRockCol, tRock);
         float tSnowN = (tnA - 0.5) * 0.4 + (tnB - 0.5) * 0.3 + (tnC - 0.5) * 0.14;
         float tSnow = smoothstep(0.3, 0.42, vSurf.y + tSnowN * smoothstep(0.02, 0.2, vSurf.y));
         diffuseColor.rgb = mix(diffuseColor.rgb, uSnow * mix(0.86, 1.0, tAo) * (0.97 + 0.03 * tnC), tSnow);`,
      )
      .replace(
        '#include <normal_fragment_maps>',
        `#include <normal_fragment_maps>
         float tBumpH = tRock * (tBeds * 0.55 + tnB * 0.45) * 0.012
                      + (1.0 - tRock) * (1.0 - tSnow) * tnC * 0.0022
                      + tSnow * tnB * 0.003;
         normal = wsBump(normal, -vViewPosition, tBumpH);`,
      );
  };
}

function applyStrata(
  mat: THREE.MeshStandardMaterial,
  u: Record<string, { value: THREE.Color | number }>,
) {
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, u);
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
         attribute float aTop;
         varying float vTop;
         varying vec3 vWallPos;`,
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
         vTop = aTop;
         vWallPos = position;`,
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
         uniform float uHalf;
         uniform float uBaseY;
         uniform float uRiverX;
         uniform vec3 uTopsoil;
         uniform vec3 uSubsoil;
         uniform vec3 uAlluvium;
         uniform vec3 uBedA;
         uniform vec3 uBedB;
         uniform vec3 uClay;
         uniform vec3 uAquifer;
         uniform vec3 uBedrock;
         varying float vTop;
         varying vec3 vWallPos;
         ${GLSL_NOISE}`,
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
         vec3 wp = vWallPos;
         float ws = abs(wp.z) > uHalf - 0.002 ? wp.x : wp.z;
         float wDepth = vTop - wp.y;
         float fold = sin(ws * 1.3 + 0.4) * 0.05 + sin(ws * 3.7 + 2.0) * 0.018;
         float wy = wp.y + fold;
         float g1 = wsNoise(vec2(ws, wp.y) * 46.0);
         float g2 = wsNoise(vec2(ws * 7.0, wy * 18.0));
         float valley = step(uHalf - 0.002, wp.z) * (1.0 - smoothstep(0.25, 1.1, abs(ws - uRiverX)));

         float soilD = mix(0.15, 0.06, smoothstep(0.65, 1.25, vTop)) + fold * 0.4;
         vec3 col = mix(uTopsoil, uSubsoil, smoothstep(soilD - 0.012, soilD + 0.012, wDepth));
         float below = smoothstep(soilD - 0.01, soilD + 0.03, wDepth);

         float beds = below * smoothstep(0.24, 0.29, wy);
         float band = smoothstep(0.42, 0.58, fract(wy * 6.5 + g2 * 0.25));
         col = mix(col, mix(uBedA, uBedB, band) * (0.92 + 0.1 * g2), beds);
         col = mix(col, uClay, below * 0.85 * (1.0 - smoothstep(0.03, 0.045, abs(wy + 0.12))));
         float alluvBase = mix(0.2, -0.3, valley);
         float alluv = below * smoothstep(0.04, 0.2, valley) * smoothstep(alluvBase - 0.012, alluvBase + 0.012, wy);
         col = mix(col, uAlluvium * mix(1.0, 0.72, step(0.8, g1)), alluv);
         float aqHalf = 0.045 + 0.075 * valley;
         float aq = 1.0 - smoothstep(aqHalf - 0.012, aqHalf + 0.012, abs(wy + 0.52));
         col = mix(col, uAquifer * (0.82 + 0.3 * g1), aq);
         float rockTop = -0.52 - aqHalf;
         float bedrock = 1.0 - smoothstep(rockTop - 0.012, rockTop + 0.012, wy);
         float crack = 1.0 - smoothstep(0.0, 0.035, abs(wsNoise(vec2(ws * 4.0, wy * 3.0)) - 0.5));
         col = mix(col, uBedrock * (1.0 - 0.22 * crack), bedrock);

         col *= (0.9 + 0.14 * g1) * mix(1.0, 0.8, smoothstep(-0.5, uBaseY, wp.y));
         diffuseColor.rgb = mix(diffuseColor.rgb, col, smoothstep(0.012, 0.03, wDepth));`,
      );
  };
}

function applyWaterShading(
  mat: THREE.MeshStandardMaterial,
  u: {
    uTime: { value: number };
    uShallow: ColorUniform;
    uDeep: ColorUniform;
    uAbyss: ColorUniform;
    uSky: ColorUniform;
  },
) {
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, u);
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
         attribute vec4 aWater;
         varying vec4 vWater;
         varying vec2 vWaterXZ;`,
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
         vWater = aWater;
         vWaterXZ = position.xz;`,
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
         uniform float uTime;
         uniform vec3 uShallow;
         uniform vec3 uDeep;
         uniform vec3 uAbyss;
         uniform vec3 uSky;
         varying vec4 vWater;
         varying vec2 vWaterXZ;
         ${GLSL_NOISE}`,
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
         float wDepth = max(vWater.x, 0.0);
         float wFlow = vWater.y;
         float wShore = smoothstep(0.0, 0.04, wDepth);
         float wMid = smoothstep(0.015, 0.12, wDepth);
         vec3 wCol = mix(uShallow, uDeep, wMid);
         wCol = mix(wCol, uAbyss, smoothstep(0.1, 0.22, wDepth));
         wCol = mix(wCol, uShallow, clamp(wFlow - 1.0, 0.0, 0.3));
         diffuseColor.rgb = wCol;
         diffuseColor.a = wShore * mix(0.68, 0.94, wMid);`,
      )
      .replace(
        '#include <normal_fragment_maps>',
        `#include <normal_fragment_maps>
         vec2 fp = vWater.wz;
         float rT = uTime;
         float flowH = sin(fp.y * 42.0 - rT * 2.6 + sin(fp.x * 31.0 + fp.y * 4.0) * 1.4) * 0.25
                     + wsNoise(vec2(fp.x * 18.0, fp.y * 9.0 - rT * 0.9)) * 0.8
                     + wsNoise(fp * vec2(46.0, 26.0) - vec2(0.0, rT * 1.7)) * 0.35;
         float stillH = wsNoise(vWaterXZ * 16.0 + vec2(rT * 0.25, -rT * 0.18)) * 0.6
                      + wsNoise(vWaterXZ * 37.0 - vec2(rT * 0.3, rT * 0.2)) * 0.3;
         float rippleH = mix(stillH, flowH, smoothstep(0.35, 0.8, wFlow)) * 0.0011 * (0.35 + min(wFlow, 1.5));
         normal = wsBump(normal, -vViewPosition, rippleH * wShore);
         float wFres = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 4.0);
         diffuseColor.a = min(1.0, diffuseColor.a + wFres * 0.25 * wShore);`,
      )
      .replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
         totalEmissiveRadiance += uSky * wFres * 0.16 * wShore;`,
      );
  };
}

// ---------------------------------------------------------------------------
// Small canvas textures & geometry helpers
// ---------------------------------------------------------------------------
function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(128, 128, 24, 128, 128, 124);
  grad.addColorStop(0, 'rgba(12, 35, 64, 0.26)');
  grad.addColorStop(0.55, 'rgba(12, 35, 64, 0.11)');
  grad.addColorStop(1, 'rgba(12, 35, 64, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function mergeShadedParts(
  parts: { geo: THREE.BufferGeometry; bottomShade: number }[],
): THREE.BufferGeometry {
  const pos: number[] = [];
  const nor: number[] = [];
  const col: number[] = [];
  for (const part of parts) {
    const g = part.geo.index ? part.geo.toNonIndexed() : part.geo;
    g.computeBoundingBox();
    const minY = g.boundingBox!.min.y;
    const spanY = Math.max(g.boundingBox!.max.y - minY, 1e-6);
    const p = g.attributes.position;
    const n = g.attributes.normal;
    for (let i = 0; i < p.count; i++) {
      pos.push(p.getX(i), p.getY(i), p.getZ(i));
      nor.push(n.getX(i), n.getY(i), n.getZ(i));
      const shade = lerp(part.bottomShade, 1, Math.pow((p.getY(i) - minY) / spanY, 0.8));
      col.push(shade, shade, shade);
    }
    if (g !== part.geo) g.dispose();
    part.geo.dispose();
  }
  const merged = new THREE.BufferGeometry();
  merged.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  merged.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  merged.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  return merged;
}

// ---------------------------------------------------------------------------
// Framing & development-only performance instrumentation
// ---------------------------------------------------------------------------
const IS_DEV =
  typeof import.meta !== 'undefined' && Boolean((import.meta as { env?: { DEV?: boolean } }).env?.DEV);

function getBoxCorners(box: THREE.Box3): THREE.Vector3[] {
  return [
    new THREE.Vector3(box.min.x, box.min.y, box.min.z),
    new THREE.Vector3(box.min.x, box.min.y, box.max.z),
    new THREE.Vector3(box.min.x, box.max.y, box.min.z),
    new THREE.Vector3(box.min.x, box.max.y, box.max.z),
    new THREE.Vector3(box.max.x, box.min.y, box.min.z),
    new THREE.Vector3(box.max.x, box.min.y, box.max.z),
    new THREE.Vector3(box.max.x, box.max.y, box.min.z),
    new THREE.Vector3(box.max.x, box.max.y, box.max.z),
  ];
}

function getDioramaBounds(group: THREE.Object3D, excludeObj?: THREE.Object3D): THREE.Box3 {
  const box = new THREE.Box3();
  const partBox = new THREE.Box3();
  group.updateWorldMatrix(true, true);
  group.traverse((obj) => {
    if (obj === excludeObj) return;
    const mesh = obj as THREE.Mesh;
    if (mesh.isMesh && mesh.geometry) {
      mesh.geometry.computeBoundingBox();
      if (mesh.geometry.boundingBox) {
        partBox.copy(mesh.geometry.boundingBox).applyMatrix4(mesh.matrixWorld);
        box.union(partBox);
      }
    }
  });
  return box;
}

// Computes default distance from the current view direction so the watershed
// fills ~70–75% of column width and ~70–80% of height with a small margin.
function computeDefaultDistance(
  box: THREE.Box3,
  viewDir: THREE.Vector3,
  camera: THREE.PerspectiveCamera,
): number {
  const center = new THREE.Vector3();
  box.getCenter(center);

  const worldUp = new THREE.Vector3(0, 1, 0);
  const forward = viewDir.clone().normalize();
  const right = new THREE.Vector3().crossVectors(forward, worldUp).normalize();
  const up = new THREE.Vector3().crossVectors(right, forward).normalize();

  let halfW = 0;
  let halfH = 0;
  for (const c of getBoxCorners(box)) {
    const rel = c.clone().sub(center);
    halfW = Math.max(halfW, Math.abs(rel.dot(right)));
    halfH = Math.max(halfH, Math.abs(rel.dot(up)));
  }

  const vFovRad = THREE.MathUtils.degToRad(camera.fov);
  const aspect = Math.max(camera.aspect, 0.35);
  const hFovRad = 2 * Math.atan(Math.tan(vFovRad * 0.5) * aspect);

  const distForWidth = halfW / (HERO_WIDTH_FILL * Math.tan(hFovRad * 0.5));
  const distForHeight = halfH / (HERO_HEIGHT_FILL * Math.tan(vFovRad * 0.5));
  const baseDist = Math.max(distForWidth, distForHeight, 2.4);

  return Math.max(baseDist / FRAMING_SCALE, 2.5);
}

// Projects the 8 bounding-box corners under the current camera and returns the
// max absolute NDC extent (> 1 means a corner extends past the viewport edge).
function getMaxProjectedExtent(
  corners: THREE.Vector3[],
  camera: THREE.PerspectiveCamera,
): number {
  camera.updateMatrixWorld();
  const proj = new THREE.Vector3();
  let maxExtent = 0;
  for (const c of corners) {
    proj.copy(c).project(camera);
    maxExtent = Math.max(maxExtent, Math.abs(proj.x), Math.abs(proj.y));
  }
  return maxExtent;
}

function logDevResourceTimingOnce() {
  if (!IS_DEV || typeof performance === 'undefined') return;
  try {
    const navEntries = performance.getEntriesByType?.('navigation') as PerformanceNavigationTiming[] | undefined;
    const nav = navEntries?.[0];
    const resources = (performance.getEntriesByType?.('resource') as PerformanceResourceTiming[] | undefined) ?? [];
    const scriptEntries = resources.filter((r) => r.initiatorType === 'script' || /\.m?js(\?|$)/i.test(r.name));
    const totalScriptTransferKb =
      scriptEntries.reduce((acc, r) => acc + (r.transferSize || 0), 0) / 1024;
    const maxScriptDurationMs = scriptEntries.reduce(
      (max, r) => Math.max(max, r.responseEnd > 0 ? r.responseEnd - r.startTime : r.duration || 0),
      0,
    );
    const domContentLoadedMs =
      nav && nav.domContentLoadedEventEnd > 0
        ? Math.round(nav.domContentLoadedEventEnd - nav.startTime)
        : null;

    console.info('[Watershed3D:dev] Script/document timing (Performance API)', {
      domContentLoadedMs,
      scriptCount: scriptEntries.length,
      scriptTransferKb: Number(totalScriptTransferKb.toFixed(1)),
      slowestScriptMs: Number(maxScriptDurationMs.toFixed(1)),
    });
  } catch {
    // Ignore if Performance API entries are restricted
  }
}

// ---------------------------------------------------------------------------
// Static fallback
// ---------------------------------------------------------------------------
const FB_STRATA: [number, number, string][] = [
  [0, 5, '#7A5A3A'],
  [5, 15, '#9A7B54'],
  [15, 17.5, '#7D6249'],
  [17.5, 27, '#8C6E4C'],
  [27, 33, '#3D7FA8'],
  [33, 54, '#4B4139'],
];
const FB_CONIFERS: [number, number, number][] = [
  [232, 135, 1], [244, 139, 1], [191, 142, 1], [223, 143, 1], [311, 144, 1], [200, 146, 1],
  [229, 147, 0.85], [208, 148, 0.85], [265, 149, 0.85], [173, 150, 0.85], [254, 152, 1],
  [186, 153, 1], [278, 153, 1], [160, 157, 0.85], [286, 160, 1], [202, 161, 0.85],
  [210, 162, 1], [184, 163, 1], [254, 163, 0.85], [262, 164, 0.85], [273, 165, 0.85],
  [265, 174, 1], [141, 176, 0.85], [251, 176, 0.85], [274, 185, 1], [112, 192, 0.85],
  [132, 198, 1], [108, 198, 1], [337, 199, 1], [119, 199, 0.85], [103, 204, 0.85],
  [312, 206, 0.85], [275, 215, 1], [282, 219, 1], [260, 221, 0.85], [248, 222, 0.85],
  [272, 228, 0.85], [280, 236, 0.85], [296, 243, 1], [308, 244, 1],
];
const FB_BROADLEAF: [number, number][] = [
  [247, 157], [232, 161], [197, 167], [242, 170], [296, 199], [225, 204],
  [235, 207], [242, 220], [198, 228], [143, 238], [171, 253], [166, 261],
];
const FB_SHRUBS: [number, number][] = [
  [220, 151], [263, 158], [309, 165], [151, 175], [138, 180], [152, 186],
  [277, 187], [366, 191], [350, 193], [232, 222], [296, 233], [237, 276],
];

function fbBand(x0: number, y0: number, x1: number, y1: number, d0: number, d1: number) {
  return `${x0},${y0 + d0} ${x1},${y1 + d0} ${x1},${y1 + d1} ${x0},${y0 + d1}`;
}

function StaticWatershedFallback({ caption }: { caption: string }) {
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center p-4 select-none">
      <svg
        viewBox="0 0 480 380"
        className="w-full max-w-[440px] h-auto drop-shadow-sm"
        role="img"
        aria-label={caption}
      >
        <defs>
          <linearGradient id="fbGrass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#86C43B" />
            <stop offset="100%" stopColor="#5FAE22" />
          </linearGradient>
          <linearGradient id="fbRiver" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3FB0DC" />
            <stop offset="100%" stopColor="#0A7FC0" />
          </linearGradient>
          <linearGradient id="fbRock" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8A8379" />
            <stop offset="100%" stopColor="#625E5A" />
          </linearGradient>
          <clipPath id="fbTopClip">
            <polygon points="240,118 420,210 240,302 60,210" />
          </clipPath>
          <radialGradient id="fbShadow">
            <stop offset="0%" stopColor="#0C2340" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#0C2340" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="240" cy="350" rx="205" ry="26" fill="url(#fbShadow)" />

        {FB_STRATA.map(([d0, d1, c]) => (
          <polygon key={`l${d0}`} points={fbBand(60, 210, 240, 302, d0, d1)} fill={c} />
        ))}
        {FB_STRATA.map(([d0, d1, c]) => (
          <polygon key={`r${d0}`} points={fbBand(240, 302, 420, 210, d0, d1)} fill={c} />
        ))}
        <polygon points="240,302 420,210 420,264 240,356" fill="#000" opacity="0.14" />
        <polygon
          points="118,244.6 133,252.3 148,260 163,267.6 178,275.3 163,274.6 148,269 133,259.3"
          fill="#B8A27A"
        />
        <polygon points="136,248.8 160,261.1 154,265 142,259" fill="#0A7FC0" />

        <polygon points="240,118 420,210 240,302 60,210" fill="url(#fbGrass)" />
        <g clipPath="url(#fbTopClip)">
          <ellipse cx="300" cy="262" rx="46" ry="14" fill="#A5D45A" opacity="0.22" />
          <ellipse cx="150" cy="222" rx="30" ry="9" fill="#A5D45A" opacity="0.2" />
          <ellipse cx="236" cy="150" rx="58" ry="16" fill="#3F7822" opacity="0.16" />
        </g>

        <path
          d="M207,208 L201,212 L193,214 L184,213 L176,211 L171,208 L167,205 L164,202 L162,200 L159,197 L156,193 L155,188 L158,184 L166,181 L176,181 L184,182 L190,184 L196,186 L201,188 L205,190 L209,193 L211,197 L211,201 L210,205 Z"
          fill="url(#fbRiver)"
          stroke="#C6B68B"
          strokeWidth="2.5"
        />
        <path
          d="M365,198 L357,204 L347,208 L334,211 L318,213 L302,214 L285,215 L267,216 L249,216 L231,217 L214,218 L198,219 L184,222 L174,226 L166,232 L160,238 L155,245 L149,252"
          fill="none"
          stroke="#C6B68B"
          strokeWidth="11"
          strokeLinejoin="round"
          opacity="0.7"
        />
        <path
          d="M362,197 L355,202 L345,206 L332,209 L317,210 L301,211 L284,211 L266,211 L249,212 L231,212 L213,212 L196,214 L179,217 L165,222 L155,229 L148,236 L142,243 L136,250 L163,255 L167,248 L172,241 L177,235 L182,230 L190,227 L201,224 L216,223 L232,222 L250,221 L268,220 L285,219 L302,217 L319,216 L335,213 L349,210 L360,205 L369,199 Z"
          fill="url(#fbRiver)"
        />
        <g fill="none" stroke="#3FB0DC" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M342,242 L330,238 L319,235 L309,230 L298,226 L287,223 L275,220 L264,216" />
          <path d="M288,160 L274,164 L261,168 L246,171 L232,174 L219,178 L207,183 L198,189" />
          <path d="M275,266 L257,264 L239,262 L222,259 L205,254 L190,249 L175,244 L160,238" />
        </g>
        <g fill="#8A847A">
          <ellipse cx="186" cy="226" rx="1.6" ry="1" />
          <ellipse cx="190" cy="227.5" rx="1.2" ry="0.8" />
          <ellipse cx="355" cy="209" rx="1.6" ry="1" />
        </g>

        <path d="M248,152 L268,142 L284,137 L300,135 L312,139 L320,146 L300,160 L262,162 Z" fill="url(#fbRock)" />
        <path d="M370,206 L382,192 L391,182 L399,175 L407,183 L414,194 L420,206 L396,212 Z" fill="url(#fbRock)" />
        <path d="M393,180 L399,175 L405,181 L399,183 Z" fill="#F2F7FA" />
        <path d="M288,190 L300,172 L309,163 L318,151 L328,143 L337,150 L345,160 L356,171 L372,190 Z" fill="url(#fbRock)" />
        <path d="M328,143 L337,150 L345,160 L356,171 L372,190 L334,192 Z" fill="#000" opacity="0.15" />
        <path d="M319,150 L328,143 L337,150 L333,153 L329,149 L324,154 Z" fill="#F2F7FA" />
        <path d="M316,228 L328,212 L338,199 L346,189 L352,182 L359,189 L368,201 L380,214 L394,226 L356,232 Z" fill="url(#fbRock)" />
        <path d="M352,182 L359,189 L368,201 L380,214 L394,226 L356,232 Z" fill="#000" opacity="0.15" />
        <path d="M346,189 L352,182 L359,189 L355,192 L351,188 L348,192 Z" fill="#F2F7FA" />

        <g fill="#2F6E24">
          {FB_CONIFERS.map(([x, y, s]) => (
            <path key={`c${x}-${y}`} d={`M${x} ${y - 11 * s}L${x + 4.2 * s} ${y}H${x - 4.2 * s}Z`} />
          ))}
        </g>
        <g fill="#4E8F2A">
          {FB_BROADLEAF.map(([x, y]) => (
            <circle key={`b${x}-${y}`} cx={x} cy={y - 4} r="3.4" />
          ))}
        </g>
        <g fill="#5C8F30">
          {FB_SHRUBS.map(([x, y]) => (
            <ellipse key={`s${x}-${y}`} cx={x} cy={y - 1} rx="2.4" ry="1.6" />
          ))}
        </g>
      </svg>
      <span className="mt-2 text-xs font-medium text-[#435768]">{caption}</span>
    </div>
  );
}

export function Watershed3D({
  hintText,
  resetText,
  ariaLabel,
  fallbackCaption,
  isRtl = false,
}: Watershed3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const resetFnRef = useRef<(() => void) | null>(null);
  const waterPausedRef = useRef(false);
  const [waterPaused, setWaterPaused] = useState(false);
  const [fallbackActive, setFallbackActive] = useState(false);
  const reducedMotion = useReducedMotion();
  const showFallback = fallbackActive || reducedMotion;

  const toggleWaterMotion = () => {
    const paused = !waterPausedRef.current;
    waterPausedRef.current = paused;
    setWaterPaused(paused);
  };

  const handleReset = useCallback(() => {
    resetFnRef.current?.();
  }, []);

  useEffect(() => {
    const container = mountRef.current;
    if (showFallback || !container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setFallbackActive(true);
      return;
    }

    const mountStartMs = performance.now();
    if (IS_DEV) {
      logDevResourceTimingOnce();
    }

    let isSoftwareGl = false;
    try {
      const probe = document.createElement('canvas');
      const gl = probe.getContext('webgl2') || probe.getContext('webgl');
      if (!gl) {
        setFallbackActive(true);
        return;
      }
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param) ?? '');
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(
        gpu,
      );
    } catch {
      setFallbackActive(true);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallbackActive(true);
      return;
    }

    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2),
    );
    renderer.setSize(width, height, false);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.shadowMap.autoUpdate = false;
    renderer.shadowMap.needsUpdate = true;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'none';
    renderer.domElement.style.cursor = 'grab';

    container.replaceChildren(renderer.domElement);

    const sceneBuildStartMs = performance.now();
    const scene = new THREE.Scene();

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTex = pmremGenerator.fromScene(roomEnv, 0.04).texture;
    pmremGenerator.dispose();
    roomEnv.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (mesh.isMesh) {
        mesh.geometry.dispose();
        (mesh.material as THREE.Material).dispose();
      }
    });

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(DEFAULT_TARGET);
    controls.enablePan = false;
    controls.enableZoom = true;
    controls.enableRotate = true;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.065;
    controls.rotateSpeed = 0.72;
    controls.zoomSpeed = 0.65;
    controls.minDistance = 4.2;
    controls.maxDistance = MAX_SAFE_DISTANCE;
    controls.minPolarAngle = 0.44;
    controls.maxPolarAngle = Math.PI / 2 - 0.14;

    const hemiLight = new THREE.HemisphereLight(0xe4f3fb, 0x6f5d43, 0.75);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff0d9, 2.2);
    keyLight.position.set(6.8, 7.6, 1.6);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 25;
    const d = 4.3;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0004;
    keyLight.shadow.normalBias = 0.025;
    keyLight.shadow.radius = 3;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xcfe9fb, 0.55);
    rimLight.position.set(-5.5, 4.2, -5.8);
    scene.add(rimLight);

    const watershedGroup = new THREE.Group();
    scene.add(watershedGroup);

    // 1. Contact Shadow Plane
    const shadowTex = createContactShadowTexture();
    const shadowGeo = new THREE.PlaneGeometry(8.8, 8.8);
    shadowGeo.rotateX(-Math.PI / 2);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.75,
    });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.position.set(0, -1.18, 0);
    watershedGroup.add(shadowPlane);

    // 2. Terrain height field
    const CELL = (HALF * 2) / SEG;
    const ROW = SEG + 1;
    const topGeo = new THREE.PlaneGeometry(HALF * 2, HALF * 2, SEG, SEG);
    topGeo.rotateX(-Math.PI / 2);

    const posAttr = topGeo.attributes.position;
    const vCount = posAttr.count;
    const heights = new Float32Array(vCount);
    const waterAt = new Float32Array(vCount);
    const waterZone = new Float32Array(vCount);
    const flowT = new Float32Array(vCount);
    const riverAlong = new Float32Array(vCount);
    const riverSide = new Float32Array(vCount);
    const barAt = new Float32Array(vCount);
    const creekGap = new Float32Array(vCount);
    const rs: RiverSample = { side: 0, dist: 0, along: 0, curv: 0 };
    const ts: TribSample = { dist: 9, t: 0, s: 0, level: 0, hw: 0.03 };

    for (let i = 0; i < vCount; i++) {
      const x = posAttr.getX(i);
      const z = posAttr.getZ(i);
      const y = terrainHeightAt(x, z, ts);
      heights[i] = y;
      posAttr.setY(i, y);
      creekGap[i] = ts.dist - ts.hw;

      const rv = _rsTerrain;
      const { hw, br, id } = _carve;
      waterAt[i] = waterSurfaceAt(x, z, rv.along, br, id);
      flowT[i] = riverProgress(rv.along);
      riverAlong[i] = rv.along;
      riverSide[i] = rv.side;
      barAt[i] = _carve.bar;
      const riverZone =
        rv.along > RIVER_SOURCE_Z - 0.1
          ? 1 - smoothstep(hw * 1.7, hw * 2.7 + 0.1, rv.dist)
          : 0;
      waterZone[i] = Math.max(
        riverZone,
        1 - smoothstep(1.1, 1.45, br),
        1 - smoothstep(0.1, 0.25, id),
      );
    }
    topGeo.computeVertexNormals();

    const sampleGrid = (x: number, z: number): number => {
      const gx = THREE.MathUtils.clamp((x + HALF) / CELL, 0, SEG - 1e-4);
      const gz = THREE.MathUtils.clamp((z + HALF) / CELL, 0, SEG - 1e-4);
      const ix = Math.floor(gx);
      const iz = Math.floor(gz);
      const fx = gx - ix;
      const fz = gz - iz;
      const ha = heights[ix + ROW * iz];
      const hb = heights[ix + ROW * (iz + 1)];
      const hc = heights[ix + 1 + ROW * (iz + 1)];
      const hd = heights[ix + 1 + ROW * iz];
      if (fx + fz <= 1) return ha + (hd - ha) * fx + (hb - ha) * fz;
      return hc + (hb - hc) * (1 - fx) + (hd - hc) * (1 - fz);
    };
    const slopeAt = (x: number, z: number): number => {
      const gx = (sampleGrid(x + CELL, z) - sampleGrid(x - CELL, z)) / (2 * CELL);
      const gz = (sampleGrid(x, z + CELL) - sampleGrid(x, z - CELL)) / (2 * CELL);
      return Math.sqrt(gx * gx + gz * gz);
    };

    // 3. Trees
    const COPSES: [number, number, number][] = [
      [1.8, 1.55, 0.07],
      [2.35, 0.35, 0.06],
      [-2.15, 1.9, 0.07],
      [-1.95, -0.55, 0.1],
    ];
    const forestField = (x: number, z: number): number => {
      let copse = 0;
      for (const [cx, cz, r2] of COPSES) {
        copse += Math.exp(-((x - cx) ** 2 + (z - cz) ** 2) / r2);
      }
      return (
        fbm(x * 0.8 + 4.3, z * 0.8 + 1.9, 3) +
        copse * 0.6 -
        smoothstep(2.2, 3.4, x + z) * 0.35
      );
    };

    interface TreeSpec {
      x: number;
      y: number;
      z: number;
      kind: 0 | 1 | 2;
      hs: number;
      ws: number;
      rot: number;
      leanX: number;
      leanZ: number;
    }
    const trees: TreeSpec[] = [];
    const MAX_CONIFERS = 60;
    const MAX_BROADLEAF = 14;
    const TREE_CELL = 0.15;
    const candidates: {
      x: number;
      z: number;
      y: number;
      kind: 0 | 1 | 2;
      line: number;
      edge: number;
      order: number;
    }[] = [];
    let ti = 0;
    for (let gz = -HALF + 0.24; gz <= HALF - 0.24; gz += TREE_CELL) {
      for (let gx = -HALF + 0.24; gx <= HALF - 0.24; gx += TREE_CELL) {
        ti++;
        const x = gx + (hash2(ti * 0.731, 11.3) - 0.5) * TREE_CELL * 0.95;
        const z = gz + (hash2(17.9, ti * 0.419) - 0.5) * TREE_CELL * 0.95;
        if (Math.abs(x) > HALF - 0.22 || Math.abs(z) > HALF - 0.22) continue;

        const y = sampleGrid(x, z);
        sampleRiver(x, z, rs);
        const hw = riverHalfWidth(rs.along, rs.side);
        if (y < waterSurfaceAt(x, z, rs.along) + 0.05) continue;
        sampleTributaries(x, z, ts);
        const creek = ts.dist - ts.hw;
        if (creek < 0.05) continue;

        const slope = slopeAt(x, z);
        const clear = rs.along > RIVER_SOURCE_Z - 0.2 ? rs.dist - hw : 9;
        const br = basinRadius(x, z);
        const id = inletDistance(x, z);
        const cluster = forestField(x, z);
        const treeline = 1.02 + fbm(x * 1.7, z * 1.7 - 3.0, 2) * 0.12;
        const roll = hash2(ti * 1.37, 5.1);

        const coniferP =
          smoothstep(0.36, 0.5, y) *
          (1 - smoothstep(treeline - 0.16, treeline, y)) *
          (1 - smoothstep(0.55, 1.0, slope)) *
          smoothstep(0.1, 0.28, clear) *
          smoothstep(0.06, 0.14, creek) *
          smoothstep(1.3, 1.6, br) *
          smoothstep(0.2, 0.35, id) *
          smoothstep(0.2, 0.36, cluster);

        const nearRiver =
          smoothstep(0.05, 0.11, clear) * (1 - smoothstep(0.32, 0.55, clear));
        const nearCreek = smoothstep(0.05, 0.1, creek) * (1 - smoothstep(0.22, 0.4, creek));
        const nearBasin = smoothstep(1.18, 1.3, br) * (1 - smoothstep(1.5, 1.75, br));
        const broadleafP =
          (1 - smoothstep(0.55, 0.72, y)) *
          Math.max(nearRiver, nearBasin, nearCreek * 0.8) *
          smoothstep(0.2, 0.3, id) *
          smoothstep(-0.3, 0.15, fbm(x * 1.1 - 6.2, z * 1.1 + 3.4, 2)) *
          0.5;

        const k = hash2(x * 9.1, z * 4.3);
        let kind: -1 | 0 | 1 | 2 = -1;
        if (roll < coniferP * 0.8) {
          kind = y < 0.6 && k < 0.3 ? 2 : y > 0.78 || k < 0.6 ? 0 : 1;
        } else if (roll > 1 - broadleafP) {
          kind = 2;
        }
        if (kind === -1) continue;
        candidates.push({
          x,
          z,
          y,
          kind,
          line: treeline,
          edge: 1 - smoothstep(0.28, 0.5, cluster),
          order: hash2(x * 13.7, z * 29.3),
        });
      }
    }

    candidates.sort((a, b) => a.order - b.order);
    let conifers = 0;
    let broadleaf = 0;
    for (const c of candidates) {
      const { x, y, z, kind } = c;
      if (kind === 2 ? broadleaf >= MAX_BROADLEAF : conifers >= MAX_CONIFERS) continue;
      const minGap = kind === 2 ? 0.2 : 0.12 + hash2(z * 3.3, x * 7.7) * 0.07;
      if (trees.some((t) => Math.hypot(t.x - x, t.z - z) < minGap)) continue;

      const r1 = hash2(x * 5.7, z * 2.9);
      const r2 = hash2(z * 6.1, x * 3.7);
      const shrink = 1 - 0.3 * smoothstep(0.75, c.line, y);
      const young = hash2(x * 4.4, z * 7.1) < 0.12 + c.edge * 0.35 ? 0.62 + r1 * 0.16 : 1;
      const hs =
        (kind === 0 ? 0.95 + r1 * 0.4 : kind === 1 ? 0.75 + r1 * 0.25 : 0.85 + r1 * 0.3) *
        shrink *
        young;
      const ws =
        (kind === 0 ? 0.82 + r2 * 0.18 : kind === 1 ? 0.95 + r2 * 0.2 : 0.9 + r2 * 0.3) *
        shrink *
        lerp(1, young, 0.85);
      trees.push({
        x,
        y,
        z,
        kind,
        hs,
        ws,
        rot: hash2(x * 2.1, z * 8.3) * Math.PI * 2,
        leanX: (hash2(x, z * 1.9) - 0.5) * 0.08,
        leanZ: (hash2(z, x * 1.3) - 0.5) * 0.08,
      });
      if (kind === 2) broadleaf++;
      else conifers++;
    }

    // 4. Understorey
    const shrubs: { x: number; y: number; z: number; s: number; alpine: number }[] = [];
    const tufts: { x: number; y: number; z: number; s: number; wet: number }[] = [];
    const MAX_SHRUBS = 64;
    const shrubCandidates: typeof shrubs = [];
    const MAX_TUFTS = 230;
    const UNDER_CELL = 0.12;
    const nearTree = (x: number, z: number, r: number) =>
      trees.some((t) => Math.abs(t.x - x) < r && Math.abs(t.z - z) < r && Math.hypot(t.x - x, t.z - z) < r);
    let ui = 0;
    for (let gz = -HALF + 0.18; gz <= HALF - 0.18; gz += UNDER_CELL) {
      for (let gx = -HALF + 0.18; gx <= HALF - 0.18; gx += UNDER_CELL) {
        ui++;
        const x = gx + (hash2(ui * 0.913, 3.7) - 0.5) * UNDER_CELL * 0.9;
        const z = gz + (hash2(8.1, ui * 0.577) - 0.5) * UNDER_CELL * 0.9;
        const y = sampleGrid(x, z);
        sampleRiver(x, z, rs);
        const water = waterSurfaceAt(x, z, rs.along);
        if (y < water + 0.03) continue;
        sampleTributaries(x, z, ts);
        const creek = ts.dist - ts.hw;
        if (creek < 0.025) continue;
        const slope = slopeAt(x, z);
        if (slope > 0.9 || y > 1.28) continue;
        const clear = rs.along > RIVER_SOURCE_Z - 0.2 ? rs.dist - riverHalfWidth(rs.along, rs.side) : 9;
        const br = basinRadius(x, z);
        const cluster = forestField(x, z);
        const roll = hash2(ui * 2.17, 9.4);

        const edge = smoothstep(0.02, 0.18, cluster) * (1 - smoothstep(0.3, 0.45, cluster));
        const bank = Math.max(
          smoothstep(0.03, 0.07, clear) * (1 - smoothstep(0.2, 0.35, clear)),
          (1 - smoothstep(0.12, 0.25, creek)) * smoothstep(0.08, 0.3, ts.t),
          smoothstep(1.12, 1.22, br) * (1 - smoothstep(1.4, 1.6, br)),
        );
        const alpine = smoothstep(0.98, 1.06, y) * (1 - smoothstep(1.18, 1.26, y));
        const clump = smoothstep(-0.05, 0.3, fbm(x * 1.6 + 2.2, z * 1.6 - 5.1, 2));
        const shrubP =
          Math.max(edge * 0.4, bank * 0.32, alpine * 0.3) *
          clump *
          (1 - smoothstep(0.55, 0.9, slope));

        if (roll < shrubP && !nearTree(x, z, 0.09)) {
          shrubCandidates.push({ x, y, z, s: 0.7 + hash2(x * 3.1, z * 5.9) * 0.65, alpine });
          continue;
        }

        const moist = Math.max(
          1 - smoothstep(0.08, 0.5, clear),
          1 - smoothstep(0.05, 0.3, creek),
          1 - smoothstep(1.2, 1.7, br),
        );
        const meadow = (1 - smoothstep(0.7, 0.88, y)) * (1 - smoothstep(0.35, 0.6, slope));
        const grassP =
          meadow *
          (0.05 + 0.4 * moist) *
          smoothstep(-0.1, 0.25, fbm(x * 2.1 - 7.7, z * 2.1 + 1.3, 2)) *
          (1 - smoothstep(0.15, 0.3, cluster));
        if (hash2(ui * 3.31, 1.9) < grassP && tufts.length < MAX_TUFTS) {
          const count = 3 + Math.floor(hash2(x * 7.3, z * 2.2) * 4);
          for (let g = 0; g < count && tufts.length < MAX_TUFTS; g++) {
            const tx = x + (hash2(ui + g * 1.7, 2.3) - 0.5) * 0.08;
            const tz = z + (hash2(4.1, ui + g * 2.9) - 0.5) * 0.08;
            const ty = sampleGrid(tx, tz);
            if (ty < y - 0.03 || nearTree(tx, tz, 0.05)) continue;
            tufts.push({ x: tx, y: ty, z: tz, s: 0.7 + hash2(tx * 9.3, tz * 4.1) * 0.6, wet: moist });
          }
        }
      }
    }

    shrubCandidates.sort((a, b) => hash2(a.x * 7.9, a.z * 3.1) - hash2(b.x * 7.9, b.z * 3.1));
    for (const c of shrubCandidates) {
      if (shrubs.length >= MAX_SHRUBS) break;
      if (shrubs.some((s) => Math.hypot(s.x - c.x, s.z - c.z) < 0.075)) continue;
      shrubs.push(c);
    }

    // 5. Terrain colours
    const colors = new Float32Array(vCount * 3);
    const surf = new Float32Array(vCount * 3);
    const normalAttr = topGeo.attributes.normal;

    const cMeadow = new THREE.Color(0x6ebd2a);
    const cMeadowLight = new THREE.Color(0x8dc63f);
    const cRiparian = new THREE.Color(0x4f9e16);
    const cForest = new THREE.Color(0x3f7822);
    const cAlpine = new THREE.Color(0x8fa255);
    const cScree = new THREE.Color(0x978e80);
    const cRock = new THREE.Color(0x6b6e70);
    const cRockWarm = new THREE.Color(0x857b6e);
    const cSnow = new THREE.Color(0xf2f7fa);
    const cSand = new THREE.Color(0xc6b68b);
    const cGravel = new THREE.Color(0x9d988a);
    const cBed = new THREE.Color(0x77694d);
    const tmpColor = new THREE.Color();
    const tmpColor2 = new THREE.Color();

    const hAt = (ix: number, iz: number) =>
      heights[
        THREE.MathUtils.clamp(ix, 0, SEG) + ROW * THREE.MathUtils.clamp(iz, 0, SEG)
      ];
    const RING = [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
      [0.7, 0.7],
      [-0.7, 0.7],
      [0.7, -0.7],
      [-0.7, -0.7],
    ];

    for (let i = 0; i < vCount; i++) {
      const x = posAttr.getX(i);
      const z = posAttr.getZ(i);
      const y = heights[i];
      const ix = i % ROW;
      const iz = Math.floor(i / ROW);
      const ny = normalAttr.getY(i);

      let near = 0;
      let far = 0;
      for (const [ox, oz] of RING) {
        near += hAt(Math.round(ix + ox * 3), Math.round(iz + oz * 3));
        far += hAt(Math.round(ix + ox * 8), Math.round(iz + oz * 8));
      }
      const cavity = (near / 8 - y) * 0.6 + (far / 8 - y) * 0.4;

      const n1 = fbm(x * 1.25 + 7.1, z * 1.25 - 2.2, 3);
      const n2 = valueNoise(x * 3.1 + 1.3, z * 3.1 + 5.7);
      const steep = 1 - smoothstep(0.6, 0.88, ny);
      const yN = y + n1 * 0.1;

      tmpColor.copy(cMeadow).lerp(cMeadowLight, smoothstep(0.05, 0.45, n1) * 0.5);
      tmpColor.lerp(cRiparian, smoothstep(0.0, -0.4, n1) * 0.3);
      tmpColor.lerp(cForest, smoothstep(0.62, 0.98, yN) * 0.8);
      tmpColor.lerp(cAlpine, smoothstep(0.96, 1.12, yN));
      const high = smoothstep(0.8, 1.05, y);
      const crest = smoothstep(0.01, 0.06, -cavity);
      const gully = smoothstep(0.01, 0.06, cavity);
      const rockMix = clamp01(
        Math.max(
          smoothstep(1.14, 1.3, yN + crest * 0.1 - gully * 0.08),
          smoothstep(0.3, 0.5, steep + (n2 - 0.5) * 0.35) * smoothstep(0.72, 0.95, y),
          crest * high * 0.9,
        ),
      );
      const snowLine = 1.31 + n1 * 0.08 - gully * 0.09;
      const snowMix =
        smoothstep(snowLine - 0.06, snowLine + 0.16, y) * (1 - 0.8 * smoothstep(0.4, 0.95, steep));
      tmpColor.lerp(cScree, smoothstep(0.12, 0.42, rockMix) * high * 0.75);

      const zone = waterZone[i];
      if (zone > 0) {
        const above = y - waterAt[i];
        const tanSlope = Math.sqrt(Math.max(1 - ny * ny, 0)) / Math.max(ny, 0.2);
        const reach = above / Math.max(tanSlope, 0.12);
        const rip = (1 - smoothstep(0.08, 0.36, reach)) * zone * (1 - rockMix);
        tmpColor.lerp(cRiparian, rip * 0.45);
        const bar = barAt[i];
        const bankW =
          (0.035 + n2 * 0.045) * lerp(0.6, 1, smoothstep(0.2, 0.6, flowT[i])) * (1 + 2.2 * bar);
        const bank = (1 - smoothstep(0, bankW * 2.2, Math.max(reach, 0))) * zone;
        tmpColor2
          .copy(cSand)
          .lerp(cGravel, Math.max(1 - smoothstep(0.15, 0.55, flowT[i]), bar * 0.55));
        tmpColor.lerp(tmpColor2, bank * 0.62);
        tmpColor.multiplyScalar(1 - 0.2 * zone * (1 - smoothstep(0.0, 0.025, Math.max(reach, 0))));
        if (above < 0) tmpColor.lerp(cBed, smoothstep(0.0, 0.12, -above) * zone * 0.85);
      }

      const gap = creekGap[i];
      if (gap < 0.3) {
        tmpColor.lerp(cRiparian, (1 - smoothstep(0.02, 0.24, gap)) * 0.5 * (1 - rockMix));
        tmpColor.lerp(cGravel, (1 - smoothstep(-0.01, 0.035, gap)) * 0.45);
        tmpColor.multiplyScalar(1 - 0.15 * (1 - smoothstep(-0.02, 0.06, gap)));
      }

      const ao = 1 - THREE.MathUtils.clamp(cavity * 1.4, -0.06, 0.22);
      tmpColor.multiplyScalar(ao);

      colors[i * 3] = tmpColor.r;
      colors[i * 3 + 1] = tmpColor.g;
      colors[i * 3 + 2] = tmpColor.b;
      surf[i * 3] = rockMix;
      surf[i * 3 + 1] = snowMix;
      surf[i * 3 + 2] = ao;
    }

    const darkenAround = (px: number, pz: number, r: number, amount: number) => {
      const ix0 = Math.max(0, Math.floor((px - r + HALF) / CELL));
      const ix1 = Math.min(SEG, Math.ceil((px + r + HALF) / CELL));
      const iz0 = Math.max(0, Math.floor((pz - r + HALF) / CELL));
      const iz1 = Math.min(SEG, Math.ceil((pz + r + HALF) / CELL));
      for (let iz = iz0; iz <= iz1; iz++) {
        for (let ix = ix0; ix <= ix1; ix++) {
          const dd = Math.hypot(-HALF + ix * CELL - px, -HALF + iz * CELL - pz) / r;
          if (dd >= 1) continue;
          const k = 1 - amount * (1 - dd) * (1 - dd);
          const idx = (ix + ROW * iz) * 3;
          colors[idx] *= k;
          colors[idx + 1] *= k;
          colors[idx + 2] *= k;
        }
      }
    };
    for (const t of trees) darkenAround(t.x, t.z, (t.kind === 2 ? 0.2 : 0.17) * t.ws, 0.28);
    for (const s of shrubs) darkenAround(s.x, s.z, 0.09 * s.s, 0.16);

    topGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    topGeo.setAttribute('aSurf', new THREE.BufferAttribute(surf, 3));

    const terrainMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.9,
      metalness: 0.0,
      flatShading: false,
      envMapIntensity: 0.14,
    });
    applyTerrainDetail(terrainMat, {
      uRockA: { value: cRock },
      uRockB: { value: cRockWarm },
      uSnow: { value: cSnow },
    });
    const terrainMesh = new THREE.Mesh(topGeo, terrainMat);
    terrainMesh.castShadow = true;
    terrainMesh.receiveShadow = true;
    watershedGroup.add(terrainMesh);

    // 6. Cutaway side walls
    const wallPositions: number[] = [];
    const wallColors: number[] = [];
    const wallTops: number[] = [];
    const wallIndices: number[] = [];
    const rimColor = new THREE.Color();

    const addCutawayWall = (
      points: [number, number][],
      gridIdx: number[],
      flipWinding: boolean,
    ) => {
      const base = wallPositions.length / 3;
      for (let i = 0; i < points.length; i++) {
        const [px, pz] = points[i];
        const gi = gridIdx[i];
        const topY = heights[gi];
        rimColor
          .setRGB(colors[gi * 3], colors[gi * 3 + 1], colors[gi * 3 + 2])
          .lerp(tmpColor2.copy(cRock).multiplyScalar(surf[gi * 3 + 2]), smoothstep(0.4, 0.56, surf[gi * 3]))
          .lerp(cSnow, smoothstep(0.3, 0.4, surf[gi * 3 + 1]));
        for (const py of [topY, BASE_Y]) {
          wallPositions.push(px, py, pz);
          wallColors.push(rimColor.r, rimColor.g, rimColor.b);
          wallTops.push(topY);
        }
      }
      for (let i = 0; i < points.length - 1; i++) {
        const a = base + i * 2;
        const b = base + (i + 1) * 2;
        const c = b + 1;
        const dIdx = a + 1;
        if (flipWinding) wallIndices.push(a, b, dIdx, b, c, dIdx);
        else wallIndices.push(a, dIdx, b, b, dIdx, c);
      }
    };

    const frontPts: [number, number][] = [];
    const backPts: [number, number][] = [];
    const rightPts: [number, number][] = [];
    const leftPts: [number, number][] = [];
    const frontIdx: number[] = [];
    const backIdx: number[] = [];
    const rightIdx: number[] = [];
    const leftIdx: number[] = [];

    for (let i = 0; i <= SEG; i++) {
      const t = -HALF + i * CELL;
      frontPts.push([t, HALF]);
      frontIdx.push(i + ROW * SEG);
      backPts.push([t, -HALF]);
      backIdx.push(i);
      rightPts.push([HALF, t]);
      rightIdx.push(SEG + ROW * i);
      leftPts.push([-HALF, t]);
      leftIdx.push(ROW * i);
    }

    addCutawayWall(frontPts, frontIdx, false);
    addCutawayWall(backPts, backIdx, true);
    addCutawayWall(rightPts, rightIdx, true);
    addCutawayWall(leftPts, leftIdx, false);

    const wallGeo = new THREE.BufferGeometry();
    wallGeo.setAttribute('position', new THREE.Float32BufferAttribute(wallPositions, 3));
    wallGeo.setAttribute('color', new THREE.Float32BufferAttribute(wallColors, 3));
    wallGeo.setAttribute('aTop', new THREE.Float32BufferAttribute(wallTops, 1));
    wallGeo.setIndex(wallIndices);
    wallGeo.computeVertexNormals();

    const frontRiverX = riverCenterX(HALF);
    const wallMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.95,
      metalness: 0.0,
      envMapIntensity: 0.14,
    });
    applyStrata(wallMat, {
      uHalf: { value: HALF },
      uBaseY: { value: BASE_Y },
      uRiverX: { value: frontRiverX },
      uTopsoil: { value: new THREE.Color(0x7a5a3a) },
      uSubsoil: { value: new THREE.Color(0x9a7b54) },
      uAlluvium: { value: new THREE.Color(0xb8a27a) },
      uBedA: { value: new THREE.Color(0x9b8b74) },
      uBedB: { value: new THREE.Color(0x726a60) },
      uClay: { value: new THREE.Color(0x7d6249) },
      uAquifer: { value: new THREE.Color(0x3d7fa8) },
      uBedrock: { value: new THREE.Color(0x4b4139) },
    });
    const wallMesh = new THREE.Mesh(wallGeo, wallMat);
    wallMesh.castShadow = true;
    wallMesh.receiveShadow = true;
    watershedGroup.add(wallMesh);

    const bottomGeo = new THREE.PlaneGeometry(HALF * 2, HALF * 2);
    bottomGeo.rotateX(Math.PI / 2);
    const bottomMat = new THREE.MeshStandardMaterial({
      color: 0x3b332c,
      roughness: 0.95,
      metalness: 0.02,
      envMapIntensity: 0.14,
    });
    const bottomMesh = new THREE.Mesh(bottomGeo, bottomMat);
    bottomMesh.position.y = BASE_Y;
    watershedGroup.add(bottomMesh);

    // 7. Water
    const wetVertex = new Uint8Array(vCount);
    for (let i = 0; i < vCount; i++) {
      wetVertex[i] = waterZone[i] > 0 && heights[i] < waterAt[i] - 0.001 ? 1 : 0;
    }
    const terrainIndex = topGeo.index!;
    const waterIndices: number[] = [];
    for (let i = 0; i < terrainIndex.count; i += 3) {
      const a = terrainIndex.getX(i);
      const b = terrainIndex.getX(i + 1);
      const c = terrainIndex.getX(i + 2);
      if (wetVertex[a] || wetVertex[b] || wetVertex[c]) {
        waterIndices.push(a, b, c);
      }
    }
    const waterPositions = new Float32Array(vCount * 3);
    const waterData = new Float32Array(vCount * 4);
    for (let i = 0; i < vCount; i++) {
      const x = posAttr.getX(i);
      const z = posAttr.getZ(i);
      waterPositions[i * 3] = x;
      waterPositions[i * 3 + 1] = waterAt[i];
      waterPositions[i * 3 + 2] = z;
      const still = Math.max(
        1 - smoothstep(0.95, 1.25, basinRadius(x, z)),
        1 - smoothstep(0.08, 0.2, inletDistance(x, z)),
      );
      waterData[i * 4] = waterAt[i] - heights[i];
      waterData[i * 4 + 1] = (1 - still) * lerp(1.3, 0.85, flowT[i]) + still * 0.3;
      waterData[i * 4 + 2] = riverAlong[i];
      waterData[i * 4 + 3] = riverSide[i];
    }
    const waterGeo = new THREE.BufferGeometry();
    waterGeo.setAttribute('position', new THREE.BufferAttribute(waterPositions, 3));
    waterGeo.setAttribute('aWater', new THREE.BufferAttribute(waterData, 4));
    waterGeo.setIndex(waterIndices);
    waterGeo.computeVertexNormals();

    const waterUniforms = {
      uTime: { value: 0 },
      uShallow: { value: new THREE.Color(0x3fb0dc) },
      uDeep: { value: new THREE.Color(0x0a7fc0) },
      uAbyss: { value: new THREE.Color(0x075f96) },
      uSky: { value: new THREE.Color(0xd8ecf7) },
    };
    const makeWaterMaterial = () => {
      const m = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.3,
        metalness: 0.0,
        envMapIntensity: 0.22,
        transparent: true,
        depthWrite: false,
      });
      applyWaterShading(m, waterUniforms);
      return m;
    };
    const waterMat = makeWaterMaterial();
    const waterMesh = new THREE.Mesh(waterGeo, waterMat);
    waterMesh.receiveShadow = true;
    watershedGroup.add(waterMesh);

    const creekPos: number[] = [];
    const creekData: number[] = [];
    const creekIdx: number[] = [];
    const ACROSS = [-1, -0.5, 0, 0.5, 1];
    for (const tr of getTributaries()) {
      const n = tr.xs.length;
      const base = creekPos.length / 3;
      for (let i = 0; i < n; i++) {
        const tt = tr.len[i] / tr.total;
        const i0 = Math.max(0, i - 1);
        const i1 = Math.min(n - 1, i + 1);
        let tx = tr.xs[i1] - tr.xs[i0];
        let tz = tr.zs[i1] - tr.zs[i0];
        const tl = Math.hypot(tx, tz) || 1;
        tx /= tl;
        tz /= tl;
        const hw = lerp(tr.hw0, tr.hw1, tt);
        const fade = smoothstep(0.0, 0.07, tt) * (1 - smoothstep(0.88, 0.99, tt));
        for (const a of ACROSS) {
          const off = a * hw * 1.5;
          const x = tr.xs[i] - tz * off;
          const z = tr.zs[i] + tx * off;
          creekPos.push(x, Math.max(tr.level[i], sampleGrid(x, z) + 0.006), z);
          creekData.push(0.05 * (1 - a * a) * fade, 1.15, tr.len[i], off);
        }
      }
      const w = ACROSS.length;
      for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < w - 1; j++) {
          const a = base + i * w + j;
          const b = a + w;
          creekIdx.push(a, a + 1, b, a + 1, b + 1, b);
        }
      }
    }
    const creekGeo = new THREE.BufferGeometry();
    creekGeo.setAttribute('position', new THREE.Float32BufferAttribute(creekPos, 3));
    creekGeo.setAttribute('aWater', new THREE.Float32BufferAttribute(creekData, 4));
    creekGeo.setIndex(creekIdx);
    creekGeo.computeVertexNormals();
    const creekMat = makeWaterMaterial();
    creekMat.polygonOffset = true;
    creekMat.polygonOffsetFactor = -1;
    creekMat.polygonOffsetUnits = -2;
    const creekMesh = new THREE.Mesh(creekGeo, creekMat);
    creekMesh.receiveShadow = true;
    watershedGroup.add(creekMesh);

    const cutPos: number[] = [];
    const cutCol: number[] = [];
    const cTop = new THREE.Color(0x2a9fd6);
    const cBottom = new THREE.Color(0x0b5f93);
    const pushCut = (x: number, y: number, isTop: boolean) => {
      cutPos.push(x, y, HALF + 0.002);
      const c = isTop ? cTop : cBottom;
      cutCol.push(c.r, c.g, c.b);
    };
    for (let i = 0; i < SEG; i++) {
      const ga = frontIdx[i];
      const gb = frontIdx[i + 1];
      let xa = frontPts[i][0];
      let xb = frontPts[i + 1][0];
      let ya = heights[ga];
      let yb = heights[gb];
      const wa = waterAt[ga];
      const wb = waterAt[gb];
      const da = wa - ya;
      const db = wb - yb;
      if (da <= 0 && db <= 0) continue;
      if (da <= 0) {
        const f = -da / (db - da);
        xa = lerp(xa, xb, f);
        ya = lerp(ya, yb, f);
      } else if (db <= 0) {
        const f = da / (da - db);
        xb = lerp(xa, xb, f);
        yb = lerp(ya, yb, f);
      }
      const wTopA = lerp(wa, wb, (xa - frontPts[i][0]) / CELL);
      const wTopB = lerp(wa, wb, (xb - frontPts[i][0]) / CELL);
      pushCut(xa, ya, false);
      pushCut(xb, yb, false);
      pushCut(xb, wTopB, true);
      pushCut(xa, ya, false);
      pushCut(xb, wTopB, true);
      pushCut(xa, wTopA, true);
    }
    const cutWaterGeo = new THREE.BufferGeometry();
    cutWaterGeo.setAttribute('position', new THREE.Float32BufferAttribute(cutPos, 3));
    cutWaterGeo.setAttribute('color', new THREE.Float32BufferAttribute(cutCol, 3));
    cutWaterGeo.computeVertexNormals();
    const cutWaterMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.3,
      metalness: 0.0,
      envMapIntensity: 0.5,
      transparent: true,
      opacity: 0.9,
      side: THREE.DoubleSide,
    });
    const cutWaterMesh = new THREE.Mesh(cutWaterGeo, cutWaterMat);
    watershedGroup.add(cutWaterMesh);

    // 8. Instanced vegetation
    const trunkGeo = new THREE.CylinderGeometry(0.02, 0.032, 0.18, 6);
    trunkGeo.translate(0, 0.09, 0);
    const trunkMat = new THREE.MeshStandardMaterial({
      color: 0x5c4028,
      roughness: 0.92,
      envMapIntensity: 0.14,
    });

    const cone = (r: number, h: number, y: number) => {
      const g = new THREE.ConeGeometry(r, h, 8);
      g.translate(0, y, 0);
      return g;
    };
    const spruceGeo = mergeShadedParts([
      { geo: cone(0.13, 0.27, 0.22), bottomShade: 0.62 },
      { geo: cone(0.1, 0.23, 0.34), bottomShade: 0.68 },
      { geo: cone(0.066, 0.18, 0.45), bottomShade: 0.74 },
    ]);
    const pineGeo = mergeShadedParts([
      { geo: cone(0.15, 0.25, 0.2), bottomShade: 0.62 },
      { geo: cone(0.112, 0.22, 0.32), bottomShade: 0.7 },
    ]);
    const blob = (
      r: number,
      x: number,
      y: number,
      z: number,
      sy: number,
      detail = 1,
    ) => {
      const g = new THREE.IcosahedronGeometry(r, detail);
      g.scale(1, sy, 1);
      g.translate(x, y, z);
      return g;
    };
    const broadleafGeo = mergeShadedParts([
      { geo: blob(0.1, 0, 0.25, 0, 0.9), bottomShade: 0.58 },
      { geo: blob(0.072, 0.06, 0.31, -0.035, 0.95), bottomShade: 0.68 },
      { geo: blob(0.062, -0.05, 0.3, 0.045, 0.95), bottomShade: 0.68 },
    ]);
    const shrubGeo = mergeShadedParts([
      { geo: blob(0.045, 0, 0.028, 0, 0.72, 0), bottomShade: 0.55 },
      { geo: blob(0.036, 0.034, 0.022, 0.012, 0.7, 0), bottomShade: 0.6 },
      { geo: blob(0.032, -0.026, 0.02, -0.022, 0.7, 0), bottomShade: 0.6 },
    ]);

    const tuftPos: number[] = [];
    const tuftCol: number[] = [];
    const BLADES = 9;
    for (let b = 0; b < BLADES; b++) {
      const a = (b / BLADES) * Math.PI * 2 + hash2(b, 3.3) * 0.6;
      const lean = 0.014 + hash2(b, 7.1) * 0.016;
      const h = 0.05 + hash2(b, 1.9) * 0.03;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const w = 0.0045;
      const l = [-sa * w + ca * 0.004, 0, ca * w + sa * 0.004];
      const r = [sa * w + ca * 0.004, 0, -ca * w + sa * 0.004];
      const tip = [ca * lean, h, sa * lean];
      tuftPos.push(...l, ...r, ...tip, ...r, ...l, ...tip);
      tuftCol.push(0.55, 0.55, 0.55, 0.55, 0.55, 0.55, 1, 1, 1);
      tuftCol.push(0.55, 0.55, 0.55, 0.55, 0.55, 0.55, 1, 1, 1);
    }
    const tuftGeo = new THREE.BufferGeometry();
    tuftGeo.setAttribute('position', new THREE.Float32BufferAttribute(tuftPos, 3));
    tuftGeo.setAttribute(
      'normal',
      new THREE.Float32BufferAttribute(
        Array.from({ length: BLADES * 6 }, () => [0, 1, 0]).flat(),
        3,
      ),
    );
    tuftGeo.setAttribute('color', new THREE.Float32BufferAttribute(tuftCol, 3));

    const crownMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      vertexColors: true,
      roughness: 0.85,
      metalness: 0.0,
      envMapIntensity: 0.16,
    });
    const grassMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      vertexColors: true,
      roughness: 0.9,
      metalness: 0.0,
      envMapIntensity: 0.12,
    });

    const spruceCount = trees.filter((t) => t.kind === 0).length;
    const pineCount = trees.filter((t) => t.kind === 1).length;
    const broadCount = trees.filter((t) => t.kind === 2).length;
    const trunksMesh = new THREE.InstancedMesh(trunkGeo, trunkMat, trees.length);
    const spruceMesh = new THREE.InstancedMesh(spruceGeo, crownMat, spruceCount);
    const pineMesh = new THREE.InstancedMesh(pineGeo, crownMat, pineCount);
    const broadleafMesh = new THREE.InstancedMesh(broadleafGeo, crownMat, broadCount);
    const shrubMesh = new THREE.InstancedMesh(shrubGeo, crownMat, shrubs.length);
    const tuftMesh = new THREE.InstancedMesh(tuftGeo, grassMat, tufts.length);

    const dummy = new THREE.Object3D();
    const tint = new THREE.Color();
    const crownMeshes = [spruceMesh, pineMesh, broadleafMesh];
    const crownCursor = [0, 0, 0];

    trees.forEach((t, i) => {
      const sink = 0.02 + slopeAt(t.x, t.z) * 0.04;
      dummy.position.set(t.x, t.y - sink, t.z);
      dummy.rotation.set(t.leanX, t.rot, t.leanZ);
      dummy.scale.set(t.ws, t.hs * (t.kind === 2 ? 0.8 : 1), t.ws);
      dummy.updateMatrix();
      trunksMesh.setMatrixAt(i, dummy.matrix);

      dummy.scale.set(t.ws, t.hs, t.ws);
      dummy.updateMatrix();
      const mesh = crownMeshes[t.kind];
      const slot = crownCursor[t.kind]++;
      mesh.setMatrixAt(slot, dummy.matrix);

      const v = hash2(t.x * 3.7, t.z * 5.3);
      if (t.kind === 2) {
        tint.setHSL(0.26 + v * 0.04, 0.5 + v * 0.1, 0.28 + v * 0.05);
      } else {
        const alt = smoothstep(0.5, 1.0, t.y);
        tint.setHSL(0.3 + v * 0.03 + alt * 0.02, 0.56 - alt * 0.12, 0.24 + v * 0.05 - alt * 0.04);
      }
      mesh.setColorAt(slot, tint);
    });

    shrubs.forEach((s, i) => {
      dummy.position.set(s.x, s.y - 0.006, s.z);
      dummy.rotation.set(0, hash2(s.x * 6.1, s.z * 2.7) * Math.PI * 2, 0);
      dummy.scale.set(s.s, s.s * (0.8 + hash2(s.z, s.x) * 0.4), s.s);
      dummy.updateMatrix();
      shrubMesh.setMatrixAt(i, dummy.matrix);
      const v = hash2(s.x * 8.3, s.z * 1.7);
      tint.setHSL(lerp(0.27, 0.2, s.alpine) + v * 0.03, lerp(0.5, 0.38, s.alpine), 0.27 + v * 0.07);
      shrubMesh.setColorAt(i, tint);
    });

    tufts.forEach((g, i) => {
      dummy.position.set(g.x, g.y - 0.004, g.z);
      dummy.rotation.set(0, hash2(g.x * 4.7, g.z * 9.1) * Math.PI * 2, 0);
      dummy.scale.set(g.s, g.s * (0.8 + hash2(g.z * 2.1, g.x) * 0.5), g.s);
      dummy.updateMatrix();
      tuftMesh.setMatrixAt(i, dummy.matrix);
      const v = hash2(g.x * 5.9, g.z * 3.3);
      tint.setHSL(0.25 + v * 0.05 + g.wet * 0.02, 0.58 + v * 0.1, lerp(0.38, 0.3, g.wet) + v * 0.05);
      tuftMesh.setColorAt(i, tint);
    });

    for (const m of [trunksMesh, ...crownMeshes, shrubMesh, tuftMesh]) {
      m.castShadow = m !== tuftMesh;
      m.receiveShadow = true;
      m.instanceMatrix.needsUpdate = true;
      if (m.instanceColor) m.instanceColor.needsUpdate = true;
      m.computeBoundingSphere();
      watershedGroup.add(m);
    }

    // 9. Stones
    const boulderGeo = new THREE.DodecahedronGeometry(0.07, 0);
    const boulderMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.92,
      metalness: 0.0,
      flatShading: true,
      envMapIntensity: 0.18,
    });
    const rockSpots: { x: number; z: number; s: number; pebble: boolean }[] = [];
    for (let i = 0; i < 40 && rockSpots.length < 11; i++) {
      const along =
        RIVER_SOURCE_Z + 0.35 + Math.pow(hash2(i * 3.1, 2.7), 1.7) * (HALF - RIVER_SOURCE_Z - 0.7);
      const tt = riverProgress(along);
      if (hash2(i, 4.4) > 0.85 - tt * 0.5) continue;
      const s = riverSlopeAt(along);
      const inv = 1 / Math.sqrt(1 + s * s);
      const side = hash2(i, 8.8) < 0.5 ? -1 : 1;
      const off = riverHalfWidth(along, side) * (0.85 + hash2(i, 6.6) * 0.7) + 0.02;
      const x = riverCenterX(along) + side * off * inv;
      const z = along - side * off * s * inv;
      if (rockSpots.some((r) => Math.hypot(r.x - x, r.z - z) < 0.12)) continue;
      rockSpots.push({ x, z, s: lerp(1.15, 0.75, tt), pebble: false });
      if (hash2(i, 9.9) < 0.4) {
        rockSpots.push({ x: x + 0.07 * side * inv, z: z + 0.06, s: lerp(0.7, 0.5, tt), pebble: false });
      }
    }
    rockSpots.push(
      { x: 0.15, z: -1.25, s: 1.1, pebble: false },
      { x: 0.26, z: -1.18, s: 0.7, pebble: false },
    );
    const MAX_PEBBLES = 54;
    let pebbles = 0;
    for (let i = 0; i < 160 && pebbles < MAX_PEBBLES; i++) {
      const along = RIVER_SOURCE_Z + 0.4 + hash2(i * 1.9, 6.2) * (HALF - RIVER_SOURCE_Z - 0.5);
      const cm = riverCenterX(along - 0.01);
      const c0 = riverCenterX(along);
      const cp = riverCenterX(along + 0.01);
      const curv = (cp - 2 * c0 + cm) / 0.0001;
      const tt = riverProgress(along);
      const innerSide = curv > 0 ? 1 : -1;
      const barStrength = smoothstep(0.3, 0.9, Math.abs(curv)) * smoothstep(0.3, 0.65, tt);
      const upstream = 1 - smoothstep(0.25, 0.45, tt);
      if (hash2(i, 3.9) > Math.max(barStrength, upstream * 0.6)) continue;
      const side = barStrength > upstream ? innerSide : hash2(i, 5.5) < 0.5 ? -1 : 1;
      const s = (cp - cm) / 0.02;
      const inv = 1 / Math.sqrt(1 + s * s);
      const off = riverHalfWidth(along, side) * (0.95 + hash2(i, 7.7) * 0.75);
      const cx = c0 + side * off * inv;
      const cz = along - side * off * s * inv;
      const count = 3 + Math.floor(hash2(i, 1.1) * 3);
      for (let p = 0; p < count && pebbles < MAX_PEBBLES; p++) {
        rockSpots.push({
          x: cx + (hash2(i + p, 2.2) - 0.5) * 0.08,
          z: cz + (hash2(i, p + 3.3) - 0.5) * 0.08,
          s: 0.11 + hash2(i * 3 + p, 4.4) * 0.14,
          pebble: true,
        });
        pebbles++;
      }
    }

    const bouldersMesh = new THREE.InstancedMesh(
      boulderGeo,
      boulderMat,
      rockSpots.length,
    );
    const rockTint = new THREE.Color();
    rockSpots.forEach((r, i) => {
      const sy = (r.pebble ? 0.55 : 0.5) + hash2(i, 2) * 0.35;
      const sink = r.pebble ? 0.35 : 0.25;
      dummy.position.set(r.x, sampleGrid(r.x, r.z) + 0.07 * sy * r.s * sink, r.z);
      dummy.rotation.set(hash2(i, 5) * 3, hash2(i, 6) * 6.3, hash2(i, 7) * 3);
      dummy.scale.set(
        (0.75 + hash2(i, 1) * 0.6) * r.s,
        sy * r.s,
        (0.75 + hash2(i, 3) * 0.6) * r.s,
      );
      dummy.updateMatrix();
      bouldersMesh.setMatrixAt(i, dummy.matrix);
      if (r.pebble) {
        rockTint.setHSL(0.1 + hash2(i, 8) * 0.03, 0.12, 0.3 + hash2(i, 4) * 0.12);
      } else {
        rockTint.setHSL(0.1 + hash2(i, 8) * 0.03, 0.09, 0.3 + hash2(i, 4) * 0.09);
      }
      bouldersMesh.setColorAt(i, rockTint);
    });
    bouldersMesh.castShadow = true;
    bouldersMesh.receiveShadow = true;
    bouldersMesh.computeBoundingSphere();
    watershedGroup.add(bouldersMesh);

    watershedGroup.traverse((obj) => {
      const mat = (obj as THREE.Mesh).material as THREE.MeshStandardMaterial;
      if (mat && mat.isMeshStandardMaterial) mat.envMap = envTex;
    });

    const modelBounds = getDioramaBounds(watershedGroup, shadowPlane);
    const boundsCorners = getBoxCorners(modelBounds);
    const sceneConstructionMs = performance.now() - sceneBuildStartMs;

    let defaultDistance = computeDefaultDistance(modelBounds, DEFAULT_VIEW_DIR, camera);

    const syncViewportAndDefaultDistance = (resetCameraPosition: boolean) => {
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);

      defaultDistance = computeDefaultDistance(modelBounds, DEFAULT_VIEW_DIR, camera);
      controls.minDistance = Math.max(2.3, defaultDistance * 0.58);
      controls.maxDistance = Math.max(MAX_SAFE_DISTANCE, defaultDistance * 1.85);

      if (resetCameraPosition) {
        controls.target.copy(DEFAULT_TARGET);
        camera.position
          .copy(DEFAULT_TARGET)
          .addScaledVector(DEFAULT_VIEW_DIR, defaultDistance);
      }
      controls.update();
    };

    // Only eases outward when a projected corner nears the edge during user
    // rotation/zoom or resize, without shrinking the normal default view.
    const preventEdgeClipping = (maxSteps = 6) => {
      for (let step = 0; step < maxSteps; step++) {
        const extent = getMaxProjectedExtent(boundsCorners, camera);
        if (extent <= EDGE_NDC_LIMIT) break;
        const offset = camera.position.clone().sub(controls.target);
        const dist = offset.length();
        if (dist <= 1e-4 || dist >= controls.maxDistance) break;
        const scale = Math.min(extent / EDGE_NDC_LIMIT, 1.12);
        const nextDist = Math.min(dist * scale, controls.maxDistance);
        offset.normalize().multiplyScalar(nextDist);
        camera.position.copy(controls.target).add(offset);
        controls.update();
      }
    };

    syncViewportAndDefaultDistance(true);

    // Shader compilation time (measured separately from procedural scene build)
    const shaderCompileStartMs = performance.now();
    renderer.compile(scene, camera);
    const shaderCompilationMs = performance.now() - shaderCompileStartMs;

    // Reset View smooth damping state
    let isResetting = false;
    const resetTargetPos = new THREE.Vector3();
    resetFnRef.current = () => {
      resetTargetPos
        .copy(DEFAULT_TARGET)
        .addScaledVector(DEFAULT_VIEW_DIR, defaultDistance);
      isResetting = true;
    };

    const onControlsStart = () => {
      isResetting = false;
      renderer.domElement.style.cursor = 'grabbing';
    };
    const onControlsEnd = () => {
      renderer.domElement.style.cursor = 'grab';
    };
    controls.addEventListener('start', onControlsStart);
    controls.addEventListener('end', onControlsEnd);

    let contextLost = false;
    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
    };
    const onContextRestored = () => {
      contextLost = false;
      renderer.shadowMap.needsUpdate = true;
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener(
      'webglcontextrestored',
      onContextRestored,
    );

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      if (entry.contentRect.width <= 0 || entry.contentRect.height <= 0) return;
      syncViewportAndDefaultDistance(false);
      preventEdgeClipping();
    });
    resizeObserver.observe(container);

    // Dev-only render & sampling-window timing state
    let firstFrameLogged = false;
    let sampleWindowStartMs = 0;
    let sampleFrameCount = 0;
    let sampleLogged = false;

    let lastTime = performance.now();
    let elapsed = 0;
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) return;
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    }

    function tick() {
      if (disposed) return;
      const now = performance.now();
      const delta = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      if (!waterPausedRef.current) elapsed += delta;

      waterUniforms.uTime.value = elapsed;

      if (isResetting) {
        resetTargetPos
          .copy(DEFAULT_TARGET)
          .addScaledVector(DEFAULT_VIEW_DIR, defaultDistance);
        camera.position.x = THREE.MathUtils.damp(
          camera.position.x,
          resetTargetPos.x,
          6,
          delta,
        );
        camera.position.y = THREE.MathUtils.damp(
          camera.position.y,
          resetTargetPos.y,
          6,
          delta,
        );
        camera.position.z = THREE.MathUtils.damp(
          camera.position.z,
          resetTargetPos.z,
          6,
          delta,
        );
        controls.target.x = THREE.MathUtils.damp(
          controls.target.x,
          DEFAULT_TARGET.x,
          6,
          delta,
        );
        controls.target.y = THREE.MathUtils.damp(
          controls.target.y,
          DEFAULT_TARGET.y,
          6,
          delta,
        );
        controls.target.z = THREE.MathUtils.damp(
          controls.target.z,
          DEFAULT_TARGET.z,
          6,
          delta,
        );
        if (camera.position.distanceTo(resetTargetPos) < 0.02) {
          camera.position.copy(resetTargetPos);
          controls.target.copy(DEFAULT_TARGET);
          isResetting = false;
        }
      }

      controls.update();
      if (!isResetting) {
        preventEdgeClipping();
      }

      if (!contextLost) {
        renderer.render(scene, camera);

        if (IS_DEV) {
          if (!firstFrameLogged) {
            firstFrameLogged = true;
            sampleWindowStartMs = now;
            sampleFrameCount = 1;
            console.info('[Watershed3D:dev] Procedural render metrics', {
              sceneConstructionMs: Number(sceneConstructionMs.toFixed(1)),
              shaderCompilationMs: Number(shaderCompilationMs.toFixed(1)),
              timeToFirstFrameMs: Number((now - mountStartMs).toFixed(1)),
            });
          } else if (!sampleLogged) {
            sampleFrameCount += 1;
            const windowElapsedMs = now - sampleWindowStartMs;
            if (windowElapsedMs >= FPS_SAMPLE_WINDOW_MS) {
              sampleLogged = true;
              const avgFrameMs = windowElapsedMs / sampleFrameCount;
              const avgFps = (sampleFrameCount * 1000) / windowElapsedMs;
              console.info('[Watershed3D:dev] Sampling window metrics', {
                windowMs: Number(windowElapsedMs.toFixed(0)),
                frames: sampleFrameCount,
                avgFrameTimeMs: Number(avgFrameMs.toFixed(2)),
                avgFps: Number(avgFps.toFixed(1)),
              });
            }
          }
        }
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', onControlsStart);
      controls.removeEventListener('end', onControlsEnd);
      controls.dispose();
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener(
        'webglcontextrestored',
        onContextRestored,
      );

      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh || (obj as THREE.Points).isPoints) {
          const mesh = obj as THREE.Mesh;
          mesh.geometry?.dispose();
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((m) => m.dispose());
          } else {
            mesh.material?.dispose();
          }
        }
      });

      envTex.dispose();
      shadowTex.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [showFallback]);

  return (
    <div
      className="relative w-full h-[360px] sm:h-[420px] lg:h-[460px] select-none"
      role="region"
      aria-label={ariaLabel}
    >
      {showFallback ? (
        <StaticWatershedFallback caption={fallbackCaption} />
      ) : (
        <>
          <div
            ref={mountRef}
            className="w-full h-full rounded-2xl overflow-hidden"
            aria-label={ariaLabel}
          />
          <div
            className={`pointer-events-none absolute bottom-3 inset-x-3 flex items-center justify-between gap-2 ${
              isRtl ? 'flex-row-reverse' : ''
            }`}
          >
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/90 border border-[#DBE8E2] text-xs font-medium text-[#435768] shadow-xs">
              <Move3d className="w-3.5 h-3.5 text-[#0095D9]" aria-hidden="true" />
              <span className="whitespace-nowrap">{hintText}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleWaterMotion}
                aria-label={waterPaused ? 'Play water animation' : 'Pause water animation'}
                className="pointer-events-auto inline-flex items-center rounded-lg bg-white/95 hover:bg-white border border-[#DBE8E2] p-2 text-[#56B317] shadow-xs transition-colors focus-ring cursor-pointer"
              >
                {waterPaused ? <Play className="w-3.5 h-3.5" aria-hidden="true" /> :
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />}
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/95 hover:bg-white border border-[#DBE8E2] text-xs font-medium text-[#0C2340] shadow-xs transition-colors focus-ring cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#56B317]" aria-hidden="true" />
                <span className="whitespace-nowrap">{resetText}</span>
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}