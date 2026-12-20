'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');

const ROOT = join(__dirname, '..');
function readRepo(rel) { return readFileSync(join(ROOT, rel), 'utf8'); }

function load(id) {
  const context = vm.createContext({ window: {}, console });
  function run(src) {
    const file = src.split('?')[0];
    vm.runInContext(readRepo(file), context, { filename: file });
  }
  ['engine/core.js', 'engine/world.js', 'engine/composer.js', 'worlds/manifest.js'].forEach(run);
  const pc = context.window.PixelCity;
  pc.getManifestEntry(id).scripts.forEach(run);
  pc.activeWorld = pc.Worlds[id];
  return pc;
}

const manifestContext = vm.createContext({ window: {}, console });
vm.runInContext(readRepo('engine/core.js'), manifestContext, { filename: 'engine/core.js' });
vm.runInContext(readRepo('worlds/manifest.js'), manifestContext, { filename: 'worlds/manifest.js' });
const worldIds = manifestContext.window.PixelCity.Manifest.map(entry => entry.id);

for (const id of worldIds) {
  test(`${id} satisfies the full world contract`, () => {
    const pc = load(id);
    const world = pc.activeWorld;
    const cfg = world.config;
    const col = pc.CollisionSystem;
    const mu = pc.MathUtils;
    assert.equal(cfg.width, 1280);
    assert.equal(cfg.height, 720);
    assert.ok(cfg.spawn && col.isPointWalkable(cfg.spawn.x, cfg.spawn.y), 'spawn must be walkable');
    assert.ok(Array.isArray(cfg.landmarks) && cfg.landmarks.length >= 12, 'expected at least 12 landmarks');
    assert.equal(new Set(cfg.landmarks.map(landmark => landmark.id)).size, cfg.landmarks.length);
    for (const landmark of cfg.landmarks) {
      let reachable = col.isPointWalkable(landmark.x, landmark.y);
      if (!reachable && landmark.radius > 0) {
        const radius = Math.max(4, landmark.radius - 4);
        for (let i = 0; i < 16 && !reachable; i++) {
          const angle = (i / 16) * Math.PI * 2;
          reachable = col.isPointWalkable(
            landmark.x + Math.cos(angle) * radius,
            landmark.y + Math.sin(angle) * radius
          );
        }
      }
      assert.equal(reachable, true, `unreachable landmark ${landmark.id}`);
    }
    assert.ok(Array.isArray(cfg.npcSpawns) && cfg.npcSpawns.length > 0, 'expected NPC spawns');
    for (const npc of cfg.npcSpawns) {
      assert.ok(Number.isFinite(npc.x) && Number.isFinite(npc.y), `invalid NPC coordinates ${npc.id}`);
      assert.ok(npc.x >= 0 && npc.x <= cfg.width && npc.y >= 0 && npc.y <= cfg.height, `NPC outside map ${npc.id}`);
      for (const collider of cfg.colliders || []) {
        assert.equal(
          mu.aabbOverlap(npc.x - 4, npc.y - 3, 8, 6, collider.x, collider.y, collider.w, collider.h),
          false,
          `NPC ${npc.id} overlaps ${collider.id || 'collider'}`
        );
      }
    }
  });
}
