'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { existsSync, readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');

const ROOT = join(__dirname, '..');
function readRepo(rel) { return readFileSync(join(ROOT, rel), 'utf8'); }

function loadManifest() {
  const window = {};
  const context = vm.createContext({ window, console });
  vm.runInContext(readRepo('engine/core.js'), context, { filename: 'engine/core.js' });
  vm.runInContext(readRepo('worlds/manifest.js'), context, { filename: 'worlds/manifest.js' });
  return window.PixelCity.Manifest;
}

test('manifest exposes every world with existing scripts and a supported backdrop mode', () => {
  const manifest = loadManifest();
  assert.equal(manifest.length, 23);
  const ids = new Set();
  for (const entry of manifest) {
    assert.match(entry.id, /^[a-z0-9-]+$/);
    assert.equal(ids.has(entry.id), false, `duplicate manifest id ${entry.id}`);
    ids.add(entry.id);
    assert.ok(Array.isArray(entry.scripts) && entry.scripts.length >= 4, entry.id);
    const worldScripts = entry.scripts.filter(script => script.startsWith(`worlds/${entry.id}/`));
    assert.ok(worldScripts.some(script => script.includes('/map-config.js?') || script.endsWith('/map-config.js')), entry.id);
    const backdropCount = worldScripts.filter(script => /backdrop(?:-pass[123])?\.js/.test(script)).length;
    assert.ok(backdropCount === 1 || backdropCount === 3, `${entry.id} backdrop count ${backdropCount}`);
    for (const script of entry.scripts) {
      const rel = script.split('?')[0];
      assert.equal(existsSync(join(ROOT, rel)), true, `${entry.id}: missing ${rel}`);
    }
  }
  assert.deepEqual([...ids].length, 23);
});
