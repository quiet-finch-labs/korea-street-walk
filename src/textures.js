// Procedural PBR texture set for Korea Street Walk. Every texture is generated
// on a canvas at startup so the static build stays self-contained: albedo maps,
// height-derived normal maps, and packed ORM maps (R=AO, G=roughness, B=metalness).
import * as THREE from 'three';

const SIZE = 256;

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
      nx /= len;
      ny /= len;
      nz /= len;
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
    ctx.fillStyle = bright ? `rgba(${light},${light},${light},${alpha * rng()})` : `rgba(${dark},${dark},${dark},${alpha * rng()})`;
    ctx.fillRect(x, y, r, r);
  }
}

function makeTexture(canvas, renderer, { srgb = false, repeat = true } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  if (repeat) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
  }
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = Math.min(16, renderer?.capabilities?.getMaxAnisotropy?.() || 1);
  tex.needsUpdate = true;
  return tex;
}

function glassGradient(ca, x, y, w, h, top = '#9cb7cf', mid = '#587792', bottom = '#31485c') {
  const g = ca.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, top);
  g.addColorStop(0.45, mid);
  g.addColorStop(1, bottom);
  ca.fillStyle = g;
  ca.fillRect(x, y, w, h);
}

function drawGlassPane(ca, x, y, w, h, rng) {
  glassGradient(ca, x, y, w, h);
  // Diagonal sky reflection streaks.
  ca.save();
  ca.beginPath();
  ca.rect(x, y, w, h);
  ca.clip();
  ca.globalAlpha = 0.18;
  ca.fillStyle = '#e8f5ff';
  const off = w * (0.15 + rng() * 0.25);
  ca.beginPath();
  ca.moveTo(x + off, y);
  ca.lineTo(x + off + w * 0.22, y);
  ca.lineTo(x + off - w * 0.2, y + h);
  ca.lineTo(x + off - w * 0.42, y + h);
  ca.closePath();
  ca.fill();
  ca.globalAlpha = 0.1;
  ca.fillStyle = '#0c1a27';
  ca.fillRect(x, y + h * 0.68, w, h * 0.32);
  ca.restore();
}

function drawFacadeStyle(style, rng) {
  const ca = makeCanvas().getContext('2d');
  const ch = makeCanvas().getContext('2d');
  const co = makeCanvas().getContext('2d');
  const A = ca.canvas;
  const a = ca;
  const h = ch;
  const o = co;

  if (style === 'office') {
    // Dark metal frame with two large glass panes per tile.
    a.fillStyle = '#4b555e';
    a.fillRect(0, 0, SIZE, SIZE);
    h.fillStyle = '#c8c8c8';
    h.fillRect(0, 0, SIZE, SIZE);
    o.fillStyle = orm(0.42, 0.55);
    o.fillRect(0, 0, SIZE, SIZE);
    const panes = [[14, 14, 112, 226], [130, 14, 112, 226]];
    for (const [x, y, w, ht] of panes) {
      drawGlassPane(a, x, y, w, ht, rng);
      h.fillStyle = '#3a3a3a';
      h.fillRect(x, y, w, ht);
      o.fillStyle = orm(0.07, 0.88);
      o.fillRect(x, y, w, ht);
      // Transom bar
      a.fillStyle = '#4b555e';
      a.fillRect(x, y + ht * 0.32, w, 4);
      o.fillStyle = orm(0.38, 0.6);
      o.fillRect(x, y + ht * 0.32, w, 4);
      h.fillStyle = '#bdbdbd';
      h.fillRect(x, y + ht * 0.32, w, 4);
      // Blinds in some panes
      if (rng() > 0.45) {
        a.fillStyle = 'rgba(225,228,224,0.52)';
        a.fillRect(x, y, w, ht * 0.22 + rng() * 24);
        for (let yy = y + 4; yy < y + ht * 0.3; yy += 7) {
          a.fillStyle = 'rgba(90,100,108,0.28)';
          a.fillRect(x, yy, w, 1.5);
        }
      }
    }
    // Panel edge shadow line
    a.fillStyle = '#313940';
    a.fillRect(0, 0, SIZE, 8);
    a.fillRect(0, SIZE - 10, SIZE, 10);
  } else if (style === 'commercial') {
    a.fillStyle = '#c8bfae';
    a.fillRect(0, 0, SIZE, SIZE);
    h.fillStyle = '#b8b8b8';
    h.fillRect(0, 0, SIZE, SIZE);
    o.fillStyle = orm(0.84, 0);
    o.fillRect(0, 0, SIZE, SIZE);
    // Stone/concrete panel joints.
    a.strokeStyle = 'rgba(88,80,68,0.3)';
    a.lineWidth = 2;
    a.beginPath();
    a.moveTo(0, 18);
    a.lineTo(SIZE, 18);
    a.moveTo(0, SIZE - 26);
    a.lineTo(SIZE, SIZE - 26);
    a.stroke();
    a.fillStyle = '#b2a894';
    a.fillRect(0, SIZE - 14, SIZE, 14);
    h.fillStyle = '#8e8e8e';
    h.fillRect(0, SIZE - 14, SIZE, 4);
    // Two tall windows with bronze frames.
    const wins = [[26, 42, 88, 156], [142, 42, 88, 156]];
    for (const [x, y, w, ht] of wins) {
      a.fillStyle = '#4a4138';
      a.fillRect(x - 6, y - 6, w + 12, ht + 15);
      drawGlassPane(a, x, y, w, ht, rng);
      a.fillStyle = '#4a4138';
      a.fillRect(x + w / 2 - 2, y, 4, ht);
      a.fillRect(x, y + ht * 0.45, w, 3);
      a.fillStyle = '#8d8375';
      a.fillRect(x - 8, y + ht + 6, w + 16, 6);
      h.fillStyle = '#3a3a3a';
      h.fillRect(x, y, w, ht);
      h.fillStyle = '#d0d0d0';
      h.fillRect(x - 6, y - 6, w + 12, 6);
      h.fillRect(x + w / 2 - 2, y, 4, ht);
      o.fillStyle = orm(0.13, 0.6);
      o.fillRect(x, y, w, ht);
    }
  } else if (style === 'apartment') {
    a.fillStyle = '#e7dcc8';
    a.fillRect(0, 0, SIZE, SIZE);
    h.fillStyle = '#b0b0b0';
    h.fillRect(0, 0, SIZE, SIZE);
    o.fillStyle = orm(0.86, 0);
    o.fillRect(0, 0, SIZE, SIZE);
    // Horizontal slab band (balcony floor) and top band.
    a.fillStyle = '#c7b9a1';
    a.fillRect(0, 0, SIZE, 16);
    a.fillRect(0, SIZE - 38, SIZE, 38);
    h.fillStyle = '#dadada';
    h.fillRect(0, 0, SIZE, 10);
    h.fillRect(0, SIZE - 38, SIZE, 8);
    // Window with cream frame, curtains, balcony railing.
    const wx = 52, wy = 36, ww = 152, wh = 138;
    a.fillStyle = '#7b6c5d';
    a.fillRect(wx - 7, wy - 7, ww + 14, wh + 14);
    a.fillStyle = '#f4f1e8';
    a.fillRect(wx - 4, wy - 4, ww + 8, wh + 8);
    drawGlassPane(a, wx, wy, ww, wh, rng);
    // Two casement panes
    a.fillStyle = '#ece8dd';
    a.fillRect(wx + ww / 2 - 3, wy, 6, wh);
    a.fillRect(wx, wy + wh / 2 - 2, ww, 4);
    // Curtain hint
    a.fillStyle = 'rgba(243,238,226,0.42)';
    a.fillRect(wx, wy, ww * 0.26, wh);
    a.fillRect(wx + ww * 0.74, wy, ww * 0.26, wh);
    a.fillStyle = 'rgba(130,117,104,0.25)';
    for (let i = 0; i < 4; i++) a.fillRect(wx + 6 + i * 15, wy, 3, wh);
    // Railing bars over the slab
    a.fillStyle = '#827768';
    a.fillRect(10, SIZE - 56, SIZE - 20, 4);
    for (let x = 18; x < SIZE - 12; x += 18) a.fillRect(x, SIZE - 56, 2.5, 52);
    h.fillStyle = '#3e3e3e';
    h.fillRect(wx, wy, ww, wh);
    h.fillStyle = '#e0e0e0';
    h.fillRect(wx - 7, wy - 7, ww + 14, 7);
    h.fillRect(wx + ww / 2 - 3, wy, 6, wh);
    h.fillRect(wx - 7, wy - 7, 7, wh + 14);
    h.fillRect(wx + ww, wy - 7, 7, wh + 14);
    o.fillStyle = orm(0.12, 0.5);
    o.fillRect(wx, wy, ww, wh);
  } else if (style === 'house') {
    a.fillStyle = '#d8b697';
    a.fillRect(0, 0, SIZE, SIZE);
    h.fillStyle = '#b4b4b4';
    h.fillRect(0, 0, SIZE, SIZE);
    o.fillStyle = orm(0.9, 0);
    o.fillRect(0, 0, SIZE, SIZE);
    // Subtle stucco texture blotches
    for (let i = 0; i < 26; i++) {
      const x = rng() * SIZE;
      const y = rng() * SIZE;
      const r = 10 + rng() * 36;
      a.fillStyle = rng() > 0.5 ? 'rgba(255,245,230,0.12)' : 'rgba(110,75,50,0.08)';
      a.beginPath();
      a.arc(x, y, r, 0, Math.PI * 2);
      a.fill();
      h.fillStyle = 'rgba(255,255,255,0.06)';
      h.beginPath();
      h.arc(x, y, r, 0, Math.PI * 2);
      h.fill();
    }
    // Brick corner quoins / plaster band
    a.fillStyle = '#c09c7e';
    a.fillRect(0, 0, 10, SIZE);
    a.fillRect(SIZE - 10, 0, 10, SIZE);
    a.fillStyle = '#b8ac9b';
    a.fillRect(0, SIZE - 18, SIZE, 18);
    // Small house window
    const wx = 76, wy = 42, ww = 104, wh = 138;
    a.fillStyle = '#6a5444';
    a.fillRect(wx - 9, wy - 9, ww + 18, wh + 20);
    a.fillStyle = '#f1ede3';
    a.fillRect(wx - 5, wy - 5, ww + 10, wh + 10);
    drawGlassPane(a, wx, wy, ww, wh, rng);
    a.fillStyle = '#f1ede3';
    a.fillRect(wx + ww / 2 - 3, wy, 6, wh);
    a.fillRect(wx, wy + wh * 0.4, ww, 4);
    // Curtains
    a.fillStyle = 'rgba(244,232,210,0.55)';
    a.fillRect(wx + 4, wy, 26, wh);
    a.fillRect(wx + ww - 30, wy, 26, wh);
    a.fillStyle = '#8b725e';
    a.fillRect(wx - 14, wy + wh + 10, ww + 28, 7);
    h.fillStyle = '#3c3c3c';
    h.fillRect(wx, wy, ww, wh);
    h.fillStyle = '#e2e2e2';
    h.fillRect(wx - 9, wy - 9, ww + 18, 9);
    h.fillRect(wx - 9, wy - 9, 9, wh + 18);
    h.fillRect(wx + ww, wy - 9, 9, wh + 18);
    h.fillRect(wx + ww / 2 - 3, wy, 6, wh);
    o.fillStyle = orm(0.16, 0.35);
    o.fillRect(wx, wy, ww, wh);
  } else if (style === 'hanok') {
    // White plaster panel between wooden posts with lattice doors.
    a.fillStyle = '#e8dfcf';
    a.fillRect(0, 0, SIZE, SIZE);
    h.fillStyle = '#b6b6b6';
    h.fillRect(0, 0, SIZE, SIZE);
    o.fillStyle = orm(0.9, 0);
    o.fillRect(0, 0, SIZE, SIZE);
    // Timber posts and beams
    a.fillStyle = '#5b3c2a';
    a.fillRect(0, 0, 18, SIZE);
    a.fillRect(SIZE - 18, 0, 18, SIZE);
    a.fillStyle = '#6b4630';
    a.fillRect(0, 0, SIZE, 16);
    a.fillRect(0, SIZE - 20, SIZE, 20);
    h.fillStyle = '#e0e0e0';
    h.fillRect(0, 0, 18, SIZE);
    h.fillRect(SIZE - 18, 0, 18, SIZE);
    h.fillStyle = '#7c7c7c';
    h.fillRect(0, 0, SIZE, 16);
    o.fillStyle = orm(0.62, 0.02);
    o.fillRect(0, 0, 18, SIZE);
    o.fillRect(SIZE - 18, 0, 18, SIZE);
    // Lattice door panels
    const dx = 26, dy = 24, dw = 204, dh = 200;
    a.fillStyle = '#5b3c2a';
    a.fillRect(dx, dy, dw, dh);
    a.fillStyle = '#f2eadb';
    a.fillRect(dx + 6, dy + 6, dw - 12, dh - 12);
    // Wood lattice grid
    a.strokeStyle = '#60412c';
    a.lineWidth = 4;
    for (let x = dx + 6; x <= dx + dw - 6; x += 26) {
      a.beginPath(); a.moveTo(x, dy + 6); a.lineTo(x, dy + dh - 6); a.stroke();
    }
    for (let y = dy + 6; y <= dy + dh - 6; y += 25) {
      a.beginPath(); a.moveTo(dx + 6, y); a.lineTo(dx + dw - 6, y); a.stroke();
    }
    a.fillStyle = '#5b3c2a';
    a.fillRect(dx + dw / 2 - 4, dy, 8, dh);
    h.fillStyle = '#4f4f4f';
    h.fillRect(dx + 6, dy + 6, dw - 12, dh - 12);
    h.fillStyle = '#d2d2d2';
    for (let x = dx + 6; x <= dx + dw - 6; x += 26) h.fillRect(x - 2, dy + 6, 5, dh - 12);
    for (let y = dy + 6; y <= dy + dh - 6; y += 25) h.fillRect(dx + 6, y - 2, dw - 12, 5);
    o.fillStyle = orm(0.55, 0);
    o.fillRect(dx, dy, dw, dh);
    o.fillStyle = orm(0.92, 0);
    o.fillRect(dx + 8, dy + 8, dw - 16, dh - 16);
  } else if (style === 'church') {
    // Pale stone blocks with a tall arched window.
    a.fillStyle = '#bfb9ad';
    a.fillRect(0, 0, SIZE, SIZE);
    h.fillStyle = '#b0b0b0';
    h.fillRect(0, 0, SIZE, SIZE);
    o.fillStyle = orm(0.88, 0);
    o.fillRect(0, 0, SIZE, SIZE);
    a.strokeStyle = 'rgba(92,86,76,0.38)';
    a.lineWidth = 2;
    for (let y = 0; y < SIZE; y += 32) {
      a.beginPath(); a.moveTo(0, y); a.lineTo(SIZE, y); a.stroke();
      const offset = (y / 32) % 2 ? 32 : 0;
      for (let x = offset; x < SIZE; x += 64) {
        a.beginPath(); a.moveTo(x, y); a.lineTo(x, y + 32); a.stroke();
      }
      h.fillStyle = 'rgba(90,90,90,0.5)';
      h.fillRect(0, y, SIZE, 2);
    }
    // Arch window
    const wx = 90, ww = 76, wy = 40, wh = 190;
    const drawArch = (ctx, inset = 0) => {
      ctx.beginPath();
      ctx.moveTo(wx - inset, wy + wh);
      ctx.lineTo(wx - inset, wy + ww / 2);
      ctx.arc(wx + ww / 2, wy + ww / 2, ww / 2 + inset, Math.PI, 0);
      ctx.lineTo(wx + ww + inset, wy + wh);
      ctx.closePath();
    };
    a.fillStyle = '#6f675b';
    drawArch(a, 8); a.fill();
    h.fillStyle = '#dedede';
    drawArch(h, 8); h.fill();
    const grad = a.createLinearGradient(wx, wy, wx, wy + wh);
    grad.addColorStop(0, '#6d8fb0');
    grad.addColorStop(0.5, '#4a6582');
    grad.addColorStop(1, '#8a5560');
    a.fillStyle = grad;
    drawArch(a, 0); a.fill();
    a.strokeStyle = '#5f574b';
    a.lineWidth = 4;
    a.beginPath();
    a.moveTo(wx + ww / 2, wy + 2);
    a.lineTo(wx + ww / 2, wy + wh);
    a.moveTo(wx, wy + 96);
    a.lineTo(wx + ww, wy + 96);
    a.stroke();
    h.fillStyle = '#3c3c3c';
    drawArch(h, 0); h.fill();
    o.fillStyle = orm(0.14, 0.45);
    drawArch(o, 0); o.fill();
  } else if (style === 'school') {
    a.fillStyle = '#ddd7ca';
    a.fillRect(0, 0, SIZE, SIZE);
    h.fillStyle = '#b4b4b4';
    h.fillRect(0, 0, SIZE, SIZE);
    o.fillStyle = orm(0.86, 0);
    o.fillRect(0, 0, SIZE, SIZE);
    a.fillStyle = '#c8c1b3';
    a.fillRect(0, 0, SIZE, 20);
    a.fillRect(0, SIZE - 18, SIZE, 18);
    const wx = 12, wy = 54, ww = 232, wh = 128;
    a.fillStyle = '#4e565b';
    a.fillRect(wx - 6, wy - 6, ww + 12, wh + 12);
    drawGlassPane(a, wx, wy, ww, wh, rng);
    a.fillStyle = '#4e565b';
    for (let x = wx + ww / 3; x < wx + ww - 10; x += ww / 3) {
      a.fillRect(x - 2, wy, 4, wh);
    }
    a.fillRect(wx, wy + wh / 2 - 2, ww, 4);
    h.fillStyle = '#3a3a3a';
    h.fillRect(wx, wy, ww, wh);
    h.fillStyle = '#e0e0e0';
    h.fillRect(wx - 6, wy - 6, ww + 12, 6);
    o.fillStyle = orm(0.15, 0.5);
    o.fillRect(wx, wy, ww, wh);
  } else {
    // industrial: corrugated metal with a ribbon of small windows.
    a.fillStyle = '#9aa2a8';
    a.fillRect(0, 0, SIZE, SIZE);
    h.fillStyle = '#b6b6b6';
    h.fillRect(0, 0, SIZE, SIZE);
    o.fillStyle = orm(0.48, 0.48);
    o.fillRect(0, 0, SIZE, SIZE);
    for (let x = 0; x < SIZE; x += 16) {
      a.fillStyle = 'rgba(255,255,255,0.12)';
      a.fillRect(x, 0, 6, SIZE);
      a.fillStyle = 'rgba(30,36,40,0.16)';
      a.fillRect(x + 10, 0, 5, SIZE);
      h.fillStyle = '#e2e2e2';
      h.fillRect(x, 0, 6, SIZE);
      h.fillStyle = '#868686';
      h.fillRect(x + 10, 0, 5, SIZE);
    }
    const wx = 26, wy = 46, ww = 204, wh = 54;
    a.fillStyle = '#3f484e';
    a.fillRect(wx - 5, wy - 5, ww + 10, wh + 10);
    drawGlassPane(a, wx, wy, ww, wh, rng);
    a.fillStyle = '#3f484e';
    for (let x = wx + ww / 4; x < wx + ww - 4; x += ww / 4) a.fillRect(x - 2, wy, 4, wh);
    h.fillStyle = '#3a3a3a';
    h.fillRect(wx, wy, ww, wh);
    o.fillStyle = orm(0.18, 0.42);
    o.fillRect(wx, wy, ww, wh);
    a.fillStyle = '#7b8287';
    a.fillRect(0, SIZE - 20, SIZE, 20);
    h.fillStyle = '#999999';
    h.fillRect(0, SIZE - 20, SIZE, 20);
  }

  // Subtle micro variation across the albedo so large walls do not look flat.
  speckle(a, SIZE, SIZE, rng, 420, 0.05);
  return { albedo: A, height: ch.canvas, orm: co.canvas };
}

function createStorefront(variant) {
  const rng = makeRng(700 + variant * 37);
  const ca = makeCanvas().getContext('2d');
  const ch = makeCanvas().getContext('2d');
  const co = makeCanvas().getContext('2d');
  const a = ca, h = ch, o = co;
  const signColors = ['#7a3b33', '#2b4c67', '#315b4c', '#694a2e'];
  const wallColors = ['#d1c6b4', '#c6c9c6', '#d6cdbd', '#bcb3a4'];
  const sign = signColors[variant % signColors.length];
  const wall = wallColors[variant % wallColors.length];

  a.fillStyle = wall;
  a.fillRect(0, 0, SIZE, SIZE);
  h.fillStyle = '#b0b0b0';
  h.fillRect(0, 0, SIZE, SIZE);
  o.fillStyle = orm(0.86, 0);
  o.fillRect(0, 0, SIZE, SIZE);

  // Signboard band
  a.fillStyle = sign;
  a.fillRect(0, 0, SIZE, 46);
  a.fillStyle = 'rgba(255,248,236,0.9)';
  const textBlocks = variant % 2 ? [5, 6, 4, 5] : [4, 5, 6, 4];
  let tx = 22;
  for (const count of textBlocks) {
    for (let k = 0; k < count; k++) {
      a.fillRect(tx, 14, 12, 18);
      tx += 17;
    }
    tx += 10;
  }
  a.fillStyle = 'rgba(30,20,16,0.35)';
  a.fillRect(0, 44, SIZE, 4);
  h.fillStyle = '#ababab';
  h.fillRect(0, 0, SIZE, 46);
  h.fillStyle = '#5b5b5b';
  h.fillRect(0, 44, SIZE, 4);

  // Shop window
  const wx = 16, wy = 66, ww = 158, wh = 166;
  a.fillStyle = '#353a3d';
  a.fillRect(wx - 5, wy - 5, ww + 10, wh + 10);
  drawGlassPane(a, wx, wy, ww, wh, rng);
  // Display poster blocks and shelves behind the glass
  a.fillStyle = 'rgba(242,226,198,0.75)';
  a.fillRect(wx + 12, wy + 22, 32, 52);
  a.fillStyle = 'rgba(190,97,84,0.75)';
  a.fillRect(wx + 54, wy + 34, 26, 40);
  a.fillStyle = 'rgba(255,255,255,0.25)';
  a.fillRect(wx + 8, wy + 106, ww - 16, 3);
  a.fillRect(wx + 17, wy + 128, ww - 18, 3);
  a.fillStyle = '#353a3d';
  a.fillRect(wx + ww / 2 - 2, wy, 4, wh);
  // Door
  const dx = 188, dy = 66, dw = 54, dh = 190;
  a.fillStyle = '#353a3d';
  a.fillRect(dx - 4, dy - 4, dw + 8, dh + 4);
  drawGlassPane(a, dx, dy + 8, dw - 8, dh - 44, rng);
  a.fillStyle = '#353a3d';
  a.fillRect(dx + 6, dy + dh - 32, dw - 12, 28);
  a.fillStyle = '#c9b27a';
  a.fillRect(dx + dw - 16, dy + dh * 0.5, 4, 20);
  // Awning stripes for one variant
  if (variant % 2 === 0) {
    const ac = ['#a95245', '#3d6785'][variant / 2 % 2];
    for (let x = 0; x < SIZE; x += 32) {
      a.fillStyle = ac;
      a.fillRect(x, 52, 16, 12);
      a.fillStyle = '#f1e8d8';
      a.fillRect(x + 16, 52, 16, 12);
    }
  }
  // Sidewalk bump/curb at bottom
  a.fillStyle = '#857f75';
  a.fillRect(0, SIZE - 14, SIZE, 14);
  h.fillStyle = '#3e3e3e';
  h.fillRect(wx, wy, ww, wh);
  h.fillRect(dx, dy + 8, dw - 8, dh - 44);
  o.fillStyle = orm(0.11, 0.62);
  o.fillRect(wx, wy, ww, wh);
  o.fillRect(dx, dy + 8, dw - 8, dh - 44);

  speckle(a, SIZE, SIZE, rng, 300, 0.05);
  return { albedo: ca.canvas, height: ch.canvas, orm: co.canvas };
}

function createSurface(kind) {
  const rng = makeRng(kind.length * 977 + kind.charCodeAt(0) * 31);
  const ca = makeCanvas().getContext('2d');
  const ch = makeCanvas().getContext('2d');
  const co = makeCanvas().getContext('2d');
  const a = ca, h = ch, o = co;

  if (kind === 'asphalt') {
    a.fillStyle = '#4a4d52'; a.fillRect(0, 0, SIZE, SIZE);
    h.fillStyle = '#808080'; h.fillRect(0, 0, SIZE, SIZE);
    o.fillStyle = orm(0.82, 0); o.fillRect(0, 0, SIZE, SIZE);
    for (let i = 0; i < 9000; i++) {
      const x = rng() * SIZE, y = rng() * SIZE, s = 1 + rng() * 2;
      const v = 45 + rng() * 55;
      a.fillStyle = `rgba(${v},${v},${v + 2},${0.25 + rng() * 0.35})`;
      a.fillRect(x, y, s, s);
      h.fillStyle = `rgba(${Math.round(100 + rng() * 80)},${Math.round(100 + rng() * 80)},${Math.round(100 + rng() * 80)},0.4)`;
      h.fillRect(x, y, s, s);
    }
    // Pothole-free tar seams and cracks
    a.strokeStyle = 'rgba(20,22,24,0.42)'; a.lineWidth = 1.4;
    h.strokeStyle = 'rgba(50,50,50,0.6)'; h.lineWidth = 1.4;
    for (let k = 0; k < 4; k++) {
      let x = rng() * SIZE, y = 0;
      a.beginPath(); h.beginPath(); a.moveTo(x, y); h.moveTo(x, y);
      while (y < SIZE) {
        x += (rng() - 0.5) * 18; y += 12 + rng() * 22;
        a.lineTo(x, y); h.lineTo(x, y);
      }
      a.stroke(); h.stroke();
    }
    for (let i = 0; i < 160; i++) {
      const v = rng() * 40;
      a.fillStyle = `rgba(${v},${v},${v},0.2)`;
      a.beginPath(); a.arc(rng() * SIZE, rng() * SIZE, 2 + rng() * 9, 0, Math.PI * 2); a.fill();
    }
  } else if (kind === 'ground') {
    a.fillStyle = '#c9c4b8'; a.fillRect(0, 0, SIZE, SIZE);
    h.fillStyle = '#aeaEAE'; h.fillRect(0, 0, SIZE, SIZE);
    o.fillStyle = orm(0.88, 0); o.fillRect(0, 0, SIZE, SIZE);
    speckle(a, SIZE, SIZE, rng, 2600, 0.09);
    speckle(h, SIZE, SIZE, rng, 1500, 0.2);
    a.strokeStyle = 'rgba(104,97,86,0.42)'; a.lineWidth = 3;
    h.strokeStyle = 'rgba(80,80,80,0.6)'; h.lineWidth = 3;
    for (let i = 0; i <= SIZE; i += 128) {
      a.beginPath(); a.moveTo(i, 0); a.lineTo(i, SIZE); a.stroke();
      a.beginPath(); a.moveTo(0, i); a.lineTo(SIZE, i); a.stroke();
      h.beginPath(); h.moveTo(i, 0); h.lineTo(i, SIZE); h.stroke();
      h.beginPath(); h.moveTo(0, i); h.lineTo(SIZE, i); h.stroke();
    }
    withStains(a, rng);
  } else if (kind === 'sidewalk') {
    a.fillStyle = '#857f74'; a.fillRect(0, 0, SIZE, SIZE);
    h.fillStyle = '#8a8a8a'; h.fillRect(0, 0, SIZE, SIZE);
    o.fillStyle = orm(0.84, 0); o.fillRect(0, 0, SIZE, SIZE);
    // Larger stone paving slabs with strong grout joints so the pattern survives grazing angles.
    for (let row = 0; row < 4; row++) {
      const offset = row % 2 ? 64 : 0;
      for (let x = -128; x < SIZE + 64; x += 128) {
        const v = 145 + rng() * 70;
        const warm = rng() * 12;
        a.fillStyle = `rgb(${Math.round(v + warm)},${Math.round(v - 2)},${Math.round(v - 14 - warm * 0.4)})`;
        a.fillRect(x + offset + 3, row * 64 + 3, 122, 58);
        h.fillStyle = `rgb(${Math.round(105 + rng() * 90)},${Math.round(105 + rng() * 90)},${Math.round(105 + rng() * 90)})`;
        h.fillRect(x + offset + 3, row * 64 + 3, 122, 58);
        if (rng() > 0.7) {
          a.fillStyle = 'rgba(70,60,48,0.26)';
          a.fillRect(x + offset + 3, row * 64 + 3, 122, 58);
        }
        if (rng() > 0.8) {
          a.fillStyle = 'rgba(250,244,232,0.3)';
          a.fillRect(x + offset + 5, row * 64 + 5, 28, 4);
        }
      }
    }
    // Dark grout grid (drawn after slabs so joints stay crisp)
    a.fillStyle = 'rgba(38,34,28,0.72)';
    for (let y = 0; y < SIZE; y += 64) {
      a.fillRect(0, y, SIZE, 4);
      h.fillStyle = '#242424';
      h.fillRect(0, y, SIZE, 4);
    }
    for (let row = 0; row < 4; row++) {
      const offset = (row % 2 ? 64 : 0);
      a.fillStyle = 'rgba(38,34,28,0.68)';
      for (let x = offset; x < SIZE; x += 128) {
        a.fillRect(x, row * 64, 4, 64);
      }
    }
    speckle(a, SIZE, SIZE, rng, 1200, 0.06);
    withStains(a, rng);
  } else if (kind === 'grass') {
    a.fillStyle = '#688654'; a.fillRect(0, 0, SIZE, SIZE);
    h.fillStyle = '#909090'; h.fillRect(0, 0, SIZE, SIZE);
    o.fillStyle = orm(0.9, 0); o.fillRect(0, 0, SIZE, SIZE);
    for (let i = 0; i < 5200; i++) {
      const x = rng() * SIZE, y = rng() * SIZE;
      const g = 90 + rng() * 80;
      a.fillStyle = `rgba(${g * 0.62},${g},${g * 0.5},${0.25 + rng() * 0.5})`;
      a.fillRect(x, y, 1.4, 3 + rng() * 4);
      h.fillStyle = `rgba(${Math.round(90 + rng() * 120)},${Math.round(90 + rng() * 120)},${Math.round(90 + rng() * 120)},0.5)`;
      h.fillRect(x, y, 1.5, 2.5);
    }
    for (let i = 0; i < 20; i++) {
      a.fillStyle = rng() > 0.5 ? 'rgba(40,64,32,0.16)' : 'rgba(150,176,104,0.15)';
      a.beginPath(); a.arc(rng() * SIZE, rng() * SIZE, 16 + rng() * 42, 0, Math.PI * 2); a.fill();
    }
  } else if (kind === 'roof_flat') {
    a.fillStyle = '#595b57'; a.fillRect(0, 0, SIZE, SIZE);
    h.fillStyle = '#9a9a9a'; h.fillRect(0, 0, SIZE, SIZE);
    o.fillStyle = orm(0.9, 0); o.fillRect(0, 0, SIZE, SIZE);
    for (let i = 0; i < 6500; i++) {
      const v = 55 + rng() * 70;
      a.fillStyle = `rgba(${v},${v},${v - 2},0.42)`;
      const x = rng() * SIZE, y = rng() * SIZE;
      a.fillRect(x, y, 1.5 + rng() * 2, 1.5 + rng() * 2);
      h.fillStyle = `rgba(${Math.round(100 + rng() * 120)},${Math.round(100 + rng() * 120)},${Math.round(100 + rng() * 120)},0.5)`;
      h.fillRect(x, y, 2, 2);
    }
    a.strokeStyle = 'rgba(24,25,24,0.36)'; a.lineWidth = 2;
    for (let i = 0; i <= SIZE; i += 128) {
      a.beginPath(); a.moveTo(i, 0); a.lineTo(i, SIZE); a.stroke();
      a.beginPath(); a.moveTo(0, i); a.lineTo(SIZE, i); a.stroke();
    }
  } else if (kind === 'roof_tile') {
    a.fillStyle = '#393c40'; a.fillRect(0, 0, SIZE, SIZE);
    h.fillStyle = '#8a8a8a'; h.fillRect(0, 0, SIZE, SIZE);
    o.fillStyle = orm(0.68, 0.04); o.fillRect(0, 0, SIZE, SIZE);
    // Korean giwa rows: overlapping dark ceramic tiles.
    for (let row = 0; row < 8; row++) {
      const y = row * 32;
      for (let col = 0; col < 8; col++) {
        const x = col * 32 + (row % 2 ? 16 : 0);
        const base = 44 + rng() * 18;
        const grd = a.createLinearGradient(x, y, x + 32, y);
        grd.addColorStop(0, `rgba(${base},${base + 2},${base + 5},1)`);
        grd.addColorStop(0.5, `rgba(${base + 38},${base + 42},${base + 47},1)`);
        grd.addColorStop(1, `rgba(${base},${base + 2},${base + 5},1)`);
        a.fillStyle = grd;
        a.fillRect(x, y + 2, 31, 29);
        h.fillStyle = `rgb(${Math.round(100 + rng() * 140)},${Math.round(100 + rng() * 140)},${Math.round(100 + rng() * 140)})`;
        h.fillRect(x, y + 2, 31, 29);
      }
      a.fillStyle = 'rgba(16,17,19,0.6)';
      a.fillRect(0, y, SIZE, 3);
      h.fillStyle = '#303030';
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
    // Wave field used as a scrolling normal map.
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
      const normalCanvas = heightToNormalCanvas(h.canvas, 1.5);
      return { normalCanvas };
    }
  }
  const normalCanvas = heightToNormalCanvas(ch.canvas, kind === 'roof_tile' || kind === 'bark' ? 2.6 : 1.6);
  return { albedo: ca.canvas, normalCanvas, orm: co.canvas };
}

function withStains(ctx, rng) {
  for (let i = 0; i < 14; i++) {
    ctx.fillStyle = rng() > 0.5 ? 'rgba(75,66,52,0.1)' : 'rgba(250,246,236,0.12)';
    ctx.beginPath();
    ctx.arc(rng() * SIZE, rng() * SIZE, 14 + rng() * 48, 0, Math.PI * 2);
    ctx.fill();
  }
}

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
    return { map, normalMap, ormMap };
  };

  const styleNames = ['office', 'commercial', 'apartment', 'house', 'hanok', 'church', 'school', 'industrial'];
  const facades = {};
  for (const style of styleNames) {
    const rng = makeRng(style.charCodeAt(0) * 733 + style.length * 59);
    const raw = drawFacadeStyle(style, rng);
    facades[style] = pack(raw);
  }

  const storefronts = [];
  for (let i = 0; i < 4; i++) {
    storefronts.push(pack(createStorefront(i)));
  }

  const surfaces = {};
  for (const kind of ['asphalt', 'ground', 'sidewalk', 'grass', 'roof_flat', 'roof_tile', 'bark', 'metal', 'trim']) {
    const raw = createSurface(kind);
    surfaces[kind] = pack(raw);
  }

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
