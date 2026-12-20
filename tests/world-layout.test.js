'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');

function load(id) {
  const context = vm.createContext({ window: {} });
  function run(src) {
    const file = src.split('?')[0];
    vm.runInContext(readFileSync(join(__dirname, '..', file), 'utf8'), context, { filename: file });
  }
  ['engine/core.js', 'engine/world.js', 'engine/composer.js', 'worlds/manifest.js'].forEach(run);
  const pc = context.window.PixelCity;
  pc.getManifestEntry(id).scripts.forEach(run);
  pc.activeWorld = pc.Worlds[id];
  return pc;
}

// Check connected paths, not just isolated walkable landmark coordinates.
// The 2px grid is finer than the player's 8x6 foot box.
function flood(cfg, collision) {
  const width = cfg.width / 2;
  const seen = new Uint8Array(width * cfg.height / 2);
  const queue = [];
  function visit(x, y) {
    const index = y / 2 * width + x / 2;
    if (seen[index] || !collision.isPointWalkable(x, y)) return;
    seen[index] = 1;
    queue.push(index);
  }
  visit(cfg.spawn.x & ~1, cfg.spawn.y & ~1);
  for (let head = 0; head < queue.length; head++) {
    const x = 2 * (queue[head] % width), y = 2 * Math.floor(queue[head] / width);
    visit(x + 2, y);
    visit(x - 2, y);
    visit(x, y + 2);
    visit(x, y - 2);
  }
  return (x, y) => seen[Math.floor(y / 2) * width + Math.floor(x / 2)];
}

for (const id of ['mont-saint-michel', 'machu-picchu', 'rovaniemi', 'zermatt', 'salzburg', 'mexico-city', 'ibiza', 'berlin', 'ho-chi-minh', 'shanghai', 'new-york', 'kyoto', 'sydney', 'istanbul', 'rio', 'paris', 'london', 'cairo', 'singapore']) {
  test(id + ' has connected stories and clear NPC paths', () => {
    const pc = load(id);
    const cfg = pc.activeWorld.config;
    const col = pc.CollisionSystem;
    assert.ok(col.isPointWalkable(cfg.spawn.x, cfg.spawn.y));
    const connected = flood(cfg, col);
    assert.ok(cfg.landmarks.length >= 6, 'expected at least 6 landmarks');
    assert.equal(new Set(cfg.landmarks.map(lm => lm.id)).size, cfg.landmarks.length);
    for (const lm of cfg.landmarks) {
      assert.ok(connected(lm.x, lm.y) && col.isPointWalkable(lm.x, lm.y), lm.name);
      assert.equal(lm.pages.length, 2);
    }
    const blocked = [];
    for (const npc of cfg.npcSpawns) {
      let prev = npc;
      for (const pt of [npc, ...npc.waypoints]) {
        const dx = pt.x - prev.x, dy = pt.y - prev.y;
        const steps = Math.max(1, Math.ceil(Math.hypot(dx, dy)));
        for (let i = 0; i <= steps; i++) {
          const x = Math.round(prev.x + dx * i / steps);
          const y = Math.round(prev.y + dy * i / steps);
          if (!col.isPointWalkable(x, y)) {
            blocked.push([npc.id, x, y]);
            break;
          }
        }
        prev = pt;
      }
    }
    assert.deepEqual(blocked, []);
  });
}
