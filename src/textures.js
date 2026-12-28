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

function heightToNormalCanvas(heightCanvas, strength = 2.2) {
  const w = heightCanvas.width;
  const h = heightCanvas.height;
  const src = heightCanvas.getContext('2d').getImageData(0, 0, w, h).data;
  const out = makeCanvas(w, h);
  const ctx = out.getContext('2d');
  const image = ctx.createImageData(w, h);
  const at = (x, y) => src[((((y + h) % h) * w + ((x + w) % w)) * 4)];
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const dx = (at(x + 1, y) - at(x - 1, y)) / 255;
      const dy = (at(x, y + 1) - at(x, y - 1)) / 255;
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

  // Height + ORM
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
  o.fillStyle = orm(0.08, 0.65);
  o.fillRect(x, y, w, hgt);
  o.fillStyle = orm(0.46, 0.38);
  o.fillRect(x - fw, y - fw, w + 2 * fw, fw);
  o.fillRect(x - fw, y + hgt, w + 2 * fw, fw);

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
    normalCanvas: heightToNormalCanvas(Hc, strength),
  };
}

// ---------------------------------------------------------------------------
// Storefronts: 4 variants of generic Korean shop fronts (glass, warm interior
// glow, doors, frames). Signboards are separate shared atlas quads in scene.js.
// ---------------------------------------------------------------------------

function drawShopGlass(a, h, o, e, x, y, w, hgt, rng, { warm = true, shelf = true } = {}) {
  a.fillStyle = '#2e3336';
  a.fillRect(x - 5, y - 5, w + 10, hgt + 10);
  const g = a.createLinearGradient(0, y, 0, y + hgt);
  g.addColorStop(0, '#7f9cb4');
  g.addColorStop(0.48, '#4d6a82');
  g.addColorStop(1, '#2c4052');
  a.fillStyle = g;
  a.fillRect(x, y, w, hgt);
  if (warm) {
    const wg = a.createLinearGradient(0, y, 0, y + hgt);
    wg.addColorStop(0, 'rgba(246,214,154,0.78)');
    wg.addColorStop(0.5, 'rgba(205,140,76,0.55)');
    wg.addColorStop(1, 'rgba(78,50,30,0.62)');
    a.fillStyle = wg;
    a.fillRect(x, y, w, hgt);
  }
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
  // Interior shelves / posters / counter
  if (shelf) {
    a.fillStyle = 'rgba(60,38,22,0.42)';
    for (let sy = y + hgt * 0.36; sy < y + hgt - 8; sy += 26) {
      a.fillRect(x + 6, sy, w - 12, 3);
      for (let px = x + 10; px < x + w - 16; px += 14 + rng() * 10) {
        const ph = 8 + rng() * 12;
        const colors = ['rgba(232,196,142,0.75)', 'rgba(196,98,74,0.65)', 'rgba(238,232,218,0.65)', 'rgba(110,146,118,0.6)'];
        a.fillStyle = colors[Math.floor(rng() * colors.length)];
        a.fillRect(px, sy - ph, 8 + rng() * 5, ph);
      }
      a.fillStyle = 'rgba(60,38,22,0.42)';
    }
    a.fillStyle = 'rgba(40,28,20,0.34)';
    a.fillRect(x, y + hgt * 0.82, w, hgt * 0.18);
  }
  // Poster / menu block
  a.fillStyle = 'rgba(246,236,212,0.55)';
  a.fillRect(x + w * 0.1, y + hgt * 0.1, w * 0.2, hgt * 0.22);
  a.fillStyle = 'rgba(196,72,58,0.5)';
  a.fillRect(x + w * 0.12, y + hgt * 0.14, w * 0.16, hgt * 0.06);
  a.restore();
  // Frame bars
  a.strokeStyle = '#2e3336';
  a.lineWidth = 6;
  a.strokeRect(x - 2, y - 2, w + 4, hgt + 4);
  if (w > 90) {
    a.fillStyle = '#2e3336';
    a.fillRect(x + w / 2 - 3, y, 6, hgt);
  }
  // Height / ORM
  h.fillStyle = 'rgb(54,54,54)';
  h.fillRect(x, y, w, hgt);
  h.fillStyle = 'rgb(212,212,212)';
  h.fillRect(x - 5, y - 5, w + 10, 5);
  h.fillRect(x - 5, y - 5, 5, hgt + 10);
  h.fillRect(x + w, y - 5, 5, hgt + 10);
  h.fillRect(x - 5, y + hgt, w + 10, 5);
  h.fillRect(x + w / 2 - 3, y, 6, hgt);
  o.fillStyle = orm(0.09, 0.62);
  o.fillRect(x, y, w, hgt);
  o.fillStyle = orm(0.44, 0.4);
  o.fillRect(x - 5, y - 5, w + 10, 5);
  o.fillRect(x - 5, y - 5, 5, hgt + 10);
  // Emissive warm interior
  if (e) {
    const eg = e.createLinearGradient(0, y, 0, y + hgt);
    eg.addColorStop(0, 'rgba(255,222,164,0.92)');
    eg.addColorStop(0.55, 'rgba(228,158,86,0.55)');
    eg.addColorStop(1, 'rgba(120,74,38,0.2)');
    e.fillStyle = eg;
    e.fillRect(x, y, w, hgt);
    e.fillStyle = 'rgba(40,20,6,0.36)';
    for (let sy = y + hgt * 0.36; sy < y + hgt - 8; sy += 26) {
      e.fillRect(x + 6, sy, w - 12, 3);
    }
    e.fillStyle = 'rgba(18,16,14,0.85)';
    e.fillRect(x - 6, y - 6, 6, hgt + 12);
    e.fillRect(x + w, y - 6, 6, hgt + 12);
    e.fillRect(x + w / 2 - 3, y - 6, 6, hgt + 12);
  }
}

function drawShopDoor(a, h, o, e, x, top, w, rng) {
  const bottom = 236;
  const hgt = bottom - top;
  a.fillStyle = '#2e3336';
  a.fillRect(x - 4, top - 4, w + 8, hgt + 6);
  const glassTop = top + 6;
  const glassH = hgt * 0.62;
  const g = a.createLinearGradient(0, glassTop, 0, glassTop + glassH);
  g.addColorStop(0, '#86a4ba');
  g.addColorStop(0.5, '#506f88');
  g.addColorStop(1, '#34495c');
  a.fillStyle = g;
  a.fillRect(x + 4, glassTop, w - 8, glassH);
  a.fillStyle = 'rgba(240,206,150,0.35)';
  a.fillRect(x + 4, glassTop, w - 8, glassH);
  // Lower door panel
  a.fillStyle = '#4a5054';
  a.fillRect(x + 4, glassTop + glassH + 3, w - 8, hgt - glassH - 12);
  a.fillStyle = 'rgba(255,255,255,0.08)';
  a.fillRect(x + 8, glassTop + glassH + 8, w - 16, 4);
  // Handle
  a.fillStyle = '#c9b27a';
  a.fillRect(x + w - 16, glassTop + glassH * 0.72, 4, 22);
  h.fillStyle = 'rgb(70,70,70)';
  h.fillRect(x + 4, glassTop, w - 8, glassH);
  h.fillStyle = 'rgb(196,196,196)';
  h.fillRect(x - 4, top - 4, w + 8, 5);
  h.fillRect(x - 4, top - 4, 5, hgt + 6);
  o.fillStyle = orm(0.13, 0.5);
  o.fillRect(x + 4, glassTop, w - 8, glassH);
  if (e) {
    e.fillStyle = 'rgba(255,208,140,0.52)';
    e.fillRect(x + 4, glassTop, w - 8, glassH);
  }
}

function createStorefront(variant) {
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

  // Side pilasters
  a.fillStyle = '#d9d4ca';
  a.fillRect(0, 66, 12, 170);
  a.fillRect(SIZE - 12, 66, 12, 170);
  h.fillStyle = 'rgb(196,196,196)';
  h.fillRect(0, 66, 12, 170);
  h.fillRect(SIZE - 12, 66, 12, 170);

  const layouts = [
    { panes: [[16, 78, 140, 150]], door: [174, 84, 62] },
    { panes: [[14, 80, 110, 148], [196, 88, 44, 138]], door: [136, 86, 50] },
    { panes: [[12, 76, 182, 152]], door: [204, 80, 40] },
    { panes: [[14, 82, 88, 146], [168, 84, 72, 146]], door: [112, 86, 44] },
  ];
  const layout = layouts[variant % layouts.length];
  for (const [px, py, pw, ph] of layout.panes) {
    drawShopGlass(a, h, o, e, px, py, pw, ph, rng, {
      warm: variant !== 1 || rng() > 0.3,
      shelf: true,
    });
  }
  drawShopDoor(a, h, o, e, layout.door[0], layout.door[1], layout.door[2], rng);

  if (variant === 1) {
    // Brick plinth band under windows
    a.fillStyle = 'rgba(150,96,78,0.32)';
    a.fillRect(12, 214, 116, 18);
    a.fillStyle = 'rgba(70,50,40,0.35)';
    for (let y = 214; y < 232; y += 6) a.fillRect(12, y, 116, 1.5);
  }
  if (variant === 2) {
    // Hanging small menu board inside big pane
    a.fillStyle = 'rgba(38,32,26,0.55)';
    a.fillRect(36, 92, 36, 48);
    a.fillStyle = 'rgba(238,214,160,0.62)';
    for (let y = 100; y < 136; y += 10) a.fillRect(40, y, 28, 4);
  }

  speckle(a, SIZE, SIZE, rng, 260, 0.045);
  return { albedo: A, height: H, orm: O, emissive: E };
}

// ---------------------------------------------------------------------------
// Korean signage atlases
// ---------------------------------------------------------------------------

const SIGN_WORDS = [
  '카페', '커피', '치킨', '분식', '식당', '미용실', '약국', '편의점',
  '부동산', '노래방', 'PC방', '안경', '휴대폰', '꽃집', '베이커리', '피자',
  '고기', '국밥', '디저트', '세탁', '마트', '헤어샵', '네일', '사진관',
  '문구', '서점', '떡볶이', '순대', '족발', '호프', '맥주', '삼겹살',
  '와인', '스터디카페', '코인노래방', '건강원', '한의원', '치과', '의원', '학원',
  '태권도', '철물', '수선', '당구장', '만화카페', '아이스크림', '과일', '정육',
];
const SIGN_SUBS = ['OPEN', '24H', 'SINCE 2014', 'COFFEE', 'FOOD', 'BEST', 'HONGDAE', 'SHOP', '카페', '영업중'];
const SIGN_BGS = [
  '#c9382c', '#1e4c93', '#e0a72b', '#1f7449', '#dd6526', '#23272c',
  '#f1ede2', '#0f6772', '#bb3a6e', '#58398a', '#74472a', '#2a68ad',
  '#b8432e', '#d8b437', '#2c7557', '#1d2126', '#8c2e2e', '#38507c',
  '#efe8da', '#a83a45', '#e37b24', '#3b7d4f', '#2c4e8a', '#6b2d55',
];
const SIGN_FG_LIGHT = ['#fff7e8', '#fff1c9', '#ffffff', '#ffe14a'];
const SIGN_FG_DARK = ['#1c222a', '#2c2118'];

function hexLuminance(hex) {
  const v = hex.replace('#', '');
  const r = parseInt(v.slice(0, 2), 16);
  const g = parseInt(v.slice(2, 4), 16);
  const b = parseInt(v.slice(4, 6), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
}

function fitFontSize(ctx, text, maxWidth, base, min, weight = '900') {
  let size = base;
  while (size > min) {
    ctx.font = `${weight} ${size}px ${KOREAN_FONT_STACK}`;
    if (ctx.measureText(text).width <= maxWidth) break;
    size -= 2;
  }
  return size;
}

function drawSignBoard(ctx, x, y, w, hgt, spec, vertical) {
  const bg = spec.bg;
  const darkBg = hexLuminance(bg) > 0.62;
  const fg = spec.fg || (darkBg ? SIGN_FG_DARK[0] : SIGN_FG_LIGHT[0]);
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, hgt);
  ctx.clip();
  ctx.fillStyle = bg;
  ctx.fillRect(x, y, w, hgt);
  const grad = ctx.createLinearGradient(0, y, 0, y + hgt);
  grad.addColorStop(0, 'rgba(255,255,255,0.16)');
  grad.addColorStop(0.45, 'rgba(255,255,255,0)');
  grad.addColorStop(1, 'rgba(0,0,0,0.22)');
  ctx.fillStyle = grad;
  ctx.fillRect(x, y, w, hgt);
  // Border / frame
  ctx.strokeStyle = spec.border || (darkBg ? 'rgba(30,30,30,0.55)' : 'rgba(255,250,240,0.72)');
  ctx.lineWidth = Math.max(2, hgt * 0.03);
  ctx.strokeRect(x + 4, y + 4, w - 8, hgt - 8);
  if (spec.accent) {
    ctx.fillStyle = spec.accent;
    if (!vertical) ctx.fillRect(x + 8, y + hgt * 0.18, 8, hgt * 0.64);
    else ctx.fillRect(x + 8, y + 8, w - 16, 6);
  }
  ctx.fillStyle = fg;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  if (!vertical) {
    const word = spec.word;
    const fs = fitFontSize(ctx, word, w * 0.78, hgt * 0.52, 20, '900');
    ctx.font = `900 ${fs}px ${KOREAN_FONT_STACK}`;
    ctx.shadowColor = 'rgba(0,0,0,0.28)';
    ctx.shadowBlur = 2;
    ctx.shadowOffsetY = 2;
    ctx.fillText(word, x + w * (spec.accent ? 0.54 : 0.5), y + hgt * (spec.sub ? 0.44 : 0.5));
    ctx.shadowColor = 'transparent';
    if (spec.sub) {
      ctx.globalAlpha = 0.88;
      ctx.font = `700 ${Math.max(12, hgt * 0.16)}px ${KOREAN_FONT_STACK}`;
      ctx.fillText(spec.sub, x + w * 0.54, y + hgt * 0.83);
      ctx.globalAlpha = 1;
    }
  } else {
    const chars = [...String(spec.word)].slice(0, 4);
    const n = Math.max(chars.length, 1);
    const avail = hgt - 26;
    const fs = Math.min(w * 0.7, avail / n * 0.86);
    ctx.font = `900 ${fs}px ${KOREAN_FONT_STACK}`;
    const startY = y + hgt / 2 - ((n - 1) * fs * 1.03) / 2;
    for (let i = 0; i < n; i++) {
      ctx.fillText(chars[i], x + w / 2, startY + i * fs * 1.03);
    }
  }
  // Subtle weathering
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
  const word = overrideWord ?? SIGN_WORDS[i % SIGN_WORDS.length];
  const bg = SIGN_BGS[(i * 7 + (vertical ? 5 : 0)) % SIGN_BGS.length];
  const darkBg = hexLuminance(bg) > 0.62;
  return {
    word,
    bg,
    fg: darkBg ? SIGN_FG_DARK[i % SIGN_FG_DARK.length] : SIGN_FG_LIGHT[i % SIGN_FG_LIGHT.length],
    sub: vertical ? '' : SIGN_SUBS[(i * 3) % SIGN_SUBS.length],
    accent: i % 4 === 0 ? (darkBg ? '#3a2b20' : '#ffe14a') : null,
    style: i % 3,
  };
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
    const spec = signSpecForIndex(i + (vertical ? 3 : 0), vertical);
    drawSignBoard(ctx, col * cw, row * ch, cw, ch, spec, vertical);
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
    const spec = signSpecForIndex(i + 11, false, list[i]);
    // Keep secondary subline short and neutral for real POI names.
    spec.sub = i % 3 === 0 ? 'OPEN' : i % 3 === 1 ? '' : 'SINCE';
    drawSignBoard(ctx, col * cw, row * ch, cw, ch, spec, false);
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
