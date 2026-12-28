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
    placeChipName.textContent = value || '장소를 고르세요';
  }

  errorRetry.addEventListener('click', () => {
    rememberFocus({ kind: 'fallback' });
    errorBox.hidden = true;
    if (typeof onRetry === 'function') onRetry();
  });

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
  };
}
