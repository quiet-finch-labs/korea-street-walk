// AAA-style three.js rendering layer for Korea Street Walk.
// World coordinates are [east, north] meters and map to three (x = east, y = up, z = -north).
// The scene owns the renderer, PBR materials, HDRI environment and the cinematic
// post-processing pipeline; src/controls.js owns camera movement.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';
import { createTextureSet } from './textures.js';
import { createPostPipeline } from './postfx.js';
import { pointInPolygon } from './geo.js';

const GROUND_SIZE = 2600;
const MAX_TREES = 1500;
const MIN_POLYGON_AREA = 1.5;
const MAX_BUILDING_HEIGHT = 320;

const STYLE_FLOOR_HEIGHT = {
  office: 3.6,
  commercial: 3.3,
  apartment: 3.0,
  house: 2.9,
  hanok: 2.7,
  church: 4.2,
  school: 3.5,
  industrial: 4.2,
};
const STYLE_BAY_WIDTH = {
  office: 2.6,
  commercial: 3.4,
  apartment: 3.0,
  house: 2.8,
  hanok: 2.1,
  church: 3.2,
  school: 4.4,
  industrial: 4.2,
};

const ROAD_MATERIAL = {
  motorway: 'major',
  motorway_link: 'major',
  trunk: 'major',
  trunk_link: 'major',
  primary: 'major',
  primary_link: 'major',
  secondary: 'secondary',
  secondary_link: 'secondary',
  tertiary: 'secondary',
  tertiary_link: 'secondary',
  residential: 'minor',
  unclassified: 'minor',
  living_street: 'minor',
  service: 'minor',
  pedestrian: 'paved',
  footway: 'paved',
  path: 'paved',
  steps: 'paved',
  cycleway: 'paved',
  track: 'minor',
};
const PEDESTRIAN_ROADS = new Set(['pedestrian', 'footway', 'path', 'steps', 'cycleway']);

const SUN_DIRECTION = new THREE.Vector3(0.42, 0.8, 0.34).normalize();

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

function signedAreaXZ(ring) {
  let area = 0;
  for (let i = 0; i < ring.length; i++) {
    const p = ring[i];
    const q = ring[(i + 1) % ring.length];
    const x1 = p[0];
    const z1 = -p[1];
    const x2 = q[0];
    const z2 = -q[1];
    area += x1 * z2 - x2 * z1;
  }
  return area / 2;
}

function hash01(text) {
  const s = String(text);
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return ((h >>> 0) % 100000) / 100000;
}

function cleanRing(outline) {
  if (!Array.isArray(outline) || outline.length < 3) return null;
  const ring = [];
  for (const pt of outline) {
    if (!pt || !Number.isFinite(pt[0]) || !Number.isFinite(pt[1])) return null;
    const prev = ring[ring.length - 1];
    if (prev && prev[0] === pt[0] && prev[1] === pt[1]) continue;
    ring.push([pt[0], pt[1]]);
  }
  if (ring.length > 1) {
    const a = ring[0];
    const b = ring[ring.length - 1];
    if (Math.abs(a[0] - b[0]) < 1e-6 && Math.abs(a[1] - b[1]) < 1e-6) ring.pop();
  }
  return ring.length >= 3 ? ring : null;
}

function ringArea(ring) {
  let area = 0;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    area += (ring[j][0] + ring[i][0]) * (ring[j][1] - ring[i][1]);
  }
  return Math.abs(area) / 2;
}

function cleanPolyline(points) {
  if (!Array.isArray(points) || points.length < 2) return null;
  const out = [];
  for (const pt of points) {
    if (!pt || !Number.isFinite(pt[0]) || !Number.isFinite(pt[1])) continue;
    const prev = out[out.length - 1];
    if (prev && Math.hypot(prev[0] - pt[0], prev[1] - pt[1]) < 1e-4) continue;
    out.push([pt[0], pt[1]]);
  }
  return out.length >= 2 ? out : null;
}

function scaleUv(geometry, su, sv) {
  const uv = geometry.getAttribute('uv');
  if (!uv) return geometry;
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(i, uv.getX(i) * su, uv.getY(i) * sv);
  }
  uv.needsUpdate = true;
  return geometry;
}

function nonIndexedWithNormals(geometry) {
  const g = geometry.index ? geometry.toNonIndexed() : geometry;
  if (g !== geometry) geometry.dispose();
  return g;
}

function mergeGeometryList(geometries) {
  if (!geometries.length) return null;
  let merged = null;
  try {
    merged = mergeGeometries(geometries, false);
  } catch {
    merged = null;
  }
  if (!merged) {
    // Manual concat fallback for position/normal/uv only.
    let total = 0;
    let nTotal = 0;
    for (const g of geometries) {
      total += g.getAttribute('position').count;
      nTotal += g.getAttribute('normal') ? 1 : 0;
    }
    const pos = new Float32Array(total * 3);
    const nor = new Float32Array(total * 3);
    const uv = new Float32Array(total * 2);
    let offset = 0;
    for (const g of geometries) {
      const p = g.getAttribute('position');
      const n = g.getAttribute('normal');
      const u = g.getAttribute('uv');
      pos.set(p.array, offset * 3);
      if (n) nor.set(n.array, offset * 3);
      if (u) uv.set(u.array, offset * 2);
      offset += p.count;
    }
    merged = new THREE.BufferGeometry();
    merged.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    merged.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
    merged.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    if (nTotal !== geometries.length) merged.computeVertexNormals();
  }
  for (const g of geometries) g.dispose();
  return merged;
}

function detectRegion(world) {
  const name = String(world?.name || '');
  const c = world?.center || {};
  const near = (lat, lon, deg = 0.03) => {
    const la = Number(c.lat);
    const lo = Number(c.lon);
    return Number.isFinite(la) && Number.isFinite(lo) && Math.abs(la - lat) < deg && Math.abs(lo - lon) < deg;
  };
  return {
    hanok: /전주|한옥|hanok/i.test(name) || near(35.8159, 127.153),
    gamcheon: /감천/.test(name) || near(35.0975, 129.0105),
  };
}

function classifyBuilding(building, ring, context, hash) {
  const rawKind = String(building?.kind || 'unknown').toLowerCase();
  let kind = rawKind;
  let height = Number(building?.height);
  const hasHeight = Number.isFinite(height) && height > 0;
  if (!hasHeight) height = 9;
  const area = ringArea(ring);
  const defaultish = !hasHeight || Math.abs(height - 9) < 0.05;

  if (kind === 'unknown') {
    if (area < 55) {
      kind = 'house';
      if (defaultish) height = 4.4 + hash * 2.6;
    } else if (area < 170) {
      kind = hash > 0.45 ? 'house' : 'commercial';
      if (defaultish) height = 6.6 + hash * 4.2;
    } else if (area < 420) {
      kind = 'commercial';
      if (defaultish) height = 9.5 + hash * 7.5;
    } else if (area < 1000) {
      kind = hash > 0.35 ? 'commercial' : 'office';
      if (defaultish) height = 14 + hash * 16;
    } else {
      kind = hash > 0.55 ? 'apartments' : 'office';
      if (defaultish) height = 20 + hash * 26;
    }
  } else if (defaultish) {
    // Data has a building type but no height tags; add plausible variety.
    if (kind === 'commercial' || kind === 'retail') height = 9 + hash * 7;
    else if (kind === 'house') height = 4.6 + hash * 3;
    else if (kind === 'apartments') height = 16 + hash * 16;
    else if (kind === 'office') height = 16 + hash * 18;
  }

  let style;
  switch (kind) {
    case 'office':
      style = 'office';
      break;
    case 'apartments':
      style = 'apartment';
      break;
    case 'hotel':
      style = height > 28 ? 'office' : 'commercial';
      break;
    case 'commercial':
    case 'retail':
    case 'roof':
      style = 'commercial';
      break;
    case 'house':
      style = context.hanok && area < 240 ? 'hanok' : 'house';
      break;
    case 'church':
      style = 'church';
      break;
    case 'school':
    case 'hospital':
      style = 'school';
      break;
    case 'industrial':
      style = 'industrial';
      break;
    default:
      style = 'commercial';
  }

  height = clamp(height, 3, MAX_BUILDING_HEIGHT);
  let minHeight = Number(building?.minHeight);
  if (!Number.isFinite(minHeight) || minHeight < 0) minHeight = 0;
  if (minHeight > height - 1.4) minHeight = Math.max(0, height - 1.4);
  if (!(height - minHeight > 0.6)) return null;

  return { kind, style, height, minHeight, area, hash };
}

function buildRibbonGeometry(points, halfWidth, y, uScale = 0.25, vScale = 0.25, startOffset = 0) {
  const pts = cleanPolyline(points);
  if (!pts) return null;
  const positions = [];
  const normals = [];
  const uvs = [];
  const n = pts.length;
  const left = new Array(n);
  const right = new Array(n);
  const dist = new Array(n).fill(0);

  for (let i = 0; i < n; i++) {
    const p = pts[i];
    if (i > 0) dist[i] = dist[i - 1] + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]);
    const prev = pts[Math.max(0, i - 1)];
    const next = pts[Math.min(n - 1, i + 1)];
    let de = next[0] - prev[0];
    let dn = next[1] - prev[1];
    const len = Math.hypot(de, dn);
    if (!(len > 1e-6)) return null;
    de /= len;
    dn /= len;
    const pE = dn;
    const pN = -de;
    left[i] = [p[0] + pE * halfWidth, p[1] + pN * halfWidth];
    right[i] = [p[0] - pE * halfWidth, p[1] - pN * halfWidth];
  }

  for (let i = 0; i < n - 1; i++) {
    const L0 = left[i];
    const R0 = right[i];
    const L1 = left[i + 1];
    const R1 = right[i + 1];
    if (!L0 || !R0 || !L1 || !R1) continue;
    const u0 = 0;
    const u1 = 2 * halfWidth * uScale;
    const v0 = (dist[i] + startOffset) * vScale;
    const v1 = (dist[i + 1] + startOffset) * vScale;
    const verts = [
      [L0, u0, v0, 0],
      [R1, u1, v1, 2],
      [R0, u1, v0, 1],
      [L0, u0, v0, 0],
      [L1, u0, v1, 3],
      [R1, u1, v1, 2],
    ];
    for (const [pt, u, v] of verts) {
      positions.push(pt[0], y, -pt[1]);
      normals.push(0, 1, 0);
      uvs.push(u, v);
    }
  }
  if (!positions.length) return null;
  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  return geom;
}

function offsetPolyline(points, offset) {
  const pts = cleanPolyline(points);
  if (!pts) return null;
  const out = [];
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    const prev = pts[Math.max(0, i - 1)];
    const next = pts[Math.min(pts.length - 1, i + 1)];
    let de = next[0] - prev[0];
    let dn = next[1] - prev[1];
    const len = Math.hypot(de, dn);
    if (!(len > 1e-6)) continue;
    de /= len;
    dn /= len;
    out.push([p[0] + dn * offset, p[1] - de * offset]);
  }
  return out.length >= 2 ? out : null;
}

function buildDashedRibbon(points, width, dashLen, gapLen, y, phase = 0) {
  const pts = cleanPolyline(points);
  if (!pts) return null;
  const half = width / 2;
  const positions = [];
  const uvs = [];
  const cycle = dashLen + gapLen;
  const p0 = ((phase % cycle) + cycle) % cycle;
  let drawing = p0 < dashLen;
  let remain = drawing ? dashLen - p0 : cycle - p0;
  for (let i = 0; i < pts.length - 1; i++) {
    let a = pts[i];
    const b = pts[i + 1];
    let segLen = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (segLen < 1e-5) continue;
    let sx = a[0];
    let sy = a[1];
    let dirE = (b[0] - a[0]) / segLen;
    let dirN = (b[1] - a[1]) / segLen;
    let remainSeg = segLen;
    while (remainSeg > 1e-4) {
      const step = Math.min(remain, remainSeg);
      const ex = sx + dirE * step;
      const ey = sy + dirN * step;
      if (drawing) {
        const pE = dirN;
        const pN = -dirE;
        const L0 = [sx + pE * half, sy + pN * half];
        const R0 = [sx - pE * half, sy - pN * half];
        const L1 = [ex + pE * half, ey + pN * half];
        const R1 = [ex - pE * half, ey - pN * half];
        const tri = [L0, R1, R0, L0, L1, R1];
        for (const pt of tri) {
          positions.push(pt[0], y, -pt[1]);
          uvs.push(0, 0);
        }
      }
      sx = ex;
      sy = ey;
      remainSeg -= step;
      remain -= step;
      if (remain <= 1e-4) {
        drawing = !drawing;
        remain = drawing ? dashLen : gapLen;
      }
    }
  }
  if (!positions.length) return null;
  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  const count = positions.length / 3;
  const normals = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) normals[i * 3 + 1] = 1;
  geom.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  return geom;
}

function makeBoxGeometry(centerE, centerN, yBase, w, h, d) {
  const g = new THREE.BoxGeometry(w, h, d);
  g.translate(centerE, yBase + h / 2, -centerN);
  return g;
}

export function createStreetScene({ canvas } = {}) {
  if (!canvas) throw new Error('createStreetScene: canvas is required');

  const isMobile =
    (typeof window !== 'undefined' && window.matchMedia?.('(max-width: 720px)').matches) ||
    (typeof navigator !== 'undefined' && navigator.maxTouchPoints > 0 && window.innerWidth < 900);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: false,
    powerPreference: 'high-performance',
    alpha: false,
    stencil: false,
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.04;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xb9d0e2);
  scene.fog = null;

  const camera = new THREE.PerspectiveCamera(58, 1, 0.5, 2600);
  camera.position.set(0, 1.7, 0);
  camera.lookAt(0, 1.7, -1);

  const textures = createTextureSet(renderer);

  const materials = new Map();
  const ssrTargets = [];
  const worldRoot = new THREE.Group();
  worldRoot.name = 'world';
  scene.add(worldRoot);

  // Shared material factory (PBR standard materials with albedo, normal and ORM maps).
  function material(key, create) {
    if (!materials.has(key)) {
      const mat = create();
      materials.set(key, mat);
    }
    return materials.get(key);
  }

  function pbrFromSurface(surface, opts = {}) {
    const {
      color = 0xffffff,
      normalScale = 1.0,
      roughness = 1.0,
      metalness = 1.0,
      envMapIntensity = 1.0,
      side = THREE.FrontSide,
      transparent = false,
      opacity = 1,
    } = opts;
    return new THREE.MeshStandardMaterial({
      color,
      map: surface.map,
      normalMap: surface.normalMap,
      normalScale: new THREE.Vector2(normalScale, normalScale),
      roughnessMap: surface.ormMap,
      metalnessMap: surface.ormMap,
      roughness,
      metalness,
      envMapIntensity,
      side,
      transparent,
      opacity,
    });
  }

  const wallToneTints = [
    new THREE.Color(1, 1, 1),
    new THREE.Color(0.965, 0.945, 0.905),
    new THREE.Color(0.93, 0.955, 0.995),
    new THREE.Color(0.985, 0.915, 0.865),
  ];
  const gamcheonTints = [
    new THREE.Color(1, 1, 1),
    new THREE.Color(0.82, 0.94, 1.02),
    new THREE.Color(1.0, 0.84, 0.85),
    new THREE.Color(0.88, 1.0, 0.87),
  ];
  const styleEnvIntensity = {
    office: 1.15,
    commercial: 1.1,
    apartment: 0.95,
    house: 0.8,
    hanok: 0.75,
    church: 0.85,
    school: 0.9,
    industrial: 0.95,
  };

  function getWallMaterial(style, toneIdx, gamcheon = false) {
    const key = `wall:${style}:${toneIdx}:${gamcheon ? 'g' : 'n'}`;
    return material(key, () => {
      const tex = textures.facades[style];
      const mat = pbrFromSurface(tex, {
        normalScale: 1.15,
        envMapIntensity: styleEnvIntensity[style] || 1,
      });
      const tint = gamcheon && (style === 'house' || style === 'apartment')
        ? gamcheonTints[toneIdx]
        : wallToneTints[toneIdx];
      mat.color.copy(tint);
      return mat;
    });
  }

  function getStorefrontMaterial(variant, toneIdx) {
    const key = `store:${variant}:${toneIdx}`;
    return material(key, () => {
      const mat = pbrFromSurface(textures.storefronts[variant], {
        normalScale: 1.1,
        envMapIntensity: 0.95,
      });
      mat.color.copy(wallToneTints[toneIdx]);
      return mat;
    });
  }

  function getRoofMaterial(kind, toneIdx) {
    const key = `roof:${kind}:${toneIdx}`;
    return material(key, () => {
      const mat = pbrFromSurface(textures.surfaces[kind], {
        normalScale: kind === 'roof_tile' ? 1.5 : 1.0,
        envMapIntensity: 0.75,
      });
      const tints = [
        new THREE.Color(1, 1, 1),
        new THREE.Color(0.92, 0.9, 0.86),
        new THREE.Color(0.85, 0.88, 0.92),
        new THREE.Color(1.02, 0.94, 0.86),
      ];
      mat.color.copy(tints[toneIdx]);
      return mat;
    });
  }

  function getTrimMaterial() {
    return material('trim', () =>
      pbrFromSurface(textures.surfaces.trim, { normalScale: 1.0, envMapIntensity: 0.7 }),
    );
  }

  function getMetalMaterial() {
    return material('metal', () =>
      pbrFromSurface(textures.surfaces.metal, { normalScale: 1.1, envMapIntensity: 1.2 }),
    );
  }

  function getGroundMaterial() {
    return material('ground', () =>
      pbrFromSurface(textures.surfaces.ground, {
        normalScale: 1.1,
        envMapIntensity: 0.65,
        side: THREE.DoubleSide,
      }),
    );
  }

  function getAsphaltMaterial(kind) {
    return material(`asphalt:${kind}`, () => {
      const tint = kind === 'major' ? 0xffffff : kind === 'secondary' ? 0xf4f1ea : 0xe9e2d6;
      return pbrFromSurface(textures.surfaces.asphalt, {
        color: tint,
        normalScale: 1.5,
        envMapIntensity: 0.6,
        side: THREE.DoubleSide,
      });
    });
  }

  function getSidewalkMaterial() {
    return material('sidewalk', () =>
      pbrFromSurface(textures.surfaces.sidewalk, {
        color: 0xe6e0d4,
        normalScale: 1.4,
        envMapIntensity: 0.5,
        side: THREE.DoubleSide,
      }),
    );
  }

  function getGrassMaterial(tone = 0) {
    return material(`grass:${tone}`, () => {
      const mat = pbrFromSurface(textures.surfaces.grass, {
        normalScale: 1.2,
        envMapIntensity: 0.5,
        side: THREE.DoubleSide,
      });
      mat.color.setHex(tone === 1 ? 0xd9e8c8 : 0xffffff);
      return mat;
    });
  }

  function getWaterMaterial() {
    return material('water', () => {
      const mat = new THREE.MeshPhysicalMaterial({
        color: 0x315d78,
        roughness: 0.08,
        metalness: 0.08,
        normalMap: textures.waterNormal,
        normalScale: new THREE.Vector2(0.7, 0.7),
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
        envMapIntensity: 1.6,
        side: THREE.DoubleSide,
      });
      return mat;
    });
  }

  function getLaneMaterial(color) {
    return material(`lane:${color}`, () =>
      new THREE.MeshStandardMaterial({
        color,
        roughness: 0.58,
        metalness: 0.0,
        envMapIntensity: 0.4,
        side: THREE.DoubleSide,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2,
      }),
    );
  }

  function getBarkMaterial() {
    return material('bark', () =>
      pbrFromSurface(textures.surfaces.bark, { normalScale: 1.4, envMapIntensity: 0.45 }),
    );
  }

  function getLeafMaterial() {
    return material('leaf', () => {
      const mat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        map: textures.leafMap,
        roughness: 0.86,
        metalness: 0.0,
        envMapIntensity: 0.55,
      });
      return mat;
    });
  }

  // Lighting: HDRI image-based lighting + directional sun with contact shadows.
  const hemisphere = new THREE.HemisphereLight(0xdfeeff, 0x9d9280, 0.14);
  const sun = new THREE.DirectionalLight(0xfff1dd, 3.3);
  sun.castShadow = true;
  const shadowSize = isMobile ? 1024 : 2048;
  sun.shadow.mapSize.set(shadowSize, shadowSize);
  sun.shadow.camera.left = -140;
  sun.shadow.camera.right = 140;
  sun.shadow.camera.top = 140;
  sun.shadow.camera.bottom = -140;
  sun.shadow.camera.near = 10;
  sun.shadow.camera.far = 700;
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.bias = -0.00035;
  sun.shadow.normalBias = 0.07;
  const sunTarget = new THREE.Object3D();
  sun.target = sunTarget;
  scene.add(hemisphere, sun, sunTarget);
  const sunOffset = SUN_DIRECTION.clone().multiplyScalar(260);

  // Ground plane with PBR concrete texture.
  const groundGeometry = new THREE.PlaneGeometry(GROUND_SIZE, GROUND_SIZE, 1, 1);
  groundGeometry.rotateX(-Math.PI / 2);
  scaleUv(groundGeometry, GROUND_SIZE / 6, GROUND_SIZE / 6);
  const groundMaterial = getGroundMaterial();
  const ground = new THREE.Mesh(groundGeometry, groundMaterial);
  ground.name = 'ground';
  ground.receiveShadow = true;
  scene.add(ground);

  // HDRI environment (loads async, fallback keeps scene lit meanwhile).
  let envTexture = null;
  let envRenderTarget = null;
  let resolveReady;
  const ready = new Promise((resolve) => {
    resolveReady = resolve;
  });
  let readyResolved = false;
  const finishReady = () => {
    if (!readyResolved) {
      readyResolved = true;
      resolveReady();
    }
  };
  let pmremDisposed = false;
  const disposePmrem = () => {
    if (pmremDisposed) return;
    pmremDisposed = true;
    try {
      pmrem.dispose();
    } catch {
      // Ignore disposal errors during teardown/fallback.
    }
  };
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const hdriUrl = new URL('hdri/sky.hdr', document.baseURI).href;
  new HDRLoader().load(
    hdriUrl,
    (tex) => {
      if (disposed) {
        tex.dispose();
        disposePmrem();
        finishReady();
        return;
      }
      try {
        tex.mapping = THREE.EquirectangularReflectionMapping;
        tex.colorSpace = THREE.LinearSRGBColorSpace;
        envTexture = tex;
        envRenderTarget = pmrem.fromEquirectangular(tex);
        scene.environment = envRenderTarget.texture;
        scene.environmentIntensity = 0.72;
        scene.background = tex;
        scene.backgroundIntensity = 0.34;
        scene.backgroundBlurriness = 0.0;
      } catch (err) {
        console.warn('HDRI setup failed', err);
        scene.background = new THREE.Color(0xb9d0e2);
      } finally {
        disposePmrem();
        finishReady();
      }
    },
    undefined,
    (err) => {
      if (disposed) {
        disposePmrem();
        finishReady();
        return;
      }
      console.warn('HDRI load failed', err);
      scene.background = new THREE.Color(0xb9d0e2);
      disposePmrem();
      finishReady();
    },
  );
  // Need a subtle fill if HDRI takes a moment or fails.
  const fill = new THREE.DirectionalLight(0xdfeaff, 0.35);
  fill.position.set(-140, 90, -110);
  scene.add(fill);

  // Width/height bookkeeping
  let cssWidth = 1;
  let cssHeight = 1;
  let renderWidth = 1;
  let renderHeight = 1;
  let pixelRatio = 0;
  let hasSized = false;
  const baseScale = isMobile ? 0.8 : 1.0;
  let renderScale = baseScale;
  const minScale = isMobile ? 0.55 : 0.7;
  let perfAccum = 0;
  let perfFrames = 0;
  let lastFrameAt = 0;

  const postfx = createPostPipeline({
    renderer,
    scene,
    camera,
    width: 2,
    height: 2,
    mobile: isMobile,
  });

  let disposed = false;
  let shadowDirty = true;
  let lastSunX = NaN;
  let lastSunZ = NaN;

  function resize(w, h) {
    if (disposed) return;
    const nextCssWidth = Math.max(1, Math.floor(Number(w) || 1));
    const nextCssHeight = Math.max(1, Math.floor(Number(h) || 1));
    const nextPixelRatio = Math.min(globalThis.devicePixelRatio || 1, isMobile ? 1.5 : 2);
    const maxWidth = 1920;
    let rw = nextCssWidth * nextPixelRatio * renderScale;
    let rh = nextCssHeight * nextPixelRatio * renderScale;
    if (rw > maxWidth) {
      const k = maxWidth / rw;
      rw *= k;
      rh *= k;
    }
    const nextRenderWidth = Math.max(2, Math.round(rw));
    const nextRenderHeight = Math.max(2, Math.round(rh));
    if (
      hasSized &&
      nextCssWidth === cssWidth &&
      nextCssHeight === cssHeight &&
      nextPixelRatio === pixelRatio &&
      nextRenderWidth === renderWidth &&
      nextRenderHeight === renderHeight
    ) {
      return;
    }
    cssWidth = nextCssWidth;
    cssHeight = nextCssHeight;
    pixelRatio = nextPixelRatio;
    renderWidth = nextRenderWidth;
    renderHeight = nextRenderHeight;
    hasSized = true;
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(cssWidth, cssHeight, false);
    camera.aspect = cssWidth / cssHeight;
    camera.updateProjectionMatrix();
    postfx.resize(renderWidth, renderHeight);
    shadowIfNeeded();
  }

  function shadowIfNeeded() {
    // Keep sun shadow camera centered near the walker in update().
  }

  // World builder materials/meshes collected per world load.
  let waterMaterial = null;

  function clearWorld() {
    for (const child of [...worldRoot.children]) {
      worldRoot.remove(child);
      disposeObject3D(child);
    }
    ssrTargets.length = 0;
    waterMaterial = null;
    lastSunX = NaN;
    lastSunZ = NaN;
    shadowDirty = true;
    postfx.setSSRSelects([]);
  }

  function disposeObject3D(object) {
    object.traverse((node) => {
      if (node.geometry) node.geometry.dispose();
      if (node.isInstancedMesh) node.dispose();
    });
  }

  function addMergedMesh(geometryMap, key, mat, { castShadow = true, receiveShadow = true } = {}) {
    const entry = geometryMap.get(key);
    if (!entry) return null;
    const merged = mergeGeometryList(entry.geometries);
    if (!merged) return null;
    const mesh = new THREE.Mesh(merged, mat);
    mesh.castShadow = castShadow;
    mesh.receiveShadow = receiveShadow;
    worldRoot.add(mesh);
    entry.mesh = mesh;
    return mesh;
  }

  function pushWallQuad(entryList, key, materialObj, ax, az, bx, bz, y0, y1, u0, u1, v0, v1, flipEdges) {
    // ax,az,bx,bz are world three coordinates (east, -north).
    // Rings that are CCW in XZ need every edge reversed so normals point outward.
    if (flipEdges) {
      const tx = ax; ax = bx; bx = tx;
      const tz = az; az = bz; bz = tz;
    }
    const ex = bx - ax;
    const ez = bz - az;
    let nx = -ez;
    let nz = ex;
    const nLen = Math.hypot(nx, nz) || 1;
    nx /= nLen;
    nz /= nLen;
    const positions = [
      ax, y0, az,
      bx, y0, bz,
      bx, y1, bz,
      ax, y0, az,
      bx, y1, bz,
      ax, y1, az,
    ];
    const normals = [
      nx, 0, nz,
      nx, 0, nz,
      nx, 0, nz,
      nx, 0, nz,
      nx, 0, nz,
      nx, 0, nz,
    ];
    const uvs = [
      u0, v0,
      u1, v0,
      u1, v1,
      u0, v0,
      u1, v1,
      u0, v1,
    ];
    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geom.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
    geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    let entry = entryList.get(key);
    if (!entry) {
      entry = { material: materialObj, geometries: [] };
      entryList.set(key, entry);
    }
    entry.geometries.push(geom);
  }

  function addBuilding(building, context, wallGroups, roofGroups, storeGroups, trimGroups, propGroups) {
    const rawRing = cleanRing(building?.outline);
    if (!rawRing || ringArea(rawRing) < MIN_POLYGON_AREA) return;
    const hash = hash01(`${building?.id ?? ''}:${building?.kind ?? ''}`);
    const info = classifyBuilding(building, rawRing, context, hash);
    if (!info) return;
    const { style, height, minHeight, area } = info;
    const ring = rawRing;
    const cxN = ring.reduce((s, p) => s + p[0], 0) / ring.length;
    const cyN = ring.reduce((s, p) => s + p[1], 0) / ring.length;
    const flipEdges = signedAreaXZ(ring) > 0;
    const toneIdx = Math.floor(hash * 4) % 4;
    const gamcheon = context.gamcheon && (style === 'house' || style === 'apartment');

    const storefrontStyle = ['office', 'commercial', 'hotel', 'retail'].includes(
      String(building?.kind || '').toLowerCase(),
    ) || style === 'commercial' || style === 'office';
    let bandTop = 0;
    if (
      minHeight < 0.5 &&
      height >= 7 &&
      storefrontStyle &&
      style !== 'house' &&
      style !== 'hanok' &&
      style !== 'church' &&
      style !== 'industrial' &&
      style !== 'school'
    ) {
      bandTop = Math.min(4.2, height * 0.45);
    }
    const bayWidth = STYLE_BAY_WIDTH[style] || 3.0;
    const floorHeight = STYLE_FLOOR_HEIGHT[style] || 3.2;
    const upperBottom = bandTop > 0 ? bandTop : minHeight;
    const upperTop = height;
    const upperFloors = Math.max(1, Math.round((upperTop - upperBottom) / floorHeight));
    const upperVMax = upperFloors;

    const wallMat = getWallMaterial(style, toneIdx, gamcheon);
    const wallKey = `wall:${style}:${toneIdx}:${gamcheon ? 'g' : 'n'}`;
    const storeVariant = Math.floor(hash * 97) % 4;
    const storeTone = toneIdx % 3;
    const storeMat = getStorefrontMaterial(storeVariant, storeTone);
    const storeKey = `store:${storeVariant}:${storeTone}`;

    for (let i = 0; i < ring.length; i++) {
      const a = ring[i];
      const b = ring[(i + 1) % ring.length];
      if (!a || !b) continue;
      const ax = a[0];
      const az = -a[1];
      const bx = b[0];
      const bz = -b[1];
      const edgeLen = Math.hypot(bx - ax, bz - az);
      if (edgeLen < 0.3) continue;
      if (bandTop > 0) {
        const bays = Math.max(1, Math.round(edgeLen / 4.2));
        pushWallQuad(
          storeGroups,
          storeKey,
          storeMat,
          ax, az, bx, bz,
          0.02, bandTop,
          0, bays,
          0, 1,
          flipEdges,
        );
        pushWallQuad(
          wallGroups,
          wallKey,
          wallMat,
          ax, az, bx, bz,
          bandTop, upperTop,
          0, Math.max(1, Math.round(edgeLen / bayWidth)),
          0, upperVMax,
          flipEdges,
        );
      } else {
        pushWallQuad(
          wallGroups,
          wallKey,
          wallMat,
          ax, az, bx, bz,
          Math.max(0.02, minHeight), upperTop,
          0, Math.max(1, Math.round(edgeLen / bayWidth)),
          0, upperVMax,
          flipEdges,
        );
      }
    }

    // Cornice / parapet trim band.
    const trimMat = getTrimMaterial();
    const trimTop = upperTop + (style === 'house' || style === 'hanok' ? 0.18 : 0.55);
    for (let i = 0; i < ring.length; i++) {
      const a = ring[i];
      const b = ring[(i + 1) % ring.length];
      const ax = a[0], az = -a[1], bx = b[0], bz = -b[1];
      const edgeLen = Math.hypot(bx - ax, bz - az);
      if (edgeLen < 0.3) continue;
      pushWallQuad(trimGroups, 'trim', trimMat, ax, az, bx, bz, upperTop, trimTop, 0, edgeLen / 2.4, 0, 0.25, flipEdges);
    }

    // Flat roof cap.
    try {
      const shape = new THREE.Shape();
      shape.moveTo(ring[0][0], ring[0][1]);
      for (let i = 1; i < ring.length; i++) shape.lineTo(ring[i][0], ring[i][1]);
      shape.closePath();
      const cap = new THREE.ShapeGeometry(shape, 1);
      cap.rotateX(-Math.PI / 2);
      cap.translate(0, upperTop + 0.12, 0);
      scaleUv(cap, 1 / (style === 'hanok' || style === 'house' ? 2.8 : 6.5), 1 / (style === 'hanok' || style === 'house' ? 2.8 : 6.5));
      const roofKind = style === 'house' || style === 'hanok' || style === 'church' ? 'roof_tile' : 'roof_flat';
      const roofMat = getRoofMaterial(roofKind, toneIdx);
      const roofKey = `roof:${roofKind}:${toneIdx}`;
      let entry = roofGroups.get(roofKey);
      if (!entry) {
        entry = { material: roofMat, geometries: [] };
        roofGroups.set(roofKey, entry);
      }
      entry.geometries.push(cap);
    } catch {
      // Skip triangulation failures.
    }

    // Rooftop mechanical boxes / water tanks for larger buildings.
    const propMat = getMetalMaterial();
    if (style !== 'house' && style !== 'hanok' && style !== 'church' && height >= 11 && area >= 110) {
      const count = hash > 0.55 ? 2 : 1;
      for (let k = 0; k < count; k++) {
        const h2 = hash01(`${building?.id}:prop:${k}`);
        const w = 1.5 + h2 * 2.2;
        const d = 1.4 + hash01(`${building?.id}:propd:${k}`) * 2.0;
        const ph = 0.8 + hash01(`${building?.id}:proph:${k}`) * 1.6;
        const angle = h2 * Math.PI * 2;
        const rad = Math.sqrt(hash01(`${building?.id}:propr:${k}`)) * 0.28;
        const e = cxN + Math.cos(angle) * rad * Math.sqrt(area) * 0.5;
        const n = cyN + Math.sin(angle) * rad * Math.sqrt(area) * 0.5;
        if (!pointInPolygon(e, n, ring)) continue;
        // Require the center, all four corners and the edge midpoints to stay
        // inside the roof footprint so props never protrude over roof edges.
        const fitsFootprint = (bw, bd) => {
          const hw = bw / 2;
          const hd = bd / 2;
          const pts = [
            [e, n],
            [e - hw, n - hd], [e + hw, n - hd], [e + hw, n + hd], [e - hw, n + hd],
            [e - hw, n], [e + hw, n], [e, n - hd], [e, n + hd],
          ];
          for (const [pe, pn] of pts) {
            if (!pointInPolygon(pe, pn, ring)) return false;
          }
          return true;
        };
        let box = null;
        if (fitsFootprint(w, d)) {
          box = makeBoxGeometry(e, n, upperTop + 0.15, w, ph, d);
        } else if (fitsFootprint(w * 0.55, d * 0.55)) {
          box = makeBoxGeometry(e, n, upperTop + 0.15, w * 0.55, ph, d * 0.55);
        }
        if (box) {
          const entry = propGroups.get('props');
          if (entry) entry.geometries.push(box);
          else propGroups.set('props', { material: propMat, geometries: [box] });
        }
      }
    }
  }

  function setWorld(world) {
    if (disposed) return;
    clearWorld();
    if (!world || typeof world !== 'object') {
      postfx.reset();
      return;
    }
    const context = detectRegion(world);
    const wallGroups = new Map();
    const roofGroups = new Map();
    const storeGroups = new Map();
    const trimGroups = new Map();
    const propGroups = new Map();

    // Buildings
    for (const building of world.buildings || []) {
      try {
        addBuilding(building, context, wallGroups, roofGroups, storeGroups, trimGroups, propGroups);
      } catch {
        // Skip malformed footprints.
      }
    }

    const wallMeshes = [];
    for (const [key, entry] of wallGroups) {
      const mesh = addMergedMesh({ get: () => entry }, key, entry.material, { castShadow: true, receiveShadow: true });
      if (mesh) wallMeshes.push({ key, mesh });
    }
    for (const [key, entry] of storeGroups) {
      const mesh = addMergedMesh({ get: () => entry }, key, entry.material, { castShadow: true, receiveShadow: true });
      if (mesh) {
        ssrTargets.push(mesh);
        mesh.userData.storefront = true;
      }
    }
    for (const [key, entry] of roofGroups) {
      addMergedMesh({ get: () => entry }, key, entry.material, { castShadow: true, receiveShadow: true });
    }
    for (const [key, entry] of trimGroups) {
      addMergedMesh({ get: () => entry }, key, entry.material, { castShadow: false, receiveShadow: true });
    }
    for (const [key, entry] of propGroups) {
      addMergedMesh({ get: () => entry }, key, entry.material, { castShadow: true, receiveShadow: true });
    }
    for (const { key, mesh } of wallMeshes) {
      if (key.startsWith('wall:office:')) ssrTargets.push(mesh);
    }

    // Parks
    const parkGroups = new Map();
    for (const park of world.parks || []) {
      try {
        const ring = cleanRing(park?.outline);
        if (!ring || ringArea(ring) < MIN_POLYGON_AREA) continue;
        const shape = new THREE.Shape();
        shape.moveTo(ring[0][0], ring[0][1]);
        for (let i = 1; i < ring.length; i++) shape.lineTo(ring[i][0], ring[i][1]);
        shape.closePath();
        const geom = new THREE.ShapeGeometry(shape, 1);
        geom.rotateX(-Math.PI / 2);
        geom.translate(0, 0.035, 0);
        scaleUv(geom, 1 / 5.5, 1 / 5.5);
        const tone = Math.floor(hash01(park?.id ?? ring.length) * 2);
        let entry = parkGroups.get(tone);
        if (!entry) entry = { material: getGrassMaterial(tone), geometries: [] };
        entry.geometries.push(nonIndexedWithNormals(geom));
        parkGroups.set(tone, entry);
      } catch {
        // skip malformed park
      }
    }
    for (const [tone, entry] of parkGroups) {
      const merged = mergeGeometryList(entry.geometries);
      if (!merged) continue;
      const mesh = new THREE.Mesh(merged, entry.material);
      mesh.receiveShadow = true;
      mesh.name = `parks-${tone}`;
      worldRoot.add(mesh);
    }

    // Water polygons
    waterMaterial = getWaterMaterial();
    const waterGeoms = [];
    for (const water of world.water || []) {
      try {
        const ring = cleanRing(water?.outline);
        if (!ring || ringArea(ring) < 4) continue;
        const shape = new THREE.Shape();
        shape.moveTo(ring[0][0], ring[0][1]);
        for (let i = 1; i < ring.length; i++) shape.lineTo(ring[i][0], ring[i][1]);
        shape.closePath();
        const geom = new THREE.ShapeGeometry(shape, 1);
        geom.rotateX(-Math.PI / 2);
        geom.translate(0, 0.028, 0);
        scaleUv(geom, 1 / 9, 1 / 9);
        waterGeoms.push(nonIndexedWithNormals(geom));
      } catch {
        // skip
      }
    }
    if (waterGeoms.length) {
      const merged = mergeGeometryList(waterGeoms);
      if (merged) {
        const mesh = new THREE.Mesh(merged, waterMaterial);
        mesh.name = 'water';
        mesh.receiveShadow = true;
        worldRoot.add(mesh);
        ssrTargets.push(mesh);
      }
    }

    // Roads, sidewalks and markings
    const roadGroups = new Map();
    const sidewalkGeoms = [];
    const laneYellowGeoms = [];
    const laneWhiteGeoms = [];
    waterMaterial = getWaterMaterial();
    const waterwayGeoms = [];

    for (const road of world.roads || []) {
      try {
        const pts = cleanPolyline(road?.points);
        if (!pts) continue;
        const type = String(road?.type || '').toLowerCase();
        const rawWidth = Number(road?.width);
        let width = Number.isFinite(rawWidth) && rawWidth > 0 ? rawWidth : 6;
        if (PEDESTRIAN_ROADS.has(type)) width = clamp(width, 2.5, 9);
        else width = clamp(width, 4.5, 24);
        const half = width / 2;

        if (PEDESTRIAN_ROADS.has(type)) {
          const geom = buildRibbonGeometry(pts, half, 0.10, 0.62, 0.56);
          if (geom) sidewalkGeoms.push(geom);
        } else {
          // Sidewalk ribbon sits underneath and extends 1.5m beyond each curb.
          const sw = buildRibbonGeometry(pts, half + 1.5, 0.065, 0.58, 0.52);
          if (sw) sidewalkGeoms.push(sw);
          const matKey = ROAD_MATERIAL[type] || 'minor';
          const geom = buildRibbonGeometry(pts, half, 0.12, 0.25, 0.25);
          if (geom) {
            let entry = roadGroups.get(matKey);
            if (!entry) entry = { material: getAsphaltMaterial(matKey), geometries: [] };
            entry.geometries.push(geom);
            roadGroups.set(matKey, entry);
          }
          // Centre dashed yellow line and white edge lines on wider streets.
          if (width >= 6.4) {
            const dash = buildDashedRibbon(pts, 0.16, 2.6, 2.8, 0.132, hash01(road?.id) * 4);
            if (dash) laneYellowGeoms.push(dash);
          }
          if (width >= 10.5) {
            for (const side of [-1, 1]) {
              const edge = offsetPolyline(pts, side * (half - 0.55));
              const line = edge ? buildRibbonGeometry(edge, 0.065, 0.132, 1, 1) : null;
              if (line) laneWhiteGeoms.push(line);
            }
          }
        }
      } catch {
        // skip malformed road
      }
    }

    for (const [key, entry] of roadGroups) {
      const mesh = addMergedMesh({ get: () => entry }, key, entry.material, { castShadow: false, receiveShadow: true });
      if (mesh) mesh.renderOrder = 1;
    }
    if (sidewalkGeoms.length) {
      const merged = mergeGeometryList(sidewalkGeoms);
      if (merged) {
        const mesh = new THREE.Mesh(merged, getSidewalkMaterial());
        mesh.receiveShadow = true;
        mesh.name = 'sidewalks';
        worldRoot.add(mesh);
      }
    }
    if (laneYellowGeoms.length) {
      const merged = mergeGeometryList(laneYellowGeoms);
      if (merged) {
        const mesh = new THREE.Mesh(merged, getLaneMaterial(0xd9b34c));
        mesh.name = 'lanes-yellow';
        mesh.receiveShadow = true;
        worldRoot.add(mesh);
      }
    }
    if (laneWhiteGeoms.length) {
      const merged = mergeGeometryList(laneWhiteGeoms);
      if (merged) {
        const mesh = new THREE.Mesh(merged, getLaneMaterial(0xd8d6ce));
        mesh.name = 'lanes-white';
        mesh.receiveShadow = true;
        worldRoot.add(mesh);
      }
    }

    // Waterways as thin reflective ribbons.
    for (const waterway of world.waterways || []) {
      try {
        const pts = cleanPolyline(waterway?.points);
        if (!pts) continue;
        const raw = Number(waterway?.width);
        const width = clamp(Number.isFinite(raw) && raw > 0 ? raw : 8, 1.5, 48);
        const geom = buildRibbonGeometry(pts, width / 2, 0.026, 0.12, 0.12);
        if (geom) {
          const g = nonIndexedWithNormals(geom);
          // Build uv coordinates in world metres for water normal animation.
          const uv = g.getAttribute('uv');
          if (uv) {
            for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 4, uv.getY(i) * 4);
          }
          waterwayGeoms.push(g);
        }
      } catch {
        // skip
      }
    }
    if (waterwayGeoms.length) {
      const merged = mergeGeometryList(waterwayGeoms);
      if (merged) {
        const mesh = new THREE.Mesh(merged, waterMaterial);
        mesh.name = 'waterways';
        mesh.receiveShadow = true;
        worldRoot.add(mesh);
        ssrTargets.push(mesh);
      }
    }

    // Trees (instanced PBR bark + leaf geometry).
    const trees = [];
    const maxTrees = isMobile ? 1000 : MAX_TREES;
    for (const tree of world.trees || []) {
      if (trees.length >= maxTrees) break;
      const e = Number(tree?.x);
      const n = Number(tree?.y);
      if (!Number.isFinite(e) || !Number.isFinite(n)) continue;
      trees.push([e, n]);
    }
    if (trees.length) {
      const count = trees.length;
      const trunkGeom = new THREE.CylinderGeometry(0.13, 0.22, 1, 6, 1, false);
      trunkGeom.translate(0, 0.5, 0);
      const leafGeom = new THREE.IcosahedronGeometry(1, 0);
      const trunks = new THREE.InstancedMesh(trunkGeom, getBarkMaterial(), count);
      const leaves = new THREE.InstancedMesh(leafGeom, getLeafMaterial(), count);
      trunks.name = 'tree-trunks';
      leaves.name = 'tree-leaves';
      trunks.castShadow = true;
      trunks.receiveShadow = true;
      leaves.castShadow = true;
      leaves.receiveShadow = true;
      const matrix = new THREE.Matrix4();
      const position = new THREE.Vector3();
      const quaternion = new THREE.Quaternion();
      const scale = new THREE.Vector3();
      const upAxis = new THREE.Vector3(0, 1, 0);
      const leafColor = new THREE.Color();
      const leafPalette = [0x6f925b, 0x7da565, 0x8aac73, 0x618451, 0x9ab67d];
      for (let i = 0; i < count; i++) {
        const [e, n] = trees[i];
        const totalHeight = 4.2 + hash01(`tree:h:${i}`) * 4.2;
        const trunkHeight = totalHeight * 0.42;
        const trunkWidth = 0.85 + hash01(`tree:t:${i}`) * 0.4;
        const yaw = hash01(`tree:y:${i}`) * Math.PI * 2;
        quaternion.setFromAxisAngle(upAxis, yaw);
        position.set(e, 0, -n);
        scale.set(trunkWidth, trunkHeight, trunkWidth);
        matrix.compose(position, quaternion, scale);
        trunks.setMatrixAt(i, matrix);
        const radius = totalHeight * (0.27 + hash01(`tree:r:${i}`) * 0.06);
        const verticalRadius = radius * 1.12;
        const centerY = Math.max(trunkHeight * 0.92, totalHeight - verticalRadius);
        position.set(e, centerY, -n);
        scale.set(radius, verticalRadius, radius * (0.88 + hash01(`tree:w:${i}`) * 0.24));
        matrix.compose(position, quaternion, scale);
        leaves.setMatrixAt(i, matrix);
        leafColor.setHex(leafPalette[i % leafPalette.length]);
        leaves.setColorAt(i, leafColor);
      }
      trunks.instanceMatrix.needsUpdate = true;
      leaves.instanceMatrix.needsUpdate = true;
      if (leaves.instanceColor) leaves.instanceColor.needsUpdate = true;
      worldRoot.add(trunks, leaves);
    }

    postfx.setSSRSelects(ssrTargets);
    postfx.reset();
    lastSunX = NaN;
    lastSunZ = NaN;
    updateSunTarget();
    shadowDirty = true;
  }

  const lookDir = new THREE.Vector3();
  function updateSunTarget() {
    const snap = 8;
    camera.getWorldDirection(lookDir);
    let lookDist = 55;
    if (lookDir.y < -0.04) {
      lookDist = clamp(camera.position.y / -lookDir.y, 0, 280);
    }
    const focusX = camera.position.x + lookDir.x * lookDist;
    const focusZ = camera.position.z + lookDir.z * lookDist;
    const tx = Math.round(focusX / snap) * snap;
    const tz = Math.round(focusZ / snap) * snap;
    if (tx !== lastSunX || tz !== lastSunZ) {
      lastSunX = tx;
      lastSunZ = tz;
      shadowDirty = true;
    }
    sunTarget.position.set(tx, 0, tz);
    sun.position.set(tx + sunOffset.x, sunOffset.y, tz + sunOffset.z);
    sunTarget.updateMatrixWorld();
  }

  function update(dt, elapsedMs) {
    if (disposed) return;
    if (waterMaterial) {
      const normal = waterMaterial.normalMap;
      if (normal) {
        normal.offset.x = (elapsedMs / 1000) * 0.018;
        normal.offset.y = (elapsedMs / 1000) * 0.011;
      }
    }
    updateSunTarget();
  }

  function render(dt = 0.016, elapsedMs = 0) {
    if (disposed) return;
    const now = performance.now();
    if (lastFrameAt > 0) {
      const frameMs = now - lastFrameAt;
      if (frameMs < 500) {
        perfAccum += frameMs;
        perfFrames++;
      }
    }
    lastFrameAt = now;
    if (perfFrames >= 120) {
      const avg = perfAccum / perfFrames;
      perfAccum = 0;
      perfFrames = 0;
      if (avg > 34 && renderScale > minScale) {
        renderScale = Math.max(minScale, renderScale * 0.86);
        resize(cssWidth, cssHeight);
      }
    }
    if (shadowDirty) {
      renderer.shadowMap.needsUpdate = true;
      shadowDirty = false;
    }
    postfx.render(dt, elapsedMs);
  }

  function dispose() {
    if (disposed) return;
    disposed = true;
    clearWorld();
    groundGeometry.dispose();
    for (const mat of materials.values()) mat.dispose();
    materials.clear();
    textures.dispose();
    postfx.dispose();
    scene.remove(ground, hemisphere, sun, sunTarget, fill);
    sun.dispose?.();
    fill.dispose?.();
    if (envRenderTarget) envRenderTarget.dispose();
    if (envTexture) envTexture.dispose();
    disposePmrem();
    renderer.dispose();
  }

  function resetTemporal() {
    postfx.reset();
  }

  return {
    renderer,
    scene,
    camera,
    resize,
    resetTemporal,
    setWorld,
    clearWorld,
    update,
    render,
    dispose,
    ready,
    get isMobile() {
      return isMobile;
    },
    get renderSize() {
      return { width: renderWidth, height: renderHeight, cssWidth, cssHeight };
    },
    postfx,
  };
}
