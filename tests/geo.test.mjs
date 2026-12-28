import test from 'node:test';
import assert from 'node:assert/strict';
import { createProjection, pointInPolygon } from '../src/geo.js';

const SQUARE = [[-10, -10], [10, -10], [10, 10], [-10, 10]];

test('pointInPolygon detects inside/outside for a simple square', () => {
  assert.equal(pointInPolygon(0, 0, SQUARE), true);
  assert.equal(pointInPolygon(9.9, 9.9, SQUARE), true);
  assert.equal(pointInPolygon(10.5, 0, SQUARE), false);
  assert.equal(pointInPolygon(0, -20, SQUARE), false);
});

test('pointInPolygon handles closed rings and concave notches', () => {
  const closed = [...SQUARE, SQUARE[0]];
  assert.equal(pointInPolygon(0, 0, closed), true);
  const ell = [[0, 0], [10, 0], [10, 10], [5, 10], [5, 5], [0, 5]];
  assert.equal(pointInPolygon(2, 2, ell), true);
  assert.equal(pointInPolygon(7, 7, ell), true);
  assert.equal(pointInPolygon(2, 7, ell), false);
  assert.equal(pointInPolygon(12, 2, ell), false);
});

test('projection round-trips coordinates and preserves scale', () => {
  const p = createProjection(37.5665, 126.978);
  const [x, y] = p.toXY(37.5759, 126.985);
  const [lat, lon] = p.toLatLon(x, y);
  assert.ok(Math.abs(lat - 37.5759) < 1e-9);
  assert.ok(Math.abs(lon - 126.985) < 1e-9);
  const [x2, y2] = p.toXY(37.5759 + 0.001, 126.985 + 0.001);
  assert.ok(Math.abs(y2 - y - 110.54) < 1e-6);
  assert.ok(x2 > x);
});
