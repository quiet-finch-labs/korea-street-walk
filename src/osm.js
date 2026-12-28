// OpenStreetMap data layer: Overpass fetch, normalization to the world schema
// described in CONTRACT.md, and bundled dataset loading.
import { createProjection } from './geo.js';
import { OVERPASS_ENDPOINTS } from './config.js';

// overpass-api.de rejects curl's default User-Agent with HTTP 406.
export const BROWSER_USER_AGENT =
  'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

const MAX_LABELS = 400;

const LANE_WIDTH = 3.2;
const MAX_TAG_WIDTH = 100;

const BUILDING_KINDS = {
  apartments: 'apartments',
  apartment: 'apartments',
  residential: 'house',
  house: 'house',
  detached: 'house',
  semidetached_house: 'house',
  terrace: 'house',
  bungalow: 'house',
  hut: 'house',
  cabin: 'house',
  commercial: 'commercial',
  retail: 'retail',
  shop: 'retail',
  kiosk: 'retail',
  office: 'office',
  hotel: 'hotel',
  motel: 'hotel',
  hostel: 'hotel',
  guest_house: 'hotel',
  school: 'school',
  university: 'school',
  college: 'school',
  kindergarten: 'school',
  hospital: 'hospital',
  clinic: 'hospital',
  church: 'church',
  chapel: 'church',
  cathedral: 'church',
  mosque: 'church',
  temple: 'church',
  buddhist_temple: 'church',
  place_of_worship: 'church',
  religious: 'church',
  industrial: 'industrial',
  warehouse: 'industrial',
  factory: 'industrial',
  manufacture: 'industrial',
  roof: 'roof',
  garage: 'industrial',
  garages: 'industrial',
};

const DEFAULT_BUILDING_HEIGHTS = {
  apartments: 28,
  house: 6,
  commercial: 12,
  retail: 9,
  office: 18,
  hotel: 22,
  school: 10,
  hospital: 16,
  church: 10,
  industrial: 8,
  roof: 4,
  unknown: 9,
};

const ROAD_WIDTHS = {
  motorway: 16,
  trunk: 14,
  primary: 12,
  secondary: 10,
  tertiary: 9,
  residential: 7,
  living_street: 5,
  service: 5,
  pedestrian: 5,
  footway: 2.5,
  path: 2,
  steps: 2,
  cycleway: 2.5,
};

const DEFAULT_ROAD_WIDTH = 6;

const PARK_LEISURE = new Set(['park', 'garden', 'pitch']);
const PARK_LANDUSE = new Set(['grass', 'forest', 'meadow', 'recreation_ground']);
const WATERWAY_POLYGONS = new Set(['riverbank', 'dock']);
const WATERWAY_LINES = new Set(['river', 'stream', 'canal', 'drain']);
const WATERWAY_WIDTHS = { river: 12, canal: 8, stream: 4, drain: 2 };
const LABEL_KEYS = [
  'place',
  'amenity',
  'tourism',
  'historic',
  'shop',
  'office',
  'craft',
  'leisure',
  'healthcare',
];
const SIDEWALK_VALUES = new Set(['both', 'left', 'right', 'no', 'none', 'separate', 'yes']);

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function round(value, digits = 2) {
  const f = 10 ** digits;
  return Math.round(value * f) / f;
}

function parseLength(raw) {
  if (raw == null) return null;
  const match = String(raw).trim().replace(',', '.').match(/^(\d+(?:\.\d+)?)/);
  if (!match) return null;
  const n = Number(match[1]);
  return Number.isFinite(n) ? n : null;
}

function cleanString(value) {
  if (value == null) return '';
  return String(value).trim();
}

// Real feature name from tags: name, then localized name:ko/en/ja, then any
// non-empty name:* tag.
function pickName(tags = {}) {
  const direct = cleanString(tags.name);
  if (direct) return direct;
  for (const locale of ['ko', 'en', 'ja', 'zh']) {
    const value = cleanString(tags[`name:${locale}`]);
    if (value) return value;
  }
  for (const key of Object.keys(tags)) {
    if (key.startsWith('name:')) {
      const value = cleanString(tags[key]);
      if (value) return value;
    }
  }
  return '';
}

function parseLanes(raw) {
  const value = parseLength(raw);
  if (value == null) return null;
  const lanes = Math.round(value);
  if (!Number.isFinite(lanes) || lanes < 1 || lanes > 8) return null;
  return lanes;
}

function parseRoadWidth(tags = {}, lanes) {
  const explicit = parseLength(tags.width);
  if (explicit != null && explicit > 0 && explicit <= MAX_TAG_WIDTH) {
    return round(explicit);
  }
  if (lanes != null && lanes > 0) return round(lanes * LANE_WIDTH);
  return null;
}

function parseSidewalk(raw) {
  const value = cleanString(raw).toLowerCase();
  return SIDEWALK_VALUES.has(value) ? value : null;
}

export function normalizeBuildingKind(tag) {
  const value = String(tag ?? '').trim().toLowerCase();
  if (!value || value === 'yes' || value === 'default') return 'unknown';
  return BUILDING_KINDS[value] || 'unknown';
}

// Height in meters, clamped to 3..180. Falls back to building:levels * 3.3
// and then to a per-kind default.
export function parseBuildingHeight(tags = {}, kind = 'unknown') {
  const explicit = parseLength(tags.height);
  if (explicit != null && explicit > 0) return round(clamp(explicit, 3, 180));

  const levels = parseLength(tags['building:levels']);
  if (levels != null && levels > 0) return round(clamp(levels * 3.3, 3, 180));

  const normalized = normalizeBuildingKind(kind);
  const fallback = DEFAULT_BUILDING_HEIGHTS[normalized] ?? DEFAULT_BUILDING_HEIGHTS.unknown;
  return round(clamp(fallback, 3, 180));
}

export function parseBuildingMinHeight(tags = {}, height = Infinity) {
  let min = parseLength(tags.min_height);
  if (min == null) {
    const minLevels = parseLength(tags['building:min_level']);
    if (minLevels != null && minLevels > 0) min = minLevels * 3.3;
  }
  if (min == null || min < 0) return 0;
  return round(Math.min(min, Number.isFinite(height) ? height : min));
}

function cleanLatLonPoints(latLons) {
  const points = [];
  for (const p of latLons) {
    if (!p || !Number.isFinite(p[0]) || !Number.isFinite(p[1])) continue;
    points.push([p[0], p[1]]);
  }
  return points;
}

function polygonArea(points) {
  let area = 0;
  for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
    area += (points[j][0] + points[i][0]) * (points[j][1] - points[i][1]);
  }
  return Math.abs(area) / 2;
}

function toOutline(latLons, projection) {
  const projected = latLons.map(([lat, lon]) => projection.toXY(lat, lon));
  if (projected.length < 3) return null;
  const first = projected[0];
  const last = projected[projected.length - 1];
  if (Math.hypot(first[0] - last[0], first[1] - last[1]) < 1e-6) projected.pop();

  const outline = [];
  for (const [x, y] of projected) {
    const px = round(x);
    const py = round(y);
    const prev = outline[outline.length - 1];
    if (prev && Math.abs(prev[0] - px) < 1e-6 && Math.abs(prev[1] - py) < 1e-6) continue;
    outline.push([px, py]);
  }
  if (outline.length >= 2) {
    const a = outline[0];
    const b = outline[outline.length - 1];
    if (Math.abs(a[0] - b[0]) < 1e-6 && Math.abs(a[1] - b[1]) < 1e-6) outline.pop();
  }
  if (outline.length < 3) return null;
  if (polygonArea(outline) < 1) return null;
  return outline;
}

function toLine(latLons, projection) {
  const points = [];
  for (const [lat, lon] of latLons) {
    const [x, y] = projection.toXY(lat, lon);
    const px = round(x);
    const py = round(y);
    const prev = points[points.length - 1];
    if (prev && Math.abs(prev[0] - px) < 1e-6 && Math.abs(prev[1] - py) < 1e-6) continue;
    points.push([px, py]);
  }
  return points.length >= 2 ? points : null;
}

function getLatLonGeometry(element, nodeIndex) {
  if (Array.isArray(element.geometry) && element.geometry.length) {
    return cleanLatLonPoints(element.geometry.map((g) => [g && g.lat, g && g.lon]));
  }
  if (Array.isArray(element.nodes) && element.nodes.length) {
    const points = [];
    for (const id of element.nodes) {
      const node = nodeIndex.get(id);
      if (node) points.push([node.lat, node.lon]);
    }
    return cleanLatLonPoints(points);
  }
  return [];
}

function isPolygonElement(element) {
  if (element.type === 'node') return false;
  return true;
}

function labelKind(tags) {
  for (const key of LABEL_KEYS) {
    const value = tags[key];
    if (value != null && String(value).trim()) {
      return String(value).trim().toLowerCase();
    }
  }
  return null;
}

function elementId(element) {
  return element.id != null ? element.id : null;
}

// Normalize raw Overpass elements into the world object from CONTRACT.md.
export function normalizeOsm(elements, center, radius) {
  const list = Array.isArray(elements) ? elements : [];
  const projection = createProjection(center.lat, center.lon);

  const nodeIndex = new Map();
  for (const el of list) {
    if (el && el.type === 'node' && el.id != null) nodeIndex.set(el.id, el);
  }

  const buildings = [];
  const roads = [];
  const waterways = [];
  const parks = [];
  const water = [];
  const trees = [];
  const labels = [];
  const seenLabelNames = new Set();

  const pushLabel = (name, kind, x, y) => {
    if (labels.length >= MAX_LABELS) return;
    const text = String(name ?? '').trim();
    if (!text) return;
    const key = text.toLowerCase();
    if (seenLabelNames.has(key)) return;
    seenLabelNames.add(key);
    labels.push({ name: text, kind: kind || 'unknown', x: round(x), y: round(y) });
  };

  for (const el of list) {
    if (!el) continue;
    const tags = el.tags || {};

    if (el.type === 'node') {
      const lat = Number(el.lat);
      const lon = Number(el.lon);
      if (!Number.isFinite(lat) || !Number.isFinite(lon)) continue;
      const [x, y] = projection.toXY(lat, lon);

      if (tags.natural === 'tree') {
        trees.push({ x: round(x), y: round(y) });
      }

      const nodeName = pickName(tags);
      const kind = labelKind(tags);
      if (nodeName && kind) pushLabel(nodeName, kind, x, y);
      continue;
    }

    if (el.type !== 'way' && el.type !== 'relation') continue;
    const latLons = getLatLonGeometry(el, nodeIndex);
    if (!latLons.length) {
      // Named ways whose geometry was not returned can still be skipped safely.
      continue;
    }

    // Buildings (polygons).
    if (tags.building) {
      const outline = toOutline(latLons, projection);
      if (outline) {
        const kind = normalizeBuildingKind(tags.building);
        const height = parseBuildingHeight(tags, kind);
        const building = {
          id: elementId(el),
          outline,
          height,
          minHeight: parseBuildingMinHeight(tags, height),
          kind,
        };
        const name = pickName(tags);
        if (name) building.name = name;
        const color = cleanString(tags['building:colour'] || tags.colour).toLowerCase();
        if (color) building.color = color;
        const material = cleanString(tags['building:material']).toLowerCase();
        if (material) building.material = material;
        const roofShape = cleanString(tags['roof:shape']).toLowerCase();
        if (roofShape) building.roofShape = roofShape;
        buildings.push(building);

        if (name) {
          let sx = 0;
          let sy = 0;
          for (const [x, y] of outline) {
            sx += x;
            sy += y;
          }
          const labelKindValue = labelKind(tags) || (kind !== 'unknown' ? kind : 'building');
          pushLabel(name, labelKindValue, sx / outline.length, sy / outline.length);
        }
      }
    }

    // Roads (lines).
    if (tags.highway) {
      const type = String(tags.highway).trim().toLowerCase();
      if (type !== 'proposed' && type !== 'construction') {
        const points = toLine(latLons, projection);
        if (points) {
          const lanes = parseLanes(tags.lanes);
          const taggedWidth = parseRoadWidth(tags, lanes);
          const road = {
            id: elementId(el),
            name: pickName(tags),
            type,
            width: taggedWidth ?? ROAD_WIDTHS[type] ?? DEFAULT_ROAD_WIDTH,
            points,
          };
          if (lanes != null) road.lanes = lanes;
          const sidewalk = parseSidewalk(tags.sidewalk);
          if (sidewalk) road.sidewalk = sidewalk;
          const surface = cleanString(tags.surface).toLowerCase();
          if (surface) road.surface = surface;
          roads.push(road);
        }
      }
    }

    // Waterways (lines).
    if (tags.waterway && WATERWAY_LINES.has(tags.waterway)) {
      const points = toLine(latLons, projection);
      if (points) {
        const type = String(tags.waterway).trim().toLowerCase();
        waterways.push({
          id: elementId(el),
          points,
          width: WATERWAY_WIDTHS[type] ?? 4,
        });
      }
    }

    // Parks / green areas (polygons).
    const isPark =
      (tags.leisure && PARK_LEISURE.has(tags.leisure)) ||
      (tags.landuse && PARK_LANDUSE.has(tags.landuse));
    if (isPark && isPolygonElement(el)) {
      const outline = toOutline(latLons, projection);
      if (outline) parks.push({ id: elementId(el), outline });
    }

    // Water areas (polygons).
    const isWater =
      tags.natural === 'water' ||
      (tags.waterway && WATERWAY_POLYGONS.has(tags.waterway)) ||
      tags.leisure === 'swimming_pool';
    if (isWater && isPolygonElement(el)) {
      const outline = toOutline(latLons, projection);
      if (outline) water.push({ id: elementId(el), outline });
    }

    // Labels from named ways.
    const wayName = pickName(tags);
    if (wayName) {
      const kind = labelKind(tags);
      if (kind) {
        let sx = 0;
        let sy = 0;
        let n = 0;
        const pts = latLons.slice();
        if (pts.length > 1) {
          const a = pts[0];
          const b = pts[pts.length - 1];
          if (Math.abs(a[0] - b[0]) < 1e-9 && Math.abs(a[1] - b[1]) < 1e-9) pts.pop();
        }
        for (const [lat, lon] of pts) {
          const [x, y] = projection.toXY(lat, lon);
          sx += x;
          sy += y;
          n++;
        }
        if (n) pushLabel(wayName, kind, sx / n, sy / n);
      }
    }
  }

  return {
    version: 1,
    center: { lat: center.lat, lon: center.lon },
    radius,
    fetchedAt: new Date().toISOString(),
    source: 'OpenStreetMap',
    buildings,
    roads,
    waterways,
    parks,
    water,
    trees,
    labels,
  };
}

function aroundClause(lat, lon, radius) {
  return `(around:${Math.max(1, Math.round(radius))},${Number(lat).toFixed(6)},${Number(lon).toFixed(6)})`;
}

export function buildOverpassQuery(lat, lon, radius) {
  const a = aroundClause(lat, lon, radius);
  const namedNodeKeys = LABEL_KEYS.map((k) => `  node["${k}"]${a};`).join('\n');
  const namedWayKeys = LABEL_KEYS.map((k) => `  way["${k}"]${a};`).join('\n');
  const statements = [
    `  way["building"]${a};`,
    `  way["highway"~"^(motorway|trunk|primary|secondary|tertiary|residential|living_street|service|pedestrian|footway|path|steps|cycleway|unclassified|road|track|motorway_link|trunk_link|primary_link|secondary_link|tertiary_link)$"]${a};`,
    `  way["waterway"~"^(river|stream|canal|drain)$"]${a};`,
    `  way["waterway"~"^(riverbank|dock)$"]${a};`,
    `  way["natural"="water"]${a};`,
    `  way["leisure"~"^(park|garden|pitch|swimming_pool)$"]${a};`,
    `  way["landuse"~"^(grass|forest|meadow|recreation_ground)$"]${a};`,
    `  node["natural"="tree"]${a};`,
    namedNodeKeys,
    namedWayKeys,
  ];
  return `[out:json][timeout:30];\n(\n${statements.join('\n')}\n);\nout geom;`;
}

function abortError(reason) {
  if (reason && reason.name === 'AbortError') return reason;
  const err = new Error('요청이 취소되었어요.');
  err.name = 'AbortError';
  return err;
}

async function postOverpass(fetchImpl, endpoint, query, externalSignal, timeoutMs) {
  const controller = new AbortController();
  let timedOut = false;
  const onAbort = () => controller.abort();

  if (externalSignal) {
    if (externalSignal.aborted) throw abortError(externalSignal.reason);
    externalSignal.addEventListener('abort', onAbort, { once: true });
  }
  const timer = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeoutMs);

  try {
    const res = await fetchImpl(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        Accept: 'application/json',
        'User-Agent': BROWSER_USER_AGENT,
      },
      body: `data=${encodeURIComponent(query)}`,
      signal: controller.signal,
    });

    if (!res || !res.ok) {
      const status = res ? res.status : 'network';
      let snippet = '';
      try {
        if (res && typeof res.text === 'function') {
          snippet = (await res.text()).replace(/\s+/g, ' ').trim().slice(0, 160);
        }
      } catch {
        // Ignore body read failures while reporting HTTP errors.
      }
      const err = new Error(
        `HTTP ${status}${res?.statusText ? ` ${res.statusText}` : ''}${snippet ? ` · ${snippet}` : ''}`
      );
      err.status = status;
      throw err;
    }

    const text = await res.text();
    return text;
  } catch (err) {
    if (externalSignal?.aborted) throw abortError(externalSignal.reason);
    if (timedOut) throw new Error(`요청 시간이 초과됐어요 (${Math.round(timeoutMs / 1000)}초)`);
    throw err;
  } finally {
    clearTimeout(timer);
    if (externalSignal) externalSignal.removeEventListener('abort', onAbort);
  }
}

function describeEndpoint(endpoint) {
  try {
    return new URL(endpoint).host;
  } catch {
    return String(endpoint);
  }
}

// Fetch raw Overpass elements, trying endpoints in order with a per-attempt timeout.
export async function fetchOsmElements({
  lat,
  lon,
  radius,
  signal,
  fetchImpl,
  endpoints = OVERPASS_ENDPOINTS,
  timeoutMs = 30000,
}) {
  const fetchFn = fetchImpl || globalThis.fetch;
  if (typeof fetchFn !== 'function') throw new Error('fetch를 사용할 수 없어요.');
  if (!Number.isFinite(Number(lat)) || !Number.isFinite(Number(lon))) {
    throw new Error('좌표가 올바르지 않아요.');
  }
  if (signal?.aborted) throw abortError(signal.reason);

  const query = buildOverpassQuery(lat, lon, radius);
  const errors = [];

  for (const endpoint of endpoints) {
    if (signal?.aborted) throw abortError(signal.reason);
    try {
      const text = await postOverpass(fetchFn, endpoint, query, signal, timeoutMs);
      let json;
      try {
        json = JSON.parse(text);
      } catch {
        throw new Error('응답이 JSON 형식이 아니에요.');
      }
      if (!json || !Array.isArray(json.elements)) {
        throw new Error('응답에 elements 배열이 없어요.');
      }
      if (json.elements.length === 0 && json.remark && /error|timeout/i.test(json.remark)) {
        throw new Error(`Overpass: ${json.remark}`);
      }
      return json.elements;
    } catch (err) {
      if (signal?.aborted) throw abortError(signal?.reason);
      errors.push(`${describeEndpoint(endpoint)}: ${err?.message || err}`);
    }
  }

  throw new Error(`Overpass 데이터를 가져오지 못했어요. (${errors.join(' / ')})`);
}

async function loadBundledWorld(file, { fetchImpl, baseUrl, signal }) {
  const fetchFn = fetchImpl || globalThis.fetch;
  if (typeof fetchFn !== 'function') throw new Error('fetch를 사용할 수 없어요.');
  if (signal?.aborted) throw abortError(signal.reason);

  const base =
    baseUrl ||
    (typeof document !== 'undefined' && document.baseURI) ||
    (typeof location !== 'undefined' && location.href) ||
    'http://localhost/';
  const url = new URL(`data/${encodeURIComponent(file)}.json`, base).href;

  const res = await fetchFn(url, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal,
  });
  if (!res || !res.ok) throw new Error(`번들 데이터 HTTP ${res ? res.status : 'network'}`);
  const data = await res.json();
  if (!data || typeof data !== 'object' || !Array.isArray(data.buildings)) {
    throw new Error('번들 데이터 형식이 올바르지 않아요.');
  }
  return { ...data, live: false };
}

// Load a world either from a bundled dataset (data/<file>.json) or live from
// Overpass. A missing/broken bundle falls back to the live query.
export async function loadWorld({
  lat,
  lon,
  radius = 300,
  signal,
  file,
  fetchImpl,
  baseUrl,
} = {}) {
  if (file) {
    if (signal?.aborted) throw abortError(signal.reason);
    try {
      return await loadBundledWorld(file, { fetchImpl, baseUrl, signal });
    } catch (err) {
      if (signal?.aborted || err?.name === 'AbortError') throw abortError(signal?.reason);
      // Fall through to the live Overpass query.
    }
  }

  const elements = await fetchOsmElements({ lat, lon, radius, signal, fetchImpl });
  const world = normalizeOsm(elements, { lat, lon }, radius);
  world.live = true;
  return world;
}
