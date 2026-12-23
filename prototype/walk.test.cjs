const { test } = require("node:test");
const assert = require("node:assert/strict");
const { makeWalk } = require("./walk.js");
const scene = require("../data/garden.json");
const doorWidth = scene.landmarks.find(item => item.id === "living-room-door").insideWidth;

test("walk from the living room to the garden and back through the doorway", () => {
  const world = makeWalk(doorWidth);
  const start = world.start();
  const outside = world.move(start, 0, 130);
  assert.equal(world.zone(start), "Living room");
  assert.equal(world.zone(outside), "Garden");
  assert.equal(outside.x, start.x);
  const inside = world.move(outside, 0, -130);
  assert.equal(world.zone(inside), "Living room");
});

test("the wall blocks walking on both sides of the doorway, even in one large move", () => {
  const world = makeWalk(doorWidth);
  for (const x of [-25, doorWidth + 25]) {
    assert.equal(world.zone(world.move({ x, y: -60 }, 0, 180)), "Living room");
    assert.equal(world.zone(world.move({ x, y: 60 }, 0, -180)), "Garden");
  }
});

test("the supplied doorway dimension controls passage", () => {
  const world = makeWalk(doorWidth);
  const nearJamb = { x: doorWidth - 2, y: -50 };
  assert.equal(world.zone(world.move(nearJamb, 0, 110)), "Living room");
  assert.equal(world.zone(world.move({ x: doorWidth / 2, y: -50 }, 0, 110)), "Garden");
});
