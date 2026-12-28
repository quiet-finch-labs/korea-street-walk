import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeOsm,
  parseBuildingHeight,
  parseBuildingMinHeight,
  normalizeBuildingKind,
  buildOverpassQuery,
  loadWorld,
  BROWSER_USER_AGENT,
} from '../src/osm.js';
import { createProjection } from '../src/geo.js';

const CENTER = { lat: 37.5759, lon: 126.9768 };
const RADIUS = 100;
const proj = createProjection(CENTER.lat, CENTER.lon);

function latLonAt(x, y) {
  const [lat, lon] = proj.toLatLon(x, y);
  return { lat, lon };
}

function closedRect(x, y, w, h) {
  const corners = [
    [x, y],
    [x + w, y],
    [x + w, y + h],
    [x, y + h],
    [x, y], // closing duplicate
  ];
  return corners.map(([cx, cy]) => {
    const { lat, lon } = latLonAt(cx, cy);
    return { lat, lon };
  });
}

test('parseBuildingHeight handles explicit heights and units', () => {
  assert.equal(parseBuildingHeight({ height: '12' }, 'house'), 12);
  assert.equal(parseBuildingHeight({ height: '12 m' }, 'house'), 12);
  assert.equal(parseBuildingHeight({ height: '12.5m' }, 'house'), 12.5);
  assert.equal(parseBuildingHeight({ height: ' 7.25 meters ' }, 'house'), 7.25);
  assert.equal(parseBuildingHeight({ height: '12,5' }, 'house'), 12.5);
});

test('parseBuildingHeight uses levels, kind defaults and clamps 3..180', () => {
  assert.equal(parseBuildingHeight({ 'building:levels': '4' }, 'commercial'), 13.2);
  assert.equal(parseBuildingHeight({ 'building:levels': '2' }, 'house'), 6.6);
  assert.equal(parseBuildingHeight({ height: '500' }, 'apartments'), 180);
  assert.equal(parseBuildingHeight({ 'building:levels': '100' }, 'office'), 180);
  assert.equal(parseBuildingHeight({ height: '1' }, 'unknown'), 3);
  assert.equal(parseBuildingHeight({ height: '0.2' }, 'unknown'), 3);

  const house = parseBuildingHeight({}, 'house');
  const apartments = parseBuildingHeight({}, 'apartments');
  assert.ok(house >= 3 && house <= 180);
  assert.ok(apartments > house);

  // Invalid explicit height falls back to levels.
  assert.equal(parseBuildingHeight({ height: 'tall', 'building:levels': '3' }, 'house'), 9.9);
  // Invalid levels fall back to kind default.
  assert.equal(parseBuildingHeight({ 'building:levels': 'many' }, 'office'), 18);
});

test('parseBuildingMinHeight reads min_height and building:min_level', () => {
  assert.equal(parseBuildingMinHeight({ min_height: '6' }, 20), 6);
  assert.equal(parseBuildingMinHeight({ min_height: '6 m' }, 20), 6);
  assert.equal(parseBuildingMinHeight({ 'building:min_level': '2' }, 20), 6.6);
  assert.equal(parseBuildingMinHeight({}, 20), 0);
  // Never above the building height.
  assert.equal(parseBuildingMinHeight({ min_height: '50' }, 20), 20);
  // min_height wins over building:min_level.
  assert.equal(parseBuildingMinHeight({ min_height: '3', 'building:min_level': '2' }, 20), 3);
});

test('normalizeBuildingKind maps common tags and yes/default to unknown', () => {
  assert.equal(normalizeBuildingKind('apartments'), 'apartments');
  assert.equal(normalizeBuildingKind('detached'), 'house');
  assert.equal(normalizeBuildingKind('retail'), 'retail');
  assert.equal(normalizeBuildingKind('office'), 'office');
  assert.equal(normalizeBuildingKind('hotel'), 'hotel');
  assert.equal(normalizeBuildingKind('university'), 'school');
  assert.equal(normalizeBuildingKind('clinic'), 'hospital');
  assert.equal(normalizeBuildingKind('cathedral'), 'church');
  assert.equal(normalizeBuildingKind('warehouse'), 'industrial');
  assert.equal(normalizeBuildingKind('roof'), 'roof');
  assert.equal(normalizeBuildingKind('yes'), 'unknown');
  assert.equal(normalizeBuildingKind('default'), 'unknown');
  assert.equal(normalizeBuildingKind(''), 'unknown');
  assert.equal(normalizeBuildingKind(undefined), 'unknown');
});

test('normalizeOsm produces buildings with projected outlines, heights, kinds and skips degenerates', () => {
  const elements = [
    {
      type: 'way',
      id: 10,
      tags: { building: 'apartments', height: '25 m' },
      geometry: closedRect(-10, -10, 20, 20),
    },
    {
      type: 'way',
      id: 11,
      tags: { building: 'house', 'building:levels': '2', 'building:min_level': '1' },
      geometry: closedRect(20, 0, 8, 8),
    },
    {
      type: 'way',
      id: 12,
      tags: { building: 'commercial', height: '500' },
      geometry: closedRect(-30, 0, 10, 10),
    },
    {
      type: 'way',
      id: 13,
      // Degenerate: collinear points (zero area).
      tags: { building: 'yes' },
      geometry: [
        latLonAt(0, 40),
        latLonAt(5, 40),
        latLonAt(10, 40),
        latLonAt(0, 40),
      ],
    },
    {
      type: 'way',
      id: 14,
      tags: { building: 'yes', height: '12', min_height: '3' },
      geometry: closedRect(40, 0, 8, 8),
    },
    {
      type: 'way',
      id: 15,
      tags: { building: 'office', 'building:levels': '5', min_height: '4 m' },
      geometry: closedRect(40, 20, 8, 8),
    },
    {
      type: 'way',
      id: 16,
      // Too few unique points after removing closing duplicate.
      tags: { building: 'roof', height: '5' },
      geometry: [latLonAt(60, 0), latLonAt(64, 0), latLonAt(60, 0)],
    },
  ];

  const world = normalizeOsm(elements, CENTER, RADIUS);
  assert.equal(world.version, 1);
  assert.deepEqual(world.center, CENTER);
  assert.equal(world.radius, RADIUS);
  assert.equal(world.source, 'OpenStreetMap');
  assert.ok(typeof world.fetchedAt === 'string' && world.fetchedAt.length > 0);
  assert.equal(world.buildings.length, 5);

  const byId = new Map(world.buildings.map((b) => [b.id, b]));
  const b10 = byId.get(10);
  assert.equal(b10.kind, 'apartments');
  assert.equal(b10.height, 25);
  assert.equal(b10.minHeight, 0);
  assert.equal(b10.outline.length, 4, 'closing duplicate vertex removed');
  // Outline corners in projected meters (rounded to 2 decimals by normalizeOsm).
  assert.deepEqual(b10.outline[0], [-10, -10]);
  assert.deepEqual(b10.outline[1], [10, -10]);
  assert.deepEqual(b10.outline[2], [10, 10]);
  assert.deepEqual(b10.outline[3], [-10, 10]);

  const b11 = byId.get(11);
  assert.equal(b11.kind, 'house');
  assert.equal(b11.height, 6.6);
  assert.equal(b11.minHeight, 3.3);

  const b12 = byId.get(12);
  assert.equal(b12.kind, 'commercial');
  assert.equal(b12.height, 180);

  const b14 = byId.get(14);
  assert.equal(b14.kind, 'unknown');
  assert.equal(b14.height, 12);
  assert.equal(b14.minHeight, 3);

  const b15 = byId.get(15);
  assert.equal(b15.kind, 'office');
  assert.equal(b15.height, 16.5);
  assert.equal(b15.minHeight, 4);

  assert.equal(byId.has(13), false, 'degenerate collinear polygon skipped');
  assert.equal(byId.has(16), false, 'polygon with <3 unique points skipped');
});

test('normalizeOsm handles buildings with node-list geometry fallback', () => {
  const corners = closedRect(0, 0, 10, 10).map((p) => latLonAt(...proj.toXY(p.lat, p.lon)));
  const nodes = corners.map((p, i) => ({ type: 'node', id: 100 + i, lat: p.lat, lon: p.lon }));
  const way = {
    type: 'way',
    id: 200,
    tags: { building: 'retail', 'building:levels': '3' },
    nodes: nodes.map((n) => n.id),
  };
  const world = normalizeOsm([...nodes, way], CENTER, RADIUS);
  assert.equal(world.buildings.length, 1);
  assert.equal(world.buildings[0].kind, 'retail');
  assert.equal(world.buildings[0].height, 9.9);
  assert.equal(world.buildings[0].outline.length, 4);
});

test('normalizeOsm maps road widths and skips proposed/construction/short ways', () => {
  const line = (x1, y1, x2, y2) => {
    const a = latLonAt(x1, y1);
    const b = latLonAt(x2, y2);
    return [{ lat: a.lat, lon: a.lon }, { lat: b.lat, lon: b.lon }];
  };

  const expectedWidths = {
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
    unclassified: 6,
    track: 6,
  };

  const elements = [];
  let id = 300;
  for (const [type, width] of Object.entries(expectedWidths)) {
    elements.push({
      type: 'way',
      id: id++,
      tags: { highway: type, name: `Road ${type}` },
      geometry: line(-50, 0, 50, 0),
    });
    assert.equal(width > 0, true);
  }
  elements.push({
    type: 'way',
    id: 400,
    tags: { highway: 'proposed', name: 'Proposed' },
    geometry: line(-20, 20, 20, 20),
  });
  elements.push({
    type: 'way',
    id: 401,
    tags: { highway: 'construction' },
    geometry: line(-20, 25, 20, 25),
  });
  elements.push({
    type: 'way',
    id: 402,
    tags: { highway: 'residential' },
    geometry: [latLonAt(0, 0)],
  });
  elements.push({
    type: 'way',
    id: 403,
    tags: { highway: 'primary', name: '세종대로' },
    geometry: line(-30, 10, 30, 10),
  });

  const world = normalizeOsm(elements, CENTER, RADIUS);
  const byName = new Map(world.roads.map((r) => [r.name, r]));

  for (const [type, width] of Object.entries(expectedWidths)) {
    const road = byName.get(`Road ${type}`);
    assert.ok(road, `road for ${type}`);
    assert.equal(road.type, type);
    assert.equal(road.width, width, `width for ${type}`);
    assert.equal(road.points.length, 2);
    assert.deepEqual(road.points[0], [-50, 0]);
    assert.deepEqual(road.points[1], [50, 0]);
  }

  const sejong = byName.get('세종대로');
  assert.equal(sejong.width, 12);
  assert.equal(world.roads.length, Object.keys(expectedWidths).length + 1);
  assert.equal(world.roads.some((r) => r.id === 400 || r.id === 401 || r.id === 402), false);
});

test('normalizeOsm extracts parks, water, waterways, trees and labels', () => {
  const elements = [
    {
      type: 'way',
      id: 500,
      tags: { leisure: 'park', name: '공원' },
      geometry: closedRect(-80, -80, 20, 20),
    },
    {
      type: 'way',
      id: 501,
      tags: { landuse: 'grass' },
      geometry: closedRect(-60, -80, 15, 15),
    },
    {
      type: 'way',
      id: 502,
      tags: { leisure: 'garden' },
      geometry: closedRect(-40, -80, 15, 15),
    },
    {
      type: 'way',
      id: 503,
      tags: { leisure: 'pitch' },
      geometry: closedRect(-20, -80, 15, 15),
    },
    {
      type: 'way',
      id: 504,
      tags: { landuse: 'forest' },
      geometry: closedRect(0, -80, 15, 15),
    },
    {
      type: 'way',
      id: 505,
      tags: { building: 'church', leisure: 'park' },
      geometry: closedRect(20, -80, 15, 15),
    },
    {
      type: 'way',
      id: 510,
      tags: { natural: 'water' },
      geometry: closedRect(50, 20, 29, 20),
    },
    {
      type: 'way',
      id: 511,
      tags: { waterway: 'riverbank' },
      geometry: closedRect(80, 20, 18, 20),
    },
    {
      type: 'way',
      id: 512,
      tags: { leisure: 'swimming_pool' },
      geometry: closedRect(80, 50, 10, 10),
    },
    {
      type: 'way',
      id: 520,
      tags: { waterway: 'river', name: '청계천' },
      geometry: [
        latLonAt(-10, 60),
        latLonAt(0, 60),
        latLonAt(10, 60),
      ],
    },
    {
      type: 'way',
      id: 521,
      tags: { waterway: 'stream' },
      geometry: [latLonAt(-10, 70), latLonAt(10, 70)],
    },
    {
      type: 'way',
      id: 522,
      tags: { waterway: 'canal' },
      geometry: [latLonAt(-10, 75), latLonAt(10, 75)],
    },
    {
      type: 'way',
      id: 523,
      tags: { waterway: 'drain' },
      geometry: [latLonAt(-10, 80), latLonAt(10, 80)],
    },
    {
      type: 'way',
      id: 524,
      tags: { waterway: 'dam' },
      geometry: [latLonAt(-10, 85), latLonAt(10, 85)],
    },
    {
      type: 'node',
      id: 530,
      ...latLonAt(5, 5),
      tags: { natural: 'tree' },
    },
    {
      type: 'node',
      id: 531,
      ...latLonAt(-12.5, 7.5),
      tags: { natural: 'tree' },
    },
    {
      type: 'node',
      id: 532,
      ...latLonAt(1, 2),
      tags: { place: 'neighbourhood', name: '광화문' },
    },
    {
      type: 'node',
      id: 533,
      ...latLonAt(3, 4),
      tags: { amenity: 'cafe', name: '카페' },
    },
    {
      type: 'node',
      id: 534,
      ...latLonAt(4, 5),
      tags: { amenity: 'bench' }, // unnamed -> skipped
    },
    {
      type: 'node',
      id: 535,
      ...latLonAt(6, 7),
      tags: { amenity: 'restaurant', name: '식당' },
    },
    {
      type: 'node',
      id: 536,
      ...latLonAt(7, 8),
      tags: { amenity: 'cafe', name: '카페' }, // duplicate name
    },
    {
      type: 'way',
      id: 540,
      tags: { tourism: 'attraction', name: '경복궁' },
      geometry: closedRect(0, 0, 20, 20),
    },
    {
      type: 'way',
      id: 541,
      tags: { historic: 'monument', name: '동십자각' },
      geometry: [latLonAt(10, -40), latLonAt(14, -40)],
    },
    {
      type: 'way',
      id: 542,
      tags: { shop: 'convenience', name: '편의점' },
      geometry: [latLonAt(20, -40), latLonAt(24, -40)],
    },
    {
      type: 'way',
      id: 543,
      tags: { shop: 'convenience' }, // unnamed way
      geometry: [latLonAt(30, -40), latLonAt(34, -40)],
    },
  ];

  const world = normalizeOsm(elements, CENTER, RADIUS);

  assert.equal(world.parks.length, 6);
  assert.equal(world.parks.some((p) => p.id === 505), true, 'building with leisure=park also park');
  assert.ok(world.parks.every((p) => p.outline.length === 4));

  assert.equal(world.water.length, 3);
  assert.equal(world.water.some((w) => w.id === 510), true);
  assert.equal(world.water.some((w) => w.id === 511), true);
  assert.equal(world.water.some((w) => w.id === 512), true);

  assert.equal(world.waterways.length, 4, 'dam excluded');
  const river = world.waterways.find((w) => w.id === 520);
  assert.equal(river.width, 12);
  assert.equal(river.points.length, 3);
  assert.equal(world.waterways.find((w) => w.id === 521).width, 4);
  assert.equal(world.waterways.find((w) => w.id === 522).width, 8);
  assert.equal(world.waterways.find((w) => w.id === 523).width, 2);
  assert.equal(world.waterways.some((w) => w.id === 524), false);

  assert.equal(world.trees.length, 2);
  assert.deepEqual(world.trees[0], { x: 5, y: 5 });
  assert.deepEqual(world.trees[1], { x: -12.5, y: 7.5 });

  const labelsByName = new Map(world.labels.map((l) => [l.name, l]));
  assert.equal(world.labels.length, 7, 'duplicate 카페 and unnamed skipped');
  assert.equal(labelsByName.get('공원').kind, 'park');
  assert.equal(labelsByName.get('광화문').kind, 'neighbourhood');
  assert.equal(labelsByName.get('카페').kind, 'cafe');
  assert.deepEqual({ x: labelsByName.get('카페').x, y: labelsByName.get('카페').y }, { x: 3, y: 4 });
  assert.equal(labelsByName.get('경복궁').kind, 'attraction');
  // Way label at centroid of its geometry.
  assert.deepEqual({ x: labelsByName.get('경복궁').x, y: labelsByName.get('경복궁').y }, { x: 10, y: 10 });
  assert.equal(labelsByName.get('동십자각').kind, 'monument');
  assert.equal(labelsByName.get('편의점').kind, 'convenience');
  assert.equal(labelsByName.get('편의점').x, 22);
  assert.equal(labelsByName.get('편의점').y, -40);
});

test('normalizeOsm caps labels at 400 and skips empty names', () => {
  const elements = [];
  for (let i = 0; i < 450; i++) {
    const p = latLonAt(i * 0.1, 0);
    elements.push({
      type: 'node',
      id: 1000 + i,
      lat: p.lat,
      lon: p.lon,
      tags: { amenity: 'cafe', name: `가게 ${i}` },
    });
  }
  elements.push({
    type: 'node',
    id: 2000,
    lat: CENTER.lat,
    lon: CENTER.lon,
    tags: { amenity: 'cafe', name: '' },
  });
  elements.push({
    type: 'node',
    id: 2001,
    lat: CENTER.lat,
    lon: CENTER.lon,
    tags: { amenity: 'cafe', name: '   ' },
  });

  const world = normalizeOsm(elements, CENTER, RADIUS);
  assert.equal(world.labels.length, 400);
  assert.equal(new Set(world.labels.map((l) => l.name)).size, 400);
  assert.equal(world.labels.some((l) => l.name.trim() === ''), false);
});

test('normalizeOsm preserves real building names and attributes', () => {
  const elements = [
    {
      type: 'way',
      id: 700,
      tags: {
        building: 'commercial',
        name: '세종문화회관',
        'building:colour': 'White',
        'building:material': 'stone',
        'roof:shape': 'hipped',
        height: '20',
      },
      geometry: closedRect(0, 0, 20, 20),
    },
    {
      type: 'way',
      id: 701,
      tags: { building: 'house', 'name:ko': '한옥' },
      geometry: closedRect(30, 0, 10, 10),
    },
  ];
  const world = normalizeOsm(elements, CENTER, RADIUS);
  const b700 = world.buildings.find((b) => b.id === 700);
  assert.equal(b700.name, '세종문화회관');
  assert.equal(b700.color, 'white');
  assert.equal(b700.material, 'stone');
  assert.equal(b700.roofShape, 'hipped');
  assert.equal(b700.height, 20);
  const b701 = world.buildings.find((b) => b.id === 701);
  assert.equal(b701.name, '한옥');
  assert.equal('color' in b701, false);
  const label = world.labels.find((l) => l.name === '세종문화회관');
  assert.ok(label, 'named building becomes a label');
  assert.equal(label.kind, 'commercial');
});

test('normalizeOsm uses real road width, lanes, sidewalk and surface tags', () => {
  const line = [
    { ...latLonAt(-50, 0) },
    { ...latLonAt(50, 0) },
  ];
  const elements = [
    {
      type: 'way',
      id: 800,
      tags: { highway: 'primary', name: '세종대로', width: '12 m', lanes: '4', sidewalk: 'both', surface: 'asphalt' },
      geometry: line,
    },
    {
      type: 'way',
      id: 801,
      tags: { highway: 'secondary', name: '을지로', lanes: '3' },
      geometry: line,
    },
    {
      type: 'way',
      id: 802,
      tags: { highway: 'residential', lanes: '12' },
      geometry: line,
    },
  ];
  const world = normalizeOsm(elements, CENTER, RADIUS);
  const byId = new Map(world.roads.map((r) => [r.id, r]));
  const r800 = byId.get(800);
  assert.equal(r800.name, '세종대로');
  assert.equal(r800.width, 12);
  assert.equal(r800.lanes, 4);
  assert.equal(r800.sidewalk, 'both');
  assert.equal(r800.surface, 'asphalt');
  const r801 = byId.get(801);
  assert.equal(r801.width, 9.6);
  assert.equal(r801.lanes, 3);
  assert.equal('sidewalk' in r801, false);
  const r802 = byId.get(802);
  assert.equal(r802.width, 7, 'out-of-range lanes ignored, falls back to type width');
  assert.equal('lanes' in r802, false);
});

test('createProjection roundtrip maps lat/lon to meters and back', () => {
  const projection = createProjection(35.1587, 129.1604);
  const cases = [
    [35.1587, 129.1604],
    [35.16, 129.162],
    [35.155, 129.15],
    [35.2, 129.0],
  ];
  for (const [lat, lon] of cases) {
    const [x, y] = projection.toXY(lat, lon);
    const [lat2, lon2] = projection.toLatLon(x, y);
    assert.ok(Math.abs(lat2 - lat) < 1e-9);
    assert.ok(Math.abs(lon2 - lon) < 1e-9);
  }
  assert.deepEqual(projection.toXY(35.1587, 129.1604), [0, 0]);
  // 0.001 deg latitude is ~110.54 m north, 0.001 deg lon is ~90.9 m east at this latitude.
  const [east, north] = projection.toXY(35.1587 + 0.001, 129.1604 + 0.001);
  assert.ok(Math.abs(north - 110.54) < 1e-6);
  assert.ok(Math.abs(east - 111.32 * Math.cos((35.1587 * Math.PI) / 180)) < 1e-6);
});

test('buildOverpassQuery includes required bbox/around filters and geometry output', () => {
  const q = buildOverpassQuery(37.5759, 126.9768, 300);
  assert.ok(q.startsWith('[out:json][timeout:30];'));
  assert.ok(q.includes('(around:300,37.575900,126.976800)'));
  assert.ok(q.includes('way["building"]'));
  assert.ok(q.includes('way["highway"'));
  assert.ok(q.includes('way["waterway"'));
  assert.ok(q.includes('node["natural"="tree"]'));
  assert.ok(q.includes('node["amenity"]'));
  assert.ok(q.includes('node["office"]'));
  assert.ok(q.includes('node["craft"]'));
  assert.ok(q.includes('node["leisure"]'));
  assert.ok(q.trim().endsWith('out geom;'));
});

function okResponse(payload) {
  const text = typeof payload === 'string' ? payload : JSON.stringify(payload);
  return {
    ok: true,
    status: 200,
    statusText: 'OK',
    text: async () => text,
    json: async () => JSON.parse(text),
  };
}

function errorResponse(status, body = '') {
  return {
    ok: false,
    status,
    statusText: 'Error',
    text: async () => body,
    json: async () => {
      throw new Error('not json');
    },
  };
}

test('loadWorld loads bundled file relative to baseUrl when file is provided', async () => {
  const bundled = {
    version: 1,
    center: CENTER,
    radius: RADIUS,
    fetchedAt: '2025-01-01T00:00:00.000Z',
    source: 'OpenStreetMap',
    name: '광화문',
    buildings: [{ id: 1, outline: [[0, 0], [1, 0], [1, 1]], height: 10, minHeight: 0, kind: 'house' }],
    roads: [],
    waterways: [],
    parks: [],
    water: [],
    trees: [],
    labels: [],
  };
  const calls = [];
  const fetchImpl = async (url, options) => {
    calls.push({ url: String(url), options });
    return okResponse(bundled);
  };

  const world = await loadWorld({
    lat: CENTER.lat,
    lon: CENTER.lon,
    radius: RADIUS,
    file: 'gwanghwamun',
    baseUrl: 'http://example.test/app/',
    fetchImpl,
  });

  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, 'http://example.test/app/data/gwanghwamun.json');
  assert.equal(calls[0].options.method, 'GET');
  assert.equal(world.name, '광화문');
  assert.equal(world.buildings.length, 1);
});

test('loadWorld falls back to live Overpass when bundled file is missing', async () => {
  const elements = [
    {
      type: 'way',
      id: 10,
      tags: { building: 'apartments', height: '20' },
      geometry: closedRect(-10, -10, 20, 20),
    },
    {
      type: 'way',
      id: 20,
      tags: { highway: 'primary', name: '세종대로' },
      geometry: [latLonAt(-30, 0), latLonAt(30, 0)],
    },
  ];

  const calls = [];
  const fetchImpl = async (url, options) => {
    calls.push({ url: String(url), options });
    if (String(url).includes('/data/')) return errorResponse(404, 'not found');
    return okResponse({ elements });
  };

  const world = await loadWorld({
    lat: CENTER.lat,
    lon: CENTER.lon,
    radius: RADIUS,
    file: 'missing-place',
    baseUrl: 'http://example.test/',
    fetchImpl,
  });

  assert.equal(calls.length, 2);
  assert.equal(calls[0].url, 'http://example.test/data/missing-place.json');
  const liveCall = calls[1];
  assert.ok(liveCall.url.startsWith('https://overpass-api.de/api/interpreter'));
  assert.equal(liveCall.options.method, 'POST');
  assert.equal(liveCall.options.headers['Content-Type'], 'application/x-www-form-urlencoded');
  assert.equal(liveCall.options.headers['User-Agent'], BROWSER_USER_AGENT);
  assert.ok(liveCall.options.headers['User-Agent'].includes('Chrome/131'));

  assert.ok(liveCall.options.body.startsWith('data='));
  const query = new URLSearchParams(liveCall.options.body).get('data');
  assert.ok(query.startsWith('[out:json][timeout:30];'));
  assert.ok(query.includes('(around:100,37.575900,126.976800)'));

  assert.equal(world.buildings.length, 1);
  assert.equal(world.buildings[0].height, 20);
  assert.equal(world.roads.length, 1);
  assert.equal(world.roads[0].width, 12);
  assert.equal(world.source, 'OpenStreetMap');
});

test('loadWorld tries endpoints in order and uses the next on failure', async () => {
  const elements = [
    {
      type: 'way',
      id: 10,
      tags: { building: 'house', height: '8' },
      geometry: closedRect(0, 0, 10, 10),
    },
  ];
  const urls = [];
  const fetchImpl = async (url) => {
    urls.push(String(url));
    if (urls.length === 1) return errorResponse(504, 'gateway timeout');
    return okResponse({ elements });
  };

  const world = await loadWorld({
    lat: CENTER.lat,
    lon: CENTER.lon,
    radius: RADIUS,
    fetchImpl,
  });

  assert.equal(urls.length, 2);
  assert.ok(urls[0].startsWith('https://overpass-api.de/'));
  assert.ok(urls[1].startsWith('https://maps.mail.ru/'));
  assert.equal(world.buildings.length, 1);
});

test('loadWorld throws a clear error when every endpoint fails', async () => {
  let calls = 0;
  const fetchImpl = async () => {
    calls++;
    return errorResponse(503, 'Service Unavailable');
  };

  await assert.rejects(
    () => loadWorld({ lat: CENTER.lat, lon: CENTER.lon, radius: RADIUS, fetchImpl }),
    (err) => {
      assert.ok(err instanceof Error);
      assert.match(err.message, /Overpass/);
      assert.match(err.message, /503/);
      assert.match(err.message, /overpass-api\.de/);
      assert.match(err.message, /maps\.mail\.ru/);
      return true;
    }
  );
  assert.equal(calls, 2, 'tried each endpoint once');
});

test('loadWorld rejects invalid JSON and missing elements arrays from endpoints', async () => {
  const fetchImpl = async (url) => {
    if (String(url).includes('overpass-api.de')) return okResponse('<html>not json</html>');
    return okResponse({ version: 0.6 });
  };

  await assert.rejects(
    () => loadWorld({ lat: CENTER.lat, lon: CENTER.lon, radius: RADIUS, fetchImpl }),
    /Overpass 데이터를 가져오지 못했어요/
  );
});

test('loadWorld respects an already-aborted signal and does not fetch', async () => {
  let called = 0;
  const controller = new AbortController();
  controller.abort();
  const fetchImpl = async () => {
    called++;
    return okResponse({ elements: [] });
  };

  await assert.rejects(
    () =>
      loadWorld({
        lat: CENTER.lat,
        lon: CENTER.lon,
        radius: RADIUS,
        signal: controller.signal,
        fetchImpl,
      }),
    (err) => err.name === 'AbortError'
  );
  assert.equal(called, 0);
});

test('loadWorld aborts in-flight live request when signal fires', async () => {
  const controller = new AbortController();
  const fetchImpl = (url, options) =>
    new Promise((resolve, reject) => {
      options.signal.addEventListener('abort', () => {
        const err = new Error('aborted');
        err.name = 'AbortError';
        reject(err);
      });
      // Abort shortly after the request starts.
      setTimeout(() => controller.abort(), 10);
    });

  await assert.rejects(
    () =>
      loadWorld({
        lat: CENTER.lat,
        lon: CENTER.lon,
        radius: RADIUS,
        signal: controller.signal,
        fetchImpl,
      }),
    (err) => err.name === 'AbortError'
  );
});

test('loadWorld file fetch abort propagates as AbortError', async () => {
  const controller = new AbortController();
  const fetchImpl = async () => {
    controller.abort();
    const err = new Error('aborted');
    err.name = 'AbortError';
    throw err;
  };
  await assert.rejects(
    () =>
      loadWorld({
        lat: CENTER.lat,
        lon: CENTER.lon,
        radius: RADIUS,
        file: 'gwanghwamun',
        baseUrl: 'http://example.test/',
        signal: controller.signal,
        fetchImpl,
      }),
    (err) => err.name === 'AbortError'
  );
});
