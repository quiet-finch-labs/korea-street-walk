import test from 'node:test';
import assert from 'node:assert/strict';
import { findSpawn } from '../src/spawn.js';
import { pointInPolygon } from '../src/geo.js';

function box(cx, cy, w, h) {
  return [
    [cx - w / 2, cy - h / 2],
    [cx + w / 2, cy - h / 2],
    [cx + w / 2, cy + h / 2],
    [cx - w / 2, cy + h / 2],
  ];
}

test('findSpawn returns a road point clear of buildings and facing along the street', () => {
  const world = {
    roads: [
      { type: 'residential', width: 7, points: [[-80, 0], [-40, 0], [0, 0], [40, 0], [80, 0]] },
    ],
    buildings: [
      { id: 'n1', outline: box(-30, 18, 20, 20), height: 16 },
      { id: 'n2', outline: box(0, 18, 20, 20), height: 20 },
      { id: 'n3', outline: box(30, 18, 20, 20), height: 12 },
      { id: 's1', outline: box(-25, -18, 20, 20), height: 14 },
      { id: 's2', outline: box(15, -18, 20, 20), height: 24 },
    ],
  };
  const spawn = findSpawn(world);
  assert.ok(Math.abs(spawn.x) <= 80);
  assert.ok(Math.abs(spawn.z) < 1e-9);
  for (const b of world.buildings) {
    assert.equal(pointInPolygon(spawn.x, -spawn.z, b.outline), false);
  }
  // Facing along an east-west street means yaw is ±PI/2.
  assert.ok(Math.abs(Math.abs(spawn.yaw) - Math.PI / 2) < 1e-6);
});

test('findSpawn skips road vertices inside a building and blocked views', () => {
  const world = {
    roads: [
      { type: 'residential', width: 7, points: [[0, 0], [30, 0], [60, 0]] },
    ],
    buildings: [
      // Covers origin and the middle vertex.
      { id: 'b1', outline: box(15, 0, 40, 40), height: 20 },
      // Wall right ahead beyond the last free vertex at x=60 in both directions.
    ],
  };
  const spawn = findSpawn(world);
  assert.ok(Number.isFinite(spawn.x));
  for (const b of world.buildings) {
    assert.equal(pointInPolygon(spawn.x, -spawn.z, b.outline), false);
  }
  assert.ok(spawn.x >= 34, 'should choose the vertex clear of the building');
});

test('findSpawn falls back to center when no roads exist', () => {
  assert.deepEqual(findSpawn({ buildings: [] }), { x: 0, z: 0, yaw: 0 });
  assert.deepEqual(findSpawn({}), { x: 0, z: 0, yaw: 0 });
});

test('findSpawn returns center fallback when every road point is blocked', () => {
  const world = {
    roads: [{ type: 'footway', points: [[0, 0], [10, 0]] }],
    buildings: [],
  };
  assert.deepEqual(findSpawn(world), { x: 0, z: 0, yaw: 0 });
});
