// Three.js rendering layer for the street-walk world.
// World coordinates are [east, north] meters and map to three (x = east, y = up, z = -north).
// The scene never moves the camera (src/controls.js owns movement); it only renders data
// handed to setWorld().

import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const SKY_COLOR = 0xcfe3ef;
const FOG_NEAR = 320;
const FOG_FAR = 1500;
const GROUND_SIZE = 2400;
const GROUND_COLOR = 0xd6d3cc;

const PARKS_Y = 0.04;
const WATER_Y = 0.03;
const WATERWAYS_Y = 0.08;
const ROAD_Y_MAJOR = 0.1;
const ROAD_Y_MINOR = 0.12;
const ROAD_Y_FOOT = 0.14;

const PARKS_COLOR = 0x9fbf8d;
const WATER_COLOR = 0x86b6da;
const WATERWAYS_COLOR = 0x7fb4d6;
const WATERWAYS_DEFAULT_WIDTH = 10;
const WATERWAYS_MIN_WIDTH = 2;
const WATERWAYS_MAX_WIDTH = 60;

const ROAD_MAJOR_COLOR = 0x565c63;
const ROAD_SECONDARY_COLOR = 0x6d747b;
const ROAD_MINOR_COLOR = 0x878d94;
const ROAD_SERVICE_COLOR = 0xa29e96;
const ROAD_FOOT_COLOR = 0xbdb5a7;

// Road width is clamped to this range in meters.
const ROAD_MIN_WIDTH = 4;
const ROAD_MAX_WIDTH = 28;

const TRUNK_COLOR = 0x7b6450;
const LEAF_COLORS = [0x6b8f57, 0x7aa065, 0x8aa970, 0x5f814f];
const MAX_TREES = 1500;

const MIN_POLYGON_AREA = 1; // square meters; slivers and degenerate rings are skipped
const MAX_BUILDING_HEIGHT = 380;

const ROAD_STYLES = {
  motorway: { color: ROAD_MAJOR_COLOR, width: 18, y: ROAD_Y_MAJOR },
  motorway_link: { color: ROAD_MAJOR_COLOR, width: 8, y: ROAD_Y_MAJOR },
  trunk: { color: ROAD_MAJOR_COLOR, width: 16, y: ROAD_Y_MAJOR },
  trunk_link: { color: ROAD_MAJOR_COLOR, width: 8, y: ROAD_Y_MAJOR },
  primary: { color: ROAD_MAJOR_COLOR, width: 15, y: ROAD_Y_MAJOR },
  primary_link: { color: ROAD_MAJOR_COLOR, width: 8, y: ROAD_Y_MAJOR },
  secondary: { color: ROAD_SECONDARY_COLOR, width: 13, y: ROAD_Y_MAJOR },
  secondary_link: { color: ROAD_SECONDARY_COLOR, width: 7, y: ROAD_Y_MAJOR },
  tertiary: { color: ROAD_MINOR_COLOR, width: 10, y: ROAD_Y_MINOR },
  tertiary_link: { color: ROAD_MINOR_COLOR, width: 6, y: ROAD_Y_MINOR },
  residential: { color: ROAD_MINOR_COLOR, width: 6, y: ROAD_Y_MINOR },
  unclassified: { color: ROAD_MINOR_COLOR, width: 6, y: ROAD_Y_MINOR },
  living_street: { color: ROAD_SERVICE_COLOR, width: 5, y: ROAD_Y_MINOR },
  service: { color: ROAD_SERVICE_COLOR, width: 4, y: ROAD_Y_MINOR },
  pedestrian: { color: ROAD_FOOT_COLOR, width: 6, y: ROAD_Y_FOOT },
  footway: { color: ROAD_FOOT_COLOR, width: 4, y: ROAD_Y_FOOT },
  path: { color: ROAD_FOOT_COLOR, width: 4, y: ROAD_Y_FOOT },
  steps: { color: ROAD_FOOT_COLOR, width: 4, y: ROAD_Y_FOOT },
  cycleway: { color: ROAD_FOOT_COLOR, width: 4, y: ROAD_Y_FOOT },
  track: { color: ROAD_FOOT_COLOR, width: 4, y: ROAD_Y_FOOT },
  default: { color: ROAD_MINOR_COLOR, width: 6, y: ROAD_Y_MINOR },
};

const BUILDING_COLORS = {
  apartments: 0xf4e4c2, // warm ivory
  house: 0xd68f68, // terracotta
  commercial: 0xd3dde6, // light gray-blue
  office: 0x7e9fbd, // glass steel blue
  hotel: 0xe8caa0,
  school: 0xecd09a,
  hospital: 0xf2ede2,
  church: 0xceb59a,
  industrial: 0xaab2ba,
  unknown: 0xc9bdaa, // warm gray
};

const DEFAULT_BUILDING_HEIGHTS = {
  apartments: 18,
  house: 7,
  commercial: 12,
  office: 28,
  hotel: 30,
  school: 12,
  hospital: 20,
  church: 14,
  industrial: 10,
  unknown: 9,
};

const KIND_ALIASES = {
  apartment: 'apartments',
  residential: 'house',
  detached: 'house',
  dormitory: 'apartments',
  retail: 'commercial',
  supermarket: 'commercial',
  university: 'school',
  college: 'school',
  religious: 'church',
  chapel: 'church',
  warehouse: 'industrial',
  factory: 'industrial',
};

function clamp(value, min, max) {
  return value < min ? min : value > max ? max : value;
}

// FNV-1a string hash mapped to [0, 1), used for deterministic colour/tree variation.
function hash01(text) {
  const s = String(text);
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return ((h >>> 0) % 100000) / 100000;
}

function canonicalKind(rawKind) {
  const key = String(rawKind ?? '').trim().toLowerCase();
  const alias = KIND_ALIASES[key] || key;
  return Object.prototype.hasOwnProperty.call(BUILDING_COLORS, alias) ? alias : 'unknown';
}

function buildingColorPair(kind, bucket) {
  const base = new THREE.Color(BUILDING_COLORS[kind]);
  const hsl = { h: 0, s: 0, l: 0 };
  base.getHSL(hsl, THREE.SRGBColorSpace);
  const lightness = clamp(hsl.l + (bucket - 1) * 0.045, 0.08, 0.97);
  const saturation = clamp(hsl.s + (bucket - 1) * 0.03, 0, 1);
  const wall = new THREE.Color();
  wall.setHSL(hsl.h, saturation, lightness, THREE.SRGBColorSpace);
  const roof = new THREE.Color();
  roof.setHSL(
    hsl.h,
    clamp(hsl.s * 0.55, 0, 1),
    clamp(hsl.l - 0.14 + (bucket - 1) * 0.02, 0.05, 0.9),
    THREE.SRGBColorSpace,
  );
  return { wall, roof };
}

// Clean a polygon ring: drop invalid/duplicate points and a repeated closing point.
function cleanRing(points) {
  if (!Array.isArray(points)) return null;
  const ring = [];
  for (const point of points) {
    if (!Array.isArray(point) || point.length < 2) continue;
    const east = Number(point[0]);
    const north = Number(point[1]);
    if (!Number.isFinite(east) || !Number.isFinite(north)) continue;
    const prev = ring[ring.length - 1];
    if (prev && Math.abs(prev[0] - east) < 1e-4 && Math.abs(prev[1] - north) < 1e-4) continue;
    ring.push([east, north]);
  }
  if (ring.length >= 3) {
    const first = ring[0];
    const last = ring[ring.length - 1];
    if (Math.abs(first[0] - last[0]) < 1e-4 && Math.abs(first[1] - last[1]) < 1e-4) ring.pop();
  }
  return ring.length >= 3 ? ring : null;
}

// Clean a polyline and detect closed loops; returns { pts, closed } or null.
function cleanPolyline(points) {
  if (!Array.isArray(points)) return null;
  const pts = [];
  for (const point of points) {
    if (!Array.isArray(point) || point.length < 2) continue;
    const east = Number(point[0]);
    const north = Number(point[1]);
    if (!Number.isFinite(east) || !Number.isFinite(north)) continue;
    const prev = pts[pts.length - 1];
    if (prev && samePoint(prev, east, north)) continue;
    pts.push([east, north]);
  }
  let closed = false;
  if (pts.length >= 3 && samePoint(pts[0], pts[pts.length - 1][0], pts[pts.length - 1][1])) {
    pts.pop();
    closed = pts.length >= 3;
  }
  if (pts.length < 2) return null;
  return { pts, closed };
}

function samePoint(a, east, north) {
  return Math.abs(a[0] - east) < 1e-3 && Math.abs(a[1] - north) < 1e-3;
}

function ringArea(ring) {
  let area = 0;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    area += ring[j][0] * ring[i][1] - ring[i][0] * ring[j][1];
  }
  return area / 2;
}

function unitDirection(from, to) {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const length = Math.hypot(dx, dy);
  if (length < 1e-6) return null;
  return [dx / length, dy / length];
}

// Build a flat ribbon mesh geometry along a polyline at yLevel (world [east, north] -> three).
function buildRibbonGeometry(polyline, halfWidth, yLevel) {
  if (!polyline || !Array.isArray(polyline.pts)) return null;
  const { pts, closed } = polyline;
  const count = pts.length;
  if (count < 2 || !(halfWidth > 0)) return null;

  const left = new Array(count);
  const right = new Array(count);
  for (let i = 0; i < count; i++) {
    const point = pts[i];
    const prevPoint = i > 0 ? pts[i - 1] : closed ? pts[count - 1] : null;
    const nextPoint = i < count - 1 ? pts[i + 1] : closed ? pts[0] : null;
    const prevDir = prevPoint ? unitDirection(prevPoint, point) : null;
    const nextDir = nextPoint ? unitDirection(point, nextPoint) : null;
    let offsetX = 0;
    let offsetY = 0;
    if (prevDir && nextDir) {
      const n1x = -prevDir[1];
      const n1y = prevDir[0];
      const n2x = -nextDir[1];
      const n2y = nextDir[0];
      let mx = n1x + n2x;
      let my = n1y + n2y;
      const mlen = Math.hypot(mx, my);
      if (mlen < 1e-4) {
        offsetX = n1x;
        offsetY = n1y;
      } else {
        mx /= mlen;
        my /= mlen;
        // Miter join: stretch the offset so the ribbon keeps its width at corners, clamped
        // so very sharp turns do not shoot out long spikes.
        const scale = 1 / Math.max(mx * n1x + my * n1y, 0.35);
        offsetX = mx * scale;
        offsetY = my * scale;
      }
    } else {
      const dir = nextDir || prevDir;
      if (dir) {
        offsetX = -dir[1];
        offsetY = dir[0];
      }
    }
    left[i] = [point[0] + offsetX * halfWidth, point[1] + offsetY * halfWidth];
    right[i] = [point[0] - offsetX * halfWidth, point[1] - offsetY * halfWidth];
  }

  const positions = [];
  // Winding (left, right, left-next) faces +Y in three coordinates for every segment.
  const pushVertex = (v) => positions.push(v[0], yLevel, -v[1]);
  const segments = closed ? count : count - 1;
  for (let i = 0; i < segments; i++) {
    const j = closed ? (i + 1) % count : i + 1;
    const li = left[i];
    const ri = right[i];
    const lj = left[j];
    const rj = right[j];
    pushVertex(li);
    pushVertex(ri);
    pushVertex(lj);
    pushVertex(ri);
    pushVertex(rj);
    pushVertex(lj);
  }
  if (!positions.length) return null;

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  const normals = new Float32Array(positions.length);
  for (let i = 1; i < normals.length; i += 3) normals[i] = 1;
  geometry.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  return geometry;
}

// Copy a vertex range of a non-indexed geometry into a fresh position+normal geometry.
function copyVertexRange(source, range) {
  if (!range || !(range.count > 0)) return null;
  const position = source.getAttribute('position');
  const normal = source.getAttribute('normal');
  if (!position || !normal) return null;
  const start = range.start;
  const end = start + range.count;
  if (start < 0 || end > position.count) return null;
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(
    position.array.slice(start * 3, end * 3),
    3,
  ));
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(
    normal.array.slice(start * 3, end * 3),
    3,
  ));
  const uv = source.getAttribute('uv');
  if (uv) {
    geometry.setAttribute('uv', new THREE.Float32BufferAttribute(
      uv.array.slice(start * 2, end * 2),
      2,
    ));
  }
  return geometry;
}

// Manual concatenation used only if mergeGeometries refuses the inputs.
function concatPositionNormal(geometries) {
  let total = 0;
  let missingNormals = false;
  for (const geometry of geometries) {
    total += geometry.getAttribute('position').count;
    if (!geometry.getAttribute('normal')) missingNormals = true;
  }
  const hasUV = geometries.every((geometry) => geometry.getAttribute('uv'));
  const positions = new Float32Array(total * 3);
  const normals = new Float32Array(total * 3);
  const uvs = hasUV ? new Float32Array(total * 2) : null;
  let vertexOffset = 0;
  for (const geometry of geometries) {
    const position = geometry.getAttribute('position');
    const normal = geometry.getAttribute('normal');
    positions.set(position.array, vertexOffset * 3);
    if (normal && normal.array.length === position.array.length) {
      normals.set(normal.array, vertexOffset * 3);
    }
    if (hasUV) {
      const uv = geometry.getAttribute('uv');
      uvs.set(uv.array, vertexOffset * 2);
    }
    vertexOffset += position.count;
  }
  const merged = new THREE.BufferGeometry();
  merged.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  merged.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  if (hasUV) merged.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  if (missingNormals) merged.computeVertexNormals();
  return merged;
}

// Merge a list of position+normal geometries into one, disposing the sources.
function mergeGeometryList(geometries) {
  if (!geometries.length) return null;
  if (geometries.length === 1) return geometries[0];
  let merged = null;
  try {
    merged = mergeGeometries(geometries, false);
  } catch {
    merged = null;
  }
  if (!merged) merged = concatPositionNormal(geometries);
  for (const geometry of geometries) geometry.dispose();
  return merged;
}

function disposeObject3D(object) {
  object.traverse((node) => {
    if (node.geometry) node.geometry.dispose();
    if (node.isInstancedMesh) node.dispose();
    const material = node.material;
    if (Array.isArray(material)) {
      for (const entry of material) entry.dispose();
    } else if (material) {
      material.dispose();
    }
  });
}

function makeFacadeTexture(renderer) {
  if (typeof document === 'undefined') return null;
  try {
    const size = 128;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');
    if (!ctx) return null;
    // One tile = roughly 4m of wall by 3.3m of floor height.
    ctx.fillStyle = '#f5f2ec';
    ctx.fillRect(0, 0, size, size);
    // Floor slab line
    ctx.fillStyle = '#d8d3ca';
    ctx.fillRect(0, size - 9, size, 6);
    // Window frame
    ctx.fillStyle = '#4c5d70';
    ctx.fillRect(20, 20, 88, 66);
    // Glass with a soft sky reflection
    const glass = ctx.createLinearGradient(0, 23, 0, 83);
    glass.addColorStop(0, '#90a9c2');
    glass.addColorStop(0.45, '#627c97');
    glass.addColorStop(1, '#465a70');
    ctx.fillStyle = glass;
    ctx.fillRect(25, 25, 78, 56);
    // Mullion
    ctx.fillStyle = '#4c5d70';
    ctx.fillRect(62, 25, 4, 56);
    ctx.fillRect(25, 51, 78, 3);
    // Sill highlight
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(20, 86, 88, 3);

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(1 / 4.0, 1 / 3.3);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy?.() || 1);
    return tex;
  } catch {
    return null;
  }
}

export function createStreetScene({ canvas } = {}) {
  if (!canvas) throw new Error('createStreetScene: canvas is required');

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: 'high-performance',
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = false;
  renderer.setPixelRatio(Math.min(globalThis.devicePixelRatio || 1, 2));

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(SKY_COLOR);
  scene.fog = new THREE.Fog(SKY_COLOR, FOG_NEAR, FOG_FAR);

  const camera = new THREE.PerspectiveCamera(60, 1, 0.3, 4000);
  camera.position.set(0, 1.7, 0);
  camera.lookAt(0, 1.7, -1);

  // Lights: hemisphere fill + soft warm sun + a touch of ambient. Shadows stay off for speed.
  const hemisphere = new THREE.HemisphereLight(0xf4f9ff, 0xd8d0c0, 1.1);
  const sun = new THREE.DirectionalLight(0xfff1dd, 1.55);
  sun.position.set(180, 240, 160);
  const ambient = new THREE.AmbientLight(0xffffff, 0.36);
  const fill = new THREE.DirectionalLight(0xdfeaff, 0.38);
  fill.position.set(-160, 110, -140);
  scene.add(hemisphere, sun, sun.target, ambient, fill);

  // Ground: paper-gray concrete plane; fog fades its edge into the sky.
  const groundGeometry = new THREE.PlaneGeometry(GROUND_SIZE, GROUND_SIZE, 1, 1);
  groundGeometry.rotateX(-Math.PI / 2);
  const groundMaterial = new THREE.MeshLambertMaterial({ color: GROUND_COLOR });
  const ground = new THREE.Mesh(groundGeometry, groundMaterial);
  ground.name = 'ground';
  ground.position.y = 0;
  scene.add(ground);

  const worldRoot = new THREE.Group();
  worldRoot.name = 'world';
  scene.add(worldRoot);
  const facadeTexture = makeFacadeTexture(renderer);

  let disposed = false;

  function addMergedMesh(geometries, material) {
    const merged = mergeGeometryList(geometries);
    if (!merged) return;
    const mesh = new THREE.Mesh(merged, material);
    worldRoot.add(mesh);
    return mesh;
  }

  function pushGeometryGroup(map, key, color, geometry) {
    let group = map.get(key);
    if (!group) {
      group = { color, geometries: [] };
      map.set(key, group);
    }
    group.geometries.push(geometry);
  }

  function addFlatPolygons(outlines, yLevel, color) {
    if (!Array.isArray(outlines) || !outlines.length) return;
    const geometries = [];
    for (const item of outlines) {
      try {
        const ring = cleanRing(item?.outline);
        if (!ring || Math.abs(ringArea(ring)) < MIN_POLYGON_AREA) continue;
        const shape = new THREE.Shape();
        shape.moveTo(ring[0][0], ring[0][1]);
        for (let i = 1; i < ring.length; i++) shape.lineTo(ring[i][0], ring[i][1]);
        shape.closePath();
        const geometry = new THREE.ShapeGeometry(shape, 1);
        geometry.rotateX(-Math.PI / 2);
        geometry.translate(0, yLevel, 0);
        geometry.deleteAttribute('uv');
        const flat = geometry.index ? geometry.toNonIndexed() : geometry;
        if (flat !== geometry) geometry.dispose();
        geometries.push(flat);
      } catch {
        // Skip malformed outlines.
      }
    }
    if (!geometries.length) return;
    addMergedMesh(geometries, new THREE.MeshLambertMaterial({ color }));
  }

  function addBuildings(buildings) {
    if (!Array.isArray(buildings) || !buildings.length) return;
    const wallGroups = new Map();
    const roofGroups = new Map();
    const colorPairs = new Map();

    for (const building of buildings) {
      try {
        const ring = cleanRing(building?.outline);
        if (!ring || Math.abs(ringArea(ring)) < MIN_POLYGON_AREA) continue;

        const kind = canonicalKind(building?.kind);
        let height = Number(building?.height);
        if (!Number.isFinite(height) || height <= 0) {
          height = DEFAULT_BUILDING_HEIGHTS[kind] ?? DEFAULT_BUILDING_HEIGHTS.unknown;
        }
        height = Math.min(height, MAX_BUILDING_HEIGHT);
        let minHeight = Number(building?.minHeight);
        if (!Number.isFinite(minHeight) || minHeight < 0) minHeight = 0;
        if (minHeight > height - 1.2) minHeight = Math.max(0, height - 1.2);
        const depth = height - minHeight;
        if (!(depth > 0.5)) continue;

        // Shape lies in XY = (east, north). ExtrudeGeometry runs along +Z, then rotating
        // -PI/2 around X maps (x, y, z) -> (x, z, -y), so extrusion becomes +Y.
        const shape = new THREE.Shape();
        shape.moveTo(ring[0][0], ring[0][1]);
        for (let i = 1; i < ring.length; i++) shape.lineTo(ring[i][0], ring[i][1]);
        shape.closePath();
        const extrude = new THREE.ExtrudeGeometry(shape, {
          depth,
          steps: 1,
          curveSegments: 1,
          bevelEnabled: false,
        });
        extrude.rotateX(-Math.PI / 2);
        extrude.translate(0, minHeight, 0);

        const hash = hash01(`${building?.id ?? ''}:${kind}`);
        const bucket = hash < 0.34 ? 0 : hash < 0.67 ? 1 : 2;
        const pairKey = `${kind}|${bucket}`;
        let pair = colorPairs.get(pairKey);
        if (!pair) {
          pair = buildingColorPair(kind, bucket);
          colorPairs.set(pairKey, pair);
        }

        // ExtrudeGeometry groups: materialIndex 0 = caps (roof/slab), 1 = walls.
        const capRange = extrude.groups.find((g) => g.materialIndex === 0);
        const sideRange = extrude.groups.find((g) => g.materialIndex === 1);
        const capGeometry = capRange ? copyVertexRange(extrude, capRange) : null;
        const sideGeometry = sideRange ? copyVertexRange(extrude, sideRange) : null;
        extrude.dispose();

        if (sideGeometry) pushGeometryGroup(wallGroups, pairKey, pair.wall, sideGeometry);
        if (capGeometry) pushGeometryGroup(roofGroups, `${pairKey}|roof`, pair.roof, capGeometry);
      } catch {
        // Skip malformed or self-intersecting footprints.
      }
    }

    for (const group of wallGroups.values()) {
      addMergedMesh(group.geometries, new THREE.MeshLambertMaterial({
        color: group.color,
        flatShading: true,
        map: facadeTexture || null,
      }));
    }
    for (const group of roofGroups.values()) {
      addMergedMesh(group.geometries, new THREE.MeshLambertMaterial({
        color: group.color,
        flatShading: true,
      }));
    }
  }

  function addRoads(roads) {
    if (!Array.isArray(roads) || !roads.length) return;
    const groups = new Map();
    for (const road of roads) {
      try {
        const type = String(road?.type ?? '').trim().toLowerCase();
        const style = ROAD_STYLES[type] || ROAD_STYLES.default;
        const polyline = cleanPolyline(road?.points);
        if (!polyline) continue;
        const rawWidth = Number(road?.width);
        const width = clamp(
          Number.isFinite(rawWidth) && rawWidth > 0 ? rawWidth : style.width,
          ROAD_MIN_WIDTH,
          ROAD_MAX_WIDTH,
        );
        const geometry = buildRibbonGeometry(polyline, width / 2, style.y);
        if (!geometry) continue;
        pushGeometryGroup(groups, style.color, style.color, geometry);
      } catch {
        // Skip malformed ways.
      }
    }
    for (const group of groups.values()) {
      addMergedMesh(group.geometries, new THREE.MeshLambertMaterial({ color: group.color }));
    }
  }

  function addWaterways(waterways) {
    if (!Array.isArray(waterways) || !waterways.length) return;
    const geometries = [];
    for (const waterway of waterways) {
      try {
        const polyline = cleanPolyline(waterway?.points);
        if (!polyline) continue;
        const rawWidth = Number(waterway?.width);
        const width = clamp(
          Number.isFinite(rawWidth) && rawWidth > 0 ? rawWidth : WATERWAYS_DEFAULT_WIDTH,
          WATERWAYS_MIN_WIDTH,
          WATERWAYS_MAX_WIDTH,
        );
        const geometry = buildRibbonGeometry(polyline, width / 2, WATERWAYS_Y);
        if (geometry) geometries.push(geometry);
      } catch {
        // Skip malformed waterways.
      }
    }
    if (!geometries.length) return;
    addMergedMesh(geometries, new THREE.MeshLambertMaterial({ color: WATERWAYS_COLOR }));
  }

  function addTrees(trees) {
    if (!Array.isArray(trees) || !trees.length) return;
    const spots = [];
    for (const tree of trees) {
      if (spots.length >= MAX_TREES) break;
      const east = Number(tree?.x);
      const north = Number(tree?.y);
      if (!Number.isFinite(east) || !Number.isFinite(north)) continue;
      spots.push([east, north]);
    }
    if (!spots.length) return;

    const count = spots.length;
    const trunkGeometry = new THREE.CylinderGeometry(0.13, 0.2, 1, 5, 1, false);
    trunkGeometry.translate(0, 0.5, 0);
    const leafGeometry = new THREE.IcosahedronGeometry(1, 0);
    const trunkMaterial = new THREE.MeshLambertMaterial({ color: TRUNK_COLOR, flatShading: true });
    const leafMaterial = new THREE.MeshLambertMaterial({ color: 0xffffff, flatShading: true });

    const trunks = new THREE.InstancedMesh(trunkGeometry, trunkMaterial, count);
    const leaves = new THREE.InstancedMesh(leafGeometry, leafMaterial, count);
    trunks.name = 'tree-trunks';
    leaves.name = 'tree-leaves';

    const matrix = new THREE.Matrix4();
    const position = new THREE.Vector3();
    const quaternion = new THREE.Quaternion();
    const scale = new THREE.Vector3();
    const upAxis = new THREE.Vector3(0, 1, 0);
    const leafColor = new THREE.Color();

    for (let i = 0; i < count; i++) {
      const [east, north] = spots[i];
      const totalHeight = 4 + hash01(`tree:h:${i}`) * 4; // 4..8 m
      const trunkHeight = totalHeight * 0.42;
      const trunkWidth = 0.8 + hash01(`tree:t:${i}`) * 0.4;
      const yaw = hash01(`tree:y:${i}`) * Math.PI * 2;

      quaternion.setFromAxisAngle(upAxis, yaw);
      position.set(east, 0, -north);
      scale.set(trunkWidth, trunkHeight, trunkWidth);
      matrix.compose(position, quaternion, scale);
      trunks.setMatrixAt(i, matrix);

      const radius = totalHeight * (0.26 + hash01(`tree:r:${i}`) * 0.06);
      const verticalRadius = radius * 1.1;
      const centerY = Math.max(trunkHeight * 0.92, totalHeight - verticalRadius);
      position.set(east, centerY, -north);
      scale.set(radius, verticalRadius, radius * (0.88 + hash01(`tree:w:${i}`) * 0.24));
      matrix.compose(position, quaternion, scale);
      leaves.setMatrixAt(i, matrix);

      leafColor.setHex(LEAF_COLORS[i % LEAF_COLORS.length]);
      leaves.setColorAt(i, leafColor);
    }
    trunks.instanceMatrix.needsUpdate = true;
    leaves.instanceMatrix.needsUpdate = true;
    if (leaves.instanceColor) leaves.instanceColor.needsUpdate = true;
    worldRoot.add(trunks, leaves);
  }

  function clearWorld() {
    for (const child of [...worldRoot.children]) {
      worldRoot.remove(child);
      disposeObject3D(child);
    }
  }

  function setWorld(world) {
    clearWorld();
    if (disposed) return;
    const data = world && typeof world === 'object' ? world : {};
    try {
      addFlatPolygons(data.parks, PARKS_Y, PARKS_COLOR);
      addFlatPolygons(data.water, WATER_Y, WATER_COLOR);
      addBuildings(data.buildings);
      addWaterways(data.waterways);
      addRoads(data.roads);
      addTrees(data.trees);
    } catch (err) {
      console.warn('scene: partial world build', err);
    }
  }

  function resize(width, height) {
    const w = Math.max(1, Math.floor(Number(width) || canvas.clientWidth || 1));
    const h = Math.max(1, Math.floor(Number(height) || canvas.clientHeight || 1));
    renderer.setPixelRatio(Math.min(globalThis.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  function update(_dt, _elapsedMs) {
    // Camera movement is owned by src/controls.js; main calls renderer.render() after update().
  }

  function dispose() {
    if (disposed) return;
    disposed = true;
    clearWorld();
    groundGeometry.dispose();
    groundMaterial.dispose();
    scene.remove(ground, hemisphere, sun, sun.target, ambient, fill);
    if (facadeTexture) facadeTexture.dispose();
    renderer.dispose();
  }

  const initialWidth = canvas.clientWidth || globalThis.innerWidth || 800;
  const initialHeight = canvas.clientHeight || globalThis.innerHeight || 600;
  camera.aspect = initialWidth / Math.max(1, initialHeight);
  camera.updateProjectionMatrix();
  renderer.setSize(initialWidth, initialHeight, false);

  return {
    renderer,
    scene,
    camera,
    resize,
    setWorld,
    clearWorld,
    update,
    dispose,
  };
}
