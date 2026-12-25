'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');

const ROOT = join(__dirname, '..');

function readRepo(rel) {
  return readFileSync(join(ROOT, rel), 'utf8');
}

function makeMockCanvas(w, h) {
  let width = w | 0;
  let height = h | 0;
  let buf = new Uint8ClampedArray(Math.max(0, width * height * 4));
  const ops = [];
  const state = { fillStyle: '#000000', globalAlpha: 1, imageSmoothingEnabled: true };

  function parseHex(hex) {
    if (!hex || typeof hex !== 'string' || hex[0] !== '#') return [0, 0, 0, 255];
    const clean = hex.slice(1);
    if (clean.length === 3) {
      return [
        parseInt(clean[0] + clean[0], 16),
        parseInt(clean[1] + clean[1], 16),
        parseInt(clean[2] + clean[2], 16),
        255
      ];
    }
    return [
      parseInt(clean.slice(0, 2), 16),
      parseInt(clean.slice(2, 4), 16),
      parseInt(clean.slice(4, 6), 16),
      255
    ];
  }

  const ctx = {
    get fillStyle() { return state.fillStyle; },
    set fillStyle(v) { state.fillStyle = v; },
    get globalAlpha() { return state.globalAlpha; },
    set globalAlpha(v) { state.globalAlpha = v; },
    get imageSmoothingEnabled() { return state.imageSmoothingEnabled; },
    set imageSmoothingEnabled(v) { state.imageSmoothingEnabled = v; },
    ops,
    clearRect(x, y, rw, rh) {
      const x0 = Math.max(0, Math.floor(x));
      const y0 = Math.max(0, Math.floor(y));
      const x1 = Math.min(width, Math.ceil(x + rw));
      const y1 = Math.min(height, Math.ceil(y + rh));
      for (let py = y0; py < y1; py++) {
        for (let px = x0; px < x1; px++) {
          const i = (py * width + px) * 4;
          buf[i] = 0; buf[i + 1] = 0; buf[i + 2] = 0; buf[i + 3] = 0;
        }
      }
    },
    fillRect(x, y, rw, rh) {
      ops.push({ type: 'fillRect', x, y, w: rw, h: rh, color: state.fillStyle, alpha: state.globalAlpha });
      const [r, g, b, a] = parseHex(state.fillStyle);
      const alpha = Math.round(a * state.globalAlpha);
      const x0 = Math.max(0, Math.floor(x));
      const y0 = Math.max(0, Math.floor(y));
      const x1 = Math.min(width, Math.ceil(x + rw));
      const y1 = Math.min(height, Math.ceil(y + rh));
      for (let py = y0; py < y1; py++) {
        for (let px = x0; px < x1; px++) {
          const i = (py * width + px) * 4;
          buf[i] = r; buf[i + 1] = g; buf[i + 2] = b; buf[i + 3] = alpha;
        }
      }
    },
    getImageData(_x, _y, rw, rh) {
      const out = new Uint8ClampedArray(rw * rh * 4);
      out.set(buf.subarray(0, out.length));
      return { width: rw, height: rh, data: out };
    },
    putImageData(img) {
      buf.set(img.data.subarray(0, buf.length));
    },
    drawImage(src, dx, dy) {
      ops.push({ type: 'drawImage', src, dx, dy });
    }
  };

  const canvas = {
    get width() { return width; },
    set width(v) {
      width = v | 0;
      buf = new Uint8ClampedArray(Math.max(0, width * height * 4));
    },
    get height() { return height; },
    set height(v) {
      height = v | 0;
      buf = new Uint8ClampedArray(Math.max(0, width * height * 4));
    },
    _buf() { return buf; },
    _ctx: ctx,
    getContext() { return ctx; }
  };

  return canvas;
}

function createSandbox(scripts) {
  const window = {
    location: { search: '' },
    addEventListener() {}
  };
  const document = {
    title: '',
    documentElement: { style: { setProperty() {}, removeProperty() {} } },
    createElement(tag) {
      if (tag === 'canvas') return makeMockCanvas(0, 0);
      return {
        classList: { toggle() {}, add() {}, remove() {} },
        appendChild() {},
        addEventListener() {},
        remove() {},
        style: {}
      };
    },
    getElementById() { return null; }
  };
  const ctx = vm.createContext({
    window,
    document,
    console,
    performance: { now: () => 0 },
    requestAnimationFrame: () => 1,
    cancelAnimationFrame() {},
    URLSearchParams
  });
  for (const file of scripts) {
    vm.runInContext(readRepo(file), ctx, { filename: file });
  }
  return { pc: window.PixelCity, window, document };
}

test('ShaderKit matches Preikestolen constants, bounds, evalProfile, quantize and SceneComposer injection', () => {
  const { pc } = createSandbox(['engine/core.js', 'engine/composer.js']);

  // Before loading shader-kit, SceneComposer exposes ShaderKit: null
  pc.registerWorld('before', { config: { width: 100, height: 100 } });
  let seenBefore = 'unset';
  pc.SceneComposer.defineBackdrop('before', (_c, _cfg, kits) => {
    seenBefore = kits.ShaderKit;
  });
  pc.SceneComposer.execute(pc.Worlds.before, makeMockCanvas(10, 10).getContext('2d'));
  assert.equal(seenBefore, null);

  // Load optional shader-kit
  const ctx = vm.createContext({ window: { PixelCity: pc } });
  vm.runInContext(readRepo('engine/kits/shader-kit.js'), ctx, { filename: 'engine/kits/shader-kit.js' });
  const sk = pc.ShaderKit;
  assert.ok(sk);

  // BAYER4 exact matrix length & wrap indexing
  assert.equal(sk.BAYER4.length, 16);
  assert.equal(sk.BAYER4[0], -0.46875);
  assert.equal(sk.BAYER4[15], -0.15625);
  assert.equal(sk.bayerAt(0, 0), sk.BAYER4[0]);
  assert.equal(sk.bayerAt(4, 4), sk.BAYER4[0]);
  assert.equal(sk.bayerAt(3, 3), sk.BAYER4[15]);
  assert.equal(sk.bayerAt(-1, -1), sk.BAYER4[15]);

  // Scalar helpers
  assert.equal(sk.clamp(-2, 0, 1), 0);
  assert.equal(sk.clamp(3, 0, 1), 1);
  assert.equal(sk.clamp(0.4, 0, 1), 0.4);
  assert.equal(sk.lerp(10, 20, 0.25), 12.5);
  assert.equal(sk.smoothstep(0, 10, -5), 0);
  assert.equal(sk.smoothstep(0, 10, 15), 1);
  assert.equal(sk.smoothstep(0, 10, 5), 0.5);
  assert.equal(sk.smoothstep(5, 5, 4), 0);
  assert.equal(sk.smoothstep(5, 5, 5), 1);

  // Determinism & [0, 1] bounds across noise primitives
  for (let i = 0; i < 40; i++) {
    const x = i * 0.37 - 5;
    const y = i * 0.61 + 2;
    const h = sk.hash2(i, i * 3);
    assert.equal(h, sk.hash2(i, i * 3));
    assert.ok(h >= 0 && h < 1);
    for (const val of [sk.vnoise(x, y), sk.fbm2(x, y), sk.fbm3(x, y), sk.ridge2(x, y), sk.ridge3(x, y)]) {
      assert.ok(val >= 0 && val <= 1, 'noise out of bounds: ' + val);
    }
  }

  // evalProfile clamping and smooth midpoint
  const pts = [[10, 100], [20, 200], [40, 100]];
  assert.equal(sk.evalProfile(pts, 0), 100);
  assert.equal(sk.evalProfile(pts, 50), 100);
  assert.equal(sk.evalProfile(pts, 15), 150);

  // quantize boundaries & Bayer dither threshold
  const pal = ['c0', 'c1', 'c2'];
  assert.equal(sk.quantize(pal, -1, 0, 0.25), 'c0');
  assert.equal(sk.quantize(pal, 2, 0, 0.25), 'c2');
  assert.equal(sk.quantize(pal, 0.24, 0, 0.25), 'c0'); // frac = 0.48 <= 0.5
  assert.equal(sk.quantize(pal, 0.26, 0, 0.25), 'c1'); // frac = 0.52 > 0.5
  assert.equal(sk.quantize(pal, 0.24, -0.4, 0.25), 'c1'); // threshold = 0.40 < 0.48

  // After loading, SceneComposer injects ShaderKit
  let seenAfter = null;
  pc.registerWorld('after', { config: { width: 100, height: 100 } });
  pc.SceneComposer.defineBackdrop('after', (_c, _cfg, kits) => {
    seenAfter = kits.ShaderKit;
  });
  pc.SceneComposer.execute(pc.Worlds.after, makeMockCanvas(10, 10).getContext('2d'));
  assert.equal(seenAfter, sk);
});

test('ActorKit draws 4-neighbor pixel outlines, disposes safely and joins EntityPool.ySortList', () => {
  const { pc } = createSandbox(['engine/core.js', 'engine/world.js', 'engine/entities.js', 'engine/kits/actor-kit.js']);
  const ak = pc.ActorKit;

  // Outline surface: 1 red pixel at (2,2) inside 5x5 canvas
  const surf = ak.createOutlineSurface(5, 5);
  const target = makeMockCanvas(10, 10).getContext('2d');
  assert.equal(surf.begin(), true);
  surf.ctx.fillStyle = '#ff0000';
  surf.ctx.fillRect(2, 2, 1, 1);
  assert.equal(surf.commit(target, 1, 3, [10, 20, 30], 255), true);

  const buf = surf.canvas._buf();
  const px = (x, y) => {
    const i = (y * 5 + x) * 4;
    return [buf[i], buf[i + 1], buf[i + 2], buf[i + 3]];
  };
  assert.deepEqual(px(2, 2), [255, 0, 0, 255]); // interior untouched
  assert.deepEqual(px(1, 2), [10, 20, 30, 255]); // W
  assert.deepEqual(px(3, 2), [10, 20, 30, 255]); // E
  assert.deepEqual(px(2, 1), [10, 20, 30, 255]); // N
  assert.deepEqual(px(2, 3), [10, 20, 30, 255]); // S
  assert.deepEqual(px(1, 1), [0, 0, 0, 0]); // diagonal stays empty
  assert.equal(target.ops.length, 1);
  assert.equal(target.ops[0].dx, 1);
  assert.equal(target.ops[0].dy, 3);

  // PixelRaster integer primitives
  const rCanvas = makeMockCanvas(12, 12);
  ak.PixelRaster.fillDisc(rCanvas._ctx, 5, 5, 2, '#00ff00');
  ak.PixelRaster.fillEllipse(rCanvas._ctx, 6, 6, 3, 2, '#0000ff');
  ak.PixelRaster.drawLine1px(rCanvas._ctx, 0, 0, 10, 5, '#ffffff');
  ak.PixelRaster.drawTaperedCapsule(rCanvas._ctx, 2, 8, 8, 8, 2, 1, '#ff8800');
  assert.ok(rCanvas._ctx.ops.every(op => Number.isInteger(op.x) && Number.isInteger(op.y)));

  // Articulated entity integrates with EntityPool.ySortList and disposes surface on EntityPool.dispose()
  let disposedCount = 0;
  let customEnt = null;
  pc.registerWorld('actor-world', {
    id: 'actor-world',
    config: { width: 1280, height: 720, spawn: { x: 100, y: 200 }, npcSpawns: [], foregroundProps: [] },
    createEntities() {
      customEnt = ak.createArticulatedEntity({
        id: 'hero_wolf',
        x: 100,
        y: 180,
        surfaceWidth: 16,
        surfaceHeight: 16,
        update(ent) { ent.y = 240; },
        renderOnSurface(sctx, _ent, R) { R.fillDisc(sctx, 8, 8, 3, '#cc7744'); },
        dispose() { disposedCount += 1; }
      });
      return [customEnt];
    }
  });
  pc.activeWorld = pc.Worlds['actor-world'];
  pc.EntityPool.init();
  assert.ok(pc.EntityPool.ySortList.includes(customEnt));
  pc.EntityPool.sortByY();
  assert.equal(pc.EntityPool.ySortList[0], customEnt); // yBase 180 < player 200
  customEnt.update(0.1, 0.1);
  pc.EntityPool.sortByY();
  assert.equal(pc.EntityPool.ySortList[1], customEnt); // yBase 240 > player 200

  pc.EntityPool.dispose();
  assert.equal(disposedCount, 1);
  assert.equal(customEnt.surface.canvas.width, 0);
  assert.equal(customEnt.surface.commit(target, 0, 0), false);
});

test('DirectorKit timeline seek/step/cues, camera track, and Game opt-in no-op behavior', () => {
  const { pc } = createSandbox([
    'engine/core.js',
    'engine/world.js',
    'engine/entities.js',
    'engine/renderer.js',
    'engine/kits/director-kit.js'
  ]);
  const dk = pc.DirectorKit;
  const fired = [];
  const tl = dk.createTimeline(10, [
    { id: 'intro', start: 0, end: 4, cues: [{ at: 0, id: 'start' }, { at: 2, id: 'boom', fn: (_t, id) => fired.push(id) }] },
    { id: 'outro', start: 4, end: 10, cues: [{ at: 8, id: 'end', fn: (_t, id) => fired.push(id) }] }
  ], { loop: true });

  assert.equal(tl.getActivePhase().id, 'intro');
  tl.step(1.5);
  assert.deepEqual(fired, []);
  assert.ok(Math.abs(tl.getPhaseProgress('intro') - 0.375) < 1e-9);
  tl.step(1.0); // crosses 2.0
  assert.deepEqual(fired, ['boom']);
  tl.step(2.0); // at 4.5, boom must NOT re-fire
  assert.equal(tl.getActivePhase().id, 'outro');
  assert.deepEqual(fired, ['boom']);
  tl.step(6.0); // wraps from 4.5 to 0.5 -> fires 'end' then resets
  assert.deepEqual(fired, ['boom', 'end']);
  assert.ok(Math.abs(tl.getTime() - 0.5) < 1e-9);

  // seek marks earlier cues as fired and leaves later cues ready
  fired.length = 0;
  tl.seek(5);
  tl.step(1);
  assert.deepEqual(fired, []);
  tl.step(3); // crosses 8
  assert.deepEqual(fired, ['end']);

  // Non-looping clamp
  tl.setLoop(false);
  tl.seek(9);
  tl.step(5);
  assert.equal(tl.getTime(), 10);
  assert.equal(tl.getNormalized(), 1);

  // Camera track interpolation
  const cam = { x: 0, y: 0, viewW: 1280, viewH: 720, _clamp() { if (this.x < 0) this.x = 0; } };
  const track = dk.createCameraTrack([
    { t: 0, x: 0, y: 0, viewW: 1280, viewH: 720, ease: 'linear' },
    { t: 4, x: 200, y: 100, viewW: 800, viewH: 450, ease: 'linear' }
  ]);
  track.apply(2, cam);
  assert.equal(cam.x, 100);
  assert.equal(cam.y, 50);
  assert.equal(cam.viewW, 1040);
  assert.equal(cam.viewH, 585);

  // Game.step calls Camera.follow when updateDirector is absent, delegates when present
  let followCalls = 0;
  let directorCalls = 0;
  let disposeCalls = 0;
  const origFollow = pc.Camera.follow;
  const origRender = pc.Renderer.render;
  const origInit = pc.Game.init;
  pc.Camera.follow = () => { followCalls += 1; };
  pc.Renderer.render = () => {};
  pc.Game.init = () => {};
  pc.EntityPool.player = { x: 10, y: 10, update() {} };

  pc.activeWorld = { id: 'plain', config: { width: 1280, height: 720, landmarks: [] } };
  pc.Game.step(0.016);
  assert.equal(followCalls, 1);

  pc.activeWorld = {
    id: 'cinematic',
    config: { width: 1280, height: 720, landmarks: [] },
    updateDirector() { directorCalls += 1; },
    disposeDirector() { disposeCalls += 1; }
  };
  pc.Game.step(0.016);
  assert.equal(followCalls, 1);
  assert.equal(directorCalls, 1);

  pc.Game.activate({ id: 'next', config: { width: 1280, height: 720, landmarks: [] } });
  assert.equal(disposeCalls, 1);

  pc.Camera.follow = origFollow;
  pc.Renderer.render = origRender;
  pc.Game.init = origInit;
});

test('ParticleKit ring-buffer wrap, clearAll on activate, and optional character z altitude', () => {
  const { pc } = createSandbox([
    'engine/core.js',
    'engine/world.js',
    'engine/entities.js',
    'engine/renderer.js',
    'engine/kits/particle-kit.js'
  ]);
  const pk = pc.ParticleKit;
  const pool = pk.createPool(4);

  // Ring-buffer cap enforcement
  pool.spawnBurst({
    count: 6, x: 10, y: 20, speedMin: 10, speedMax: 10,
    angleMin: 0, angleMax: 0, gravity: 50, drag: 1,
    lifeMin: 1, lifeMax: 1, sizeMin: 2, colors: ['#ffaa00'], rng: () => 0.5
  });
  assert.equal(pool.getActiveCount(), 4);

  const canvas = makeMockCanvas(100, 100);
  pool.step(0.5);
  pool.render(canvas._ctx, 0, 0);
  assert.equal(canvas._ctx.globalAlpha, 1);
  assert.equal(canvas._ctx.ops.length, 4);
  assert.ok(canvas._ctx.ops[0].x > 10);
  assert.ok(canvas._ctx.ops[0].y > 20);

  // Particle expiration
  pool.step(0.6);
  assert.equal(pool.getActiveCount(), 0);

  // Game.activate calls ParticleKit.clearAll()
  pool.spawnBurst({ count: 3, x: 5, y: 5, lifeMin: 5 });
  assert.equal(pool.getActiveCount(), 3);
  const origInit = pc.Game.init;
  pc.Game.init = () => {};
  pc.Game.activate({ id: 'switch-target', config: { width: 1280, height: 720, landmarks: [] } });
  pc.Game.init = origInit;
  assert.equal(pool.getActiveCount(), 0);

  // Optional z altitude keeps shadow on ground and offsets body & traits upward
  pc.activeWorld = { id: 'ztest', config: { width: 1280, height: 720 } };
  const calls = [];
  pc.SpriteAtlas.drawShadow = (_ctx, x, y) => calls.push(['shadow', x, y]);
  pc.SpriteAtlas.drawCharacter = (_ctx, _s, _d, _f, x, y) => calls.push(['body', x, y]);
  const trait = { render(_ctx, _ent, x, y) { calls.push(['trait', x, y]); } };

  pc.EntityFactory.renderCharacter(canvas._ctx, { x: 100, y: 200, skin: 0, dir: 'down', animFrame: 0, _traits: [trait] });
  assert.deepEqual(calls, [['shadow', 100, 200], ['body', 100, 200], ['trait', 100, 200]]);

  calls.length = 0;
  pc.EntityFactory.renderCharacter(canvas._ctx, { x: 100, y: 200, z: 14, skin: 0, dir: 'down', animFrame: 0, _traits: [trait] });
  assert.deepEqual(calls, [['shadow', 100, 200], ['body', 100, 186], ['trait', 100, 186]]);
});

test('index.html excludes optional kits and manifest.js lazy-loads kits only for opt-in worlds', () => {
  const html = readRepo('index.html');
  for (const kit of ['shader-kit.js', 'actor-kit.js', 'director-kit.js', 'particle-kit.js']) {
    assert.ok(!html.includes(kit), 'index.html must not globally load ' + kit);
  }

  const { pc } = createSandbox(['engine/core.js', 'worlds/manifest.js']);
  const optKits = ['shader-kit.js', 'actor-kit.js', 'director-kit.js', 'particle-kit.js'];
  let shaderOnlyCount = 0;
  let fullKitCount = 0;
  let coreOnlyCount = 0;

  for (const id of pc.getWorldIds()) {
    const scripts = pc.getManifestEntry(id).scripts;
    assert.equal(new Set(scripts).size, scripts.length, id + ' contains duplicate script URLs');
    const worldIdx = scripts.findIndex(s => s.startsWith('worlds/' + id + '/'));
    assert.ok(worldIdx >= 0, id + ' must declare world scripts');

    const presentKits = optKits.filter(kit => scripts.some(s => s.includes(kit)));
    for (const kit of presentKits) {
      const idx = scripts.findIndex(s => s.includes(kit));
      assert.ok(idx >= 0 && idx < worldIdx, id + ' must load ' + kit + ' before world scripts');
    }

    if (presentKits.length === 0) coreOnlyCount += 1;
    else if (presentKits.length === 1 && presentKits[0] === 'shader-kit.js') shaderOnlyCount += 1;
    else if (presentKits.length === optKits.length) fullKitCount += 1;
  }

  assert.ok(coreOnlyCount >= 1, 'expected core-only worlds that skip unused optional kits');
  assert.ok(shaderOnlyCount >= 1, 'expected at least one world opting into shader-kit.js alone');
  assert.ok(fullKitCount >= 1, 'expected at least one world opting into all 4 optional kits');
});

test('manual zoom follows the player until the camera track resumes at 1x', () => {
  const { pc } = createSandbox([
    'engine/core.js', 'engine/world.js', 'engine/entities.js', 'engine/kits/director-kit.js'
  ]);
  pc.activeWorld = { config: { width: 1280, height: 720, zoomLevels: [1, 1.5, 2, 3] } };
  const cam = pc.Camera;
  const player = pc.EntityPool.player = { x: 800, y: 480 };
  const track = pc.DirectorKit.createCameraTrack([{ t: 0, x: 0, y: 0, viewW: 1280, viewH: 720 }]);
  cam.init(player);
  for (const zoom of [1.5, 2, 3]) {
    assert.equal(cam.cycleZoom(), zoom);
    assert.equal(track.apply(1, cam), false);
    assert.equal(cam.viewW, 1280 / zoom);
    assert.equal(cam.viewH, 720 / zoom);
    assert.equal(cam.x, player.x - cam.viewW / 2);
    assert.equal(cam.y, player.y - cam.viewH / 2);
  }
  player.x = 1280;
  player.y = 720;
  track.apply(2, cam);
  assert.equal(cam.x + cam.viewW, 1280);
  assert.equal(cam.y + cam.viewH, 720);
  assert.equal(cam.cycleZoom(), 1);
  assert.equal(track.apply(3, cam), true);
  assert.deepEqual([cam.x, cam.y, cam.viewW, cam.viewH], [0, 0, 1280, 720]);
});
