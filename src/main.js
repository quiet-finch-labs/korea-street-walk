import { LANDMARKS, DEFAULT_RADIUS, NOMINATIM_ENDPOINT } from './config.js';
import { pointInPolygon } from './geo.js';
import { loadWorld } from './osm.js';
import { createStreetScene } from './scene.js';
import { createControls } from './controls.js';
import { initUI } from './ui.js';

const canvas = document.getElementById('scene');

let sceneApi;
let controls;
let ui;
let currentRequest = null;
let currentAbort = null;
let loadToken = 0;

async function searchPlaces(query) {
  const q = query.trim();
  if (!q) return [];
  const url = new URL(NOMINATIM_ENDPOINT);
  url.searchParams.set('format', 'jsonv2');
  url.searchParams.set('q', q);
  url.searchParams.set('countrycodes', 'kr');
  url.searchParams.set('limit', '6');
  url.searchParams.set('accept-language', 'ko');
  const res = await fetch(url, { headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error('장소 검색 서버가 응답하지 않아요.');
  const rows = await res.json();
  return rows.map((r) => {
    const parts = String(r.display_name || '').split(',').map((s) => s.trim());
    const name = r.name || parts[0] || q;
    return {
      name,
      lat: Number(r.lat),
      lon: Number(r.lon),
      displayName: parts.slice(0, 4).join(', '),
    };
  });
}

function findSpawn(world) {
  const buildings = world.buildings || [];
  const insideBuilding = (e, n) => buildings.some((b) => pointInPolygon(e, n, b.outline));
  const clearAround = (e, n, radius = 3.2) => {
    if (insideBuilding(e, n)) return false;
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4;
      if (insideBuilding(e + Math.cos(a) * radius, n + Math.sin(a) * radius)) return false;
    }
    return true;
  };
  const skipTypes = new Set(['footway', 'steps', 'path', 'cycleway']);
  const centroids = [];
  for (const bld of buildings) {
    const ring = bld.outline;
    if (!ring || !ring.length) continue;
    let cx = 0;
    let cy = 0;
    for (const [px, py] of ring) { cx += px; cy += py; }
    cx /= ring.length;
    cy /= ring.length;
    if (Number.isFinite(cx) && Number.isFinite(cy)) {
      centroids.push({ cx, cy, height: Number(bld.height) || 8 });
    }
  }

  const viewClear = (e, n, yaw) => {
    // camera forward in (east, north): fx = -sin(yaw), fn = cos(yaw)
    const fx = -Math.sin(yaw);
    const fn = Math.cos(yaw);
    for (const dist of [4, 8, 14, 24]) {
      if (insideBuilding(e + fx * dist, n + fn * dist)) return false;
    }
    return true;
  };

  let best = null;
  for (const road of world.roads || []) {
    if (!road?.points || road.points.length < 2 || skipTypes.has(road.type)) continue;
    const type = road.type || '';
    const roadPenalty = (type === 'motorway' || type === 'trunk') ? 45 : type === 'primary' ? 12 : 0;
    for (let i = 0; i < road.points.length; i++) {
      const [e, n] = road.points[i];
      if (!Number.isFinite(e) || !Number.isFinite(n)) continue;
      const distCenter = Math.hypot(e, n);
      if (distCenter > 230) continue;
      if (!clearAround(e, n)) continue;
      const a = road.points[Math.max(0, i - 1)];
      const b = road.points[Math.min(road.points.length - 1, i + 1)];
      const de = b[0] - a[0];
      const dn = b[1] - a[1];
      const segLen = Math.hypot(de, dn);
      if (!(segLen > 0.5)) continue;
      const yawA = Math.atan2(-de / segLen, dn / segLen);
      const clearA = viewClear(e, n, yawA);
      const clearB = viewClear(e, n, yawA + Math.PI);
      if (!clearA && !clearB) continue;
      const yaw = clearA ? yawA : yawA + Math.PI;

      let nearby = 0;
      let heightSum = 0;
      const fx = -Math.sin(yaw);
      const fn = Math.cos(yaw);
      for (const c of centroids) {
        const vx = c.cx - e;
        const vy = c.cy - n;
        const d = Math.hypot(vx, vy);
        if (d < 7 || d > 85) continue;
        // Favour places where the long view stays open and buildings line the street.
        const dot = (vx * fx + vy * fn) / Math.max(d, 0.001);
        const weight = dot > 0.2 ? 1.15 : 1;
        nearby += weight;
        heightSum += Math.min(c.height, 34) * weight;
      }
      const roadBonus = (type === 'residential' || type === 'pedestrian' || type === 'tertiary') ? 18 : 0;
      const score = nearby * 13 + heightSum * 0.4 - distCenter * 0.14 - roadPenalty + roadBonus;
      if (!best || score > best.score) {
        best = { score, e, n, yaw };
      }
    }
  }
  if (!best) return { x: 0, z: 0, yaw: 0 };
  return { x: best.e, z: -best.n, yaw: best.yaw };
}

function labelFor(req) {
  if (req.kind === 'landmark') {
    const lm = LANDMARKS.find((x) => x.id === req.id);
    return lm ? `${lm.name}` : req.id;
  }
  return req.name || '선택한 장소';
}

function describeSource(req) {
  return req.kind === 'landmark' ? 'OpenStreetMap · 미리 받은 데이터' : 'OpenStreetMap · 실시간';
}

async function loadPlace(req, { fromRetry = false } = {}) {
  currentRequest = req;
  if (currentAbort) currentAbort.abort();
  const controller = new AbortController();
  currentAbort = controller;
  const token = ++loadToken;

  const label = labelFor(req);
  ui.clearSearchResults();
  ui.setCurrentPlace(label);
  if (req.kind === 'landmark') ui.setActiveLandmark(req.id);
  else ui.setActiveLandmark(null);

  ui.setLoading(true, req.kind === 'landmark'
    ? `${label} 거리를 준비하는 중…`
    : `${label} 주변 지도를 불러오는 중…`);
  ui.setStatus('지도 데이터를 요청했어요', '');
  if (fromRetry) ui.hideError?.();

  try {
    const world = await loadWorld({
      lat: req.lat,
      lon: req.lon,
      radius: req.radius || DEFAULT_RADIUS,
      signal: controller.signal,
      file: req.kind === 'landmark' ? req.id : undefined,
    });
    if (token !== loadToken) return;

    sceneApi.setWorld(world);
    controls.setColliders(world.buildings || []);
    controls.setMode('walk');
    const spawn = findSpawn(world);
    controls.resetPose(spawn);
    ui.setMode('walk');

    ui.setReady({
      name: label,
      buildings: world.buildings?.length || 0,
      roads: world.roads?.length || 0,
      source: describeSource(req),
    });
    ui.setLoading(false);
    const countText = world.buildings?.length
      ? `건물 ${world.buildings.length}채를 세웠어요. 드래그로 둘러보고 WASD로 걸어보세요.`
      : '지도 데이터를 세웠어요. 드래그로 둘러보고 WASD로 걸어보세요.';
    ui.setStatus(countText, 'ok');
    ui.toast(`${label} 도착! 걸어보거나 조감으로 넓게 볼 수 있어요.`);
  } catch (err) {
    if (token !== loadToken) return;
    if (err?.name === 'AbortError') return;
    console.error(err);
    ui.setLoading(false);
    ui.setStatus('장소를 불러오지 못했어요', 'error');
    ui.showError(
      `${label} 데이터를 불러오지 못했어요. ${err?.message ? `(${err.message})` : ''}\n잠시 뒤 다시 시도하거나 다른 장소를 골라보세요.`
    );
  }
}

function boot() {
  sceneApi = createStreetScene({ canvas });
  controls = createControls({ camera: sceneApi.camera, domElement: canvas });
  controls.setMode('walk');
  controls.resetPose({ x: 0, z: 0, yaw: 0 });

  const resize = () => sceneApi.resize(window.innerWidth, window.innerHeight);
  resize();
  window.addEventListener('resize', resize);

  ui = initUI({
    landmarks: LANDMARKS,
    onSelectLandmark: (id) => {
      const lm = LANDMARKS.find((x) => x.id === id);
      if (!lm) return;
      loadPlace({ kind: 'landmark', id, lat: lm.lat, lon: lm.lon, radius: lm.radius, name: lm.name });
    },
    onSearch: async (query) => {
      if (!query.trim()) return [];
      ui.setStatus('검색 중…', '');
      try {
        const results = await searchPlaces(query);
        if (!results.length) {
          ui.setStatus('검색 결과가 없어요. 다른 이름을 넣어보세요.', 'warn');
          ui.toast('검색 결과가 없어요.');
        } else {
          ui.setStatus(`후보 ${results.length}곳을 찾았어요`, '');
        }
        return results;
      } catch (err) {
        ui.setStatus('검색 서버에 연결하지 못했어요', 'error');
        throw err;
      }
    },
    onPickResult: (result) => {
      loadPlace({ kind: 'coord', lat: result.lat, lon: result.lon, name: result.name, radius: DEFAULT_RADIUS });
    },
    onCoord: (lat, lon) => {
      loadPlace({ kind: 'coord', lat, lon, name: '내 주변', radius: DEFAULT_RADIUS });
    },
    onModeChange: (mode) => {
      controls.setMode(mode);
      ui.setMode(mode);
    },
    onRetry: () => {
      if (currentRequest) loadPlace(currentRequest, { fromRetry: true });
    },
  });

  ui.hideWelcome?.();

  // Kick off with the bundled Myeongdong dataset so the first view is instant and lively.
  const first = LANDMARKS.find((x) => x.id === 'myeongdong') || LANDMARKS[0];
  loadPlace({
    kind: 'landmark',
    id: first.id,
    lat: first.lat,
    lon: first.lon,
    radius: first.radius,
    name: first.name,
  });

  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    controls.update(dt);
    sceneApi.update?.(dt, now);
    sceneApi.renderer.render(sceneApi.scene, sceneApi.camera);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  window.addEventListener('beforeunload', () => {
    currentAbort?.abort();
    controls?.dispose?.();
    sceneApi?.dispose?.();
  });
}

boot();
