import { useReducedMotion } from './useReducedMotion';
import { useCallback, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Play, Pause, RotateCcw } from 'lucide-react';
import {
  AFGHANISTAN_BOUNDS,
  AFGHANISTAN_OUTLINE,
  AFGHANISTAN_RIVERS,
  afghanistanElevation,
  afghanistanElevationMeters,
  buildAfghanistanMeshData,
  distanceToAfghanistanBorder,
  distanceToRivers,
  elevationMetersToY,
  isInsideAfghanistan,
  type Point2D,
} from '../data/afghanistanGeo.ts';

interface AfghanistanSatellite3DProps {
  className?: string;
}

const BASE_CAM_OFFSET = new THREE.Vector3(0.6, 5.25, 7.65);
const BASE_CAM_DIST = BASE_CAM_OFFSET.length();
const DEFAULT_TARGET = new THREE.Vector3(0.0, 0.56, -0.04);
const BASE_Y = -0.3;
const PLINTH_H = 0.05;
const LIP_H = 0.012;

// ---------------------------------------------------------------------------
// Geometry & Texture Helpers
// ---------------------------------------------------------------------------
function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

// Restrained hypsometric tints (metres above sea level -> colour)
const HYPSO_STOPS: readonly (readonly [number, number])[] = [
  [0, 0xe4d7b8],
  [800, 0xd9cca5],
  [1400, 0xc3c18f],
  [2100, 0x9fae77],
  [2900, 0x84976a],
  [3700, 0x7a8673],
  [4400, 0x8b918f],
  [5200, 0xc3c7c9],
];
const HYPSO_COLORS = HYPSO_STOPS.map(([, hex]) => new THREE.Color(hex));

function hypsometricColor(metres: number, out: THREE.Color): THREE.Color {
  const last = HYPSO_STOPS.length - 1;
  if (metres <= HYPSO_STOPS[0][0]) return out.copy(HYPSO_COLORS[0]);
  if (metres >= HYPSO_STOPS[last][0]) return out.copy(HYPSO_COLORS[last]);
  let i = 0;
  while (metres > HYPSO_STOPS[i + 1][0]) i++;
  const t = (metres - HYPSO_STOPS[i][0]) / (HYPSO_STOPS[i + 1][0] - HYPSO_STOPS[i][0]);
  return out.copy(HYPSO_COLORS[i]).lerp(HYPSO_COLORS[i + 1], t);
}

/** Exact height of the rendered terrain surface (barycentric lookup on the top mesh). */
function createTopSurfaceSampler(
  points: readonly [number, number][],
  heights: readonly number[],
  triangles: readonly [number, number, number][],
): (x: number, z: number) => number | null {
  const cell = 0.08;
  const x0 = AFGHANISTAN_BOUNDS.minX;
  const z0 = AFGHANISTAN_BOUNDS.minZ;
  const nx = Math.ceil((AFGHANISTAN_BOUNDS.maxX - x0) / cell) + 1;
  const nz = Math.ceil((AFGHANISTAN_BOUNDS.maxZ - z0) / cell) + 1;
  const buckets: number[][] = Array.from({ length: nx * nz }, () => []);
  triangles.forEach(([a, b, c], t) => {
    const xs = [points[a][0], points[b][0], points[c][0]];
    const zs = [points[a][1], points[b][1], points[c][1]];
    const i0 = Math.floor((Math.min(...xs) - x0) / cell);
    const i1 = Math.floor((Math.max(...xs) - x0) / cell);
    const j0 = Math.floor((Math.min(...zs) - z0) / cell);
    const j1 = Math.floor((Math.max(...zs) - z0) / cell);
    for (let j = Math.max(0, j0); j <= Math.min(nz - 1, j1); j++) {
      for (let i = Math.max(0, i0); i <= Math.min(nx - 1, i1); i++) buckets[j * nx + i].push(t);
    }
  });
  return (x, z) => {
    const i = Math.floor((x - x0) / cell);
    const j = Math.floor((z - z0) / cell);
    if (i < 0 || j < 0 || i >= nx || j >= nz) return null;
    for (const t of buckets[j * nx + i]) {
      const [a, b, c] = triangles[t];
      const [ax, az] = points[a];
      const [bx, bz] = points[b];
      const [cx, cz] = points[c];
      const det = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz);
      const w1 = ((bz - cz) * (x - cx) + (cx - bx) * (z - cz)) / det;
      const w2 = ((cz - az) * (x - cx) + (ax - cx) * (z - cz)) / det;
      const w3 = 1 - w1 - w2;
      if (w1 >= -1e-9 && w2 >= -1e-9 && w3 >= -1e-9) {
        return w1 * heights[a] + w2 * heights[b] + w3 * heights[c];
      }
    }
    return null;
  };
}

/** Flat river ribbon draped exactly on the terrain surface, widening downstream. */
function buildRiverRibbon(
  line: readonly Point2D[],
  surfaceAt: (x: number, z: number) => number,
): THREE.BufferGeometry {
  const pts = line.map(([x, z]) => new THREE.Vector3(x, 0, z));
  // Orient source -> mouth so the ribbon widens with flow
  const first = afghanistanElevationMeters(line[0][0], line[0][1]);
  const last = afghanistanElevationMeters(line[line.length - 1][0], line[line.length - 1][1]);
  if (first < last) pts.reverse();

  const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
  const segments = Math.max(16, Math.ceil(curve.getLength() / 0.012));
  const samples = curve.getSpacedPoints(segments);

  const pos: number[] = [];
  const idx: number[] = [];
  for (let k = 0; k <= segments; k++) {
    const p = samples[k];
    const prev = samples[Math.max(0, k - 1)];
    const next = samples[Math.min(segments, k + 1)];
    let tx = next.x - prev.x;
    let tz = next.z - prev.z;
    const tl = Math.hypot(tx, tz) || 1;
    tx /= tl;
    tz /= tl;
    const u = k / segments;
    const half = 0.0068 + 0.0078 * u;
    const lx = p.x - tz * half;
    const lz = p.z + tx * half;
    const rx = p.x + tz * half;
    const rz = p.z - tx * half;
    pos.push(lx, surfaceAt(lx, lz) + 0.007, lz, rx, surfaceAt(rx, rz) + 0.007, rz);
  }
  for (let k = 0; k < segments; k++) {
    const a = 2 * k;
    for (const [i0, i1, i2] of [
      [a, a + 1, a + 2],
      [a + 1, a + 3, a + 2],
    ]) {
      // Wind every triangle so its normal faces up
      const e1x = pos[i1 * 3] - pos[i0 * 3];
      const e1z = pos[i1 * 3 + 2] - pos[i0 * 3 + 2];
      const e2x = pos[i2 * 3] - pos[i0 * 3];
      const e2z = pos[i2 * 3 + 2] - pos[i0 * 3 + 2];
      if (e1z * e2x - e1x * e2z >= 0) idx.push(i0, i1, i2);
      else idx.push(i0, i2, i1);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

function createSolarWingTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 256, 128);
    grad.addColorStop(0, '#093458');
    grad.addColorStop(0.5, '#0D4B7A');
    grad.addColorStop(1, '#083254');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 128);

    ctx.strokeStyle = 'rgba(130, 206, 244, 0.36)';
    ctx.lineWidth = 2;
    for (let x = 16; x < 256; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 6);
      ctx.lineTo(x, 122);
      ctx.stroke();
    }
    for (let y = 16; y < 128; y += 32) {
      ctx.beginPath();
      ctx.moveTo(6, y);
      ctx.lineTo(250, y);
      ctx.stroke();
    }

    ctx.strokeStyle = 'rgba(218, 236, 248, 0.22)';
    ctx.lineWidth = 1;
    for (let y = 8; y < 128; y += 16) {
      ctx.beginPath();
      ctx.moveTo(6, y);
      ctx.lineTo(250, y);
      ctx.stroke();
    }

    ctx.strokeStyle = '#CEDAE3';
    ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, 250, 122);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

const SHADOW_MARGIN = 0.7;

/** Soft contact shadow that follows the real national silhouette. */
function createContactShadowTexture(): THREE.CanvasTexture {
  const b = AFGHANISTAN_BOUNDS;
  const worldW = b.maxX - b.minX + SHADOW_MARGIN * 2;
  const worldD = b.maxZ - b.minZ + SHADOW_MARGIN * 2;
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = Math.round((1024 * worldD) / worldW);
  const ppu = canvas.width / worldW;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const off = canvas.width * 2;
    const tracePath = (shiftX: number, shiftZ: number) => {
      ctx.beginPath();
      AFGHANISTAN_OUTLINE.forEach(([x, z], i) => {
        const px = (x + shiftX - b.minX + SHADOW_MARGIN) * ppu - off;
        const pz = (z + shiftZ - b.minZ + SHADOW_MARGIN) * ppu;
        if (i === 0) ctx.moveTo(px, pz);
        else ctx.lineTo(px, pz);
      });
      ctx.closePath();
    };
    // Draw the silhouette off-canvas and keep only its blurred shadow
    ctx.shadowOffsetX = off;
    ctx.fillStyle = '#000';
    // Wide, soft falloff nudged away from the key light, then a tight occlusion core
    ctx.shadowColor = 'rgba(12, 35, 64, 0.42)';
    ctx.shadowBlur = 80;
    tracePath(-0.12, -0.08);
    ctx.fill();
    ctx.shadowColor = 'rgba(12, 35, 64, 0.5)';
    ctx.shadowBlur = 18;
    tracePath(-0.02, -0.01);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ---------------------------------------------------------------------------
// Static Reduced-Motion / Fallback SVG
// ---------------------------------------------------------------------------
const FALLBACK_SCALE = Math.min(
  680 / (AFGHANISTAN_BOUNDS.maxX - AFGHANISTAN_BOUNDS.minX),
  392 / (AFGHANISTAN_BOUNDS.maxZ - AFGHANISTAN_BOUNDS.minZ),
);

function toFallbackSvg([x, z]: Point2D): [number, number] {
  return [370 + x * FALLBACK_SCALE, 232 + z * FALLBACK_SCALE];
}

function StaticAfghanistanFallback() {
  const outlinePoints = AFGHANISTAN_OUTLINE.map((p) => {
    const [sx, sy] = toFallbackSvg(p);
    return `${sx.toFixed(1)},${sy.toFixed(1)}`;
  }).join(' ');

  const riverPaths = AFGHANISTAN_RIVERS.map((pts) =>
    pts
      .map((p, idx) => {
        const [sx, sy] = toFallbackSvg(p);
        return `${idx === 0 ? 'M' : 'L'}${sx.toFixed(1)} ${sy.toFixed(1)}`;
      })
      .join(' '),
  );

  return (
    <div className="w-full h-full flex items-center justify-center p-3">
      <svg
        viewBox="0 0 740 460"
        className="w-full h-full"
        role="img"
        aria-label="Relief map of Afghanistan with an earth-observation satellite overhead"
      >
        <defs>
          <linearGradient id="afgLandGrad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E4D7B8" />
            <stop offset="45%" stopColor="#C3C18F" />
            <stop offset="78%" stopColor="#84976A" />
            <stop offset="100%" stopColor="#C3C7C9" />
          </linearGradient>
          <linearGradient id="afgBeamGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0095D9" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#0095D9" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        <polygon
          points={outlinePoints}
          transform="translate(0, 14)"
          fill="#0C2340"
          opacity="0.16"
        />
        <polygon
          points={outlinePoints}
          transform="translate(0, 7)"
          fill="#9A8668"
          stroke="#6F604C"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <polygon
          points={outlinePoints}
          fill="url(#afgLandGrad)"
          stroke="#0C2340"
          strokeOpacity="0.35"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />

        {riverPaths.map((d, i) => (
          <path
            key={i}
            d={d}
            fill="none"
            stroke="#0095D9"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.85"
          />
        ))}

        <path
          d="M 135 280 Q 370 115 605 140"
          fill="none"
          stroke="#0095D9"
          strokeWidth="1.8"
          strokeDasharray="6 6"
          opacity="0.55"
        />

        <polygon points="365,98 332,216 398,216" fill="url(#afgBeamGrad)" />
        <ellipse
          cx="365"
          cy="216"
          rx="34"
          ry="13"
          fill="none"
          stroke="#0095D9"
          strokeWidth="1.6"
          strokeOpacity="0.55"
        />

        <g transform="translate(365, 84) rotate(-8)">
          <rect
            x="-48"
            y="-8"
            width="30"
            height="16"
            rx="2"
            fill="#0B4673"
            stroke="#CBD8E2"
            strokeWidth="1.5"
          />
          <rect
            x="18"
            y="-8"
            width="30"
            height="16"
            rx="2"
            fill="#0B4673"
            stroke="#CBD8E2"
            strokeWidth="1.5"
          />
          <line x1="-18" y1="0" x2="18" y2="0" stroke="#9AAAB6" strokeWidth="2.5" />
          <rect
            x="-12"
            y="-10"
            width="24"
            height="20"
            rx="3"
            fill="#D49B2A"
            stroke="#0C2340"
            strokeWidth="1.5"
          />
          <rect x="-5" y="10" width="10" height="7" rx="1.5" fill="#172A3E" />
          <circle cx="0" cy="17" r="2.6" fill="#0095D9" />
        </g>
      </svg>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main Interactive 3D Component (fitted cleanly for the Hero visual card)
// ---------------------------------------------------------------------------
export default function AfghanistanSatellite3D({
  className = '',
}: AfghanistanSatellite3DProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);

  const [fallbackActive, setFallbackActive] = useState(false);
  const reducedMotion = useReducedMotion();
  const showFallback = fallbackActive || reducedMotion;
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFinePointer, setIsFinePointer] = useState(true);

  const isHoveringRef = useRef(false);
  const isFocusedRef = useRef(false);
  const playbackRef = useRef<'auto' | 'playing' | 'paused'>('auto');
  const targetScrollRef = useRef(0);
  const resetViewRef = useRef<(() => void) | null>(null);

  const handleTogglePlay = useCallback(() => {
    setIsPlaying((prev) => {
      const next = !prev;
      playbackRef.current = next ? 'playing' : 'paused';
      return next;
    });
  }, []);

  const handleResetView = useCallback(() => {
    resetViewRef.current?.();
  }, []);

  useEffect(() => {
    const container = mountRef.current;
    const section = sectionRef.current;
    if (showFallback || !container || !section) return;

    const finePointer = window.matchMedia('(pointer: fine)').matches;
    setIsFinePointer(finePointer);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallbackActive(true);
      return;
    }

    const glCtx = renderer.getContext();
    const dbg = glCtx.getExtension('WEBGL_debug_renderer_info');
    const glName = dbg
      ? String(glCtx.getParameter(dbg.UNMASKED_RENDERER_WEBGL))
      : '';
    const isSoftwareGl = /SwiftShader|llvmpipe|Software Rasterizer/i.test(glName);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isSoftwareGl ? 1.5 : 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = true;
    // PCF + radius gives soft, adjustable penumbrae (PCFSoftShadowMap ignores radius)
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = finePointer ? 'none' : 'pan-y';
    renderer.domElement.style.cursor = finePointer ? 'grab' : 'default';

    container.replaceChildren(renderer.domElement);

    // Scene, Camera & Responsive Aspect Framing inside Hero Card
    const scene = new THREE.Scene();

    const width = Math.max(container.clientWidth, 260);
    const height = Math.max(container.clientHeight, 240);
    const initialAspect = width / height;
    const camera = new THREE.PerspectiveCamera(34, initialAspect, 0.1, 80);

    // Compute camera distance so entire Afghanistan outline + elevated satellite fit inside narrow hero card & mobile
    const computeCamPos = (aspect: number, out: THREE.Vector3) => {
      const targetDist = Math.max(9.8, 14.9 / Math.max(aspect, 0.72));
      const scale = targetDist / BASE_CAM_DIST;
      out.copy(BASE_CAM_OFFSET).multiplyScalar(scale).add(DEFAULT_TARGET);
    };
    const defaultCamPos = new THREE.Vector3();
    computeCamPos(initialAspect, defaultCamPos);
    camera.position.copy(defaultCamPos);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new RoomEnvironment();
    const envTex = pmrem.fromScene(envScene, 0.04).texture;
    envScene.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const m = obj as THREE.Mesh;
        m.geometry?.dispose();
        const mat = m.material;
        if (Array.isArray(mat)) mat.forEach((item) => item.dispose());
        else mat?.dispose();
      }
    });
    pmrem.dispose();

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(DEFAULT_TARGET);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enableZoom = false; // Never hijack page scroll
    controls.enablePan = false;
    controls.minPolarAngle = 0.48;
    controls.maxPolarAngle = 1.18;
    controls.enabled = finePointer;
    controls.update();

    // Lighting
    const hemiLight = new THREE.HemisphereLight(0xeef7fc, 0x7b856b, 0.8);
    scene.add(hemiLight);

    // Raking key light (~38° elevation) reveals ridges and valleys without crushing shadows
    const keyLight = new THREE.DirectionalLight(0xfff7ea, 2.3);
    keyLight.position.set(6.3, 6.4, 3.9);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(isSoftwareGl ? 1024 : 2048, isSoftwareGl ? 1024 : 2048);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 24;
    keyLight.shadow.camera.left = -5;
    keyLight.shadow.camera.right = 5;
    keyLight.shadow.camera.top = 4.6;
    keyLight.shadow.camera.bottom = -4.6;
    keyLight.shadow.bias = -0.0004;
    keyLight.shadow.normalBias = 0.018;
    keyLight.shadow.radius = 3.2;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xbbe0f7, 0.65);
    rimLight.position.set(-5.2, 3.8, -4.6);
    scene.add(rimLight);

    // Grounding: soft contact shadow shaped like the real national silhouette
    const shadowTex = createContactShadowTexture();
    const shadowPlaneGeo = new THREE.PlaneGeometry(
      AFGHANISTAN_BOUNDS.maxX - AFGHANISTAN_BOUNDS.minX + SHADOW_MARGIN * 2,
      AFGHANISTAN_BOUNDS.maxZ - AFGHANISTAN_BOUNDS.minZ + SHADOW_MARGIN * 2,
    );
    shadowPlaneGeo.rotateX(-Math.PI / 2);
    const shadowPlaneMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
    });
    const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
    shadowPlane.position.set(
      (AFGHANISTAN_BOUNDS.minX + AFGHANISTAN_BOUNDS.maxX) / 2,
      BASE_Y - 0.004,
      (AFGHANISTAN_BOUNDS.minZ + AFGHANISTAN_BOUNDS.maxZ) / 2,
    );
    scene.add(shadowPlane);


    // Afghanistan 3D Landform Group
    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    const { borderCount, points, triangles } = buildAfghanistanMeshData();
    const metres = points.map(([x, z]) => afghanistanElevationMeters(x, z));
    const elevations = metres.map(elevationMetersToY);
    const surfaceAt = createTopSurfaceSampler(points, elevations, triangles);
    const surfaceHeight = (x: number, z: number) =>
      surfaceAt(x, z) ?? afghanistanElevation(x, z);

    const topPos = new Float32Array(points.length * 3);
    const topCol = new Float32Array(points.length * 3);
    const colorScratch = new THREE.Color();

    const cRiparian = new THREE.Color(0x7aa951);
    const cSnowCap = new THREE.Color(0xf4f7fa);
    const cRidgeLight = new THREE.Color(0xfbf8f0);

    for (let i = 0; i < points.length; i++) {
      const [x, z] = points[i];
      const m = metres[i];
      topPos[i * 3] = x;
      topPos[i * 3 + 1] = elevations[i];
      topPos[i * 3 + 2] = z;

      const e = 0.03;
      const dx = afghanistanElevation(x + e, z) - afghanistanElevation(x - e, z);
      const dz = afghanistanElevation(x, z + e) - afghanistanElevation(x, z - e);
      const slope = Math.hypot(dx, dz) / (2 * e);

      hypsometricColor(m, colorScratch);

      // Irrigated green corridors along the mapped rivers
      const rDist = distanceToRivers(x, z);
      const riparian = (1 - smoothstep(0.025, 0.13, rDist)) * (1 - smoothstep(1800, 2800, m));
      colorScratch.lerp(cRiparian, riparian * 0.55);

      // Snow on the highest, gentler ground of the Hindu Kush and Pamirs
      const snow = smoothstep(4250, 4850, m) * (1 - smoothstep(2.2, 3.8, slope));
      colorScratch.lerp(cSnowCap, snow * 0.9);

      // Ridge / valley emphasis from the elevation grid's curvature (Laplacian, metres):
      // valley floors and gorges darken slightly, crests catch a little more light
      const cd = 0.045;
      const lap =
        afghanistanElevationMeters(x + cd, z) +
        afghanistanElevationMeters(x - cd, z) +
        afghanistanElevationMeters(x, z + cd) +
        afghanistanElevationMeters(x, z - cd) -
        4 * m;
      const curv = Math.tanh(lap / 700);
      if (curv > 0) colorScratch.multiplyScalar(1 - 0.17 * curv);
      else colorScratch.lerp(cRidgeLight, -0.12 * curv);

      // Gentle slope occlusion
      colorScratch.multiplyScalar(1 - 0.08 * smoothstep(0.6, 3.2, slope));

      topCol[i * 3] = colorScratch.r;
      topCol[i * 3 + 1] = colorScratch.g;
      topCol[i * 3 + 2] = colorScratch.b;
    }

    const topGeo = new THREE.BufferGeometry();
    topGeo.setAttribute('position', new THREE.BufferAttribute(topPos, 3));
    topGeo.setAttribute('color', new THREE.BufferAttribute(topCol, 3));
    const flatIndices: number[] = [];
    for (const [a, b, c] of triangles) {
      flatIndices.push(a, b, c);
    }
    topGeo.setIndex(flatIndices);
    topGeo.computeVertexNormals();

    const terrainMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.9,
      metalness: 0,
      envMap: envTex,
      envMapIntensity: 0.2,
    });
    const topMesh = new THREE.Mesh(topGeo, terrainMat);
    topMesh.castShadow = true;
    topMesh.receiveShadow = true;
    worldGroup.add(topMesh);

    // Major rivers (Helmand, Hari Rud) draped on the terrain
    const riverGroup = new THREE.Group();
    const riverMat = new THREE.MeshStandardMaterial({
      color: 0x0a86c8,
      roughness: 0.5,
      metalness: 0,
      envMap: envTex,
      envMapIntensity: 0.35,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    });
    for (const polyline of AFGHANISTAN_RIVERS) {
      // Rivers stay crisp blue even where mountain shadows fall across their valleys
      const ribbon = new THREE.Mesh(buildRiverRibbon(polyline, surfaceHeight), riverMat);
      riverGroup.add(ribbon);
    }
    worldGroup.add(riverGroup);

    // Side walls: smooth-shaded, with a light top lip and a dark plinth
    const nb = borderCount;
    let ringArea = 0;
    for (let i = 0; i < nb; i++) {
      const [x1, z1] = points[i];
      const [x2, z2] = points[(i + 1) % nb];
      ringArea += x1 * z2 - x2 * z1;
    }
    const orient = ringArea > 0 ? 1 : -1;
    const segNormals: [number, number][] = [];
    for (let i = 0; i < nb; i++) {
      const [ax, az] = points[i];
      const [bx, bz] = points[(i + 1) % nb];
      const len = Math.hypot(bx - ax, bz - az) || 1;
      segNormals.push([(orient * (bz - az)) / len, (-orient * (bx - ax)) / len]);
    }
    // Vertex normals averaged along ~9 km of boundary so walls shade as one clean surface
    const segLen: number[] = [];
    for (let i = 0; i < nb; i++) {
      const [ax, az] = points[i];
      const [bx, bz] = points[(i + 1) % nb];
      segLen.push(Math.hypot(bx - ax, bz - az));
    }
    const SMOOTH_SIGMA = 0.045;
    const wallNormals: [number, number][] = new Array(nb);
    for (let i = 0; i < nb; i++) {
      let sx = 0;
      let sz = 0;
      for (const dir of [1, -1]) {
        let dist = 0;
        for (let k = 0; k < nb && dist < SMOOTH_SIGMA * 3; k++) {
          const seg = dir > 0 ? (i + k) % nb : (i - 1 - k + nb) % nb;
          const mid = dist + segLen[seg] / 2;
          const w = segLen[seg] * Math.exp(-(mid * mid) / (2 * SMOOTH_SIGMA * SMOOTH_SIGMA));
          sx += segNormals[seg][0] * w;
          sz += segNormals[seg][1] * w;
          dist += segLen[seg];
        }
      }
      const l = Math.hypot(sx, sz) || 1;
      wallNormals[i] = [sx / l, sz / l];
    }

    const sidePos: number[] = [];
    const sideNrm: number[] = [];
    const sideCol: number[] = [];
    // Layers at fixed heights so they run level and continuous around the whole model
    const cLip = new THREE.Color(0xf3ecde);
    const cUpperHigh = new THREE.Color(0xd2c3a5);
    const cUpperLow = new THREE.Color(0xb4a083);
    const cSeam = new THREE.Color(0x8a7558);
    const cLowerHigh = new THREE.Color(0xa38d70);
    const cLowerLow = new THREE.Color(0x87735a);
    const cPlinth = new THREE.Color(0x243a4f);
    const plinthTop = BASE_Y + PLINTH_H;
    const SEAM_TOP = 0.03;
    const SEAM_BOTTOM = 0.022;
    const upperColorAt = (y: number, out: THREE.Color) =>
      out.copy(cUpperLow).lerp(cUpperHigh, clamp01((y - SEAM_TOP) / (0.85 - SEAM_TOP)));
    const lowerColorAt = (y: number, out: THREE.Color) =>
      out.copy(cLowerLow).lerp(cLowerHigh, clamp01((y - plinthTop) / (SEAM_BOTTOM - plinthTop)));
    const cA = new THREE.Color();
    const cB = new THREE.Color();
    const cC = new THREE.Color();
    const cD = new THREE.Color();
    const cE = new THREE.Color();
    const cF = new THREE.Color();

    const pushVertex = (x: number, y: number, z: number, n: [number, number], c: THREE.Color) => {
      sidePos.push(x, y, z);
      sideNrm.push(n[0], 0, n[1]);
      sideCol.push(c.r, c.g, c.b);
    };

    for (let i = 0; i < nb; i++) {
      const j = (i + 1) % nb;
      const [ax, az] = points[i];
      const [bx, bz] = points[j];
      const na = wallNormals[i];
      const nbN = wallNormals[j];
      const bands: [number, number, number, number, THREE.Color, THREE.Color, THREE.Color, THREE.Color][] = [];
      const ya = elevations[i];
      const yb = elevations[j];
      // Lowest border terrain sits well above the seam, so every layer has positive height
      bands.push([ya, yb, ya - LIP_H, yb - LIP_H, cLip, cLip, cLip, cLip]);
      bands.push([
        ya - LIP_H,
        yb - LIP_H,
        SEAM_TOP,
        SEAM_TOP,
        upperColorAt(ya - LIP_H, cA),
        upperColorAt(yb - LIP_H, cB),
        upperColorAt(SEAM_TOP, cC),
        cC,
      ]);
      bands.push([SEAM_TOP, SEAM_TOP, SEAM_BOTTOM, SEAM_BOTTOM, cSeam, cSeam, cSeam, cSeam]);
      bands.push([
        SEAM_BOTTOM,
        SEAM_BOTTOM,
        plinthTop,
        plinthTop,
        lowerColorAt(SEAM_BOTTOM, cD),
        cD,
        lowerColorAt(plinthTop, cE),
        cF.copy(cE),
      ]);
      bands.push([plinthTop, plinthTop, BASE_Y, BASE_Y, cPlinth, cPlinth, cPlinth, cPlinth]);

      for (const [yau, ybu, yal, ybl, cau, cbu, cal, cbl] of bands) {
        // Triangles (Au, Al, Bl) and (Au, Bl, Bu) face outward when the ring is clockwise
        if (orient < 0) {
          pushVertex(ax, yau, az, na, cau);
          pushVertex(ax, yal, az, na, cal);
          pushVertex(bx, ybl, bz, nbN, cbl);
          pushVertex(ax, yau, az, na, cau);
          pushVertex(bx, ybl, bz, nbN, cbl);
          pushVertex(bx, ybu, bz, nbN, cbu);
        } else {
          pushVertex(ax, yau, az, na, cau);
          pushVertex(bx, ybl, bz, nbN, cbl);
          pushVertex(ax, yal, az, na, cal);
          pushVertex(ax, yau, az, na, cau);
          pushVertex(bx, ybu, bz, nbN, cbu);
          pushVertex(bx, ybl, bz, nbN, cbl);
        }
      }
    }

    const sideGeo = new THREE.BufferGeometry();
    sideGeo.setAttribute('position', new THREE.Float32BufferAttribute(sidePos, 3));
    sideGeo.setAttribute('normal', new THREE.Float32BufferAttribute(sideNrm, 3));
    sideGeo.setAttribute('color', new THREE.Float32BufferAttribute(sideCol, 3));

    const sideMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.86,
      metalness: 0,
      envMap: envTex,
      envMapIntensity: 0.16,
    });
    const sideMesh = new THREE.Mesh(sideGeo, sideMat);
    sideMesh.castShadow = true;
    // Walls take direct lighting only: self-shadowing of the zig-zag border reads as streaks
    sideMesh.receiveShadow = false;
    worldGroup.add(sideMesh);

    const capShape = new THREE.Shape();
    points.slice(0, borderCount).forEach(([bx, bz], idx) => {
      if (idx === 0) capShape.moveTo(bx, -bz);
      else capShape.lineTo(bx, -bz);
    });
    capShape.closePath();
    const capGeo = new THREE.ShapeGeometry(capShape);
    capGeo.rotateX(-Math.PI / 2);
    capGeo.translate(0, BASE_Y, 0);
    const capMat = new THREE.MeshStandardMaterial({
      color: 0x1c2f42,
      roughness: 0.94,
      side: THREE.DoubleSide,
      envMap: envTex,
      envMapIntensity: 0.1,
    });
    const capMesh = new THREE.Mesh(capGeo, capMat);
    capMesh.castShadow = true;
    worldGroup.add(capMesh);

    // Crisp national boundary line along the top edge
    const rimVerts: number[] = [];
    for (let i = 0; i <= borderCount; i++) {
      const idx = i % borderCount;
      const [bx, bz] = points[idx];
      rimVerts.push(bx, elevations[idx] + 0.002, bz);
    }
    const rimGeo = new THREE.BufferGeometry();
    rimGeo.setAttribute('position', new THREE.Float32BufferAttribute(rimVerts, 3));
    const rimMat = new THREE.LineBasicMaterial({
      color: 0x0c2340,
      transparent: true,
      opacity: 0.28,
    });
    worldGroup.add(new THREE.Line(rimGeo, rimMat));

    // Curved Elevated Orbital Flight Path Across Afghanistan (bounds safe inside hero card)
    const orbitCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.55, 1.78, 1.15),
      new THREE.Vector3(-1.35, 2.02, 0.24),
      new THREE.Vector3(-0.08, 2.15, -0.2),
      new THREE.Vector3(1.15, 2.04, -0.62),
      new THREE.Vector3(2.58, 1.82, -1.16),
    ]);

    const orbitPoints = orbitCurve.getPoints(96);
    const orbitLineGeo = new THREE.BufferGeometry().setFromPoints(orbitPoints);
    const orbitLineMat = new THREE.LineDashedMaterial({
      color: 0x0095d9,
      dashSize: 0.14,
      gapSize: 0.1,
      transparent: true,
      opacity: 0.34,
    });
    const orbitLine = new THREE.Line(orbitLineGeo, orbitLineMat);
    orbitLine.computeLineDistances();
    scene.add(orbitLine);

    // Stylized Multi-Part 3D Earth-Observation Satellite
    const satGroup = new THREE.Group();
    satGroup.scale.setScalar(0.86);
    scene.add(satGroup);

    const satBodyMat = new THREE.MeshStandardMaterial({
      color: 0xdce5ec,
      roughness: 0.28,
      metalness: 0.72,
      envMap: envTex,
      envMapIntensity: 0.95,
    });
    const goldFoilMat = new THREE.MeshStandardMaterial({
      color: 0xd89f2c,
      roughness: 0.26,
      metalness: 0.84,
      envMap: envTex,
      envMapIntensity: 1.0,
    });
    const navyTrimMat = new THREE.MeshStandardMaterial({
      color: 0x0c2340,
      roughness: 0.38,
      metalness: 0.45,
      envMap: envTex,
      envMapIntensity: 0.6,
    });
    const opticLensMat = new THREE.MeshStandardMaterial({
      color: 0x0095d9,
      roughness: 0.12,
      metalness: 0.18,
      emissive: new THREE.Color(0x006ca3),
      emissiveIntensity: 0.38,
      envMap: envTex,
      envMapIntensity: 1.0,
    });
    const solarTex = createSolarWingTexture();
    const solarMat = new THREE.MeshStandardMaterial({
      map: solarTex,
      roughness: 0.25,
      metalness: 0.35,
      envMap: envTex,
      envMapIntensity: 0.9,
    });

    const busGeo = new THREE.CylinderGeometry(0.13, 0.13, 0.22, 8);
    busGeo.rotateX(Math.PI / 2);
    const busMesh = new THREE.Mesh(busGeo, goldFoilMat);
    busMesh.castShadow = true;
    satGroup.add(busMesh);

    const collarGeo = new THREE.CylinderGeometry(0.138, 0.138, 0.045, 8);
    collarGeo.rotateX(Math.PI / 2);
    const foreCollar = new THREE.Mesh(collarGeo, satBodyMat);
    foreCollar.position.z = 0.095;
    foreCollar.castShadow = true;
    satGroup.add(foreCollar);

    const aftCollar = new THREE.Mesh(collarGeo, navyTrimMat);
    aftCollar.position.z = -0.095;
    aftCollar.castShadow = true;
    satGroup.add(aftCollar);

    const boomGeo = new THREE.CylinderGeometry(0.015, 0.015, 1.12, 8);
    boomGeo.rotateZ(Math.PI / 2);
    const boomMesh = new THREE.Mesh(boomGeo, satBodyMat);
    boomMesh.castShadow = true;
    satGroup.add(boomMesh);

    const wingGeo = new THREE.BoxGeometry(0.44, 0.014, 0.21);
    const wingLeft = new THREE.Mesh(wingGeo, solarMat);
    wingLeft.position.set(-0.37, 0, 0);
    wingLeft.rotation.x = 0.22;
    wingLeft.castShadow = true;
    satGroup.add(wingLeft);

    const wingRight = new THREE.Mesh(wingGeo, solarMat);
    wingRight.position.set(0.37, 0, 0);
    wingRight.rotation.x = 0.22;
    wingRight.castShadow = true;
    satGroup.add(wingRight);

    const lensBarrelGeo = new THREE.CylinderGeometry(0.055, 0.048, 0.11, 14);
    const lensBarrel = new THREE.Mesh(lensBarrelGeo, navyTrimMat);
    lensBarrel.position.set(0, -0.145, 0.02);
    lensBarrel.castShadow = true;
    satGroup.add(lensBarrel);

    const lensGlassGeo = new THREE.CylinderGeometry(0.042, 0.042, 0.016, 16);
    const lensGlass = new THREE.Mesh(lensGlassGeo, opticLensMat);
    lensGlass.position.set(0, -0.198, 0.02);
    satGroup.add(lensGlass);

    const dishProfile = [
      new THREE.Vector2(0.001, 0),
      new THREE.Vector2(0.032, 0.006),
      new THREE.Vector2(0.064, 0.024),
    ];
    const dishGeo = new THREE.LatheGeometry(dishProfile, 18);
    const dishMesh = new THREE.Mesh(dishGeo, satBodyMat);
    dishMesh.position.set(0, 0.138, -0.02);
    dishMesh.rotation.x = -0.25;
    satGroup.add(dishMesh);

    const feedMastGeo = new THREE.CylinderGeometry(0.006, 0.006, 0.045, 6);
    const feedMast = new THREE.Mesh(feedMastGeo, navyTrimMat);
    feedMast.position.set(0, 0.165, -0.025);
    satGroup.add(feedMast);

    // Subtle nadir scan beam & terrain ground footprint
    const beamGeo = new THREE.ConeGeometry(0.25, 1.0, 24, 1, true);
    beamGeo.translate(0, -0.5, 0);
    const beamMat = new THREE.MeshBasicMaterial({
      color: 0x0095d9,
      transparent: true,
      opacity: 0.095,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const beamMesh = new THREE.Mesh(beamGeo, beamMat);
    scene.add(beamMesh);

    const footprintRingGeo = new THREE.RingGeometry(0.19, 0.235, 32);
    footprintRingGeo.rotateX(-Math.PI / 2);
    const footprintMat = new THREE.MeshBasicMaterial({
      color: 0x0095d9,
      transparent: true,
      opacity: 0.38,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const footprintRing = new THREE.Mesh(footprintRingGeo, footprintMat);
    scene.add(footprintRing);

    const footprintDotGeo = new THREE.CircleGeometry(0.055, 20);
    footprintDotGeo.rotateX(-Math.PI / 2);
    const footprintDotMat = new THREE.MeshBasicMaterial({
      color: 0x56b317,
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
    });
    const footprintDot = new THREE.Mesh(footprintDotGeo, footprintDotMat);
    scene.add(footprintDot);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Calibrated Hero Scroll-Sync: maps full scroll travel across the hero section 0 -> 1
    const heroEl = section.closest('section') ?? section;
    const updateTargetScroll = () => {
      const heroRect = heroEl.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const docTop = heroRect.top + window.scrollY;
      if (docTop < vh * 0.55) {
        const travelDist = Math.max(docTop + heroRect.height - 64, 240);
        targetScrollRef.current = clamp01(window.scrollY / travelDist);
      } else {
        const total = vh + heroRect.height * 0.72;
        targetScrollRef.current = clamp01((vh - heroRect.top) / Math.max(total, 1));
      }
    };
    updateTargetScroll();
    window.addEventListener('scroll', updateTargetScroll, { passive: true });
    window.addEventListener('resize', updateTargetScroll, { passive: true });

    let isInView = true;
    let isDisposed = false;
    let frameId = 0;

    let isResetting = false;
    resetViewRef.current = () => {
      isResetting = true;
    };

    const onControlsStart = () => {
      isResetting = false;
      if (finePointer) renderer.domElement.style.cursor = 'grabbing';
    };
    const onControlsEnd = () => {
      if (finePointer) renderer.domElement.style.cursor = 'grab';
    };
    controls.addEventListener('start', onControlsStart);
    controls.addEventListener('end', onControlsEnd);

    let contextLost = false;
    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
      setFallbackActive(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(entry.contentRect.width, 240);
      const h = Math.max(entry.contentRect.height, 220);
      const aspect = w / h;
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      computeCamPos(aspect, defaultCamPos);
      if (!isResetting) {
        camera.position.copy(defaultCamPos);
        controls.target.copy(DEFAULT_TARGET);
        controls.update();
      }
    });
    resizeObserver.observe(container);

    const _satPos = new THREE.Vector3();
    const _satAhead = new THREE.Vector3();
    const _lookMatrix = new THREE.Matrix4();
    const _upAxis = new THREE.Vector3(0, 1, 0);
    const _satQuat = new THREE.Quaternion();

    let smoothScroll = targetScrollRef.current;
    let hoverDrift = 0;
    let hoverSpeed = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let hasInitSatRot = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (isDisposed || !isInView) return;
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
      if (isDisposed || !isInView) return;

      const now = performance.now();
      const delta = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const playback = playbackRef.current;
      const animationDelta = playback === 'paused' ? 0 : delta;
      elapsed += animationDelta;

      smoothScroll = THREE.MathUtils.damp(
        smoothScroll,
        targetScrollRef.current,
        6.5,
        animationDelta,
      );
      const wantPlay = playback === 'playing' ||
        (playback === 'auto' && (isHoveringRef.current || isFocusedRef.current));
      hoverSpeed = THREE.MathUtils.damp(
        hoverSpeed,
        wantPlay ? 0.14 : 0,
        wantPlay ? 4.5 : 3.2,
        animationDelta,
      );
      hoverDrift += hoverSpeed * animationDelta;

      const rawPhase = smoothScroll + hoverDrift;
      const mod2 = ((rawPhase % 2) + 2) % 2;
      const orbitU = mod2 <= 1 ? mod2 : 2 - mod2;
      const forwardDir = mod2 <= 1 ? 1 : -1;
      const aheadU = clamp01(orbitU + forwardDir * 0.014);
      const baseTangentU = clamp01(orbitU - forwardDir * 0.014);

      orbitCurve.getPointAt(orbitU, _satPos);
      if (Math.abs(aheadU - orbitU) > 0.002) {
        orbitCurve.getPointAt(aheadU, _satAhead);
        _lookMatrix.lookAt(_satAhead, _satPos, _upAxis);
      } else {
        orbitCurve.getPointAt(baseTangentU, _satAhead);
        _lookMatrix.lookAt(_satPos, _satAhead, _upAxis);
      }
      _satQuat.setFromRotationMatrix(_lookMatrix);

      _satPos.y += Math.sin(elapsed * 1.4) * 0.015;

      satGroup.position.copy(_satPos);
      if (!hasInitSatRot) {
        satGroup.quaternion.copy(_satQuat);
        hasInitSatRot = true;
      } else {
        satGroup.quaternion.slerp(_satQuat, 1 - Math.exp(-7 * animationDelta));
      }

      // Footprint sits exactly on the rendered terrain and fades out beyond the border
      const overLand = isInsideAfghanistan(_satPos.x, _satPos.z);
      const groundY = surfaceHeight(_satPos.x, _satPos.z);
      const landFade = overLand
        ? 1
        : 1 - smoothstep(0, 0.22, distanceToAfghanistanBorder(_satPos.x, _satPos.z));
      const beamTopY = _satPos.y - 0.17;
      const beamLen = Math.max(beamTopY - groundY, 0.35);

      beamMesh.position.set(_satPos.x, beamTopY, _satPos.z);
      beamMesh.scale.set(1, beamLen, 1);
      beamMat.opacity = 0.095 * (0.4 + 0.6 * landFade);

      const pulse = 1 + Math.sin(elapsed * 2.4) * 0.06;
      footprintRing.position.set(_satPos.x, groundY + 0.028, _satPos.z);
      footprintRing.scale.set(pulse, 1, pulse);
      footprintDot.position.set(_satPos.x, groundY + 0.032, _satPos.z);
      footprintMat.opacity = 0.38 * landFade;
      footprintDotMat.opacity = 0.45 * landFade;
      footprintRing.visible = landFade > 0.01;
      footprintDot.visible = landFade > 0.01;

      if (isResetting) {
        camera.position.x = THREE.MathUtils.damp(
          camera.position.x,
          defaultCamPos.x,
          6,
          delta,
        );
        camera.position.y = THREE.MathUtils.damp(
          camera.position.y,
          defaultCamPos.y,
          6,
          delta,
        );
        camera.position.z = THREE.MathUtils.damp(
          camera.position.z,
          defaultCamPos.z,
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
        if (camera.position.distanceTo(defaultCamPos) < 0.025) {
          camera.position.copy(defaultCamPos);
          controls.target.copy(DEFAULT_TARGET);
          isResetting = false;
        }
      }

      controls.update();

      if (!contextLost) {
        renderer.render(scene, camera);
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? true;
        if (visible && !isInView) {
          isInView = true;
          lastTime = performance.now();
          tick();
        } else if (!visible && isInView) {
          isInView = false;
          cancelAnimationFrame(frameId);
          clearTimeout(frameId);
        }
      },
      { rootMargin: '80px' },
    );
    intersectionObserver.observe(heroEl);

    tick();

    return () => {
      isDisposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('scroll', updateTargetScroll);
      window.removeEventListener('resize', updateTargetScroll);
      controls.removeEventListener('start', onControlsStart);
      controls.removeEventListener('end', onControlsEnd);
      controls.dispose();
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);

      scene.traverse((obj) => {
        if (
          (obj as THREE.Mesh).isMesh ||
          (obj as THREE.Line).isLine ||
          (obj as THREE.Points).isPoints
        ) {
          const item = obj as THREE.Mesh;
          item.geometry?.dispose();
          if (Array.isArray(item.material)) {
            item.material.forEach((m) => m.dispose());
          } else {
            item.material?.dispose();
          }
        }
      });

      solarTex.dispose();
      shadowTex.dispose();
      envTex.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [showFallback]);

  return (
    <div
      ref={sectionRef}
      tabIndex={showFallback ? undefined : 0}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') {
          isHoveringRef.current = true;
        }
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse') {
          isHoveringRef.current = false;
        }
      }}
      onFocus={(e) => {
        if (e.target === e.currentTarget && e.currentTarget.matches(':focus-visible')) {
          isFocusedRef.current = true;
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          isFocusedRef.current = false;
        }
      }}
      className={`relative w-full h-[300px] sm:h-[355px] lg:h-[385px] select-none focus-ring ${className}`}
      role="region"
      aria-label="Interactive 3D terrain of Afghanistan with an earth-observation satellite flyover"
    >
      {fallbackActive ? (
        <StaticAfghanistanFallback />
      ) : (
        <>
          <div ref={mountRef} className="w-full h-full" />

          {/* Compact corner controls (never obstructing Afghanistan or satellite) */}
          <div className="pointer-events-auto absolute bottom-2 right-1 flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleTogglePlay}
              aria-pressed={isPlaying}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/95 hover:bg-white border border-[#DBE8E2] text-[11px] font-semibold text-[#0C2340] shadow-xs transition-colors focus-ring cursor-pointer"
            >
              {isPlaying ? (
                <Pause className="w-3 h-3 text-[#0095D9]" aria-hidden="true" />
              ) : (
                <Play className="w-3 h-3 text-[#56B317]" aria-hidden="true" />
              )}
              <span>{isPlaying ? 'Pause' : 'Flyover'}</span>
            </button>

            {isFinePointer && (
              <button
                type="button"
                onClick={handleResetView}
                aria-label="Reset 3D view"
                className="hidden sm:inline-flex items-center justify-center p-1.5 rounded-lg bg-white/95 hover:bg-white border border-[#DBE8E2] text-[#0C2340] shadow-xs transition-colors focus-ring cursor-pointer"
              >
                <RotateCcw className="w-3 h-3 text-[#56B317]" aria-hidden="true" />
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}
