'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { existsSync, readdirSync, readFileSync, statSync } = require('node:fs');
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

test('manifest, worlds/, assets/, and README.md stay strictly synchronized', () => {
  const manifest = loadManifest();
  assert.ok(manifest.length >= 25, `unexpectedly small manifest: ${manifest.length}`);

  const ids = new Set();
  const readme = readRepo('README.md');
  for (const entry of manifest) {
    assert.match(entry.id, /^[a-z0-9-]+$/);
    assert.equal(ids.has(entry.id), false, `duplicate manifest id ${entry.id}`);
    ids.add(entry.id);

    assert.ok(Array.isArray(entry.scripts) && entry.scripts.length >= 4, entry.id);
    assert.equal(new Set(entry.scripts).size, entry.scripts.length, `${entry.id}: duplicate script URL`);

    const worldScripts = entry.scripts.filter(script => script.startsWith(`worlds/${entry.id}/`));
    assert.ok(worldScripts.some(script => script.includes('/map-config.js?') || script.endsWith('/map-config.js')), entry.id);
    const backdropCount = worldScripts.filter(script => /backdrop(?:-pass[123])?\.js/.test(script)).length;
    assert.ok(backdropCount === 1 || backdropCount === 3, `${entry.id} backdrop count ${backdropCount}`);
    for (const script of entry.scripts) {
      const rel = script.split('?')[0];
      assert.equal(existsSync(join(ROOT, rel)), true, `${entry.id}: missing ${rel}`);
    }

    for (const file of [`pixel-city-${entry.id}.png`, `pixel-city-${entry.id}.gif`, `pixel-city-${entry.id}-25s.mp4`]) {
      const mediaPath = join(ROOT, 'assets', entry.id, file);
      assert.equal(existsSync(mediaPath), true, `${entry.id}: missing media assets/${entry.id}/${file}`);
    }


  }

  const worldDirs = readdirSync(join(ROOT, 'worlds'))
    .filter(name => statSync(join(ROOT, 'worlds', name)).isDirectory())
    .sort();
  assert.deepEqual(worldDirs, [...ids].sort(), 'worlds/ directories must match manifest IDs 1:1');

  const assetDirs = readdirSync(join(ROOT, 'assets'))
    .filter(name => statSync(join(ROOT, 'assets', name)).isDirectory())
    .sort();
  assert.deepEqual(assetDirs, [...ids].sort(), 'assets/ city directories must match manifest IDs 1:1');

  const gallery = readme.split('## Featured Cities')[1].split('## Quick Start')[0];
  const featured = [...gallery.matchAll(/<img src="(assets\/[^"]+\.png)" alt="([^"]+)"/g)];
  assert.equal(featured.length, 10, 'showcase must contain ten stills');
  assert.ok(!gallery.includes('<table'), 'showcase must not use a table');
  for (const city of ['seoul', 'busan']) {
    assert.ok(featured.some(([, path]) => path === `assets/${city}/pixel-city-${city}.png`), `${city}: missing featured still`);
  }
  for (const [, path] of featured) assert.ok(existsSync(join(ROOT, path)), `missing featured still ${path}`);

  const assetLinks = [...readme.matchAll(/(?:href|src)="(assets\/[^"]+)"/g)].map(match => match[1]);
  assert.ok(assetLinks.length > 0, 'expected asset links in README.md');
  for (const link of assetLinks) {
    assert.equal(existsSync(join(ROOT, link)), true, `broken README asset link: ${link}`);
  }
});
