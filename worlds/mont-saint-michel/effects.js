/* ==========================================================================
   World Pack: Mont-Saint-Michel, France — effects.js
   Track B — Monumental Landmark Showcase (DirectorKit + ParticleKit)
   - 20.0s seamless DirectorKit timeline with 4 twilight phases:
     golden_ebb -> amber_reflection -> indigo_tide -> halo_return
   - Animated tidal water shimmer scanlines & rolling Normandy wavelets
   - 4 Zero-GC ParticleKit pools (soft-composited spray & coastal mist)
   - Stepped pixel breathing glow on Archangel spire, rose window & gatehouse
   Strict Zero-GC inside step / updateDirector / render hooks.
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  if (!PC || !PC.Worlds) return;
  const world = PC.Worlds['mont-saint-michel'];
  if (!world) return;

  const DK = PC.DirectorKit;
  const PK = PC.ParticleKit;
  const round = Math.round;
  const sin = Math.sin;
  const cos = Math.cos;
  const floor = Math.floor;

  const LOOP_DURATION = 20.0;
  const TWO_PI = Math.PI * 2;
  const INITIAL_SEED = 1009;

  // Deterministic Zero-GC LCG PRNG for reproducible captures & 20s loops
  let _seed = INITIAL_SEED;
  function rng() {
    _seed = (Math.imul(_seed, 1664525) + 1013904223) >>> 0;
    return _seed / 4294967296;
  }

  // Hoisted constant phase labels & color tables (Strict Zero-GC)
  const PHASE_NAMES = [
    'golden_ebb',
    'amber_reflection',
    'indigo_tide',
    'halo_return'
  ];

  // Twilight mirror shimmer palettes across the 4 phases
  const SHIMMER_COLS_GOLD = ['#ffe4a8', '#f5be78', '#e69f73', '#d8b4a0'];
  const SHIMMER_COLS_ROSE = ['#ffd2a6', '#f2a288', '#d98490', '#b88ea8'];
  const SHIMMER_COLS_INDIGO = ['#a6b4d6', '#8a96bd', '#d4a696', '#7282ad'];

  // Subtle particle palettes (soft desaturated tones)
  const SPRAY_COLS = ['#f0e4d8', '#dce0e8', '#f5d8c2'];
  const SMOKE_COLS = ['#9c94a6', '#847c90', '#b0a4b4'];
  const GLINT_COLS = ['#fff0b8', '#ffd880', '#ffbe70', '#ffffff'];
  const MIST_COLS = ['#d8d0de', '#c8c8dc', '#e4d6d2'];

  // 3 Abbey village chimneys
  const CHIMNEY_POS = [
    [590, 358],
    [710, 336],
    [815, 362]
  ];

  // Shared mutable director state (read by effects or world actors)
  const state = world._directorState || (world._directorState = {
    time: 0,
    phase: PHASE_NAMES[0],
    tidePhase: 0,
    windowGlow: 0.65,
    spireHalo: 0.45,
    mistDensity: 0.55
  });

  function resetDirectorState() {
    state.time = 0;
    state.phase = PHASE_NAMES[0];
    state.tidePhase = 0;
    state.windowGlow = 0.65;
    state.spireHalo = 0.45;
    state.mistDensity = 0.55;
  }

  // --------------------------------------------------------------------------
  // Pre-allocated Offscreen Scratch Canvases (Soft Low-Alpha Particle Layers)
  // Using offscreen buffers lets ParticleKit pools render softly without
  // overwriting caller globalAlpha per particle or allocating per frame.
  // --------------------------------------------------------------------------
  function makeScratchCanvas(w, h) {
    if (typeof document === 'undefined' || !document.createElement) return null;
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return c;
  }

  const SPRAY_OX = 270;
  const SPRAY_OY = 460;
  const sprayCanvas = makeScratchCanvas(700, 240);
  const sprayCtx = sprayCanvas ? sprayCanvas.getContext('2d') : null;

  const SMOKE_OX = 560;
  const SMOKE_OY = 240;
  const smokeCanvas = makeScratchCanvas(380, 140);
  const smokeCtx = smokeCanvas ? smokeCanvas.getContext('2d') : null;

  const MIST_OX = 760;
  const MIST_OY = 570;
  const mistCanvas = makeScratchCanvas(520, 140);
  const mistCtx = mistCanvas ? mistCanvas.getContext('2d') : null;

  // --------------------------------------------------------------------------
  // Pre-allocated TypedArrays for Shimmer Scanlines & Rolling Wavelets
  // --------------------------------------------------------------------------
  const SHIMMER_COUNT = 58;
  const shimmerX = new Float32Array(SHIMMER_COUNT);
  const shimmerY = new Float32Array(SHIMMER_COUNT);
  const shimmerW = new Float32Array(SHIMMER_COUNT);
  const shimmerPhase = new Float32Array(SHIMMER_COUNT);
  const shimmerSpeed = new Float32Array(SHIMMER_COUNT);
  const shimmerColor = new Uint8Array(SHIMMER_COUNT);

  const SANDBAR_WAVE_COUNT = 26;
  const sandWaveX = new Float32Array(SANDBAR_WAVE_COUNT);
  const sandWaveY = new Float32Array(SANDBAR_WAVE_COUNT);
  const sandWaveW = new Float32Array(SANDBAR_WAVE_COUNT);
  const sandWavePhase = new Float32Array(SANDBAR_WAVE_COUNT);

  const RAMPART_WAVE_COUNT = 32;
  const rampWaveX = new Float32Array(RAMPART_WAVE_COUNT);
  const rampWaveY = new Float32Array(RAMPART_WAVE_COUNT);
  const rampWaveW = new Float32Array(RAMPART_WAVE_COUNT);
  const rampWavePhase = new Float32Array(RAMPART_WAVE_COUNT);

  function initGeometryTables() {
    let s = 7331;
    function tRng() {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      return s / 4294967296;
    }

    // Mirror reflection shimmer across x=420..960, y=492..695
    for (let i = 0; i < SHIMMER_COUNT; i++) {
      const fy = i / (SHIMMER_COUNT - 1);
      const y = 492 + fy * 203;
      // Narrower near spire reflection tip (lower y/farther), wider across lower bay
      const center = 688 + (tRng() - 0.5) * (180 + fy * 260);
      const w = 12 + tRng() * (22 + fy * 34);
      shimmerX[i] = Math.max(420, Math.min(960 - w, center - w * 0.5));
      shimmerY[i] = round(y);
      shimmerW[i] = round(w);
      shimmerPhase[i] = tRng() * TWO_PI;
      shimmerSpeed[i] = 1.2 + tRng() * 1.4;
      shimmerColor[i] = floor(tRng() * 4);
    }

    // Wet sandbar rim wavelets across x=290..620, y=640..682
    for (let i = 0; i < SANDBAR_WAVE_COUNT; i++) {
      const u = i / (SANDBAR_WAVE_COUNT - 1);
      sandWaveX[i] = 290 + u * 310 + (tRng() - 0.5) * 14;
      sandWaveY[i] = 640 + u * 34 + sin(u * Math.PI) * 8 + (tRng() - 0.5) * 6;
      sandWaveW[i] = 10 + tRng() * 18;
      sandWavePhase[i] = u * TWO_PI + tRng() * 0.9;
    }

    // Granite island rampart base wavelets across x=415..955, y=488..516
    for (let i = 0; i < RAMPART_WAVE_COUNT; i++) {
      const u = i / (RAMPART_WAVE_COUNT - 1);
      rampWaveX[i] = 415 + u * 524 + (tRng() - 0.5) * 10;
      rampWaveY[i] = 489 + sin(u * Math.PI) * 12 + (tRng() - 0.5) * 10;
      rampWaveW[i] = 12 + tRng() * 20;
      rampWavePhase[i] = u * TWO_PI * 1.5 + tRng() * 0.8;
    }
  }
  initGeometryTables();

  // --------------------------------------------------------------------------
  // 4 Zero-GC ParticleKit Pools
  // --------------------------------------------------------------------------
  const seaSprayPool = PK ? PK.createPool(60) : null;
  const chimneySmokePool = PK ? PK.createPool(70) : null;
  const goldGlintPool = PK ? PK.createPool(55) : null;
  const coastalMistPool = PK ? PK.createPool(45) : null;

  let sprayAccum = 0;
  let smokeAccum = 0;
  let glintAccum = 0;
  let mistAccum = 0;
  let preSeeded = false;

  // Hoisted reusable burst options (Strict Zero-GC)
  const _sprayOpt = {
    count: 1, x: 680, y: 500, spreadX: 46, spreadY: 6,
    speedMin: 6, speedMax: 16, angleMin: -2.5, angleMax: -0.6,
    vxBias: 4, vyBias: -8, gravity: 28, drag: 1.3,
    lifeMin: 0.55, lifeMax: 1.15, sizeMin: 1, sizeMax: 2,
    colors: SPRAY_COLS, rng: rng
  };

  const _smokeOpt = {
    count: 1, x: 590, y: 358, spreadX: 2, spreadY: 1,
    speedMin: 5, speedMax: 10, angleMin: -1.4, angleMax: -0.75,
    vxBias: 9, vyBias: -9, gravity: -2, drag: 0.45,
    lifeMin: 1.8, lifeMax: 3.1, sizeMin: 2, sizeMax: 3,
    colors: SMOKE_COLS, rng: rng
  };

  const _glintOpt = {
    count: 1, x: 688, y: 580, spreadX: 420, spreadY: 160,
    speedMin: 1, speedMax: 4, angleMin: -Math.PI, angleMax: Math.PI,
    vxBias: 0, vyBias: 0, gravity: 0, drag: 0.8,
    lifeMin: 0.45, lifeMax: 1.05, sizeMin: 1, sizeMax: 2,
    colors: GLINT_COLS, rng: rng
  };

  const _spireGlintOpt = {
    count: 4, x: 688, y: 22, spreadX: 10, spreadY: 8,
    speedMin: 8, speedMax: 20, angleMin: 0, angleMax: TWO_PI,
    vxBias: 0, vyBias: 0, gravity: 0, drag: 2.2,
    lifeMin: 0.35, lifeMax: 0.75, sizeMin: 1, sizeMax: 2,
    colors: GLINT_COLS, rng: rng
  };

  const _mistOpt = {
    count: 1, x: 1020, y: 640, spreadX: 460, spreadY: 96,
    speedMin: 4, speedMax: 11, angleMin: -0.18, angleMax: 0.18,
    vxBias: 10, vyBias: -1, gravity: 0, drag: 0.15,
    lifeMin: 2.6, lifeMax: 4.6, sizeMin: 2, sizeMax: 4,
    colors: MIST_COLS, rng: rng
  };

  // Timeline cue callbacks (Zero-GC, no closures created per frame)
  function cueTideLap() {
    if (!seaSprayPool) return;
    _sprayOpt.count = 4;
    _sprayOpt.x = 520 + rng() * 320;
    _sprayOpt.y = 496 + rng() * 14;
    seaSprayPool.spawnBurst(_sprayOpt);
    _sprayOpt.count = 1;
  }

  function cueSpireFlare() {
    if (!goldGlintPool) return;
    goldGlintPool.spawnBurst(_spireGlintOpt);
  }

  function cueSandbarKiss() {
    if (!seaSprayPool) return;
    _sprayOpt.count = 3;
    _sprayOpt.x = 340 + rng() * 220;
    _sprayOpt.y = 656 + rng() * 16;
    seaSprayPool.spawnBurst(_sprayOpt);
    _sprayOpt.count = 1;
  }

  // --------------------------------------------------------------------------
  // 20.0s Seamless DirectorKit Timeline & Locked 1280x720 Camera Track
  // --------------------------------------------------------------------------
  const timeline = DK ? DK.createTimeline(LOOP_DURATION, [
    {
      id: 'golden_ebb',
      start: 0.0,
      end: 5.0,
      cues: [
        { at: 1.6, id: 'ebb_sandbar_kiss', fn: cueSandbarKiss }
      ]
    },
    {
      id: 'amber_reflection',
      start: 5.0,
      end: 10.0,
      cues: [
        { at: 6.2, id: 'amber_spire_flare', fn: cueSpireFlare },
        { at: 8.4, id: 'amber_tide_lap', fn: cueTideLap }
      ]
    },
    {
      id: 'indigo_tide',
      start: 10.0,
      end: 15.0,
      cues: [
        { at: 12.0, id: 'indigo_tide_lap', fn: cueTideLap },
        { at: 13.8, id: 'indigo_sandbar_kiss', fn: cueSandbarKiss }
      ]
    },
    {
      id: 'halo_return',
      start: 15.0,
      end: 20.0,
      cues: [
        { at: 17.2, id: 'return_spire_flare', fn: cueSpireFlare }
      ]
    }
  ], { loop: true }) : null;

  const cameraTrack = DK ? DK.createCameraTrack([
    { t: 0.0, x: 0, y: 0, viewW: 1280, viewH: 720, ease: 'smoothstep' },
    { t: LOOP_DURATION, x: 0, y: 0, viewW: 1280, viewH: 720, ease: 'smoothstep' }
  ]) : null;

  function updateDirectorState(t) {
    const wrapped = ((t % LOOP_DURATION) + LOOP_DURATION) % LOOP_DURATION;
    const u = wrapped / LOOP_DURATION;
    const theta = u * TWO_PI;

    state.time = wrapped;

    // Determine active phase label without allocations
    const phaseIdx = Math.min(3, floor(u * 4));
    state.phase = PHASE_NAMES[phaseIdx];

    // Smooth periodic Normandy tide advance/recede (0..1)
    state.tidePhase = 0.5 - 0.5 * cos(theta);

    // Gentle warm breathing pulse across rose window & village windows
    const duskBoost = 0.5 + 0.5 * sin(theta - 0.6);
    const breath = 0.5 + 0.5 * sin(theta * 4.0);
    state.windowGlow = 0.52 + duskBoost * 0.30 + breath * 0.18;

    // Crisp periodic sunset glint flare at Archangel Michael statue (688, 22)
    const flareA = Math.pow(0.5 + 0.5 * cos(theta - 1.95), 6);
    const flareB = Math.pow(0.5 + 0.5 * cos(theta - 5.40), 6);
    const shimmerPulse = 0.5 + 0.5 * sin(theta * 5.0);
    state.spireHalo = Math.min(1.0, 0.28 + shimmerPulse * 0.18 + Math.max(flareA, flareB) * 0.62);

    // Soft coastal twilight breeze intensity over the salt marsh
    state.mistDensity = 0.48 + 0.36 * (0.5 + 0.5 * sin(theta * 2.0 + 0.5));
  }

  function preSeedPools() {
    if (preSeeded) return;
    preSeeded = true;

    if (seaSprayPool) {
      _sprayOpt.count = 1;
      for (let i = 0; i < 16; i++) {
        _sprayOpt.x = 430 + rng() * 510;
        _sprayOpt.y = 492 + rng() * 20;
        seaSprayPool.spawnBurst(_sprayOpt);
      }
    }

    if (chimneySmokePool) {
      for (let i = 0; i < 18; i++) {
        const ch = CHIMNEY_POS[i % 3];
        const ageShift = rng() * 24;
        _smokeOpt.x = ch[0] + ageShift;
        _smokeOpt.y = ch[1] - ageShift * 0.8;
        chimneySmokePool.spawnBurst(_smokeOpt);
      }
    }

    if (goldGlintPool) {
      for (let i = 0; i < 20; i++) {
        _glintOpt.x = 688;
        _glintOpt.y = 584;
        goldGlintPool.spawnBurst(_glintOpt);
      }
    }

    if (coastalMistPool) {
      for (let i = 0; i < 22; i++) {
        _mistOpt.x = 1020;
        _mistOpt.y = 640;
        coastalMistPool.spawnBurst(_mistOpt);
      }
    }
  }

  // Initial deterministic seed at t=0
  updateDirectorState(0);
  preSeedPools();

  // --------------------------------------------------------------------------
  // Director Update & Lifecycle Hooks
  // --------------------------------------------------------------------------
  world.updateDirector = function (dt, _elapsed, camera) {
    if (!preSeeded) preSeedPools();

    const safeDt = dt > 0 ? (dt > 0.1 ? 0.1 : dt) : 0;
    let t = state.time;

    if (timeline) {
      timeline.step(safeDt);
      t = timeline.getTime();
    } else {
      t = (t + safeDt) % LOOP_DURATION;
    }

    updateDirectorState(t);
    if (cameraTrack) {
      cameraTrack.apply(t, camera);
    }

    // 1. Emit subtle foaming sea spray along granite ramparts & sandbar rim
    if (seaSprayPool) {
      sprayAccum += safeDt * (6 + state.tidePhase * 6);
      while (sprayAccum >= 1) {
        sprayAccum -= 1;
        if (rng() < 0.65) {
          _sprayOpt.x = 420 + rng() * 525;
          _sprayOpt.y = 490 + rng() * 20;
        } else {
          _sprayOpt.x = 300 + rng() * 305;
          _sprayOpt.y = 644 + rng() * 32;
        }
        seaSprayPool.spawnBurst(_sprayOpt);
      }
      seaSprayPool.step(safeDt);
    }

    // 2. Emit warm curling hearth smoke from 3 abbey village chimneys
    if (chimneySmokePool) {
      smokeAccum += safeDt * 7.5;
      while (smokeAccum >= 1) {
        smokeAccum -= 1;
        const ch = CHIMNEY_POS[floor(rng() * 3)];
        _smokeOpt.x = ch[0];
        _smokeOpt.y = ch[1];
        chimneySmokePool.spawnBurst(_smokeOpt);
      }
      chimneySmokePool.step(safeDt);
    }

    // 3. Emit twinkling golden specular glints on wet-sand mirror & spire
    if (goldGlintPool) {
      glintAccum += safeDt * (10 + state.spireHalo * 6);
      while (glintAccum >= 1) {
        glintAccum -= 1;
        if (rng() < 0.88) {
          _glintOpt.x = 688;
          _glintOpt.y = 588;
          goldGlintPool.spawnBurst(_glintOpt);
        } else {
          _spireGlintOpt.count = 1;
          goldGlintPool.spawnBurst(_spireGlintOpt);
          _spireGlintOpt.count = 4;
        }
      }
      goldGlintPool.step(safeDt);
    }

    // 4. Emit gentle sea-breeze mist motes over the right pre-sale salt marsh
    if (coastalMistPool) {
      mistAccum += safeDt * (4.5 * state.mistDensity + 2.0);
      while (mistAccum >= 1) {
        mistAccum -= 1;
        _mistOpt.x = 1020;
        _mistOpt.y = 640;
        coastalMistPool.spawnBurst(_mistOpt);
      }
      coastalMistPool.step(safeDt);
    }
  };

  // Expose deterministic timeline seek helper for QA captures
  world._seekDirector = function (t) {
    if (!preSeeded) preSeedPools();
    if (timeline) {
      timeline.seek(t);
      updateDirectorState(timeline.getTime());
    } else {
      updateDirectorState(t);
    }
  };

  world.disposeDirector = function () {
    if (timeline) timeline.reset();
    if (seaSprayPool) seaSprayPool.clear();
    if (chimneySmokePool) chimneySmokePool.clear();
    if (goldGlintPool) goldGlintPool.clear();
    if (coastalMistPool) coastalMistPool.clear();
    if (PK && typeof PK.clearAll === 'function') PK.clearAll();

    if (sprayCtx) sprayCtx.clearRect(0, 0, sprayCanvas.width, sprayCanvas.height);
    if (smokeCtx) smokeCtx.clearRect(0, 0, smokeCanvas.width, smokeCanvas.height);
    if (mistCtx) mistCtx.clearRect(0, 0, mistCanvas.width, mistCanvas.height);

    sprayAccum = 0;
    smokeAccum = 0;
    glintAccum = 0;
    mistAccum = 0;
    preSeeded = false;
    _seed = INITIAL_SEED;
    resetDirectorState();
  };

  const _prevDisposeWorld = typeof world.disposeWorld === 'function' ? world.disposeWorld : null;
  world.disposeWorld = function () {
    world.disposeDirector();
    if (_prevDisposeWorld) _prevDisposeWorld.call(this);
  };

  // --------------------------------------------------------------------------
  // Render Helpers (Strict Zero-GC)
  // --------------------------------------------------------------------------
  function renderMirrorShimmer(ctx, t) {
    const phase = state.phase;
    const cols = phase === 'indigo_tide'
      ? SHIMMER_COLS_INDIGO
      : (phase === 'amber_reflection' ? SHIMMER_COLS_ROSE : SHIMMER_COLS_GOLD);

    const tideShift = (state.tidePhase - 0.5) * 4.0;
    const baseAlpha = phase === 'indigo_tide' ? 0.24 : 0.30;

    for (let i = 0; i < SHIMMER_COUNT; i++) {
      const wave = sin(t * shimmerSpeed[i] + shimmerPhase[i]);
      if (wave < -0.25) continue;
      const dx = round(wave * 5.0 + tideShift * (0.4 + (i / SHIMMER_COUNT) * 0.6));
      const x = round(shimmerX[i]) + dx;
      const y = round(shimmerY[i]);
      const w = round(shimmerW[i] + wave * 4.0);
      if (w <= 2) continue;

      ctx.globalAlpha = baseAlpha * (0.35 + (wave + 0.25) * 0.52);
      ctx.fillStyle = cols[shimmerColor[i]];
      ctx.fillRect(x, y, w, (i & 3) === 0 ? 2 : 1);
    }
    ctx.globalAlpha = 1;
  }

  function renderTidalWavelets(ctx, t) {
    const tide = state.tidePhase;
    const tideAdvance = (tide - 0.5) * 6.0;

    // 1. Wet sandbar rim wavelets (x=290..620, y=640..682)
    for (let i = 0; i < SANDBAR_WAVE_COUNT; i++) {
      const p = sin(t * 1.45 + sandWavePhase[i]);
      const lx = round(sandWaveX[i] + p * 3.0);
      const ly = round(sandWaveY[i] + tideAdvance * 0.55 + p * 2.0);
      const lw = round(sandWaveW[i] + p * 3.0);
      if (lw < 4) continue;

      // Soft apricot-silver foam crest
      ctx.globalAlpha = 0.22 + 0.16 * (0.5 + 0.5 * p);
      ctx.fillStyle = '#f2dec8';
      ctx.fillRect(lx, ly, lw, 1);

      // Faint trailing water ripple line
      ctx.globalAlpha = 0.12 + 0.08 * (0.5 + 0.5 * p);
      ctx.fillStyle = '#d4c4cc';
      ctx.fillRect(lx + 2, ly + 2, lw - 4, 1);
    }

    // 2. Granite island rampart base wavelets (x=415..955, y=488..516)
    for (let i = 0; i < RAMPART_WAVE_COUNT; i++) {
      const p = sin(t * 1.65 + rampWavePhase[i]);
      const lx = round(rampWaveX[i] + p * 2.5);
      const ly = round(rampWaveY[i] + tideAdvance * 0.4 + p * 1.6);
      const lw = round(rampWaveW[i] + p * 3.5);
      if (lw < 4) continue;

      ctx.globalAlpha = 0.24 + 0.16 * (0.5 + 0.5 * p);
      ctx.fillStyle = (i & 1) === 0 ? '#f0e2d6' : '#f2c8b0';
      ctx.fillRect(lx, ly, lw, 1);

      ctx.globalAlpha = 0.11 + 0.08 * (0.5 + 0.5 * p);
      ctx.fillStyle = '#c8c0d4';
      ctx.fillRect(lx + 1, ly + 2, lw - 2, 1);
    }

    ctx.globalAlpha = 1;
  }

  function renderSoftPool(ctx, pool, sCanvas, sCtx, ox, oy, alpha) {
    if (!pool || pool.getActiveCount() === 0) return;
    if (sCtx && sCanvas) {
      sCtx.clearRect(0, 0, sCanvas.width, sCanvas.height);
      pool.render(sCtx, ox, oy);
      ctx.globalAlpha = alpha;
      ctx.drawImage(sCanvas, ox, oy);
      ctx.globalAlpha = 1;
    } else {
      pool.render(ctx, 0, 0);
    }
  }

  function fillPixelDisc(ctx, cx, cy, r) {
    const r2 = r * r;
    for (let dy = -r; dy <= r; dy++) {
      const span = floor(Math.sqrt(r2 - dy * dy));
      if (span >= 0) {
        ctx.fillRect(cx - span, cy + dy, span * 2 + 1, 1);
      }
    }
  }

  function renderSpireAndWindowGlows(ctx, t) {
    const halo = state.spireHalo;
    const glow = state.windowGlow;

    // 1. Golden Archangel Michael statue halo & glint flare at (688, 22)
    if (halo > 0.05) {
      // Soft outer amber halo (rounded scanline pixel disc)
      ctx.globalAlpha = 0.09 * halo;
      ctx.fillStyle = '#ffd880';
      fillPixelDisc(ctx, 688, 22, 13);

      ctx.globalAlpha = 0.20 * halo;
      ctx.fillStyle = '#ffebad';
      fillPixelDisc(ctx, 688, 22, 7);

      // Crisp 4-point sunset specular glint cross
      if (halo > 0.42) {
        const ray = round(6 + (halo - 0.42) * 14);
        ctx.globalAlpha = 0.45 * halo;
        ctx.fillStyle = '#fff8dc';
        ctx.fillRect(688 - ray, 22, ray * 2 + 1, 1);
        ctx.fillRect(688, 22 - ray, 1, ray * 2 + 1);
        ctx.fillRect(687, 21, 3, 3);
      }
    }

    // 2. Abbey central rose window warm breathing glow at (688, 178)
    const rosePulse = glow * (0.90 + 0.10 * sin(t * 1.9));
    ctx.globalAlpha = 0.10 * rosePulse;
    ctx.fillStyle = '#ffb85c';
    fillPixelDisc(ctx, 688, 178, 13);

    ctx.globalAlpha = 0.20 * rosePulse;
    ctx.fillStyle = '#ffdf96';
    fillPixelDisc(ctx, 688, 178, 7);

    // 3. Fortified gatehouse archway warm lantern breathing glow at (520, 476)
    const gatePulse = glow * (0.86 + 0.14 * sin(t * 2.3 + 1.1));
    ctx.globalAlpha = 0.14 * gatePulse;
    ctx.fillStyle = '#ffaf52';
    ctx.fillRect(512, 468, 16, 16);
    ctx.fillRect(509, 472, 22, 8);

    ctx.globalAlpha = 0.26 * gatePulse;
    ctx.fillStyle = '#ffe29c';
    ctx.fillRect(516, 472, 8, 8);

    ctx.globalAlpha = 1;
  }

  // --------------------------------------------------------------------------
  // World Render Hooks
  // --------------------------------------------------------------------------
  world.renderBehindEntities = function (ctx, t) {
    renderMirrorShimmer(ctx, t);
    renderTidalWavelets(ctx, t);
    renderSoftPool(ctx, seaSprayPool, sprayCanvas, sprayCtx, SPRAY_OX, SPRAY_OY, 0.26);
    if (goldGlintPool) goldGlintPool.render(ctx, 0, 0);
  };

  world.renderAboveEntities = function (ctx, t) {
    renderSoftPool(ctx, chimneySmokePool, smokeCanvas, smokeCtx, SMOKE_OX, SMOKE_OY, 0.34);
    renderSoftPool(ctx, coastalMistPool, mistCanvas, mistCtx, MIST_OX, MIST_OY, 0.16 + 0.08 * state.mistDensity);
    renderSpireAndWindowGlows(ctx, t);
  };
})(window);

(function(PC){
  'use strict';
  const world=PC.Worlds['mont-saint-michel'], cfg=world.config;
  const {path,route,rect:r,oval:o,line:l,shade,lamp,tree,awning,rng}=PC.Craft;
  const behind=world.renderBehindEntities;
  world.renderBehindEntities=function(c,t,config,math,atlas){
    if(behind)behind.call(world,c,t,config,math,atlas);
    const spot=PC.DialogueSystem.active?PC.DialogueSystem.landmark.id:'';

    if(spot==='abbey_mont_saint_michel'||spot==='la_merveille'){
      for(let k=0;k<8;k++){
        const x=640+k*13,y=210+Math.round(5*Math.sin(t*3+k));
        r(c,x,y,3,8,'#fff3a0');
      }
    }
  };
})(window.PixelCity);
