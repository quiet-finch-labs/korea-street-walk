// Korean UI shell for Korea Street Walk.
// Builds all overlay DOM inside #ui and exposes a small imperative API to main.js.

const TEMPLATE = `
  <aside class="panel" id="panel" aria-label="장소 선택과 산책 설정">
    <div class="sheet-top">
      <div class="sheet-grip" aria-hidden="true"></div>
      <div class="sheet-top-row">
        <span class="sheet-mini">한국 거리 산책</span>
        <button class="sheet-toggle" id="sheet-toggle" type="button" aria-expanded="true" aria-controls="panel-body">
          <span id="sheet-toggle-label">접기</span>
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m4 10 4-4 4 4" /></svg>
        </button>
      </div>
    </div>
    <div class="panel-body" id="panel-body">
      <header class="brand">
        <div class="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" focusable="false">
            <path d="M3.5 7.2 9 4.8l6 2.4 5.5-2.4v12L15 19.2l-6-2.4-5.5 2.4v-12Z" />
            <path d="M9 4.8v12M15 7.2v12" />
            <circle cx="12" cy="11" r="1.5" fill="#e07a2f" stroke="none" />
          </svg>
        </div>
        <div class="brand-text">
          <p class="eyebrow">Korea Street Walk</p>
          <h1>한국 거리 산책</h1>
          <p class="brand-sub">실제 지도를 3D로 걷는 거리 산책</p>
        </div>
        <button class="brand-help" id="help-btn" type="button" aria-label="사용 안내 보기">
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
            <circle cx="10" cy="10" r="7.4" />
            <path d="M7.8 7.7a2.3 2.3 0 1 1 3.7 1.8c-.8.6-1.5 1-1.5 2" />
            <circle cx="10" cy="14" r="0.7" fill="currentColor" stroke="none" />
          </svg>
        </button>
      </header>

      <form class="search" id="search-form" role="search" aria-label="장소 검색">
        <label class="sr-only" for="search-input">장소 또는 주소 검색</label>
        <div class="search-field">
          <svg class="search-icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true" focusable="false">
            <circle cx="8.7" cy="8.7" r="5.1" />
            <path d="m12.6 12.6 4 4" />
          </svg>
          <input
            id="search-input"
            name="q"
            type="search"
            placeholder="장소·주소 검색 (예: 광화문)"
            autocomplete="off"
            autocapitalize="off"
            spellcheck="false"
            enterkeyhint="search"
          />
          <button class="search-submit" id="search-submit" type="submit" aria-label="찾기">
            <span class="search-submit-label">찾기</span>
            <span class="btn-spinner" aria-hidden="true"></span>
          </button>
        </div>
      </form>

      <p class="status-line" id="status-line" role="status" aria-live="polite"></p>
      <div class="search-results" id="search-results" role="region" aria-label="검색 결과" aria-busy="false" hidden></div>

      <div class="panel-actions">
        <button class="loc-btn" id="loc-btn" type="button" aria-busy="false">
          <svg class="loc-icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
            <circle cx="10" cy="10" r="4.2" />
            <path d="M10 2.5v3M10 14.5v3M2.5 10h3M14.5 10h3" />
            <circle cx="10" cy="10" r="1.3" fill="currentColor" stroke="none" />
          </svg>
          <span class="loc-spinner" aria-hidden="true"></span>
          <span class="loc-label" id="loc-label">내 위치로</span>
        </button>
        <div class="mode-toggle" role="group" aria-label="시점 모드">
          <button class="mode-btn" type="button" data-mode="walk" aria-pressed="true">산책</button>
          <button class="mode-btn" type="button" data-mode="orbit" aria-pressed="false">조감</button>
        </div>
      </div>

      <section class="quick" aria-labelledby="quick-title">
        <div class="section-head">
          <h2 class="section-title" id="quick-title">둘러볼 거리</h2>
          <span class="section-rule" aria-hidden="true"></span>
          <span class="section-count" id="quick-count">0곳</span>
        </div>
        <ul class="landmark-list" id="landmark-list" aria-label="추천 장소"></ul>
      </section>

      <section class="info-card" id="info-card" aria-label="현재 지도 정보" hidden>
        <div class="info-head">
          <span class="info-eyebrow">Now Walking</span>
        </div>
        <p class="info-name" id="info-name">—</p>
        <div class="info-stats">
          <div class="stat">
            <span class="stat-num" id="info-buildings">0</span>
            <span class="stat-label">건물</span>
          </div>
          <div class="stat">
            <span class="stat-num" id="info-roads">0</span>
            <span class="stat-label">도로</span>
          </div>
        </div>
        <span class="info-source" id="info-source">OpenStreetMap</span>
      </section>

      <div class="error-box" id="error-box" role="alert" hidden>
        <p class="error-title">장소를 불러오지 못했어요</p>
        <p class="error-msg" id="error-msg"></p>
        <button class="error-retry" id="error-retry" type="button">다시 시도</button>
      </div>

      <p class="panel-foot">실제 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> 데이터를 브라우저에서 3D로 그립니다.</p>
    </div>
  </aside>

  <div class="place-chip" role="group" aria-label="지금 걷는 곳">
    <span class="place-chip-pin" aria-hidden="true">
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" focusable="false">
        <path d="M10 2.6 15.2 10 10 17.4 4.8 10 10 2.6Z" />
        <circle cx="10" cy="10" r="1.8" fill="currentColor" stroke="none" />
      </svg>
    </span>
    <span class="place-chip-text">
      <span class="place-chip-label">지금 걷는 곳</span>
      <span class="place-chip-name" id="place-chip-name" aria-live="polite">장소를 고르세요</span>
    </span>
  </div>

  <aside class="minimap" id="minimap" aria-label="주변 지도와 길찾기">
    <div class="minimap-head">
      <span class="minimap-title" id="minimap-title">주변 지도</span>
      <button class="minimap-toggle" id="minimap-toggle" type="button" aria-expanded="true" aria-controls="minimap-body" aria-label="미니맵 접기">
        <span id="minimap-toggle-label">접기</span>
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m4 10 4-4 4 4" /></svg>
      </button>
    </div>
    <div class="minimap-body" id="minimap-body">
      <div class="minimap-canvas-wrap">
        <canvas class="minimap-canvas" id="minimap-canvas" width="172" height="172" role="img" aria-label="현재 위치와 주변 도로·건물 미니맵"></canvas>
        <span class="minimap-north" aria-hidden="true">
          <svg viewBox="0 0 10 14" fill="currentColor" focusable="false"><path d="M5 1 9 12 5 9.8 1 12 5 1Z" /></svg>
          <span>N</span>
        </span>
      </div>
      <div class="minimap-info" aria-label="현재 길과 주변 안내">
        <p class="minimap-place" id="minimap-place">장소를 고르세요</p>
        <p class="minimap-line">
          <span class="minimap-key">길</span>
          <span class="minimap-value" id="minimap-road">도로 정보 없음</span>
        </p>
        <p class="minimap-line">
          <span class="minimap-key">근처</span>
          <span class="minimap-value" id="minimap-near">주변 정보 없음</span>
        </p>
      </div>
    </div>
  </aside>

  <div class="hint-bar" id="hint-bar" data-mode="walk" role="note" aria-label="조작 안내">
    <span class="hint-item" data-hint="walk"><kbd>WASD</kbd><span>이동</span></span>
    <span class="hint-item"><kbd>드래그</kbd><span id="hint-drag-label">둘러보기</span></span>
    <span class="hint-item" data-hint="run"><kbd>Shift</kbd><span>빠르게</span></span>
    <span class="hint-item" data-hint="zoom"><kbd>휠</kbd><span>확대·축소</span></span>
  </div>

  <div class="toast" id="toast" role="status" aria-live="polite" aria-atomic="true"></div>

  <div class="welcome-backdrop" id="welcome-backdrop" hidden>
    <section class="welcome-sheet" id="welcome-sheet" role="dialog" aria-modal="true" aria-labelledby="welcome-title" aria-describedby="welcome-lead">
      <button class="welcome-close" id="welcome-close" type="button" aria-label="사용 안내 닫기">
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="m4 4 8 8M12 4l-8 8" /></svg>
      </button>
      <svg class="welcome-motif" viewBox="0 0 260 200" fill="none" aria-hidden="true" focusable="false">
        <g stroke="#12212f" stroke-opacity=".14" stroke-width="1">
          <path d="M10 40h240M10 86h240M10 132h240M52 0v200M112 0v200M176 0v200M222 0v200" />
        </g>
        <path d="M22 168 66 120l46 22 42-58 52 18" stroke="#1f4e8c" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 7" />
        <circle cx="228" cy="102" r="5" fill="#d9732c" />
        <circle cx="22" cy="168" r="3.5" fill="#1f4e8c" />
      </svg>
      <div class="welcome-copy">
        <p class="eyebrow">Korea Street Walk · 사용 안내</p>
        <h2 id="welcome-title">지도를 접고, 거리로 들어가요</h2>
        <p class="welcome-lead" id="welcome-lead">실제 OpenStreetMap 건물과 도로를 3D로 세워, 한국의 거리를 직접 걷는 산책 앱이에요. 장소를 고르면 그 자리에서 바로 걸어볼 수 있어요.</p>
        <ol class="welcome-steps">
          <li class="welcome-step">
            <span class="welcome-step-num">01</span>
            <div>
              <p class="welcome-step-title">장소 고르기</p>
              <p class="welcome-step-desc">광화문, 명동, 해운대처럼 미리 준비한 거리를 고르거나, 검색창에서 전국의 장소를 찾아보세요.</p>
            </div>
          </li>
          <li class="welcome-step">
            <span class="welcome-step-num">02</span>
            <div>
              <p class="welcome-step-title">직접 걷기</p>
              <p class="welcome-step-desc">WASD나 방향키로 걷고 드래그로 둘러봐요. Shift를 누르면 빠르게 걷고, 건물은 알아서 피해요.</p>
            </div>
          </li>
          <li class="welcome-step">
            <span class="welcome-step-num">03</span>
            <div>
              <p class="welcome-step-title">조감으로 보기</p>
              <p class="welcome-step-desc">산책과 조감을 오가며 동네 전체를 내려다보고, 휠로 시야를 넓혀보세요.</p>
            </div>
          </li>
        </ol>
        <p class="welcome-note">지도 데이터는 OpenStreetMap 기여자들이 만든 것을 사용해요. 실시간으로 불러오는 장소는 잠시 시간이 걸릴 수 있어요.</p>
        <div class="welcome-actions">
          <button class="primary-btn" id="welcome-start" type="button">산책 시작하기</button>
        </div>
      </div>
    </section>
  </div>

  <div class="loading-overlay" id="loading-overlay" role="status" aria-live="polite" aria-atomic="true" aria-hidden="false" tabindex="-1">
    <div class="loading-card">
      <div class="loader" aria-hidden="true"></div>
      <p class="loading-eyebrow">Korea Street Walk</p>
      <p class="loading-title">한국 거리 산책</p>
      <p class="loading-msg" id="loading-msg">거리를 준비하는 중…</p>
      <div class="loading-bar" aria-hidden="true"><span></span></div>
    </div>
  </div>
`;

const ARROW_ICON = `
  <svg class="landmark-arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
    <path d="M3 8h9.5M8.5 4l4 4-4 4" />
  </svg>
`;

const STATUS_KINDS = new Set(['ok', 'warn', 'error']);
const DEFAULT_SEARCH_ERROR = '검색에 실패했어요. 잠시 뒤 다시 시도해 주세요.';
const DEFAULT_LOAD_ERROR = '지도 서버에 연결하지 못했어요. 잠시 후 다시 시도해 주세요.';
const DEFAULT_ERROR = '알 수 없는 문제가 생겼어요. 잠시 뒤 다시 시도해 주세요.';

// Technical details (HTTP status, endpoint hosts, nested browser errors) belong
// in the console only; the visible message must stay short and Korean.
const TECHNICAL_MESSAGE_RE = /[(){}[\]]|https?:\/\/|\b(?:HTTP|Overpass|JSON|TypeError|NetworkError|AbortError|Failed to fetch|Load failed|timeout)\b/i;

function makeSpan(className, text) {
  const el = document.createElement('span');
  el.className = className;
  if (text != null) el.textContent = String(text);
  return el;
}

function parseMarkup(markup) {
  return new DOMParser().parseFromString(`<body>${markup}</body>`, 'text/html').body;
}

function makeIcon(markup) {
  return document.importNode(parseMarkup(markup).firstElementChild, true);
}

function parseFragment(markup) {
  const source = parseMarkup(markup);
  const fragment = document.createDocumentFragment();
  while (source.firstChild) {
    const child = source.firstChild;
    fragment.appendChild(document.importNode(child, true));
    source.removeChild(child);
  }
  return fragment;
}

function koreanMessage(err) {
  const message = err && typeof err.message === 'string' ? err.message.trim() : '';
  if (!/[가-힣]/.test(message)) return '';
  if (TECHNICAL_MESSAGE_RE.test(message)) return '';
  return message;
}

function sanitizeErrorMessage(message) {
  const raw = message == null ? '' : String(message).trim();
  if (!raw) return DEFAULT_ERROR;
  if (!/[가-힣]/.test(raw)) return DEFAULT_LOAD_ERROR;
  if (TECHNICAL_MESSAGE_RE.test(raw)) return DEFAULT_LOAD_ERROR;
  return raw;
}

function focusElement(el) {
  if (!el || typeof el.focus !== 'function') return false;
  try {
    el.focus({ preventScroll: true });
  } catch {
    try {
      el.focus();
    } catch {
      return false;
    }
  }
  return document.activeElement === el;
}

function geoErrorMessage(err) {
  switch (err && err.code) {
    case 1:
      return '위치 권한이 거부됐어요. 브라우저 설정에서 이 사이트의 위치 권한을 허용해 주세요.';
    case 2:
      return '현재 위치를 확인할 수 없어요. 잠시 뒤 다시 시도해 주세요.';
    case 3:
      return '위치를 찾는 데 시간이 오래 걸려요. 다시 시도해 주세요.';
    default:
      return '현재 위치를 가져오지 못했어요.';
  }
}

function mountRoot() {
  const root = document.createElement('div');
  root.id = 'ui';
  document.body.appendChild(root);
  return root;
}

/* ------------------------------ minimap data ---------------------------- */

const MINIMAP_VIEW_RADIUS_M = 140;
const MINIMAP_STORAGE_KEY = 'ksw.minimap.collapsed';
const MINIMAP_ROAD_SEARCH_M = 160;
const MINIMAP_LABEL_SEARCH_M = 180;
const MINIMAP_BUILDING_SEARCH_M = 120;
const MINIMAP_RING_FOV = Math.PI / 6;

const ROAD_TYPE_KO = {
  motorway: '고속도로',
  trunk: '간선 도로',
  primary: '주요 도로',
  secondary: '대로',
  tertiary: '도로',
  residential: '주거 도로',
  living_street: '생활 도로',
  service: '진입로',
  pedestrian: '보행자 도로',
  footway: '보행로',
  path: '산책로',
  steps: '계단',
  cycleway: '자전거 도로',
  unclassified: '도로',
  track: '비포장길',
};

const POI_KIND_KO = {
  cafe: '카페',
  coffee: '카페',
  restaurant: '음식점',
  fast_food: '음식점',
  bar: '술집',
  pub: '술집',
  bakery: '빵집',
  convenience: '편의점',
  supermarket: '마트',
  shop: '가게',
  hotel: '호텔',
  motel: '모텔',
  guest_house: '숙소',
  attraction: '명소',
  museum: '박물관',
  gallery: '미술관',
  theatre: '극장',
  cinema: '영화관',
  viewpoint: '전망대',
  park: '공원',
  garden: '정원',
  place_of_worship: '종교 시설',
  temple: '사찰',
  church: '교회',
  cathedral: '성당',
  school: '학교',
  university: '대학교',
  college: '대학',
  hospital: '병원',
  clinic: '의원',
  pharmacy: '약국',
  bank: '은행',
  post_office: '우체국',
  police: '경찰서',
  library: '도서관',
  bus_station: '버스 정류장',
  subway_entrance: '지하철역',
  train_station: '기차역',
  station: '역',
  town: '동네',
  neighbourhood: '동네',
  suburb: '지역',
  city: '도시',
  district: '구역',
  memorial: '기념비',
  monument: '기념물',
  playground: '놀이터',
};

const BUILDING_KIND_KO = {
  apartments: '아파트',
  house: '주택',
  commercial: '상업 건물',
  retail: '상가',
  office: '오피스',
  hotel: '호텔',
  school: '학교',
  hospital: '병원',
  church: '교회',
  industrial: '산업 시설',
  roof: '부속 건물',
  unknown: '건물',
};

function minimapNumber(value) {
  if (value == null || value === '') return NaN;
  const n = Number(value);
  return Number.isFinite(n) ? n : NaN;
}

function minimapClamp(value, min, max) {
  return value < min ? min : value > max ? max : value;
}

function minimapLinePoints(points) {
  const out = [];
  if (!Array.isArray(points)) return out;
  for (const point of points) {
    if (!point || point.length < 2) continue;
    const east = minimapNumber(point[0]);
    const north = minimapNumber(point[1]);
    if (!Number.isFinite(east) || !Number.isFinite(north)) continue;
    out.push([east, north]);
  }
  return out;
}

function minimapRing(points, maxPoints = 12) {
  const ring = minimapLinePoints(points);
  if (ring.length > 1) {
    const first = ring[0];
    const last = ring[ring.length - 1];
    if (Math.abs(first[0] - last[0]) < 1e-6 && Math.abs(first[1] - last[1]) < 1e-6) ring.pop();
  }
  if (ring.length < 3) return null;
  if (ring.length <= maxPoints) return ring;
  const step = Math.ceil(ring.length / maxPoints);
  const simplified = [];
  for (let i = 0; i < ring.length; i += step) simplified.push(ring[i]);
  return simplified.length >= 3 ? simplified : ring.slice(0, 3);
}

function minimapBounds(points) {
  let minE = Infinity;
  let maxE = -Infinity;
  let minN = Infinity;
  let maxN = -Infinity;
  for (const [e, n] of points) {
    if (e < minE) minE = e;
    if (e > maxE) maxE = e;
    if (n < minN) minN = n;
    if (n > maxN) maxN = n;
  }
  return { minE, maxE, minN, maxN };
}

function minimapRingArea(ring) {
  let area = 0;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    area += ring[j][0] * ring[i][1] - ring[i][0] * ring[j][1];
  }
  return Math.abs(area) * 0.5;
}

function prepareNavigatorWorld(world) {
  if (!world || typeof world !== 'object') return null;

  const roads = [];
  const sourceRoads = Array.isArray(world.roads) ? world.roads : [];
  sourceRoads.forEach((road, index) => {
    if (!road) return;
    const points = minimapLinePoints(road.points);
    if (points.length < 2) return;
    const bounds = minimapBounds(points);
    roads.push({
      key: index,
      name: String(road.name ?? '').trim(),
      type: String(road.type ?? '').trim().toLowerCase(),
      width: minimapNumber(road.width) || 6,
      points,
      ...bounds,
    });
  });
  // Draw wider roads last so major streets stay legible.
  roads.sort((a, b) => a.width - b.width);

  const buildings = [];
  const sourceBuildings = Array.isArray(world.buildings) ? world.buildings : [];
  sourceBuildings.forEach((building) => {
    if (!building || !Array.isArray(building.outline)) return;
    const ring = minimapRing(building.outline, 12);
    if (!ring || minimapRingArea(ring) < 4) return;
    let cx = 0;
    let cy = 0;
    for (const [e, n] of ring) {
      cx += e;
      cy += n;
    }
    cx /= ring.length;
    cy /= ring.length;
    if (!Number.isFinite(cx) || !Number.isFinite(cy)) return;
    buildings.push({
      ring,
      cx,
      cy,
      kind: String(building.kind ?? '').trim().toLowerCase(),
      ...minimapBounds(ring),
    });
  });

  const labels = [];
  const sourceLabels = Array.isArray(world.labels) ? world.labels : [];
  sourceLabels.forEach((label) => {
    if (!label) return;
    const name = String(label.name ?? '').trim();
    const x = minimapNumber(label.x);
    const y = minimapNumber(label.y);
    if (!name || !Number.isFinite(x) || !Number.isFinite(y)) return;
    labels.push({
      name,
      kind: String(label.kind ?? '').trim().toLowerCase(),
      x,
      y,
    });
  });

  const polygons = (list, maxPoints) => {
    const out = [];
    if (!Array.isArray(list)) return out;
    for (const item of list) {
      if (!item || !Array.isArray(item.outline)) continue;
      const ring = minimapRing(item.outline, maxPoints);
      if (!ring) continue;
      out.push({ ring, ...minimapBounds(ring) });
    }
    return out;
  };

  const waterways = [];
  if (Array.isArray(world.waterways)) {
    for (const line of world.waterways) {
      if (!line) continue;
      const points = minimapLinePoints(line.points);
      if (points.length < 2) continue;
      waterways.push({
        points,
        width: minimapNumber(line.width) || 4,
        ...minimapBounds(points),
      });
    }
  }

  return {
    roads,
    buildings,
    labels,
    parks: polygons(world.parks, 16),
    water: polygons(world.water, 16),
    waterways,
  };
}

function minimapDistSqSegment(px, py, ax, ay, bx, by) {
  const vx = bx - ax;
  const vy = by - ay;
  const lenSq = vx * vx + vy * vy;
  if (lenSq === 0) {
    const dx = px - ax;
    const dy = py - ay;
    return dx * dx + dy * dy;
  }
  const t = minimapClamp(((px - ax) * vx + (py - ay) * vy) / lenSq, 0, 1);
  const dx = px - (ax + t * vx);
  const dy = py - (ay + t * vy);
  return dx * dx + dy * dy;
}

function minimapBoxDistanceSq(east, north, box) {
  const dx = east < box.minE ? box.minE - east : east > box.maxE ? east - box.maxE : 0;
  const dy = north < box.minN ? box.minN - north : north > box.maxN ? north - box.maxN : 0;
  return dx * dx + dy * dy;
}

function minimapDistanceText(meters) {
  if (!Number.isFinite(meters)) return '';
  if (meters < 1000) return `${Math.max(1, Math.round(meters))}m`;
  return `${(meters / 1000).toFixed(1)}km`;
}

function findNearestNavigation(nav, east, north) {
  if (!nav) return { road: null, roadNamed: null, label: null, building: null };
  let routeRoad = null;
  let namedRoad = null;
  const roadLimitSq = MINIMAP_ROAD_SEARCH_M * MINIMAP_ROAD_SEARCH_M;
  for (const road of nav.roads) {
    const boxSq = minimapBoxDistanceSq(east, north, road);
    if (boxSq > roadLimitSq) continue;
    let bestSq = Infinity;
    const pts = road.points;
    for (let i = 1; i < pts.length; i++) {
      const d = minimapDistSqSegment(east, north, pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1]);
      if (d < bestSq) bestSq = d;
    }
    if (bestSq > roadLimitSq) continue;
    if (!routeRoad || bestSq < routeRoad.distSq) routeRoad = { road, distSq: bestSq };
    if (road.name && (!namedRoad || bestSq < namedRoad.distSq)) {
      namedRoad = { road, distSq: bestSq };
    }
  }

  let label = null;
  const labelLimitSq = MINIMAP_LABEL_SEARCH_M * MINIMAP_LABEL_SEARCH_M;
  for (const item of nav.labels) {
    const dx = item.x - east;
    const dy = item.y - north;
    const distSq = dx * dx + dy * dy;
    if (distSq > labelLimitSq) continue;
    if (!label || distSq < label.distSq) {
      label = { name: item.name, kind: item.kind, x: item.x, y: item.y, distSq };
    }
  }

  let building = null;
  const buildingLimitSq = MINIMAP_BUILDING_SEARCH_M * MINIMAP_BUILDING_SEARCH_M;
  for (const item of nav.buildings) {
    const dx = item.cx - east;
    const dy = item.cy - north;
    const centroidSq = dx * dx + dy * dy;
    const edgeSq = minimapBoxDistanceSq(east, north, item);
    if (edgeSq > buildingLimitSq && centroidSq > buildingLimitSq) continue;
    const score = Math.min(centroidSq, edgeSq);
    if (!building || score < building.distSq) {
      building = { kind: item.kind, distSq: score };
    }
  }

  return { road: routeRoad, roadNamed: namedRoad, label, building };
}

function readMinimapCollapsed() {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage.getItem(MINIMAP_STORAGE_KEY) === '1';
    }
  } catch {
    // Storage can be blocked in private / sandboxed contexts; default open.
  }
  return false;
}

function writeMinimapCollapsed(collapsed) {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(MINIMAP_STORAGE_KEY, collapsed ? '1' : '0');
    }
  } catch {
    // Ignore blocked storage.
  }
}

export function initUI(options = {}) {
  const {
    landmarks = [],
    onSelectLandmark,
    onSearch,
    onPickResult,
    onCoord,
    onModeChange,
    onRetry,
  } = options || {};

  const root = document.getElementById('ui') || mountRoot();
  root.replaceChildren(parseFragment(TEMPLATE));
  const isTouchDevice =
    (typeof window !== 'undefined' &&
      (('ontouchstart' in window) ||
        (typeof navigator !== 'undefined' && navigator.maxTouchPoints > 0) ||
        (typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches)));
  if (isTouchDevice) root.dataset.touch = 'true';

  const panel = root.querySelector('#panel');
  const panelBody = root.querySelector('#panel-body');
  const sheetToggle = root.querySelector('#sheet-toggle');
  const sheetToggleLabel = root.querySelector('#sheet-toggle-label');
  const helpBtn = root.querySelector('#help-btn');

  const searchForm = root.querySelector('#search-form');
  const searchInput = root.querySelector('#search-input');
  const searchSubmit = root.querySelector('#search-submit');
  const statusLine = root.querySelector('#status-line');
  const searchResults = root.querySelector('#search-results');

  const locBtn = root.querySelector('#loc-btn');
  const locLabel = root.querySelector('#loc-label');
  const modeBtns = Array.from(root.querySelectorAll('.mode-btn'));

  const quickCount = root.querySelector('#quick-count');
  const landmarkList = root.querySelector('#landmark-list');

  const infoCard = root.querySelector('#info-card');
  const infoName = root.querySelector('#info-name');
  const infoBuildings = root.querySelector('#info-buildings');
  const infoRoads = root.querySelector('#info-roads');
  const infoSource = root.querySelector('#info-source');

  const errorBox = root.querySelector('#error-box');
  const errorMsg = root.querySelector('#error-msg');
  const errorRetry = root.querySelector('#error-retry');

  const placeChipName = root.querySelector('#place-chip-name');
  const placeChip = root.querySelector('.place-chip');
  const hintBar = root.querySelector('#hint-bar');
  const dragHintLabel = root.querySelector('#hint-drag-label');
  const toastEl = root.querySelector('#toast');

  const minimap = root.querySelector('#minimap');
  const minimapBody = root.querySelector('#minimap-body');
  const minimapToggle = root.querySelector('#minimap-toggle');
  const minimapToggleLabel = root.querySelector('#minimap-toggle-label');
  const minimapCanvas = root.querySelector('#minimap-canvas');
  const minimapPlaceEl = root.querySelector('#minimap-place');
  const minimapRoadEl = root.querySelector('#minimap-road');
  const minimapNearEl = root.querySelector('#minimap-near');
  const minimapCtx = minimapCanvas ? minimapCanvas.getContext('2d') : null;

  const welcomeBackdrop = root.querySelector('#welcome-backdrop');
  const welcomeSheet = root.querySelector('#welcome-sheet');
  const welcomeClose = root.querySelector('#welcome-close');
  const welcomeStart = root.querySelector('#welcome-start');

  const loadingOverlay = root.querySelector('#loading-overlay');
  const loadingMsg = root.querySelector('#loading-msg');

  const cardById = new Map();
  let mode = 'walk';
  let searchSeq = 0;
  let searchBusy = false;
  let locating = false;
  let sheetCollapsed = false;
  let lastFocus = null;
  let pendingFocus = null;
  let toastTimer = 0;

  let navigatorWorld = null;
  let currentPlace = '';
  let minimapCollapsed = false;
  let minimapResizeTimer = 0;
  const currentPose = { east: 0, north: 0, yaw: 0 };
  const lastMinimapText = { place: null, road: null, near: null, aria: null };

  /* ------------------------------ focus -------------------------------- */

  function describeActiveElement() {
    const active = document.activeElement;
    if (!active || active === document.body || active === document.documentElement) return null;
    if (active.classList && active.classList.contains('landmark-card') && active.dataset.id != null) {
      return { kind: 'landmark', id: active.dataset.id };
    }
    if (searchResults.contains(active)) return { kind: 'fallback' };
    if (active === searchInput || searchForm.contains(active)) return { kind: 'search' };
    return { kind: 'element', el: active };
  }

  function rememberFocus(fallback) {
    pendingFocus = describeActiveElement() || fallback || null;
  }

  function captureFocusForLoad() {
    if (pendingFocus) return;
    pendingFocus = describeActiveElement();
  }

  function canReceiveFocus(el) {
    if (!el || el === document.body || el === document.documentElement) return false;
    if (!document.contains(el) || el.hidden) return false;
    if (typeof el.closest === 'function' && el.closest('[inert]')) return false;
    let rects;
    try {
      rects = el.getClientRects();
    } catch {
      return false;
    }
    return Boolean(rects && rects.length > 0);
  }

  function restoreFocusAfterLoad() {
    const target = pendingFocus;
    pendingFocus = null;
    if (target) {
      if (target.kind === 'landmark') {
        const card = cardById.get(String(target.id));
        if (canReceiveFocus(card) && focusElement(card)) return;
      } else if (target.kind === 'search') {
        if (canReceiveFocus(searchInput) && focusElement(searchInput)) return;
      } else if (target.kind === 'element') {
        if (canReceiveFocus(target.el) && focusElement(target.el)) return;
      }
    } else if (!loadingOverlay.contains(document.activeElement)) {
      return;
    }

    // Removed search results / collapsed sheets leave no visible panel target;
    // fall back to the map canvas, then to the live status line.
    const scene = document.getElementById('scene');
    if (scene) {
      if (!scene.hasAttribute('tabindex')) scene.setAttribute('tabindex', '-1');
      if (focusElement(scene)) return;
    }
    if (!statusLine.hasAttribute('tabindex')) statusLine.setAttribute('tabindex', '-1');
    focusElement(statusLine);
  }

  /* ----------------------------- landmarks ----------------------------- */

  function setActiveLandmark(id) {
    const key = id == null ? '' : String(id);
    cardById.forEach((card, cardId) => {
      const active = key !== '' && cardId === key;
      card.classList.toggle('is-active', active);
      if (active) card.setAttribute('aria-current', 'true');
      else card.removeAttribute('aria-current');
    });
  }

  function collapseSheetIfMobile() {
    if (isMobileLayout() && !sheetCollapsed) setSheetCollapsed(true);
  }

  function expandSheetIfMobile() {
    if (isMobileLayout() && sheetCollapsed) setSheetCollapsed(false);
  }

  function pickLandmark(id) {
    rememberFocus({ kind: 'landmark', id: String(id) });
    setActiveLandmark(id);
    clearSearchResults();
    collapseSheetIfMobile();
    if (typeof onSelectLandmark === 'function') onSelectLandmark(id);
  }

  function renderLandmarks(list) {
    landmarkList.replaceChildren();
    cardById.clear();
    const items = Array.isArray(list) ? list : [];
    quickCount.textContent = `${items.length}곳`;

    items.forEach((landmark, index) => {
      if (!landmark || landmark.id == null) return;
      const id = String(landmark.id);

      const li = document.createElement('li');
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'landmark-card';
      card.dataset.id = id;

      const number = makeSpan('landmark-index', String(index + 1).padStart(2, '0'));
      number.setAttribute('aria-hidden', 'true');

      const main = document.createElement('span');
      main.className = 'landmark-main';

      const top = document.createElement('span');
      top.className = 'landmark-top';
      top.appendChild(makeSpan('landmark-name', landmark.name || '이름 없는 장소'));
      if (landmark.region) top.appendChild(makeSpan('landmark-region', landmark.region));

      main.appendChild(top);
      if (landmark.blurb) main.appendChild(makeSpan('landmark-blurb', landmark.blurb));

      card.append(number, main, makeIcon(ARROW_ICON));
      card.addEventListener('click', () => pickLandmark(id));

      cardById.set(id, card);
      li.appendChild(card);
      landmarkList.appendChild(li);
    });
  }

  /* ------------------------------- search ------------------------------ */

  function setSearchBusy(busy) {
    searchBusy = Boolean(busy);
    // Keep the submit button focusable so keyboard/screen-reader focus is not
    // dropped to <body> mid-search; the submit handler guards re-entry instead.
    searchSubmit.disabled = false;
    searchSubmit.setAttribute('aria-disabled', searchBusy ? 'true' : 'false');
    searchSubmit.classList.toggle('is-busy', searchBusy);
    searchSubmit.setAttribute('aria-busy', searchBusy ? 'true' : 'false');
    searchSubmit.setAttribute('aria-label', '찾기');
    searchInput.setAttribute('aria-busy', searchBusy ? 'true' : 'false');
  }

  function showSearchPending() {
    searchResults.hidden = false;
    searchResults.setAttribute('aria-busy', 'true');
    const row = document.createElement('div');
    row.className = 'result-pending';
    const spinner = makeSpan('mini-spinner');
    spinner.setAttribute('aria-hidden', 'true');
    row.append(spinner, document.createTextNode('장소를 찾는 중…'));
    searchResults.replaceChildren(row);
  }

  function showSearchResults(results, onPick) {
    const list = Array.isArray(results) ? results : [];
    searchResults.setAttribute('aria-busy', 'false');
    searchResults.replaceChildren();
    searchResults.hidden = false;

    const pick =
      typeof onPick === 'function'
        ? onPick
        : typeof onPickResult === 'function'
          ? onPickResult
          : null;

    if (!list.length) {
      searchResults.appendChild(
        makeSpan('result-empty', '검색 결과가 없어요. 다른 이름으로 검색해 보세요.')
      );
      return;
    }

    list.forEach((result) => {
      if (!result) return;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'result-item';

      const name = result.name || result.displayName || '이름 없는 장소';
      button.appendChild(makeSpan('result-name', name));

      if (result.displayName && String(result.displayName) !== String(name)) {
        button.appendChild(makeSpan('result-detail', result.displayName));
      }

      button.addEventListener('click', () => {
        rememberFocus({ kind: 'fallback' });
        clearSearchResults();
        if (pick) pick(result);
      });

      searchResults.appendChild(button);
    });
  }

  function clearSearchResults() {
    searchSeq += 1;
    setSearchBusy(false);
    searchResults.hidden = true;
    searchResults.setAttribute('aria-busy', 'false');
    searchResults.replaceChildren();
  }

  function handleResultPick(result) {
    if (!result) return;
    if (!pendingFocus) rememberFocus({ kind: 'fallback' });
    if (result.name) searchInput.value = String(result.name);
    searchInput.blur();
    collapseSheetIfMobile();
    if (typeof onPickResult === 'function') onPickResult(result);
  }

  searchForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (searchBusy) return;
    const query = searchInput.value.trim();
    if (!query) {
      toast('검색어를 입력해 주세요.');
      searchInput.focus();
      return;
    }

    const seq = ++searchSeq;
    setSearchBusy(true);
    showSearchPending();

    try {
      const rows = typeof onSearch === 'function' ? await onSearch(query) : [];
      if (seq !== searchSeq) return;
      setSearchBusy(false);
      showSearchResults(Array.isArray(rows) ? rows : [], handleResultPick);
    } catch (err) {
      if (seq !== searchSeq) return;
      clearSearchResults();
      toast(koreanMessage(err) || DEFAULT_SEARCH_ERROR);
    }
  });

  function handleSearchEscape(event) {
    if (event.key !== 'Escape' || searchResults.hidden) return;
    event.preventDefault();
    const focusWasInResults = searchResults.contains(document.activeElement);
    clearSearchResults();
    if (focusWasInResults) focusElement(searchInput);
  }

  searchForm.addEventListener('keydown', handleSearchEscape);
  searchResults.addEventListener('keydown', handleSearchEscape);

  searchInput.addEventListener('search', () => {
    if (searchInput.value.trim() === '' && !searchResults.hidden) {
      clearSearchResults();
    }
  });

  /* ----------------------------- geolocation --------------------------- */

  function setLocating(busy) {
    locating = busy;
    locBtn.disabled = busy;
    locBtn.classList.toggle('is-busy', busy);
    locBtn.setAttribute('aria-busy', busy ? 'true' : 'false');
    locLabel.textContent = busy ? '위치 찾는 중…' : '내 위치로';
  }

  function locateMe() {
    if (locating) return;
    if (!navigator.geolocation || typeof navigator.geolocation.getCurrentPosition !== 'function') {
      toast('이 브라우저에서는 위치 기능을 사용할 수 없어요.');
      return;
    }

    setLocating(true);
    try {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocating(false);
          const coords = position && position.coords;
          const lat = coords ? coords.latitude : NaN;
          const lon = coords ? coords.longitude : NaN;
          if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
            toast('현재 위치를 가져오지 못했어요.');
            return;
          }
          rememberFocus({ kind: 'element', el: locBtn });
          collapseSheetIfMobile();
          if (typeof onCoord === 'function') onCoord(lat, lon);
        },
        (err) => {
          setLocating(false);
          toast(geoErrorMessage(err));
        },
        { enableHighAccuracy: false, timeout: 12000, maximumAge: 60000 }
      );
    } catch {
      setLocating(false);
      toast('현재 위치를 가져오지 못했어요.');
    }
  }

  locBtn.addEventListener('click', locateMe);

  /* -------------------------------- mode ------------------------------- */

  function setMode(nextMode) {
    mode = nextMode === 'orbit' ? 'orbit' : 'walk';
    modeBtns.forEach((btn) => {
      const active = btn.dataset.mode === mode;
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      btn.classList.toggle('is-active', active);
    });
    hintBar.dataset.mode = mode;
    dragHintLabel.textContent = mode === 'orbit' ? '회전' : '둘러보기';
  }

  modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.mode === 'orbit' ? 'orbit' : 'walk';
      if (next === mode) return;
      setMode(next);
      if (typeof onModeChange === 'function') onModeChange(next);
    });
  });

  /* ------------------------------- status ------------------------------ */

  function setStatus(text, kind) {
    const value = text == null ? '' : String(text);
    statusLine.textContent = value;
    statusLine.dataset.kind = STATUS_KINDS.has(kind) ? kind : '';
  }

  function setLoading(showing, message) {
    const on = Boolean(showing);
    if (on) {
      captureFocusForLoad();
      if (typeof message === 'string' && message.trim()) loadingMsg.textContent = message;
      errorBox.hidden = true;
      loadingOverlay.classList.remove('is-hidden');
      loadingOverlay.setAttribute('aria-hidden', 'false');
      syncBackgroundInert();
      focusElement(loadingOverlay);
    } else {
      loadingOverlay.classList.add('is-hidden');
      syncBackgroundInert();
      restoreFocusAfterLoad();
      loadingOverlay.setAttribute('aria-hidden', 'true');
    }
  }

  function setReady(info) {
    if (!info) return;
    infoCard.hidden = false;
    infoName.textContent = info.name ? String(info.name) : '선택한 장소';
    const buildings = Number(info.buildings);
    const roads = Number(info.roads);
    infoBuildings.textContent = Number.isFinite(buildings) ? buildings.toLocaleString('ko-KR') : '0';
    infoRoads.textContent = Number.isFinite(roads) ? roads.toLocaleString('ko-KR') : '0';
    infoSource.textContent = info.source ? String(info.source) : 'OpenStreetMap';
    // After any successful load (including retry after a mobile error), tuck the
    // sheet away so it no longer covers the canvas or touch joystick.
    collapseSheetIfMobile();
  }

  function showError(message) {
    loadingOverlay.classList.add('is-hidden');
    loadingOverlay.setAttribute('aria-hidden', 'true');
    syncBackgroundInert();
    pendingFocus = null;
    errorMsg.textContent = sanitizeErrorMessage(message);
    errorBox.hidden = false;
    expandSheetIfMobile();
    panelBody.scrollTop = panelBody.scrollHeight;
    focusElement(errorRetry);
  }

  function toast(text) {
    if (text == null || text === '') return;
    const value = String(text);
    toastEl.textContent = value;
    toastEl.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(
      () => {
        toastEl.classList.remove('is-visible');
      },
      Math.min(5200, 2800 + value.length * 25)
    );
  }

  function setCurrentPlace(text) {
    const value = text == null ? '' : String(text).trim();
    currentPlace = value;
    placeChipName.textContent = value || '장소를 고르세요';
    refreshMinimap();
  }

  errorRetry.addEventListener('click', () => {
    rememberFocus({ kind: 'fallback' });
    errorBox.hidden = true;
    if (typeof onRetry === 'function') onRetry();
  });

  /* ------------------------------- minimap ------------------------------ */

  function setMinimapLine(el, key, text, title) {
    if (!el) return;
    if (lastMinimapText[key] !== text) {
      el.textContent = text;
      lastMinimapText[key] = text;
    }
    const nextTitle = title || text;
    if (el.title !== nextTitle) el.title = nextTitle;
  }

  function updateMinimapInfo(nearest) {
    const placeText = currentPlace || '장소를 고르세요';
    let roadText = '도로 정보 없음';
    let nearText = '주변 정보 없음';

    if (navigatorWorld) {
      if (nearest.roadNamed) {
        roadText = nearest.roadNamed.road.name;
      } else if (nearest.road) {
        roadText = ROAD_TYPE_KO[nearest.road.road.type] || '도로';
      }

      if (nearest.label) {
        const kindKo = POI_KIND_KO[nearest.label.kind] || '';
        const dist = minimapDistanceText(Math.sqrt(nearest.label.distSq));
        nearText = `${nearest.label.name}${kindKo ? ` · ${kindKo}` : ''}${dist ? ` · ${dist}` : ''}`;
      } else if (nearest.building) {
        const kindKo = BUILDING_KIND_KO[nearest.building.kind] || BUILDING_KIND_KO.unknown;
        const dist = minimapDistanceText(Math.sqrt(nearest.building.distSq));
        nearText = `${kindKo}${dist ? ` · ${dist}` : ''}`;
      }
    }

    setMinimapLine(minimapPlaceEl, 'place', placeText);
    setMinimapLine(minimapRoadEl, 'road', roadText);
    setMinimapLine(minimapNearEl, 'near', nearText);

    if (minimapCanvas) {
      const aria = `미니맵: ${placeText}. 현재 길 ${roadText}. 근처 ${nearText}. 북쪽이 위쪽.`;
      if (lastMinimapText.aria !== aria) {
        minimapCanvas.setAttribute('aria-label', aria);
        lastMinimapText.aria = aria;
      }
    }
  }

  function drawMinimap(nearest) {
    const ctx = minimapCtx;
    const canvas = minimapCanvas;
    if (!ctx || !canvas) return;

    const rect = canvas.getBoundingClientRect();
    let cssW = rect.width;
    let cssH = rect.height;
    if (!(cssW > 0 && cssH > 0)) {
      cssW = cssH = isMobileLayout() ? 132 : 172;
    }
    const dpr = minimapClamp(
      typeof window !== 'undefined' && Number.isFinite(window.devicePixelRatio) ? window.devicePixelRatio : 1,
      1,
      2,
    );
    const pxW = Math.max(1, Math.round(cssW * dpr));
    const pxH = Math.max(1, Math.round(cssH * dpr));
    if (canvas.width !== pxW || canvas.height !== pxH) {
      canvas.width = pxW;
      canvas.height = pxH;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cssW, cssH);

    const size = Math.min(cssW, cssH);
    const cx = cssW / 2;
    const cy = cssH / 2;
    const scale = size / (MINIMAP_VIEW_RADIUS_M * 2);
    const east = currentPose.east;
    const north = currentPose.north;
    const yaw = currentPose.yaw;
    const toX = (e) => cx + (e - east) * scale;
    const toY = (n) => cy - (n - north) * scale;
    const viewHalfW = cssW / 2 / scale;
    const viewHalfH = cssH / 2 / scale;
    const minE = east - viewHalfW;
    const maxE = east + viewHalfW;
    const minN = north - viewHalfH;
    const maxN = north + viewHalfH;
    const boxVisible = (box, pad = 6) =>
      !(box.maxE < minE - pad || box.minE > maxE + pad || box.maxN < minN - pad || box.minN > maxN + pad);

    // Warm paper base so the minimap matches the UI shell.
    ctx.fillStyle = '#f6f1e5';
    ctx.fillRect(0, 0, cssW, cssH);

    // Distance rings at 50m / 100m.
    ctx.save();
    ctx.strokeStyle = 'rgba(18, 33, 47, 0.07)';
    ctx.lineWidth = 1;
    for (const meters of [50, 100]) {
      ctx.beginPath();
      ctx.arc(cx, cy, meters * scale, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    if (navigatorWorld) {
      const traceRing = (ring) => {
        ctx.moveTo(toX(ring[0][0]), toY(ring[0][1]));
        for (let i = 1; i < ring.length; i++) ctx.lineTo(toX(ring[i][0]), toY(ring[i][1]));
        ctx.closePath();
      };

      // Parks and water give quick neighbourhood orientation.
      if (navigatorWorld.parks.length) {
        ctx.beginPath();
        let drew = false;
        for (const park of navigatorWorld.parks) {
          if (!boxVisible(park)) continue;
          traceRing(park.ring);
          drew = true;
        }
        if (drew) {
          ctx.fillStyle = 'rgba(92, 138, 92, 0.17)';
          ctx.fill();
        }
      }
      if (navigatorWorld.water.length) {
        ctx.beginPath();
        let drew = false;
        for (const area of navigatorWorld.water) {
          if (!boxVisible(area)) continue;
          traceRing(area.ring);
          drew = true;
        }
        if (drew) {
          ctx.fillStyle = 'rgba(86, 141, 190, 0.25)';
          ctx.fill();
        }
      }
      if (navigatorWorld.waterways.length) {
        ctx.strokeStyle = 'rgba(86, 141, 190, 0.42)';
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (const line of navigatorWorld.waterways) {
          if (!boxVisible(line)) continue;
          ctx.lineWidth = Math.max(1, Math.min(4, line.width * scale));
          ctx.beginPath();
          ctx.moveTo(toX(line.points[0][0]), toY(line.points[0][1]));
          for (let i = 1; i < line.points.length; i++) {
            ctx.lineTo(toX(line.points[i][0]), toY(line.points[i][1]));
          }
          ctx.stroke();
        }
      }

      // Building footprints (simplified rings), batched into one fill path.
      if (navigatorWorld.buildings.length) {
        ctx.beginPath();
        let drew = false;
        for (const building of navigatorWorld.buildings) {
          if (!boxVisible(building, 2)) continue;
          traceRing(building.ring);
          drew = true;
        }
        if (drew) {
          ctx.fillStyle = 'rgba(18, 33, 47, 0.15)';
          ctx.fill();
        }
      }

      // Road polylines; wider / named roads read stronger.
      const majorTypes = new Set(['motorway', 'trunk', 'primary', 'secondary', 'tertiary']);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      const highlighted = nearest && (nearest.roadNamed ? nearest.roadNamed.road : nearest.road ? nearest.road.road : null);
      for (const road of navigatorWorld.roads) {
        if (!boxVisible(road, 8)) continue;
        const major = majorTypes.has(road.type);
        const widthPx = minimapClamp(road.width * scale * 1.05, 1.15, 4.6);
        ctx.beginPath();
        ctx.moveTo(toX(road.points[0][0]), toY(road.points[0][1]));
        for (let i = 1; i < road.points.length; i++) {
          ctx.lineTo(toX(road.points[i][0]), toY(road.points[i][1]));
        }
        if (road.name || major) ctx.strokeStyle = 'rgba(31, 78, 140, 0.34)';
        else ctx.strokeStyle = 'rgba(18, 33, 47, 0.17)';
        ctx.lineWidth = widthPx;
        ctx.stroke();
      }
      if (highlighted && boxVisible(highlighted, 8)) {
        const widthPx = minimapClamp(highlighted.width * scale * 1.05, 1.15, 4.6);
        ctx.beginPath();
        ctx.moveTo(toX(highlighted.points[0][0]), toY(highlighted.points[0][1]));
        for (let i = 1; i < highlighted.points.length; i++) {
          ctx.lineTo(toX(highlighted.points[i][0]), toY(highlighted.points[i][1]));
        }
        ctx.strokeStyle = 'rgba(217, 115, 44, 0.86)';
        ctx.lineWidth = widthPx + 1.1;
        ctx.stroke();
      }

      // POI dots; the nearest named place gets an orange marker.
      ctx.fillStyle = 'rgba(31, 78, 140, 0.42)';
      for (const label of navigatorWorld.labels) {
        const x = toX(label.x);
        const y = toY(label.y);
        if (x < 0 || x > cssW || y < 0 || y > cssH) continue;
        ctx.beginPath();
        ctx.arc(x, y, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
      if (nearest && nearest.label) {
        const x = toX(nearest.label.x);
        const y = toY(nearest.label.y);
        if (x >= 7 && x <= cssW - 7 && y >= 7 && y <= cssH - 7) {
          ctx.beginPath();
          ctx.arc(x, y, 4, 0, Math.PI * 2);
          ctx.fillStyle = '#d9732c';
          ctx.fill();
          ctx.strokeStyle = '#fbf8f1';
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      }
    }

    // Player: facing wedge (FOV) + arrow marker. North is always up.
    const forwardX = -Math.sin(yaw);
    const forwardY = -Math.cos(yaw);
    const angle = Math.atan2(forwardY, forwardX);
    const marker = Math.max(6.5, size * 0.058);
    const wedgeRadius = Math.max(20, size * 0.17);

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    const wedge = ctx.createRadialGradient(0, 0, 2, 0, 0, wedgeRadius);
    wedge.addColorStop(0, 'rgba(217, 115, 44, 0.34)');
    wedge.addColorStop(1, 'rgba(217, 115, 44, 0.02)');
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, wedgeRadius, -MINIMAP_RING_FOV, MINIMAP_RING_FOV);
    ctx.closePath();
    ctx.fillStyle = wedge;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(0, 0, marker + 3.5, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(251, 248, 241, 0.84)';
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(marker * 1.45, 0);
    ctx.lineTo(-marker * 0.85, marker * 0.78);
    ctx.lineTo(-marker * 0.35, 0);
    ctx.lineTo(-marker * 0.85, -marker * 0.78);
    ctx.closePath();
    ctx.fillStyle = '#1f4e8c';
    ctx.fill();
    ctx.strokeStyle = '#fbf8f1';
    ctx.lineWidth = Math.max(1.4, marker * 0.2);
    ctx.lineJoin = 'round';
    ctx.stroke();
    ctx.restore();

    // 50m / 100m scale bar.
    const barMeters = 100 * scale <= cssW * 0.42 ? 100 : 50;
    const barLen = barMeters * scale;
    const barX = 8;
    const barY = cssH - 9;
    ctx.strokeStyle = 'rgba(18, 33, 47, 0.55)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(barX, barY);
    ctx.lineTo(barX + barLen, barY);
    ctx.moveTo(barX, barY - 3);
    ctx.lineTo(barX, barY + 3);
    ctx.moveTo(barX + barLen, barY - 3);
    ctx.lineTo(barX + barLen, barY + 3);
    ctx.stroke();
    ctx.fillStyle = 'rgba(18, 33, 47, 0.62)';
    ctx.font = '600 8px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${barMeters}m`, barX + barLen + 4, barY);
    ctx.textAlign = 'start';
    ctx.textBaseline = 'alphabetic';
  }

  function refreshMinimap() {
    const nearest = findNearestNavigation(navigatorWorld, currentPose.east, currentPose.north);
    updateMinimapInfo(nearest);
    if (minimapCollapsed || minimapBody.hidden) return;
    drawMinimap(nearest);
  }

  function setMinimapWorld(world) {
    navigatorWorld = prepareNavigatorWorld(world);
    lastMinimapText.aria = null;
    refreshMinimap();
  }

  function updatePose(next, force = false) {
    if (!next || typeof next !== 'object') return;
    let east = minimapNumber(next.east);
    if (!Number.isFinite(east)) east = minimapNumber(next.x);
    let north = minimapNumber(next.north);
    if (!Number.isFinite(north)) {
      const z = minimapNumber(next.z);
      if (Number.isFinite(z)) north = -z;
    }
    const yawValue = minimapNumber(next.yaw);
    if (!Number.isFinite(east) || !Number.isFinite(north)) return;
    const yaw = Number.isFinite(yawValue) ? yawValue : currentPose.yaw;
    const changed =
      Math.abs(east - currentPose.east) > 0.01 ||
      Math.abs(north - currentPose.north) > 0.01 ||
      Math.abs(yaw - currentPose.yaw) > 0.001;
    if (!changed && !force) return;
    currentPose.east = east;
    currentPose.north = north;
    currentPose.yaw = yaw;
    refreshMinimap();
  }

  function setMinimapCollapsed(collapsed, { persist = true } = {}) {
    minimapCollapsed = Boolean(collapsed);
    minimap.classList.toggle('is-collapsed', minimapCollapsed);
    minimapBody.hidden = minimapCollapsed;
    minimapToggle.setAttribute('aria-expanded', minimapCollapsed ? 'false' : 'true');
    minimapToggle.setAttribute('aria-label', minimapCollapsed ? '미니맵 펼치기' : '미니맵 접기');
    minimapToggleLabel.textContent = minimapCollapsed ? '펼치기' : '접기';
    if (persist) writeMinimapCollapsed(minimapCollapsed);
    if (!minimapCollapsed) refreshMinimap();
  }

  if (minimapToggle) {
    minimapToggle.addEventListener('click', () => {
      setMinimapCollapsed(!minimapCollapsed);
    });
  }

  function handleMinimapResize() {
    if (minimapCollapsed || minimapBody.hidden) return;
    if (minimapResizeTimer) window.clearTimeout(minimapResizeTimer);
    minimapResizeTimer = window.setTimeout(() => {
      minimapResizeTimer = 0;
      refreshMinimap();
    }, 120);
  }
  if (typeof window !== 'undefined') {
    window.addEventListener('resize', handleMinimapResize);
  }

  /* ------------------------------ mobile sheet ------------------------- */

  function isMobileLayout() {
    return typeof window.matchMedia === 'function' && window.matchMedia('(max-width: 720px)').matches;
  }

  function setSheetCollapsed(collapsed) {
    sheetCollapsed = Boolean(collapsed);
    panel.classList.toggle('is-collapsed', sheetCollapsed);
    root.classList.toggle('is-sheet-collapsed', sheetCollapsed);
    sheetToggle.setAttribute('aria-expanded', sheetCollapsed ? 'false' : 'true');
    sheetToggleLabel.textContent = sheetCollapsed ? '펼치기' : '접기';
    // On mobile the minimap hides whenever the sheet is expanded; redraw when
    // the sheet tucks away again so the map reflects the latest pose/size.
    if (!sheetCollapsed) refreshMinimap();
  }

  sheetToggle.addEventListener('click', () => {
    setSheetCollapsed(!sheetCollapsed);
  });

  /* -------------------------------- welcome ---------------------------- */

  const backgroundAriaPrev = new Map();

  function setBackgroundInert(inert) {
    const nodes = [
      document.getElementById('scene'),
      panel,
      hintBar,
      placeChip,
      minimap,
    ];
    for (const node of nodes) {
      if (!node) continue;
      if ('inert' in node) node.inert = inert;
      if (inert) {
        if (!backgroundAriaPrev.has(node)) {
          backgroundAriaPrev.set(node, node.getAttribute('aria-hidden'));
        }
        node.setAttribute('aria-hidden', 'true');
      } else if (backgroundAriaPrev.has(node)) {
        const prev = backgroundAriaPrev.get(node);
        backgroundAriaPrev.delete(node);
        if (prev === null) node.removeAttribute('aria-hidden');
        else node.setAttribute('aria-hidden', prev);
      }
    }
  }

  function syncBackgroundInert() {
    const loadingVisible =
      !loadingOverlay.classList.contains('is-hidden') &&
      loadingOverlay.getAttribute('aria-hidden') !== 'true';
    setBackgroundInert(loadingVisible || !welcomeBackdrop.hidden);
  }

  function showWelcome() {
    if (!welcomeBackdrop.hidden) {
      if (!focusElement(welcomeStart)) focusElement(welcomeClose);
      return;
    }
    lastFocus =
      document.activeElement && document.activeElement !== document.body
        ? document.activeElement
        : null;
    welcomeBackdrop.hidden = false;
    syncBackgroundInert();
    if (!focusElement(welcomeStart)) focusElement(welcomeClose);
  }

  function hideWelcome() {
    if (welcomeBackdrop.hidden) return;
    welcomeBackdrop.hidden = true;
    syncBackgroundInert();
    if (lastFocus && document.contains(lastFocus) && typeof lastFocus.focus === 'function') {
      lastFocus.focus({ preventScroll: true });
    } else if (welcomeBackdrop.contains(document.activeElement)) {
      try {
        document.activeElement.blur();
      } catch {
        // Ignore blur failures on detached or non-blurrable elements.
      }
    }
    lastFocus = null;
  }

  welcomeClose.addEventListener('click', hideWelcome);
  welcomeStart.addEventListener('click', hideWelcome);
  welcomeBackdrop.addEventListener('click', (event) => {
    if (event.target === welcomeBackdrop) hideWelcome();
  });
  if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape' || welcomeBackdrop.hidden) return;
      event.preventDefault();
      hideWelcome();
    });
  }
  welcomeBackdrop.addEventListener('keydown', (event) => {
    if (welcomeBackdrop.hidden) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      hideWelcome();
      return;
    }
    if (event.key !== 'Tab') return;
    const focusable = Array.from(
      welcomeSheet.querySelectorAll(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter((el) => el.offsetParent !== null);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;
    if (event.shiftKey && (active === first || !welcomeSheet.contains(active))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  });

  helpBtn.addEventListener('click', showWelcome);

  /* -------------------------------- boot ------------------------------- */

  renderLandmarks(landmarks);
  setMode('walk');
  setMinimapCollapsed(readMinimapCollapsed(), { persist: false });
  refreshMinimap();
  setSheetCollapsed(isMobileLayout());
  setActiveLandmark(null);
  showWelcome();
  return {
    setStatus,
    setLoading,
    setReady,
    showSearchResults,
    clearSearchResults,
    setMode,
    setActiveLandmark,
    showError,
    toast,
    showWelcome,
    hideWelcome,
    setCurrentPlace,
    setMinimapWorld,
    updatePose,
  };
}
