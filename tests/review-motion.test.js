'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const vm = require('node:vm');
const probe = fs.readFileSync(require.resolve('../tools/review-motion.js'), 'utf8');

function run(draw, npc = null) {
  const ctx = {
    transform(a, b, c, d) { this.matrix = {a, b, c, d}; },
    getTransform() { return this.matrix; },
    drawImage() {}
  };
  const window = {__stepFrame() { draw(ctx); }};
  const PixelCity = {
    Renderer: {bufferCtx: ctx},
    CollisionSystem: {isPointWalkable: () => true},
    EntityPool: {npcs: npc ? [npc] : []}
  };
  vm.runInNewContext(probe, {window, PixelCity})();
  return window.reviewUntil(25).join();
}

test('motion QA permits rigid turns and mirrors but rejects shear and stretched sprites', () => {
  assert.equal(run(c => c.transform(0, -0.7, -0.7, 0)), '');
  assert.match(run(c => c.transform(1, 0.25, 0, 1)), /shear/);
  assert.match(run(c => c.transform(0.5, 0, 0, 1)), /scale/);
  assert.match(run(c => c.drawImage({}, 0, 0, 80, 40, 0, 0, 32, 40)), /Stretched/);
});

test('motion QA distinguishes a stalled route from an intentional pause', () => {
  const npc = {x: 10, y: 0, speed: 5, waypoints: [{}, {}], waitTimer: 0};
  assert.match(run(() => {}, npc), /stalled/);
  assert.equal(run(() => {}, {...npc, waitTimer: 30}), '');
});
