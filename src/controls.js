// Camera controls for walk (first-person) and orbit (overview) modes.
// World coordinates are (east, north) = (camera x, -camera z); camera y is up.
import { pointInPolygon } from './geo.js';

const EYE_HEIGHT = 1.7;
const WALK_SPEED = 4;
const RUN_SPEED = 8;
const MAX_DT = 0.1;
const COLLIDER_MARGIN = 0.45;
const LOOK_SENSITIVITY = 0.0025;
const PITCH_LIMIT = 1.45;

const ORBIT_DEFAULT_DISTANCE = 175;
const ORBIT_MIN_DISTANCE = 25;
const ORBIT_MAX_DISTANCE = 320;
const ORBIT_DEFAULT_POLAR = 0.84;
const ORBIT_MIN_POLAR = 0.15;
const ORBIT_MAX_POLAR = 1.45;
const ORBIT_DEFAULT_AZIMUTH = 0;
const ORBIT_TARGET_Y = 2;
const ORBIT_SENSITIVITY = 0.005;
const WHEEL_ZOOM_RATE = 0.001;
const WHEEL_LINE_HEIGHT = 16;
const WHEEL_PAGE_HEIGHT = 100;

const JOYSTICK_SIZE = 120;
const JOYSTICK_KNOB_SIZE = 52;

const ACTION_BY_CODE = {
  KeyW: 'forward',
  ArrowUp: 'forward',
  KeyS: 'back',
  ArrowDown: 'back',
  KeyA: 'left',
  ArrowLeft: 'left',
  KeyD: 'right',
  ArrowRight: 'right',
  ShiftLeft: 'run',
  ShiftRight: 'run',
};

const ACTION_BY_KEY = {
  w: 'forward',
  arrowup: 'forward',
  s: 'back',
  arrowdown: 'back',
  a: 'left',
  arrowleft: 'left',
  d: 'right',
  arrowright: 'right',
  shift: 'run',
};

function clamp(value, min, max) {
  return value < min ? min : value > max ? max : value;
}

function keyEntry(event) {
  if (event.code && ACTION_BY_CODE[event.code]) {
    return { id: event.code, action: ACTION_BY_CODE[event.code] };
  }
  const key = typeof event.key === 'string' ? event.key.toLowerCase() : '';
  if (ACTION_BY_KEY[key]) {
    return { id: `key:${key}`, action: ACTION_BY_KEY[key] };
  }
  return null;
}

const INTERACTIVE_SELECTOR = [
  'input',
  'textarea',
  'select',
  'button',
  'a',
  'summary',
  'label',
  '[role="button"]',
  '[role="link"]',
  '[role="textbox"]',
  '[role="searchbox"]',
  '[role="combobox"]',
  '[role="menuitem"]',
  '[role="tab"]',
  '[role="checkbox"]',
  '[role="radio"]',
  '[role="switch"]',
  '[contenteditable]:not([contenteditable="false"])',
].join(', ');

const INTERACTIVE_TAGS = new Set([
  'INPUT',
  'TEXTAREA',
  'SELECT',
  'BUTTON',
  'A',
  'SUMMARY',
  'LABEL',
]);

const INTERACTIVE_ROLES = /^(?:button|link|textbox|searchbox|combobox|menuitem|tab|checkbox|radio|switch)$/i;

function isEditableTarget(target) {
  if (!target || typeof target !== 'object') return false;
  if (target.isContentEditable === true) return true;
  const tag = typeof target.tagName === 'string' ? target.tagName.toUpperCase() : '';
  if (INTERACTIVE_TAGS.has(tag)) return true;
  if (typeof target.closest === 'function') {
    try {
      if (target.closest(INTERACTIVE_SELECTOR)) return true;
      if (target.closest('#ui')) return true;
    } catch {
      // Ignore selector failures on synthetic or detached targets.
    }
  }
  if (typeof target.getAttribute === 'function') {
    try {
      const role = target.getAttribute('role');
      if (typeof role === 'string' && INTERACTIVE_ROLES.test(role)) return true;
    } catch {
      // Ignore attribute read failures.
    }
  }
  return false;
}

function isWelcomeModalOpen() {
  if (typeof document === 'undefined') return false;
  try {
    const backdrop = document.getElementById('welcome-backdrop');
    if (backdrop && !backdrop.hidden) return true;
    const dialog = document.querySelector('[role="dialog"][aria-modal="true"]');
    if (dialog && !dialog.hidden) {
      if (typeof dialog.closest !== 'function' || !dialog.closest('[hidden]')) return true;
    }
  } catch {
    // Ignore DOM lookup failures.
  }
  return false;
}

function focusTargetForEvent(event) {
  const target = event && event.target;
  if (target && typeof target === 'object' &&
      (target.nodeType === 1 || typeof target.closest === 'function')) {
    return target;
  }
  if (typeof document !== 'undefined' && document.activeElement) return document.activeElement;
  return target;
}

function distSqPointSegment(px, py, ax, ay, bx, by) {
  const vx = bx - ax;
  const vy = by - ay;
  const lenSq = vx * vx + vy * vy;
  if (lenSq === 0) {
    const dx = px - ax;
    const dy = py - ay;
    return dx * dx + dy * dy;
  }
  let t = ((px - ax) * vx + (py - ay) * vy) / lenSq;
  t = clamp(t, 0, 1);
  const cx = ax + t * vx;
  const cy = ay + t * vy;
  const dx = px - cx;
  const dy = py - cy;
  return dx * dx + dy * dy;
}

function outlineDistanceSq(x, y, ring) {
  let best = Infinity;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const ax = ring[j][0];
    const ay = ring[j][1];
    const bx = ring[i][0];
    const by = ring[i][1];
    const d = distSqPointSegment(x, y, ax, ay, bx, by);
    if (d < best) best = d;
  }
  return best;
}

function prepareColliders(buildings) {
  const list = Array.isArray(buildings) ? buildings : [];
  const prepared = [];
  for (const building of list) {
    const outline = building && Array.isArray(building.outline) ? building.outline : null;
    if (!outline || outline.length < 3) continue;
    let minE = Infinity;
    let maxE = -Infinity;
    let minN = Infinity;
    let maxN = -Infinity;
    for (const point of outline) {
      if (!point || point.length < 2) continue;
      const east = Number(point[0]);
      const north = Number(point[1]);
      if (!Number.isFinite(east) || !Number.isFinite(north)) continue;
      if (east < minE) minE = east;
      if (east > maxE) maxE = east;
      if (north < minN) minN = north;
      if (north > maxN) maxN = north;
    }
    if (!Number.isFinite(minE) || !Number.isFinite(minN)) continue;
    prepared.push({ outline, minE, maxE, minN, maxN });
  }
  return prepared;
}

export function createControls({ camera, domElement }) {
  let mode = 'walk';
  let disposed = false;

  // Walk pose is stored in camera coordinates: x = east, z = -north.
  const pose = { x: 0, z: 0, yaw: 0, pitch: 0 };
  const orbit = {
    target: { x: 0, y: ORBIT_TARGET_Y, z: 0 },
    distance: ORBIT_DEFAULT_DISTANCE,
    polar: ORBIT_DEFAULT_POLAR,
    azimuth: ORBIT_DEFAULT_AZIMUTH,
  };

  let colliders = [];
  let escaping = false;

  const pressed = new Map();

  let activeLookPointer = null;
  let lastLookX = 0;
  let lastLookY = 0;

  const joystick = {
    base: null,
    knob: null,
    pointerId: null,
    centerX: 0,
    centerY: 0,
    max: 1,
    x: 0,
    y: 0,
  };

  let touchDetected = false;
  if (typeof window !== 'undefined') {
    touchDetected = 'ontouchstart' in window ||
      (typeof navigator !== 'undefined' && navigator.maxTouchPoints > 0) ||
      (typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches);
  }

  function isCoarsePointer() {
    if (typeof window === 'undefined') return touchDetected;
    if (touchDetected) return true;
    return typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches;
  }

  const listeners = [];
  function addListener(target, type, handler, options) {
    if (!target || typeof target.addEventListener !== 'function') return;
    target.addEventListener(type, handler, options);
    listeners.push([target, type, handler, options]);
  }
  function removeAllListeners() {
    for (const [target, type, handler, options] of listeners) {
      try {
        target.removeEventListener(type, handler, options);
      } catch {
        // Ignore targets that no longer support removal.
      }
    }
    listeners.length = 0;
  }

  const previousTouchAction = domElement && domElement.style ? domElement.style.touchAction : null;
  if (domElement && domElement.style) domElement.style.touchAction = 'none';

  function applyWalkCamera() {
    camera.position.set(pose.x, EYE_HEIGHT, pose.z);
    camera.rotation.order = 'YXZ';
    camera.rotation.x = pose.pitch;
    camera.rotation.y = pose.yaw;
    camera.rotation.z = 0;
  }

  function applyOrbitCamera() {
    const sinPolar = Math.sin(orbit.polar);
    const cosPolar = Math.cos(orbit.polar);
    const sinAzimuth = Math.sin(orbit.azimuth);
    const cosAzimuth = Math.cos(orbit.azimuth);
    camera.position.set(
      orbit.target.x + orbit.distance * sinPolar * sinAzimuth,
      orbit.target.y + orbit.distance * cosPolar,
      orbit.target.z + orbit.distance * sinPolar * cosAzimuth,
    );
    camera.lookAt(orbit.target.x, orbit.target.y, orbit.target.z);
  }

  function isInsideFootprint(x, z) {
    const north = -z;
    for (const collider of colliders) {
      if (x < collider.minE || x > collider.maxE || north < collider.minN || north > collider.maxN) continue;
      if (pointInPolygon(x, north, collider.outline)) return true;
    }
    return false;
  }

  function isBlockedAt(x, z, margin = COLLIDER_MARGIN) {
    const north = -z;
    for (const collider of colliders) {
      if (
        x < collider.minE - margin ||
        x > collider.maxE + margin ||
        north < collider.minN - margin ||
        north > collider.maxN + margin
      ) continue;
      if (pointInPolygon(x, north, collider.outline)) return true;
      if (margin > 0 && outlineDistanceSq(x, north, collider.outline) < margin * margin) return true;
    }
    return false;
  }

  function moveWithCollision(dx, dz) {
    if (dx === 0 && dz === 0) return;
    const startX = pose.x;
    const startZ = pose.z;
    const nextX = startX + dx;
    const nextZ = startZ + dz;

    // If already inside a footprint, let the walker escape and stay unblocked
    // until they clear the collision margin.
    if (escaping || isInsideFootprint(startX, startZ)) {
      pose.x = nextX;
      pose.z = nextZ;
      escaping = isInsideFootprint(pose.x, pose.z) || isBlockedAt(pose.x, pose.z, COLLIDER_MARGIN);
      return;
    }

    escaping = false;
    if (!isBlockedAt(nextX, nextZ)) {
      pose.x = nextX;
      pose.z = nextZ;
    } else if (!isBlockedAt(nextX, startZ)) {
      pose.x = nextX;
    } else if (!isBlockedAt(startX, nextZ)) {
      pose.z = nextZ;
    }
  }

  function update(dt) {
    if (disposed) return;
    const step = clamp(Number.isFinite(dt) ? dt : 0, 0, MAX_DT);
    if (mode === 'walk') {
      let forward = 0;
      let strafe = 0;
      let running = false;
      for (const action of pressed.values()) {
        if (action === 'forward') forward += 1;
        else if (action === 'back') forward -= 1;
        else if (action === 'right') strafe += 1;
        else if (action === 'left') strafe -= 1;
        else if (action === 'run') running = true;
      }
      forward -= joystick.y;
      strafe += joystick.x;

      const length = Math.hypot(forward, strafe);
      if (length > 1) {
        forward /= length;
        strafe /= length;
      }
      if (length > 0.0001) {
        const speed = running ? RUN_SPEED : WALK_SPEED;
        const sinYaw = Math.sin(pose.yaw);
        const cosYaw = Math.cos(pose.yaw);
        // Forward is camera -Z rotated by yaw; right is local +X rotated by yaw.
        const dx = (-sinYaw * forward + cosYaw * strafe) * speed * step;
        const dz = (-cosYaw * forward - sinYaw * strafe) * speed * step;
        moveWithCollision(dx, dz);
      }
      applyWalkCamera();
    } else {
      applyOrbitCamera();
    }
  }

  function setMode(nextMode) {
    if (nextMode !== 'walk' && nextMode !== 'orbit') return mode;
    mode = nextMode;
    if (mode === 'orbit') {
      orbit.target.x = pose.x;
      orbit.target.y = ORBIT_TARGET_Y;
      orbit.target.z = pose.z;
      resetJoystickInput();
      applyOrbitCamera();
    } else {
      applyWalkCamera();
    }
    updateJoystickVisibility();
    return mode;
  }

  function getMode() {
    return mode;
  }

  // Read-only snapshot for navigator / minimap UI. World coordinates are
  // (east, north) = (camera x, -camera z); yaw matches spawn/camera convention:
  // forward = (-sin(yaw), cos(yaw)) in [east, north].
  function getPose() {
    return {
      x: pose.x,
      z: pose.z,
      yaw: pose.yaw,
      pitch: pose.pitch,
      east: pose.x,
      north: -pose.z,
      mode,
    };
  }

  function setColliders(buildings) {
    colliders = prepareColliders(buildings);
    escaping = false;
    return colliders.length;
  }

  function resetPose(next = {}) {
    const x = Number.isFinite(next && next.x) ? next.x : 0;
    const z = Number.isFinite(next && next.z) ? next.z : 0;
    const yaw = Number.isFinite(next && next.yaw) ? next.yaw : 0;

    pose.x = x;
    pose.z = z;
    pose.yaw = yaw;
    pose.pitch = 0;
    escaping = false;

    orbit.target.x = 0;
    orbit.target.y = ORBIT_TARGET_Y;
    orbit.target.z = 0;
    orbit.distance = ORBIT_DEFAULT_DISTANCE;
    orbit.polar = ORBIT_DEFAULT_POLAR;
    orbit.azimuth = ORBIT_DEFAULT_AZIMUTH;

    resetJoystickInput();

    if (mode === 'orbit') applyOrbitCamera();
    else applyWalkCamera();
  }

  function onPointerDown(event) {
    if (disposed) return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if (event.pointerType === 'touch') {
      if (!touchDetected) touchDetected = true;
      ensureJoystick();
      updateJoystickVisibility();
    }
    if (activeLookPointer !== null) return;
    activeLookPointer = event.pointerId;
    lastLookX = event.clientX;
    lastLookY = event.clientY;
    try {
      if (typeof domElement.setPointerCapture === 'function') {
        domElement.setPointerCapture(event.pointerId);
      }
    } catch {
      // Pointer capture may be unavailable (e.g. synthetic events).
    }
    if (event.cancelable !== false && typeof event.preventDefault === 'function') {
      event.preventDefault();
    }
  }

  function onPointerMove(event) {
    if (disposed || event.pointerId !== activeLookPointer) return;
    const dx = event.clientX - lastLookX;
    const dy = event.clientY - lastLookY;
    lastLookX = event.clientX;
    lastLookY = event.clientY;
    if (dx === 0 && dy === 0) return;

    if (mode === 'walk') {
      pose.yaw -= dx * LOOK_SENSITIVITY;
      pose.pitch = clamp(pose.pitch - dy * LOOK_SENSITIVITY, -PITCH_LIMIT, PITCH_LIMIT);
      applyWalkCamera();
    } else {
      orbit.azimuth -= dx * ORBIT_SENSITIVITY;
      orbit.polar = clamp(orbit.polar - dy * ORBIT_SENSITIVITY, ORBIT_MIN_POLAR, ORBIT_MAX_POLAR);
      applyOrbitCamera();
    }
  }

  function endLook(event) {
    if (activeLookPointer === null) return;
    if (event && event.pointerId !== undefined && event.pointerId !== activeLookPointer) return;
    const pointerId = activeLookPointer;
    activeLookPointer = null;
    try {
      if (typeof domElement.hasPointerCapture === 'function' &&
          domElement.hasPointerCapture(pointerId) &&
          typeof domElement.releasePointerCapture === 'function') {
        domElement.releasePointerCapture(pointerId);
      }
    } catch {
      // Ignore capture release failures.
    }
  }

  function onPointerUp(event) {
    if (event.pointerId === activeLookPointer) endLook(event);
  }

  function onWheel(event) {
    if (disposed || mode !== 'orbit') return;
    if (typeof event.preventDefault === 'function') event.preventDefault();
    let delta = Number(event.deltaY) || 0;
    if (event.deltaMode === 1) delta *= WHEEL_LINE_HEIGHT;
    else if (event.deltaMode === 2) delta *= WHEEL_PAGE_HEIGHT;
    orbit.distance = clamp(
      orbit.distance * Math.exp(delta * WHEEL_ZOOM_RATE),
      ORBIT_MIN_DISTANCE,
      ORBIT_MAX_DISTANCE,
    );
    applyOrbitCamera();
  }

  function onContextMenu(event) {
    if (typeof event.preventDefault === 'function') event.preventDefault();
  }

  function onKeyDown(event) {
    if (disposed || !event) return;
    if (event.isComposing) return;
    // Game keys must not hijack focused UI controls, editable fields, interactive
    // elements, or the welcome dialog; Escape and other non-game keys pass through.
    if (isEditableTarget(focusTargetForEvent(event))) return;
    if (isWelcomeModalOpen()) return;
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const entry = keyEntry(event);
    if (!entry) return;
    pressed.set(entry.id, entry.action);
    if (mode === 'walk' && entry.action !== 'run' &&
        event.cancelable !== false && typeof event.preventDefault === 'function') {
      event.preventDefault();
    }
  }

  function onKeyUp(event) {
    const entry = keyEntry(event);
    if (entry) pressed.delete(entry.id);
  }

  function onWindowBlur() {
    pressed.clear();
    endLook();
    resetJoystickInput();
  }

  function updateJoystickPlacement() {
    if (!joystick.base || typeof window === 'undefined') return;
    // On tablets / landscape phones the left panel covers the bottom-left corner,
    // so park the touch joystick at the bottom-right for coarse-pointer widths > 720px.
    const placeRight = isCoarsePointer() && window.innerWidth > 720;
    joystick.base.classList.toggle('walk-joystick--right', placeRight);
  }

  function updateJoystickVisibility() {
    if (!joystick.base) return;
    joystick.base.style.display = touchDetected && mode === 'walk' && !disposed ? 'block' : 'none';
    updateJoystickPlacement();
  }

  function onJoystickDown(event) {
    if (disposed || mode !== 'walk') return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if (joystick.pointerId !== null) return;
    const rect = joystick.base.getBoundingClientRect();
    const size = rect.width || JOYSTICK_SIZE;
    joystick.centerX = rect.left + rect.width / 2;
    joystick.centerY = rect.top + rect.height / 2;
    joystick.max = Math.max(1, size / 2 - JOYSTICK_KNOB_SIZE / 2);
    joystick.pointerId = event.pointerId;
    try {
      if (typeof joystick.base.setPointerCapture === 'function') {
        joystick.base.setPointerCapture(event.pointerId);
      }
    } catch {
      // Pointer capture may be unavailable.
    }
    if (typeof event.stopPropagation === 'function') event.stopPropagation();
    if (typeof event.preventDefault === 'function') event.preventDefault();
    updateJoystickFromPointer(event.clientX, event.clientY);
  }

  function onJoystickMove(event) {
    if (disposed || event.pointerId !== joystick.pointerId) return;
    if (typeof event.preventDefault === 'function') event.preventDefault();
    updateJoystickFromPointer(event.clientX, event.clientY);
  }

  function onJoystickUp(event) {
    if (event.pointerId !== joystick.pointerId) return;
    const pointerId = joystick.pointerId;
    joystick.pointerId = null;
    joystick.x = 0;
    joystick.y = 0;
    if (joystick.knob) joystick.knob.style.transform = 'translate(-50%, -50%)';
    try {
      if (typeof joystick.base.hasPointerCapture === 'function' &&
          joystick.base.hasPointerCapture(pointerId) &&
          typeof joystick.base.releasePointerCapture === 'function') {
        joystick.base.releasePointerCapture(pointerId);
      }
    } catch {
      // Ignore capture release failures.
    }
  }

  function updateJoystickFromPointer(clientX, clientY) {
    let dx = clientX - joystick.centerX;
    let dy = clientY - joystick.centerY;
    const length = Math.hypot(dx, dy);
    if (length > joystick.max) {
      dx = (dx / length) * joystick.max;
      dy = (dy / length) * joystick.max;
    }
    joystick.x = dx / joystick.max;
    joystick.y = dy / joystick.max;
    if (joystick.knob) {
      joystick.knob.style.transform = `translate(-50%, -50%) translate(${dx}px, ${dy}px)`;
    }
  }

  function resetJoystickInput() {
    const pointerId = joystick.pointerId;
    joystick.pointerId = null;
    joystick.x = 0;
    joystick.y = 0;
    if (joystick.knob) joystick.knob.style.transform = 'translate(-50%, -50%)';
    if (pointerId !== null && joystick.base) {
      try {
        if (typeof joystick.base.hasPointerCapture === 'function' &&
            joystick.base.hasPointerCapture(pointerId) &&
            typeof joystick.base.releasePointerCapture === 'function') {
          joystick.base.releasePointerCapture(pointerId);
        }
      } catch {
        // Ignore capture release failures.
      }
    }
  }

  function ensureJoystick() {
    if (joystick.base || disposed || typeof document === 'undefined' || !document.body) return;
    const base = document.createElement('div');
    base.className = 'walk-joystick';
    base.setAttribute('aria-hidden', 'true');
    base.style.cssText = [
      'position:fixed',
      'left:24px',
      'bottom:24px',
      `width:${JOYSTICK_SIZE}px`,
      `height:${JOYSTICK_SIZE}px`,
      'border-radius:50%',
      'background:rgba(16,20,28,0.35)',
      'border:1px solid rgba(255,255,255,0.35)',
      'box-shadow:0 6px 18px rgba(0,0,0,0.25)',
      'touch-action:none',
      'user-select:none',
      '-webkit-user-select:none',
      'z-index:5',
      'display:none',
      'pointer-events:auto',
    ].join(';');

    const knob = document.createElement('div');
    knob.style.cssText = [
      'position:absolute',
      'left:50%',
      'top:50%',
      'transform:translate(-50%, -50%)',
      `width:${JOYSTICK_KNOB_SIZE}px`,
      `height:${JOYSTICK_KNOB_SIZE}px`,
      'border-radius:50%',
      'background:rgba(255,255,255,0.78)',
      'box-shadow:0 2px 8px rgba(0,0,0,0.3)',
      'pointer-events:none',
    ].join(';');

    base.appendChild(knob);
    const host = document.getElementById('app') || document.body;
    host.appendChild(base);
    joystick.base = base;
    joystick.knob = knob;

    addListener(base, 'pointerdown', onJoystickDown);
    addListener(base, 'pointermove', onJoystickMove);
    addListener(base, 'pointerup', onJoystickUp);
    addListener(base, 'pointercancel', onJoystickUp);
    addListener(base, 'lostpointercapture', onJoystickUp);
    updateJoystickVisibility();
  }

  // Pointer look: one active drag at a time on the canvas.
  addListener(domElement, 'pointerdown', onPointerDown);
  addListener(domElement, 'pointermove', onPointerMove);
  addListener(domElement, 'pointerup', onPointerUp);
  addListener(domElement, 'pointercancel', onPointerUp);
  addListener(domElement, 'lostpointercapture', onPointerUp);
  addListener(domElement, 'wheel', onWheel, { passive: false });
  addListener(domElement, 'contextmenu', onContextMenu);

  if (typeof window !== 'undefined') {
    addListener(window, 'keydown', onKeyDown);
    addListener(window, 'keyup', onKeyUp);
    addListener(window, 'blur', onWindowBlur);
    addListener(window, 'resize', updateJoystickPlacement);
  }

  if (touchDetected) ensureJoystick();

  applyWalkCamera();

  function dispose() {
    if (disposed) return;
    endLook();
    resetJoystickInput();
    pressed.clear();
    removeAllListeners();
    if (joystick.base && joystick.base.parentNode) {
      joystick.base.parentNode.removeChild(joystick.base);
    }
    joystick.base = null;
    joystick.knob = null;
    if (domElement && domElement.style && previousTouchAction !== null) {
      domElement.style.touchAction = previousTouchAction;
    }
    disposed = true;
  }

  return {
    update,
    setMode,
    getMode,
    getPose,
    setColliders,
    resetPose,
    dispose,
  };
}
