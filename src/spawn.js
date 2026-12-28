// Pick a walk spawn point: a clear road vertex near the center with an open
// view down the street and buildings lining both sides.
import { pointInPolygon } from './geo.js';

export function findSpawn(world) {
  const buildings = world?.buildings || [];
  const boxes = [];
  for (const bld of buildings) {
    const ring = bld?.outline;
    if (!ring || ring.length < 3) continue;
    let minE = Infinity, maxE = -Infinity, minN = Infinity, maxN = -Infinity;
    let ok = true;
    for (const pt of ring) {
      const e = pt?.[0], n = pt?.[1];
      if (!Number.isFinite(e) || !Number.isFinite(n)) { ok = false; break; }
      if (e < minE) minE = e;
      if (e > maxE) maxE = e;
      if (n < minN) minN = n;
      if (n > maxN) maxN = n;
    }
    if (!ok) continue;
    boxes.push({ minE, maxE, minN, maxN, outline: ring });
  }

  const insideBuilding = (e, n) => {
    for (const box of boxes) {
      if (e < box.minE || e > box.maxE || n < box.minN || n > box.maxN) continue;
      if (pointInPolygon(e, n, box.outline)) return true;
    }
    return false;
  };
  const clearAround = (e, n, radius = 3.2) => {
    if (insideBuilding(e, n)) return false;
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4;
      if (insideBuilding(e + Math.cos(a) * radius, n + Math.sin(a) * radius)) return false;
    }
    return true;
  };
  const viewClear = (e, n, yaw) => {
    const fx = -Math.sin(yaw);
    const fn = Math.cos(yaw);
    for (const dist of [4, 8, 14, 24]) {
      if (insideBuilding(e + fx * dist, n + fn * dist)) return false;
    }
    return true;
  };

  const centroids = [];
  for (const bld of buildings) {
    const ring = bld?.outline;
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

  const skipTypes = new Set(['footway', 'steps', 'path', 'cycleway']);
  let best = null;
  for (const road of world?.roads || []) {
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
