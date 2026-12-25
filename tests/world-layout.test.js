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

// Check connected paths from spawn on a 2px grid (finer than the 8x6 foot box).
function flood(cfg, collision) {
  const width = cfg.width / 2;
  const height = cfg.height / 2;
  const seen = new Uint8Array(width * height);
  const queue = [];
  function visit(x, y) {
    if (x < 0 || y < 0 || x >= cfg.width || y >= cfg.height) return;
    const index = (y / 2) * width + (x / 2);
    if (seen[index] || !collision.isPointWalkable(x, y)) return;
    seen[index] = 1;
    queue.push(index);
  }
  visit(cfg.spawn.x & ~1, cfg.spawn.y & ~1);
  for (let head = 0; head < queue.length; head++) {
    const x = 2 * (queue[head] % width);
    const y = 2 * Math.floor(queue[head] / width);
    visit(x + 2, y);
    visit(x - 2, y);
    visit(x, y + 2);
    visit(x, y - 2);
  }
  return (x, y) => {
    const gx = Math.floor(x / 2);
    const gy = Math.floor(y / 2);
    if (gx < 0 || gy < 0 || gx >= width || gy >= height) return false;
    return seen[gy * width + gx] === 1;
  };
}

const manifestContext = vm.createContext({ window: {}, console });
vm.runInContext(readRepo('engine/core.js'), manifestContext, { filename: 'engine/core.js' });
vm.runInContext(readRepo('worlds/manifest.js'), manifestContext, { filename: 'worlds/manifest.js' });
const worldIds = manifestContext.window.PixelCity.Manifest.map(entry => entry.id);

for (const id of worldIds) {
  test(`${id} has connected stories, valid skins/colliders, and clear looping NPC paths`, () => {
    const pc = load(id);
    const cfg = pc.activeWorld.config;
    const col = pc.CollisionSystem;
    assert.ok(cfg.spawn && col.isPointWalkable(cfg.spawn.x, cfg.spawn.y), `${id}: spawn must be walkable`);

    for (const c of cfg.colliders || []) {
      assert.ok(
        Number.isFinite(c.x) && Number.isFinite(c.y) && Number.isFinite(c.w) && Number.isFinite(c.h) && c.w > 0 && c.h > 0,
        `${id}: invalid collider ${c.id || c.label || 'unnamed'}`
      );
    }

    const connected = flood(cfg, col);
    assert.ok(Array.isArray(cfg.landmarks) && cfg.landmarks.length >= 6, `${id}: expected at least 6 landmarks`);
    assert.equal(new Set(cfg.landmarks.map(lm => lm.id)).size, cfg.landmarks.length, `${id}: duplicate landmark id`);
    for (const lm of cfg.landmarks) {
      let reachable = connected(lm.x, lm.y) && col.isPointWalkable(lm.x, lm.y);
      if (!reachable && lm.radius > 0) {
        const radius = Math.max(4, lm.radius - 4);
        for (let a = 0; a < 16 && !reachable; a++) {
          const angle = (a / 16) * Math.PI * 2;
          const px = lm.x + Math.cos(angle) * radius;
          const py = lm.y + Math.sin(angle) * radius;
          if (connected(px, py) && col.isPointWalkable(px, py)) reachable = true;
        }
      }
      assert.equal(reachable, true, `${id}: unreachable landmark ${lm.id} (${lm.x},${lm.y})`);
      assert.ok(Array.isArray(lm.pages) && lm.pages.length === 2, `${id}: landmark ${lm.id} must have 2 pages`);
      for (const page of lm.pages) {
        assert.ok(typeof page === 'string' && page.trim().length > 0, `${id}: empty page in ${lm.id}`);
      }
    }

    const maxSkin = 9 + (Array.isArray(cfg.extraSkins) ? cfg.extraSkins.length : 0);
    const blocked = [];
    for (const npc of cfg.npcSpawns || []) {
      assert.ok(
        Number.isInteger(npc.skin) && npc.skin >= 0 && npc.skin < maxSkin,
        `${id}: NPC ${npc.id} skin ${npc.skin} out of bounds [0..${maxSkin - 1}]`
      );
      assert.ok(col.isPointWalkable(npc.x, npc.y), `${id}: NPC ${npc.id} spawns outside walkable area (${npc.x},${npc.y})`);

      const wps = Array.isArray(npc.waypoints) ? npc.waypoints : [];
      if (wps.length < 2 || (typeof npc.speed === 'number' && npc.speed <= 0)) continue;
      // Include wrap-around return segment from last waypoint back to first waypoint.
      const loop = [npc, ...wps, wps[0]];
      for (let seg = 0; seg < loop.length - 1; seg++) {
        const a = loop[seg];
        const b = loop[seg + 1];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const steps = Math.max(1, Math.ceil(Math.hypot(dx, dy)));
        for (let i = 0; i <= steps; i++) {
          const x = Math.round(a.x + (dx * i) / steps);
          const y = Math.round(a.y + (dy * i) / steps);
          if (!col.isPointWalkable(x, y)) {
            blocked.push([npc.id, seg, x, y]);
            break;
          }
        }
      }
    }
    assert.deepEqual(blocked, [], `${id}: blocked NPC patrol segments`);
  });
}

test('a bent terrace route stays connected and its outer corner is painted', () => {
  const ctx = vm.createContext({ window: {}, console });
  for (const file of ['engine/core.js', 'engine/world.js', 'engine/kits/craft-kit.js']) {
    vm.runInContext(readRepo(file), ctx, { filename: file });
  }
  const pc = ctx.window.PixelCity;
  const cfg = {
    width: 128, height: 128, spawn: { x: 24, y: 88 },
    walkableZones: [], colliders: [], npcSpawns: []
  };
  pc.activeWorld = { config: cfg };
  const points = [[24, 88], [80, 88], [80, 32]];
  pc.Craft.route(cfg, 'Terrace', points, 14, 2);
  assert.ok(flood(cfg, pc.CollisionSystem)(80, 32));
  assert.equal(cfg.npcSpawns.length, 2);
  const painted = new Set();
  pc.Craft.path({ fillRect(x, y) { painted.add(x + ',' + y); } }, points, 20, 'stone');
  assert.ok(painted.has('85,93'));
  assert.ok(!painted.has('89,97'));
  for (const npc of cfg.npcSpawns) {
    for (const { x, y } of [npc, ...npc.waypoints]) {
      assert.ok(pc.CollisionSystem.isPointWalkable(x, y));
      assert.ok(painted.has(x + ',' + y));
    }
  }
});

test('Busan wheels stay on the upper deck through both lane wraps', () => {
  const world = load('busan').activeWorld;
  // Record actual wheel stamps, including the outer axle of each long bus.
  const noop = () => {};
  let contacts = 0;
  const ctx = {
    beginPath: noop, closePath: noop, moveTo: noop, lineTo: noop, fill: noop,
    stroke: noop, strokeRect: noop, save: noop, restore: noop, clip: noop,
    quadraticCurveTo: noop,
    fillRect(x, y, w, h) {
      if (this.fillStyle !== '#1f2830' || w !== 2 || h !== 1) return;
      const deck = world.gwanganDeckY(x + 1);
      assert.ok(Math.abs(y + h - deck) <= 3.5, `wheel at ${x},${y} missed deck at ${deck}`);
      contacts++;
    }
  };
  for (let second = 0; second <= 40; second++) {
    contacts = 0;
    world.renderBehindEntities(ctx, second, world.config);
    assert.equal(contacts, 32);
  }
});
