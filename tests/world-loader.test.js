'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');

// Simulate classic scripts in two stages so the registry is observable mid-load.
function harness() {
  const requests = [];
  const activations = [];
  const window = { addEventListener() {} };
  const document = {
    createElement: () => ({ remove() {} }),
    body: { appendChild: script => requests.push(script) }
  };
  for (const file of ['core.js', 'world-loader.js']) {
    vm.runInNewContext(readFileSync(join(__dirname, '../engine', file), 'utf8'), { window, document });
  }
  const pc = window.PixelCity;
  pc.Game = {
    activate(pack) {
      activations.push(pack.id);
      pc.activeWorld = pack;
      return pack;
    }
  };
  pc.registerManifest(['first', 'second'].map(id => ({
    id, name: id.toUpperCase(), scripts: [id + '/map', id + '/art']
  })));

  async function deliver(id, stage, fail = false) {
    const script = requests.find(item => item.src === id + '/' + stage);
    assert.ok(script, 'Missing request for ' + id + '/' + stage);
    requests.splice(requests.indexOf(script), 1);
    if (fail) script.onerror();
    else {
      if (stage === 'map') pc.registerWorld(id, { config: {} });
      if (stage === 'art') pc.Worlds[id].renderBackdrop = () => {};
      script.onload();
    }
    await new Promise(resolve => setImmediate(resolve));
  }
  return { pc, activations, requests, deliver };
}

test('registration is not readiness, including through boot()', async () => {
  const { pc, deliver, requests, activations } = harness();
  const first = pc.loadWorld('first');
  await deliver('first', 'map');
  assert.equal(pc.loadWorld('first'), first);
  const boot = pc.boot('first');
  assert.equal(requests.length, 1);
  assert.deepEqual(activations, []);
  await deliver('first', 'art');
  const pack = await boot;
  assert.equal(pack, await first);
  assert.equal(pack.name, 'FIRST');
  assert.equal(pc.boot('first'), pack);
  assert.equal(requests.length, 0);
});

test('a failed later script can be retried without re-registering or leaving the old city', async () => {
  const { pc, deliver, activations } = harness();
  pc.registerWorld('old', { id: 'old' });
  pc.boot('old');
  const failure = assert.rejects(pc.switchWorld('first'), /first\/art/);
  await deliver('first', 'map');
  await deliver('first', 'art', true);
  await failure;
  assert.deepEqual(activations, ['old']);
  const retry = pc.switchWorld('first');
  await new Promise(resolve => setImmediate(resolve)); // cached map resolves on a microtask
  await deliver('first', 'art');
  await retry;
  assert.deepEqual(activations, ['old', 'first']);
});

test('late responses and selection of the current city respect the latest request', async () => {
  const { pc, deliver, activations } = harness();
  const slow = pc.switchWorld('first');
  await deliver('first', 'map');
  const fast = pc.switchWorld('second');
  await deliver('second', 'map');
  await deliver('second', 'art');
  await fast;
  await deliver('first', 'art');
  await slow;
  await Promise.all([pc.switchWorld('first'), pc.switchWorld('second')]);
  assert.deepEqual(activations, ['second']);
});

test('catalog replacement preserves order, and invalid packs never activate', async () => {
  const { pc, deliver, activations } = harness();
  pc.registerManifest({ id: 'first', scripts: ['first/map'] });
  assert.deepEqual([...pc.getWorldIds()], ['first', 'second']);
  const failure = assert.rejects(pc.switchWorld('first'), /Incomplete/);
  await deliver('first', 'map');
  await failure;
  await assert.rejects(pc.switchWorld('unknown'), /Unknown/);
  assert.deepEqual(activations, []);
});
