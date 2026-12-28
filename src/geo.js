// Shared geography helpers. Coordinates are (lat, lon); projected XY is
// [east meters, north meters] relative to the chosen center.
const M_PER_DEG_LAT = 110540;
const M_PER_DEG_LON_EQUATOR = 111320;

export function createProjection(lat0, lon0) {
  const cos = Math.cos((lat0 * Math.PI) / 180);
  const kx = M_PER_DEG_LON_EQUATOR * cos;
  const ky = M_PER_DEG_LAT;
  return {
    lat0,
    lon0,
    toXY(lat, lon) {
      return [(lon - lon0) * kx, (lat - lat0) * ky];
    },
    toLatLon(x, y) {
      return [lat0 + y / ky, lon0 + x / kx];
    },
  };
}

// Point-in-polygon (even-odd). ring: [[x,y], ...], open or closed.
export function pointInPolygon(x, y, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][0], yi = ring[i][1];
    const xj = ring[j][0], yj = ring[j][1];
    if (((yi > y) !== (yj > y)) &&
        (x < (xj - xi) * (y - yi) / (yj - yi) + xi)) {
      inside = !inside;
    }
  }
  return inside;
}
