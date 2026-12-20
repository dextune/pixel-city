'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');

const ROOT = join(__dirname, '..');
function readRepo(rel) { return readFileSync(join(ROOT, rel), 'utf8'); }

function loadScripts(files) {
  const window = {};
  const context = vm.createContext({ window, console, Uint32Array, Uint8Array, Uint8ClampedArray, Math });
  for (const file of files) vm.runInContext(readRepo(file), context, { filename: file });
  return window.PixelCity;
}

test('DrawUtils integer line and top-left polygon fill are deterministic', () => {
  const pc = loadScripts(['engine/core.js', 'engine/draw-utils.js']);
  const ops = [];
  const ctx = {
    fillStyle: '#000',
    fillRect(x, y, w, h) { ops.push([x, y, w, h]); }
  };
  pc.DrawUtils.plotLine1px(ctx, 0, 0, 3, 1, '#fff');
  assert.deepEqual(ops, [[0, 0, 1, 1], [1, 0, 1, 1], [2, 1, 1, 1], [3, 1, 1, 1]]);

  ops.length = 0;
  pc.DrawUtils.fillPolyTopLeft(ctx, [[1, 1], [4, 1], [4, 4], [1, 4]], '#fff');
  assert.deepEqual(ops, [[1, 1, 3, 1], [1, 2, 3, 1], [1, 3, 3, 1]]);

  ops.length = 0;
  pc.DrawUtils.fillPolyTopLeft(ctx, [[1.25, 1.25], [3.75, 1.25], [3.75, 3.75], [1.25, 3.75]], '#fff');
  assert.ok(ops.length >= 3);
  assert.ok(ops.every(op => Number.isInteger(op[0]) && Number.isInteger(op[1])));
});

test('RasterKit stores RGBA bytes without an endian assumption', () => {
  const pc = loadScripts(['engine/core.js', 'engine/kits/raster-kit.js']);
  const raster = pc.RasterKit.create(2, 1);
  assert.equal(raster.width, 2);
  assert.equal(raster.height, 1);
  assert.equal(raster.setPixel(0, 0, 255, 128, 7, 64), true);
  assert.deepEqual([...raster.bytes.slice(0, 4)], [255, 128, 7, 64]);
  assert.equal(raster.setPixel(-1, 0, 0, 0, 0, 0), false);
  raster.clear(1, 2, 3, 4);
  assert.deepEqual([...raster.bytes], [1, 2, 3, 4, 1, 2, 3, 4]);
});

test('RegionMask compiled lookup matches pixel-center polygon lookup and invalidates safely', () => {
  const pc = loadScripts(['engine/core.js', 'engine/composer.js']);
  const mask = pc.RegionMask.create();
  mask.addRect('road', 1, 1, 3, 3);
  mask.addPoly('water', [[5, 1], [7, 1], [7, 4], [5, 4]]);
  mask.compile(8, 8, ['road', 'water']);
  const compiled = mask.getCompiled();
  assert.equal(compiled.width, 8);
  assert.equal(compiled.height, 8);
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 8; x++) {
      const px = x + 0.5;
      const py = y + 0.5;
      assert.equal(mask.compiledIsBlocked(px, py), mask.isBlocked(px, py), `${x},${y}`);
      for (const tag of ['road', 'water']) {
        assert.equal(mask.compiledIsBlocked(px, py, tag), mask.isBlocked(px, py, tag), `${tag} ${x},${y}`);
      }
    }
  }
  mask.addRect('plaza', 0, 0, 1, 1);
  assert.equal(mask.getCompiled(), null);
  mask.compile(8, 8);
  assert.equal(mask.compiledIsBlocked(0.5, 0.5, 'plaza'), true);
  mask.dispose();
  assert.equal(mask.getRegions().length, 0);
  assert.equal(mask.getCompiled(), null);
});

test('EffectsKit disposal is idempotent and preserves world configuration', () => {
  const pc = loadScripts(['engine/core.js', 'engine/effects-kit.js']);
  const cfg = {
    pathVehicles: [{ points: [[0, 0], [10, 0]], count: 2 }],
    crowdStreams: [{ count: 2, minX: 0, maxX: 10 }],
    watercraft: [{ minX: 0, maxX: 10 }]
  };
  const prepared = pc.EffectsKit.prepare(cfg);
  assert.equal(prepared.pathVehicles.length, 1);
  pc.EffectsKit.dispose(prepared);
  pc.EffectsKit.dispose(prepared);
  assert.equal(prepared.pathVehicles, null);
  assert.equal(cfg.pathVehicles.length, 1);
});

test('SceneComposer compiles a pilot world mask only when opted in', () => {
  const pc = loadScripts(['engine/core.js', 'engine/composer.js']);
  pc.registerWorld('compiled-world', {
    config: {
      width: 8,
      height: 8,
      regionMaskMode: 'compiled',
      regionMaskTags: ['road'],
      regions: [{ tag: 'road', rect: [2, 2, 2, 2] }]
    }
  });
  pc.SceneComposer.defineBackdrop('compiled-world', composer => {
    composer.pass(1, 'empty', () => {});
  });
  const ctx = { imageSmoothingEnabled: true, globalAlpha: 0 };
  pc.SceneComposer.execute(pc.Worlds['compiled-world'], ctx);
  const mask = pc.Worlds['compiled-world']._lastRegionMask;
  assert.ok(mask.getCompiled());
  assert.equal(mask.compiledIsBlocked(2.5, 2.5, 'road'), true);
  assert.equal(mask.compiledIsBlocked(0.5, 0.5, 'road'), false);
});
