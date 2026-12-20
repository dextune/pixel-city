/* ==========================================================================
   World Pack: Petra, Jordan — effects.js
   Track B — Monumental Landmark Showcase (DirectorKit + ParticleKit)
   - 20.0s seamless DirectorKit timeline with 4 canyon light phases:
     golden_shaft -> amber_glow -> rose_dusk -> torch_return
   - Cached cliff-clipped diagonal Siq sunbeam shafts (~32 deg) extending
     from y=0 sky slit & dithered sand caustic pool
   - 3 Zero-GC ParticleKit pools (soft offscreen scratch compositing):
     sandstone dust motes, Bedouin hearth embers & curling tea-fire smoke
     anchored at (986, 594)
   - Single-source-of-truth Nabataean channel shimmer reading directly from
     PC.PetraPasses.channelCenterX / channelHalfWidth (y=526..718),
     warm arched Bayer-dithered portal torchlight, softly dithered luminaria
     & firepit bounce pools (zero rectangular boxes), cliff-masked Siq stars,
     and delicate incense wisps rising from both Nabataean altar tops
   - Occasional delicate rose-dust breeze streaks low across the wadi floor
   Strict Zero-GC inside step / updateDirector / cue / render hooks.
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  if (!PC || !PC.Worlds) return;
  const world = PC.Worlds.petra;
  if (!world) return;

  const DK = PC.DirectorKit;
  const PK = PC.ParticleKit;
  const round = Math.round;
  const floor = Math.floor;
  const sin = Math.sin;
  const cos = Math.cos;
  const sqrt = Math.sqrt;

  const LOOP_DURATION = 20.0;
  const TWO_PI = Math.PI * 2;
  const INITIAL_SEED = 1812;
  const SUN_SLOPE_DX_DY = 0.62486935; // exact tan(32 deg) matching backdrop-pass1.js

  // Deterministic Zero-GC LCG PRNG for reproducible captures & 20s loops
  let _seed = INITIAL_SEED;
  function rng() {
    _seed = (Math.imul(_seed, 1664525) + 1013904223) >>> 0;
    return _seed / 4294967296;
  }

  // Hoisted 4x4 ordered-dither threshold matrix (Strict Zero-GC)
  const BAYER16 = new Float32Array([
     0 / 16,  8 / 16,  2 / 16, 10 / 16,
    12 / 16,  4 / 16, 14 / 16,  6 / 16,
     3 / 16, 11 / 16,  1 / 16,  9 / 16,
    15 / 16,  7 / 16, 13 / 16,  5 / 16
  ]);

  // Hoisted constant phase labels & pure-hex color tables (Strict Zero-GC)
  const PHASE_NAMES = [
    'golden_shaft',
    'amber_glow',
    'rose_dusk',
    'torch_return'
  ];

  // Sunbeam core / mid / edge hex palettes across the 4 phases
  const BEAM_COLS_GOLDEN = ['#ffdf98', '#f5c16c', '#e8a856'];
  const BEAM_COLS_AMBER = ['#ffd280', '#f2a852', '#df8844'];
  const BEAM_COLS_ROSE = ['#f5b090', '#de8a78', '#c06c74'];
  const BEAM_COLS_RETURN = ['#f2ba84', '#d89268', '#b87664'];

  // Water channel shimmer palettes (Nabataean spring reflection tones)
  const CHAN_COLS_DAY = ['#b8e0e4', '#8cc0c7', '#f0cf9e', '#d6eef0'];
  const CHAN_COLS_DUSK = ['#a4c2d4', '#7ea2b8', '#dfa89c', '#c898a8'];

  // Particle & atmospheric pure-hex palettes
  const DUST_COLS = ['#fff0be', '#f7cf86', '#eab676', '#ffe4a6'];
  const EMBER_COLS = ['#fff0a8', '#ffc454', '#ff8c38', '#e85a24'];
  const SMOKE_COLS = ['#94889c', '#7c7085', '#a698aa', '#6a6076'];
  const STAR_COLS = ['#fff6e4', '#e4eeff', '#ffe8cc', '#d4e2ff'];
  const STREAK_COLS = ['#e8b8a4', '#f2cfa8', '#d69b8a'];

  // Locked clay luminaria coordinates (8 portico step + 4 forecourt path)
  const LUMINARIA_COUNT = 12;
  const LUMINARIA_X = new Int16Array([
    418, 462, 526, 578, 702, 754, 818, 862,
    388, 504, 772, 892
  ]);
  const LUMINARIA_Y = new Int16Array([
    514, 516, 516, 516, 516, 516, 516, 514,
    636, 646, 646, 636
  ]);
  const LUMINARIA_PHASE = new Float32Array(LUMINARIA_COUNT);
  const LUMINARIA_FREQ = new Uint8Array([
    5, 7, 6, 8, 7, 5, 8, 6,
    6, 8, 5, 7
  ]);

  // Locked Bedouin tea hearth firepit anchor (Round 2: moved west to alcove center)
  const FIREPIT_X = 986;
  const FIREPIT_Y = 594;

  // Shifted Nabataean altar incense tops (matching sprites.js / map-config.js)
  const ALTAR_COUNT = 2;
  const ALTAR_X = new Int16Array([342, 938]);
  const ALTAR_Y = new Int16Array([488, 488]);
  const ALTAR_PHASE = new Float32Array([0.0, 2.7]);
  const ALTAR_WISP_COUNT = 4;
  const ALTAR_WISP_COLS = ['#e8dbe2', '#cfbfcc', '#f2e0d4'];

  // Shared mutable director state
  const state = world._directorState || (world._directorState = {
    time: 0,
    phase: PHASE_NAMES[0],
    sunbeamIntensity: 0.8,
    portalGlow: 0.68,
    hearthPulse: 0.72,
    dustAlpha: 0.78
  });

  // --------------------------------------------------------------------------
  // Pre-allocated Offscreen Scratch Canvases (Soft Low-Alpha Compositing)
  // --------------------------------------------------------------------------
  function makeScratchCanvas(w, h) {
    if (typeof document === 'undefined' || !document.createElement) return null;
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const cctx = c.getContext('2d');
    if (cctx) cctx.imageSmoothingEnabled = false;
    return c;
  }

  const BEAM_OX = 344;
  const BEAM_OY = 0;
  const beamCanvas = makeScratchCanvas(556, 576);
  const beamCtx = beamCanvas ? beamCanvas.getContext('2d') : null;
  let _cachedBeamPhase = -1;
  let _cachedBeamCliffReady = false;
  let _cachedBeamBrowReady = false;

  const DUST_OX = 360;
  const DUST_OY = 96;
  const dustCanvas = makeScratchCanvas(540, 448);
  const dustCtx = dustCanvas ? dustCanvas.getContext('2d') : null;

  const SMOKE_OX = 922;
  const SMOKE_OY = 436;
  const smokeCanvas = makeScratchCanvas(164, 176);
  const smokeCtx = smokeCanvas ? smokeCanvas.getContext('2d') : null;

  const EMBER_OX = 932;
  const EMBER_OY = 486;
  const emberCanvas = makeScratchCanvas(124, 124);
  const emberCtx = emberCanvas ? emberCanvas.getContext('2d') : null;

  // Pre-baked Bayer-dithered light stamps (cuts thousands of per-frame fillRects to ~15 drawImages)
  const PORTAL_OX = 600;
  const PORTAL_OY = 388;
  const portalCanvas = makeScratchCanvas(80, 114);
  const portalCtx = portalCanvas ? portalCanvas.getContext('2d') : null;

  const LUM_BG_OX = 16;
  const LUM_BG_OY = 10;
  const lumBgCanvas = makeScratchCanvas(32, 24);
  const lumBgCtx = lumBgCanvas ? lumBgCanvas.getContext('2d') : null;

  const LUM_FG_OX = 22;
  const LUM_FG_OY = 12;
  const lumFgCanvas = makeScratchCanvas(44, 28);
  const lumFgCtx = lumFgCanvas ? lumFgCanvas.getContext('2d') : null;

  const HEARTH_OX = 944;
  const HEARTH_OY = 576;
  const hearthCanvas = makeScratchCanvas(86, 36);
  const hearthCtx = hearthCanvas ? hearthCanvas.getContext('2d') : null;

  let _lightStampsBaked = false;

  // --------------------------------------------------------------------------
  // Pre-allocated TypedArray Geometry Tables
  // --------------------------------------------------------------------------
  const CHANNEL_RIPPLE_COUNT = 38;
  const CHANNEL_Y_MIN = 526;
  const CHANNEL_Y_SPAN = 192; // covers y=526..718
  const chanU = new Float32Array(CHANNEL_RIPPLE_COUNT);
  const chanY0 = new Float32Array(CHANNEL_RIPPLE_COUNT);
  const chanW = new Uint8Array(CHANNEL_RIPPLE_COUNT);
  const chanPhase = new Float32Array(CHANNEL_RIPPLE_COUNT);
  const chanLoopMul = new Uint8Array(CHANNEL_RIPPLE_COUNT);
  const chanFreq = new Uint8Array(CHANNEL_RIPPLE_COUNT);
  const chanColor = new Uint8Array(CHANNEL_RIPPLE_COUNT);

  const STAR_COUNT = 22;
  const starX = new Int16Array(STAR_COUNT);
  const starY = new Int16Array(STAR_COUNT);
  const starPhase = new Float32Array(STAR_COUNT);
  const starFreq = new Uint8Array(STAR_COUNT);
  const starArm = new Uint8Array(STAR_COUNT);
  const starColor = new Uint8Array(STAR_COUNT);
  const starValid = new Uint8Array(STAR_COUNT);
  let _starsValidated = false;

  const STREAK_COUNT = 6;
  const streakX0 = new Float32Array(STREAK_COUNT);
  const streakY = new Int16Array(STREAK_COUNT);
  const streakLen = new Int16Array(STREAK_COUNT);
  const streakPhase = new Float32Array(STREAK_COUNT);
  const streakTravel = new Float32Array(STREAK_COUNT);
  const streakColor = new Uint8Array(STREAK_COUNT);

  // Hoisted scratch state
  let _sunMain = 0.7;
  let _phaseIdx = 0;

  function initGeometryTables() {
    let s = 3197;
    function tRng() {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      return s / 4294967296;
    }

    for (let i = 0; i < LUMINARIA_COUNT; i++) {
      LUMINARIA_PHASE[i] = tRng() * TWO_PI;
    }

    // Left Nabataean spring channel ripples (normalized offset inside trough width)
    for (let i = 0; i < CHANNEL_RIPPLE_COUNT; i++) {
      chanU[i] = 0.14 + tRng() * 0.72;
      chanY0[i] = tRng() * CHANNEL_Y_SPAN;
      chanW[i] = 3 + floor(tRng() * 5);
      chanPhase[i] = tRng() * TWO_PI;
      chanLoopMul[i] = (i & 3) === 0 ? 2 : 1;
      chanFreq[i] = 3 + (i % 5);
      chanColor[i] = floor(tRng() * 4);
    }

    // Upper Siq twilight stars inside (400..860, 8..82), clustered toward open slit
    for (let i = 0; i < STAR_COUNT; i++) {
      let sx = 448 + tRng() * 368;
      let sy = 10 + tRng() * 56;
      if (i < 2) {
        sx = 434 + tRng() * 24;
        sy = 12 + tRng() * 20;
      } else if (i >= STAR_COUNT - 2) {
        sx = 816 + tRng() * 28;
        sy = 12 + tRng() * 20;
      } else if (i >= 14 && i < 19) {
        sx = 505 + tRng() * 255;
        sy = 44 + tRng() * 30;
      }
      starX[i] = round(sx);
      starY[i] = round(sy);
      starPhase[i] = tRng() * TWO_PI;
      starFreq[i] = 2 + (i % 4);
      starArm[i] = (i % 3 === 0) ? 1 : 0;
      starColor[i] = floor(tRng() * 4);
      starValid[i] = 1;
    }

    // Delicate rose-dust breeze streaks low across sandy wadi floor
    for (let i = 0; i < STREAK_COUNT; i++) {
      streakX0[i] = 260 + tRng() * 280;
      streakY[i] = round(566 + (i / (STREAK_COUNT - 1)) * 114 + (tRng() - 0.5) * 14);
      streakLen[i] = round(38 + tRng() * 48);
      streakPhase[i] = i / STREAK_COUNT;
      streakTravel[i] = 240 + tRng() * 200;
      streakColor[i] = i % 3;
    }
  }
  initGeometryTables();

  // Single-source-of-truth cliff edge queries from backdrop-pass1.js (with clean fallback)
  function queryLeftCliff(y) {
    const pp = PC.PetraPasses;
    if (pp && PC.ShaderKit && typeof pp.leftCliffEdgeX === 'function') {
      return pp.leftCliffEdgeX(y);
    }
    let t = (y - 508) / 212;
    if (t < 0) t = 0;
    else if (t > 1) t = 1;
    return y < 508 ? (430 - y * 0.344) : round(255 - t * 60);
  }

  function queryRightCliff(y) {
    const pp = PC.PetraPasses;
    if (pp && PC.ShaderKit && typeof pp.rightCliffEdgeX === 'function') {
      return pp.rightCliffEdgeX(y);
    }
    let t = (y - 508) / 212;
    if (t < 0) t = 0;
    else if (t > 1) t = 1;
    return y < 508 ? (850 + y * 0.354) : round(1030 + t * 45);
  }

  // Single-source-of-truth Nabataean channel queries from backdrop-pass3.js (with clean fallback)
  function queryChannelCenterX(y) {
    const pp = PC.PetraPasses;
    if (pp && typeof pp.channelCenterX === 'function') {
      return pp.channelCenterX(y);
    }
    let t = (y - 520) / 194;
    if (t < 0) t = 0;
    else if (t > 1) t = 1;
    const edge = queryLeftCliff(y);
    const val = edge + 2 + t * 18;
    return val < 214 ? 214 : (val > 248 ? 248 : val);
  }

  function queryChannelHalfWidth(y) {
    const pp = PC.PetraPasses;
    if (pp && typeof pp.channelHalfWidth === 'function') {
      return pp.channelHalfWidth(y);
    }
    let t = (y - 520) / 194;
    if (t < 0) t = 0;
    else if (t > 1) t = 1;
    return 8 + t * 8;
  }

  function validateStarsOnce() {
    if (_starsValidated) return;
    const pp = PC.PetraPasses;
    if (!pp || !PC.ShaderKit || typeof pp.leftCliffEdgeX !== 'function') return;
    _starsValidated = true;
    for (let i = 0; i < STAR_COUNT; i++) {
      const sx = starX[i];
      const sy = starY[i];
      const lx = pp.leftCliffEdgeX(sy);
      const rx = pp.rightCliffEdgeX(sy);
      const cy = typeof pp.cliffCrownY === 'function' ? pp.cliffCrownY(sx) : 82;
      if (sx >= lx + 8 && sx <= rx - 8 && sy >= 8 && sy <= cy - 8) {
        starValid[i] = 1;
      } else {
        starValid[i] = 0;
      }
    }
  }

  // --------------------------------------------------------------------------
  // 3 Zero-GC ParticleKit Pools (Allocated ONCE at module scope)
  // --------------------------------------------------------------------------
  const dustPool = PK ? PK.createPool(64) : null;
  const emberPool = PK ? PK.createPool(48) : null;
  const hearthSmokePool = PK ? PK.createPool(64) : null;

  let dustAccum = 0;
  let emberAccum = 0;
  let smokeAccum = 0;
  let preSeeded = false;

  // Hoisted reusable burst option records (Strict Zero-GC)
  const _dustOpt = {
    count: 1, x: 580, y: 280, spreadX: 40, spreadY: 16,
    speedMin: 2, speedMax: 6, angleMin: -0.8, angleMax: 1.2,
    vxBias: 4.5, vyBias: -2.0, gravity: 0.35, drag: 0.25,
    lifeMin: 2.2, lifeMax: 4.8, sizeMin: 1, sizeMax: 2,
    colors: DUST_COLS, rng: rng
  };

  const _emberOpt = {
    count: 1, x: FIREPIT_X, y: FIREPIT_Y, spreadX: 8, spreadY: 3,
    speedMin: 14, speedMax: 32, angleMin: -1.92, angleMax: -1.2,
    vxBias: 4, vyBias: -14, gravity: -8, drag: 0.72,
    lifeMin: 0.65, lifeMax: 1.55, sizeMin: 1, sizeMax: 2,
    colors: EMBER_COLS, rng: rng
  };

  const _smokeOpt = {
    count: 1, x: FIREPIT_X, y: FIREPIT_Y - 4, spreadX: 6, spreadY: 2,
    speedMin: 5, speedMax: 11, angleMin: -1.78, angleMax: -1.08,
    vxBias: 6, vyBias: -13, gravity: -3, drag: 0.34,
    lifeMin: 2.0, lifeMax: 3.8, sizeMin: 2, sizeMax: 3,
    colors: SMOKE_COLS, rng: rng
  };

  function spawnCorridorDust(count) {
    if (!dustPool) return;
    _dustOpt.count = 1;
    for (let i = 0; i < count; i++) {
      const v = rng();
      const dy = 120 + v * 390;
      const cx = 462 + dy * SUN_SLOPE_DX_DY;
      const hw = 46 + v * 38;
      let dx = cx + (rng() - 0.5) * 2 * hw;
      if (dx < 392) dx = 392;
      else if (dx > 812) dx = 812;
      _dustOpt.x = dx;
      _dustOpt.y = dy;
      dustPool.spawnBurst(_dustOpt);
    }
  }

  // Timeline cue callbacks (Zero-GC, hoisted functions)
  function cueDustSwirl() {
    spawnCorridorDust(5);
  }

  function cueHearthCrackle() {
    if (!emberPool) return;
    _emberOpt.count = 6;
    _emberOpt.x = FIREPIT_X;
    _emberOpt.y = FIREPIT_Y;
    emberPool.spawnBurst(_emberOpt);
    _emberOpt.count = 1;
  }

  function cueHearthPuff() {
    if (!hearthSmokePool) return;
    _smokeOpt.count = 4;
    _smokeOpt.x = FIREPIT_X;
    _smokeOpt.y = FIREPIT_Y - 4;
    hearthSmokePool.spawnBurst(_smokeOpt);
    _smokeOpt.count = 1;
  }

  // --------------------------------------------------------------------------
  // 20.0s Seamless DirectorKit Timeline & Locked 1280x720 Camera Track
  // --------------------------------------------------------------------------
  const timeline = DK ? DK.createTimeline(LOOP_DURATION, [
    {
      id: 'golden_shaft',
      start: 0.0,
      end: 5.0,
      cues: [
        { at: 1.8, id: 'dust_swell_dawn', fn: cueDustSwirl }
      ]
    },
    {
      id: 'amber_glow',
      start: 5.0,
      end: 10.0,
      cues: [
        { at: 6.4, id: 'hearth_crackle_amber', fn: cueHearthCrackle },
        { at: 8.2, id: 'dust_swell_amber', fn: cueDustSwirl }
      ]
    },
    {
      id: 'rose_dusk',
      start: 10.0,
      end: 15.0,
      cues: [
        { at: 11.8, id: 'hearth_crackle_dusk', fn: cueHearthCrackle },
        { at: 13.6, id: 'hearth_smoke_puff', fn: cueHearthPuff }
      ]
    },
    {
      id: 'torch_return',
      start: 15.0,
      end: 20.0,
      cues: [
        { at: 16.5, id: 'hearth_crackle_return', fn: cueHearthCrackle },
        { at: 18.4, id: 'dust_swell_return', fn: cueDustSwirl }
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

    const phaseIdx = Math.min(3, floor(u * 4));
    _phaseIdx = phaseIdx;
    state.phase = PHASE_NAMES[phaseIdx];

    // Integer-harmonic periodic curves so t=20s joins t=0s seamlessly
    const sunMain = 0.5 + 0.5 * cos(theta - 1.15);
    const sunShimmer = 0.5 + 0.5 * sin(theta * 3.0);
    _sunMain = sunMain;
    state.sunbeamIntensity = 0.42 + 0.46 * sunMain + 0.12 * sunShimmer;

    const duskWeight = 1.0 - sunMain;
    const torchBreath = 0.5 + 0.5 * sin(theta * 5.0 + 0.4);
    const torchFlutter = 0.5 + 0.5 * cos(theta * 9.0 - 0.7);
    state.portalGlow = 0.46 + 0.34 * duskWeight + 0.13 * torchBreath + 0.07 * torchFlutter;

    const hearthBase = 0.5 + 0.5 * cos(theta - 4.1);
    const hearthFlicker = 0.5 + 0.5 * sin(theta * 7.0 + 1.2);
    const hearthPop = 0.5 + 0.5 * cos(theta * 13.0);
    state.hearthPulse = 0.52 + 0.24 * hearthBase + 0.16 * hearthFlicker + 0.08 * hearthPop;

    state.dustAlpha = 0.36 + 0.50 * sunMain + 0.14 * (0.5 + 0.5 * cos(theta * 4.0));
  }

  function resetDirectorState() {
    updateDirectorState(0);
  }

  function preSeedPools() {
    if (preSeeded) return;
    preSeeded = true;

    spawnCorridorDust(38);

    if (emberPool) {
      _emberOpt.count = 1;
      for (let i = 0; i < 14; i++) {
        const rise = rng() * 34;
        _emberOpt.x = FIREPIT_X + (rng() - 0.5) * 10 + rise * 0.12;
        _emberOpt.y = FIREPIT_Y - rise;
        emberPool.spawnBurst(_emberOpt);
      }
    }

    if (hearthSmokePool) {
      _smokeOpt.count = 1;
      for (let i = 0; i < 20; i++) {
        const rise = rng() * 68;
        _smokeOpt.x = FIREPIT_X + rise * 0.24 + (rng() - 0.5) * 8;
        _smokeOpt.y = FIREPIT_Y - 4 - rise;
        hearthSmokePool.spawnBurst(_smokeOpt);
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

    // 1. Sunbeam sandstone dust motes drifting inside the ~32 deg corridor
    if (dustPool) {
      dustAccum += safeDt * (7.0 + state.sunbeamIntensity * 6.0);
      while (dustAccum >= 1) {
        dustAccum -= 1;
        spawnCorridorDust(1);
      }
      dustPool.step(safeDt);
    }

    // 2. Bedouin tea hearth rising embers at (986, 594)
    if (emberPool) {
      emberAccum += safeDt * (7.0 + state.hearthPulse * 6.0);
      while (emberAccum >= 1) {
        emberAccum -= 1;
        _emberOpt.x = FIREPIT_X;
        _emberOpt.y = FIREPIT_Y;
        emberPool.spawnBurst(_emberOpt);
      }
      emberPool.step(safeDt);
    }

    // 3. Bedouin tea hearth faint curling smoke wisps above (986, 590)
    if (hearthSmokePool) {
      smokeAccum += safeDt * 5.8;
      while (smokeAccum >= 1) {
        smokeAccum -= 1;
        _smokeOpt.x = FIREPIT_X;
        _smokeOpt.y = FIREPIT_Y - 4;
        hearthSmokePool.spawnBurst(_smokeOpt);
      }
      hearthSmokePool.step(safeDt);
    }
  };

  // Expose deterministic seek helper for QA captures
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
    if (dustPool) dustPool.clear();
    if (emberPool) emberPool.clear();
    if (hearthSmokePool) hearthSmokePool.clear();
    if (PK && typeof PK.clearAll === 'function') PK.clearAll();

    if (beamCtx && beamCanvas) beamCtx.clearRect(0, 0, beamCanvas.width, beamCanvas.height);
    if (dustCtx && dustCanvas) dustCtx.clearRect(0, 0, dustCanvas.width, dustCanvas.height);
    if (smokeCtx && smokeCanvas) smokeCtx.clearRect(0, 0, smokeCanvas.width, smokeCanvas.height);
    if (emberCtx && emberCanvas) emberCtx.clearRect(0, 0, emberCanvas.width, emberCanvas.height);
    if (portalCtx && portalCanvas) portalCtx.clearRect(0, 0, portalCanvas.width, portalCanvas.height);
    if (lumBgCtx && lumBgCanvas) lumBgCtx.clearRect(0, 0, lumBgCanvas.width, lumBgCanvas.height);
    if (lumFgCtx && lumFgCanvas) lumFgCtx.clearRect(0, 0, lumFgCanvas.width, lumFgCanvas.height);
    if (hearthCtx && hearthCanvas) hearthCtx.clearRect(0, 0, hearthCanvas.width, hearthCanvas.height);

    _cachedBeamPhase = -1;
    _cachedBeamCliffReady = false;
    _cachedBeamBrowReady = false;
    _lightStampsBaked = false;
    _starsValidated = false;
    dustAccum = 0;
    emberAccum = 0;
    smokeAccum = 0;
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
  // Pure-Integer Pixel Render Helpers (Strict Zero-GC, Bayer-Dithered Soft Edges)
  // --------------------------------------------------------------------------
  function fillDitheredEllipse(ctx, cx, cy, rx, ry, minX, maxX, minY, maxY, innerRatio) {
    if (rx <= 0 || ry <= 0) return;
    const icx = round(cx);
    const icy = round(cy);
    const y0 = Math.max(minY, icy - ry);
    const y1 = Math.min(maxY, icy + ry);
    const invRx2 = 1 / (rx * rx);
    const invRy2 = 1 / (ry * ry);
    const innerR2 = innerRatio * innerRatio;
    const featherDenom = 1 - innerRatio > 0.001 ? (1 - innerRatio) : 0.001;

    for (let py = y0; py <= y1; py++) {
      const dy = py - icy;
      const ny2 = dy * dy * invRy2;
      if (ny2 > 1) continue;
      const span = floor(rx * sqrt(1 - ny2));
      const x0 = Math.max(minX, icx - span);
      const x1 = Math.min(maxX, icx + span);
      if (x1 < x0) continue;

      const rowOff = (py & 3) << 2;
      let runStart = -1;
      for (let px = x0; px <= x1; px++) {
        const dx = px - icx;
        const d2 = dx * dx * invRx2 + ny2;
        let keep = false;
        if (d2 <= innerR2) {
          keep = true;
        } else if (d2 <= 1) {
          const prob = 1 - (sqrt(d2) - innerRatio) / featherDenom;
          keep = prob > BAYER16[rowOff | (px & 3)];
        }
        if (keep) {
          if (runStart < 0) runStart = px;
        } else if (runStart >= 0) {
          ctx.fillRect(runStart, py, px - runStart, 1);
          runStart = -1;
        }
      }
      if (runStart >= 0) {
        ctx.fillRect(runStart, py, x1 + 1 - runStart, 1);
      }
    }
  }

  function renderSoftPool(ctx, pool, sCanvas, sCtx, ox, oy, alpha) {
    if (!pool || pool.getActiveCount() === 0) return;
    if (sCtx && sCanvas && sCanvas.width > 0 && sCanvas.height > 0) {
      sCtx.clearRect(0, 0, sCanvas.width, sCanvas.height);
      pool.render(sCtx, ox, oy);
      ctx.globalAlpha = alpha;
      ctx.drawImage(sCanvas, ox, oy);
      ctx.globalAlpha = 1;
    } else {
      ctx.globalAlpha = alpha;
      pool.render(ctx, 0, 0);
      ctx.globalAlpha = 1;
    }
  }

  // Bake one cliff-clipped stepped shaft starting cleanly from y=0 sky slit (runs on phase switch)
  function bakeOneShaft(sctx, yStart, yEnd, x0L, x0R, strength, cols, hasBrow) {
    const spanY = yEnd - yStart;
    if (spanY <= 0) return;
    const pp = PC.PetraPasses;
    for (let y = yStart; y < yEnd; y += 2) {
      const progress = (y - yStart) / spanY;
      // Full continuous luminance through upper sky slit & curved cliff brow (y=0..88);
      // feather smoothly only across the lower 28% approaching sand floor.
      const vFade = progress > 0.72 ? (1 - (progress - 0.72) / 0.28) : 1;
      if (vFade <= 0.04) continue;

      const rawL = round(x0L + y * SUN_SLOPE_DX_DY);
      const rawR = round(x0R + y * SUN_SLOPE_DX_DY);
      const fullW = rawR - rawL;
      if (fullW < 4) continue;

      const cliffL = round(queryLeftCliff(y));
      const cliffR = round(queryRightCliff(y));
      let left = rawL < cliffL ? cliffL : rawL;
      let right = rawR > cliffR ? cliffR : rawR;
      if (right <= left) continue;

      // Smoothly clip beam behind curved cavernOuterY brow when exported by Pass 1
      if (hasBrow && y < 160) {
        while (left < right && y < pp.cavernOuterY(left)) left += 1;
        while (right > left && y < pp.cavernOuterY(right - 1)) right -= 1;
        if (right <= left) continue;
      }

      // Non-overlapping band thresholds computed from unclipped width so light keeps true taper
      const skirt = fullW >= 18 ? floor(fullW * 0.22) : floor(fullW * 0.25);
      const midBand = fullW >= 28 ? floor(fullW * 0.18) : 0;
      const innerL = rawL + skirt;
      const coreL = innerL + midBand;
      const coreR = rawR - skirt - midBand;
      const innerR = rawR - skirt;
      const rowA = strength * vFade;

      // Left outer skirt
      let a = left;
      let b = right < innerL ? right : innerL;
      if (b > a) {
        sctx.fillStyle = cols[2];
        sctx.globalAlpha = rowA * 0.42;
        sctx.fillRect(a - BEAM_OX, y - BEAM_OY, b - a, 2);
      }

      // Left mid band
      if (midBand > 0) {
        a = left > innerL ? left : innerL;
        b = right < coreL ? right : coreL;
        if (b > a) {
          sctx.fillStyle = cols[1];
          sctx.globalAlpha = rowA * 0.72;
          sctx.fillRect(a - BEAM_OX, y - BEAM_OY, b - a, 2);
        }
      }

      // Center core band
      a = left > coreL ? left : coreL;
      b = right < coreR ? right : coreR;
      if (b > a) {
        sctx.fillStyle = cols[0];
        sctx.globalAlpha = rowA;
        sctx.fillRect(a - BEAM_OX, y - BEAM_OY, b - a, 2);
      }

      // Right mid band
      if (midBand > 0) {
        a = left > coreR ? left : coreR;
        b = right < innerR ? right : innerR;
        if (b > a) {
          sctx.fillStyle = cols[1];
          sctx.globalAlpha = rowA * 0.72;
          sctx.fillRect(a - BEAM_OX, y - BEAM_OY, b - a, 2);
        }
      }

      // Right outer skirt
      a = left > innerR ? left : innerR;
      b = right;
      if (b > a) {
        sctx.fillStyle = cols[2];
        sctx.globalAlpha = rowA * 0.42;
        sctx.fillRect(a - BEAM_OX, y - BEAM_OY, b - a, 2);
      }
    }
  }

  function ensureBeamCanvasBaked(phaseIdx) {
    if (!beamCtx || !beamCanvas || beamCanvas.width === 0) return;
    const pp = PC.PetraPasses;
    const cliffReady = !!(pp && PC.ShaderKit && typeof pp.leftCliffEdgeX === 'function');
    const browReady = !!(pp && PC.ShaderKit && typeof pp.cavernOuterY === 'function');
    if (_cachedBeamPhase === phaseIdx && _cachedBeamCliffReady === cliffReady && _cachedBeamBrowReady === browReady) return;
    _cachedBeamPhase = phaseIdx;
    _cachedBeamCliffReady = cliffReady;
    _cachedBeamBrowReady = browReady;

    const cols = phaseIdx === 1
      ? BEAM_COLS_AMBER
      : (phaseIdx === 2
        ? BEAM_COLS_ROSE
        : (phaseIdx === 3 ? BEAM_COLS_RETURN : BEAM_COLS_GOLDEN));

    beamCtx.clearRect(0, 0, beamCanvas.width, beamCanvas.height);

    // Main hero shaft aligned to exact 32 deg slope from sky slit across Tholos & forecourt
    bakeOneShaft(beamCtx, 0, 562, 418, 504, 1.0, cols, browReady);
    // Upper-left grazing ray emerging smoothly off asymmetric left Siq overhang (y=36..88+)
    bakeOneShaft(beamCtx, 0, 528, 384, 412, 0.68, cols, browReady);
    // Softer inner-left shoulder scatter bridging overhang lip toward central portico
    bakeOneShaft(beamCtx, 0, 514, 344, 380, 0.40, cols, browReady);
    // Delicate right rim shaft streaming continuously from open sky slit down right canyon wall
    bakeOneShaft(beamCtx, 0, 496, 514, 548, 0.56, cols, browReady);

    // Grounded Bayer-dithered sunlight caustic pool baked once per phase into beamCanvas
    beamCtx.fillStyle = cols[1];
    beamCtx.globalAlpha = 0.27;
    fillDitheredEllipse(beamCtx, 796 - BEAM_OX, 554 - BEAM_OY, 68, 15, 712 - BEAM_OX, 882 - BEAM_OX, 534 - BEAM_OY, 574 - BEAM_OY, 0.22);

    beamCtx.fillStyle = cols[0];
    beamCtx.globalAlpha = 0.48;
    fillDitheredEllipse(beamCtx, 804 - BEAM_OX, 553 - BEAM_OY, 40, 9, 750 - BEAM_OX, 858 - BEAM_OX, 540 - BEAM_OY, 566 - BEAM_OY, 0.26);

    beamCtx.globalAlpha = 1;
  }

  // 1. Single-source-of-truth shimmer ripples inside Nabataean channel (y=526..718)
  function renderChannelShimmer(ctx, u, theta) {
    const cols = (_phaseIdx === 2 || _phaseIdx === 3)
      ? CHAN_COLS_DUSK
      : CHAN_COLS_DAY;

    for (let i = 0; i < CHANNEL_RIPPLE_COUNT; i++) {
      const wave = sin(theta * chanFreq[i] + chanPhase[i]);
      if (wave < -0.3) continue;

      const rawY = chanY0[i] + u * chanLoopMul[i] * CHANNEL_Y_SPAN;
      const wrappedY = rawY >= CHANNEL_Y_SPAN
        ? (rawY - floor(rawY / CHANNEL_Y_SPAN) * CHANNEL_Y_SPAN)
        : rawY;
      const py = round(CHANNEL_Y_MIN + wrappedY);

      // Flow cleanly underneath the carved sandstone cap-stone foot-slab (y=594..605 + shadow)
      if (py >= 592 && py <= 608) continue;

      let edgeFade = 1;
      if (py < 538) edgeFade = (py - 524) / 14;
      else if (py > 704) edgeFade = (719 - py) / 15;
      if (edgeFade <= 0.05) continue;

      const cx = queryChannelCenterX(py);
      const hw = queryChannelHalfWidth(py);
      const wLeft = round(cx - hw + 4);
      const wRight = round(cx + hw - 2);
      const wSpan = wRight - wLeft;
      if (wSpan < 4) continue;

      let pw = chanW[i];
      if (pw > wSpan - 1) pw = wSpan - 1;
      if (pw < 2) continue;

      const dx = round(wave * 1.4);
      let px = round(wLeft + (wSpan - pw) * chanU[i]) + dx;
      if (px < wLeft) px = wLeft;
      if (px + pw > wRight) px = wRight - pw;

      const alpha = (0.16 + 0.16 * (wave + 0.3)) * edgeFade;
      ctx.globalAlpha = alpha;
      ctx.fillStyle = cols[chanColor[i]];
      ctx.fillRect(px, py, pw, 1);

      if (pw >= 4 && py + 2 <= 717 && !(py + 2 >= 592 && py + 2 <= 608)) {
        ctx.globalAlpha = alpha * 0.45;
        ctx.fillStyle = cols[(chanColor[i] + 1) & 3];
        ctx.fillRect(px + 1, py + 2, pw - 2, 1);
      }
    }
    ctx.globalAlpha = 1;
  }

  function ensureLightStampsBaked() {
    if (_lightStampsBaked) return;
    _lightStampsBaked = true;

    // 1. Stepped arched/elliptical portal torchlight clipped to (602..678, 390..496)
    // Rich enough to replace removed declarative flickerLights with zero hard edges
    if (portalCtx && portalCanvas && portalCanvas.width > 0) {
      portalCtx.clearRect(0, 0, portalCanvas.width, portalCanvas.height);
      portalCtx.fillStyle = '#e07230';
      portalCtx.globalAlpha = 0.22;
      fillDitheredEllipse(portalCtx, 640 - PORTAL_OX, 476 - PORTAL_OY, 37, 82, 602 - PORTAL_OX, 678 - PORTAL_OX, 390 - PORTAL_OY, 496 - PORTAL_OY, 0.40);
      portalCtx.fillStyle = '#f0943e';
      portalCtx.globalAlpha = 0.30;
      fillDitheredEllipse(portalCtx, 640 - PORTAL_OX, 476 - PORTAL_OY, 30, 64, 602 - PORTAL_OX, 678 - PORTAL_OX, 390 - PORTAL_OY, 496 - PORTAL_OY, 0.38);
      portalCtx.fillStyle = '#ffba58';
      portalCtx.globalAlpha = 0.36;
      fillDitheredEllipse(portalCtx, 640 - PORTAL_OX, 472 - PORTAL_OY, 22, 46, 602 - PORTAL_OX, 678 - PORTAL_OX, 390 - PORTAL_OY, 496 - PORTAL_OY, 0.34);
      // Warm dithered torch halo anchored precisely at (640, 456)
      portalCtx.fillStyle = '#ffae4c';
      portalCtx.globalAlpha = 0.46;
      fillDitheredEllipse(portalCtx, 640 - PORTAL_OX, 456 - PORTAL_OY, 16, 22, 616 - PORTAL_OX, 664 - PORTAL_OX, 430 - PORTAL_OY, 484 - PORTAL_OY, 0.30);
      portalCtx.fillStyle = '#ffe08a';
      portalCtx.globalAlpha = 0.64;
      fillDitheredEllipse(portalCtx, 640 - PORTAL_OX, 456 - PORTAL_OY, 8, 11, 628 - PORTAL_OX, 652 - PORTAL_OX, 442 - PORTAL_OY, 470 - PORTAL_OY, 0.32);
      // Soft floor bounce & curved threshold spill
      portalCtx.fillStyle = '#ffd982';
      portalCtx.globalAlpha = 0.34;
      fillDitheredEllipse(portalCtx, 640 - PORTAL_OX, 488 - PORTAL_OY, 16, 16, 606 - PORTAL_OX, 674 - PORTAL_OX, 470 - PORTAL_OY, 496 - PORTAL_OY, 0.32);
      portalCtx.fillStyle = '#f5be6e';
      portalCtx.globalAlpha = 0.30;
      fillDitheredEllipse(portalCtx, 640 - PORTAL_OX, 496 - PORTAL_OY, 30, 4, 606 - PORTAL_OX, 674 - PORTAL_OX, 495 - PORTAL_OY, 500 - PORTAL_OY, 0.28);
      portalCtx.globalAlpha = 1;
    }

    // 2. Upper-step clay luminaria dithered bounce stamp (zero hard squares)
    if (lumBgCtx && lumBgCanvas && lumBgCanvas.width > 0) {
      lumBgCtx.clearRect(0, 0, lumBgCanvas.width, lumBgCanvas.height);
      lumBgCtx.fillStyle = '#e88c38';
      lumBgCtx.globalAlpha = 0.34;
      fillDitheredEllipse(lumBgCtx, LUM_BG_OX, LUM_BG_OY + 2, 14, 4, 0, 31, 4, 18, 0.24);
      lumBgCtx.fillStyle = '#ffc45c';
      lumBgCtx.globalAlpha = 0.50;
      fillDitheredEllipse(lumBgCtx, LUM_BG_OX, LUM_BG_OY + 2, 8, 2, 6, 26, 6, 16, 0.30);
      lumBgCtx.fillStyle = '#ffaa44';
      lumBgCtx.globalAlpha = 0.36;
      fillDitheredEllipse(lumBgCtx, LUM_BG_OX, LUM_BG_OY - 1, 6, 6, 8, 24, 0, 16, 0.22);
      lumBgCtx.fillStyle = '#ffe08a';
      lumBgCtx.globalAlpha = 0.58;
      fillDitheredEllipse(lumBgCtx, LUM_BG_OX, LUM_BG_OY - 2, 3, 3, 12, 20, 4, 12, 0.34);
      lumBgCtx.globalAlpha = 1;
    }

    // 3. Forecourt clay luminaria dithered bounce stamp (zero hard squares)
    if (lumFgCtx && lumFgCanvas && lumFgCanvas.width > 0) {
      lumFgCtx.clearRect(0, 0, lumFgCanvas.width, lumFgCanvas.height);
      lumFgCtx.fillStyle = '#e88c38';
      lumFgCtx.globalAlpha = 0.34;
      fillDitheredEllipse(lumFgCtx, LUM_FG_OX, LUM_FG_OY + 2, 20, 6, 0, 43, 4, 22, 0.24);
      lumFgCtx.fillStyle = '#ffc45c';
      lumFgCtx.globalAlpha = 0.50;
      fillDitheredEllipse(lumFgCtx, LUM_FG_OX, LUM_FG_OY + 2, 11, 3, 9, 35, 7, 19, 0.30);
      lumFgCtx.fillStyle = '#ffaa44';
      lumFgCtx.globalAlpha = 0.36;
      fillDitheredEllipse(lumFgCtx, LUM_FG_OX, LUM_FG_OY - 1, 8, 8, 12, 32, 0, 20, 0.22);
      lumFgCtx.fillStyle = '#ffe08a';
      lumFgCtx.globalAlpha = 0.60;
      fillDitheredEllipse(lumFgCtx, LUM_FG_OX, LUM_FG_OY - 2, 4, 4, 16, 28, 5, 15, 0.34);
      lumFgCtx.globalAlpha = 1;
    }

    // 4. Bedouin hearth dithered alcove bounce stamp anchored at (986, 594)
    if (hearthCtx && hearthCanvas && hearthCanvas.width > 0) {
      hearthCtx.clearRect(0, 0, hearthCanvas.width, hearthCanvas.height);
      hearthCtx.fillStyle = '#d96828';
      hearthCtx.globalAlpha = 0.34;
      fillDitheredEllipse(hearthCtx, FIREPIT_X - HEARTH_OX, FIREPIT_Y + 2 - HEARTH_OY, 34, 12, 946 - HEARTH_OX, 1028 - HEARTH_OX, 580 - HEARTH_OY, 610 - HEARTH_OY, 0.22);
      hearthCtx.fillStyle = '#ff9e38';
      hearthCtx.globalAlpha = 0.50;
      fillDitheredEllipse(hearthCtx, FIREPIT_X - HEARTH_OX, FIREPIT_Y + 2 - HEARTH_OY, 21, 7, 956 - HEARTH_OX, 1016 - HEARTH_OX, 584 - HEARTH_OY, 606 - HEARTH_OY, 0.28);
      hearthCtx.fillStyle = '#ff8028';
      hearthCtx.globalAlpha = 0.42;
      fillDitheredEllipse(hearthCtx, FIREPIT_X - HEARTH_OX, FIREPIT_Y - 3 - HEARTH_OY, 13, 11, 968 - HEARTH_OX, 1004 - HEARTH_OX, 578 - HEARTH_OY, 600 - HEARTH_OY, 0.24);
      hearthCtx.fillStyle = '#ffc856';
      hearthCtx.globalAlpha = 0.62;
      fillDitheredEllipse(hearthCtx, FIREPIT_X - HEARTH_OX, FIREPIT_Y - 2 - HEARTH_OY, 8, 7, 974 - HEARTH_OX, 998 - HEARTH_OX, 580 - HEARTH_OY, 598 - HEARTH_OY, 0.32);
      hearthCtx.globalAlpha = 1;
    }
  }

  // 2. Smooth stepped arched/elliptical torchlight receding inside Al-Khazneh portal
  function renderPortalTorchlight(ctx, theta) {
    ensureLightStampsBaked();
    if (!portalCanvas || portalCanvas.width === 0) return;
    const pGlow = state.portalGlow;
    const sway = sin(theta * 9.0 + 0.6) > 0.55 ? 1 : (sin(theta * 9.0 + 0.6) < -0.55 ? -1 : 0);
    const flameLift = sin(theta * 15.0 + 0.2) > 0.3 ? -1 : 0;

    ctx.globalAlpha = 0.46 * pGlow;
    ctx.drawImage(portalCanvas, PORTAL_OX + sway, PORTAL_OY);

    // Subtle live flickering portal torch heart at (640, 456)
    ctx.fillStyle = '#ffad44';
    ctx.globalAlpha = 0.44 * pGlow;
    ctx.fillRect(638 + sway, 454, 4, 4);
    ctx.fillStyle = '#fff4c4';
    ctx.globalAlpha = 0.72 * pGlow;
    ctx.fillRect(639 + sway, 454 + flameLift, 2, 3);
    ctx.globalAlpha = 1;
  }

  // 3. Softly Bayer-dithered bounded sand pools on 12 luminaria & hearth (986, 594)
  function renderLuminariaAndHearthPools(ctx, theta) {
    ensureLightStampsBaked();
    const duskBoost = 0.76 + 0.36 * (1.0 - _sunMain);

    for (let i = 0; i < LUMINARIA_COUNT; i++) {
      const lx = LUMINARIA_X[i];
      const ly = LUMINARIA_Y[i];
      const isForeground = i >= 8;
      const flick = 0.82 + 0.18 * sin(theta * LUMINARIA_FREQ[i] + LUMINARIA_PHASE[i]);
      const strength = duskBoost * flick;

      ctx.globalAlpha = 0.46 * strength;
      if (isForeground) {
        if (lumFgCanvas && lumFgCanvas.width > 0) ctx.drawImage(lumFgCanvas, lx - LUM_FG_OX, ly - LUM_FG_OY);
      } else {
        if (lumBgCanvas && lumBgCanvas.width > 0) ctx.drawImage(lumBgCanvas, lx - LUM_BG_OX, ly - LUM_BG_OY);
      }

      const jitterY = sin(theta * (LUMINARIA_FREQ[i] + 6) + LUMINARIA_PHASE[i]) > 0.35 ? -1 : 0;
      ctx.fillStyle = '#ffcf6e';
      ctx.globalAlpha = 0.52 * flick;
      ctx.fillRect(lx - 1, ly - 2 + jitterY, 2, 2);
      ctx.fillStyle = '#fff6cc';
      ctx.globalAlpha = 0.70 * flick;
      ctx.fillRect(lx - 1, ly - 3 + jitterY, isForeground ? 2 : 1, isForeground ? 2 : 1);
    }

    // Bedouin tea firepit softly dithered alcove bounce anchored at (986, 594)
    const hp = state.hearthPulse;
    const fSway = sin(theta * 17.0) > 0.25 ? 1 : (sin(theta * 17.0) < -0.25 ? -1 : 0);
    const tipLift = sin(theta * 21.0 + 0.7) > 0.25 ? -1 : 0;

    if (hearthCanvas && hearthCanvas.width > 0) {
      ctx.globalAlpha = 0.48 * hp;
      ctx.drawImage(hearthCanvas, HEARTH_OX, HEARTH_OY);
    }

    // Layered live campfire licks anchored precisely at (986, 594)
    ctx.fillStyle = '#ff9c34';
    ctx.globalAlpha = 0.62 * hp;
    ctx.fillRect(FIREPIT_X - 3, FIREPIT_Y - 3, 6, 3);
    ctx.fillRect(FIREPIT_X - 2, FIREPIT_Y - 5, 4, 2);

    ctx.fillStyle = '#ffe080';
    ctx.globalAlpha = 0.78 * hp;
    ctx.fillRect(FIREPIT_X - 1, FIREPIT_Y - 5, 3, 3);

    ctx.fillStyle = '#fff6cc';
    ctx.globalAlpha = 0.86 * hp;
    ctx.fillRect(FIREPIT_X + fSway - 1, FIREPIT_Y - 7 + tipLift, 2, 2);

    ctx.globalAlpha = 1;
  }

  // 4. Subtle twilight star twinkles inside upper Siq sky slit (400..860, 8..82)
  function renderSiqStars(ctx, theta) {
    validateStarsOnce();
    const vis = 0.24 + 0.76 * (1.0 - _sunMain);
    for (let i = 0; i < STAR_COUNT; i++) {
      if (starValid[i] === 0) continue;
      const tw = 0.5 + 0.5 * sin(theta * starFreq[i] + starPhase[i]);
      const alpha = vis * (0.22 + 0.68 * tw);
      if (alpha < 0.08) continue;

      const sx = starX[i];
      const sy = starY[i];
      ctx.fillStyle = STAR_COLS[starColor[i]];
      ctx.globalAlpha = alpha;
      ctx.fillRect(sx, sy, 1, 1);

      if (starArm[i] === 1 && tw > 0.68) {
        ctx.globalAlpha = alpha * 0.34;
        ctx.fillRect(sx - 1, sy, 3, 1);
        ctx.fillRect(sx, sy - 1, 1, 3);
      }
    }
    ctx.globalAlpha = 1;
  }

  // 5. Blit cached cliff-clipped ~32 deg sunbeam shafts & sand caustic (1 drawImage per frame)
  function renderSunbeamShafts(ctx, theta) {
    ensureBeamCanvasBaked(_phaseIdx);

    // Ultra-subtle alpha (0.04..0.09) preserves razor-sharp pixel craft
    const wave = 0.93 + 0.07 * sin(theta * 3.0);
    const baseAlpha = (0.036 + 0.052 * state.sunbeamIntensity) * wave;

    if (beamCanvas && beamCanvas.width > 0 && beamCanvas.height > 0) {
      ctx.globalAlpha = baseAlpha;
      ctx.drawImage(beamCanvas, BEAM_OX, BEAM_OY);
    }

    ctx.globalAlpha = 1;
  }

  // 6. Occasional delicate rose-dust breeze streaks low across sandy wadi floor
  function renderRoseDustStreaks(ctx, u) {
    for (let i = 0; i < STREAK_COUNT; i++) {
      let prog = u + streakPhase[i];
      if (prog >= 1) prog -= 1;

      if (prog > 0.36) continue;
      const localU = prog / 0.36;
      const sEnv = sin(localU * Math.PI);
      const env = sEnv * sEnv;
      if (env < 0.08) continue;

      const sx = round(streakX0[i] + localU * streakTravel[i]);
      const sy = streakY[i];
      const slen = streakLen[i];
      const col = STREAK_COLS[streakColor[i]];
      const alpha = (0.09 + 0.09 * _sunMain) * env;

      ctx.fillStyle = col;
      ctx.globalAlpha = alpha;
      ctx.fillRect(sx, sy, slen, 1);

      ctx.globalAlpha = alpha * 0.62;
      ctx.fillRect(sx + 8, sy + 2, slen - 14, 1);

      if (slen > 50) {
        ctx.globalAlpha = alpha * 0.42;
        ctx.fillRect(sx + 16, sy - 2, slen - 26, 1);
      }
    }
    ctx.globalAlpha = 1;
  }

  // 7. Delicate incense wisp pixels rising from shifted Nabataean altar tops (342,488) & (938,488)
  function renderAltarIncenseWisps(ctx, u, theta) {
    for (let a = 0; a < ALTAR_COUNT; a++) {
      const ax = ALTAR_X[a];
      const ay = ALTAR_Y[a];
      const basePh = ALTAR_PHASE[a];

      // Subtle glowing incense ember speck on altar dish
      const pulse = 0.5 + 0.5 * sin(theta * 6.0 + basePh);
      ctx.fillStyle = pulse > 0.55 ? '#ffcf76' : '#f29248';
      ctx.globalAlpha = 0.22 + 0.14 * pulse;
      ctx.fillRect(ax, ay, 1, 1);

      // Tiny curling smoke wisp pixels rising seamlessly over 20s loop (alpha 0.22..0.38)
      for (let w = 0; w < ALTAR_WISP_COUNT; w++) {
        let p = u * 3.0 + (w / ALTAR_WISP_COUNT) + a * 0.37;
        p = p - floor(p);
        const env = sin(p * Math.PI);
        if (env < 0.2) continue;

        const rise = round(p * 20);
        const sway = round(sin(theta * 4.0 + p * 5.2 + basePh) * (1.2 + p * 1.6));
        ctx.fillStyle = ALTAR_WISP_COLS[(w + a) % 3];
        ctx.globalAlpha = 0.22 + 0.16 * env;
        ctx.fillRect(ax + sway, ay - 2 - rise, 1, 1);
      }
    }
    ctx.globalAlpha = 1;
  }

  // --------------------------------------------------------------------------
  // World Render Hooks
  // --------------------------------------------------------------------------
  world.renderBehindEntities = function (ctx) {
    const t = state.time;
    const u = t / LOOP_DURATION;
    const theta = u * TWO_PI;

    renderSiqStars(ctx, theta);
    renderChannelShimmer(ctx, u, theta);
    renderPortalTorchlight(ctx, theta);
    renderLuminariaAndHearthPools(ctx, theta);
    ctx.globalAlpha = 1;
  };

  world.renderAboveEntities = function (ctx, _elapsed, _cfg, _MathUtils, isCustom) {
    if (isCustom) return;
    const t = state.time;
    const u = t / LOOP_DURATION;
    const theta = u * TWO_PI;

    renderSunbeamShafts(ctx, theta);
    renderSoftPool(ctx, dustPool, dustCanvas, dustCtx, DUST_OX, DUST_OY, 0.24 + 0.36 * state.dustAlpha);
    renderAltarIncenseWisps(ctx, u, theta);
    renderRoseDustStreaks(ctx, u);
    renderSoftPool(ctx, hearthSmokePool, smokeCanvas, smokeCtx, SMOKE_OX, SMOKE_OY, 0.18 + 0.10 * state.hearthPulse);
    renderSoftPool(ctx, emberPool, emberCanvas, emberCtx, EMBER_OX, EMBER_OY, 0.72 + 0.22 * state.hearthPulse);
    ctx.globalAlpha = 1;
  };
})(window);
