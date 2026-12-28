import { LANDMARKS, DEFAULT_RADIUS, NOMINATIM_ENDPOINT } from './config.js';
import { findSpawn } from './spawn.js';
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
let searchAbort = null;
let searchToken = 0;
let alive = true;
let rafId = 0;
let resizeTimer = 0;
let cleaned = false;

function cancelSearch() {
  searchToken += 1;
  if (searchAbort) {
    searchAbort.abort();
    searchAbort = null;
  }
}

function parseCoord(value) {
  if (value == null) return NaN;
  if (typeof value === 'string' && value.trim() === '') return NaN;
  return Number(value);
}

async function searchPlaces(query, signal) {
  const q = query.trim();
  if (!q) return [];
  const url = new URL(NOMINATIM_ENDPOINT);
  url.searchParams.set('format', 'jsonv2');
  url.searchParams.set('q', q);
  url.searchParams.set('countrycodes', 'kr');
  url.searchParams.set('limit', '6');
  url.searchParams.set('accept-language', 'ko');
  const res = await fetch(url, { headers: { Accept: 'application/json' }, signal });
  if (!res.ok) throw new Error('장소 검색 서버가 응답하지 않아요.');
  const rows = await res.json();
  if (!Array.isArray(rows)) return [];
  return rows
    .map((row) => {
      if (!row || typeof row !== 'object') return null;
      const lat = parseCoord(row.lat);
      const lon = parseCoord(row.lon);
      if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
      const parts = String(row.display_name || '').split(',').map((s) => s.trim());
      const name = row.name || parts[0] || q;
      return {
        name,
        lat,
        lon,
        displayName: parts.slice(0, 4).join(', '),
      };
    })
    .filter(Boolean);
}

function labelFor(req) {
  if (req.kind === 'landmark') {
    const lm = LANDMARKS.find((x) => x.id === req.id);
    return lm ? `${lm.name}` : req.id;
  }
  return req.name || '선택한 장소';
}

function describeSource(world) {
  return world.live ? 'OpenStreetMap · 실시간' : 'OpenStreetMap · 미리 받은 데이터';
}

async function loadPlace(req, { fromRetry = false } = {}) {
  currentRequest = req;
  cancelSearch();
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
    sceneApi.resetTemporal?.();
    ui.setMode('walk');
    ui.setMinimapWorld?.(world);
    ui.updatePose?.(controls.getPose?.(), true);

    ui.setReady({
      name: label,
      buildings: world.buildings?.length || 0,
      roads: world.roads?.length || 0,
      source: describeSource(world),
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
    console.error('[loadPlace]', err);
    ui.setLoading(false);
    ui.setStatus('장소를 불러오지 못했어요', 'error');
    ui.showError('지도 서버에 연결하지 못했어요. 잠시 후 다시 시도해 주세요.');
  }
}

async function boot() {
  sceneApi = createStreetScene({ canvas });
  controls = createControls({ camera: sceneApi.camera, domElement: canvas });
  controls.setMode('walk');
  controls.resetPose({ x: 0, z: 0, yaw: 0 });

  const applyResize = () => {
    if (!alive) return;
    sceneApi.resize(window.innerWidth, window.innerHeight);
    ui?.updatePose?.(controls?.getPose?.(), true);
  };
  const scheduleResize = () => {
    if (resizeTimer) clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      resizeTimer = 0;
      applyResize();
    }, 120);
  };
  applyResize();
  window.addEventListener('resize', scheduleResize);

  ui = initUI({
    landmarks: LANDMARKS,
    onSelectLandmark: (id) => {
      const lm = LANDMARKS.find((x) => x.id === id);
      if (!lm) return;
      loadPlace({ kind: 'landmark', id, lat: lm.lat, lon: lm.lon, radius: lm.radius, name: lm.name });
    },
    onSearch: async (query) => {
      if (!query.trim()) return [];
      cancelSearch();
      const seq = searchToken;
      const controller = new AbortController();
      searchAbort = controller;
      let timedOut = false;
      const timer = setTimeout(() => {
        timedOut = true;
        controller.abort();
      }, 9000);
      const stale = () => seq !== searchToken;
      ui.setStatus('검색 중…', '');
      try {
        const results = await searchPlaces(query, controller.signal);
        if (stale()) return [];
        if (timedOut) throw new Error('timeout');
        if (!results.length) {
          ui.setStatus('검색 결과가 없어요. 다른 이름을 넣어보세요.', 'warn');
          ui.toast('검색 결과가 없어요.');
        } else {
          ui.setStatus(`후보 ${results.length}곳을 찾았어요`, '');
        }
        return results;
      } catch (err) {
        if (stale()) return [];
        if (timedOut) {
          ui.setStatus('검색 서버가 응답하지 않아요', 'error');
          throw new Error('검색 서버가 응답하지 않아요. 잠시 뒤 다시 시도해 주세요.');
        }
        ui.setStatus('검색 서버에 연결하지 못했어요', 'error');
        throw new Error('검색 서버에 연결하지 못했어요. 잠시 뒤 다시 시도해 주세요.');
      } finally {
        clearTimeout(timer);
        if (searchAbort === controller) searchAbort = null;
      }
    },
    onPickResult: (result) => {
      const lat = parseCoord(result && result.lat);
      const lon = parseCoord(result && result.lon);
      if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
        ui.toast('검색 결과 위치를 확인하지 못했어요. 다시 검색해 주세요.');
        return;
      }
      loadPlace({ kind: 'coord', lat, lon, name: result.name, radius: DEFAULT_RADIUS });
    },
    onCoord: (lat, lon) => {
      loadPlace({ kind: 'coord', lat, lon, name: '내 주변', radius: DEFAULT_RADIUS });
    },
    onModeChange: (mode) => {
      controls.setMode(mode);
      sceneApi.resetTemporal?.();
      ui.setMode(mode);
    },
    onRetry: () => {
      if (currentRequest) loadPlace(currentRequest, { fromRetry: true });
    },
  });

  ui.hideWelcome?.();
  ui.updatePose?.(controls.getPose?.(), true);

  // Kick off with the bundled Myeongdong dataset so the first view is instant and lively.
  const first = LANDMARKS.find((x) => x.id === 'myeongdong') || LANDMARKS[0];
  try {
    await Promise.race([
      sceneApi.ready.catch(() => {}),
      new Promise((resolve) => setTimeout(resolve, 2500)),
    ]);
  } catch { /* HDRI fallback already applied */ }
  if (!alive) return;
  loadPlace({
    kind: 'landmark',
    id: first.id,
    lat: first.lat,
    lon: first.lon,
    radius: first.radius,
    name: first.name,
  });

  let last = performance.now();
  let minimapLast = 0;
  function frame(now) {
    if (!alive) return;
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    controls.update(dt);
    // Feed the minimap camera pose at ~11 fps; it redraws only when the pose changes.
    if (now - minimapLast >= 90) {
      minimapLast = now;
      ui?.updatePose?.(controls?.getPose?.());
    }
    sceneApi.update?.(dt, now);
    if (typeof sceneApi.render === 'function') sceneApi.render(dt, now);
    else sceneApi.renderer.render(sceneApi.scene, sceneApi.camera);
    rafId = requestAnimationFrame(frame);
  }
  rafId = requestAnimationFrame(frame);

  const teardown = () => {
    if (cleaned) return;
    cleaned = true;
    alive = false;
    if (resizeTimer) {
      clearTimeout(resizeTimer);
      resizeTimer = 0;
    }
    cancelAnimationFrame(rafId);
    cancelSearch();
    currentAbort?.abort();
    window.removeEventListener('resize', scheduleResize);
    controls?.dispose?.();
    sceneApi?.dispose?.();
  };
  window.addEventListener('beforeunload', teardown);
  window.addEventListener('pagehide', teardown);
}

boot();
