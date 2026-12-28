// Procedural PBR texture set for Korea Street Walk. Every texture is generated
// on a canvas at startup so the static build stays self-contained: albedo maps,
// height-derived normal maps, and packed ORM maps (R=AO, G=roughness, B=metalness).
// Facades use compact 2x2 atlases (4 variants per style) and Korean signage uses
// shared canvas atlases.
import * as THREE from 'three';

const SIZE = 256;
export const FACADE_COLS = 2;
export const FACADE_ROWS = 2;
const SIGN_H_COLS = 4;
const SIGN_H_ROWS = 4;
const SIGN_V_COLS = 4;
const SIGN_V_ROWS = 4;
const LABEL_COLS = 4;
const LABEL_ROWS = 8;
export const KOREAN_FONT_STACK = "'Noto Sans KR','Noto Sans CJK KR','Malgun Gothic','Apple SD Gothic Neo','NanumGothic',sans-serif";

function makeRng(seed) {
  let s = (seed >>> 0) || 1;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function makeCanvas(w = SIZE, h = SIZE) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  return canvas;
}

function orm(roughness, metalness) {
  const r = Math.round(THREE.MathUtils.clamp(roughness, 0, 1) * 255);
  const m = Math.round(THREE.MathUtils.clamp(metalness, 0, 1) * 255);
  return `rgb(255,${r},${m})`;
}

function heightToNormalCanvas(heightCanvas, strength = 2.2, atlas = null) {
  const w = heightCanvas.width;
  const h = heightCanvas.height;
  const src = heightCanvas.getContext('2d').getImageData(0, 0, w, h).data;
  const out = makeCanvas(w, h);
  const ctx = out.getContext('2d');
  const image = ctx.createImageData(w, h);
  const cols = atlas?.cols || 1;
  const rows = atlas?.rows || 1;
  const cw = w / cols;
  const ch = h / rows;
  const wrap = (v, n) => ((v % n) + n) % n;
  for (let y = 0; y < h; y++) {
    const rowOff = y * w;
    const row = Math.min(rows - 1, Math.floor(y / ch));
    const y0 = atlas ? Math.floor(row * ch) : 0;
    const y1 = atlas ? Math.floor((row + 1) * ch) - 1 : h - 1;
    const ymOff = Math.max(y0, y - 1) * w;
    const ypOff = Math.min(y1, y + 1) * w;
    for (let x = 0; x < w; x++) {
      let dx, dy;
      if (atlas) {
        // Facade atlas: never sample across cell boundaries, so each variant's
        // normal map stays self-contained and does not bleed from its neighbor.
        const col = Math.min(cols - 1, Math.floor(x / cw));
        const x0 = Math.floor(col * cw);
        const x1 = Math.floor((col + 1) * cw) - 1;
        const xm = Math.max(x0, x - 1);
        const xp = Math.min(x1, x + 1);
        dx = (src[(rowOff + xp) * 4] - src[(rowOff + xm) * 4]) / 255;
        dy = (src[(ypOff + x) * 4] - src[(ymOff + x) * 4]) / 255;
      } else {
        const xp = wrap(x + 1, w);
        const xm = wrap(x - 1, w);
        const yp = wrap(y + 1, h);
        const ym = wrap(y - 1, h);
        dx = (src[(rowOff + xp) * 4] - src[(rowOff + xm) * 4]) / 255;
        dy = (src[(yp * w + x) * 4] - src[(ym * w + x) * 4]) / 255;
      }
      let nx = -dx * strength;
      let ny = dy * strength;
      let nz = 1;
      const len = Math.hypot(nx, ny, nz) || 1;
      nx /= len; ny /= len; nz /= len;
      const i = (y * w + x) * 4;
      image.data[i] = Math.round((nx * 0.5 + 0.5) * 255);
      image.data[i + 1] = Math.round((ny * 0.5 + 0.5) * 255);
      image.data[i + 2] = Math.round((nz * 0.5 + 0.5) * 255);
      image.data[i + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
  return out;
}

function speckle(ctx, w, h, rng, count, alpha = 0.08, light = 255, dark = 0) {
  for (let i = 0; i < count; i++) {
    const x = rng() * w;
    const y = rng() * h;
    const r = 0.6 + rng() * 1.8;
    const bright = rng() > 0.5;
    ctx.fillStyle = bright
      ? `rgba(${light},${light},${light},${alpha * rng()})`
      : `rgba(${dark},${dark},${dark},${alpha * rng()})`;
    ctx.fillRect(x, y, r, r);
  }
}

function makeTexture(canvas, renderer, { srgb = false, repeat = true } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  if (repeat) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
  } else {
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
  }
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = Math.min(16, renderer?.capabilities?.getMaxAnisotropy?.() || 1);
  tex.needsUpdate = true;
  return tex;
}

// ---------------------------------------------------------------------------
// Facade cells (256x256 = one bay x one floor). Walls are authored as light
// neutral surfaces so per-building vertex colors tint brick / concrete / paint.
// ---------------------------------------------------------------------------

function newCell() {
  const A = makeCanvas();
  const H = makeCanvas();
  const O = makeCanvas();
  return {
    A, H, O,
    a: A.getContext('2d'),
    h: H.getContext('2d'),
    o: O.getContext('2d'),
  };
}

function initWall(c, color, hVal = 185, rough = 0.86, metal = 0) {
  c.a.fillStyle = color;
  c.a.fillRect(0, 0, SIZE, SIZE);
  c.h.fillStyle = `rgb(${hVal},${hVal},${hVal})`;
  c.h.fillRect(0, 0, SIZE, SIZE);
  c.o.fillStyle = orm(rough, metal);
  c.o.fillRect(0, 0, SIZE, SIZE);
}

function drawBrick(c, rng, bw = 32, bh = 16) {
  const a = c.a, h = c.h;
  for (let row = 0; row * bh < SIZE; row++) {
    const y = row * bh;
    const offset = row % 2 ? bw / 2 : 0;
    for (let x = -bw; x < SIZE + bw; x += bw) {
      const bx = x + offset;
      const shade = rng();
      if (shade > 0.5) {
        a.fillStyle = `rgba(255,255,255,${0.02 + shade * 0.08})`;
      } else {
        a.fillStyle = `rgba(55,40,28,${0.03 + (1 - shade) * 0.10})`;
      }
      a.fillRect(bx + 1.5, y + 1.5, bw - 3, bh - 3);
      const hv = Math.round(150 + rng() * 70);
      h.fillStyle = `rgb(${hv},${hv},${hv})`;
      h.fillRect(bx + 1.5, y + 1.5, bw - 3, bh - 3);
    }
    a.fillStyle = 'rgba(52,46,40,0.5)';
    a.fillRect(0, y, SIZE, 2);
    h.fillStyle = 'rgb(78,78,78)';
    h.fillRect(0, y, SIZE, 2);
  }
  for (let row = 0; row * bh < SIZE; row++) {
    const y = row * bh;
    const offset = row % 2 ? bw / 2 : 0;
    for (let x = offset; x < SIZE + offset; x += bw) {
      a.fillStyle = 'rgba(52,46,40,0.45)';
      a.fillRect(x, y, 1.6, bh);
      h.fillStyle = 'rgb(84,84,84)';
      h.fillRect(x, y, 1.6, bh);
    }
  }
}

function drawTileGrid(c, rng, tile = 32, alpha = 0.32) {
  const a = c.a, h = c.h;
  for (let y = 0; y < SIZE; y += tile) {
    for (let x = 0; x < SIZE; x += tile) {
      const v = rng();
      a.fillStyle = v > 0.5
        ? `rgba(255,255,255,${0.02 + v * 0.06})`
        : `rgba(40,44,48,${0.02 + (1 - v) * 0.08})`;
      a.fillRect(x + 1, y + 1, tile - 2, tile - 2);
      const hv = Math.round(150 + rng() * 60);
      h.fillStyle = `rgb(${hv},${hv},${hv})`;
      h.fillRect(x + 1, y + 1, tile - 2, tile - 2);
    }
  }
  a.fillStyle = `rgba(60,62,60,${alpha})`;
  h.fillStyle = 'rgb(82,82,82)';
  for (let y = 0; y < SIZE; y += tile) {
    a.fillRect(0, y, SIZE, 2);
    h.fillRect(0, y, SIZE, 2);
  }
  for (let x = 0; x < SIZE; x += tile) {
    a.fillRect(x, 0, 2, SIZE);
    h.fillRect(x, 0, 2, SIZE);
  }
}

function drawStoneBlocks(c, rng, bw = 64, bh = 32) {
  const a = c.a, h = c.h;
  for (let row = 0; row * bh < SIZE; row++) {
    const y = row * bh;
    const offset = row % 2 ? bw / 2 : 0;
    for (let x = -bw; x < SIZE + bw; x += bw) {
      const shade = rng();
      a.fillStyle = shade > 0.5
        ? `rgba(255,255,255,${0.02 + shade * 0.07})`
        : `rgba(60,55,48,${0.03 + (1 - shade) * 0.09})`;
      a.fillRect(x + offset + 2, y + 2, bw - 4, bh - 4);
      const hv = Math.round(140 + rng() * 65);
      h.fillStyle = `rgb(${hv},${hv},${hv})`;
      h.fillRect(x + offset + 2, y + 2, bw - 4, bh - 4);
    }
    a.fillStyle = 'rgba(88,82,72,0.4)';
    a.fillRect(0, y, SIZE, 2);
    h.fillStyle = 'rgb(72,72,72)';
    h.fillRect(0, y, SIZE, 2);
  }
  for (let row = 0; row * bh < SIZE; row++) {
    const y = row * bh;
    const offset = row % 2 ? bw / 2 : 0;
    for (let x = offset; x < SIZE + offset; x += bw) {
      a.fillStyle = 'rgba(88,82,72,0.35)';
      a.fillRect(x, y, 2, bh);
      h.fillStyle = 'rgb(80,80,80)';
      h.fillRect(x, y, 2, bh);
    }
  }
}

function drawConcretePanel(c, rng, grid = 128, joints = true) {
  const a = c.a, h = c.h;
  for (let i = 0; i < 26; i++) {
    const x = rng() * SIZE, y = rng() * SIZE, r = 12 + rng() * 38;
    a.fillStyle = rng() > 0.5 ? 'rgba(255,252,245,0.08)' : 'rgba(80,74,66,0.06)';
    a.beginPath(); a.arc(x, y, r, 0, Math.PI * 2); a.fill();
  }
  if (joints) {
    a.strokeStyle = 'rgba(92,86,76,0.32)';
    a.lineWidth = 2;
    h.strokeStyle = 'rgb(95,95,95)';
    h.lineWidth = 2;
    for (let v = 0; v < SIZE; v += grid) {
      a.beginPath(); a.moveTo(0, v); a.lineTo(SIZE, v); a.stroke();
      a.beginPath(); a.moveTo(v, 0); a.lineTo(v, SIZE); a.stroke();
      h.beginPath(); h.moveTo(0, v); h.lineTo(SIZE, v); h.stroke();
      h.beginPath(); h.moveTo(v, 0); h.lineTo(v, SIZE); h.stroke();
    }
  }
}

function drawCorrugated(c, rng) {
  const a = c.a, h = c.h;
  for (let x = 0; x < SIZE; x += 16) {
    a.fillStyle = 'rgba(255,255,255,0.14)';
    a.fillRect(x, 0, 6, SIZE);
    a.fillStyle = 'rgba(30,36,40,0.18)';
    a.fillRect(x + 10, 0, 5, SIZE);
    h.fillStyle = 'rgb(226,226,226)';
    h.fillRect(x, 0, 6, SIZE);
    h.fillStyle = 'rgb(134,134,134)';
    h.fillRect(x + 10, 0, 5, SIZE);
  }
  // Weathering streaks
  for (let i = 0; i < 16; i++) {
    a.fillStyle = `rgba(70,64,56,${0.04 + rng() * 0.05})`;
    a.fillRect(rng() * SIZE, 0, 3 + rng() * 5, SIZE);
  }
}

function drawGrime(c, rng) {
  const a = c.a;
  for (let i = 0; i < 10; i++) {
    const x = rng() * SIZE;
    const w = 4 + rng() * 10;
    const y = 90 + rng() * 110;
    const g = a.createLinearGradient(0, y, 0, SIZE);
    g.addColorStop(0, 'rgba(54,48,40,0)');
    g.addColorStop(0.3, `rgba(54,48,40,${0.035 + rng() * 0.05})`);
    g.addColorStop(1, 'rgba(40,36,30,0.02)');
    a.fillStyle = g;
    a.fillRect(x, y, w, SIZE - y);
  }
}

function drawWindow(c, x, y, w, hgt, opts = {}) {
  const { a, h, o } = c;
  const fw = opts.frameW ?? 6;
  const frame = opts.frame ?? '#4a4138';
  const frameHi = opts.frameHi ?? '#8d8475';
  const mullionsX = opts.mullionsX ?? 1;
  const mullionsY = opts.mullionsY ?? 0;
  const glass = opts.glass ?? ['#9cb7cf', '#587792', '#31485c'];

  // Outer frame
  a.fillStyle = frame;
  a.fillRect(x - fw, y - fw, w + 2 * fw, hgt + 2 * fw);
  a.fillStyle = frameHi;
  a.fillRect(x - fw, y - fw, w + 2 * fw, 2);
  a.fillRect(x - fw, y - fw, 2, hgt + 2 * fw);

  // Glass gradient
  const g = a.createLinearGradient(0, y, 0, y + hgt);
  g.addColorStop(0, glass[0]);
  g.addColorStop(0.45, glass[1]);
  g.addColorStop(1, glass[2]);
  a.fillStyle = g;
  a.fillRect(x, y, w, hgt);

  // Interior hints / reflections
  a.save();
  a.beginPath();
  a.rect(x, y, w, hgt);
  a.clip();
  a.globalAlpha = 0.16;
  a.fillStyle = '#eaf4ff';
  const sx = x + w * (0.12 + (opts.streak ?? 0.18) * w);
  a.beginPath();
  a.moveTo(sx, y);
  a.lineTo(sx + w * 0.22, y);
  a.lineTo(sx - w * 0.14, y + hgt);
  a.lineTo(sx - w * 0.36, y + hgt);
  a.closePath();
  a.fill();
  a.globalAlpha = 0.12;
  a.fillStyle = '#0b1723';
  a.fillRect(x, y + hgt * 0.7, w, hgt * 0.3);
  if (opts.warm) {
    const wg = a.createLinearGradient(0, y, 0, y + hgt);
    wg.addColorStop(0, 'rgba(247,214,154,0.72)');
    wg.addColorStop(0.5, 'rgba(208,142,74,0.5)');
    wg.addColorStop(1, 'rgba(92,58,34,0.5)');
    a.fillStyle = wg;
    a.fillRect(x, y, w, hgt);
    a.globalAlpha = 0.35;
    a.fillStyle = '#3a2a1c';
    for (let sy = y + hgt * 0.4; sy < y + hgt; sy += 26) {
      a.fillRect(x + 4, sy, w - 8, 3);
    }
  }
  a.restore();

  // ORM layering matches albedo order: frame -> glass -> blinds -> curtains ->
  // mullions, so blinds/curtains are never overwritten by the glass ORM and the
  // full frame ring gets explicit metal/roughness on all four sides.
  o.fillStyle = orm(0.46, 0.38);
  o.fillRect(x - fw, y - fw, w + 2 * fw, hgt + 2 * fw);
  o.fillStyle = orm(0.08, 0.65);
  o.fillRect(x, y, w, hgt);

  // Blinds
  if (opts.blinds) {
    const bh = hgt * (0.26 + (opts.blindDepth ?? 0.2) * 0.25);
    a.fillStyle = opts.blindColor || 'rgba(226,224,216,0.8)';
    a.fillRect(x, y, w, bh);
    for (let yy = y + 4; yy < y + bh; yy += 7) {
      a.fillStyle = 'rgba(74,80,86,0.32)';
      a.fillRect(x, yy, w, 1.6);
    }
    o.fillStyle = orm(0.55, 0.1);
    o.fillRect(x, y, w, bh);
  }

  // Curtains
  if (opts.curtain) {
    a.fillStyle = opts.curtain;
    const cw = w * 0.23;
    a.fillRect(x, y, cw, hgt);
    a.fillRect(x + w - cw, y, cw, hgt);
    a.fillStyle = 'rgba(60,48,36,0.18)';
    for (let k = 1; k < 4; k++) {
      a.fillRect(x + (cw * k) / 4, y, 2, hgt);
      a.fillRect(x + w - cw + (cw * k) / 4, y, 2, hgt);
    }
    o.fillStyle = orm(0.85, 0);
    o.fillRect(x, y, cw, hgt);
    o.fillRect(x + w - cw, y, cw, hgt);
  }

  // Mullions
  a.fillStyle = frame;
  for (let i = 1; i <= mullionsX; i++) {
    const mx = x + (w * i) / (mullionsX + 1);
    a.fillRect(mx - fw / 2, y, fw - 1, hgt);
  }
  for (let j = 1; j <= mullionsY; j++) {
    const my = y + (hgt * j) / (mullionsY + 1);
    a.fillRect(x, my - fw / 2, w, fw - 1);
  }
  o.fillStyle = orm(0.46, 0.38);
  for (let i = 1; i <= mullionsX; i++) {
    const mx = x + (w * i) / (mullionsX + 1);
    o.fillRect(mx - fw / 2, y, fw - 1, hgt);
  }
  for (let j = 1; j <= mullionsY; j++) {
    const my = y + (hgt * j) / (mullionsY + 1);
    o.fillRect(x, my - fw / 2, w, fw - 1);
  }

  // Height
  h.fillStyle = 'rgb(54,54,54)';
  h.fillRect(x, y, w, hgt);
  h.fillStyle = 'rgb(208,208,208)';
  h.fillRect(x - fw, y - fw, w + 2 * fw, 4);
  h.fillRect(x - fw, y - fw, 4, hgt + 2 * fw);
  h.fillRect(x + w + fw - 4, y - fw, 4, hgt + 2 * fw);
  h.fillRect(x - fw, y + hgt + fw - 4, w + 2 * fw, 4);
  for (let i = 1; i <= mullionsX; i++) {
    const mx = x + (w * i) / (mullionsX + 1);
    h.fillStyle = 'rgb(196,196,196)';
    h.fillRect(mx - fw / 2, y, fw - 1, hgt);
  }
  for (let j = 1; j <= mullionsY; j++) {
    const my = y + (hgt * j) / (mullionsY + 1);
    h.fillStyle = 'rgb(196,196,196)';
    h.fillRect(x, my - fw / 2, w, fw - 1);
  }

  // Sill + shadow
  if (opts.sill !== false) {
    a.fillStyle = opts.sillColor || '#b8ae9e';
    a.fillRect(x - fw - 4, y + hgt + fw, w + 2 * fw + 8, 7);
    a.fillStyle = 'rgba(36,30,24,0.24)';
    a.fillRect(x - fw - 4, y + hgt + fw + 7, w + 2 * fw + 8, 5);
    h.fillStyle = 'rgb(224,224,224)';
    h.fillRect(x - fw - 4, y + hgt + fw, w + 2 * fw + 8, 7);
    o.fillStyle = orm(0.72, 0.05);
    o.fillRect(x - fw - 4, y + hgt + fw, w + 2 * fw + 8, 7);
  }

  // Wall AC outdoor unit
  if (opts.ac) {
    const aw = 44, ah = 32;
    let ax = x + w - aw + 4;
    let ay = y + hgt + fw + 16;
    if (ay + ah > SIZE - 8) {
      ay = Math.max(y + 6, y + hgt - ah - 8);
      ax = x > 62 ? x - fw - aw - 6 : x + w + fw + 4;
    }
    if (ax >= 4 && ax + aw <= SIZE - 4) {
      a.fillStyle = 'rgba(30,26,22,0.25)';
      a.fillRect(ax + 3, ay + 4, aw, ah);
      a.fillStyle = '#dddcd6';
      a.fillRect(ax, ay, aw, ah);
      a.fillStyle = '#b9b9b3';
      a.fillRect(ax + 2, ay + 2, aw - 4, 3);
      a.strokeStyle = 'rgba(70,74,78,0.6)';
      a.lineWidth = 1.6;
      for (let ly = ay + 9; ly < ay + ah - 4; ly += 5) {
        a.beginPath(); a.moveTo(ax + 6, ly); a.lineTo(ax + aw - 6, ly); a.stroke();
      }
      a.beginPath();
      a.arc(ax + aw - 12, ay + ah / 2 + 1, 7, 0, Math.PI * 2);
      a.stroke();
      h.fillStyle = 'rgb(225,225,225)';
      h.fillRect(ax, ay, aw, ah);
      o.fillStyle = orm(0.42, 0.35);
      o.fillRect(ax, ay, aw, ah);
    }
  }
}

// Facade palette is intentionally light/neutral; vertex colors tint it per building.
const WALL_CONCRETE = '#e1ddd5';
const WALL_BRICK = '#eae4dd';
const WALL_TILE = '#e7e4dd';
const WALL_STUCCO = '#e7e1d6';
const WALL_STONE = '#e4dfd5';
const WALL_METAL = '#d6dade';

function drawFacadeCell(style, variant, rng) {
  const c = newCell();
  const { a, h, o } = c;

  if (style === 'office') {
    if (variant === 0) {
      // Glass curtain wall: two panes, spandrel band, sky reflections.
      initWall(c, '#4f585f', 175, 0.46, 0.38);
      drawWindow(c, 12, 14, 110, 200, {
        frame: '#3c444b', frameHi: '#7f8991', frameW: 5, mullionsX: 0, mullionsY: 1,
        blinds: rng() > 0.45, blindDepth: 0.2, warm: rng() > 0.78, sill: false, streak: rng(),
      });
      drawWindow(c, 134, 14, 110, 200, {
        frame: '#3c444b', frameHi: '#7f8991', frameW: 5, mullionsX: 0, mullionsY: 1,
        blinds: rng() > 0.55, blindDepth: 0.3, warm: rng() > 0.74, sill: false, streak: rng(),
      });
      a.fillStyle = 'rgba(38,45,52,0.42)';
      a.fillRect(0, 222, SIZE, 34);
      h.fillStyle = 'rgb(150,150,150)';
      h.fillRect(0, 222, SIZE, 34);
      o.fillStyle = orm(0.32, 0.55);
      o.fillRect(0, 222, SIZE, 34);
      a.fillStyle = 'rgba(255,255,255,0.08)';
      a.fillRect(126, 0, 4, 222);
    } else if (variant === 1) {
      // Concrete panel with ribbon windows and blinds.
      initWall(c, WALL_CONCRETE, 182, 0.84, 0);
      drawConcretePanel(c, rng, 128, true);
      a.fillStyle = 'rgba(255,255,255,0.12)';
      a.fillRect(0, 24, SIZE, 4);
      drawWindow(c, 22, 70, 212, 112, {
        frame: '#454d54', frameHi: '#9aa3a8', frameW: 6, mullionsX: 2, mullionsY: 0,
        blinds: rng() > 0.35, blindDepth: 0.35, curtain: rng() > 0.7 ? 'rgba(236,228,208,0.5)' : null,
        sillColor: '#a9a69e', ac: rng() > 0.45, warm: rng() > 0.86,
      });
      a.fillStyle = 'rgba(78,82,84,0.25)';
      a.fillRect(0, 224, SIZE, 32);
      h.fillStyle = 'rgb(110,110,110)';
      h.fillRect(0, 224, SIZE, 4);
      drawGrime(c, rng);
    } else if (variant === 2) {
      // Dark metal curtain wall with tall panes.
      initWall(c, WALL_METAL, 178, 0.5, 0.36);
      for (let x = 0; x < SIZE; x += 64) {
        a.fillStyle = 'rgba(40,46,52,0.1)';
        a.fillRect(x, 0, 3, SIZE);
        h.fillStyle = 'rgb(150,150,150)';
        h.fillRect(x, 0, 3, SIZE);
      }
      drawWindow(c, 26, 22, 92, 210, {
        frame: '#363d43', frameHi: '#7d8a94', frameW: 6, mullionsX: 0, mullionsY: 2,
        blinds: rng() > 0.5, blindDepth: 0.22, warm: rng() > 0.8, sill: false,
      });
      drawWindow(c, 138, 22, 92, 210, {
        frame: '#363d43', frameHi: '#7d8a94', frameW: 6, mullionsX: 0, mullionsY: 2,
        blinds: rng() > 0.6, blindDepth: 0.15, warm: rng() > 0.72, sill: false,
      });
      a.fillStyle = 'rgba(30,34,38,0.3)';
      a.fillRect(0, 0, SIZE, 8);
      a.fillRect(0, SIZE - 8, SIZE, 8);
    } else {
      // Stone / GRC punched windows with bronze frames.
      initWall(c, WALL_STONE, 188, 0.82, 0);
      drawStoneBlocks(c, rng, 64, 32);
      drawWindow(c, 40, 44, 68, 142, {
        frame: '#4c4136', frameHi: '#93826d', frameW: 6, mullionsX: 1, mullionsY: 1,
        blinds: rng() > 0.5, curtain: rng() > 0.55 ? 'rgba(232,222,202,0.48)' : null,
        sillColor: '#c0b6a4', ac: false, warm: rng() > 0.88,
      });
      drawWindow(c, 150, 44, 68, 142, {
        frame: '#4c4136', frameHi: '#93826d', frameW: 6, mullionsX: 1, mullionsY: 1,
        blinds: rng() > 0.35, curtain: rng() > 0.6 ? 'rgba(226,218,202,0.42)' : null,
        sillColor: '#c0b6a4', ac: false, warm: rng() > 0.85,
      });
      drawGrime(c, rng);
    }
  } else if (style === 'commercial') {
    if (variant === 0) {
      // Red-brick commercial facade with two windows, sill and AC unit.
      initWall(c, WALL_BRICK, 180, 0.9, 0);
      drawBrick(c, rng, 32, 16);
      drawWindow(c, 30, 40, 78, 142, {
        frame: '#463b32', frameHi: '#8f8071', frameW: 6, mullionsX: 1, mullionsY: 1,
        blinds: rng() > 0.4, blindDepth: 0.3, curtain: rng() > 0.6 ? 'rgba(238,230,214,0.5)' : null,
        sillColor: '#c5b8a2', ac: rng() > 0.35, warm: rng() > 0.86,
      });
      drawWindow(c, 138, 40, 78, 142, {
        frame: '#463b32', frameHi: '#8f8071', frameW: 6, mullionsX: 1, mullionsY: 1,
        blinds: rng() > 0.55, blindDepth: 0.2, curtain: rng() > 0.5 ? 'rgba(236,226,208,0.45)' : null,
        sillColor: '#c5b8a2', ac: false, warm: rng() > 0.8,
      });
      a.fillStyle = 'rgba(92,84,72,0.25)';
      a.fillRect(0, 224, SIZE, 6);
      drawGrime(c, rng);
    } else if (variant === 1) {
      // Korean small-tile commercial facade + aluminum windows + drain pipe.
      initWall(c, WALL_TILE, 184, 0.78, 0);
      drawTileGrid(c, rng, 32, 0.32);
      drawWindow(c, 28, 46, 196, 126, {
        frame: '#636b70', frameHi: '#b9c0c4', frameW: 6, mullionsX: 2, mullionsY: 0,
        blinds: rng() > 0.5, blindDepth: 0.22, curtain: rng() > 0.5 ? 'rgba(240,232,214,0.45)' : null,
        sillColor: '#b9b6ae', ac: rng() > 0.3, warm: rng() > 0.84,
      });
      a.fillStyle = '#7c8287';
      a.fillRect(244, 0, 6, SIZE);
      h.fillStyle = 'rgb(215,215,215)';
      h.fillRect(244, 0, 6, SIZE);
      drawGrime(c, rng);
    } else if (variant === 2) {
      // Stucco / concrete commercial with cream frames and curtains.
      initWall(c, WALL_STUCCO, 182, 0.88, 0);
      drawConcretePanel(c, rng, 128, false);
      drawWindow(c, 30, 44, 96, 144, {
        frame: '#d8d0bf', frameHi: '#f6f2e8', frameW: 7, mullionsX: 1, mullionsY: 1,
        blinds: rng() > 0.6, curtain: 'rgba(244,236,216,0.5)', sillColor: '#cfc5b1', ac: rng() > 0.4,
        warm: rng() > 0.86,
      });
      drawWindow(c, 152, 44, 72, 144, {
        frame: '#d8d0bf', frameHi: '#f6f2e8', frameW: 7, mullionsX: 1, mullionsY: 1,
        blinds: rng() > 0.5, curtain: rng() > 0.4 ? 'rgba(238,226,200,0.48)' : null, sillColor: '#cfc5b1',
        warm: rng() > 0.84,
      });
      a.fillStyle = 'rgba(110,100,84,0.16)';
      a.fillRect(0, 11, SIZE, 5);
      drawGrime(c, rng);
    } else {
      // Glass band commercial with spandrel panels.
      initWall(c, '#dfddd7', 182, 0.82, 0);
      a.fillStyle = 'rgba(70,78,86,0.4)';
      a.fillRect(16, 20, 224, 34);
      h.fillStyle = 'rgb(190,190,190)';
      h.fillRect(16, 20, 224, 34);
      drawWindow(c, 16, 54, 224, 140, {
        frame: '#4e555b', frameHi: '#9a9fa4', frameW: 6, mullionsX: 3, mullionsY: 0,
        blinds: rng() > 0.4, blindDepth: 0.34, warm: rng() > 0.8, curtain: rng() > 0.65 ? 'rgba(240,231,212,0.4)' : null,
      });
      a.fillStyle = 'rgba(96,92,84,0.28)';
      a.fillRect(0, 206, SIZE, 16);
      drawGrime(c, rng);
    }
  } else if (style === 'apartment') {
    if (variant === 0) {
      initWall(c, WALL_STUCCO, 184, 0.86, 0);
      a.fillStyle = 'rgba(255,255,255,0.16)';
      a.fillRect(0, 0, SIZE, 18);
      a.fillStyle = 'rgba(92,82,68,0.22)';
      a.fillRect(0, SIZE - 42, SIZE, 16);
      h.fillStyle = 'rgb(220,220,220)';
      h.fillRect(0, 0, SIZE, 14);
      h.fillRect(0, SIZE - 42, SIZE, 12);
      drawWindow(c, 50, 40, 156, 128, {
        frame: '#e4dccb', frameHi: '#faf7ee', frameW: 7, mullionsX: 1, mullionsY: 1,
        curtain: rng() > 0.35 ? 'rgba(244,236,218,0.52)' : null, blinds: false, sillColor: '#c8bca7',
        ac: rng() > 0.42, warm: rng() > 0.87,
      });
      // Balcony railing
      a.fillStyle = '#7d766a';
      a.fillRect(8, 176, SIZE - 16, 4);
      for (let x = 14; x < SIZE - 10; x += 17) a.fillRect(x, 176, 2.4, 46);
      h.fillStyle = 'rgb(212,212,212)';
      h.fillRect(8, 176, SIZE - 16, 4);
    } else if (variant === 1) {
      initWall(c, WALL_CONCRETE, 182, 0.85, 0);
      drawConcretePanel(c, rng, 128, true);
      drawWindow(c, 18, 66, 220, 106, {
        frame: '#d9d2c3', frameHi: '#f5f1e6', frameW: 7, mullionsX: 2, mullionsY: 0,
        curtain: rng() > 0.3 ? 'rgba(240,232,212,0.48)' : null, blinds: rng() > 0.6,
        sillColor: '#bfb6a4', ac: rng() > 0.4, warm: rng() > 0.9,
      });
      a.fillStyle = 'rgba(86,78,66,0.2)';
      a.fillRect(0, 0, SIZE, 14);
      h.fillStyle = 'rgb(210,210,210)';
      h.fillRect(0, 0, SIZE, 12);
    } else if (variant === 2) {
      initWall(c, WALL_TILE, 182, 0.8, 0);
      drawTileGrid(c, rng, 32, 0.22);
      drawWindow(c, 34, 40, 108, 132, {
        frame: '#e2dbce', frameHi: '#f8f5ec', frameW: 6, mullionsX: 1, mullionsY: 1,
        curtain: 'rgba(242,234,214,0.5)', sillColor: '#c4bba8', warm: rng() > 0.86,
      });
      drawWindow(c, 164, 40, 58, 184, {
        frame: '#5c6470', frameHi: '#a8b0b8', frameW: 5, mullionsX: 0, mullionsY: 1,
        glass: ['#a9c1d4', '#65849c', '#3c5568'], sill: false, blinds: false,
      });
      a.fillStyle = '#8a8377';
      a.fillRect(12, 232, SIZE - 24, 4);
      for (let x = 18; x < SIZE - 12; x += 16) a.fillRect(x, 196, 2.4, 36);
      a.fillRect(12, 194, SIZE - 24, 4);
    } else {
      initWall(c, WALL_STUCCO, 184, 0.88, 0);
      drawWindow(c, 28, 48, 84, 130, {
        frame: '#dcd5c6', frameHi: '#f7f4eb', frameW: 6, mullionsX: 1, mullionsY: 1,
        curtain: 'rgba(240,230,208,0.48)', sillColor: '#c7bba5', ac: rng() > 0.3, warm: rng() > 0.87,
      });
      drawWindow(c, 144, 48, 84, 130, {
        frame: '#dcd5c6', frameHi: '#f7f4eb', frameW: 6, mullionsX: 1, mullionsY: 1,
        blinds: rng() > 0.5, curtain: rng() > 0.4 ? 'rgba(236,228,212,0.42)' : null, sillColor: '#c7bba5',
        warm: rng() > 0.85,
      });
      drawGrime(c, rng);
    }
  } else if (style === 'house') {
    if (variant === 0) {
      initWall(c, WALL_BRICK, 180, 0.9, 0);
      drawBrick(c, rng, 24, 12);
      drawWindow(c, 74, 54, 108, 122, {
        frame: '#e9e4d8', frameHi: '#fbf9f2', frameW: 7, mullionsX: 1, mullionsY: 1,
        curtain: rng() > 0.4 ? 'rgba(244,234,214,0.5)' : null, sillColor: '#cfc6b5',
        ac: rng() > 0.4, warm: rng() > 0.85,
      });
      a.fillStyle = '#8a7b68';
      a.fillRect(58, 188, 140, 7);
      h.fillStyle = 'rgb(220,220,220)';
      h.fillRect(58, 188, 140, 7);
      drawGrime(c, rng);
    } else if (variant === 1) {
      initWall(c, WALL_STUCCO, 184, 0.9, 0);
      drawConcretePanel(c, rng, 128, false);
      drawWindow(c, 48, 50, 160, 120, {
        frame: '#777c7f', frameHi: '#b9bfc2', frameW: 6, mullionsX: 1, mullionsY: 0,
        blinds: rng() > 0.5, blindDepth: 0.32, curtain: rng() > 0.5 ? 'rgba(242,232,210,0.45)' : null,
        sillColor: '#bdb5a6', ac: rng() > 0.35, warm: rng() > 0.84,
      });
      a.fillStyle = 'rgba(84,78,68,0.2)';
      a.fillRect(0, SIZE - 14, SIZE, 14);
      drawGrime(c, rng);
    } else if (variant === 2) {
      initWall(c, WALL_CONCRETE, 183, 0.88, 0);
      drawStoneBlocks(c, rng, 64, 32);
      drawWindow(c, 28, 54, 76, 112, {
        frame: '#4b4640', frameHi: '#8d867d', frameW: 5, mullionsX: 1, mullionsY: 1,
        blinds: rng() > 0.5, curtain: rng() > 0.4 ? 'rgba(238,230,212,0.45)' : null,
        sillColor: '#b9b2a4', ac: rng() > 0.45, warm: rng() > 0.84,
      });
      drawWindow(c, 148, 54, 76, 112, {
        frame: '#4b4640', frameHi: '#8d867d', frameW: 5, mullionsX: 1, mullionsY: 1,
        blinds: rng() > 0.35, sillColor: '#b9b2a4', warm: rng() > 0.88,
      });
      a.fillStyle = 'rgba(120,132,140,0.28)';
      a.fillRect(0, 196, SIZE, 8);
      drawGrime(c, rng);
    } else {
      initWall(c, WALL_BRICK, 180, 0.9, 0);
      drawBrick(c, rng, 32, 16);
      a.fillStyle = 'rgba(105,96,84,0.28)';
      a.fillRect(0, 184, SIZE, 22);
      h.fillStyle = 'rgb(150,150,150)';
      h.fillRect(0, 184, SIZE, 22);
      drawWindow(c, 72, 48, 112, 108, {
        frame: '#e4dfd3', frameHi: '#f9f6ee', frameW: 6, mullionsX: 1, mullionsY: 1,
        curtain: rng() > 0.4 ? 'rgba(244,234,214,0.55)' : null, sillColor: '#c6bca9', warm: rng() > 0.86,
      });
      a.fillStyle = '#8e8371';
      a.fillRect(58, 170, 142, 6);
      // Small metal gate
      a.fillStyle = '#5a6166';
      a.fillRect(198, 196, 38, 56);
      drawGrime(c, rng);
    }
  } else if (style === 'hanok') {
    initWall(c, '#e8e1d3', 184, 0.9, 0);
    const timber = variant === 3 ? '#4f3424' : '#5b3c2a';
    if (variant === 0 || variant === 3) {
      a.fillStyle = timber;
      a.fillRect(0, 0, 20, SIZE);
      a.fillRect(SIZE - 20, 0, 20, SIZE);
      a.fillStyle = '#6b4630';
      a.fillRect(0, 0, SIZE, 18);
      a.fillRect(0, SIZE - 22, SIZE, 22);
      h.fillStyle = 'rgb(210,210,210)';
      h.fillRect(0, 0, 20, SIZE);
      h.fillRect(SIZE - 20, 0, 20, SIZE);
      o.fillStyle = orm(0.62, 0.02);
      o.fillRect(0, 0, 20, SIZE);
      o.fillRect(SIZE - 20, 0, 20, SIZE);
      const dx = 28, dy = 28, dw = 200, dh = 196;
      a.fillStyle = timber;
      a.fillRect(dx, dy, dw, dh);
      a.fillStyle = '#f1e9d9';
      a.fillRect(dx + 7, dy + 7, dw - 14, dh - 14);
      a.strokeStyle = variant === 3 ? '#4a3022' : '#60412c';
      a.lineWidth = 5;
      for (let x = dx + 7; x <= dx + dw - 7; x += 25) {
        a.beginPath(); a.moveTo(x, dy + 7); a.lineTo(x, dy + dh - 7); a.stroke();
      }
      for (let y = dy + 7; y <= dy + dh - 7; y += 24) {
        a.beginPath(); a.moveTo(dx + 7, y); a.lineTo(dx + dw - 7, y); a.stroke();
      }
      a.fillStyle = timber;
      a.fillRect(dx + dw / 2 - 5, dy, 10, dh);
      h.fillStyle = 'rgb(64,64,64)';
      h.fillRect(dx + 7, dy + 7, dw - 14, dh - 14);
      h.fillStyle = 'rgb(206,206,206)';
      for (let x = dx + 7; x <= dx + dw - 7; x += 25) h.fillRect(x - 3, dy + 7, 6, dh - 14);
      for (let y = dy + 7; y <= dy + dh - 7; y += 24) h.fillRect(dx + 7, y - 3, dw - 14, 6);
      o.fillStyle = orm(0.9, 0);
      o.fillRect(dx + 9, dy + 9, dw - 18, dh - 18);
    } else {
      // Plaster wall with timber framing and smaller lattice window.
      a.fillStyle = timber;
      a.fillRect(0, 0, SIZE, 22);
      a.fillRect(0, SIZE - 24, SIZE, 16);
      a.fillRect(0, 102, SIZE, 12);
      a.fillRect(0, 0, 16, SIZE);
      a.fillRect(SIZE - 16, 0, 16, SIZE);
      if (variant === 2) {
        a.fillStyle = 'rgba(120,112,100,0.24)';
        a.fillRect(0, SIZE - 70, SIZE, 46);
        drawStoneBlocks(c, rng, 64, 32);
        a.fillStyle = 'rgba(232,225,211,0.72)';
        a.fillRect(16, 22, SIZE - 32, 106);
      }
      h.fillStyle = 'rgb(205,205,205)';
      h.fillRect(0, 0, SIZE, 22);
      h.fillRect(0, 0, 16, SIZE);
      h.fillRect(SIZE - 16, 0, 16, SIZE);
      drawWindow(c, 64, 132, 128, 84, {
        frame: timber, frameHi: '#8a6a4e', frameW: 5, mullionsX: 3, mullionsY: 2,
        glass: ['#e8dfcd', '#cdbfa5', '#9d8c72'], sill: false, warm: false,
      });
    }
  } else if (style === 'church') {
    if (variant === 0) {
      initWall(c, WALL_STONE, 188, 0.88, 0);
      drawStoneBlocks(c, rng, 64, 32);
      const wx = 90, ww = 76, wy = 36, wh = 196;
      const drawArch = (ctx, inset = 0) => {
        ctx.beginPath();
        ctx.moveTo(wx - inset, wy + wh);
        ctx.lineTo(wx - inset, wy + ww / 2);
        ctx.arc(wx + ww / 2, wy + ww / 2, ww / 2 + inset, Math.PI, 0);
        ctx.lineTo(wx + ww + inset, wy + wh);
        ctx.closePath();
      };
      a.fillStyle = '#6f675b'; drawArch(a, 9); a.fill();
      h.fillStyle = 'rgb(214,214,214)'; drawArch(h, 9); h.fill();
      const grad = a.createLinearGradient(wx, wy, wx, wy + wh);
      grad.addColorStop(0, '#6d8fb0');
      grad.addColorStop(0.5, '#4a6582');
      grad.addColorStop(1, '#8a5560');
      a.fillStyle = grad; drawArch(a, 0); a.fill();
      a.strokeStyle = '#5f574b'; a.lineWidth = 4;
      a.beginPath();
      a.moveTo(wx + ww / 2, wy + 2); a.lineTo(wx + ww / 2, wy + wh);
      a.moveTo(wx, wy + 106); a.lineTo(wx + ww, wy + 106);
      a.stroke();
      h.fillStyle = 'rgb(60,60,60)'; drawArch(h, 0); h.fill();
      o.fillStyle = orm(0.14, 0.45); drawArch(o, 0); o.fill();
    } else if (variant === 1) {
      initWall(c, '#e9e5dc', 186, 0.9, 0);
      a.fillStyle = 'rgba(92,88,78,0.35)';
      a.fillRect(0, 0, SIZE, 12);
      a.fillRect(0, SIZE - 16, SIZE, 16);
      drawWindow(c, 82, 32, 92, 180, {
        frame: '#6f6a61', frameHi: '#a9a49a', frameW: 6, mullionsX: 1, mullionsY: 2,
        glass: ['#7d9db9', '#4f6d8b', '#6a5260'], sill: false, warm: rng() > 0.7,
      });
      a.fillStyle = 'rgba(120,110,96,0.15)';
      a.fillRect(0, 224, SIZE, 32);
    } else if (variant === 2) {
      initWall(c, WALL_BRICK, 181, 0.9, 0);
      drawBrick(c, rng, 32, 16);
      drawWindow(c, 80, 30, 96, 188, {
        frame: '#40362f', frameHi: '#82766b', frameW: 6, mullionsX: 1, mullionsY: 3,
        glass: ['#85a6bf', '#56728b', '#3d4e5e'], sill: false, warm: rng() > 0.75,
      });
    } else {
      initWall(c, WALL_STONE, 188, 0.86, 0);
      drawStoneBlocks(c, rng, 64, 32);
      a.fillStyle = '#6e675c';
      a.beginPath(); a.arc(128, 128, 74, 0, Math.PI * 2); a.fill();
      h.fillStyle = 'rgb(208,208,208)';
      h.beginPath(); h.arc(128, 128, 74, 0, Math.PI * 2); h.fill();
      const grad = a.createRadialGradient(128, 128, 8, 128, 128, 62);
      grad.addColorStop(0, '#8faac0');
      grad.addColorStop(1, '#46607a');
      a.fillStyle = grad;
      a.beginPath(); a.arc(128, 128, 62, 0, Math.PI * 2); a.fill();
      a.strokeStyle = '#5d574e'; a.lineWidth = 4;
      a.beginPath();
      a.moveTo(128, 66); a.lineTo(128, 190);
      a.moveTo(66, 128); a.lineTo(190, 128);
      a.stroke();
      h.fillStyle = 'rgb(58,58,58)';
      h.beginPath(); h.arc(128, 128, 62, 0, Math.PI * 2); h.fill();
      o.fillStyle = orm(0.14, 0.45);
      o.beginPath(); o.arc(128, 128, 62, 0, Math.PI * 2); o.fill();
    }
  } else if (style === 'school') {
    if (variant === 0) {
      initWall(c, WALL_CONCRETE, 184, 0.86, 0);
      drawConcretePanel(c, rng, 128, true);
      drawWindow(c, 20, 70, 216, 110, {
        frame: '#505b62', frameHi: '#a3adb3', frameW: 6, mullionsX: 2, mullionsY: 1,
        blinds: rng() > 0.4, warm: rng() > 0.85,
      });
      a.fillStyle = 'rgba(90,86,76,0.24)';
      a.fillRect(0, 218, SIZE, 38);
      h.fillStyle = 'rgb(112,112,112)';
      h.fillRect(0, 218, SIZE, 4);
    } else if (variant === 1) {
      initWall(c, WALL_BRICK, 180, 0.9, 0);
      drawBrick(c, rng, 32, 16);
      a.fillStyle = 'rgba(236,233,225,0.65)';
      a.fillRect(0, 0, SIZE, 22);
      a.fillRect(0, 206, SIZE, 18);
      h.fillStyle = 'rgb(196,196,196)';
      h.fillRect(0, 0, SIZE, 22);
      drawWindow(c, 30, 56, 92, 116, {
        frame: '#ece7dc', frameHi: '#fbf9f3', frameW: 6, mullionsX: 1, mullionsY: 1,
        blinds: rng() > 0.45, warm: rng() > 0.88,
      });
      drawWindow(c, 136, 56, 92, 116, {
        frame: '#ece7dc', frameHi: '#fbf9f3', frameW: 6, mullionsX: 1, mullionsY: 1,
        blinds: rng() > 0.5, curtain: rng() > 0.6 ? 'rgba(240,232,214,0.45)' : null,
      });
    } else if (variant === 2) {
      initWall(c, WALL_STUCCO, 184, 0.88, 0);
      a.fillStyle = 'rgba(250,248,240,0.3)';
      a.fillRect(0, 0, SIZE, 16);
      drawWindow(c, 26, 52, 204, 132, {
        frame: '#6d7478', frameHi: '#b4bbbf', frameW: 7, mullionsX: 2, mullionsY: 1,
        blinds: rng() > 0.5, curtain: rng() > 0.6 ? 'rgba(242,234,214,0.4)' : null,
      });
      a.fillStyle = 'rgba(104,98,86,0.22)';
      a.fillRect(0, 222, SIZE, 34);
    } else {
      initWall(c, WALL_METAL, 180, 0.58, 0.28);
      for (let x = 0; x < SIZE; x += 64) {
        a.fillStyle = 'rgba(50,56,62,0.12)';
        a.fillRect(x, 0, 2, SIZE);
      }
      drawWindow(c, 32, 32, 84, 188, {
        frame: '#454d53', frameHi: '#96a1a8', frameW: 6, mullionsX: 0, mullionsY: 2,
        blinds: rng() > 0.5, warm: rng() > 0.8, sill: false,
      });
      drawWindow(c, 140, 32, 84, 188, {
        frame: '#454d53', frameHi: '#96a1a8', frameW: 6, mullionsX: 0, mullionsY: 2,
        blinds: rng() > 0.45, warm: rng() > 0.82, sill: false,
      });
    }
  } else {
    // industrial
    if (variant === 0) {
      initWall(c, '#d2d7db', 182, 0.52, 0.28);
      drawCorrugated(c, rng);
      drawWindow(c, 24, 46, 208, 56, {
        frame: '#3f484e', frameHi: '#8b969d', frameW: 5, mullionsX: 3, mullionsY: 0,
        sillColor: '#9fa6ab', warm: rng() > 0.85,
      });
      a.fillStyle = 'rgba(70,78,84,0.3)';
      a.fillRect(0, SIZE - 22, SIZE, 22);
      h.fillStyle = 'rgb(180,180,180)';
      h.fillRect(0, SIZE - 22, SIZE, 22);
    } else if (variant === 1) {
      initWall(c, '#dad9d3', 184, 0.72, 0.12);
      drawConcretePanel(c, rng, 128, true);
      for (let i = 0; i < 3; i++) {
        drawWindow(c, 28 + i * 70, 66, 54, 42, {
          frame: '#515960', frameHi: '#a6afb4', frameW: 4, mullionsX: 1, mullionsY: 0,
          sillColor: '#a8a69d', warm: rng() > 0.88,
        });
      }
      a.fillStyle = 'rgba(84,86,82,0.2)';
      a.fillRect(0, 150, SIZE, 6);
    } else if (variant === 2) {
      initWall(c, WALL_BRICK, 180, 0.9, 0);
      drawBrick(c, rng, 32, 16);
      drawWindow(c, 26, 48, 200, 132, {
        frame: '#3f474c', frameHi: '#8b969c', frameW: 6, mullionsX: 4, mullionsY: 2,
        sillColor: '#b3a999', warm: rng() > 0.86,
      });
      drawGrime(c, rng);
    } else {
      initWall(c, '#d4d9dc', 182, 0.5, 0.3);
      drawCorrugated(c, rng);
      // Roller door
      a.fillStyle = '#7d858a';
      a.fillRect(60, 96, 136, 150);
      a.strokeStyle = 'rgba(46,52,56,0.4)';
      a.lineWidth = 2;
      for (let y = 104; y < 244; y += 10) {
        a.beginPath(); a.moveTo(62, y); a.lineTo(194, y); a.stroke();
      }
      h.fillStyle = 'rgb(198,198,198)';
      h.fillRect(60, 96, 136, 150);
      a.fillStyle = 'rgba(30,34,38,0.4)';
      a.fillRect(56, 90, 144, 7);
      drawWindow(c, 30, 32, 72, 42, {
        frame: '#4a5359', frameHi: '#98a3aa', frameW: 4, mullionsX: 1, mullionsY: 0, sill: false,
      });
      drawWindow(c, 154, 32, 72, 42, {
        frame: '#4a5359', frameHi: '#98a3aa', frameW: 4, mullionsX: 1, mullionsY: 0, sill: false,
      });
    }
  }

  // Subtle micro variation so large walls do not look flat.
  speckle(a, SIZE, SIZE, rng, 280, 0.045);
  return c;
}

const CELL_PAD = 6;

// Inset guard band: replicate the pixel row/column just inside the cell edge
// outward over the outer CELL_PAD pixels. Because the facade shader tiles each
// cell with fract(), bilinear filtering at a cell boundary otherwise samples
// the neighboring variant's texels; the replicated border keeps each cell's
// edge colors and lines self-contained (applied identically to albedo/height/ORM).
function padCellEdges(canvas, pad = CELL_PAD) {
  const ctx = canvas.getContext('2d');
  // Stretch the first inner row/column outward to fill the guard band. Sides
  // first, then top/bottom so the corners pick up the already-padded edge.
  ctx.drawImage(canvas, pad, 0, 1, SIZE, 0, 0, pad, SIZE);
  ctx.drawImage(canvas, SIZE - pad - 1, 0, 1, SIZE, SIZE - pad, 0, pad, SIZE);
  ctx.drawImage(canvas, 0, pad, SIZE, 1, 0, 0, SIZE, pad);
  ctx.drawImage(canvas, 0, SIZE - pad - 1, SIZE, 1, 0, SIZE - pad, SIZE, pad);
}

function createFacadeAtlas(style) {
  const W = SIZE * FACADE_COLS;
  const H = SIZE * FACADE_ROWS;
  const A = makeCanvas(W, H);
  const Hc = makeCanvas(W, H);
  const O = makeCanvas(W, H);
  const a = A.getContext('2d');
  const h = Hc.getContext('2d');
  const o = O.getContext('2d');
  for (let variant = 0; variant < FACADE_COLS * FACADE_ROWS; variant++) {
    const rng = makeRng(style.charCodeAt(0) * 733 + style.length * 59 + variant * 1013 + 7);
    const cell = drawFacadeCell(style, variant, rng);
    padCellEdges(cell.A);
    padCellEdges(cell.H);
    padCellEdges(cell.O);
    const col = variant % FACADE_COLS;
    const row = Math.floor(variant / FACADE_COLS);
    a.drawImage(cell.A, col * SIZE, row * SIZE);
    h.drawImage(cell.H, col * SIZE, row * SIZE);
    o.drawImage(cell.O, col * SIZE, row * SIZE);
  }
  const strength = style === 'commercial' || style === 'house' || style === 'office' ? 2.2 : 1.8;
  return {
    albedo: A,
    height: Hc,
    orm: O,
    normalCanvas: heightToNormalCanvas(Hc, strength, { cols: FACADE_COLS, rows: FACADE_ROWS }),
  };
}

// ---------------------------------------------------------------------------
// Storefronts: 4 variants of generic Korean shop fronts (glass, warm interior
// glow, doors, frames). Signboards are separate shared atlas quads in scene.js.
// ---------------------------------------------------------------------------

function drawShopGlass(a, h, o, e, x, y, w, hgt, rng, opts = {}) {
  const {
    warm = true,
    shelf = true,
    frame = '#2e3336',
    frameHi = '#5b6368',
    frameRough = 0.44,
    frameMetal = 0.4,
    glass = ['#7f9cb4', '#4d6a82', '#2c4052'],
    warmColors = ['rgba(246,214,154,0.78)', 'rgba(205,140,76,0.55)', 'rgba(78,50,30,0.62)'],
    emissiveWarm = ['rgba(255,222,164,0.92)', 'rgba(228,158,86,0.55)', 'rgba(120,74,38,0.2)'],
    shelfGap = 26,
    shelfPalette = ['rgba(232,196,142,0.75)', 'rgba(196,98,74,0.65)', 'rgba(238,232,218,0.65)', 'rgba(110,146,118,0.6)'],
    lamps = false,
    poster = true,
    transom = false,
  } = opts;

  // Frame (full ring) + glass
  a.fillStyle = frame;
  a.fillRect(x - 5, y - 5, w + 10, hgt + 10);
  a.fillStyle = frameHi;
  a.fillRect(x - 5, y - 5, w + 10, 2);
  a.fillRect(x - 5, y - 5, 2, hgt + 10);
  const g = a.createLinearGradient(0, y, 0, y + hgt);
  g.addColorStop(0, glass[0]);
  g.addColorStop(0.48, glass[1]);
  g.addColorStop(1, glass[2]);
  a.fillStyle = g;
  a.fillRect(x, y, w, hgt);
  if (warm) {
    const wg = a.createLinearGradient(0, y, 0, y + hgt);
    wg.addColorStop(0, warmColors[0]);
    wg.addColorStop(0.5, warmColors[1]);
    wg.addColorStop(1, warmColors[2]);
    a.fillStyle = wg;
    a.fillRect(x, y, w, hgt);
  }
  const bars = w > 140 ? [x + w / 3, x + (2 * w) / 3] : w > 58 ? [x + w / 2] : [];
  const transomY = transom ? y + hgt * 0.2 : null;
  a.save();
  a.beginPath();
  a.rect(x, y, w, hgt);
  a.clip();
  // Reflection streak
  a.globalAlpha = 0.18;
  a.fillStyle = '#eef7ff';
  const sx = x + w * (0.15 + rng() * 0.25);
  a.beginPath();
  a.moveTo(sx, y);
  a.lineTo(sx + w * 0.2, y);
  a.lineTo(sx - w * 0.12, y + hgt);
  a.lineTo(sx - w * 0.34, y + hgt);
  a.closePath();
  a.fill();
  a.globalAlpha = 1;
  // Warm ceiling light strips / hanging lamps
  if (warm) {
    a.fillStyle = 'rgba(255,246,220,0.42)';
    const strips = Math.max(1, Math.round(w / 80));
    for (let i = 0; i < strips; i++) {
      const lw = w / (strips * 2);
      a.fillRect(x + ((i + 0.5) * w) / strips - lw / 2, y + 5, lw, 4);
    }
  }
  if (lamps) {
    for (let lx = x + w * 0.28; lx < x + w - 12; lx += w * 0.44) {
      a.strokeStyle = 'rgba(30,26,22,0.55)';
      a.lineWidth = 1.4;
      a.beginPath(); a.moveTo(lx, y); a.lineTo(lx, y + 22); a.stroke();
      a.fillStyle = 'rgba(255,232,184,0.85)';
      a.beginPath(); a.arc(lx, y + 25, 5.5, 0, Math.PI * 2); a.fill();
      a.fillStyle = 'rgba(60,44,28,0.75)';
      a.fillRect(lx - 6, y + 18, 12, 3);
    }
  }
  // Interior shelves / posters / counter
  if (shelf) {
    const shelfBase = warm ? 'rgba(60,38,22,0.42)' : 'rgba(40,48,52,0.38)';
    a.fillStyle = shelfBase;
    for (let sy = y + hgt * 0.36; sy < y + hgt - 8; sy += shelfGap) {
      a.fillRect(x + 6, sy, w - 12, 3);
      for (let px = x + 10; px < x + w - 16; px += 14 + rng() * 10) {
        const ph = 8 + rng() * 12;
        a.fillStyle = shelfPalette[Math.floor(rng() * shelfPalette.length)];
        a.fillRect(px, sy - ph, 8 + rng() * 5, ph);
      }
      a.fillStyle = shelfBase;
    }
    a.fillStyle = 'rgba(40,28,20,0.34)';
    a.fillRect(x, y + hgt * 0.82, w, hgt * 0.18);
    // Counter / register silhouette
    a.fillStyle = 'rgba(32,24,18,0.4)';
    const cx = x + w * (0.55 + rng() * 0.2);
    a.fillRect(cx, y + hgt * 0.68, w * 0.18, hgt * 0.14);
    a.fillRect(cx + w * 0.04, y + hgt * 0.62, w * 0.09, hgt * 0.07);
  }
  // Poster / menu block
  if (poster && rng() > 0.15) {
    a.fillStyle = 'rgba(246,236,212,0.55)';
    a.fillRect(x + w * 0.1, y + hgt * 0.1, w * 0.2, hgt * 0.22);
    a.fillStyle = shelfPalette[0];
    a.fillRect(x + w * 0.12, y + hgt * 0.14, w * 0.16, hgt * 0.06);
  }
  a.restore();
  // Frame bars over glass (all sides + mullions + optional transom)
  a.strokeStyle = frame;
  a.lineWidth = 6;
  a.strokeRect(x - 2, y - 2, w + 4, hgt + 4);
  a.fillStyle = frame;
  for (const bx of bars) a.fillRect(bx - 3, y, 6, hgt);
  if (transomY !== null) a.fillRect(x, transomY - 3, w, 6);
  // Height
  h.fillStyle = 'rgb(54,54,54)';
  h.fillRect(x, y, w, hgt);
  h.fillStyle = 'rgb(212,212,212)';
  const fw = 5;
  h.fillRect(x - fw, y - fw, w + 2 * fw, fw);
  h.fillRect(x - fw, y - fw, fw, hgt + 2 * fw);
  h.fillRect(x + w, y - fw, fw, hgt + 2 * fw);
  h.fillRect(x - fw, y + hgt, w + 2 * fw, fw);
  for (const bx of bars) h.fillRect(bx - 3, y, 6, hgt);
  if (transomY !== null) h.fillRect(x, transomY - 3, w, 6);
  // ORM: explicit values for the full frame ring, glass and mullions.
  o.fillStyle = orm(frameRough, frameMetal);
  o.fillRect(x - fw, y - fw, w + 2 * fw, hgt + 2 * fw);
  o.fillStyle = orm(0.09, 0.62);
  o.fillRect(x, y, w, hgt);
  o.fillStyle = orm(frameRough, frameMetal);
  for (const bx of bars) o.fillRect(bx - 3, y, 6, hgt);
  if (transomY !== null) o.fillRect(x, transomY - 3, w, 6);
  // Emissive warm interior
  if (e) {
    if (warm) {
      const eg = e.createLinearGradient(0, y, 0, y + hgt);
      eg.addColorStop(0, emissiveWarm[0]);
      eg.addColorStop(0.55, emissiveWarm[1]);
      eg.addColorStop(1, emissiveWarm[2]);
      e.fillStyle = eg;
      e.fillRect(x, y, w, hgt);
      e.fillStyle = 'rgba(40,20,6,0.36)';
      for (let sy = y + hgt * 0.36; sy < y + hgt - 8; sy += shelfGap) {
        e.fillRect(x + 6, sy, w - 12, 3);
      }
      e.fillStyle = 'rgba(255,246,220,0.6)';
      const strips = Math.max(1, Math.round(w / 80));
      for (let i = 0; i < strips; i++) {
        const lw = w / (strips * 2);
        e.fillRect(x + ((i + 0.5) * w) / strips - lw / 2, y + 5, lw, 4);
      }
    } else {
      e.fillStyle = 'rgba(150,176,196,0.14)';
      e.fillRect(x, y, w, hgt);
    }
    e.fillStyle = 'rgba(18,16,14,0.85)';
    e.fillRect(x - 6, y - 6, 6, hgt + 12);
    e.fillRect(x + w, y - 6, 6, hgt + 12);
    for (const bx of bars) e.fillRect(bx - 3, y - 6, 6, hgt + 12);
    if (transomY !== null) e.fillRect(x, transomY - 3, w, 6);
  }
}

function drawShopAwning(a, h, o, x, y, w, hgt, colors, rng) {
  const seg = 14;
  const bodyH = Math.max(3, hgt - 5);
  for (let sx = x, i = 0; sx < x + w - 0.5; sx += seg, i++) {
    const sw = Math.min(seg, x + w - sx);
    a.fillStyle = colors[i % colors.length];
    a.fillRect(sx, y, sw, bodyH);
    a.beginPath();
    a.arc(sx + sw / 2, y + bodyH, sw / 2, 0, Math.PI);
    a.fill();
  }
  // Shading + valance shadow
  const sg = a.createLinearGradient(0, y, 0, y + hgt);
  sg.addColorStop(0, 'rgba(255,255,255,0.2)');
  sg.addColorStop(0.4, 'rgba(255,255,255,0)');
  sg.addColorStop(1, 'rgba(0,0,0,0.24)');
  a.fillStyle = sg;
  a.fillRect(x, y, w, hgt);
  a.fillStyle = 'rgba(28,22,16,0.3)';
  a.fillRect(x, y + hgt, w, 4);
  a.fillStyle = 'rgba(255,255,255,0.14)';
  a.fillRect(x, y, w, 2);
  // Height / ORM: cloth awning raised off the wall, matte fabric.
  h.fillStyle = 'rgb(206,206,206)';
  h.fillRect(x, y, w, hgt);
  o.fillStyle = orm(0.88, 0);
  o.fillRect(x, y, w, hgt + 4);
  void rng;
}

function drawShopDoor(a, h, o, e, x, top, w, rng, opts = {}) {
  const bottom = 236;
  const hgt = bottom - top;
  const {
    frame = '#2e3336',
    frameHi = '#5b6368',
    frameRough = 0.44,
    frameMetal = 0.4,
    glass = ['#86a4ba', '#506f88', '#34495c'],
    glassRough = 0.13,
    glassMetal = 0.5,
    panel = '#4a5054',
    handle = '#c9b27a',
    double = false,
    warm = true,
  } = opts;

  const glassTop = top + 6;
  const glassH = hgt * (double ? 0.56 : 0.62);
  const innerX = x + 4;
  const innerW = w - 8;
  const gap = double ? 5 : 0;
  const leaves = double ? 2 : 1;
  const leafW = (innerW - gap * (leaves - 1)) / leaves;
  const panelY = glassTop + glassH + 3;
  const panelH = hgt - glassH - 12;

  // Frame slab
  a.fillStyle = frame;
  a.fillRect(x - 4, top - 4, w + 8, hgt + 6);
  a.fillStyle = frameHi;
  a.fillRect(x - 4, top - 4, w + 8, 2);
  a.fillRect(x - 4, top - 4, 2, hgt + 6);
  if (double) a.fillRect(innerX + leafW, top - 4, gap, hgt + 6);

  for (let l = 0; l < leaves; l++) {
    const lx = innerX + l * (leafW + gap);
    const g = a.createLinearGradient(0, glassTop, 0, glassTop + glassH);
    g.addColorStop(0, glass[0]);
    g.addColorStop(0.5, glass[1]);
    g.addColorStop(1, glass[2]);
    a.fillStyle = g;
    a.fillRect(lx, glassTop, leafW, glassH);
    if (warm) {
      const wg = a.createLinearGradient(0, glassTop, 0, glassTop + glassH);
      wg.addColorStop(0, 'rgba(248,216,156,0.44)');
      wg.addColorStop(1, 'rgba(110,72,40,0.3)');
      a.fillStyle = wg;
      a.fillRect(lx, glassTop, leafW, glassH);
    }
    // Lower door panel
    a.fillStyle = panel;
    a.fillRect(lx, panelY, leafW, panelH);
    a.fillStyle = 'rgba(255,255,255,0.08)';
    a.fillRect(lx + 3, panelY + 4, Math.max(2, leafW - 6), 4);
    // Handle
    const hx = double ? (l === 0 ? lx + leafW - 12 : lx + 8) : lx + leafW - 12;
    a.fillStyle = handle;
    a.fillRect(hx, glassTop + glassH * 0.72, 4, 22);
  }

  // Height: frame ring, glass recessed, panel mid, handle raised
  h.fillStyle = 'rgb(196,196,196)';
  h.fillRect(x - 4, top - 4, w + 8, 5);
  h.fillRect(x - 4, top - 4, 5, hgt + 6);
  h.fillRect(x + w - 1, top - 4, 5, hgt + 6);
  h.fillRect(x - 4, bottom - 3, w + 8, 5);
  if (double) h.fillRect(innerX + leafW, top - 4, gap, hgt + 6);
  h.fillStyle = 'rgb(70,70,70)';
  for (let l = 0; l < leaves; l++) {
    const lx = innerX + l * (leafW + gap);
    h.fillRect(lx, glassTop, leafW, glassH);
  }
  h.fillStyle = 'rgb(150,150,150)';
  for (let l = 0; l < leaves; l++) {
    const lx = innerX + l * (leafW + gap);
    h.fillRect(lx, panelY, leafW, panelH);
  }
  h.fillStyle = 'rgb(214,214,214)';
  for (let l = 0; l < leaves; l++) {
    const lx = innerX + l * (leafW + gap);
    const hx = double ? (l === 0 ? lx + leafW - 12 : lx + 8) : lx + leafW - 12;
    h.fillRect(hx, glassTop + glassH * 0.72, 4, 22);
  }

  // ORM: explicit for frame, glass, lower panel and metal handle (no wall bleed).
  o.fillStyle = orm(frameRough, frameMetal);
  o.fillRect(x - 4, top - 4, w + 8, hgt + 6);
  o.fillStyle = orm(glassRough, glassMetal);
  for (let l = 0; l < leaves; l++) {
    const lx = innerX + l * (leafW + gap);
    o.fillRect(lx, glassTop, leafW, glassH);
  }
  o.fillStyle = orm(0.58, 0.06);
  for (let l = 0; l < leaves; l++) {
    const lx = innerX + l * (leafW + gap);
    o.fillRect(lx, panelY, leafW, panelH);
  }
  o.fillStyle = orm(frameRough, frameMetal);
  if (double) o.fillRect(innerX + leafW, top - 4, gap, hgt + 6);
  o.fillStyle = orm(0.28, 0.88);
  for (let l = 0; l < leaves; l++) {
    const lx = innerX + l * (leafW + gap);
    const hx = double ? (l === 0 ? lx + leafW - 12 : lx + 8) : lx + leafW - 12;
    o.fillRect(hx, glassTop + glassH * 0.72, 4, 22);
  }

  // Emissive through door glass
  if (e) {
    for (let l = 0; l < leaves; l++) {
      const lx = innerX + l * (leafW + gap);
      e.fillStyle = warm ? 'rgba(255,208,140,0.52)' : 'rgba(150,176,196,0.18)';
      e.fillRect(lx, glassTop, leafW, glassH);
    }
    e.fillStyle = 'rgba(16,14,12,0.8)';
    e.fillRect(x - 4, top - 4, w + 8, 4);
    e.fillRect(x - 4, top - 4, 4, hgt);
    e.fillRect(x + w, top - 4, 4, hgt);
    e.fillRect(x - 4, bottom - 4, w + 8, 4);
    if (double) e.fillRect(innerX + leafW, top - 4, gap, hgt + 6);
  }
  void rng;
}

const STORE_STYLES = [
  {
    // Classic dark aluminium + blue glass, red/cream awning, warm snack-shop interior.
    frame: '#2e3336', frameHi: '#5e676d', frameRough: 0.44, frameMetal: 0.4,
    glass: ['#86a6c0', '#52718a', '#2e4356'],
    doorGlass: ['#8aa8be', '#53718a', '#34495c'],
    panel: '#4a5054', handle: '#c9b27a',
    warmColors: ['rgba(248,218,160,0.8)', 'rgba(208,144,78,0.56)', 'rgba(82,52,30,0.6)'],
    emissiveWarm: ['rgba(255,224,168,0.92)', 'rgba(230,160,88,0.55)', 'rgba(122,76,38,0.2)'],
    shelfGap: 26, shelfPalette: ['rgba(232,196,142,0.75)', 'rgba(196,98,74,0.65)', 'rgba(238,232,218,0.65)', 'rgba(110,146,118,0.6)'],
    lamps: true, double: false, transom: false,
    warm: true,
    awnings: [{ x: 8, y: 68, w: 154, h: 16, colors: ['#b6402f', '#efe4cf'] }],
  },
  {
    // Dark green frame + green-tinted glass, brick plinth, warm bakery tones, no awning.
    frame: '#33443c', frameHi: '#627a70', frameRough: 0.42, frameMetal: 0.3,
    glass: ['#8fb2aa', '#587e78', '#324f4c'],
    doorGlass: ['#8fb0a6', '#577d76', '#344f4a'],
    panel: '#5a5f52', handle: '#b9bcc0',
    warmColors: ['rgba(250,222,164,0.74)', 'rgba(214,158,92,0.5)', 'rgba(92,62,36,0.56)'],
    emissiveWarm: ['rgba(255,226,172,0.9)', 'rgba(232,168,96,0.5)', 'rgba(128,82,42,0.2)'],
    shelfGap: 22, shelfPalette: ['rgba(236,206,156,0.72)', 'rgba(176,112,72,0.62)', 'rgba(238,224,196,0.68)', 'rgba(210,150,120,0.58)'],
    lamps: false, double: false, transom: false,
    warm: true,
    awnings: [],
  },
  {
    // Brushed aluminium frame + cool glass, green/cream awning, bright 24h-store interior.
    frame: '#7c8389', frameHi: '#ccd2d6', frameRough: 0.38, frameMetal: 0.55,
    glass: ['#98b8cc', '#60849c', '#3c5568'],
    doorGlass: ['#9abbd0', '#63869e', '#3e586c'],
    panel: '#6b7276', handle: '#d8dce0',
    warmColors: ['rgba(250,236,206,0.72)', 'rgba(220,180,124,0.46)', 'rgba(110,84,54,0.5)'],
    emissiveWarm: ['rgba(255,238,198,0.88)', 'rgba(236,190,128,0.48)', 'rgba(140,100,56,0.18)'],
    shelfGap: 30, shelfPalette: ['rgba(238,228,196,0.72)', 'rgba(214,84,74,0.6)', 'rgba(120,164,126,0.62)', 'rgba(240,206,96,0.66)'],
    lamps: false, double: false, transom: true,
    warm: true,
    awnings: [{ x: 6, y: 68, w: 192, h: 15, colors: ['#2f6a4e', '#eee6d2'] }],
  },
  {
    // Bronze wood-tone frame, double glass door, warm tinted glass, blue/cream awnings.
    frame: '#5a4530', frameHi: '#947656', frameRough: 0.6, frameMetal: 0.1,
    glass: ['#9ab2b2', '#5f7c7a', '#3b5354'],
    doorGlass: ['#9db4b4', '#617e7c', '#3d5556'],
    panel: '#6a5138', handle: '#d4b36a',
    warmColors: ['rgba(248,212,154,0.76)', 'rgba(206,142,80,0.52)', 'rgba(84,54,32,0.58)'],
    emissiveWarm: ['rgba(255,220,164,0.9)', 'rgba(228,158,90,0.52)', 'rgba(120,78,40,0.2)'],
    shelfGap: 24, shelfPalette: ['rgba(230,192,140,0.72)', 'rgba(148,104,72,0.62)', 'rgba(236,226,206,0.66)', 'rgba(96,132,112,0.58)'],
    lamps: true, double: true, transom: false,
    warm: true,
    awnings: [
      { x: 8, y: 70, w: 90, h: 14, colors: ['#27486f', '#e9e2d2'] },
      { x: 178, y: 72, w: 60, h: 14, colors: ['#27486f', '#e9e2d2'] },
    ],
  },
];

function createStorefront(variant) {
  const style = STORE_STYLES[variant % STORE_STYLES.length];
  const rng = makeRng(700 + variant * 37);
  const A = makeCanvas(), H = makeCanvas(), O = makeCanvas(), E = makeCanvas();
  const a = A.getContext('2d'), h = H.getContext('2d'), o = O.getContext('2d'), e = E.getContext('2d');
  e.fillStyle = '#000';
  e.fillRect(0, 0, SIZE, SIZE);

  a.fillStyle = '#e6e1d8';
  a.fillRect(0, 0, SIZE, SIZE);
  h.fillStyle = '#b8b8b8';
  h.fillRect(0, 0, SIZE, SIZE);
  o.fillStyle = orm(0.86, 0);
  o.fillRect(0, 0, SIZE, SIZE);

  // Top signboard fascia (mostly covered by sign quads, dark neutral beneath)
  a.fillStyle = '#3c4044';
  a.fillRect(0, 0, SIZE, 66);
  a.fillStyle = 'rgba(255,255,255,0.06)';
  a.fillRect(0, 0, SIZE, 4);
  a.fillStyle = 'rgba(18,20,22,0.4)';
  a.fillRect(0, 62, SIZE, 6);
  h.fillStyle = 'rgb(132,132,132)';
  h.fillRect(0, 0, SIZE, 66);
  h.fillStyle = 'rgb(90,90,90)';
  h.fillRect(0, 62, SIZE, 5);
  o.fillStyle = orm(0.52, 0.22);
  o.fillRect(0, 0, SIZE, 66);

  // Ground plinth / kerb
  a.fillStyle = '#706d66';
  a.fillRect(0, 236, SIZE, 20);
  a.fillStyle = 'rgba(34,32,28,0.28)';
  a.fillRect(0, 232, SIZE, 5);
  h.fillStyle = 'rgb(150,150,150)';
  h.fillRect(0, 236, SIZE, 20);
  o.fillStyle = orm(0.9, 0);
  o.fillRect(0, 236, SIZE, 20);

  // Side pilasters (explicit masonry ORM)
  a.fillStyle = '#d9d4ca';
  a.fillRect(0, 66, 12, 170);
  a.fillRect(SIZE - 12, 66, 12, 170);
  a.fillStyle = 'rgba(255,255,255,0.14)';
  a.fillRect(0, 66, 2, 170);
  a.fillRect(SIZE - 12, 66, 2, 170);
  h.fillStyle = 'rgb(196,196,196)';
  h.fillRect(0, 66, 12, 170);
  h.fillRect(SIZE - 12, 66, 12, 170);
  o.fillStyle = orm(0.82, 0.02);
  o.fillRect(0, 66, 12, 170);
  o.fillRect(SIZE - 12, 66, 12, 170);
  o.fillStyle = orm(0.86, 0);
  o.fillRect(12, 66, SIZE - 24, 170);

  const layouts = [
    { panes: [[16, 78, 140, 150]], door: [174, 84, 62] },
    { panes: [[14, 80, 110, 148], [196, 88, 44, 138]], door: [136, 86, 50] },
    { panes: [[12, 76, 182, 152]], door: [204, 80, 40] },
    { panes: [[14, 82, 80, 146], [180, 84, 56, 146]], door: [100, 86, 60] },
  ];
  const layout = layouts[variant % layouts.length];
  for (const [px, py, pw, ph] of layout.panes) {
    drawShopGlass(a, h, o, e, px, py, pw, ph, rng, {
      warm: style.warm && (variant !== 1 || rng() > 0.25),
      shelf: true,
      frame: style.frame,
      frameHi: style.frameHi,
      frameRough: style.frameRough,
      frameMetal: style.frameMetal,
      glass: style.glass,
      warmColors: style.warmColors,
      emissiveWarm: style.emissiveWarm,
      shelfGap: style.shelfGap,
      shelfPalette: style.shelfPalette,
      lamps: style.lamps,
      transom: style.transom && pw > 100,
    });
  }
  drawShopDoor(a, h, o, e, layout.door[0], layout.door[1], layout.door[2], rng, {
    frame: style.frame,
    frameHi: style.frameHi,
    frameRough: style.frameRough,
    frameMetal: style.frameMetal,
    glass: style.doorGlass,
    panel: style.panel,
    handle: style.handle,
    double: style.double,
    warm: style.warm,
  });

  if (variant === 1) {
    // Brick plinth band under windows
    a.fillStyle = 'rgba(150,96,78,0.32)';
    a.fillRect(12, 214, 116, 18);
    a.fillStyle = 'rgba(70,50,40,0.35)';
    for (let y = 214; y < 232; y += 6) a.fillRect(12, y, 116, 1.5);
    o.fillStyle = orm(0.9, 0);
    o.fillRect(12, 214, 116, 18);
  }
  if (variant === 2) {
    // Hanging small menu board inside big pane
    a.fillStyle = 'rgba(38,32,26,0.55)';
    a.fillRect(36, 92, 36, 48);
    a.fillStyle = 'rgba(238,214,160,0.62)';
    for (let y = 100; y < 136; y += 10) a.fillRect(40, y, 28, 4);
  }

  // Fabric awnings drawn last so they sit in front of the glass and frames.
  for (const aw of style.awnings) {
    drawShopAwning(a, h, o, aw.x, aw.y, aw.w, aw.h, aw.colors, rng);
  }

  speckle(a, SIZE, SIZE, rng, 260, 0.045);
  return { albedo: A, height: H, orm: O, emissive: E };
}

// ---------------------------------------------------------------------------
// Korean signage atlases
// ---------------------------------------------------------------------------

const SIGN_SPECS = [
  // Horizontal 16 (indices 0-15)
  { word: '카페', sub: 'CAFE' },
  { word: '약국', sub: 'PHARMACY' },
  { word: 'PC방', sub: 'PC' },
  { word: '부동산', sub: 'REALTY' },
  { word: '편의점', sub: '24H' },
  { word: '치킨', sub: 'CHICKEN' },
  { word: '미용실', sub: 'HAIR' },
  { word: '노래방', sub: 'KARAOKE' },
  { word: '휴대폰', sub: 'MOBILE' },
  { word: '안경', sub: 'OPTICAL' },
  { word: '꽃집', sub: 'FLOWER' },
  { word: '베이커리', sub: 'BAKERY' },
  { word: '피자', sub: 'PIZZA' },
  { word: '고기', sub: 'BBQ' },
  { word: '국밥', sub: 'SOUP' },
  { word: '분식', sub: 'SNACK' },
  // Vertical 16 (indices 16-31)
  { word: '세탁', sub: 'LAUNDRY' },
  { word: '마트', sub: 'MART' },
  { word: '식당', sub: 'RESTAURANT' },
  { word: '디저트', sub: 'DESSERT' },
  { word: '서점', sub: 'BOOKS' },
  { word: '커피', sub: 'COFFEE' },
  { word: '헤어샵', sub: 'HAIR' },
  { word: '네일', sub: 'NAIL' },
  { word: '사진관', sub: 'STUDIO' },
  { word: '문구', sub: 'STATIONERY' },
  { word: '떡볶이', sub: 'TTEOKBOKKI' },
  { word: '순대', sub: 'SUNDAE' },
  { word: '족발', sub: 'PORK' },
  { word: '호프', sub: 'PUB' },
  { word: '맥주', sub: 'BEER' },
  { word: '삼겹살', sub: 'BBQ' },
];

// Curated palettes: white-on-color, black-on-yellow, red, blue, green,
// orange, pink, cream/dark, etc. Every theme carries a readable fg and a
// secondary "side" tone for two-tone layouts.
const SIGN_THEMES = [
  { bg: '#c9382c', fg: '#fff7e8', accent: '#ffe14a', side: '#8f241d' }, // red / white
  { bg: '#f2c522', fg: '#1a1a1a', accent: '#c9382c', side: '#d9ad12' }, // yellow / black
  { bg: '#f4f0e6', fg: '#1e4c93', accent: '#c9382c', side: '#dcd5c4' }, // white / blue
  { bg: '#1e4c93', fg: '#ffffff', accent: '#ffe14a', side: '#163a72' }, // blue / white
  { bg: '#1f7449', fg: '#fff7e8', accent: '#ffd84a', side: '#155737' }, // green / white
  { bg: '#dd6526', fg: '#ffffff', accent: '#1c222a', side: '#b54f1b' }, // orange / white
  { bg: '#d94a7e', fg: '#ffffff', accent: '#ffe14a', side: '#ad3861' }, // pink / white
  { bg: '#22262b', fg: '#ffe14a', accent: '#d94a4a', side: '#15181b' }, // charcoal / yellow
  { bg: '#0f6772', fg: '#ffffff', accent: '#ffd84a', side: '#0b4f57' }, // teal / white
  { bg: '#f1ede2', fg: '#2c2118', accent: '#1f7449', side: '#ded8c8' }, // cream / dark
  { bg: '#1b2f5c', fg: '#ffe14a', accent: '#ffffff', side: '#142345' }, // navy / yellow
  { bg: '#f2c522', fg: '#b3261e', accent: '#1c222a', side: '#d9ad12' }, // yellow / red
  { bg: '#8e2d62', fg: '#fff7e8', accent: '#ffd84a', side: '#6f224c' }, // plum / cream
  { bg: '#f4f0e6', fg: '#b3261e', accent: '#1e4c93', side: '#dcd5c4' }, // white / red
  { bg: '#b3261e', fg: '#ffe14a', accent: '#ffffff', side: '#8a1c16' }, // red / yellow
  { bg: '#4a392c', fg: '#fff4dc', accent: '#e0a72b', side: '#36291f' }, // brown / cream
  { bg: '#2a68ad', fg: '#ffffff', accent: '#ffd84a', side: '#20528a' }, // blue / white
  { bg: '#e37b24', fg: '#1c222a', accent: '#ffffff', side: '#bd6219' }, // orange / dark
  { bg: '#f7f3ea', fg: '#1c222a', accent: '#dd6526', side: '#e3dccd' }, // cream / dark
  { bg: '#2c7557', fg: '#ffe14a', accent: '#ffffff', side: '#205a42' }, // green / yellow
  { bg: '#23272c', fg: '#ffffff', accent: '#e0a72b', side: '#171a1d' }, // charcoal / white
  { bg: '#c9382c', fg: '#ffffff', accent: '#1e4c93', side: '#9c2a21' }, // red / white
  { bg: '#f2c522', fg: '#1c222a', accent: '#1f7449', side: '#d9ad12' }, // yellow / dark
  { bg: '#bb3a6e', fg: '#ffe14a', accent: '#ffffff', side: '#922c55' }, // magenta / yellow
];
const SIGN_FG_LIGHT = ['#fff7e8', '#fff1c9', '#ffffff', '#ffe14a'];
const SIGN_FG_DARK = ['#1c222a', '#2c2118'];
const SERIF_FONT_STACK = "'Noto Serif KR','Nanum Myeongjo','Batang',serif";

function hexLuminance(hex) {
  const v = hex.replace('#', '');
  const r = parseInt(v.slice(0, 2), 16);
  const g = parseInt(v.slice(2, 4), 16);
  const b = parseInt(v.slice(4, 6), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
}

function fitFontSize(ctx, text, maxWidth, base, min, weight = '900', stack = KOREAN_FONT_STACK) {
  let size = base;
  while (size > min) {
    ctx.font = `${weight} ${size}px ${stack}`;
    if (ctx.measureText(text).width <= maxWidth) break;
    size -= 2;
  }
  return size;
}

function traceRoundRect(ctx, x, y, w, h, r) {
  const rr = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.lineTo(x + w - rr, y);
  ctx.arcTo(x + w, y, x + w, y + rr, rr);
  ctx.lineTo(x + w, y + h - rr);
  ctx.arcTo(x + w, y + h, x + w - rr, y + h, rr);
  ctx.lineTo(x + rr, y + h);
  ctx.arcTo(x, y + h, x, y + h - rr, rr);
  ctx.lineTo(x, y + rr);
  ctx.arcTo(x, y, x + rr, y, rr);
  ctx.closePath();
}

function drawCenteredText(ctx, text, cx, cy, maxW, base, min, weight, fg, stack, shadow = true) {
  if (!text) return;
  const fs = fitFontSize(ctx, text, maxW, base, min, weight, stack);
  ctx.font = `${weight} ${fs}px ${stack}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  if (shadow) {
    ctx.shadowColor = 'rgba(0,0,0,0.28)';
    ctx.shadowBlur = 2;
    ctx.shadowOffsetY = 2;
  }
  ctx.fillStyle = fg;
  ctx.fillText(text, cx, cy);
  ctx.shadowColor = 'transparent';
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;
}

function drawSignBoard(ctx, x, y, w, hgt, spec, vertical) {
  const bg = spec.bg;
  const darkBg = hexLuminance(bg) > 0.62;
  const fg = spec.fg || (darkBg ? SIGN_FG_DARK[0] : SIGN_FG_LIGHT[0]);
  const accent = spec.accent || (darkBg ? '#3a2b20' : '#ffe14a');
  const side = spec.side || bg;
  const weight = spec.weight || '900';
  const stack = spec.serif ? SERIF_FONT_STACK : KOREAN_FONT_STACK;
  const shape = spec.shape || (vertical ? 'plain' : 'wide');
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, hgt);
  ctx.clip();
  // Base board + subtle vertical lighting gradient.
  ctx.fillStyle = bg;
  ctx.fillRect(x, y, w, hgt);
  const grad = ctx.createLinearGradient(0, y, 0, y + hgt);
  grad.addColorStop(0, 'rgba(255,255,255,0.16)');
  grad.addColorStop(0.45, 'rgba(255,255,255,0)');
  grad.addColorStop(1, 'rgba(0,0,0,0.22)');
  ctx.fillStyle = grad;
  ctx.fillRect(x, y, w, hgt);

  if (!vertical) {
    const word = spec.word;
    const sub = spec.sub || '';
    if (shape === 'square') {
      // Wide fascia with a centered square sign panel.
      ctx.fillStyle = side;
      ctx.fillRect(x, y, w, hgt);
      ctx.fillStyle = grad;
      ctx.fillRect(x, y, w, hgt);
      ctx.fillStyle = 'rgba(255,255,255,0.1)';
      ctx.fillRect(x + w * 0.07, y + 10, 3, hgt - 20);
      ctx.fillRect(x + w * 0.93 - 3, y + 10, 3, hgt - 20);
      const s = hgt - 16;
      const px = x + (w - s) / 2;
      const py = y + 8;
      ctx.fillStyle = bg;
      traceRoundRect(ctx, px, py, s, s, 8);
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 4;
      traceRoundRect(ctx, px + 4, py + 4, s - 8, s - 8, 6);
      ctx.stroke();
      drawCenteredText(
        ctx, word, px + s / 2, py + (sub ? s * 0.37 : s * 0.5),
        s * 0.76, s * 0.4, 15, weight, fg, stack,
      );
      if (sub) {
        ctx.globalAlpha = 0.9;
        drawCenteredText(
          ctx, sub, px + s / 2, py + s * 0.72,
          s * 0.74, s * 0.16, 9, '800', fg, KOREAN_FONT_STACK, false,
        );
        ctx.globalAlpha = 1;
      }
    } else if (shape === 'split') {
      // Two-tone split board: main word on the left, side panel on the right.
      const splitX = x + w * 0.67;
      ctx.fillStyle = side;
      ctx.fillRect(splitX, y, w - (splitX - x), hgt);
      ctx.fillStyle = grad;
      ctx.fillRect(splitX, y, w - (splitX - x), hgt);
      ctx.fillStyle = accent;
      ctx.fillRect(splitX - 3, y, 6, hgt);
      const lcx = x + w * 0.335;
      drawCenteredText(
        ctx, word, lcx, y + hgt * (sub ? 0.43 : 0.5),
        w * 0.52, hgt * 0.48, 16, weight, fg, stack,
      );
      if (sub) {
        ctx.globalAlpha = 0.9;
        drawCenteredText(
          ctx, sub, lcx, y + hgt * 0.76,
          w * 0.56, hgt * 0.17, 10, '800', fg, KOREAN_FONT_STACK, false,
        );
        ctx.globalAlpha = 1;
      }
      // Right panel accent device (three bars).
      ctx.fillStyle = fg;
      const rcx = splitX + (x + w - splitX) / 2;
      ctx.globalAlpha = 0.85;
      ctx.fillRect(rcx - 18, y + hgt * 0.36, 36, 5);
      ctx.fillStyle = accent;
      ctx.fillRect(rcx - 26, y + hgt * 0.48, 52, 5);
      ctx.fillStyle = fg;
      ctx.fillRect(rcx - 12, y + hgt * 0.6, 24, 5);
      ctx.globalAlpha = 1;
    } else if (shape === 'banner') {
      // Top/bottom accent bands framing the word.
      ctx.fillStyle = accent;
      ctx.fillRect(x, y, w, hgt * 0.13);
      ctx.fillStyle = 'rgba(0,0,0,0.3)';
      ctx.fillRect(x, y + hgt * 0.87, w, hgt * 0.13);
      ctx.strokeStyle = 'rgba(255,250,240,0.35)';
      ctx.lineWidth = 2;
      ctx.strokeRect(x + 4, y + 4, w - 8, hgt - 8);
      drawCenteredText(
        ctx, word, x + w / 2, y + hgt * (sub ? 0.45 : 0.52),
        w * 0.78, hgt * 0.44, 16, weight, fg, stack,
      );
      if (sub) {
        ctx.globalAlpha = 0.92;
        drawCenteredText(
          ctx, sub, x + w / 2, y + hgt * 0.74,
          w * 0.74, hgt * 0.16, 9, '800', fg, KOREAN_FONT_STACK, false,
        );
        ctx.globalAlpha = 1;
      }
    } else if (shape === 'panel') {
      // Inset framed panel with a corner accent block.
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fillRect(x + 8, y + 8, w - 16, hgt - 16);
      ctx.strokeStyle = accent;
      ctx.lineWidth = spec.borderDouble ? 5 : 3;
      ctx.strokeRect(x + 8, y + 8, w - 16, hgt - 16);
      if (spec.borderDouble) {
        ctx.strokeStyle = 'rgba(255,255,255,0.28)';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(x + 14, y + 14, w - 28, hgt - 28);
      }
      ctx.fillStyle = accent;
      ctx.fillRect(x + 14, y + 14, 10, 10);
      ctx.fillRect(x + w - 24, y + hgt - 24, 10, 10);
      drawCenteredText(
        ctx, word, x + w / 2, y + hgt * (sub ? 0.43 : 0.5),
        w * 0.72, hgt * 0.46, 16, weight, fg, stack,
      );
      if (sub) {
        ctx.globalAlpha = 0.9;
        drawCenteredText(
          ctx, sub, x + w / 2, y + hgt * 0.76,
          w * 0.7, hgt * 0.16, 9, '800', fg, KOREAN_FONT_STACK, false,
        );
        ctx.globalAlpha = 1;
      }
    } else if (shape === 'pill') {
      // Rounded pill panel on a darker backing board.
      ctx.fillStyle = side;
      ctx.fillRect(x, y, w, hgt);
      ctx.fillStyle = grad;
      ctx.fillRect(x, y, w, hgt);
      const py = y + 10;
      const ph = hgt - 20;
      ctx.fillStyle = bg;
      traceRoundRect(ctx, x + 10, py, w - 20, ph, ph / 2);
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 3;
      traceRoundRect(ctx, x + 13, py + 3, w - 26, ph - 6, (ph - 6) / 2);
      ctx.stroke();
      drawCenteredText(
        ctx, word, x + w / 2, y + hgt * (sub ? 0.43 : 0.51),
        w * 0.68, hgt * 0.42, 15, weight, fg, stack,
      );
      if (sub) {
        ctx.globalAlpha = 0.9;
        drawCenteredText(
          ctx, sub, x + w / 2, y + hgt * 0.72,
          w * 0.62, hgt * 0.15, 9, '800', fg, KOREAN_FONT_STACK, false,
        );
        ctx.globalAlpha = 1;
      }
    } else {
      // 'wide': classic full-width fascia board.
      ctx.strokeStyle = darkBg ? 'rgba(30,30,30,0.55)' : 'rgba(255,250,240,0.72)';
      ctx.lineWidth = Math.max(2, hgt * 0.03);
      ctx.strokeRect(x + 4, y + 4, w - 8, hgt - 8);
      const hasBar = spec.accentBar !== false;
      if (hasBar) {
        ctx.fillStyle = accent;
        ctx.fillRect(x + 8, y + hgt * 0.18, 8, hgt * 0.64);
      }
      drawCenteredText(
        ctx, word, x + w * (hasBar ? 0.54 : 0.5), y + hgt * (sub ? 0.44 : 0.5),
        w * 0.76, hgt * 0.52, 18, weight, fg, stack,
      );
      if (sub) {
        ctx.globalAlpha = 0.9;
        drawCenteredText(
          ctx, sub, x + w * (hasBar ? 0.54 : 0.5), y + hgt * 0.83,
          w * 0.76, hgt * 0.17, 10, '800', fg, KOREAN_FONT_STACK, false,
        );
        ctx.globalAlpha = 1;
      }
    }
  } else {
    // Vertical blade sign: stacked Korean characters, optional small subtitle.
    const word = spec.word;
    const sub = spec.sub || '';
    if (shape === 'frame') {
      ctx.fillStyle = side;
      ctx.fillRect(x, y, w, hgt);
      ctx.fillStyle = grad;
      ctx.fillRect(x, y, w, hgt);
      ctx.fillStyle = bg;
      traceRoundRect(ctx, x + 8, y + 8, w - 16, hgt - 16, 7);
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 3;
      traceRoundRect(ctx, x + 8, y + 8, w - 16, hgt - 16, 7);
      ctx.stroke();
    } else if (shape === 'stripe') {
      ctx.fillStyle = accent;
      ctx.fillRect(x, y, w, 18);
      ctx.fillRect(x, y + hgt - 18, w, 18);
      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      ctx.fillRect(x, y + hgt - 24, w, 6);
      ctx.strokeStyle = darkBg ? 'rgba(30,30,30,0.5)' : 'rgba(255,250,240,0.65)';
      ctx.lineWidth = Math.max(2, w * 0.025);
      ctx.strokeRect(x + 4, y + 4, w - 8, hgt - 8);
    } else if (shape === 'pill') {
      ctx.fillStyle = side;
      ctx.fillRect(x, y, w, hgt);
      ctx.fillStyle = grad;
      ctx.fillRect(x, y, w, hgt);
      ctx.fillStyle = bg;
      traceRoundRect(ctx, x + 8, y + 12, w - 16, hgt - 24, 16);
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 3;
      traceRoundRect(ctx, x + 8, y + 12, w - 16, hgt - 24, 16);
      ctx.stroke();
    } else {
      // 'plain'
      ctx.strokeStyle = darkBg ? 'rgba(30,30,30,0.55)' : 'rgba(255,250,240,0.72)';
      ctx.lineWidth = Math.max(2, w * 0.025);
      ctx.strokeRect(x + 4, y + 4, w - 8, hgt - 8);
      ctx.fillStyle = accent;
      if (spec.accentBar !== false) ctx.fillRect(x + 8, y + 8, 8, hgt - 16);
    }
    const chars = [...String(word)].slice(0, 4);
    const n = Math.max(chars.length, 1);
    const inset = shape === 'frame' || shape === 'pill' ? 16 : 10;
    const subSpace = sub ? 24 : 0;
    const stripeSpace = shape === 'stripe' ? 22 : 0;
    const avail = hgt - inset * 2 - subSpace - stripeSpace;
    const fs = Math.min((w - inset * 2) * 0.82, (avail / n) * 0.86);
    ctx.font = `${weight} ${fs}px ${stack}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = fg;
    ctx.shadowColor = 'rgba(0,0,0,0.28)';
    ctx.shadowBlur = 2;
    ctx.shadowOffsetY = 2;
    const blockCenter = y + stripeSpace + (hgt - stripeSpace * 2 - subSpace) / 2;
    const startY = blockCenter - ((n - 1) * fs * 1.03) / 2;
    for (let i = 0; i < n; i++) {
      ctx.fillText(chars[i], x + w / 2, startY + i * fs * 1.03);
    }
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;
    if (sub) {
      ctx.globalAlpha = 0.9;
      const subY = shape === 'frame' || shape === 'pill'
        ? y + hgt - 25
        : y + hgt - stripeSpace - 13;
      drawCenteredText(
        ctx, sub, x + w / 2, subY,
        w - inset * 2, 13, 8, '800', fg, KOREAN_FONT_STACK, false,
      );
      ctx.globalAlpha = 1;
    }
  }

  // Subtle weathering streaks.
  ctx.globalAlpha = 0.12;
  ctx.fillStyle = '#1a1510';
  for (let i = 0; i < 5; i++) {
    const sx = x + ((i * 53 + 17) % w);
    ctx.fillRect(sx, y, 2, hgt);
  }
  ctx.globalAlpha = 1;
  ctx.restore();
}

function signSpecForIndex(i, vertical, overrideWord = null) {
  const theme = SIGN_THEMES[(i * 5 + (vertical ? 11 : 0)) % SIGN_THEMES.length];
  if (overrideWord !== null) {
    // Real OSM POI names: neutral subtitle, no invented brand/year claims.
    return {
      word: overrideWord,
      bg: theme.bg,
      fg: theme.fg,
      accent: theme.accent,
      side: theme.side,
      sub: '',
      shape: ['wide', 'panel', 'banner'][i % 3],
      weight: ['900', '800', '700'][i % 3],
      serif: i % 5 === 3,
      borderDouble: i % 4 === 3,
      accentBar: i % 2 === 0,
    };
  }
  const spec = SIGN_SPECS[(i + (vertical ? 16 : 0)) % SIGN_SPECS.length];
  return {
    word: spec.word,
    sub: spec.sub || '',
    bg: theme.bg,
    fg: theme.fg,
    accent: theme.accent,
    side: theme.side,
    shape: vertical
      ? ['plain', 'frame', 'stripe', 'pill'][(i + 1) % 4]
      : ['wide', 'split', 'square', 'banner', 'panel', 'pill'][(i + 2) % 6],
    weight: ['900', '800', '700'][i % 3],
    serif: i % 5 === 2,
    borderDouble: i % 4 === 3,
    accentBar: i % 3 !== 0,
  };
}

const SIGN_PAD = 6;

// Sign / label atlas guard band: each cell is drawn inset by `pad` pixels and
// the inner board edges are replicated outward over the pad. Adjacent cells are
// no longer contiguous board artwork, so bilinear filtering and mipmaps at the
// cell boundary only see the same cell's edge colors instead of its neighbor.
function padSignCellEdges(ctx, canvas, x, y, w, h, pad) {
  const ix = x + pad;
  const iy = y + pad;
  const iw = w - pad * 2;
  const ih = h - pad * 2;
  // Sides first, then corners, replicating the inset board's edge texels.
  ctx.drawImage(canvas, ix, iy, 1, ih, x, iy, pad, ih);
  ctx.drawImage(canvas, ix + iw - 1, iy, 1, ih, ix + iw, iy, pad, ih);
  ctx.drawImage(canvas, ix, iy, iw, 1, ix, y, iw, pad);
  ctx.drawImage(canvas, ix, iy + ih - 1, iw, 1, ix, iy + ih, iw, pad);
  ctx.drawImage(canvas, ix, iy, 1, 1, x, y, pad, pad);
  ctx.drawImage(canvas, ix + iw - 1, iy, 1, 1, ix + iw, y, pad, pad);
  ctx.drawImage(canvas, ix, iy + ih - 1, 1, 1, x, iy + ih, pad, pad);
  ctx.drawImage(canvas, ix + iw - 1, iy + ih - 1, 1, 1, ix + iw, iy + ih, pad, pad);
}

function createGenericSignAtlas(vertical, cols, rows) {
  const cw = vertical ? 128 : 256;
  const ch = vertical ? 256 : 128;
  const canvas = makeCanvas(cols * cw, rows * ch);
  const ctx = canvas.getContext('2d');
  const count = cols * rows;
  for (let i = 0; i < count; i++) {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x = col * cw;
    const y = row * ch;
    const spec = signSpecForIndex(i, vertical);
    drawSignBoard(ctx, x + SIGN_PAD, y + SIGN_PAD, cw - SIGN_PAD * 2, ch - SIGN_PAD * 2, spec, vertical);
    padSignCellEdges(ctx, canvas, x, y, cw, ch, SIGN_PAD);
  }
  return canvas;
}

export function createLabelSignAtlas(renderer, texts) {
  const list = (Array.isArray(texts) ? texts : [])
    .map((t) => String(t ?? '').trim())
    .filter((t) => t.length > 0)
    .slice(0, LABEL_COLS * LABEL_ROWS);
  if (!list.length) return null;
  const cw = 256, ch = 128;
  const canvas = makeCanvas(LABEL_COLS * cw, LABEL_ROWS * ch);
  const ctx = canvas.getContext('2d');
  for (let i = 0; i < list.length; i++) {
    const col = i % LABEL_COLS;
    const row = Math.floor(i / LABEL_COLS);
    const x = col * cw;
    const y = row * ch;
    const spec = signSpecForIndex(i + 11, false, list[i]);
    // Keep secondary subline neutral for real POI names: "OPEN" or none.
    spec.sub = i % 5 === 0 ? 'OPEN' : '';
    drawSignBoard(ctx, x + SIGN_PAD, y + SIGN_PAD, cw - SIGN_PAD * 2, ch - SIGN_PAD * 2, spec, false);
    padSignCellEdges(ctx, canvas, x, y, cw, ch, SIGN_PAD);
  }
  const texture = makeTexture(canvas, renderer, { srgb: true, repeat: false });
  return { texture, cols: LABEL_COLS, rows: LABEL_ROWS, count: list.length };
}

// ---------------------------------------------------------------------------
// Ground / street / roof surfaces
// ---------------------------------------------------------------------------

function createSurface(kind) {
  const rng = makeRng(kind.length * 977 + kind.charCodeAt(0) * 31);
  const A = makeCanvas(), H = makeCanvas(), O = makeCanvas();
  const a = A.getContext('2d'), h = H.getContext('2d'), o = O.getContext('2d');

  if (kind === 'asphalt') {
    a.fillStyle = '#44484e'; a.fillRect(0, 0, SIZE, SIZE);
    h.fillStyle = '#808080'; h.fillRect(0, 0, SIZE, SIZE);
    o.fillStyle = orm(0.84, 0); o.fillRect(0, 0, SIZE, SIZE);
    for (let i = 0; i < 9000; i++) {
      const x = rng() * SIZE, y = rng() * SIZE, s = 1 + rng() * 2;
      const v = 40 + rng() * 62;
      a.fillStyle = `rgba(${v},${v},${v + 2},${0.25 + rng() * 0.35})`;
      a.fillRect(x, y, s, s);
      const hv = Math.round(100 + rng() * 80);
      h.fillStyle = `rgba(${hv},${hv},${hv},0.4)`;
      h.fillRect(x, y, s, s);
    }
    a.strokeStyle = 'rgba(18,20,22,0.5)'; a.lineWidth = 1.6;
    h.strokeStyle = 'rgba(44,44,44,0.65)'; h.lineWidth = 1.6;
    for (let k = 0; k < 4; k++) {
      let x = rng() * SIZE, y = 0;
      a.beginPath(); h.beginPath(); a.moveTo(x, y); h.moveTo(x, y);
      while (y < SIZE) {
        x += (rng() - 0.5) * 18; y += 12 + rng() * 22;
        a.lineTo(x, y); h.lineTo(x, y);
      }
      a.stroke(); h.stroke();
    }
    for (let i = 0; i < 180; i++) {
      const v = rng() * 38;
      a.fillStyle = `rgba(${v},${v},${v},0.24)`;
      a.beginPath(); a.arc(rng() * SIZE, rng() * SIZE, 2 + rng() * 10, 0, Math.PI * 2); a.fill();
    }
  } else if (kind === 'ground') {
    a.fillStyle = '#76746e'; a.fillRect(0, 0, SIZE, SIZE);
    h.fillStyle = '#aeaeae'; h.fillRect(0, 0, SIZE, SIZE);
    o.fillStyle = orm(0.9, 0); o.fillRect(0, 0, SIZE, SIZE);
    speckle(a, SIZE, SIZE, rng, 3000, 0.11);
    speckle(h, SIZE, SIZE, rng, 1600, 0.22);
    a.strokeStyle = 'rgba(40,36,30,0.55)'; a.lineWidth = 4;
    h.strokeStyle = 'rgba(70,70,70,0.75)'; h.lineWidth = 4;
    for (let i = 0; i <= SIZE; i += 128) {
      a.beginPath(); a.moveTo(i, 0); a.lineTo(i, SIZE); a.stroke();
      a.beginPath(); a.moveTo(0, i); a.lineTo(SIZE, i); a.stroke();
      h.beginPath(); h.moveTo(i, 0); h.lineTo(i, SIZE); h.stroke();
      h.beginPath(); h.moveTo(0, i); h.lineTo(SIZE, i); h.stroke();
    }
    for (let i = 0; i < 20; i++) {
      a.fillStyle = rng() > 0.5 ? 'rgba(50,46,40,0.14)' : 'rgba(160,152,136,0.1)';
      a.beginPath(); a.arc(rng() * SIZE, rng() * SIZE, 16 + rng() * 46, 0, Math.PI * 2); a.fill();
    }
    // Dark expansion-joint cross and cracks
    a.strokeStyle = 'rgba(26,24,20,0.4)'; a.lineWidth = 1.4;
    for (let k = 0; k < 3; k++) {
      let x = rng() * SIZE, y = rng() * SIZE;
      a.beginPath(); a.moveTo(x, y);
      for (let s = 0; s < 6; s++) {
        x += (rng() - 0.5) * 40; y += (rng() - 0.5) * 40;
        a.lineTo(x, y);
      }
      a.stroke();
    }
  } else if (kind === 'sidewalk') {
    // Korean concrete / stone sidewalk slabs: strong contrast + deep grout.
    a.fillStyle = '#5f5b54'; a.fillRect(0, 0, SIZE, SIZE);
    h.fillStyle = '#3c3c3c'; h.fillRect(0, 0, SIZE, SIZE);
    o.fillStyle = orm(0.88, 0); o.fillRect(0, 0, SIZE, SIZE);
    for (let row = 0; row < 4; row++) {
      const offset = row % 2 ? 64 : 0;
      for (let x = -128; x < SIZE + 64; x += 128) {
        const v = 122 + rng() * 78;
        const warm = rng() * 16;
        a.fillStyle = `rgb(${Math.round(v + warm)},${Math.round(v - 1)},${Math.round(v - 13 - warm * 0.3)})`;
        a.fillRect(x + offset + 3, row * 64 + 4, 122, 56);
        // bevel highlight / shadow
        a.fillStyle = 'rgba(255,250,238,0.16)';
        a.fillRect(x + offset + 3, row * 64 + 4, 122, 3);
        a.fillStyle = 'rgba(30,26,20,0.22)';
        a.fillRect(x + offset + 3, row * 64 + 57, 122, 3);
        const hv = Math.round(125 + rng() * 100);
        h.fillStyle = `rgb(${hv},${hv},${hv})`;
        h.fillRect(x + offset + 3, row * 64 + 4, 122, 56);
        if (rng() > 0.55) {
          a.fillStyle = `rgba(58,48,36,${0.08 + rng() * 0.18})`;
          a.fillRect(x + offset + 3, row * 64 + 4, 122, 56);
        }
        if (rng() > 0.7) {
          a.fillStyle = 'rgba(250,244,232,0.22)';
          a.fillRect(x + offset + 6, row * 64 + 8, 24 + rng() * 30, 3);
        }
        // slab speckle grains
        for (let k = 0; k < 22; k++) {
          const px = x + offset + 4 + rng() * 116;
          const py = row * 64 + 5 + rng() * 52;
          const light = rng() > 0.5;
          a.fillStyle = light ? 'rgba(255,250,240,0.16)' : 'rgba(28,24,20,0.16)';
          a.fillRect(px, py, 1.5 + rng() * 2, 1.5 + rng() * 2);
        }
      }
    }
    // Dark wet/dirty grout grid
    a.fillStyle = 'rgba(28,25,20,0.8)';
    h.fillStyle = 'rgb(24,24,24)';
    for (let y = 0; y < SIZE; y += 64) {
      a.fillRect(0, y, SIZE, 4);
      h.fillRect(0, y, SIZE, 5);
    }
    for (let row = 0; row < 4; row++) {
      const offset = row % 2 ? 64 : 0;
      a.fillStyle = 'rgba(28,25,20,0.76)';
      for (let x = offset; x < SIZE + offset; x += 128) {
        a.fillRect(((x % SIZE) + SIZE) % SIZE, row * 64, 4, 64);
        h.fillStyle = 'rgb(26,26,26)';
        h.fillRect(((x % SIZE) + SIZE) % SIZE, row * 64, 5, 64);
      }
    }
    // stains + worn patches
    for (let i = 0; i < 12; i++) {
      const x = rng() * SIZE, y = rng() * SIZE, r = 16 + rng() * 40;
      const g = a.createRadialGradient(x, y, 2, x, y, r);
      g.addColorStop(0, rng() > 0.5 ? 'rgba(40,34,26,0.18)' : 'rgba(90,84,72,0.16)');
      g.addColorStop(1, 'rgba(60,54,46,0)');
      a.fillStyle = g;
      a.beginPath(); a.arc(x, y, r, 0, Math.PI * 2); a.fill();
    }
    speckle(a, SIZE, SIZE, rng, 1100, 0.08);
  } else if (kind === 'pedestrian') {
    // Korean pedestrian-street stone paving (running-bond granite blocks).
    a.fillStyle = '#4d4a44'; a.fillRect(0, 0, SIZE, SIZE);
    h.fillStyle = '#323232'; h.fillRect(0, 0, SIZE, SIZE);
    o.fillStyle = orm(0.82, 0); o.fillRect(0, 0, SIZE, SIZE);
    const bw = 64, bh = 32;
    for (let row = 0; row < 8; row++) {
      const offset = row % 2 ? 32 : 0;
      for (let x = -bw; x < SIZE + bw; x += bw) {
        const bx = x + offset;
        const v = 112 + rng() * 78;
        const warm = 4 + rng() * 18;
        const tint = rng();
        const r = Math.round(v + warm + (tint > 0.82 ? 10 : 0));
        const gch = Math.round(v + warm * 0.4 - (tint > 0.9 ? 10 : 0));
        const b = Math.round(v - 8 - warm * 0.2 + (tint > 0.82 ? 14 : 0));
        a.fillStyle = `rgb(${r},${gch},${b})`;
        a.fillRect(bx + 2, row * bh + 2, bw - 4, bh - 4);
        a.fillStyle = 'rgba(255,250,238,0.14)';
        a.fillRect(bx + 2, row * bh + 2, bw - 4, 2.5);
        a.fillStyle = 'rgba(28,24,20,0.2)';
        a.fillRect(bx + 2, row * bh + bh - 4, bw - 4, 2.5);
        const hv = Math.round(130 + rng() * 100);
        h.fillStyle = `rgb(${hv},${hv},${hv})`;
        h.fillRect(bx + 2, row * bh + 2, bw - 4, bh - 4);
        for (let k = 0; k < 14; k++) {
          const light = rng() > 0.5;
          a.fillStyle = light ? 'rgba(255,250,240,0.14)' : 'rgba(26,22,18,0.16)';
          a.fillRect(bx + 3 + rng() * (bw - 8), row * bh + 3 + rng() * (bh - 8), 1.5 + rng() * 2, 1.5 + rng() * 2);
        }
      }
    }
    a.fillStyle = 'rgba(26,23,18,0.85)';
    h.fillStyle = 'rgb(20,20,20)';
    for (let y = 0; y < SIZE; y += bh) {
      a.fillRect(0, y, SIZE, 3.4);
      h.fillRect(0, y, SIZE, 4.5);
    }
    for (let row = 0; row < 8; row++) {
      const offset = row % 2 ? 32 : 0;
      a.fillStyle = 'rgba(26,23,18,0.82)';
      for (let x = offset; x < SIZE + offset; x += bw) {
        const px = ((x % SIZE) + SIZE) % SIZE;
        a.fillRect(px, row * bh, 3.2, bh);
        h.fillStyle = 'rgb(22,22,22)';
        h.fillRect(px, row * bh, 4, bh);
      }
    }
    for (let i = 0; i < 14; i++) {
      const x = rng() * SIZE, y = rng() * SIZE, r = 18 + rng() * 42;
      const g = a.createRadialGradient(x, y, 2, x, y, r);
      g.addColorStop(0, rng() > 0.5 ? 'rgba(36,30,24,0.2)' : 'rgba(92,84,72,0.14)');
      g.addColorStop(1, 'rgba(50,44,38,0)');
      a.fillStyle = g;
      a.beginPath(); a.arc(x, y, r, 0, Math.PI * 2); a.fill();
    }
    speckle(a, SIZE, SIZE, rng, 900, 0.07);
  } else if (kind === 'grass') {
    a.fillStyle = '#688654'; a.fillRect(0, 0, SIZE, SIZE);
    h.fillStyle = '#909090'; h.fillRect(0, 0, SIZE, SIZE);
    o.fillStyle = orm(0.9, 0); o.fillRect(0, 0, SIZE, SIZE);
    for (let i = 0; i < 5200; i++) {
      const x = rng() * SIZE, y = rng() * SIZE;
      const g = 90 + rng() * 80;
      a.fillStyle = `rgba(${g * 0.62},${g},${g * 0.5},${0.25 + rng() * 0.5})`;
      a.fillRect(x, y, 1.4, 3 + rng() * 4);
      const hv = Math.round(90 + rng() * 120);
      h.fillStyle = `rgba(${hv},${hv},${hv},0.5)`;
      h.fillRect(x, y, 1.5, 2.5);
    }
    for (let i = 0; i < 20; i++) {
      a.fillStyle = rng() > 0.5 ? 'rgba(40,64,32,0.16)' : 'rgba(150,176,104,0.15)';
      a.beginPath(); a.arc(rng() * SIZE, rng() * SIZE, 16 + rng() * 42, 0, Math.PI * 2); a.fill();
    }
  } else if (kind === 'roof_flat') {
    a.fillStyle = '#5b5d59'; a.fillRect(0, 0, SIZE, SIZE);
    h.fillStyle = '#9a9a9a'; h.fillRect(0, 0, SIZE, SIZE);
    o.fillStyle = orm(0.9, 0); o.fillRect(0, 0, SIZE, SIZE);
    for (let i = 0; i < 6500; i++) {
      const v = 52 + rng() * 76;
      a.fillStyle = `rgba(${v},${v},${v - 2},0.42)`;
      const x = rng() * SIZE, y = rng() * SIZE;
      a.fillRect(x, y, 1.5 + rng() * 2, 1.5 + rng() * 2);
      const hv = Math.round(100 + rng() * 120);
      h.fillStyle = `rgba(${hv},${hv},${hv},0.5)`;
      h.fillRect(x, y, 2, 2);
    }
    a.strokeStyle = 'rgba(22,23,22,0.42)'; a.lineWidth = 2.4;
    for (let i = 0; i <= SIZE; i += 128) {
      a.beginPath(); a.moveTo(i, 0); a.lineTo(i, SIZE); a.stroke();
      a.beginPath(); a.moveTo(0, i); a.lineTo(SIZE, i); a.stroke();
    }
    h.strokeStyle = 'rgb(88,88,88)'; h.lineWidth = 2.4;
    for (let i = 0; i <= SIZE; i += 128) {
      h.beginPath(); h.moveTo(i, 0); h.lineTo(i, SIZE); h.stroke();
      h.beginPath(); h.moveTo(0, i); h.lineTo(SIZE, i); h.stroke();
    }
    withStains(a, rng);
  } else if (kind === 'roof_tile') {
    a.fillStyle = '#303438'; a.fillRect(0, 0, SIZE, SIZE);
    h.fillStyle = '#8a8a8a'; h.fillRect(0, 0, SIZE, SIZE);
    o.fillStyle = orm(0.68, 0.04); o.fillRect(0, 0, SIZE, SIZE);
    for (let row = 0; row < 8; row++) {
      const y = row * 32;
      for (let col = 0; col < 8; col++) {
        const x = col * 32 + (row % 2 ? 16 : 0);
        const base = 38 + rng() * 24;
        const grd = a.createLinearGradient(x, y, x + 32, y);
        grd.addColorStop(0, `rgba(${base},${base + 2},${base + 5},1)`);
        grd.addColorStop(0.5, `rgba(${base + 46},${base + 50},${base + 56},1)`);
        grd.addColorStop(1, `rgba(${base},${base + 2},${base + 5},1)`);
        a.fillStyle = grd;
        a.fillRect(x, y + 2, 31, 29);
        const hv = Math.round(110 + rng() * 130);
        h.fillStyle = `rgb(${hv},${hv},${hv})`;
        h.fillRect(x, y + 2, 31, 29);
      }
      a.fillStyle = 'rgba(12,13,15,0.65)';
      a.fillRect(0, y, SIZE, 3);
      h.fillStyle = 'rgb(42,42,42)';
      h.fillRect(0, y, SIZE, 4);
    }
  } else if (kind === 'bark') {
    a.fillStyle = '#755a44'; a.fillRect(0, 0, SIZE, SIZE);
    h.fillStyle = '#8e8e8e'; h.fillRect(0, 0, SIZE, SIZE);
    o.fillStyle = orm(0.92, 0); o.fillRect(0, 0, SIZE, SIZE);
    for (let i = 0; i < 60; i++) {
      const x = rng() * SIZE;
      a.strokeStyle = rng() > 0.5 ? 'rgba(50,34,22,0.42)' : 'rgba(170,142,110,0.28)';
      a.lineWidth = 1 + rng() * 3;
      a.beginPath();
      a.moveTo(x, 0);
      for (let y = 0; y < SIZE; y += 16) a.lineTo(x + (rng() - 0.5) * 10, y);
      a.stroke();
    }
  } else if (kind === 'metal') {
    a.fillStyle = '#8f979e'; a.fillRect(0, 0, SIZE, SIZE);
    h.fillStyle = '#a4a4a4'; h.fillRect(0, 0, SIZE, SIZE);
    o.fillStyle = orm(0.4, 0.62); o.fillRect(0, 0, SIZE, SIZE);
    for (let x = 0; x < SIZE; x += 32) {
      a.fillStyle = 'rgba(255,255,255,0.13)'; a.fillRect(x, 0, 12, SIZE);
      a.fillStyle = 'rgba(24,28,32,0.18)'; a.fillRect(x + 20, 0, 12, SIZE);
      h.fillStyle = '#e0e0e0'; h.fillRect(x, 0, 12, SIZE);
      h.fillStyle = '#707070'; h.fillRect(x + 20, 0, 12, SIZE);
    }
    a.fillStyle = 'rgba(26,30,34,0.28)';
    for (let y = 0; y < SIZE; y += 64) a.fillRect(0, y, SIZE, 3);
  } else if (kind === 'trim') {
    a.fillStyle = '#d3ccbe'; a.fillRect(0, 0, SIZE, SIZE);
    h.fillStyle = '#b6b6b6'; h.fillRect(0, 0, SIZE, SIZE);
    o.fillStyle = orm(0.78, 0); o.fillRect(0, 0, SIZE, SIZE);
    speckle(a, SIZE, SIZE, rng, 1400, 0.06);
    speckle(h, SIZE, SIZE, rng, 900, 0.15);
    a.fillStyle = 'rgba(120,110,96,0.24)';
    a.fillRect(0, 0, SIZE, 6);
    a.fillRect(0, SIZE - 10, SIZE, 10);
  } else if (kind === 'water_normal') {
    h.fillStyle = '#808080'; h.fillRect(0, 0, SIZE, SIZE);
    const img = h.createImageData ? h.getImageData(0, 0, SIZE, SIZE) : null;
    if (img) {
      for (let y = 0; y < SIZE; y++) {
        for (let x = 0; x < SIZE; x++) {
          const u = (x / SIZE) * Math.PI * 2;
          const v = (y / SIZE) * Math.PI * 2;
          const height =
            0.5 + 0.16 * Math.sin(u * 3 + v * 2) +
            0.11 * Math.sin(u * 5 - v * 3 + 1.2) +
            0.07 * Math.sin(u * 8 + v * 5) +
            0.05 * Math.sin(u * 13 - v * 7 + 2.1);
          const val = Math.round(THREE.MathUtils.clamp(height, 0, 1) * 255);
          const i = (y * SIZE + x) * 4;
          img.data[i] = val; img.data[i + 1] = val; img.data[i + 2] = val; img.data[i + 3] = 255;
        }
      }
      h.putImageData(img, 0, 0);
      return { normalCanvas: heightToNormalCanvas(h.canvas, 1.5) };
    }
  }
  const strength = kind === 'roof_tile' || kind === 'bark' ? 2.6
    : kind === 'sidewalk' || kind === 'pedestrian' || kind === 'asphalt' ? 2.2
      : 1.6;
  return { albedo: A, normalCanvas: heightToNormalCanvas(H, strength), orm: O };
}

function withStains(ctx, rng) {
  for (let i = 0; i < 14; i++) {
    ctx.fillStyle = rng() > 0.5 ? 'rgba(75,66,52,0.1)' : 'rgba(250,246,236,0.12)';
    ctx.beginPath();
    ctx.arc(rng() * SIZE, rng() * SIZE, 14 + rng() * 48, 0, Math.PI * 2);
    ctx.fill();
  }
}

// ---------------------------------------------------------------------------
// Public texture set
// ---------------------------------------------------------------------------

export function createTextureSet(renderer) {
  const disposables = [];
  const reg = (t) => {
    if (t) disposables.push(t);
    return t;
  };
  const pack = (raw, { srgb = true } = {}) => {
    const map = reg(makeTexture(raw.albedo, renderer, { srgb }));
    const normalRaw = raw.normalCanvas || heightToNormalCanvas(raw.height, 2.2);
    const normalMap = reg(makeTexture(normalRaw, renderer, { srgb: false }));
    const ormMap = reg(makeTexture(raw.orm, renderer, { srgb: false }));
    const out = { map, normalMap, ormMap };
    if (raw.emissive) out.emissiveMap = reg(makeTexture(raw.emissive, renderer, { srgb: true }));
    return out;
  };

  const styleNames = ['office', 'commercial', 'apartment', 'house', 'hanok', 'church', 'school', 'industrial'];
  const facades = {};
  for (const style of styleNames) {
    const raw = createFacadeAtlas(style);
    facades[style] = {
      ...pack(raw),
      cols: FACADE_COLS,
      rows: FACADE_ROWS,
    };
  }

  const storefronts = [];
  for (let i = 0; i < 4; i++) {
    storefronts.push(pack(createStorefront(i)));
  }

  const surfaces = {};
  for (const kind of [
    'asphalt', 'ground', 'sidewalk', 'pedestrian', 'grass',
    'roof_flat', 'roof_tile', 'bark', 'metal', 'trim',
  ]) {
    const raw = createSurface(kind);
    surfaces[kind] = pack(raw);
  }

  const signHCanvas = createGenericSignAtlas(false, SIGN_H_COLS, SIGN_H_ROWS);
  const signVCanvas = createGenericSignAtlas(true, SIGN_V_COLS, SIGN_V_ROWS);
  const signs = {
    horizontal: {
      map: reg(makeTexture(signHCanvas, renderer, { srgb: true, repeat: false })),
      cols: SIGN_H_COLS,
      rows: SIGN_H_ROWS,
    },
    vertical: {
      map: reg(makeTexture(signVCanvas, renderer, { srgb: true, repeat: false })),
      cols: SIGN_V_COLS,
      rows: SIGN_V_ROWS,
    },
  };

  // Water ripple normal map (no albedo/ORM pair).
  const waterRaw = createSurface('water_normal');
  const waterNormalRaw = waterRaw.normalCanvas || heightToNormalCanvas(createSurfaceWaterHeight(), 1.5);
  const waterNormal = reg(makeTexture(waterNormalRaw, renderer, { srgb: false }));

  // Smooth white pattern for leaf variation
  const leafCanvas = makeCanvas(64, 64);
  const lctx = leafCanvas.getContext('2d');
  lctx.fillStyle = '#d8e4cc';
  lctx.fillRect(0, 0, 64, 64);
  for (let i = 0; i < 600; i++) {
    const v = 150 + (i % 80);
    lctx.fillStyle = `rgba(${v},${v + 20},${v - 20},0.4)`;
    lctx.fillRect((i * 37) % 64, (i * 53) % 64, 2, 3);
  }
  const leafMap = reg(makeTexture(leafCanvas, renderer, { srgb: true }));

  return {
    facades,
    storefronts,
    surfaces,
    signs,
    waterNormal,
    leafMap,
    dispose() {
      for (const t of disposables) t.dispose();
    },
  };
}

function createSurfaceWaterHeight() {
  const c = makeCanvas(64, 64);
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(64, 64);
  for (let y = 0; y < 64; y++) {
    for (let x = 0; x < 64; x++) {
      const u = (x / 64) * Math.PI * 2;
      const v = (y / 64) * Math.PI * 2;
      const h = 0.5 + 0.2 * Math.sin(u * 2 + v) + 0.14 * Math.sin(u * 3 - v * 2 + 1.1);
      const val = Math.round(THREE.MathUtils.clamp(h, 0, 1) * 255);
      const i = (y * 64 + x) * 4;
      img.data[i] = val; img.data[i + 1] = val; img.data[i + 2] = val; img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return c;
}
