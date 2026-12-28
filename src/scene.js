// AAA-style three.js rendering layer for Korea Street Walk.
// World coordinates are [east, north] meters and map to three (x = east, y = up, z = -north).
// The scene owns the renderer, PBR materials, HDRI environment and the cinematic
// post-processing pipeline; src/controls.js owns camera movement.
import * as THREE from 'three';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';
import { createTextureSet, createLabelSignAtlas } from './textures.js';
import { createPostPipeline } from './postfx.js';
import { pointInPolygon } from './geo.js';

const GROUND_SIZE = 2600;
const MAX_TREES = 1500;
const MIN_POLYGON_AREA = 1.5;
const MAX_BUILDING_HEIGHT = 320;

// Floor height / bay width ranges (meters) are sampled deterministically per building.
const STYLE_FLOOR_RANGE = {
  office: [3.4, 4.35],
  commercial: [3.05, 4.3],
  apartment: [2.8, 3.45],
  house: [2.75, 3.55],
  hanok: [2.7, 3.25],
  church: [3.9, 5.2],
  school: [3.35, 4.0],
  industrial: [4.1, 5.4],
};
const STYLE_BAY_RANGE = {
  office: [2.3, 3.2],
  commercial: [2.6, 4.3],
  apartment: [2.8, 3.6],
  house: [2.2, 3.4],
  hanok: [2.0, 2.8],
  church: [3.0, 4.0],
  school: [3.8, 5.2],
  industrial: [3.8, 5.2],
};
// Fallback widths (meters) when a road has no `width` tag.
const ROAD_DEFAULT_WIDTHS = {
  motorway: 16, motorway_link: 8, trunk: 14, trunk_link: 8,
  primary: 12, primary_link: 8, secondary: 10, secondary_link: 7,
  tertiary: 9, tertiary_link: 6, residential: 7, unclassified: 6,
  living_street: 5, service: 5, track: 5, pedestrian: 5,
  footway: 2.5, path: 2, steps: 2, cycleway: 2.5,
};
const KIND_DEFAULT_HEIGHTS = {
  unknown: 9,
  commercial: 12,
  retail: 9,
  office: 18,
  house: 6,
  apartments: 28,
  hotel: 22,
  school: 10,
  hospital: 16,
  church: 10,
  industrial: 8,
  roof: 4,
};

// Muted realistic facade palette (sRGB hex values, converted to linear vertex colors).
const BODY_PALETTE = [
  // Muted brick / clay tones.
  0xa96552, 0x9c5a4b, 0xb56e58, 0x8e4e3f, 0xb47a63,
  0xc07a5a, 0xb58962, 0xc9956b, 0xa4715c, 0x8d6250, 0xb98a70,
  // Warm plaster / stone / cream.
  0xd8c7a8, 0xe2d5bd, 0xc9b89a, 0xd6c2a0, 0xbfae94,
  0xcbb9a1, 0xd7cbb6, 0xb5a48f, 0xc2b19a, 0xe0d4c0,
  // Cool concrete / render / slate.
  0xb9b2a5, 0xa7a29a, 0xcfd2d0, 0x99a1a6, 0x8f969b, 0xe4e2dc, 0xd9dad6,
  0xc4c7c5, 0x9aa0a0, 0x7e878b, 0xb6bbb8, 0xa8a39b,
  // Muted sage / teal / sand accents.
  0xa8b5a2, 0x9eb0b8, 0xb7c2c9, 0xc3b5a9, 0xc9a9a2, 0xd4c6b1, 0xa0aeb1,
  0x8ea3a6, 0x9ba58f, 0xc7b79f, 0x93a0a3,
  // Darker wood / brown greys.
  0x846c58, 0x705d4d, 0x6f6a63, 0x7b6a5c, 0x5f6468,
  // Washed pastels.
  0x7f9fa8, 0x9aa87f, 0xc2a07a, 0xb08974, 0xaba9a0,
].map((h) => new THREE.Color(h));
const GAMCHEON_PALETTE = [
  0x9ec4d8, 0xe7b7b9, 0xb9d6a2, 0xe9d59a, 0xc3b0d4, 0xf0dcc0, 0xa9c7c0, 0xe6a58d,
].map((h) => new THREE.Color(h));
const ROOF_FLAT_PALETTE = [
  0x9a978f, 0x84837c, 0x747a72, 0x5f6e63, 0x6a747c, 0xa39482, 0x8b8275, 0x7c7f7a,
].map((h) => new THREE.Color(h));
const ROOF_TILE_PALETTE = [
  0x454a4e, 0x3c3f42, 0x4f5a62, 0x5a4a42, 0x6e5146, 0x46505a,
].map((h) => new THREE.Color(h));
const TRIM_PALETTE = [
  0xd8d2c6, 0xc7c0b2, 0xb7b0a2, 0xcfc8bb, 0x9fa4a6, 0xdedbd4, 0x8f8a80,
].map((h) => new THREE.Color(h));
const STORE_TINT_PALETTE = [
  0xffffff, 0xf0ece4, 0xe2e0da, 0xd8cbb8, 0xccd2d5, 0xe3d3c4, 0xc3ccc6, 0xcfc0b8,
].map((h) => new THREE.Color(h));
const TANK_PALETTE = [0xd9a441, 0xc9cac5, 0x5b84a3, 0xe6e1d4, 0xb86b3c, 0x8a9a7c].map((h) => new THREE.Color(h));
const AC_PALETTE = [0xe2e1dc, 0xcfd1cf, 0xb9bec2, 0xe8e4d8].map((h) => new THREE.Color(h));
const PENTHOUSE_PALETTE = [0xb9b4a8, 0xa6a29a, 0xc7c0b2, 0x8e9194].map((h) => new THREE.Color(h));
const AWNING_PALETTE = [
  0x7a3b33, 0x2f5a45, 0x385a72, 0xb8933a, 0x8c8378, 0x5e6e63, 0x9c4f3f, 0x3f5e7a, 0x6b6f72,
].map((h) => new THREE.Color(h));
const BALCONY_PALETTE = [
  0xd6d0c3, 0xc2bcb0, 0xb6b1a6, 0xd9d3c8, 0x9e9a91, 0xcfc7b6,
].map((h) => new THREE.Color(h));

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
const ADMIN_LABEL_KINDS = new Set([
  'quarter', 'neighbourhood', 'neighborhood', 'suburb', 'city', 'town', 'village', 'hamlet',
  'locality', 'isolated_dwelling', 'road', 'street', 'residential', 'pedestrian_street', 'footway',
]);

const SUN_DIRECTION = new THREE.Vector3(0.42, 0.8, 0.34).normalize();

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

function pickColor(palette, r) {
  const i = clamp(Math.floor(r * palette.length), 0, palette.length - 1);
  return palette[i];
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

function colorizeGeometry(geometry, color, atlas = null) {
  const g = geometry.index ? geometry.toNonIndexed() : geometry;
  if (g !== geometry) geometry.dispose();
  const count = g.getAttribute('position').count;
  const col = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    col[i * 3] = color.r;
    col[i * 3 + 1] = color.g;
    col[i * 3 + 2] = color.b;
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  if (atlas) {
    const aa = new Float32Array(count * 4);
    for (let i = 0; i < count; i++) {
      aa[i * 4] = atlas[0];
      aa[i * 4 + 1] = atlas[1];
      aa[i * 4 + 2] = atlas[2];
      aa[i * 4 + 3] = atlas[3];
    }
    g.setAttribute('aAtlas', new THREE.BufferAttribute(aa, 4));
  } else if (g.getAttribute('aAtlas')) {
    g.deleteAttribute('aAtlas');
  }
  return g;
}

const ATTR_SIZES = { position: 3, normal: 3, uv: 2, color: 3, aAtlas: 4 };
function mergeGeometryList(geometries) {
  if (!geometries.length) return null;
  const list = [];
  let total = 0;
  for (const g of geometries) {
    if (!g) continue;
    const ng = g.index ? g.toNonIndexed() : g;
    if (ng !== g) g.dispose();
    list.push(ng);
    total += ng.getAttribute('position').count;
  }
  if (!list.length || total === 0) {
    for (const g of list) g.dispose();
    return null;
  }
  const first = list[0];
  const attrNames = ['position', 'normal', 'uv', 'color', 'aAtlas'].filter((n) => first.getAttribute(n));
  const merged = new THREE.BufferGeometry();
  for (const name of attrNames) {
    const size = ATTR_SIZES[name];
    const arr = new Float32Array(total * size);
    const defaults = name === 'color' ? [1, 1, 1] : name === 'aAtlas' ? [0, 0, 1, 1] : name === 'normal' ? [0, 1, 0] : [0, 0];
    let offset = 0;
    for (const g of list) {
      const count = g.getAttribute('position').count;
      const src = g.getAttribute(name);
      if (src && src.array.length === count * size) {
        arr.set(src.array, offset * size);
      } else if (src) {
        for (let i = 0; i < count; i++) {
          for (let k = 0; k < size; k++) {
            arr[(offset + i) * size + k] = src.array[i * src.itemSize + k] ?? defaults[k];
          }
        }
      } else {
        for (let i = 0; i < count; i++) {
          for (let k = 0; k < size; k++) arr[(offset + i) * size + k] = defaults[k];
        }
      }
      offset += count;
    }
    merged.setAttribute(name, new THREE.BufferAttribute(arr, size));
  }
  for (const g of list) g.dispose();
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
  const hongdae = /홍대/.test(name) || near(37.5563, 126.9236, 0.04);
  const myeongdong = /명동/.test(name) || near(37.5636, 126.985, 0.03);
  return {
    hanok: /전주|한옥|hanok/i.test(name) || near(35.8159, 127.153),
    gamcheon: /감천/.test(name) || near(35.0975, 129.0105),
    hongdae,
    myeongdong,
  };
}

// Parse an OSM/CSS colour value into a linear THREE.Color; returns null when
// the tag is missing or unrecognised so callers can fall back to the palette.
function parseColorValue(value) {
  if (value == null) return null;
  let raw = Array.isArray(value) ? value[0] : value;
  if (raw == null) return null;
  raw = String(raw).split(/[;]/)[0].trim();
  if (!raw) return null;
  const lower = raw.toLowerCase();
  const isFunc = /^(#|rgb\(|rgba\(|hsl\(|hsla\()/.test(lower);
  const named = THREE.Color.NAMES && THREE.Color.NAMES[lower];
  if (!isFunc && !named) return null;
  const c = new THREE.Color();
  try {
    c.setStyle(raw);
  } catch {
    return null;
  }
  if (!Number.isFinite(c.r) || !Number.isFinite(c.g) || !Number.isFinite(c.b)) return null;
  return c;
}

// Normalise a building.material tag to one of the facade families.
function parseMaterialWord(value) {
  if (value == null) return '';
  const raw = Array.isArray(value) ? value.join(';') : String(value);
  const s = raw.toLowerCase();
  if (!s.trim()) return '';
  if (/glass|glazing|window/.test(s)) return 'glass';
  if (/metal|steel|alumin|zinc|tin/.test(s)) return 'metal';
  if (/brick/.test(s)) return 'brick';
  if (/stone|granite|marble|slate|rock|masonry/.test(s)) return 'stone';
  if (/wood|timber|log|bamboo/.test(s)) return 'wood';
  if (/tile|ceramic/.test(s)) return 'tile';
  if (/stucco|plaster|render|mud|adobe|daub/.test(s)) return 'stucco';
  if (/concrete|cement/.test(s)) return 'concrete';
  return '';
}

// Which facade atlas cell best matches a material tag for each style.
const MATERIAL_CELL_VARIANTS = {
  brick: { commercial: [0], house: [0, 3], apartment: [2], office: [3], church: [1], hanok: [0], school: [1], industrial: [1] },
  tile: { commercial: [1], house: [1], apartment: [2], office: [1], church: [1], hanok: [0], school: [1], industrial: [1] },
  stucco: { commercial: [2], house: [1], apartment: [0, 3], office: [1], church: [1], hanok: [0], school: [1], industrial: [1] },
  concrete: { commercial: [2], house: [1], apartment: [1, 3], office: [1], church: [1], hanok: [0], school: [1], industrial: [0] },
  glass: { commercial: [3], house: [1], apartment: [2], office: [0, 2], church: [1], hanok: [0], school: [0], industrial: [0] },
  metal: { commercial: [3], house: [1], apartment: [2], office: [2], church: [1], hanok: [0], school: [0], industrial: [0] },
  stone: { commercial: [2], house: [2], apartment: [1], office: [3], church: [2], hanok: [0], school: [1], industrial: [0] },
  wood: { commercial: [2], house: [3], apartment: [0], office: [1], church: [1], school: [1], hanok: [0, 3], industrial: [1] },
};

function parseRoofShape(value) {
  if (value == null) return '';
  const raw = Array.isArray(value) ? value.join(' ') : String(value);
  const s = raw.toLowerCase();
  if (!s.trim()) return '';
  if (/sawtooth/.test(s)) return 'sawtooth';
  if (/gambrel|gable|gabled/.test(s)) return 'gable';
  if (/skillion|shed|lean[-_ ]?to|mono[-_ ]?pitch/.test(s)) return 'shed';
  if (/hipped|hip|pyramid|mansard|conical|dome|onion/.test(s)) return 'hip';
  if (/flat|terrace/.test(s)) return 'flat';
  return '';
}

function parseSidewalkSides(road) {
  const raw = road?.sidewalk;
  const tag = String(Array.isArray(raw) ? raw[0] ?? '' : raw ?? '').trim().toLowerCase();
  if (tag === 'no' || tag === 'none' || tag === 'false' || tag === '0') return [];
  if (tag === 'left') return [-1];
  if (tag === 'right') return [1];
  // both / yes / separate / missing: build on both sides.
  return [-1, 1];
}

function pickFloors(r, weights) {
  let acc = 0;
  for (let i = 0; i < weights.length; i++) {
    acc += weights[i];
    if (r <= acc) return i + 1;
  }
  return weights.length;
}

function classifyBuilding(building, ring, context, hash, cx, cy) {
  const rawKind = String(building?.kind || 'unknown').toLowerCase();
  const key = `${building?.id ?? ''}:${building?.kind ?? ''}`;
  const r = (salt) => hash01(`${key}:${salt}`);
  let kind = rawKind;
  let height = Number(building?.height);
  const hasHeight = Number.isFinite(height) && height > 0;
  const kindDefault = KIND_DEFAULT_HEIGHTS[kind] ?? -1;
  const defaultish = !hasHeight || (kindDefault > 0 && Math.abs(height - kindDefault) < 0.05);
  const area = ringArea(ring);
  const major = context.nearMajor ? context.nearMajor(cx, cy, 16) : false;

  if (kind === 'unknown') {
    if (context.hongdae) {
      if (major) {
        const a = area;
        const k = r('hk');
        if (a >= 260 && k > 0.78) kind = r('hk2') > 0.35 ? 'office' : 'apartments';
        else if (k > 0.965) kind = 'hotel';
        else if (a < 70 && k > 0.86) kind = 'house';
        else kind = r('hk3') > 0.28 ? 'commercial' : 'retail';
      } else {
        const k = r('hk');
        if (area < 42) {
          kind = k < 0.48 ? 'house' : k < 0.78 ? 'commercial' : k < 0.90 ? 'hanok' : k < 0.96 ? 'industrial' : 'commercial';
        } else if (area < 120) {
          kind = k < 0.42 ? 'house' : k < 0.74 ? 'commercial' : k < 0.83 ? 'retail' : k < 0.91 ? 'hanok' : k < 0.96 ? 'industrial' : k < 0.985 ? 'office' : 'apartments';
        } else if (area < 280) {
          kind = k < 0.52 ? 'commercial' : k < 0.70 ? 'house' : k < 0.83 ? 'office' : k < 0.93 ? 'apartments' : k < 0.975 ? 'retail' : 'industrial';
        } else {
          kind = k < 0.45 ? 'commercial' : k < 0.68 ? 'office' : k < 0.92 ? 'apartments' : 'industrial';
        }
      }
    } else if (context.myeongdong) {
      if (major) {
        const k = r('mk');
        if (area >= 320 && k > 0.8) kind = 'office';
        else if (k > 0.96) kind = 'hotel';
        else kind = r('mk2') > 0.3 ? 'commercial' : 'retail';
      } else {
        const k = r('mk');
        if (area < 60) kind = k < 0.42 ? 'house' : k < 0.72 ? 'commercial' : k < 0.84 ? 'hanok' : k < 0.92 ? 'industrial' : 'retail';
        else if (area < 220) kind = k < 0.5 ? 'commercial' : k < 0.68 ? 'house' : k < 0.82 ? 'office' : k < 0.92 ? 'apartments' : 'retail';
        else kind = k < 0.55 ? 'commercial' : k < 0.78 ? 'office' : k < 0.95 ? 'apartments' : 'industrial';
      }
    } else {
      const k = r('uk');
      if (area < 55) {
        kind = k < 0.48 ? 'house' : k < 0.86 ? 'commercial' : k < 0.94 ? 'hanok' : 'industrial';
      } else if (area < 160) {
        kind = k < 0.42 ? 'house' : k < 0.80 ? 'commercial' : k < 0.90 ? 'office' : k < 0.96 ? 'apartments' : 'industrial';
      } else if (area < 420) {
        kind = k < 0.60 ? 'commercial' : k < 0.76 ? 'office' : k < 0.9 ? 'apartments' : 'industrial';
      } else if (area < 1000) {
        kind = k < 0.45 ? 'office' : k < 0.78 ? 'apartments' : k < 0.92 ? 'commercial' : 'industrial';
      } else {
        kind = k < 0.5 ? 'apartments' : 'office';
      }
    }
  } else if (context.hongdae) {
    if (kind === 'roof') kind = r('rk') < 0.6 ? 'commercial' : 'house';
    else if (kind === 'commercial' && !major && area < 85 && r('rc') < 0.32) kind = 'house';
  }

  let style;
  switch (kind) {
    case 'office': style = 'office'; break;
    case 'apartments': style = 'apartment'; break;
    case 'hotel': style = height > 28 ? 'office' : 'commercial'; break;
    case 'commercial':
    case 'retail':
    case 'roof': style = 'commercial'; break;
    case 'house': style = context.hanok && area < 240 ? 'hanok' : 'house'; break;
    case 'church': style = 'church'; break;
    case 'school':
    case 'hospital': style = 'school'; break;
    case 'industrial': style = 'industrial'; break;
    default: style = 'commercial';
  }
  if (context.hongdae && kind === 'house' && r('hkh') < 0.12) style = 'hanok';

  const floorRange = STYLE_FLOOR_RANGE[style] || [3.0, 3.6];
  const bayRange = STYLE_BAY_RANGE[style] || [2.4, 3.6];
  let floorHeight = floorRange[0] + r('fh') * (floorRange[1] - floorRange[0]);
  const bayWidth = bayRange[0] + r('bw') * (bayRange[1] - bayRange[0]);

  if (defaultish) {
    const dense = context.hongdae || context.myeongdong;
    if (context.hongdae) {
      let floors = 2;
      switch (kind) {
        case 'commercial':
        case 'retail':
          if (major) {
            floors = pickFloors(r('fl'), [0.18, 0.36, 0.28, 0.18]); // 2-5 stories
            floorHeight = 3.35 + r('fh2') * 0.85;
          } else {
            const k = r('fl');
            if (area < 55) floors = k < 0.35 ? 1 : 2;
            else if (area < 180) floors = k < 0.18 ? 1 : k < 0.68 ? 2 : 3;
            else floors = k < 0.12 ? 1 : k < 0.5 ? 2 : k < 0.84 ? 3 : 4;
            floorHeight = 3.05 + r('fh2') * 0.9;
          }
          if (kind === 'retail') { floors = Math.min(floors, 3); }
          break;
        case 'house':
          floors = pickFloors(r('fl'), [0.24, 0.49, 0.27]);
          floorHeight = 2.85 + r('fh2') * 0.55;
          break;
        case 'hanok':
          floors = r('fl') < 0.14 ? 2 : 1;
          floorHeight = 2.75 + r('fh2') * 0.45;
          break;
        case 'office':
          floors = major ? pickFloors(r('fl'), [0.18, 0.28, 0.28, 0.18, 0.08]) + 4 : pickFloors(r('fl'), [0.35, 0.35, 0.2, 0.1]) + 2;
          floorHeight = 3.55 + r('fh2') * 0.45;
          break;
        case 'apartments':
          floors = major ? 8 + Math.floor(r('fl') * 7) : 4 + Math.floor(r('fl') * 6);
          floorHeight = 2.9 + r('fh2') * 0.25;
          break;
        case 'hotel':
          floors = 4 + Math.floor(r('fl') * 5);
          floorHeight = 3.3 + r('fh2') * 0.4;
          break;
        case 'industrial':
          floors = r('fl') < 0.75 ? 1 : 2;
          floorHeight = 4.5 + r('fh2') * 0.9;
          break;
        case 'church':
          floors = r('fl') < 0.8 ? 1 : 2;
          floorHeight = 4.2 + r('fh2') * 0.8;
          break;
        case 'school':
        case 'hospital':
          floors = 2 + Math.floor(r('fl') * 3);
          floorHeight = 3.5 + r('fh2') * 0.35;
          break;
        default:
          floors = 2 + Math.floor(r('fl') * 2);
      }
      height = floors * floorHeight;
    } else if (dense) {
      let floors = 3;
      if (kind === 'commercial' || kind === 'retail') {
        floors = major ? pickFloors(r('fl'), [0.2, 0.33, 0.27, 0.14, 0.06]) + 1 : 2 + Math.floor(r('fl') * 4);
        floorHeight = 3.25 + r('fh2') * 0.75;
      } else if (kind === 'house') {
        floors = 1 + Math.floor(r('fl') * 3);
        floorHeight = 2.85 + r('fh2') * 0.55;
      } else if (kind === 'hanok') {
        floors = 1;
        floorHeight = 2.75 + r('fh2') * 0.4;
      } else if (kind === 'office') {
        floors = 4 + Math.floor(r('fl') * 6);
        floorHeight = 3.55 + r('fh2') * 0.45;
      } else if (kind === 'apartments') {
        floors = 5 + Math.floor(r('fl') * 9);
        floorHeight = 2.9 + r('fh2') * 0.25;
      } else if (kind === 'hotel') {
        floors = 4 + Math.floor(r('fl') * 7);
        floorHeight = 3.3 + r('fh2') * 0.4;
      } else if (kind === 'industrial') {
        floors = r('fl') < 0.7 ? 1 : 2;
        floorHeight = 4.4 + r('fh2') * 0.9;
      } else {
        floors = 2 + Math.floor(r('fl') * 3);
      }
      height = floors * floorHeight;
    } else {
      let floors = 3;
      if (kind === 'commercial' || kind === 'retail') {
        floors = 2 + Math.floor(r('fl') * (area > 300 ? 5 : 4));
        floorHeight = 3.2 + r('fh2') * 0.75;
      } else if (kind === 'house') {
        floors = 1 + Math.floor(r('fl') * 3);
        floorHeight = 2.85 + r('fh2') * 0.5;
      } else if (kind === 'hanok') {
        floors = 1;
        floorHeight = 2.75 + r('fh2') * 0.4;
      } else if (kind === 'office') {
        floors = 4 + Math.floor(r('fl') * 8);
        floorHeight = 3.55 + r('fh2') * 0.45;
      } else if (kind === 'apartments') {
        floors = 5 + Math.floor(r('fl') * 10);
        floorHeight = 2.9 + r('fh2') * 0.25;
      } else if (kind === 'hotel') {
        floors = 4 + Math.floor(r('fl') * 7);
        floorHeight = 3.3 + r('fh2') * 0.4;
      } else if (kind === 'industrial') {
        floors = r('fl') < 0.72 ? 1 : 2;
        floorHeight = 4.4 + r('fh2') * 0.9;
      } else if (kind === 'church') {
        floors = r('fl') < 0.8 ? 1 : 2;
        floorHeight = 4.2 + r('fh2') * 0.8;
      } else if (kind === 'school' || kind === 'hospital') {
        floors = 2 + Math.floor(r('fl') * 4);
        floorHeight = 3.5 + r('fh2') * 0.35;
      } else {
        floors = 2 + Math.floor(r('fl') * 3);
      }
      height = floors * floorHeight;
    }
  }

  height = clamp(height, 3, MAX_BUILDING_HEIGHT);
  let minHeight = Number(building?.minHeight);
  if (!Number.isFinite(minHeight) || minHeight < 0) minHeight = 0;
  if (minHeight > height - 1.4) minHeight = Math.max(0, height - 1.4);
  if (!(height - minHeight > 0.6)) return null;

  return {
    kind, style, height, minHeight, area, hash,
    floorHeight, bayWidth, defaultish,
    key,
  };
}

const MITER_MIN_DOT = 0.4;
const MITER_MAX_SCALE = 2.5;

// Per-vertex miter offset vectors for a polyline. Interior vertices use the
// bisector normal scaled by 1/cos(theta/2), so offset edges stay `offset`
// meters from each incident segment instead of shrinking at corners.
function miterOffsets(pts, offset) {
  const n = pts.length;
  const out = new Array(n);
  const segNormals = new Array(n - 1);
  for (let i = 0; i < n - 1; i++) {
    const de = pts[i + 1][0] - pts[i][0];
    const dn = pts[i + 1][1] - pts[i][1];
    const len = Math.hypot(de, dn);
    segNormals[i] = len > 1e-6 ? [dn / len, -de / len] : null;
  }
  for (let i = 0; i < n; i++) {
    let n0 = null;
    let n1 = null;
    for (let k = i - 1; k >= 0; k--) {
      if (segNormals[k]) {
        n0 = segNormals[k];
        break;
      }
    }
    for (let k = i; k < n - 1; k++) {
      if (segNormals[k]) {
        n1 = segNormals[k];
        break;
      }
    }
    if (!n0 && !n1) {
      out[i] = [0, 0];
      continue;
    }
    if (!n0) {
      out[i] = [n1[0] * offset, n1[1] * offset];
      continue;
    }
    if (!n1) {
      out[i] = [n0[0] * offset, n0[1] * offset];
      continue;
    }
    // Bisector of the two segment normals.
    let be = n0[0] + n1[0];
    let bn = n0[1] + n1[1];
    const bl = Math.hypot(be, bn);
    if (!(bl > 1e-4)) {
      // Near-180 degree reversal: fall back to the incoming segment normal.
      out[i] = [n0[0] * offset, n0[1] * offset];
      continue;
    }
    be /= bl;
    bn /= bl;
    const dot = Math.max(be * n0[0] + bn * n0[1], MITER_MIN_DOT);
    const scale = Math.min(1 / dot, MITER_MAX_SCALE);
    out[i] = [be * offset * scale, bn * offset * scale];
  }
  return out;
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
  const leftOff = miterOffsets(pts, halfWidth);
  const rightOff = miterOffsets(pts, -halfWidth);

  for (let i = 0; i < n; i++) {
    const p = pts[i];
    if (i > 0) dist[i] = dist[i - 1] + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]);
    left[i] = [p[0] + leftOff[i][0], p[1] + leftOff[i][1]];
    right[i] = [p[0] + rightOff[i][0], p[1] + rightOff[i][1]];
  }

  for (let i = 0; i < n - 1; i++) {
    const L0 = left[i], R0 = right[i], L1 = left[i + 1], R1 = right[i + 1];
    if (!L0 || !R0 || !L1 || !R1) continue;
    const u0 = 0;
    const u1 = 2 * halfWidth * uScale;
    const v0 = (dist[i] + startOffset) * vScale;
    const v1 = (dist[i + 1] + startOffset) * vScale;
    const verts = [
      [L0, u0, v0], [R1, u1, v1], [R0, u1, v0],
      [L0, u0, v0], [L1, u0, v1], [R1, u1, v1],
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
  const offs = miterOffsets(pts, offset);
  const out = [];
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    out.push([p[0] + offs[i][0], p[1] + offs[i][1]]);
  }
  return out.length >= 2 ? out : null;
}

function polylineStartDistance(pts, point) {
  let total = 0;
  let best = Infinity;
  let bestDist = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i];
    const b = pts[i + 1];
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const len2 = dx * dx + dy * dy;
    if (len2 < 1e-12) continue;
    const len = Math.sqrt(len2);
    const t = clamp(((point[0] - a[0]) * dx + (point[1] - a[1]) * dy) / len2, 0, 1);
    const x = a[0] + dx * t;
    const y = a[1] + dy * t;
    const d = Math.hypot(point[0] - x, point[1] - y);
    if (d < best) {
      best = d;
      bestDist = total + len * t;
    }
    total += len;
  }
  return bestDist;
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
    const a = pts[i];
    const b = pts[i + 1];
    let segLen = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (segLen < 1e-5) continue;
    let sx = a[0], sy = a[1];
    const dirE = (b[0] - a[0]) / segLen;
    const dirN = (b[1] - a[1]) / segLen;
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
        for (const pt of [L0, R1, R0, L0, L1, R1]) {
          positions.push(pt[0], y, -pt[1]);
          uvs.push(0, 0);
        }
      }
      sx = ex; sy = ey;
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

// Builds a vertical curb face along an edge polyline that is already offset
// sideSign*halfWidth from the road centerline. Winding is oriented to match the
// face normal (toward the road center) for both sides.
function buildCurbEdgeGeometry(edgePoints, y0, y1, sideSign) {
  const pts = cleanPolyline(edgePoints);
  if (!pts) return null;
  const positions = [];
  const normals = [];
  const uvs = [];
  let dist = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1];
    const segLen = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (segLen < 1e-4) continue;
    const de = (b[0] - a[0]) / segLen;
    const dn = (b[1] - a[1]) / segLen;
    // Face normal points from the offset edge back toward the road center.
    const fE = -dn * sideSign;
    const fN = de * sideSign;
    const nx = fE;
    const nz = -fN;
    const u0 = dist * 0.58;
    const u1 = (dist + segLen) * 0.58;
    const A = [a[0], y0, -a[1], u0, 0];
    const B = [b[0], y0, -b[1], u1, 0];
    const C = [b[0], y1, -b[1], u1, 0.09];
    const D = [a[0], y1, -a[1], u0, 0.09];
    // Winding of (A,B,C) in three coords has horizontal direction (dn, de),
    // so flip when the desired face normal points the other way.
    const flip = dn * nx + de * nz < 0;
    const tris = flip ? [[A, C, B], [A, D, C]] : [[A, B, C], [A, C, D]];
    for (const tri of tris) {
      for (const v of tri) {
        positions.push(v[0], v[1], v[2]);
        normals.push(nx, 0, nz);
        uvs.push(v[3], v[4]);
      }
    }
    dist += segLen;
  }
  if (!positions.length) return null;
  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  return geom;
}

function pointToSegment(px, py, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay;
  const len2 = dx * dx + dy * dy;
  if (len2 < 1e-9) return { dist: Math.hypot(px - ax, py - ay), x: ax, y: ay };
  const t = clamp(((px - ax) * dx + (py - ay) * dy) / len2, 0, 1);
  const x = ax + dx * t, y = ay + dy * t;
  return { dist: Math.hypot(px - x, py - y), x, y };
}

function pointToRingBoundaryDistance(px, py, ring) {
  let best = Infinity;
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i];
    const b = ring[(i + 1) % ring.length];
    const d = pointToSegment(px, py, a[0], a[1], b[0], b[1]).dist;
    if (d < best) best = d;
  }
  return best;
}

// Clips a polyline into contiguous runs whose points satisfy isSafe(e, n),
// dropping the first/last endTrim meters. Original vertices are preserved.
function clipPolylineRuns(points, isSafe, endTrim = 0, step = 2.0) {
  const pts = cleanPolyline(points);
  if (!pts) return [];
  let total = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    total += Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
  }
  if (!(total > 1e-4)) return [];
  const runs = [];
  let run = [];
  let dist = 0;
  const flush = () => {
    if (run.length >= 2) runs.push(run);
    run = [];
  };
  const pushPoint = (e, n, d) => {
    if (d < endTrim || d > total - endTrim || !isSafe(e, n)) {
      flush();
      return;
    }
    const last = run[run.length - 1];
    if (last && Math.abs(last[0] - e) < 1e-5 && Math.abs(last[1] - n) < 1e-5) return;
    run.push([e, n]);
  };
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (len < 1e-4) continue;
    const de = (b[0] - a[0]) / len;
    const dn = (b[1] - a[1]) / len;
    const steps = Math.max(1, Math.ceil(len / step));
    for (let k = 0; k <= steps; k++) {
      const f = k / steps;
      pushPoint(a[0] + de * len * f, a[1] + dn * len * f, dist + len * f);
    }
    dist += len;
  }
  flush();
  return runs;
}

function sampleAlong(points, step, phase = 0) {
  const pts = cleanPolyline(points);
  if (!pts) return [];
  const out = [];
  let carry = phase;
  let total = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1];
    const segLen = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (segLen < 1e-4) continue;
    const de = (b[0] - a[0]) / segLen;
    const dn = (b[1] - a[1]) / segLen;
    let s = carry;
    while (s <= segLen) {
      out.push({ e: a[0] + de * s, n: a[1] + dn * s, de, dn, dist: total + s });
      s += step;
    }
    carry = s - segLen;
    total += segLen;
  }
  return out;
}

function pushGroundQuad(builder, a, b, c, d, y, color = null, uvScale = 0.25) {
  // a,b,c,d are [east, north] corners; ensure triangles face +Y.
  const P = [a, b, c, d].map((p) => [p[0], y, -p[1]]);
  const tris = [[0, 1, 2], [0, 2, 3]];
  for (let ti = 0; ti < 2; ti++) {
    let [i0, i1, i2] = tris[ti];
    const p0 = P[i0], p1 = P[i1], p2 = P[i2];
    const ux = p1[0] - p0[0], uy = p1[1] - p0[1], uz = p1[2] - p0[2];
    const vx = p2[0] - p0[0], vy = p2[1] - p0[1], vz = p2[2] - p0[2];
    const ny = uz * vx - ux * vz;
    if (ny < 0) { const tmp = i1; i1 = i2; i2 = tmp; }
    for (const idx of [i0, i1, i2]) {
      const p = P[idx];
      builder.positions.push(p[0], p[1], p[2]);
      builder.normals.push(0, 1, 0);
      builder.uvs.push(p[0] * uvScale, -p[2] * uvScale);
      if (color && builder.colors) builder.colors.push(color.r, color.g, color.b);
    }
  }
}

function groundQuadsGeometry(quads, y, uvScale = 0.25) {
  if (!quads.length) return null;
  const builder = { positions: [], normals: [], uvs: [] };
  for (const q of quads) pushGroundQuad(builder, q[0], q[1], q[2], q[3], y, null, uvScale);
  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(builder.positions, 3));
  geom.setAttribute('normal', new THREE.Float32BufferAttribute(builder.normals, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(builder.uvs, 2));
  return geom;
}

function coloredGroundQuadsGeometry(patches) {
  if (!patches.length) return null;
  const builder = { positions: [], normals: [], uvs: [], colors: [] };
  for (const p of patches) pushGroundQuad(builder, p.corners[0], p.corners[1], p.corners[2], p.corners[3], p.y, p.color, 0.26);
  if (!builder.positions.length) return null;
  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(builder.positions, 3));
  geom.setAttribute('normal', new THREE.Float32BufferAttribute(builder.normals, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(builder.uvs, 2));
  geom.setAttribute('color', new THREE.Float32BufferAttribute(builder.colors, 3));
  return geom;
}

function makeBoxGeometry(centerE, centerN, yBase, w, h, d) {
  const g = new THREE.BoxGeometry(w, h, d);
  g.translate(centerE, yBase + h / 2, -centerN);
  return g;
}

function makeBoxRotated(centerE, centerN, yCenter, w, h, d, rotY = 0) {
  const g = new THREE.BoxGeometry(w, h, d);
  if (rotY) g.rotateY(rotY);
  g.translate(centerE, yCenter, -centerN);
  return g;
}

function makeCylinderGeometry(centerE, centerN, yBase, rTop, rBottom, h, segs = 8) {
  const g = new THREE.CylinderGeometry(rTop, rBottom, h, segs, 1, false);
  g.translate(centerE, yBase + h / 2, -centerN);
  return g;
}

// Oriented footprint extents + frame for roofs. Returns corner mapper in authoring coords.
function footprintFrame(ring) {
  let cx = 0, cy = 0;
  for (const p of ring) { cx += p[0]; cy += p[1]; }
  cx /= ring.length;
  cy /= ring.length;
  let bestLen = 0, de = 1, dn = 0;
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (len > bestLen) {
      bestLen = len;
      de = (b[0] - a[0]) / len;
      dn = (b[1] - a[1]) / len;
    }
  }
  const pe = -dn, pn = de;
  let minU = Infinity, maxU = -Infinity, minV = Infinity, maxV = -Infinity;
  for (const p of ring) {
    const u = (p[0] - cx) * de + (p[1] - cy) * dn;
    const v = (p[0] - cx) * pe + (p[1] - cy) * pn;
    if (u < minU) minU = u;
    if (u > maxU) maxU = u;
    if (v < minV) minV = v;
    if (v > maxV) maxV = v;
  }
  const toWorld = (u, v, y) => {
    const e = cx + u * de + v * pe;
    const n = cy + u * dn + v * pn;
    return [e, y, -n];
  };
  return { cx, cy, de, dn, pe, pn, minU, maxU, minV, maxV, toWorld };
}

function ringIsConvex(ring) {
  const n = ring.length;
  if (n < 3) return false;
  const area = signedAreaXZ(ring);
  if (Math.abs(area) < 1e-6) return false;
  const sign = area > 0 ? 1 : -1;
  for (let i = 0; i < n; i++) {
    const a = ring[i];
    const b = ring[(i + 1) % n];
    const c = ring[(i + 2) % n];
    const x1 = b[0] - a[0], z1 = -(b[1] - a[1]);
    const x2 = c[0] - b[0], z2 = -(c[1] - b[1]);
    if ((x1 * z2 - x2 * z1) * sign < -1e-6) return false;
  }
  return true;
}

// Gable/sawtooth prisms are built from the oriented bounding rectangle. Only
// allow them when the footprint is convex and fills that rectangle closely
// enough that the prism will not overhang empty space on concave/irregular plans.
function roofFootprintFits(ring, frame, inset = 0.12) {
  if (!ringIsConvex(ring)) return false;
  const u0 = frame.minU + inset;
  const u1 = frame.maxU - inset;
  const v0 = frame.minV + inset;
  const v1 = frame.maxV - inset;
  if (u1 <= u0 || v1 <= v0) return false;
  const corners = [[u0, v0], [u1, v0], [u1, v1], [u0, v1]];
  for (const [u, v] of corners) {
    const e = frame.cx + u * frame.de + v * frame.pe;
    const n = frame.cy + u * frame.dn + v * frame.pn;
    if (!pointInPolygon(e, n, ring)) return false;
  }
  for (const p of ring) {
    const u = (p[0] - frame.cx) * frame.de + (p[1] - frame.cy) * frame.dn;
    const v = (p[0] - frame.cx) * frame.pe + (p[1] - frame.cy) * frame.pn;
    const du = Math.min(Math.abs(u - frame.minU), Math.abs(u - frame.maxU));
    const dv = Math.min(Math.abs(v - frame.minV), Math.abs(v - frame.maxV));
    if (Math.min(du, dv) > 0.4) return false;
  }
  return true;
}

function makeGableRoofGeometry(ring, baseY, overhang, rise) {
  const f = footprintFrame(ring);
  const u0 = f.minU - overhang;
  const u1 = f.maxU + overhang;
  const v0 = f.minV - overhang;
  const v1 = f.maxV + overhang;
  const vm = (v0 + v1) / 2;
  const ridgeY = baseY + rise;
  const positions = [];
  const normals = [];
  const uvs = [];
  const A = f.toWorld(u0, v0, baseY);
  const B = f.toWorld(u1, v0, baseY);
  const C = f.toWorld(u1, v1, baseY);
  const D = f.toWorld(u0, v1, baseY);
  const R0 = f.toWorld(u0, vm, ridgeY);
  const R1 = f.toWorld(u1, vm, ridgeY);

  const addTri = (p0, p1, p2, uv0, uv1, uv2, outward) => {
    let b = p1, c = p2, ub = uv1, uc = uv2;
    const ux = b[0] - p0[0], uy = b[1] - p0[1], uz = b[2] - p0[2];
    const vx = c[0] - p0[0], vy = c[1] - p0[1], vz = c[2] - p0[2];
    let nx = uy * vz - uz * vy;
    let ny = uz * vx - ux * vz;
    let nz = ux * vy - uy * vx;
    let len = Math.hypot(nx, ny, nz) || 1;
    nx /= len; ny /= len; nz /= len;
    if (outward === 'up' ? ny < 0 : (nx * outward[0] + nz * outward[2]) < 0) {
      b = p2; c = p1; ub = uv2; uc = uv1;
      nx = -nx; ny = -ny; nz = -nz;
    }
    for (const [pt, uv] of [[p0, uv0], [b, ub], [c, uc]]) {
      positions.push(pt[0], pt[1], pt[2]);
      normals.push(nx, ny, nz);
      uvs.push(uv[0], uv[1]);
    }
  };
  const slopeLen = Math.hypot(vm - v0, rise) / 2.2;
  const spanU = (u1 - u0) / 2.2;
  const yOff = baseY / 2.2;
  // South slope (v0 eave -> ridge)
  const uvA = [0, 0], uvB = [spanU, 0], uvR1 = [spanU, slopeLen], uvR0 = [0, slopeLen];
  addTri(A, B, R1, uvA, uvB, uvR1, 'up');
  addTri(A, R1, R0, uvA, uvR1, uvR0, 'up');
  // North slope (v1 eave -> ridge)
  addTri(D, R0, R1, [0, 0], [0, slopeLen], [spanU, slopeLen], 'up');
  addTri(D, R1, C, [0, 0], [spanU, slopeLen], [spanU, 0], 'up');
  // Gable ends
  const outA = f.toWorld(u0 - 1, (v0 + v1) / 2, baseY);
  const outB = f.toWorld(u1 + 1, (v0 + v1) / 2, baseY);
  addTri(A, D, R0, [0, yOff], [0, yOff + (v1 - v0) / 2.2], [(v1 - v0) / 4.4, yOff + rise / 2.2], [outA[0] - f.cx, 0, outA[2] + f.cy]);
  addTri(B, R1, C, [0, yOff], [(v1 - v0) / 4.4, yOff + rise / 2.2], [0, yOff + (v1 - v0) / 2.2], [outB[0] - f.cx, 0, outB[2] + f.cy]);

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  return geom;
}

function makeSawtoothRoofGeometry(ring, baseY, teeth, rise) {
  const f = footprintFrame(ring);
  const u0 = f.minU - 0.2;
  const u1 = f.maxU + 0.2;
  const v0 = f.minV - 0.2;
  const v1 = f.maxV + 0.2;
  const positions = [];
  const normals = [];
  const uvs = [];
  const addTri = (p0, p1, p2, faceDir) => {
    let b = p1, c = p2;
    const ux = b[0] - p0[0], uy = b[1] - p0[1], uz = b[2] - p0[2];
    const vx = c[0] - p0[0], vy = c[1] - p0[1], vz = c[2] - p0[2];
    let nx = uy * vz - uz * vy;
    let ny = uz * vx - ux * vz;
    let nz = ux * vy - uy * vx;
    if (faceDir === 'up' ? ny < 0 : (nx * faceDir[0] + ny * faceDir[1] + nz * faceDir[2]) < 0) {
      b = p2; c = p1;
      nx = -nx; ny = -ny; nz = -nz;
    }
    const len = Math.hypot(nx, ny, nz) || 1;
    nx /= len; ny /= len; nz /= len;
    for (const p of [p0, b, c]) {
      positions.push(p[0], p[1], p[2]);
      normals.push(nx, ny, nz);
      uvs.push((p[0]) / 2.6, (-p[2]) / 2.6);
    }
  };
  const outU = [f.de, 0, -f.dn];
  const n = clamp(Math.round(teeth), 2, 5);
  for (let i = 0; i < n; i++) {
    const ua = u0 + ((u1 - u0) * i) / n;
    const ub = u0 + ((u1 - u0) * (i + 1)) / n;
    const P0 = f.toWorld(ua, v0, baseY);
    const P1 = f.toWorld(ua, v1, baseY);
    const P2 = f.toWorld(ub, v1, baseY + rise);
    const P3 = f.toWorld(ub, v0, baseY + rise);
    const Q0 = f.toWorld(ub, v0, baseY);
    const Q1 = f.toWorld(ub, v1, baseY);
    // Slope faces up; vertical face faces +u.
    addTri(P0, P1, P2, 'up');
    addTri(P0, P2, P3, 'up');
    addTri(P3, P2, Q1, outU);
    addTri(P3, Q1, Q0, outU);
  }
  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  return geom;
}

// Hipped / pyramidal roof built from the oriented footprint rectangle.
function makeHipRoofGeometry(ring, baseY, overhang, rise) {
  const f = footprintFrame(ring);
  const u0 = f.minU - overhang;
  const u1 = f.maxU + overhang;
  const v0 = f.minV - overhang;
  const v1 = f.maxV + overhang;
  const vm = (v0 + v1) / 2;
  const ridgeY = baseY + rise;
  const positions = [];
  const normals = [];
  const uvs = [];
  const addTri = (pa, pb, pc, ua, ub, uc) => {
    let b = pb, c = pc, ubv = ub, ucv = uc;
    const ux = b[0] - pa[0], uy = b[1] - pa[1], uz = b[2] - pa[2];
    const vx = c[0] - pa[0], vy = c[1] - pa[1], vz = c[2] - pa[2];
    let nx = uy * vz - uz * vy;
    let ny = uz * vx - ux * vz;
    let nz = ux * vy - uy * vx;
    const len = Math.hypot(nx, ny, nz) || 1;
    nx /= len; ny /= len; nz /= len;
    if (ny < 0) {
      b = pc; c = pb; ubv = uc; ucv = ub;
      nx = -nx; ny = -ny; nz = -nz;
    }
    for (const [p, uv] of [[pa, ua], [b, ubv], [c, ucv]]) {
      positions.push(p[0], p[1], p[2]);
      normals.push(nx, ny, nz);
      uvs.push(uv[0], uv[1]);
    }
  };
  const halfU = (u1 - u0) / 2;
  const halfV = (v1 - v0) / 2;
  let inset = Math.min(halfV, halfU);
  if (inset > halfU * 0.94) inset = halfU * 0.94;
  const pyramid = inset >= halfU * 0.93;
  const uvOf = (u, v) => [u / 2.4, v / 2.4];
  const A = f.toWorld(u0, v0, baseY);
  const B = f.toWorld(u1, v0, baseY);
  const C = f.toWorld(u1, v1, baseY);
  const D = f.toWorld(u0, v1, baseY);
  const uvA = uvOf(u0, v0), uvB = uvOf(u1, v0), uvC = uvOf(u1, v1), uvD = uvOf(u0, v1);
  if (pyramid) {
    const um = (u0 + u1) / 2;
    const apex = f.toWorld(um, vm, ridgeY);
    const uvP = uvOf(um, vm);
    addTri(A, B, apex, uvA, uvB, uvP);
    addTri(B, C, apex, uvB, uvC, uvP);
    addTri(C, D, apex, uvC, uvD, uvP);
    addTri(D, A, apex, uvD, uvA, uvP);
  } else {
    const r0 = u0 + inset;
    const r1 = u1 - inset;
    const R0 = f.toWorld(r0, vm, ridgeY);
    const R1 = f.toWorld(r1, vm, ridgeY);
    const uvR0 = uvOf(r0, vm), uvR1 = uvOf(r1, vm);
    addTri(A, B, R1, uvA, uvB, uvR1);
    addTri(A, R1, R0, uvA, uvR1, uvR0);
    addTri(D, C, R1, uvD, uvC, uvR1);
    addTri(D, R1, R0, uvD, uvR1, uvR0);
    addTri(B, C, R1, uvB, uvC, uvR1);
    addTri(D, A, R0, uvD, uvA, uvR0);
  }
  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  return geom;
}

function makeShedRoofGeometry(ring, baseY, overhang, rise) {
  const f = footprintFrame(ring);
  const u0 = f.minU - overhang;
  const u1 = f.maxU + overhang;
  const v0 = f.minV - overhang;
  const v1 = f.maxV + overhang;
  const positions = [];
  const normals = [];
  const uvs = [];
  const addTri = (pa, pb, pc, ua, ub, uc, outward) => {
    let b = pb, c = pc, ubv = ub, ucv = uc;
    const ux = b[0] - pa[0], uy = b[1] - pa[1], uz = b[2] - pa[2];
    const vx = c[0] - pa[0], vy = c[1] - pa[1], vz = c[2] - pa[2];
    let nx = uy * vz - uz * vy;
    let ny = uz * vx - ux * vz;
    let nz = ux * vy - uy * vx;
    const len = Math.hypot(nx, ny, nz) || 1;
    nx /= len; ny /= len; nz /= len;
    const flip = outward === 'up'
      ? ny < 0
      : (nx * outward[0] + ny * outward[1] + nz * outward[2]) < 0;
    if (flip) {
      b = pc; c = pb; ubv = uc; ucv = ub;
      nx = -nx; ny = -ny; nz = -nz;
    }
    for (const [p, uv] of [[pa, ua], [b, ubv], [c, ucv]]) {
      positions.push(p[0], p[1], p[2]);
      normals.push(nx, ny, nz);
      uvs.push(uv[0], uv[1]);
    }
  };
  const uvOf = (u, v) => [u / 2.4, v / 2.4];
  const A = f.toWorld(u0, v0, baseY);
  const B = f.toWorld(u1, v0, baseY);
  const C = f.toWorld(u1, v1, baseY + rise);
  const D = f.toWorld(u0, v1, baseY + rise);
  const E = f.toWorld(u0, v1, baseY);
  const F = f.toWorld(u1, v1, baseY);
  const uvA = uvOf(u0, v0), uvB = uvOf(u1, v0), uvC = uvOf(u1, v1), uvD = uvOf(u0, v1);
  addTri(A, B, C, uvA, uvB, uvC, 'up');
  addTri(A, C, D, uvA, uvC, uvD, 'up');
  const outV = [f.pe, 0, -f.pn];
  const outU = [f.de, 0, -f.dn];
  const outNegU = [-f.de, 0, f.dn];
  addTri(E, F, C, uvD, uvC, uvC, outV);
  addTri(E, C, D, uvD, uvC, uvD, outV);
  addTri(A, E, D, uvA, uvD, uvD, outNegU);
  addTri(B, F, C, uvB, uvC, uvC, outU);
  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  return geom;
}

function signedAreaEN(ring) {
  let area = 0;
  for (let i = 0; i < ring.length; i++) {
    const p = ring[i];
    const q = ring[(i + 1) % ring.length];
    area += p[0] * q[1] - q[0] * p[1];
  }
  return area / 2;
}

// Inward offset of a convex footprint ring (used for upper-floor setbacks).
function insetConvexRing(ring, inset) {
  if (!(inset > 0) || !ringIsConvex(ring)) return null;
  const n = ring.length;
  const ccw = signedAreaEN(ring) > 0;
  const lines = [];
  for (let i = 0; i < n; i++) {
    const a = ring[i];
    const b = ring[(i + 1) % n];
    const dx = b[0] - a[0], dy = b[1] - a[1];
    const len = Math.hypot(dx, dy);
    if (len < 1e-5) return null;
    const ux = dx / len, uy = dy / len;
    const nx = ccw ? -uy : uy;
    const ny = ccw ? ux : -ux;
    lines.push({
      px: a[0] + nx * inset,
      py: a[1] + ny * inset,
      ux, uy, nx, ny,
    });
  }
  const out = [];
  for (let i = 0; i < n; i++) {
    const prev = lines[(i - 1 + n) % n];
    const cur = lines[i];
    const det = prev.ux * cur.uy - prev.uy * cur.ux;
    if (Math.abs(det) < 1e-6) {
      out.push([ring[i][0] + cur.nx * inset, ring[i][1] + cur.ny * inset]);
      continue;
    }
    const t = ((cur.px - prev.px) * cur.uy - (cur.py - prev.py) * cur.ux) / det;
    out.push([prev.px + prev.ux * t, prev.py + prev.uy * t]);
  }
  const origArea = ringArea(ring);
  if (!(ringArea(out) > origArea * 0.25)) return null;
  const sign = Math.sign(signedAreaEN(ring));
  if (Math.sign(signedAreaEN(out)) !== sign) return null;
  if (!ringIsConvex(out)) return null;
  return out;
}

// Edge midpoint, unit direction and outward normal in OSM [east, north] coords.
function edgeFrame(a, b, ring) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len = Math.hypot(dx, dy);
  if (len < 1e-5) return null;
  const de = dx / len;
  const dn = dy / len;
  const midE = (a[0] + b[0]) / 2;
  const midN = (a[1] + b[1]) / 2;
  let ne = dn;
  let nn = -de;
  if (pointInPolygon(midE + ne * 0.5, midN + nn * 0.5, ring)) {
    ne = -ne;
    nn = -nn;
  }
  return { len, de, dn, ne, nn, midE, midN };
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
  renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xb7cfe4);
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

  // Real-name sign atlases (one per 32-name batch) live for the current world.
  let labelAtlases = [];
  let envMapTexture = null;

  // Assigns the PMREM environment directly to PBR materials so each material's
  // envMapIntensity is honored. (Using scene.environment makes the renderer
  // overwrite every material's envMapIntensity with scene.environmentIntensity.)
  function applyEnvMapToMaterial(mat) {
    if (!envMapTexture || !mat || !mat.isMeshStandardMaterial) return;
    if (mat.envMap === envMapTexture) return;
    mat.envMap = envMapTexture;
    mat.needsUpdate = true;
  }

  // Shared material factory (PBR standard materials with albedo, normal and ORM maps).
  function material(key, create) {
    if (!materials.has(key)) {
      const mat = create();
      applyEnvMapToMaterial(mat);
      materials.set(key, mat);
    }
    return materials.get(key);
  }

  function applyAtlasShader(mat) {
    mat.onBeforeCompile = (shader) => {
      shader.vertexShader = 'attribute vec4 aAtlas;\nvarying vec4 vAtlas;\n' + shader.vertexShader;
      shader.vertexShader = shader.vertexShader.replace(
        '#include <uv_vertex>',
        '#include <uv_vertex>\n  vAtlas = aAtlas;',
      );
      shader.fragmentShader = 'varying vec4 vAtlas;\n' + shader.fragmentShader;
      shader.fragmentShader = shader.fragmentShader.replace(
        'void main() {',
        `vec2 atlasTileUv( vec2 tile ) {
          vec2 t = fract( tile );
          return vAtlas.xy + t * vAtlas.zw;
        }
        void main() {`,
      );
      shader.fragmentShader = shader.fragmentShader
        .replace('texture2D( map, vMapUv )', 'texture2D( map, atlasTileUv( vMapUv ) )')
        .replace(/texture2D\( normalMap, vNormalMapUv \)/g, 'texture2D( normalMap, atlasTileUv( vMapUv ) )')
        .replace('texture2D( roughnessMap, vRoughnessMapUv )', 'texture2D( roughnessMap, atlasTileUv( vMapUv ) )')
        .replace('texture2D( metalnessMap, vMetalnessMapUv )', 'texture2D( metalnessMap, atlasTileUv( vMapUv ) )');
    };
    mat.customProgramCacheKey = () => 'facade-atlas-v1';
    return mat;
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
      vertexColors = false,
      emissive = 0x000000,
      emissiveMap = null,
      emissiveIntensity = 1.0,
    } = opts;
    const params = {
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
      vertexColors,
    };
    if (emissiveMap) {
      params.emissive = new THREE.Color(emissive);
      params.emissiveMap = emissiveMap;
      params.emissiveIntensity = emissiveIntensity;
    }
    return new THREE.MeshStandardMaterial(params);
  }

  const styleEnvIntensity = {
    office: 1.18,
    commercial: 1.12,
    apartment: 0.98,
    house: 0.85,
    hanok: 0.8,
    church: 0.88,
    school: 0.92,
    industrial: 0.98,
  };

  function getWallMaterial(style) {
    const key = `wall:${style}`;
    return material(key, () => {
      const tex = textures.facades[style];
      const mat = pbrFromSurface(tex, {
        normalScale: 1.55,
        envMapIntensity: styleEnvIntensity[style] || 1,
        vertexColors: true,
      });
      applyAtlasShader(mat);
      return mat;
    });
  }

  function getStorefrontMaterial(variant) {
    const key = `store:${variant}`;
    return material(key, () => {
      const tex = textures.storefronts[variant];
      return pbrFromSurface(tex, {
        normalScale: 1.2,
        envMapIntensity: 0.95,
        vertexColors: true,
        emissive: 0xffffff,
        emissiveMap: tex.emissiveMap,
        emissiveIntensity: 0.48,
      });
    });
  }

  function getRoofMaterial(kind) {
    const key = `roof:${kind}`;
    return material(key, () => {
      const mat = pbrFromSurface(textures.surfaces[kind], {
        normalScale: kind === 'roof_tile' ? 1.7 : 1.15,
        envMapIntensity: 0.72,
        vertexColors: true,
        side: THREE.DoubleSide,
      });
      return mat;
    });
  }

  function getTrimMaterial() {
    return material('trim', () =>
      pbrFromSurface(textures.surfaces.trim, {
        normalScale: 1.0,
        envMapIntensity: 0.66,
        vertexColors: true,
      }),
    );
  }

  function getPropConcreteMaterial() {
    return material('prop:concrete', () =>
      pbrFromSurface(textures.surfaces.trim, {
        normalScale: 0.9,
        envMapIntensity: 0.55,
        vertexColors: true,
      }),
    );
  }

  function getMetalMaterial() {
    return material('metal', () =>
      pbrFromSurface(textures.surfaces.metal, {
        normalScale: 1.2,
        envMapIntensity: 1.1,
        vertexColors: true,
      }),
    );
  }

  function getPaintMaterial() {
    return material('prop:paint', () =>
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        vertexColors: true,
        roughness: 0.58,
        metalness: 0.08,
        envMapIntensity: 0.55,
      }),
    );
  }

  function getFoliageMaterial() {
    return material('prop:foliage', () =>
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        vertexColors: true,
        roughness: 0.86,
        metalness: 0.0,
        envMapIntensity: 0.5,
      }),
    );
  }

  function getSignMaterial(kind) {
    const key = `sign:${kind}`;
    return material(key, () => {
      const atlas = textures.signs[kind];
      return new THREE.MeshStandardMaterial({
        map: atlas.map,
        roughness: 0.56,
        metalness: 0.04,
        emissive: 0xffffff,
        emissiveMap: atlas.map,
        emissiveIntensity: 0.3,
        envMapIntensity: 0.55,
        side: THREE.FrontSide,
      });
    });
  }

  function getGroundMaterial() {
    return material('ground', () =>
      pbrFromSurface(textures.surfaces.ground, {
        normalScale: 1.25,
        envMapIntensity: 0.6,
        side: THREE.DoubleSide,
      }),
    );
  }

  function getAsphaltMaterial(kind) {
    return material(`asphalt:${kind}`, () => {
      const tint = kind === 'major' ? 0xffffff : kind === 'secondary' ? 0xe9e7e2 : 0xdedbd4;
      const mat = pbrFromSurface(textures.surfaces.asphalt, {
        color: tint,
        normalScale: 1.65,
        envMapIntensity: 0.55,
        side: THREE.DoubleSide,
      });
      mat.polygonOffset = true;
      mat.polygonOffsetFactor = -1;
      mat.polygonOffsetUnits = -1;
      return mat;
    });
  }

  function getPatchMaterial() {
    return material('asphalt:patch', () => {
      const mat = pbrFromSurface(textures.surfaces.asphalt, {
        normalScale: 1.4,
        envMapIntensity: 0.5,
        vertexColors: true,
        side: THREE.DoubleSide,
      });
      mat.polygonOffset = true;
      mat.polygonOffsetFactor = -1;
      mat.polygonOffsetUnits = -1;
      return mat;
    });
  }

  function getSidewalkMaterial() {
    return material('sidewalk', () => {
      const mat = pbrFromSurface(textures.surfaces.sidewalk, {
        color: 0xf1ece2,
        normalScale: 2.15,
        envMapIntensity: 0.55,
        side: THREE.DoubleSide,
      });
      mat.polygonOffset = true;
      mat.polygonOffsetFactor = -1;
      mat.polygonOffsetUnits = -1;
      return mat;
    });
  }

  function getPedestrianMaterial() {
    return material('pedestrian', () => {
      const mat = pbrFromSurface(textures.surfaces.pedestrian, {
        color: 0xf2eee6,
        normalScale: 1.9,
        envMapIntensity: 0.55,
        side: THREE.DoubleSide,
      });
      mat.polygonOffset = true;
      mat.polygonOffsetFactor = -1;
      mat.polygonOffsetUnits = -1;
      return mat;
    });
  }

  function getGrassMaterial(tone = 0) {
    return material(`grass:${tone}`, () => {
      const mat = pbrFromSurface(textures.surfaces.grass, {
        normalScale: 1.25,
        envMapIntensity: 0.5,
        side: THREE.DoubleSide,
      });
      mat.color.setHex(tone === 1 ? 0xd9e8c8 : 0xffffff);
      return mat;
    });
  }

  function getWaterMaterial() {
    return material('water', () => {
      return new THREE.MeshPhysicalMaterial({
        color: 0x315d78,
        roughness: 0.07,
        metalness: 0.08,
        normalMap: textures.waterNormal,
        normalScale: new THREE.Vector2(0.75, 0.75),
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
        envMapIntensity: 1.65,
        side: THREE.DoubleSide,
      });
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
      return new THREE.MeshStandardMaterial({
        color: 0xffffff,
        map: textures.leafMap,
        roughness: 0.86,
        metalness: 0.0,
        envMapIntensity: 0.55,
      });
    });
  }

  // Lighting: HDRI image-based lighting + directional sun with contact shadows.
  const hemisphere = new THREE.HemisphereLight(0xe6f1ff, 0x8e8575, 0.16);
  const sun = new THREE.DirectionalLight(0xfff0d8, 3.35);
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

  let disposed = false;

  // Procedural midday sky dome (rich blue zenith, hazy warm horizon, sun glow
  // aligned with SUN_DIRECTION, subtle cirrus streaks). The HDRI still drives
  // image-based PBR lighting via PMREM, but the dome provides the background.
  const skyGeometry = new THREE.SphereGeometry(1800, 64, 32);
  const skyMaterial = new THREE.ShaderMaterial({
    uniforms: {
      uSunDir: { value: SUN_DIRECTION.clone() },
    },
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vDir;
      uniform vec3 uSunDir;

      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }
      float noise2(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash21(i);
        float b = hash21(i + vec2(1.0, 0.0));
        float c = hash21(i + vec2(0.0, 1.0));
        float d = hash21(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }
      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.55;
        for (int i = 0; i < 4; i++) {
          v += a * noise2(p);
          p = p * 2.07 + vec2(17.3, 9.1);
          a *= 0.5;
        }
        return v;
      }
      void main() {
        vec3 dir = normalize(vDir);
        float up = clamp(dir.y, 0.0, 1.0);

        vec3 zenith = vec3(0.022, 0.105, 0.39);
        vec3 midSky = vec3(0.115, 0.32, 0.68);
        vec3 horizon = vec3(0.62, 0.735, 0.84);
        vec3 warm = vec3(0.98, 0.74, 0.46);

        vec3 col = mix(horizon, midSky, smoothstep(0.0, 0.32, up));
        col = mix(col, zenith, smoothstep(0.22, 0.92, up));

        // Sun alignment (uniform matches the directional light direction).
        float sunDot = max(dot(dir, uSunDir), 0.0);
        float az = 0.5 + 0.5 * dot(
          normalize(dir.xz + vec2(1e-4)),
          normalize(uSunDir.xz + vec2(1e-4))
        );
        float low = 1.0 - smoothstep(0.0, 0.3, up);

        // Hazy warm horizon, strongest toward the sun azimuth.
        float warmAmt = low * (0.18 + 0.82 * pow(az, 3.0));
        col = mix(col, warm, warmAmt * 0.62);

        // Broad sun glow and tight disc.
        float glow = pow(sunDot, 24.0);
        float glowWide = pow(sunDot, 5.0);
        col += vec3(1.0, 0.74, 0.42) * (glow * 0.6 + glowWide * 0.10);
        float disc = smoothstep(0.9992, 0.99965, sunDot);
        col += vec3(5.0, 4.2, 2.8) * disc;

        // Subtle high cirrus streaks; fade near the horizon to avoid aliasing.
        float cloudFade = smoothstep(0.02, 0.2, dir.y) * (1.0 - smoothstep(0.86, 1.0, dir.y));
        vec2 plane = dir.xz / max(dir.y + 0.16, 0.05);
        vec2 q = vec2(plane.x * 0.6 + plane.y * 0.18, plane.y * 1.35 - plane.x * 0.25);
        float n1 = fbm(q * 0.8 + vec2(3.1, 1.7));
        float n2 = fbm(q * 2.4 + vec2(11.2, 4.3));
        float streak = fbm(vec2(q.x * 0.35 - q.y * 0.4, q.y * 2.3 + q.x * 0.9) + 7.7);
        float cloud = smoothstep(0.56, 0.84, n1 * 0.74 + n2 * 0.16 + streak * 0.24);
        cloud *= cloudFade;
        vec3 cloudCol = mix(vec3(0.78, 0.83, 0.9), vec3(1.0, 0.93, 0.82), 0.3 + 0.5 * pow(sunDot, 3.0));
        col = mix(col, cloudCol, cloud * 0.42);

        // Below horizon: blend to muted ground haze so there is no hard seam.
        float below = 1.0 - smoothstep(-0.16, 0.0, dir.y);
        col = mix(col, vec3(0.33, 0.38, 0.43), below);

        gl_FragColor = vec4(max(col, vec3(0.0)), 1.0);
      }
    `,
    side: THREE.BackSide,
    depthWrite: false,
    depthTest: false,
    fog: false,
  });
  const skyDome = new THREE.Mesh(skyGeometry, skyMaterial);
  skyDome.name = 'sky-dome';
  skyDome.frustumCulled = false;
  skyDome.renderOrder = -1000;
  skyDome.position.copy(camera.position);
  scene.add(skyDome);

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
  const hdriManager = new THREE.LoadingManager();
  const hdriLoader = new HDRLoader(hdriManager);
  hdriLoader.load(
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
        envMapTexture = envRenderTarget.texture;
        // The source equirectangular texture is only needed to build the PMREM
        // target; release it (and don't keep scene.environment, which would
        // override per-material envMapIntensity).
        tex.dispose();
        envTexture = null;
        scene.environment = null;
        for (const mat of materials.values()) applyEnvMapToMaterial(mat);
        for (const entry of labelAtlases) applyEnvMapToMaterial(entry.material);
        scene.traverse((node) => {
          const mat = node.material;
          if (Array.isArray(mat)) {
            for (const m of mat) applyEnvMapToMaterial(m);
          } else {
            applyEnvMapToMaterial(mat);
          }
        });
      } catch (err) {
        if (!disposed) console.warn('HDRI setup failed', err);
        tex.dispose();
        envTexture = null;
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
      disposePmrem();
      finishReady();
    },
  );
  // Need a subtle fill if HDRI takes a moment or fails.
  const fill = new THREE.DirectionalLight(0xdfeaff, 0.3);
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
    for (const entry of labelAtlases) {
      entry.material?.dispose();
      entry.texture?.dispose();
    }
    labelAtlases = [];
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

  function addMergedMesh(entry, key, mat, { castShadow = true, receiveShadow = true } = {}) {
    if (!entry) return null;
    const merged = mergeGeometryList(entry.geometries);
    if (!merged) return null;
    const mesh = new THREE.Mesh(merged, mat);
    mesh.castShadow = castShadow;
    mesh.receiveShadow = receiveShadow;
    mesh.name = key;
    worldRoot.add(mesh);
    entry.mesh = mesh;
    return mesh;
  }

  function pushColored(entryMap, key, mat, geometry, color, atlas = null) {
    const g = colorizeGeometry(geometry, color, atlas);
    let entry = entryMap.get(key);
    if (!entry) {
      entry = { material: mat, geometries: [] };
      entryMap.set(key, entry);
    }
    entry.geometries.push(g);
  }

  function pushPlainGeometry(entryMap, key, mat, geometry) {
    let entry = entryMap.get(key);
    if (!entry) {
      entry = { material: mat, geometries: [] };
      entryMap.set(key, entry);
    }
    entry.geometries.push(geometry);
  }

  function pushWallQuad(
    entryList, key, materialObj,
    ax, az, bx, bz, y0, y1, u0, u1, v0, v1,
    flipEdges, color = null, atlas = null,
  ) {
    // ax,az,bx,bz are world three coordinates (east, -north).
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
    const normals = [nx, 0, nz, nx, 0, nz, nx, 0, nz, nx, 0, nz, nx, 0, nz, nx, 0, nz];
    const uvs = [u0, v0, u1, v0, u1, v1, u0, v0, u1, v1, u0, v1];
    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geom.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
    geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    const c = color || new THREE.Color(1, 1, 1);
    const col = new Float32Array(18);
    for (let i = 0; i < 6; i++) {
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    geom.setAttribute('color', new THREE.BufferAttribute(col, 3));
    if (atlas) {
      const aa = new Float32Array(24);
      for (let i = 0; i < 6; i++) {
        aa[i * 4] = atlas[0];
        aa[i * 4 + 1] = atlas[1];
        aa[i * 4 + 2] = atlas[2];
        aa[i * 4 + 3] = atlas[3];
      }
      geom.setAttribute('aAtlas', new THREE.BufferAttribute(aa, 4));
    }
    let entry = entryList.get(key);
    if (!entry) {
      entry = { material: materialObj, geometries: [] };
      entryList.set(key, entry);
    }
    entry.geometries.push(geom);
  }

  function atlasCellUv(atlas, cols, rows, idx) {
    const col = idx % cols;
    const row = Math.floor(idx / cols) % rows;
    return {
      u0: col / cols,
      u1: (col + 1) / cols,
      v0: 1 - (row + 1) / rows,
      v1: 1 - row / rows,
    };
  }

  function pushSignQuad(signGroups, key, mat, ax, az, bx, bz, t0, t1, y0, y1, cell, flipEdges, eps = 0.075) {
    if (flipEdges) {
      const tx = ax; ax = bx; bx = tx;
      const tz = az; az = bz; bz = tz;
    }
    const ex = bx - ax;
    const ez = bz - az;
    const len = Math.hypot(ex, ez) || 1;
    const nx = -ez / len;
    const nz = ex / len;
    const x0 = ax + ex * t0 + nx * eps;
    const z0 = az + ez * t0 + nz * eps;
    const x1 = ax + ex * t1 + nx * eps;
    const z1 = az + ez * t1 + nz * eps;
    const positions = [
      x0, y0, z0,
      x1, y0, z1,
      x1, y1, z1,
      x0, y0, z0,
      x1, y1, z1,
      x0, y1, z0,
    ];
    const normals = [nx, 0, nz, nx, 0, nz, nx, 0, nz, nx, 0, nz, nx, 0, nz, nx, 0, nz];
    const uvs = [
      cell.u0, cell.v0, cell.u1, cell.v0, cell.u1, cell.v1,
      cell.u0, cell.v0, cell.u1, cell.v1, cell.u0, cell.v1,
    ];
    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geom.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
    geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    pushPlainGeometry(signGroups, key, mat, geom);
  }

  function makeVerticalSignGeometry(mountE, mountN, outE, outN, y0, y1, cell, protrude = 0.85) {
    const len = Math.hypot(outE, outN) || 1;
    const ne = outE / len;
    const nn = outN / len;
    const px = mountE + ne * 0.08;
    const pn = mountN + nn * 0.08;
    const qx = px + ne * protrude;
    const qn = pn + nn * protrude;
    const P0 = [px, y0, -pn];
    const Q0 = [qx, y0, -qn];
    const Q1 = [qx, y1, -qn];
    const P1 = [px, y1, -pn];
    const positions = [];
    const normals = [];
    const uvs = [];
    const addTri = (a, b, c, ua, ub, uc) => {
      const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
      const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
      let nx = uy * vz - uz * vy;
      let ny = uz * vx - ux * vz;
      let nz = ux * vy - uy * vx;
      const l = Math.hypot(nx, ny, nz) || 1;
      nx /= l; ny /= l; nz /= l;
      for (const [p, uv] of [[a, ua], [b, ub], [c, uc]]) {
        positions.push(p[0], p[1], p[2]);
        normals.push(nx, ny, nz);
        uvs.push(uv[0], uv[1]);
      }
    };
    // Face A
    addTri(P0, Q0, Q1, [cell.u0, cell.v0], [cell.u1, cell.v0], [cell.u1, cell.v1]);
    addTri(P0, Q1, P1, [cell.u0, cell.v0], [cell.u1, cell.v1], [cell.u0, cell.v1]);
    // Face B (opposite winding, mirrored U so text reads from both sides).
    // Bottom vertices must keep v0 and top vertices v1 on every triangle.
    addTri(P0, Q1, Q0, [cell.u1, cell.v0], [cell.u0, cell.v1], [cell.u0, cell.v0]);
    addTri(P0, P1, Q1, [cell.u1, cell.v0], [cell.u1, cell.v1], [cell.u0, cell.v1]);
    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geom.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
    geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    return geom;
  }

  function addBuilding(info, context, groups, buildingIdx) {
    const { building, ring, area, cx: cxN, cy: cyN } = info;
    const hash = hash01(`${building?.id ?? ''}:${building?.kind ?? ''}`);
    const classified = info.classified || classifyBuilding(building, ring, context, hash, cxN, cyN);
    if (!classified) return;
    const { style, height, minHeight, floorHeight, bayWidth, key } = classified;
    const r = (salt) => hash01(`${key}:${salt}`);
    const flipEdges = signedAreaXZ(ring) > 0;

    const {
      wallGroups, roofGroups, storeGroups, trimGroups, propGroups, signGroups,
    } = groups;

    const materialWord = parseMaterialWord(building?.material ?? building?.buildingMaterial);
    const explicitColor = parseColorValue(
      building?.color ?? building?.colour ?? building?.facadeColor ?? building?.facade_colour,
    );
    const explicitRoofShape = parseRoofShape(building?.roofShape ?? building?.roof_shape);

    // Facade colour: explicit OSM colour wins; otherwise pick from a muted
    // palette (with region-specific pastels in Gamcheon and neighbour-aware
    // de-duplication to avoid repeated facades side by side).
    let bodyPalette = BODY_PALETTE;
    let bodyIdx = Math.floor(r('color') * BODY_PALETTE.length) % BODY_PALETTE.length;
    const gamcheonColor = !explicitColor && context.gamcheon &&
      (style === 'house' || style === 'apartment') && r('gc') < 0.78;
    if (gamcheonColor) {
      bodyPalette = GAMCHEON_PALETTE;
      bodyIdx = Math.floor(r('gccolor') * GAMCHEON_PALETTE.length) % GAMCHEON_PALETTE.length;
    }
    let bodyColor = explicitColor || bodyPalette[bodyIdx];
    let trimIdx = Math.floor(r('trim') * TRIM_PALETTE.length) % TRIM_PALETTE.length;
    let trimColor = pickColor(TRIM_PALETTE, r('trim'));
    let roofFlatIdx = Math.floor(r('roofflat') * ROOF_FLAT_PALETTE.length) % ROOF_FLAT_PALETTE.length;
    let roofTileIdx = Math.floor(r('rooftile') * ROOF_TILE_PALETTE.length) % ROOF_TILE_PALETTE.length;
    let roofFlatColor = ROOF_FLAT_PALETTE[roofFlatIdx];
    let roofTileColor = ROOF_TILE_PALETTE[roofTileIdx];

    // Storefront band (ground floor shops).
    let storeEligible = style === 'commercial' || style === 'office';
    if (style === 'house' && (context.hongdae || context.myeongdong)) {
      const chance = context.hongdae ? 0.52 : 0.35;
      if (r('shop') < chance) storeEligible = true;
    }
    let bandTop = 0;
    if (minHeight < 0.5 && storeEligible && height >= 2.8) {
      const firstFloor = 2.9 + r('fh1') * 1.5;
      if (height <= firstFloor + 1.55) bandTop = height;
      else bandTop = Math.min(firstFloor, height - 2.0);
    }
    const hasUpper = height - bandTop > 0.45;
    const shopWidth = 3.0 + r('shopw') * 1.6;

    const facadeTex = textures.facades[style];
    const cellCount = facadeTex.cols * facadeTex.rows;
    let cellVariant = Math.floor(r('cell') * cellCount) % cellCount;
    let materialCells = null;
    if (materialWord) {
      const allowed = MATERIAL_CELL_VARIANTS[materialWord]?.[style];
      if (allowed && allowed.length) {
        materialCells = allowed;
        cellVariant = allowed[Math.floor(r('matcell') * allowed.length) % allowed.length] % cellCount;
      }
    }
    let storeVariant = Math.floor(r('store') * 4) % 4;

    // Nudge adjacent buildings away from identical facade variants / colours.
    if (context.placedFacades && context.placedFacades.length) {
      for (let attempt = 0; attempt < 4; attempt++) {
        let cellDup = false;
        let colorDup = false;
        for (let pi = context.placedFacades.length - 1; pi >= 0; pi--) {
          const prev = context.placedFacades[pi];
          const dist = Math.hypot(prev.e - cxN, prev.n - cyN);
          if (dist > 30) continue;
          if (prev.style === style && prev.cellVariant === cellVariant) cellDup = true;
          if (!explicitColor && prev.colorHex === bodyColor.getHex()) colorDup = true;
          if (cellDup && (colorDup || explicitColor)) break;
        }
        if (!cellDup && !colorDup) break;
        if (cellDup) {
          if (materialCells && materialCells.length > 1) {
            const cur = materialCells.indexOf(cellVariant);
            cellVariant = materialCells[(cur + 1 + attempt) % materialCells.length] % cellCount;
          } else if (!materialCells || materialCells.length === 0) {
            cellVariant = (cellVariant + 1 + attempt) % cellCount;
          }
        }
        if (colorDup && bodyPalette.length) {
          bodyIdx = (bodyIdx + 7 + attempt * 3) % bodyPalette.length;
          bodyColor = bodyPalette[bodyIdx];
        }
      }
    }
    // Ensure trim / roof picks are indexed (kept deterministic per building).
    trimColor = TRIM_PALETTE[trimIdx];
    roofFlatColor = ROOF_FLAT_PALETTE[roofFlatIdx];
    roofTileColor = ROOF_TILE_PALETTE[roofTileIdx];

    const cellCol = cellVariant % facadeTex.cols;
    const cellRow = Math.floor(cellVariant / facadeTex.cols);
    const wallAtlas = [
      cellCol / facadeTex.cols,
      1 - (cellRow + 1) / facadeTex.rows,
      1 / facadeTex.cols,
      1 / facadeTex.rows,
    ];
    const wallMat = getWallMaterial(style);
    const wallKey = `wall:${style}`;
    const storeMat = getStorefrontMaterial(storeVariant);
    const storeKey = `store:${storeVariant}`;
    const storeColor = pickColor(STORE_TINT_PALETTE, r('storecolor'));

    const upperBottom = bandTop > 0 ? bandTop : Math.max(0.02, minHeight);
    const upperFloors = Math.max(1, Math.round((height - upperBottom) / floorHeight));
    const fullFloors = Math.max(1, Math.round((height - Math.max(0.02, minHeight)) / floorHeight));

    // Roof silhouette variety, honoring explicit building.roofShape tags.
    const roofR = r('rooftype');
    let roofType = 'flat';
    if (explicitRoofShape) {
      roofType = explicitRoofShape;
    } else if (style === 'hanok') {
      roofType = 'gable';
    } else if (style === 'church') {
      roofType = roofR < 0.72 ? 'gable' : 'flat';
    } else if (style === 'house') {
      if (height <= 11.5) roofType = roofR < 0.44 ? 'gable' : roofR < 0.66 ? 'hip' : 'flat';
    } else if (style === 'commercial' && height <= 5.6) {
      roofType = roofR < 0.3 ? 'gable' : roofR < 0.46 ? 'hip' : 'flat';
    } else if (style === 'apartment' && height <= 16 && roofR < 0.22) {
      roofType = 'hip';
    } else if (style === 'industrial' && roofR < 0.55) {
      roofType = 'sawtooth';
    }

    let parapetH = 0.25 + r('parapet') * 0.4;
    if (roofType === 'gable' || roofType === 'hip' || roofType === 'shed') {
      parapetH = 0.1 + r('parapet') * 0.12;
    } else if (style === 'house') parapetH = 0.15 + r('parapet') * 0.25;
    else if (style === 'office') parapetH = 0.45 + r('parapet') * 0.45;
    else if (style === 'commercial') parapetH = 0.3 + r('parapet') * 0.45;
    else if (style === 'industrial') parapetH = 0.2 + r('parapet') * 0.25;
    const trimMat = getTrimMaterial();

    const labelSig = context.labelByBuilding ? context.labelByBuilding.get(buildingIdx) : undefined;
    const labelEntry = labelSig && context.labelAtlases
      ? context.labelAtlases[labelSig.batch]
      : null;
    const labelUsable = labelSig && labelEntry && labelEntry.atlas ? labelSig : null;
    const labelCell = labelUsable
      ? atlasCellUv(labelEntry.atlas, labelEntry.atlas.cols, labelEntry.atlas.rows, labelUsable.cell)
      : null;
    const signHMat = getSignMaterial('horizontal');
    const signVMat = getSignMaterial('vertical');
    const signageRegion = context.hongdae || context.myeongdong;
    const signDensityBase = signageRegion ? 0.94 : 0.78;
    const secondSignBase = signageRegion ? 0.62 : 0.28;
    const verticalSignBase = signageRegion ? 0.48 : 0.14;

    // Edge frames: outward normals + street-facing scores for sign placement.
    const baseFrames = [];
    for (let iEdge = 0; iEdge < ring.length; iEdge++) {
      const a = ring[iEdge];
      const b = ring[(iEdge + 1) % ring.length];
      const fr = edgeFrame(a, b, ring);
      if (!fr || fr.len < 0.3) continue;
      let gap = Infinity;
      if (context.nearestRoadGap) {
        gap = context.nearestRoadGap(
          fr.midE + fr.ne * 1.8, fr.midN + fr.nn * 1.8, false,
        );
      }
      baseFrames.push({ ...fr, iEdge, gap });
    }
    let minEdgeGap = Infinity;
    for (const fr of baseFrames) if (Number.isFinite(fr.gap) && fr.gap < minEdgeGap) minEdgeGap = fr.gap;
    for (const fr of baseFrames) {
      fr.facing = Number.isFinite(fr.gap) && (fr.gap <= 9.5 || fr.gap <= minEdgeGap + 0.75);
    }
    const baseFrameByEdge = new Map();
    for (const fr of baseFrames) baseFrameByEdge.set(fr.iEdge, fr);
    const streetFrames = baseFrames.filter((fr) => fr.facing);
    const rankedFrames = (streetFrames.length ? streetFrames : baseFrames.slice())
      .sort((a, b) => (a.gap ?? 0) - (b.gap ?? 0));
    const labelEdgeSet = new Set(rankedFrames.slice(0, 2).map((fr) => fr.iEdge));
    if (!labelEdgeSet.size && baseFrames.length) labelEdgeSet.add(baseFrames[0].iEdge);
    const primaryLabelEdge = rankedFrames.length ? rankedFrames[0].iEdge : (baseFrames[0]?.iEdge ?? -1);

    // Optional upper-floor setback for taller flat-roofed buildings on convex
    // footprints. The upper wall + roof use a slightly inset ring, leaving a
    // narrow ledge / terrace at the setback height.
    let topRing = ring;
    let setbackY = 0;
    if (roofType === 'flat' && (style === 'office' || style === 'commercial' || style === 'apartment') &&
        height > upperBottom + floorHeight * 1.9 + 1.2 && r('setback') < 0.4) {
      const insetAmt = 0.4 + r('setbacki') * 0.65;
      const insetRing = insetConvexRing(ring, insetAmt);
      if (insetRing && ringArea(insetRing) > area * 0.5) {
        const lowerFloors = 1 + Math.floor(r('setbackf') * 2);
        const candidateY = upperBottom + lowerFloors * floorHeight;
        if (candidateY > upperBottom + 0.9 && candidateY < height - floorHeight * 1.05) {
          topRing = insetRing;
          setbackY = candidateY;
        }
      }
    }
    const topArea = topRing === ring ? area : ringArea(topRing);
    const topFlipEdges = signedAreaXZ(topRing) > 0;
    const roofFrame = footprintFrame(topRing);
    const canPrismRoof = (roofType === 'gable' || roofType === 'hip' ||
      roofType === 'shed' || roofType === 'sawtooth');
    if (canPrismRoof) {
      if (!roofFootprintFits(topRing, roofFrame, 0.12)) {
        roofType = 'flat';
      } else if (roofType === 'shed' && (roofFrame.maxV - roofFrame.minV) < 2.2) {
        roofType = 'flat';
      }
    }

    let labelHorizontalPlaced = 0;

    for (let iEdge = 0; iEdge < ring.length; iEdge++) {
      const a = ring[iEdge];
      const b = ring[(iEdge + 1) % ring.length];
      if (!a || !b) continue;
      const ax = a[0];
      const az = -a[1];
      const bx = b[0];
      const bz = -b[1];
      const edgeLen = Math.hypot(bx - ax, bz - az);
      if (edgeLen < 0.3) continue;

      const frame = baseFrameByEdge.get(iEdge) || null;
      const facing = frame ? frame.facing : false;
      const rotY = frame ? Math.atan2(frame.dn, frame.de) : 0;
      const edgeSignDensity = facing ? signDensityBase : signDensityBase * 0.42;
      const edgeSecondChance = facing ? secondSignBase : secondSignBase * 0.4;
      const edgeVerticalChance = facing ? verticalSignBase : verticalSignBase * 0.32;
      const isLabelEdge = labelUsable && labelEdgeSet.has(iEdge) && labelHorizontalPlaced < 2;
      const lowerTop = setbackY > 0 ? setbackY : height;

      let bays = 1;
      if (bandTop > 0) {
        bays = Math.max(1, Math.round(edgeLen / shopWidth));
        pushWallQuad(
          storeGroups, storeKey, storeMat,
          ax, az, bx, bz,
          0.02, bandTop,
          0, bays,
          0, 1,
          flipEdges, storeColor, null,
        );
        if (lowerTop > bandTop + 0.05) {
          const lowerUpperFloors = Math.max(1, Math.round((lowerTop - bandTop) / floorHeight));
          pushWallQuad(
            wallGroups, wallKey, wallMat,
            ax, az, bx, bz,
            bandTop, lowerTop,
            0, Math.max(1, Math.round(edgeLen / bayWidth)),
            0, lowerUpperFloors,
            flipEdges, bodyColor, wallAtlas,
          );
        }
      } else {
        const baseY = Math.max(0.02, minHeight);
        if (lowerTop > baseY + 0.05) {
          const lowerFloors = Math.max(1, Math.round((lowerTop - baseY) / floorHeight));
          pushWallQuad(
            wallGroups, wallKey, wallMat,
            ax, az, bx, bz,
            baseY, lowerTop,
            0, Math.max(1, Math.round(edgeLen / bayWidth)),
            0, lowerFloors,
            flipEdges, bodyColor, wallAtlas,
          );
        }
      }

      // Top cornice / parapet trim band (stepped buildings add it on topRing).
      if (setbackY === 0) {
        pushWallQuad(
          trimGroups, 'trim', trimMat,
          ax, az, bx, bz,
          height, height + parapetH,
          0, Math.max(1, edgeLen / 2.4),
          0, Math.max(0.12, parapetH / 2.0),
          flipEdges, trimColor, null,
        );
      } else if (bandTop > 0 || lowerTop > Math.max(0.02, minHeight) + 0.3) {
        // Thin coping lip on the lower roof edge at the setback.
        pushWallQuad(
          trimGroups, 'trim', trimMat,
          ax, az, bx, bz,
          lowerTop, lowerTop + 0.18,
          0, Math.max(1, edgeLen / 2.4),
          0, 0.1,
          flipEdges, trimColor, null,
        );
      }

      // Protruding string-course / cornice above the shopfront band.
      if (bandTop > 0 && facing && edgeLen > 1.5 && r(`cor${iEdge}`) < 0.48) {
        const cE = frame.midE + frame.ne * 0.03;
        const cN = frame.midN + frame.nn * 0.03;
        const course = makeBoxRotated(
          cE, cN, bandTop + 0.07, Math.max(0.5, edgeLen - 0.18), 0.16, 0.24, rotY,
        );
        pushColored(trimGroups, 'trim', trimMat, course, trimColor);
      }

      if (bandTop > 0) {
        // First-floor Korean shop signboards (one per shop bay). Atlas cells are
        // 2:1, so size each quad as 2*signH wide (centered in its bay) to keep
        // the artwork unstretched.
        const bayLen = edgeLen / bays;
        const signH = clamp(bandTop * (0.26 + r(`sh${iEdge}`) * 0.06), 0.78, 1.25);
        const signTop = bandTop - 0.17;
        for (let k = 0; k < bays; k++) {
          const useLabel = isLabelEdge && k === 0;
          const skipRoll = r(`sg${iEdge}:${k}`);
          if (!useLabel && skipRoll > edgeSignDensity) continue;
          const margin = bayLen * 0.06;
          const fitW = Math.max(0.2, bayLen - 2 * margin);
          const hFit = Math.min(signH, fitW / 2, Math.max(0.1, signTop - 0.42));
          if (hFit < 0.24) continue;
          const signW = hFit * 2;
          const wOff = (bayLen - signW) / 2;
          const t0 = (k * bayLen + wOff) / edgeLen;
          const t1 = (k * bayLen + wOff + signW) / edgeLen;
          const signBottom = signTop - hFit;
          if (useLabel) {
            labelHorizontalPlaced++;
            pushSignQuad(
              signGroups, `sign:label:${labelUsable.batch}`, labelEntry.material,
              ax, az, bx, bz, t0, t1, signBottom, signTop, labelCell, flipEdges,
            );
          } else {
            const atlas = textures.signs.horizontal;
            const total = atlas.cols * atlas.rows;
            const idx = Math.floor(r(`sch${iEdge}:${k}`) * total) % total;
            const cell = atlasCellUv(atlas, atlas.cols, atlas.rows, idx);
            pushSignQuad(
              signGroups, 'sign:h', signHMat,
              ax, az, bx, bz, t0, t1, signBottom, signTop, cell, flipEdges,
            );
          }
        }

        // Second-floor sign strips on commercial buildings.
        if (hasUpper && height - bandTop >= 2.6 && (style === 'commercial' || style === 'office') &&
            r(`s2${iEdge}`) < edgeSecondChance) {
          const segs = Math.max(1, Math.round(edgeLen / 3.7));
          const segLen = edgeLen / segs;
          const margin = segLen * 0.05;
          const fitW = Math.max(0.2, segLen - 2 * margin);
          const y1 = Math.min(height - 0.55, bandTop + 1.0);
          const h2 = Math.min(
            clamp(0.68 + r(`s2h${iEdge}`) * 0.28, 0.58, 0.98),
            fitW / 2,
          );
          const y0 = y1 - h2;
          const signW = h2 * 2;
          const wOff = (segLen - signW) / 2;
          const atlas = textures.signs.horizontal;
          const total = atlas.cols * atlas.rows;
          if (y1 - y0 > 0.4) {
            for (let k = 0; k < segs; k++) {
              if (r(`s2k${iEdge}:${k}`) > 0.74) continue;
              const t0 = (k * segLen + wOff) / edgeLen;
              const t1 = (k * segLen + wOff + signW) / edgeLen;
              const idx = Math.floor(r(`s2c${iEdge}:${k}`) * total) % total;
              const cell = atlasCellUv(atlas, atlas.cols, atlas.rows, idx);
              pushSignQuad(
                signGroups, 'sign:h', signHMat,
                ax, az, bx, bz, t0, t1, y0, y1, cell, flipEdges, 0.07,
              );
            }
          }
        }
      } else if (isLabelEdge) {
        // No storefront band: mount the real-name signboard on the wall.
        const availW = edgeLen - 0.9;
        if (availW > 0.8) {
          const baseY = Math.max(0.02, minHeight);
          const hSign = Math.min(1.05, Math.max(0.42, availW / 2), (height - baseY) * 0.42);
          const wSign = hSign * 2;
          let y0 = Math.min(Math.max(baseY + 1.9, 2.2), height - hSign - 0.25);
          if (y0 > baseY + 0.25 && y0 + hSign < height && wSign <= edgeLen - 0.3) {
            const t0 = (edgeLen - wSign) / 2 / edgeLen;
            const t1 = t0 + wSign / edgeLen;
            labelHorizontalPlaced++;
            pushSignQuad(
              signGroups, `sign:label:${labelUsable.batch}`, labelEntry.material,
              ax, az, bx, bz, t0, t1, y0, y0 + hSign, labelCell, flipEdges, 0.075,
            );
          }
        }
      }

      // Projecting / vertical signs. Real-name buildings use the label atlas
      // on a projecting blade sign so the name is readable down the street.
      let labelProjectingUsed = false;
      if (labelUsable && isLabelEdge && frame && edgeLen > 2.0) {
        const baseSignY = bandTop > 0 ? bandTop : Math.max(0.02, minHeight);
        const enoughHeight = height > baseSignY + 2.0;
        const eligibleStyle = style === 'commercial' || style === 'office' ||
          style === 'hotel' || style === 'retail' || bandTop > 0;
        const wantForEdge = iEdge === primaryLabelEdge ||
          r(`lvp${iEdge}`) < Math.max(0.45, verticalSignBase);
        if (enoughHeight && eligibleStyle && wantForEdge) {
          const s = r(`lvs${iEdge}`) < 0.5 ? 0.16 : 0.84;
          const mE = a[0] + (b[0] - a[0]) * s;
          const mN = a[1] + (b[1] - a[1]) * s;
          const vy0 = Math.min(height - 1.05, baseSignY + 0.5 + r(`lvy${iEdge}`) * 0.65);
          const vh = clamp(0.7 + r(`lvh${iEdge}`) * 0.22, 0.66, 0.94);
          const maxSignTop = setbackY > 0 ? setbackY - 0.05 : height - 0.15;
          const vy1 = Math.min(maxSignTop, vy0 + vh);
          const signHgt = vy1 - vy0;
          if (signHgt > 0.45) {
            // Horizontal 2:1 label art on a projecting blade (aspect matches).
            const protrude = Math.min(2.1, Math.max(1.0, signHgt * 2));
            const geom = makeVerticalSignGeometry(
              mE, mN, frame.ne, frame.nn, vy0, vy1, labelCell, protrude,
            );
            pushPlainGeometry(
              signGroups, `sign:label-v:${labelUsable.batch}`, labelEntry.material, geom,
            );
            labelProjectingUsed = true;
          }
        }
      }
      if (!labelProjectingUsed && bandTop > 0 &&
          (style === 'commercial' || style === 'office') && facing &&
          edgeLen > 3.0 && height > bandTop + 2.1 &&
          r(`vs${iEdge}`) < edgeVerticalChance && frame) {
        const s = r(`vsp${iEdge}`) < 0.5 ? 0.12 : 0.88;
        const mE = a[0] + (b[0] - a[0]) * s;
        const mN = a[1] + (b[1] - a[1]) * s;
        const vy0 = bandTop + 0.95 + r(`vsy${iEdge}`) * 1.25;
        const vh = clamp(1.7 + r(`vsh${iEdge}`) * 0.8, 1.6, 2.6);
        const verticalTop = setbackY > 0 ? Math.min(height - 0.2, setbackY - 0.05) : height - 0.2;
        const vy1 = Math.min(verticalTop, vy0 + vh);
        const signHgt = vy1 - vy0;
        if (signHgt > 1.2) {
          const atlas = textures.signs.vertical;
          const total = atlas.cols * atlas.rows;
          const idx = Math.floor(r(`vsc${iEdge}`) * total) % total;
          const cell = atlasCellUv(atlas, atlas.cols, atlas.rows, idx);
          const protrude = signHgt / 2;
          const geom = makeVerticalSignGeometry(
            mE, mN, frame.ne, frame.nn, vy0, vy1, cell, protrude,
          );
          pushPlainGeometry(signGroups, 'sign:v', signVMat, geom);
        }
      }

      if (!frame || edgeLen < 1.2) continue;

      // Fabric awnings over shopfronts.
      if (bandTop > 0 && facing && height > bandTop + 0.5 && edgeLen > 2.0 &&
          r(`aw${iEdge}`) < 0.38) {
        const awW = Math.min(edgeLen * 0.56, 3.6);
        if (awW > 1.4) {
          const cE = frame.midE + frame.ne * 0.45;
          const cN = frame.midN + frame.nn * 0.45;
          const box = makeBoxRotated(cE, cN, bandTop + 0.09, awW, 0.08, 0.9, rotY);
          pushColored(
            propGroups, 'prop:paint', getPaintMaterial(), box,
            pickColor(AWNING_PALETTE, r(`awc${iEdge}`)),
          );
        }
      }

      // Apartment / commercial balconies on a few upper floors.
      if (facing && setbackY === 0 && height > upperBottom + floorHeight * 1.6) {
        const styleBalcony = style === 'apartment' ? 0.62
          : style === 'house' ? 0.3
            : style === 'commercial' ? 0.22
              : style === 'office' ? 0.12 : 0;
        if (styleBalcony > 0 && r(`bal${iEdge}`) < styleBalcony) {
          const floorsAbove = Math.floor((height - upperBottom) / floorHeight);
          if (floorsAbove >= 2) {
            const count = 1 + (r(`baln${iEdge}`) < 0.32 ? 1 : 0);
            for (let k = 0; k < count; k++) {
              const floorIdx = 1 + Math.floor(r(`balf${iEdge}:${k}`) * (floorsAbove - 1));
              const slabY = upperBottom + floorIdx * floorHeight;
              if (slabY + 1.05 > height - 0.25) continue;
              const balW = Math.min(
                edgeLen - 0.45,
                clamp(edgeLen * (0.28 + r(`balw${iEdge}:${k}`) * 0.18), 1.5, 3.4),
              );
              if (balW < 1.1) continue;
              const along = (r(`balp${iEdge}:${k}`) - 0.5) * Math.max(0, edgeLen - balW - 0.4);
              const cE = frame.midE + frame.de * along + frame.ne * 0.44;
              const cN = frame.midN + frame.dn * along + frame.nn * 0.44;
              const balColor = pickColor(BALCONY_PALETTE, r(`balc${iEdge}:${k}`));
              const slab = makeBoxRotated(cE, cN, slabY, balW, 0.12, 0.84, rotY);
              pushColored(trimGroups, 'trim', trimMat, slab, balColor);
              const railE = cE + frame.ne * 0.38;
              const railN = cN + frame.nn * 0.38;
              const rail = makeBoxRotated(railE, railN, slabY + 0.5, balW, 0.86, 0.09, rotY);
              pushColored(trimGroups, 'trim', trimMat, rail, balColor);
            }
          }
        }
      }

      // Wall-mounted AC condenser units.
      if (style !== 'hanok' && height > upperBottom + 1.3 &&
          r(`wac${iEdge}`) < (facing ? 0.5 : 0.16)) {
        const nAc = 1 + (r(`wacn${iEdge}`) < 0.28 ? 1 : 0);
        for (let k = 0; k < nAc; k++) {
          const wallTop = setbackY > 0 ? setbackY : height;
          const y = upperBottom + 1.0 +
            r(`wacy${iEdge}:${k}`) * Math.max(0.4, wallTop - upperBottom - 1.6);
          if (y > wallTop - 0.4) continue;
          const t = 0.16 + r(`wact${iEdge}:${k}`) * 0.68;
          const cE = a[0] + (b[0] - a[0]) * t + frame.ne * 0.17;
          const cN = a[1] + (b[1] - a[1]) * t + frame.nn * 0.17;
          const box = makeBoxRotated(cE, cN, y, 0.82, 0.54, 0.34, rotY);
          pushColored(
            propGroups, 'prop:metal', getMetalMaterial(), box,
            pickColor(AC_PALETTE, r(`wacc${iEdge}:${k}`)),
          );
        }
      }
    }

    // Upper floors + parapet on the inset ring when the building steps back.
    if (setbackY > 0 && topRing !== ring) {
      for (let iEdge = 0; iEdge < topRing.length; iEdge++) {
        const a = topRing[iEdge];
        const b = topRing[(iEdge + 1) % topRing.length];
        const ax = a[0];
        const az = -a[1];
        const bx = b[0];
        const bz = -b[1];
        const edgeLen = Math.hypot(bx - ax, bz - az);
        if (edgeLen < 0.3) continue;
        const segH = height - setbackY;
        if (segH <= 0.05) continue;
        pushWallQuad(
          wallGroups, wallKey, wallMat,
          ax, az, bx, bz,
          setbackY, height,
          0, Math.max(1, Math.round(edgeLen / bayWidth)),
          0, Math.max(1, Math.round(segH / floorHeight)),
          topFlipEdges, bodyColor, wallAtlas,
        );
        pushWallQuad(
          trimGroups, 'trim', trimMat,
          ax, az, bx, bz,
          height, height + parapetH,
          0, Math.max(1, edgeLen / 2.4),
          0, Math.max(0.12, parapetH / 2.0),
          topFlipEdges, trimColor, null,
        );
      }
      // Exposed terrace deck between the outer lower ring and upper ring.
      try {
        const shape = new THREE.Shape();
        shape.moveTo(ring[0][0], ring[0][1]);
        for (let i = 1; i < ring.length; i++) shape.lineTo(ring[i][0], ring[i][1]);
        shape.closePath();
        const hole = new THREE.Path();
        hole.moveTo(topRing[0][0], topRing[0][1]);
        for (let i = topRing.length - 1; i >= 1; i--) hole.lineTo(topRing[i][0], topRing[i][1]);
        hole.closePath();
        shape.holes.push(hole);
        const deck = new THREE.ShapeGeometry(shape, 1);
        deck.rotateX(-Math.PI / 2);
        deck.translate(0, setbackY + 0.02, 0);
        scaleUv(deck, 1 / 3.2, 1 / 3.2);
        pushColored(roofGroups, 'roof:roof_flat', getRoofMaterial('roof_flat'), deck, roofFlatColor);
      } catch {
        // Skip deck triangulation failures.
      }
    }

    // Roof geometry (uses the (possibly inset) top ring).
    if (roofType === 'gable') {
      const span = roofFrame.maxV - roofFrame.minV;
      const overhang = style === 'hanok' ? 0.55 + r('ov') * 0.25 : style === 'church' ? 0.3 : 0.32 + r('ov') * 0.18;
      const rise = style === 'church'
        ? clamp(span * 0.45, 1.4, 4.2)
        : style === 'hanok'
          ? clamp(span * 0.32, 1.0, 2.6)
          : clamp(span * 0.28, 0.7, 2.2);
      const geom = makeGableRoofGeometry(topRing, height + 0.02, overhang, rise);
      pushColored(roofGroups, 'roof:roof_tile', getRoofMaterial('roof_tile'), geom, roofTileColor);
    } else if (roofType === 'hip') {
      const spanV = roofFrame.maxV - roofFrame.minV;
      const spanU = roofFrame.maxU - roofFrame.minU;
      const span = Math.min(spanU, spanV);
      const overhang = 0.3 + r('ov') * 0.2;
      const rise = clamp(span * (0.28 + r('hipr') * 0.14), 0.85, 3.0);
      const geom = makeHipRoofGeometry(topRing, height + 0.02, overhang, rise);
      pushColored(roofGroups, 'roof:roof_tile', getRoofMaterial('roof_tile'), geom, roofTileColor);
    } else if (roofType === 'shed') {
      const spanV = roofFrame.maxV - roofFrame.minV;
      const rise = clamp(spanV * 0.2, 0.55, 1.9);
      const geom = makeShedRoofGeometry(topRing, height + 0.03, 0.24, rise);
      pushColored(roofGroups, 'roof:roof_flat', getRoofMaterial('roof_flat'), geom, roofFlatColor);
    } else if (roofType === 'sawtooth') {
      const geom = makeSawtoothRoofGeometry(
        topRing, height + 0.04, 2 + Math.floor(r('teeth') * 3), 0.9 + r('sawr') * 0.7,
      );
      pushColored(roofGroups, 'roof:roof_flat', getRoofMaterial('roof_flat'), geom, roofFlatColor);
    } else {
      try {
        const shape = new THREE.Shape();
        shape.moveTo(topRing[0][0], topRing[0][1]);
        for (let i = 1; i < topRing.length; i++) shape.lineTo(topRing[i][0], topRing[i][1]);
        shape.closePath();
        const cap = new THREE.ShapeGeometry(shape, 1);
        cap.rotateX(-Math.PI / 2);
        cap.translate(0, height + 0.1, 0);
        scaleUv(
          cap,
          1 / (style === 'hanok' || style === 'house' ? 2.8 : 6.5),
          1 / (style === 'hanok' || style === 'house' ? 2.8 : 6.5),
        );
        pushColored(roofGroups, 'roof:roof_flat', getRoofMaterial('roof_flat'), cap, roofFlatColor);
      } catch {
        // Skip triangulation failures.
      }
    }

    // Rooftop props on flat roofs (water tanks, condensers, stair penthouses, vents).
    if (roofType === 'flat' && topArea >= 40) {
      const propMetal = getMetalMaterial();
      const propConcrete = getPropConcreteMaterial();
      const propTop = height + 0.14;
      let topCx = cxN, topCy = cyN;
      if (topRing !== ring) {
        topCx = 0; topCy = 0;
        for (const p of topRing) { topCx += p[0]; topCy += p[1]; }
        topCx /= topRing.length; topCy /= topRing.length;
      }
      const fitsRect = (e, n, bw, bd) => {
        const hw = bw / 2;
        const hd = bd / 2;
        const pts = [
          [e, n],
          [e - hw, n - hd], [e + hw, n - hd], [e + hw, n + hd], [e - hw, n + hd],
          [e - hw, n], [e + hw, n], [e, n - hd], [e, n + hd],
        ];
        for (const [pe, pn] of pts) {
          if (!pointInPolygon(pe, pn, topRing)) return false;
        }
        return true;
      };
      const placeRect = (bw, bd, salt) => {
        if (fitsRect(topCx, topCy, bw, bd)) return { e: topCx, n: topCy, bw, bd };
        const maxR = 0.27 * Math.sqrt(topArea);
        for (let t = 0; t < 8; t++) {
          const ang = r(`${salt}:a${t}`) * Math.PI * 2;
          const rad = Math.sqrt(r(`${salt}:r${t}`)) * maxR;
          const e = topCx + Math.cos(ang) * rad;
          const n = topCy + Math.sin(ang) * rad;
          for (const s of [1, 0.62, 0.4]) {
            if (fitsRect(e, n, bw * s, bd * s)) return { e, n, bw: bw * s, bd: bd * s };
          }
        }
        return null;
      };

      if (topArea >= 120 && height >= 7 && r('pent') < 0.52) {
        const spot = placeRect(1.8 + r('pw') * 1.2, 1.5 + r('pd') * 1.0, 'pent');
        if (spot) {
          const ph = 2.1 + r('ph') * 0.8;
          const box = makeBoxGeometry(spot.e, spot.n, propTop, spot.bw, ph, spot.bd);
          pushColored(propGroups, 'prop:concrete', propConcrete, box, pickColor(PENTHOUSE_PALETTE, r('pentc')));
        }
      }
      const tankChance = style === 'office' || style === 'apartment' ? 0.46 : 0.32;
      if (r('tank') < tankChance) {
        const diam = 1.3 + r('td') * 0.7;
        const spot = placeRect(diam, diam, 'tank');
        if (spot) {
          const th = 1.05 + r('th') * 1.0;
          const rad = Math.min(spot.bw, spot.bd) * 0.5;
          const cyl = makeCylinderGeometry(spot.e, spot.n, propTop, rad, rad, th, 10);
          pushColored(propGroups, 'prop:metal', propMetal, cyl, pickColor(TANK_PALETTE, r('tc')));
        }
      }
      if (topArea >= 70) {
        const count = clamp(Math.round(topArea / 130 + r('acn') * 1.2), 1, 4);
        for (let k = 0; k < count; k++) {
          const bw = 0.85 + r(`acw${k}`) * 0.55;
          const bd = 0.6 + r(`acd${k}`) * 0.4;
          const spot = placeRect(bw, bd, `ac${k}`);
          if (!spot) continue;
          const ph = 0.55 + r(`ach${k}`) * 0.35;
          const box = makeBoxGeometry(spot.e, spot.n, propTop, spot.bw, ph, spot.bd);
          pushColored(propGroups, 'prop:metal', propMetal, box, pickColor(AC_PALETTE, r(`acc${k}`)));
        }
      }
      if (r('vent') < 0.4) {
        const nV = 1 + Math.floor(r('ventn') * 2);
        for (let k = 0; k < nV; k++) {
          const spot = placeRect(0.36, 0.36, `vent${k}`);
          if (!spot) continue;
          const vh = 0.55 + r(`vh${k}`) * 0.55;
          const cyl = makeCylinderGeometry(spot.e, spot.n, propTop, 0.09, 0.11, vh, 6);
          pushColored(propGroups, 'prop:metal', propMetal, cyl, new THREE.Color(0x9aa0a4));
        }
      }
    }

    if (!context.placedFacades) context.placedFacades = [];
    context.placedFacades.push({
      e: cxN, n: cyN, style, cellVariant, colorHex: bodyColor.getHex(), storeVariant,
    });
  }

  function setWorld(world) {
    if (disposed) return;
    clearWorld();
    if (!world || typeof world !== 'object') {
      postfx.reset();
      return;
    }
    const context = detectRegion(world);

    // Parse roads once: used for building classification, paving, furniture and crossings.
    const roadInfos = [];
    const majorSegments = [];
    for (const road of world.roads || []) {
      try {
        const pts = cleanPolyline(road?.points);
        if (!pts) continue;
        const type = String(road?.type || '').toLowerCase();
        const ped = PEDESTRIAN_ROADS.has(type);
        const rawWidth = Number(road?.width);
        let width = Number.isFinite(rawWidth) && rawWidth > 0
          ? rawWidth
          : (ROAD_DEFAULT_WIDTHS[type] ?? 6);
        if (ped) width = clamp(width, 1.8, 12);
        else width = clamp(width, 2.8, 32);
        const rawLanes = Number(road?.lanes);
        let lanes = Number.isFinite(rawLanes) && rawLanes >= 1
          ? clamp(Math.round(rawLanes), 1, 10)
          : clamp(Math.floor(width / 3.5), 1, 8);
        if (ped) lanes = 0;
        const matKey = ROAD_MATERIAL[type] || 'minor';
        const sidewalkSides = parseSidewalkSides(road);
        // Realistic sidewalk widths: 2.2–3.2m (wider on major roads).
        const swSeed = hash01(`${road?.id ?? ''}:${type}:sw`);
        const sidewalkWidth = matKey === 'major'
          ? 2.55 + swSeed * 0.65
          : 2.2 + swSeed * 0.9;
        const info = {
          road, id: road?.id, pts, type, width, half: width / 2, ped, matKey,
          lanes, sidewalkSides, sidewalkWidth,
        };
        roadInfos.push(info);
        if (!ped && width >= 6.4 && (matKey === 'major' || matKey === 'secondary')) {
          for (let i = 0; i < pts.length - 1; i++) {
            const a = pts[i], b = pts[i + 1];
            majorSegments.push({ ax: a[0], ay: a[1], bx: b[0], by: b[1] });
          }
        }
      } catch {
        // skip malformed road
      }
    }
    context.roadInfos = roadInfos;
    context.nearMajor = (e, n, maxDist = 16) => {
      for (let i = 0; i < majorSegments.length; i++) {
        const s = majorSegments[i];
        const minE = Math.min(s.ax, s.bx) - maxDist;
        const maxE = Math.max(s.ax, s.bx) + maxDist;
        if (e < minE || e > maxE) continue;
        const minN = Math.min(s.ay, s.by) - maxDist;
        const maxN = Math.max(s.ay, s.by) + maxDist;
        if (n < minN || n > maxN) continue;
        if (pointToSegment(e, n, s.ax, s.ay, s.bx, s.by).dist <= maxDist) return true;
      }
      return false;
    };

    // Spatial index of road segments for intersection clipping and tree placement.
    const roadGridCell = 32;
    const roadGridPad = 2.4;
    const roadSegGrid = new Map();
    for (let ri = 0; ri < roadInfos.length; ri++) {
      const info = roadInfos[ri];
      const pts = info.pts;
      for (let pi = 0; pi < pts.length - 1; pi++) {
        const a = pts[pi], b = pts[pi + 1];
        if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 1e-4) continue;
        const seg = {
          ax: a[0], ay: a[1], bx: b[0], by: b[1],
          half: info.half, roadIdx: ri, ped: info.ped,
        };
        const pad = info.half + roadGridPad;
        const gx0 = Math.floor((Math.min(a[0], b[0]) - pad) / roadGridCell);
        const gx1 = Math.floor((Math.max(a[0], b[0]) + pad) / roadGridCell);
        const gy0 = Math.floor((Math.min(a[1], b[1]) - pad) / roadGridCell);
        const gy1 = Math.floor((Math.max(a[1], b[1]) + pad) / roadGridCell);
        for (let gx = gx0; gx <= gx1; gx++) {
          for (let gy = gy0; gy <= gy1; gy++) {
            const gk = `${gx}:${gy}`;
            let arr = roadSegGrid.get(gk);
            if (!arr) {
              arr = [];
              roadSegGrid.set(gk, arr);
            }
            arr.push(seg);
          }
        }
      }
    }
    const nearRoad = (e, n, selfRoadIdx, margin, includePed = true) => {
      const arr = roadSegGrid.get(`${Math.floor(e / roadGridCell)}:${Math.floor(n / roadGridCell)}`);
      if (!arr) return false;
      for (let i = 0; i < arr.length; i++) {
        const seg = arr[i];
        if (selfRoadIdx >= 0 && seg.roadIdx === selfRoadIdx) continue;
        if (!includePed && seg.ped) continue;
        if (pointToSegment(e, n, seg.ax, seg.ay, seg.bx, seg.by).dist < seg.half + margin) {
          return true;
        }
      }
      return false;
    };
    // Distance from a point to the nearest road edge (negative inside a road).
    const nearestRoadGap = (e, n, includePed = false) => {
      const gx = Math.floor(e / roadGridCell);
      const gy = Math.floor(n / roadGridCell);
      let best = Infinity;
      for (let dx = -1; dx <= 1; dx++) {
        for (let dy = -1; dy <= 1; dy++) {
          const arr = roadSegGrid.get(`${gx + dx}:${gy + dy}`);
          if (!arr) continue;
          for (let i = 0; i < arr.length; i++) {
            const seg = arr[i];
            if (!includePed && seg.ped) continue;
            const d = pointToSegment(e, n, seg.ax, seg.ay, seg.bx, seg.by).dist - seg.half;
            if (d < best) best = d;
          }
        }
      }
      return best;
    };
    context.nearestRoadGap = nearestRoadGap;

    // Building footprints.
    const entries = [];
    for (let i = 0; i < (world.buildings || []).length; i++) {
      try {
        const building = world.buildings[i];
        const ring = cleanRing(building?.outline);
        if (!ring) continue;
        const area = ringArea(ring);
        if (area < MIN_POLYGON_AREA) continue;
        let cx = 0, cy = 0, minE = Infinity, maxE = -Infinity, minN = Infinity, maxN = -Infinity;
        for (const p of ring) {
          cx += p[0]; cy += p[1];
          if (p[0] < minE) minE = p[0];
          if (p[0] > maxE) maxE = p[0];
          if (p[1] < minN) minN = p[1];
          if (p[1] > maxN) maxN = p[1];
        }
        const en = {
          index: i, building, ring, area,
          cx: cx / ring.length, cy: cy / ring.length,
          minE, maxE, minN, maxN,
        };
        en.classified = classifyBuilding(building, ring, context, 0, en.cx, en.cy);
        entries.push(en);
      } catch {
        // skip malformed footprint
      }
    }

    // Collect real names: building.name tags plus OSM POI labels matched to
    // their containing/adjacent building. Prioritise commercial buildings and
    // names close to the camera start / road routes when there are too many.
    const labelByBuilding = new Map();
    context.labelByBuilding = labelByBuilding;
    context.labelCellByBuilding = labelByBuilding;
    const labelCandidates = [];
    for (let ei = 0; ei < entries.length; ei++) {
      const en = entries[ei];
      let bname = en.building?.name;
      if (Array.isArray(bname)) bname = bname[0];
      bname = String(bname ?? '').replace(/\s+/g, ' ').trim();
      if (bname && bname.length <= 30) {
        labelCandidates.push({ ei, name: bname, kind: '', source: 'building' });
      }
    }
    if (world.labels?.length && entries.length) {
      for (const label of world.labels) {
        try {
          const name = String(label?.name || '').replace(/\s+/g, ' ').trim();
          if (!name || name.length > 30) continue;
          const kind = String(label?.kind || '').toLowerCase();
          if (ADMIN_LABEL_KINDS.has(kind)) continue;
          const lx = Number(label?.x);
          const ly = Number(label?.y);
          if (!Number.isFinite(lx) || !Number.isFinite(ly)) continue;
          let insideBest = -1, insideArea = Infinity, nearBest = -1, nearDist = 14;
          for (let ei = 0; ei < entries.length; ei++) {
            const en = entries[ei];
            if (lx < en.minE - 14 || lx > en.maxE + 14 || ly < en.minN - 14 || ly > en.maxN + 14) continue;
            if (lx >= en.minE && lx <= en.maxE && ly >= en.minN && ly <= en.maxN &&
                pointInPolygon(lx, ly, en.ring)) {
              if (en.area < insideArea) {
                insideArea = en.area;
                insideBest = ei;
              }
            }
            // Outside the footprint: match by nearest wall, not centroid, so an
            // elongated or L-shaped building attaches labels to the right facade.
            const d = pointToRingBoundaryDistance(lx, ly, en.ring);
            if (d < nearDist) {
              nearDist = d;
              nearBest = ei;
            }
          }
          const ei = insideBest >= 0 ? insideBest : nearBest;
          if (ei < 0) continue;
          labelCandidates.push({ ei, name, kind, source: 'label', lx, ly });
        } catch {
          // skip malformed label
        }
      }
    }
    if (labelCandidates.length) {
      const commercialKind = /shop|restaurant|cafe|fast_food|bakery|bank|supermarket|convenience|department|mall|hotel|motel|office|company|pharmacy|clinic|dentist|doctors|hospital|cinema|theatre|bar|pub|fuel|store|hairdresser|beauty|fitness|gym|academy|kindergarten|estate|travel|agency|financial|real_estate/;
      const scored = [];
      for (const cand of labelCandidates) {
        const en = entries[cand.ei];
        const cls = en.classified;
        if (!cls) continue;
        let score = 0;
        if (cls.style === 'commercial' || cls.style === 'office') score += 0.9;
        else if (cls.style === 'apartment') score += 0.35;
        else if (cls.style === 'house') score += 0.12;
        else score += 0.2;
        if (cand.source === 'building') score += 0.45;
        if (cand.kind && commercialKind.test(cand.kind)) score += 0.28;
        if (cand.kind === 'place_of_worship' || cand.kind === 'museum' || cand.kind === 'tourism') score += 0.1;
        const px = cand.lx ?? en.cx;
        const py = cand.ly ?? en.cy;
        const dist = Math.hypot(px, py);
        score += Math.max(0, 1 - dist / 280) * 1.1;
        // Prefer names on buildings close to a road frontage.
        const gap = nearestRoadGap(en.cx, en.cy, false);
        if (Number.isFinite(gap)) score += Math.max(0, 1 - Math.abs(gap + 4) / 18) * 0.35;
        if (cls.area < 90) score += 0.08;
        scored.push({ ...cand, score });
      }
      scored.sort((a, b) => b.score - a.score);
      const maxBatches = isMobile ? 2 : 3;
      const maxUnique = maxBatches * 32;
      const usedBuildings = new Set();
      const texts = [];
      const textIndex = new Map();
      const assignments = [];
      for (const cand of scored) {
        if (usedBuildings.has(cand.ei)) continue;
        let idx = textIndex.get(cand.name);
        if (idx === undefined) {
          if (texts.length >= maxUnique) continue;
          idx = texts.length;
          textIndex.set(cand.name, idx);
          texts.push(cand.name);
        }
        usedBuildings.add(cand.ei);
        assignments.push({ ei: cand.ei, name: cand.name, idx });
      }
      if (assignments.length) {
        const batches = Math.ceil(texts.length / 32);
        for (let b = 0; b < batches; b++) {
          const batchTexts = texts.slice(b * 32, b * 32 + 32);
          const atlas = createLabelSignAtlas(renderer, batchTexts);
          if (!atlas) continue;
          const material = new THREE.MeshStandardMaterial({
            map: atlas.texture,
            roughness: 0.56,
            metalness: 0.04,
            emissive: 0xffffff,
            emissiveMap: atlas.texture,
            emissiveIntensity: 0.3,
            envMapIntensity: 0.55,
          });
          applyEnvMapToMaterial(material);
          labelAtlases.push({ atlas, material, texture: atlas.texture, key: `label:${b}` });
        }
        for (const a of assignments) {
          const batch = Math.floor(a.idx / 32);
          const cell = a.idx % 32;
          if (batch < labelAtlases.length) {
            labelByBuilding.set(a.ei, { batch, cell });
          }
        }
      }
    }
    context.labelAtlases = labelAtlases;

    const wallGroups = new Map();
    const roofGroups = new Map();
    const storeGroups = new Map();
    const trimGroups = new Map();
    const propGroups = new Map();
    const signGroups = new Map();
    const groups = { wallGroups, roofGroups, storeGroups, trimGroups, propGroups, signGroups };

    for (let i = 0; i < entries.length; i++) {
      try {
        addBuilding(entries[i], context, groups, i);
      } catch {
        // Skip malformed footprints.
      }
    }

    const roadGroups = new Map();
    const sidewalkGeoms = [];
    const pedGeoms = [];
    const laneYellowGeoms = [];
    const laneWhiteGeoms = [];
    const patchQuads = [];
    const crosswalkQuads = [];
    const crossings = [];
    const maxPatches = isMobile ? 70 : 170;

    // Vertical layering (meters) keeps overlapping ground ribbons from
    // z-fighting: minor < secondary < major < patches < lanes < crosswalks <
    // pedestrian paths < raised sidewalks/curbs.
    for (let ri = 0; ri < roadInfos.length; ri++) {
      try {
        const info = roadInfos[ri];
        const { pts, width, half, ped, matKey, id } = info;
        if (ped) {
          const pedSlot = Math.floor(hash01(`${ri}:${id}:py`) * 4) % 4;
          const geom = buildRibbonGeometry(pts, half, 0.082 + pedSlot * 0.003, 0.72, 0.72);
          if (geom) pedGeoms.push(geom);
          continue;
        }
        // Distinct surface height per road class plus a small per-road slot so
        // same-class crossings never share a coplanar surface.
        const roadSlot = Math.floor(hash01(`${ri}:${id}:ry`) * 6) % 6;
        const roadBase = matKey === 'major' ? 0.048 : matKey === 'secondary' ? 0.030 : 0.012;
        const surfaceY = roadBase + roadSlot * 0.003;
        // Road surface.
        const geom = buildRibbonGeometry(pts, half, surfaceY, 0.24, 0.24);
        if (geom) {
          let entry = roadGroups.get(matKey);
          if (!entry) entry = { material: getAsphaltMaterial(matKey), geometries: [] };
          entry.geometries.push(geom);
          roadGroups.set(matKey, entry);
        }
        // Raised sidewalk strips with vertical curb faces. Widths are 2.2–3.2m
        // and the OSM sidewalk tag controls which sides exist (both / left /
        // right / no). Clip each side's curb/sidewalk run so it stops before
        // intersecting roads, their sidewalks, and road ends.
        const swWidth = info.sidewalkWidth || 2.5;
        for (const side of info.sidewalkSides || [-1, 1]) {
          const edgeLine = offsetPolyline(pts, side * half);
          if (!edgeLine) continue;
          const safeSidewalk = (e, n) => !nearRoad(e, n, ri, swWidth + 0.3, false);
          const runs = clipPolylineRuns(edgeLine, safeSidewalk, 1.8);
          for (const run of runs) {
            const curb = buildCurbEdgeGeometry(run, 0.0, 0.15, side);
            if (curb) sidewalkGeoms.push(curb);
            const swLine = offsetPolyline(run, side * swWidth / 2);
            const sw = swLine
              ? buildRibbonGeometry(swLine, swWidth / 2, 0.15, 0.62, 0.54)
              : null;
            if (sw) sidewalkGeoms.push(sw);
          }
        }
        // Lane markings derived from road.lanes / road.width: yellow centre
        // line (double solid on wider roads, dashed on narrower 2-lane roads),
        // dashed white same-direction separators, and solid white edge lines.
        // Narrow roads (or single-lane ways) get no painted markings.
        const laneY = surfaceY + 0.010;
        const lanes = info.lanes || 0;
        if (width >= 6.0 && lanes >= 2) {
          const safeLane = (e, n) => !nearRoad(e, n, ri, 1.0, false);
          const laneRuns = clipPolylineRuns(pts, safeLane, 2.0);
          const basePhase = hash01(id) * 4;
          const lanePts = cleanPolyline(pts);
          const laneW = width / lanes;
          const centerK = Math.floor(lanes / 2);
          const centerOffset = -half + centerK * laneW;
          const doubleYellow = (matKey === 'major' || matKey === 'secondary') && width >= 8.0;
          for (const run of laneRuns) {
            const phase = basePhase + (lanePts ? polylineStartDistance(lanePts, run[0]) : 0);
            if (Math.abs(centerOffset) <= half - 0.5) {
              const centerRun = offsetPolyline(run, centerOffset);
              if (centerRun) {
                if (doubleYellow) {
                  for (const off of [-0.11, 0.11]) {
                    const line = offsetPolyline(centerRun, off);
                    if (!line) continue;
                    const g = buildRibbonGeometry(line, 0.05, laneY, 1, 1);
                    if (g) laneYellowGeoms.push(g);
                  }
                } else {
                  const dash = buildDashedRibbon(centerRun, 0.14, 2.6, 3.0, laneY, phase);
                  if (dash) laneYellowGeoms.push(dash);
                }
              }
            }
            if (lanes >= 3 && width >= 7.0) {
              for (let k = 1; k < lanes; k++) {
                if (k === centerK) continue;
                const off = -half + k * laneW;
                if (Math.abs(off) > half - 0.65) continue;
                if (Math.abs(off - centerOffset) < 0.5) continue;
                const sepRun = offsetPolyline(run, off);
                if (!sepRun) continue;
                const dash = buildDashedRibbon(sepRun, 0.12, 2.2, 3.4, laneY, phase + k * 0.7);
                if (dash) laneWhiteGeoms.push(dash);
              }
            }
          }
        }
        if (width >= 6.4 && lanes >= 2) {
          for (const side of [-1, 1]) {
            const edge = offsetPolyline(pts, side * (half - 0.45));
            if (!edge) continue;
            const safeEdge = (e, n) => !nearRoad(e, n, ri, 1.0, false);
            const edgeRuns = clipPolylineRuns(edge, safeEdge, 2.0);
            for (const run of edgeRuns) {
              const line = buildRibbonGeometry(run, 0.06, laneY, 1, 1);
              if (line) laneWhiteGeoms.push(line);
            }
          }
        }
        // Asphalt repair patches.
        if (width >= 6 && patchQuads.length < maxPatches) {
          const step = isMobile ? 64 : 36;
          const samples = sampleAlong(pts, step, hash01(`${id}:patch`) * step);
          for (let j = 0; j < samples.length && patchQuads.length < maxPatches; j++) {
            const sm = samples[j];
            if (sm.dist < 6) continue;
            if (hash01(`${id}:ph:${j}`) > 0.55) continue;
            const pE = sm.dn, pN = -sm.de;
            const pw = width * (0.18 + hash01(`${id}:pw:${j}`) * 0.26);
            const pl = 2.0 + hash01(`${id}:pl:${j}`) * 4.5;
            const oe = sm.e + pE * (hash01(`${id}:po:${j}`) - 0.5) * width * 0.34;
            const on = sm.n + pN * (hash01(`${id}:po:${j}`) - 0.5) * width * 0.34;
            if (nearRoad(oe, on, ri, 2.0, false)) continue;
            const corners = [
              [oe - sm.de * pl / 2 - pE * pw / 2, on - sm.dn * pl / 2 - pN * pw / 2],
              [oe + sm.de * pl / 2 - pE * pw / 2, on + sm.dn * pl / 2 - pN * pw / 2],
              [oe + sm.de * pl / 2 + pE * pw / 2, on + sm.dn * pl / 2 + pN * pw / 2],
              [oe - sm.de * pl / 2 + pE * pw / 2, on - sm.dn * pl / 2 + pN * pw / 2],
            ];
            const shade = 0.72 + hash01(`${id}:ps:${j}`) * 0.34;
            const warm = hash01(`${id}:pd:${j}`) > 0.5;
            const color = new THREE.Color(
              shade * (warm ? 1.02 : 0.87),
              shade * (warm ? 1.0 : 0.87),
              shade * (warm ? 0.97 : 0.9),
            );
            patchQuads.push({ corners, y: surfaceY + 0.005, color });
          }
        }
      } catch {
        // skip malformed road
      }
    }

    // Zebra crossings at wider intersections and road ends.
    const vehWide = roadInfos.filter((r) => !r.ped && r.width >= 5.5);
    const addCrossing = (e, n, de, dn, width) => {
      if (crossings.length >= (isMobile ? 40 : 90)) return;
      for (const c of crossings) {
        if (Math.hypot(c.e - e, c.n - n) < 11) return;
      }
      crossings.push({ e, n, de, dn, width });
    };
    for (const A of vehWide) {
      if (A.width < 6) continue;
      const pts = A.pts;
      for (let vi = 0; vi < pts.length; vi++) {
        const P = pts[vi];
        const prev = pts[Math.max(0, vi - 1)];
        const next = pts[Math.min(pts.length - 1, vi + 1)];
        let ade = next[0] - prev[0];
        let adn = next[1] - prev[1];
        const al = Math.hypot(ade, adn);
        if (al < 1e-5) continue;
        ade /= al; adn /= al;
        let bestB = null;
        let bestDist = 3.6;
        for (const B of vehWide) {
          if (B === A) continue;
          for (let si = 0; si < B.pts.length - 1; si++) {
            const p0 = B.pts[si], p1 = B.pts[si + 1];
            if (P[0] < Math.min(p0[0], p1[0]) - 4 || P[0] > Math.max(p0[0], p1[0]) + 4 ||
                P[1] < Math.min(p0[1], p1[1]) - 4 || P[1] > Math.max(p0[1], p1[1]) + 4) continue;
            const res = pointToSegment(P[0], P[1], p0[0], p0[1], p1[0], p1[1]);
            if (res.dist < bestDist) {
              const bde = p1[0] - p0[0], bdn = p1[1] - p0[1];
              const bl = Math.hypot(bde, bdn) || 1;
              const cross = Math.abs(ade * (bdn / bl) - adn * (bde / bl));
              if (cross > 0.4) {
                bestDist = res.dist;
                bestB = { width: B.width };
              }
            }
          }
        }
        if (bestB) {
          const sgn = hash01(`${A.id}:cs:${vi}`) > 0.5 ? 1 : -1;
          const off = bestB.width * 0.5 + 2.6;
          addCrossing(P[0] + ade * off * sgn, P[1] + adn * off * sgn, ade, adn, A.width);
        }
      }
    }
    const worldRadius = Number(world.radius) || 300;
    for (const A of vehWide) {
      if (A.width < 7) continue;
      for (const end of [0, A.pts.length - 1]) {
        const P = A.pts[end];
        if (Math.hypot(P[0], P[1]) < worldRadius * 0.78) continue;
        const other = A.pts[end === 0 ? 1 : A.pts.length - 2];
        const de = P[0] - other[0];
        const dn = P[1] - other[1];
        const l = Math.hypot(de, dn) || 1;
        addCrossing(P[0] - (de / l) * 5.0, P[1] - (dn / l) * 5.0, -de / l, -dn / l, A.width);
      }
    }
    for (const c of crossings) {
      const pE = -c.dn, pN = c.de;
      const across = c.width * 0.84;
      const sw = 0.5, gap = 0.5, depth = 3.0;
      const count = Math.max(2, Math.floor((across + gap) / (sw + gap)));
      const span = count * sw + (count - 1) * gap;
      for (let k = 0; k < count; k++) {
        const off = -span / 2 + sw / 2 + k * (sw + gap);
        const ce = c.e + pE * off;
        const cn = c.n + pN * off;
        crosswalkQuads.push([
          [ce - c.de * depth / 2 - pE * sw / 2, cn - c.dn * depth / 2 - pN * sw / 2],
          [ce + c.de * depth / 2 - pE * sw / 2, cn + c.dn * depth / 2 - pN * sw / 2],
          [ce + c.de * depth / 2 + pE * sw / 2, cn + c.dn * depth / 2 + pN * sw / 2],
          [ce - c.de * depth / 2 + pE * sw / 2, cn - c.dn * depth / 2 + pN * sw / 2],
        ]);
      }
    }
    const crossGeom = groundQuadsGeometry(crosswalkQuads, 0.078, 0.4);
    if (crossGeom) laneWhiteGeoms.push(crossGeom);

    // Footprint occupancy grid for placing street furniture outside buildings.
    const gridCell = 24;
    const footprintGrid = new Map();
    for (let ei = 0; ei < entries.length; ei++) {
      const en = entries[ei];
      const x0 = Math.floor(en.minE / gridCell);
      const x1 = Math.floor(en.maxE / gridCell);
      const y0 = Math.floor(en.minN / gridCell);
      const y1 = Math.floor(en.maxN / gridCell);
      for (let gx = x0; gx <= x1; gx++) {
        for (let gy = y0; gy <= y1; gy++) {
          const gk = `${gx}:${gy}`;
          let arr = footprintGrid.get(gk);
          if (!arr) {
            arr = [];
            footprintGrid.set(gk, arr);
          }
          arr.push(ei);
        }
      }
    }
    const isOccupied = (e, n) => {
      const arr = footprintGrid.get(`${Math.floor(e / gridCell)}:${Math.floor(n / gridCell)}`);
      if (!arr) return false;
      for (const ei of arr) {
        if (pointInPolygon(e, n, entries[ei].ring)) return true;
      }
      return false;
    };

    // Street furniture (merged into a few vertex-colored materials).
    const propMetal = getMetalMaterial();
    const propConcrete = getPropConcreteMaterial();
    const propPaint = getPaintMaterial();
    const propFoliage = getFoliageMaterial();
    const COL = (h) => new THREE.Color(h);
    const LAMP_POLE = COL(0x454c53);
    const LAMP_HEAD = COL(0xe8dfc8);
    const POLE_CONC = COL(0x8f8c84);
    const POLE_ARM = COL(0x555a5f);
    const BOLLARD_DARK = COL(0x3d444a);
    const BOLLARD_YELLOW = COL(0xc7a13a);
    const PLANTER = COL(0x989288);
    const PLANTER_RIM = COL(0x7a756c);
    const BIN_COLORS = [COL(0x2f5a45), COL(0x385a72), COL(0x5a5f63), COL(0x7a3b33)];
    const SIGN_COLORS = [COL(0x2b5fa8), COL(0xb33a2e), COL(0xe8e6e0), COL(0x2f744d)];
    const FOLIAGE = [COL(0x5e8048), COL(0x6f925b), COL(0x527141), COL(0x7a9a62)];

    const addLamp = (e, n, armE, armN) => {
      pushColored(propGroups, 'prop:metal', propMetal, makeCylinderGeometry(e, n, 0.1, 0.065, 0.095, 5.4, 6), LAMP_POLE);
      pushColored(propGroups, 'prop:metal', propMetal, makeCylinderGeometry(e, n, 0.1, 0.115, 0.13, 0.32, 6), LAMP_POLE);
      const rotY = Math.atan2(armN, armE);
      pushColored(
        propGroups, 'prop:metal', propMetal,
        makeBoxRotated(e + armE * 0.62, n + armN * 0.62, 5.42, 1.3, 0.075, 0.075, rotY),
        LAMP_POLE,
      );
      pushColored(
        propGroups, 'prop:paint', propPaint,
        makeBoxRotated(e + armE * 1.25, n + armN * 1.25, 5.34, 0.5, 0.14, 0.22, rotY),
        LAMP_HEAD,
      );
    };
    const addUtilityPole = (e, n, rotY) => {
      pushColored(propGroups, 'prop:concrete', propConcrete, makeCylinderGeometry(e, n, 0.1, 0.1, 0.15, 8.0, 7), POLE_CONC);
      pushColored(propGroups, 'prop:metal', propMetal, makeBoxRotated(e, n, 7.1, 1.9, 0.1, 0.1, rotY), POLE_ARM);
      pushColored(propGroups, 'prop:metal', propMetal, makeBoxRotated(e, n, 7.55, 1.3, 0.08, 0.08, rotY), POLE_ARM);
      pushColored(propGroups, 'prop:metal', propMetal, makeCylinderGeometry(e, n, 6.0, 0.2, 0.2, 0.5, 7), COL(0x8d9499));
    };
    const addBollard = (e, n, yellow) => {
      pushColored(propGroups, 'prop:paint', propPaint, makeCylinderGeometry(e, n, 0.08, 0.07, 0.085, 0.78, 6), yellow ? BOLLARD_YELLOW : BOLLARD_DARK);
      if (!yellow) pushColored(propGroups, 'prop:paint', propPaint, makeCylinderGeometry(e, n, 0.62, 0.079, 0.079, 0.1, 6), BOLLARD_YELLOW);
    };
    const addPlanter = (e, n, r) => {
      pushColored(propGroups, 'prop:concrete', propConcrete, makeBoxGeometry(e, n, 0.1, 1.0, 0.52, 0.56), PLANTER);
      pushColored(propGroups, 'prop:concrete', propConcrete, makeBoxGeometry(e, n, 0.56, 1.06, 0.07, 0.62), PLANTER_RIM);
      for (let k = 0; k < 2; k++) {
        const g = new THREE.IcosahedronGeometry(0.25 + r * 0.1, 0);
        g.scale(1, 0.82, 1);
        g.translate(e + (k ? 0.18 : -0.16), 0.85 + r * 0.14, -n + (k ? -0.05 : 0.05));
        pushColored(propGroups, 'prop:foliage', propFoliage, g, FOLIAGE[(Math.floor(r * 37) + k) % FOLIAGE.length]);
      }
    };
    const addBin = (e, n, idx) => {
      pushColored(propGroups, 'prop:paint', propPaint, makeCylinderGeometry(e, n, 0.1, 0.2, 0.22, 0.82, 8), BIN_COLORS[idx % BIN_COLORS.length]);
      pushColored(propGroups, 'prop:paint', propPaint, makeCylinderGeometry(e, n, 0.9, 0.23, 0.23, 0.08, 8), COL(0x3e4347));
    };
    const addTrafficSign = (e, n, rotY, idx) => {
      pushColored(propGroups, 'prop:metal', propMetal, makeCylinderGeometry(e, n, 0.1, 0.045, 0.055, 2.85, 6), POLE_ARM);
      pushColored(
        propGroups, 'prop:paint', propPaint,
        makeBoxRotated(e, n, 2.72, 0.62, 0.62, 0.045, rotY),
        SIGN_COLORS[idx % SIGN_COLORS.length],
      );
    };

    const maxLamps = isMobile ? 110 : 240;
    const maxPoles = isMobile ? 90 : 200;
    const maxBollards = isMobile ? 150 : 340;
    const maxPlanters = isMobile ? 45 : 110;
    const maxBins = isMobile ? 35 : 80;
    const maxTraffic = isMobile ? 20 : 48;
    let nLamps = 0, nPoles = 0, nBollards = 0, nPlanters = 0, nBins = 0, nTraffic = 0;

    for (let ri = 0; ri < roadInfos.length; ri++) {
      const info = roadInfos[ri];
      const { pts, width, half, ped, matKey, type, id } = info;
      if (ped) {
        if (type === 'pedestrian' && width >= 3.0 && nBollards < maxBollards) {
          for (const side of [-1, 1]) {
            const samples = sampleAlong(pts, isMobile ? 8.5 : 5.8, hash01(`${id}:b${side}`) * 5);
            for (let j = 0; j < samples.length && nBollards < maxBollards; j++) {
              const sm = samples[j];
              if (sm.dist < 2.5) continue;
              const pE = sm.dn, pN = -sm.de;
              const e = sm.e + pE * side * (half - 0.35);
              const n = sm.n + pN * side * (half - 0.35);
              if (isOccupied(e, n) || nearRoad(e, n, ri, 0.45, true)) continue;
              addBollard(e, n, hash01(`${id}:by:${j}`) > 0.72);
              nBollards++;
            }
          }
        }
        if (type === 'pedestrian' || type === 'footway') {
          const step = isMobile ? 26 : 17;
          const samples = sampleAlong(pts, step, hash01(`${id}:pf`) * step);
          for (let j = 0; j < samples.length; j++) {
            const sm = samples[j];
            if (sm.dist < 4) continue;
            const side = j % 2 ? 1 : -1;
            const pE = sm.dn, pN = -sm.de;
            const off = Math.max(0.65, half - 0.85);
            const e = sm.e + pE * side * off;
            const n = sm.n + pN * side * off;
            if (isOccupied(e, n) || nearRoad(e, n, ri, 0.6, true)) continue;
            const roll = hash01(`${id}:pfr:${j}`);
            if (roll < 0.5 && nPlanters < maxPlanters && width >= 3.4) {
              addPlanter(e, n, hash01(`${id}:pl:${j}`));
              nPlanters++;
            } else if (roll < 0.78 && nBins < maxBins) {
              addBin(e, n, j);
              nBins++;
            }
          }
        }
        continue;
      }
      const wide = matKey === 'major' || matKey === 'secondary' || type === 'tertiary';
      if (wide && width >= 6 && nLamps < maxLamps) {
        const step = isMobile ? 42 : 28;
        const samples = sampleAlong(pts, step, hash01(`${id}:lp`) * step);
        for (let j = 0; j < samples.length && nLamps < maxLamps; j++) {
          const sm = samples[j];
          if (sm.dist < 6) continue;
          const side = j % 2 ? 1 : -1;
          const pE = sm.dn, pN = -sm.de;
          const e = sm.e + pE * side * (half + 0.78);
          const n = sm.n + pN * side * (half + 0.78);
          if (isOccupied(e, n) || nearRoad(e, n, ri, 0.45, true)) continue;
          addLamp(e, n, -side * pE, -side * pN);
          nLamps++;
          if (hash01(`${id}:bin:${j}`) > 0.78 && nBins < maxBins) {
            const be = sm.e + pE * side * (half + 1.5);
            const bn = sm.n + pN * side * (half + 1.5);
            if (!isOccupied(be, bn) && !nearRoad(be, bn, ri, 0.45, true)) {
              addBin(be, bn, j);
              nBins++;
            }
          }
        }
      }
      if (!wide && matKey === 'minor' && width >= 4 && nPoles < maxPoles) {
        const step = (isMobile ? 52 : 34) + hash01(`${id}:pol`) * 12;
        const samples = sampleAlong(pts, step, hash01(`${id}:polp`) * 10);
        for (let j = 0; j < samples.length && nPoles < maxPoles; j++) {
          const sm = samples[j];
          if (sm.dist < 5) continue;
          const side = j % 2 ? 1 : -1;
          const pE = sm.dn, pN = -sm.de;
          const e = sm.e + pE * side * (half + 0.85);
          const n = sm.n + pN * side * (half + 0.85);
          if (isOccupied(e, n) || nearRoad(e, n, ri, 0.45, true)) continue;
          const rotY = Math.atan2(sm.dn, sm.de) + Math.PI / 2;
          addUtilityPole(e, n, rotY);
          nPoles++;
        }
      }
    }
    for (let i = 0; i < crossings.length && nTraffic < maxTraffic; i++) {
      if (i % 2 === 1) continue;
      const c = crossings[i];
      const pE = -c.dn, pN = c.de;
      const side = i % 4 === 0 ? 1 : -1;
      const off = c.width * 0.5 + 0.65;
      const e = c.e + pE * side * off - c.de * 2.4;
      const n = c.n + pN * side * off - c.dn * 2.4;
      if (isOccupied(e, n) || nearRoad(e, n, -1, 0.12, true)) continue;
      addTrafficSign(e, n, Math.atan2(c.dn, c.de) + Math.PI / 2, i);
      nTraffic++;
    }

    // Merge building/sign/prop groups.
    const wallMeshes = [];
    for (const [key, entry] of wallGroups) {
      const mesh = addMergedMesh(entry, key, entry.material, { castShadow: true, receiveShadow: true });
      if (mesh) wallMeshes.push({ key, mesh });
    }
    for (const [key, entry] of storeGroups) {
      const mesh = addMergedMesh(entry, key, entry.material, { castShadow: true, receiveShadow: true });
      if (mesh) {
        ssrTargets.push(mesh);
        mesh.userData.storefront = true;
      }
    }
    for (const [key, entry] of roofGroups) {
      addMergedMesh(entry, key, entry.material, { castShadow: true, receiveShadow: true });
    }
    for (const [key, entry] of trimGroups) {
      addMergedMesh(entry, key, entry.material, { castShadow: false, receiveShadow: true });
    }
    for (const [key, entry] of propGroups) {
      addMergedMesh(entry, key, entry.material, { castShadow: true, receiveShadow: true });
    }
    for (const [key, entry] of signGroups) {
      addMergedMesh(entry, key, entry.material, { castShadow: false, receiveShadow: false });
    }
    for (const { key, mesh } of wallMeshes) {
      if (key === 'wall:office' || key === 'wall:commercial') ssrTargets.push(mesh);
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
        geom.translate(0, 0.006, 0);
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
        geom.translate(0, 0.004, 0);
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

    // Merge road meshes.
    for (const [key, entry] of roadGroups) {
      const mesh = addMergedMesh(entry, `road:${key}`, entry.material, { castShadow: false, receiveShadow: true });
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
    if (pedGeoms.length) {
      const merged = mergeGeometryList(pedGeoms);
      if (merged) {
        const mesh = new THREE.Mesh(merged, getPedestrianMaterial());
        mesh.receiveShadow = true;
        mesh.name = 'pedestrian-streets';
        worldRoot.add(mesh);
      }
    }
    if (patchQuads.length) {
      const geom = coloredGroundQuadsGeometry(patchQuads);
      if (geom) {
        const mesh = new THREE.Mesh(geom, getPatchMaterial());
        mesh.receiveShadow = true;
        mesh.name = 'road-patches';
        mesh.renderOrder = 1;
        worldRoot.add(mesh);
      }
    }
    if (laneYellowGeoms.length) {
      const merged = mergeGeometryList(laneYellowGeoms);
      if (merged) {
        const mesh = new THREE.Mesh(merged, getLaneMaterial(0xd9b34c));
        mesh.name = 'lanes-yellow';
        mesh.receiveShadow = true;
        mesh.renderOrder = 2;
        worldRoot.add(mesh);
      }
    }
    if (laneWhiteGeoms.length) {
      const merged = mergeGeometryList(laneWhiteGeoms);
      if (merged) {
        const mesh = new THREE.Mesh(merged, getLaneMaterial(0xd8d6ce));
        mesh.name = 'lanes-white';
        mesh.receiveShadow = true;
        mesh.renderOrder = 2;
        worldRoot.add(mesh);
      }
    }

    // Waterways as thin reflective ribbons.
    const waterwayGeoms = [];
    for (const waterway of world.waterways || []) {
      try {
        const pts = cleanPolyline(waterway?.points);
        if (!pts) continue;
        const raw = Number(waterway?.width);
        const width = clamp(Number.isFinite(raw) && raw > 0 ? raw : 8, 1.5, 48);
        const geom = buildRibbonGeometry(pts, width / 2, 0.008, 0.12, 0.12);
        if (geom) {
          const g = nonIndexedWithNormals(geom);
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

    // Trees (instanced PBR bark + leaf geometry). Skip spots inside buildings,
    // on road surfaces, or crowded against another tree; cap total count.
    const trees = [];
    const maxTrees = isMobile ? 1000 : MAX_TREES;
    const treeSpacing = 2.6;
    const treeCell = 4;
    const treeGrid = new Map();
    const treeFits = (e, n) => {
      if (isOccupied(e, n)) return false;
      for (const [pe, pn] of [[0.7, 0], [-0.7, 0], [0, 0.7], [0, -0.7]]) {
        if (isOccupied(e + pe, n + pn)) return false;
      }
      if (nearRoad(e, n, -1, 0.5, true)) return false;
      const gx = Math.floor(e / treeCell);
      const gy = Math.floor(n / treeCell);
      for (let dx = -1; dx <= 1; dx++) {
        for (let dy = -1; dy <= 1; dy++) {
          const arr = treeGrid.get(`${gx + dx}:${gy + dy}`);
          if (!arr) continue;
          for (let k = 0; k < arr.length; k++) {
            if (Math.hypot(arr[k][0] - e, arr[k][1] - n) < treeSpacing) return false;
          }
        }
      }
      return true;
    };
    for (const tree of world.trees || []) {
      if (trees.length >= maxTrees) break;
      const e = Number(tree?.x);
      const n = Number(tree?.y);
      if (!Number.isFinite(e) || !Number.isFinite(n)) continue;
      if (!treeFits(e, n)) continue;
      trees.push([e, n]);
      const tk = `${Math.floor(e / treeCell)}:${Math.floor(n / treeCell)}`;
      let arr = treeGrid.get(tk);
      if (!arr) {
        arr = [];
        treeGrid.set(tk, arr);
      }
      arr.push([e, n]);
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
    skyDome.position.copy(camera.position);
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
    skyDome.position.copy(camera.position);
    postfx.render(dt, elapsedMs);
  }

  function dispose() {
    if (disposed) return;
    disposed = true;
    try {
      hdriManager.abort?.();
    } catch {
      // Ignore abort failures during teardown.
    }
    clearWorld();
    groundGeometry.dispose();
    for (const mat of materials.values()) mat.dispose();
    materials.clear();
    textures.dispose();
    postfx.dispose();
    skyGeometry.dispose();
    skyMaterial.dispose();
    scene.environment = null;
    scene.remove(ground, hemisphere, sun, sunTarget, fill, skyDome);
    sun.dispose?.();
    fill.dispose?.();
    if (envRenderTarget) envRenderTarget.dispose();
    envMapTexture = null;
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
