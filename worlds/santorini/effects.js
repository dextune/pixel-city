/* ==========================================================================
   World Pack: Santorini, Greece — effects.js
   Track A — Dense Stepped Cliffside Urban (DirectorKit + ParticleKit)
   - 20.0s seamless DirectorKit golden-apricot to coral-rose sunset arc
   - Rotating 12-spoke Cycladic windmill sails at WINDMILL_HUB (640, 250)
     with exact 1.5 rev / 20s periodic symmetry, linen jibs & outer cord ring
   - Aegean caldera sun-path shimmer (x=140..295, y=254..716), cliff-base
     foam wavelets along cliffEdgeX(y), live sailboat V-wake & bow spray
   - 5 direct-draw crisp white Aegean gulls (y=75..195, arched 1-2px strokes)
   - Taverna catenary festoon lights (x=978..1264, y=421..433) & subtle warm
     window halos using pre-baked Bayer-dithered circular soft glow stamps
   - Zero-GC ParticleKit pools: magenta bougainvillea petals & bow spray
   Strict Zero-GC inside step / updateDirector / cue / render hooks.
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  if (!PC || !PC.Worlds) return;
  const world = PC.Worlds.santorini;
  if (!world) return;

  const DK = PC.DirectorKit;
  const PK = PC.ParticleKit;
  const round = Math.round;
  const floor = Math.floor;
  const ceil = Math.ceil;
  const sin = Math.sin;
  const cos = Math.cos;
  const sqrt = Math.sqrt;
  const abs = Math.abs;

  const LOOP_DURATION = 20.0;
  const TWO_PI = Math.PI * 2;
  const INITIAL_SEED = 1650;

  // Windmill geometry constants (12-fold symmetry -> 1.5 rev = 18 spokes -> exact 20s loop)
  const DEFAULT_HUB_X = 640;
  const DEFAULT_HUB_Y = 250;
  const SPOKE_COUNT = 12;
  const SPOKE_STEP = TWO_PI / SPOKE_COUNT;
  const SPAR_LEN = 36;
  const CORD_RING_R = 35;
  const SAIL_R_INNER = 7;
  const SAIL_R_OUTER = 34;
  const SAIL_TRAIL_OFFSET = -0.26;
  const SAIL_TRAIL_R = 30;

  // Caldera sea & sun-path locked bounds (matching backdrop-pass1.js SUN_X=210)
  const SEA_Y_MIN = 254;
  const SEA_Y_MAX = 716;
  const SEA_Y_SPAN = SEA_Y_MAX - SEA_Y_MIN;
  const SUN_PATH_MIN_X = 140;
  const SUN_PATH_MAX_X = 295;
  const SUN_PATH_SPINE_X = 210;

  // Taverna raised overhead catenary festoon (exact 13-bulb Pass 3 alignment, no vertical offset)
  const FESTOON_X0 = 978;
  const FESTOON_X1 = 1264;
  const FESTOON_Y0 = 421;
  const FESTOON_Y1 = 423;
  const FESTOON_SAG = 10;
  const FESTOON_BULB_COUNT = 13;
  const FESTOON_BULB_XS = new Int16Array([978, 1002, 1026, 1050, 1073, 1097, 1121, 1145, 1169, 1193, 1216, 1240, 1264]);

  // Minimum X for drifting bougainvillea petals (keeps caldera sea free of stray specks)
  const PETAL_MIN_X = 500;

  // Deterministic Zero-GC LCG PRNG for reproducible captures & loops
  let _seed = INITIAL_SEED;
  function rng() {
    _seed = (Math.imul(_seed, 1664525) + 1013904223) >>> 0;
    return _seed / 4294967296;
  }

  // Hoisted 4x4 ordered-dither threshold matrix
  const BAYER16 = new Float32Array([
     0 / 16,  8 / 16,  2 / 16, 10 / 16,
    12 / 16,  4 / 16, 14 / 16,  6 / 16,
     3 / 16, 11 / 16,  1 / 16,  9 / 16,
    15 / 16,  7 / 16, 13 / 16,  5 / 16
  ]);

  // Hoisted constant phase labels & pure-hex color palettes
  const PHASE_NAMES = [
    'golden_apricot',
    'coral_bloom',
    'rose_twilight',
    'amber_return'
  ];

  // Windmill triangular linen jib shading (golden sunset left -> lavender shadow right)
  const SAIL_COLS = ['#b6a8c6', '#ccc0d4', '#e2d4d8', '#f0dfc4', '#faf0d4'];
  const SAIL_EDGE_COLS = ['#4a3c4e', '#564246', '#66483b'];
  const SPAR_COLS = ['#4e3124', '#6e4630', '#92613f'];
  const CORD_COLS = ['#543f38', '#785a48'];

  // Aegean sun-path specular shimmer palettes across golden / coral-rose sunset
  const SHIMMER_COLS_GOLD = ['#fff6d2', '#ffe092', '#f8be6e', '#ffecb0'];
  const SHIMMER_COLS_CORAL = ['#ffe4be', '#ffb082', '#f08b8a', '#ffd2a8'];

  // Cliff-base organic surf lace & crisp sailboat V-wake pure-hex palettes
  const FOAM_COLS = ['#f7fcff', '#e4f2f9', '#b8dae8'];
  const WAKE_COLS = ['#ffffff', '#e6f5fc', '#b4d9ea'];
  const SPRAY_COLS = ['#ffffff', '#f0f9ff', '#d4ecf7'];

  // Magenta / fuchsia / rose bougainvillea petal palette
  const PETAL_COLS = ['#f05da0', '#d9387a', '#ffb0cf'];

  // Aegean gull silhouette colors (crisp white top, warm sunset belly, slate wingtip)
  const GULL_WHITE = '#fffaf2';
  const GULL_BELLY = '#f0bda4';
  const GULL_TIP = '#5c647a';

  // Shared mutable director state (exposes dusk for sprites.js sailboat sails/lanterns)
  const state = world._directorState || (world._directorState = {
    time: 0,
    phase: PHASE_NAMES[0],
    sunsetArc: 0,
    dusk: 0,
    festoonGlow: 0.56,
    shimmerAlpha: 1.0,
    breezeStrength: 0.65,
    sailAngle: 0
  });

  // --------------------------------------------------------------------------
  // Pre-allocated Offscreen Scratch Canvases (Soft Low-Alpha Stamps & Spray)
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

  const SPRAY_HALF_W = 64;
  const SPRAY_HALF_H = 38;
  const sprayCanvas = makeScratchCanvas(SPRAY_HALF_W * 2, SPRAY_HALF_H * 2);
  const sprayCtx = sprayCanvas ? sprayCanvas.getContext('2d') : null;

  const FESTOON_STAMP_HALF = 16;
  const festoonStamp = makeScratchCanvas(FESTOON_STAMP_HALF * 2, FESTOON_STAMP_HALF * 2);
  const festoonStampCtx = festoonStamp ? festoonStamp.getContext('2d') : null;

  const WIN_STAMP_HALF = 14;
  const winStamp = makeScratchCanvas(WIN_STAMP_HALF * 2, WIN_STAMP_HALF * 2);
  const winStampCtx = winStamp ? winStamp.getContext('2d') : null;

  const BOLLARD_STAMP_W = 68;
  const BOLLARD_STAMP_H = 30;
  const BOLLARD_STAMP_CX = 34;
  const BOLLARD_STAMP_CY = 15;
  const bollardStamp = makeScratchCanvas(BOLLARD_STAMP_W, BOLLARD_STAMP_H);
  const bollardStampCtx = bollardStamp ? bollardStamp.getContext('2d') : null;

  let _stampsBaked = false;

  // --------------------------------------------------------------------------
  // Pre-allocated TypedArray Geometry Tables
  // --------------------------------------------------------------------------
  const SHIMMER_COUNT = 62;
  const shimFy = new Float32Array(SHIMMER_COUNT);
  const shimU = new Float32Array(SHIMMER_COUNT);
  const shimW = new Uint8Array(SHIMMER_COUNT);
  const shimPhase = new Float32Array(SHIMMER_COUNT);
  const shimFreq = new Uint8Array(SHIMMER_COUNT);
  const shimColor = new Uint8Array(SHIMMER_COUNT);

  // Staggered organic cliff-base surf arcs (no uniform horizontal comb teeth)
  const SURF_ARC_COUNT = 18;
  const surfArcY = new Int16Array(SURF_ARC_COUNT);
  const surfArcLen = new Uint8Array(SURF_ARC_COUNT);
  const surfArcBulge = new Float32Array(SURF_ARC_COUNT);
  const surfArcThick = new Uint8Array(SURF_ARC_COUNT);
  const surfArcPhase = new Float32Array(SURF_ARC_COUNT);
  const surfArcFreq = new Uint8Array(SURF_ARC_COUNT);
  const surfArcGap = new Uint8Array(SURF_ARC_COUNT);

  // Windmill spoke tip caches (recomputed cleanly without allocation)
  const sparTipX = new Float32Array(SPOKE_COUNT);
  const sparTipY = new Float32Array(SPOKE_COUNT);
  const ringX = new Float32Array(SPOKE_COUNT);
  const ringY = new Float32Array(SPOKE_COUNT);
  const sailAx = new Float32Array(SPOKE_COUNT);
  const sailAy = new Float32Array(SPOKE_COUNT);
  const sailBx = new Float32Array(SPOKE_COUNT);
  const sailBy = new Float32Array(SPOKE_COUNT);
  const sailCx = new Float32Array(SPOKE_COUNT);
  const sailCy = new Float32Array(SPOKE_COUNT);
  const sailShade = new Uint8Array(SPOKE_COUNT);
  const sparShade = new Uint8Array(SPOKE_COUNT);

  // 5 soaring Aegean gulls: leftward upper band (y=78..90) vs rightward lower band (y=114..122)
  // Guarantees >= 20px vertical separation at every crossing and >= 10px clearance above dome cross y=138
  const GULL_COUNT = 5;
  const gullX0 = new Float32Array([1140, 660, 320, 180, 1040]);
  const gullY0 = new Float32Array([78, 84, 114, 90, 122]);
  const gullTravel = new Float32Array([-1440, -1440, 1440, -1440, 1440]);
  const gullBobAmp = new Float32Array([2, 2, 2, 2, 2]);
  const gullBobFreq = new Uint8Array([2, 3, 2, 1, 2]);
  const gullFlapFreq = new Uint8Array([9, 11, 8, 12, 10]);
  const gullPhase = new Float32Array([0.0, 1.4, 2.7, 4.1, 5.2]);
  const gullSpan = new Uint8Array([9, 7, 6, 5, 7]);
  const gullAlpha = new Float32Array([1.0, 0.96, 0.84, 0.80, 0.88]);

  // Taverna festoon bulb coordinates along exact 13-point pass3 catenary drape
  const bulbX = new Int16Array(FESTOON_BULB_COUNT);
  const bulbY = new Int16Array(FESTOON_BULB_COUNT);
  const bulbPhase = new Float32Array(FESTOON_BULB_COUNT);
  const bulbFreq = new Uint8Array(FESTOON_BULB_COUNT);

  // Verified real lit taverna arches, bakery & villa openings (fallback if Pass 2 glowWindows absent)
  const WIN_GLOW_COUNT = 7;
  const winX = new Int16Array([781, 818, 855, 1020, 1054, 1146, 1180]);
  const winY = new Int16Array([452, 450, 452, 454, 447, 458, 451]);
  const winPhase = new Float32Array([0.3, 1.4, 2.5, 0.8, 2.1, 3.9, 5.0]);
  const winFreq = new Uint8Array([3, 2, 4, 5, 2, 4, 3]);

  // Oia bougainvillea vine cascade emitters (pass2 exact coords, strictly >= 622)
  const PETAL_EMITTER_COUNT = 6;
  const emitterX = new Int16Array([1220, 1110, 1096, 916, 754, 622]);
  const emitterY = new Int16Array([428, 420, 358, 342, 416, 424]);

  // Hoisted mutable scratch variables for live sailboat, bollard & hub queries
  let _hubX = DEFAULT_HUB_X;
  let _hubY = DEFAULT_HUB_Y;
  let _boatX = 185;
  let _boatY = 435;
  let _boatDir = 1;
  let _prevBoatX = 185;
  let _hasPrevBoat = false;
  let _bollardX = 898;
  let _bollardY = 482;
  let _phaseIdx = 0;

  function initGeometryTables() {
    let s = 4219;
    function tRng() {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      return s / 4294967296;
    }

    for (let i = 0; i < SHIMMER_COUNT; i++) {
      const fy = i / (SHIMMER_COUNT - 1);
      shimFy[i] = fy;
      shimU[i] = (tRng() - 0.5) * 2.0;
      shimW[i] = round(4 + tRng() * (8 + fy * 20));
      shimPhase[i] = tRng() * TWO_PI;
      shimFreq[i] = 3 + (i % 5);
      shimColor[i] = floor(tRng() * 4);
    }

    // Irregular vertical surf arcs hugging cliffEdgeX(y) without comb regularity
    let curY = SEA_Y_MIN + 10;
    for (let i = 0; i < SURF_ARC_COUNT; i++) {
      const u = i / (SURF_ARC_COUNT - 1);
      if (i > 0) {
        curY += 16 + floor(tRng() * 22);
      }
      if (curY > SEA_Y_MAX - 16) curY = SEA_Y_MIN + 12 + floor(tRng() * (SEA_Y_SPAN - 48));
      surfArcY[i] = curY;
      surfArcLen[i] = round(14 + u * 10 + tRng() * 14);
      surfArcBulge[i] = 1.6 + tRng() * 2.8 + u * 1.4;
      surfArcThick[i] = tRng() > 0.45 ? 3 : 2;
      surfArcPhase[i] = tRng() * TWO_PI;
      surfArcFreq[i] = 1 + (i % 3);
      surfArcGap[i] = 3 + floor(tRng() * 5);
    }

    for (let i = 0; i < FESTOON_BULB_COUNT; i++) {
      const bx = FESTOON_BULB_XS[i];
      const u = (bx - FESTOON_X0) / (FESTOON_X1 - FESTOON_X0);
      const linearY = FESTOON_Y0 + u * (FESTOON_Y1 - FESTOON_Y0);
      const sagY = FESTOON_SAG * 4.0 * u * (1.0 - u);
      bulbX[i] = bx;
      bulbY[i] = round(linearY + sagY);
      bulbPhase[i] = i * 0.54;
      bulbFreq[i] = 2 + (i % 3);
    }
  }
  initGeometryTables();

  // --------------------------------------------------------------------------
  // Live Coordinate Queries (Safe Fallbacks Until Pass 1/2/3 Exports Exist)
  // --------------------------------------------------------------------------
  function readWindmillHub() {
    const sp = PC.SantoriniPasses;
    const hub = sp && sp.WINDMILL_HUB;
    if (hub) {
      if (typeof hub.x === 'number' && typeof hub.y === 'number') {
        _hubX = round(hub.x);
        _hubY = round(hub.y);
        return;
      }
      if (typeof hub[0] === 'number' && typeof hub[1] === 'number') {
        _hubX = round(hub[0]);
        _hubY = round(hub[1]);
        return;
      }
    }
    _hubX = DEFAULT_HUB_X;
    _hubY = DEFAULT_HUB_Y;
  }

  function queryCliffEdgeX(y) {
    const sp = PC.SantoriniPasses;
    if (sp && typeof sp.cliffEdgeX === 'function') {
      const val = sp.cliffEdgeX(y);
      if (val >= 0 && val <= 1280) return val;
    }
    // Fallback caldera cliff curve safely right of sun-path (x=140..295)
    let t = (y - SEA_Y_MIN) / SEA_Y_SPAN;
    if (t < 0) t = 0;
    else if (t > 1) t = 1;
    return 442 - t * 38 + sin(t * 7.2) * 14;
  }

  function readBoatState(u, theta) {
    const ss = PC.SantoriniState;
    let found = false;
    let bx = _boatX;
    let by = _boatY;
    let dirHint = 0;

    if (ss) {
      const boat = ss.boat;
      if (typeof ss.boatX === 'number' && typeof ss.boatY === 'number') {
        bx = ss.boatX;
        by = ss.boatY;
        found = true;
        if (typeof ss.boatDir === 'number' && ss.boatDir !== 0) dirHint = ss.boatDir > 0 ? 1 : -1;
        else if (typeof ss.boatVx === 'number' && abs(ss.boatVx) > 0.01) dirHint = ss.boatVx > 0 ? 1 : -1;
      } else if (typeof ss.x === 'number' && typeof ss.y === 'number') {
        bx = ss.x;
        by = ss.y;
        found = true;
        if (typeof ss.dir === 'number' && ss.dir !== 0) dirHint = ss.dir > 0 ? 1 : -1;
        else if (typeof ss.vx === 'number' && abs(ss.vx) > 0.01) dirHint = ss.vx > 0 ? 1 : -1;
      } else if (boat && typeof boat.x === 'number' && typeof boat.y === 'number') {
        bx = boat.x;
        by = boat.y;
        found = true;
        if (typeof boat.dir === 'number' && boat.dir !== 0) dirHint = boat.dir > 0 ? 1 : -1;
        else if (typeof boat.vx === 'number' && abs(boat.vx) > 0.01) dirHint = boat.vx > 0 ? 1 : -1;
      }
    }

    if (!found) {
      // Smooth fallback glide matching sprites.js sailboat channel (x=95..415, y=435)
      bx = 95 + u * 320;
      by = 435 + sin(theta * 2.0) * 1.5;
      dirHint = 1;
    }

    if (dirHint !== 0) {
      _boatDir = dirHint;
    } else if (_hasPrevBoat) {
      const dx = bx - _prevBoatX;
      if (dx > 0.02 && dx < 40) _boatDir = 1;
      else if (dx < -0.02 && dx > -40) _boatDir = -1;
    }

    _prevBoatX = bx;
    _hasPrevBoat = true;
    _boatX = bx;
    _boatY = by;
  }

  // --------------------------------------------------------------------------
  // 2 Zero-GC ParticleKit Pools (Allocated ONCE at module scope)
  // --------------------------------------------------------------------------
  const petalPool = PK ? PK.createPool(76) : null;
  const sprayPool = PK ? PK.createPool(40) : null;

  let petalAccum = 0;
  let sprayAccum = 0;
  let preSeeded = false;

  // Hoisted reusable burst option records (Zero-GC)
  const _petalOpt = {
    count: 1, x: 1040, y: 390, spreadX: 48, spreadY: 36,
    speedMin: 12, speedMax: 24, angleMin: 2.55, angleMax: 3.12,
    vxBias: -18, vyBias: 5.5, gravity: 3.5, drag: 0.24,
    lifeMin: 2.0, lifeMax: 4.2, sizeMin: 1, sizeMax: 2,
    colors: PETAL_COLS, rng: rng
  };

  const _sprayOpt = {
    count: 1, x: 209, y: 435, spreadX: 4, spreadY: 2,
    speedMin: 10, speedMax: 22, angleMin: -2.4, angleMax: -0.75,
    vxBias: -8, vyBias: -10, gravity: 32, drag: 1.2,
    lifeMin: 0.5, lifeMax: 0.95, sizeMin: 1, sizeMax: 2,
    colors: SPRAY_COLS, rng: rng
  };

  function readBollardPos() {
    const ss = PC.SantoriniState;
    const bp = ss && ss.bollardPos;
    if (bp) {
      if (typeof bp.x === 'number' && typeof bp.y === 'number') {
        _bollardX = round(bp.x);
        _bollardY = round(bp.y);
        return;
      }
      if (typeof bp[0] === 'number' && typeof bp[1] === 'number') {
        _bollardX = round(bp[0]);
        _bollardY = round(bp[1]);
        return;
      }
    }
    _bollardX = 898;
    _bollardY = 482;
  }

  function spawnTerracePetals(count) {
    if (!petalPool) return;
    _petalOpt.count = 1;
    for (let i = 0; i < count; i++) {
      const idx = floor(rng() * PETAL_EMITTER_COUNT);
      let px = emitterX[idx] + (rng() - 0.5) * 44;
      if (px < 560) px = 560 + rng() * 48;
      _petalOpt.x = px;
      _petalOpt.y = emitterY[idx] + (rng() - 0.5) * 28;
      _petalOpt.vxBias = -14 - state.breezeStrength * 10;
      petalPool.spawnBurst(_petalOpt);
    }
  }

  function spawnBowSpray(count) {
    if (!sprayPool) return;
    _sprayOpt.count = count;
    _sprayOpt.x = _boatX + _boatDir * 24;
    _sprayOpt.y = _boatY;
    _sprayOpt.vxBias = -_boatDir * 11;
    sprayPool.spawnBurst(_sprayOpt);
    _sprayOpt.count = 1;
  }

  // Timeline cue callbacks (Zero-GC, hoisted functions)
  function cueBreezeGust() {
    spawnTerracePetals(6);
  }

  function cueBowCrest() {
    spawnBowSpray(4);
  }

  // --------------------------------------------------------------------------
  // 20.0s Seamless DirectorKit Timeline & Locked 1280x720 Camera Track
  // --------------------------------------------------------------------------
  const timeline = DK ? DK.createTimeline(LOOP_DURATION, [
    {
      id: 'golden_apricot',
      start: 0.0,
      end: 5.0,
      cues: [
        { at: 2.2, id: 'petal_gust_golden', fn: cueBreezeGust },
        { at: 3.8, id: 'bow_crest_golden', fn: cueBowCrest }
      ]
    },
    {
      id: 'coral_bloom',
      start: 5.0,
      end: 10.0,
      cues: [
        { at: 6.8, id: 'petal_gust_coral', fn: cueBreezeGust },
        { at: 8.6, id: 'bow_crest_coral', fn: cueBowCrest }
      ]
    },
    {
      id: 'rose_twilight',
      start: 10.0,
      end: 15.0,
      cues: [
        { at: 11.4, id: 'petal_gust_rose', fn: cueBreezeGust },
        { at: 13.5, id: 'bow_crest_rose', fn: cueBowCrest }
      ]
    },
    {
      id: 'amber_return',
      start: 15.0,
      end: 20.0,
      cues: [
        { at: 16.8, id: 'petal_gust_return', fn: cueBreezeGust },
        { at: 18.5, id: 'bow_crest_return', fn: cueBowCrest }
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

    // Integer-harmonic periodic curves so t=20.0s joins t=0.0s seamlessly
    const arc = 0.5 - 0.5 * cos(theta);
    state.sunsetArc = arc;
    state.dusk = arc;

    // Festoon lights warm gently upward across coral-rose dusk
    const bulbBreath = 0.5 + 0.5 * sin(theta * 4.0 + 0.3);
    state.festoonGlow = 0.54 + 0.38 * arc + 0.08 * bulbBreath;

    // Sun-path golden shimmer brightest at apricot twilight, softer at coral peak
    state.shimmerAlpha = 0.78 + 0.22 * cos(theta);

    // Gentle Aegean sea breeze carrying petals leftward
    state.breezeStrength = 0.45 + 0.55 * (0.5 + 0.5 * sin(theta * 2.0 + 0.7));

    // Exact 1.5 revolutions per 20s loop (12-fold spoke symmetry -> seamless!)
    state.sailAngle = theta * 1.5;

    readBoatState(u, theta);
  }

  function resetDirectorState() {
    _prevBoatX = 185;
    _hasPrevBoat = false;
    _boatX = 185;
    _boatY = 435;
    _boatDir = 1;
    updateDirectorState(0);
  }

  function preSeedPools() {
    if (preSeeded) return;
    preSeeded = true;

    if (petalPool) {
      _petalOpt.count = 1;
      for (let i = 0; i < 36; i++) {
        _petalOpt.x = 560 + rng() * 680;
        _petalOpt.y = 290 + rng() * 320;
        _petalOpt.spreadX = 16;
        _petalOpt.spreadY = 16;
        petalPool.spawnBurst(_petalOpt);
      }
      _petalOpt.spreadX = 48;
      _petalOpt.spreadY = 36;
    }

    if (sprayPool) {
      spawnBowSpray(4);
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

    // 1. Drifting magenta bougainvillea petals carried leftward over Oia & caldera
    if (petalPool) {
      petalAccum += safeDt * (4.2 + state.breezeStrength * 3.8);
      while (petalAccum >= 1) {
        petalAccum -= 1;
        spawnTerracePetals(1);
      }
      petalPool.step(safeDt);
    }

    // 2. Subtle white bow-spray droplets anchored at live sailboat bow
    if (sprayPool) {
      sprayAccum += safeDt * 7.5;
      while (sprayAccum >= 1) {
        sprayAccum -= 1;
        spawnBowSpray(1);
      }
      sprayPool.step(safeDt);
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
    if (petalPool) petalPool.clear();
    if (sprayPool) sprayPool.clear();
    if (PK && typeof PK.clearAll === 'function') PK.clearAll();

    if (sprayCtx && sprayCanvas) sprayCtx.clearRect(0, 0, sprayCanvas.width, sprayCanvas.height);
    if (festoonStampCtx && festoonStamp) festoonStampCtx.clearRect(0, 0, festoonStamp.width, festoonStamp.height);
    if (winStampCtx && winStamp) winStampCtx.clearRect(0, 0, winStamp.width, winStamp.height);
    if (bollardStampCtx && bollardStamp) bollardStampCtx.clearRect(0, 0, bollardStamp.width, bollardStamp.height);

    _stampsBaked = false;
    petalAccum = 0;
    sprayAccum = 0;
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
  // Pure-Integer Pixel Raster Helpers (Strict Zero-GC)
  // --------------------------------------------------------------------------
  function plotLine1px(ctx, x0, y0, x1, y1) {
    let ix0 = round(x0);
    let iy0 = round(y0);
    const ix1 = round(x1);
    const iy1 = round(y1);
    const dx = abs(ix1 - ix0);
    const dy = abs(iy1 - iy0);
    const sx = ix0 < ix1 ? 1 : -1;
    const sy = iy0 < iy1 ? 1 : -1;
    let err = dx - dy;

    while (true) {
      ctx.fillRect(ix0, iy0, 1, 1);
      if (ix0 === ix1 && iy0 === iy1) break;
      const e2 = err * 2;
      if (e2 > -dy) {
        err -= dy;
        ix0 += sx;
      }
      if (e2 < dx) {
        err += dx;
        iy0 += sy;
      }
    }
  }

  function fillTriangleTopLeft(ctx, ax, ay, bx, by, cx, cy) {
    let x0 = ax;
    let y0 = ay;
    let x1 = bx;
    let y1 = by;
    let x2 = cx;
    let y2 = cy;
    let tmp = 0;

    if (y1 < y0) {
      tmp = x0; x0 = x1; x1 = tmp;
      tmp = y0; y0 = y1; y1 = tmp;
    }
    if (y2 < y0) {
      tmp = x0; x0 = x2; x2 = tmp;
      tmp = y0; y0 = y2; y2 = tmp;
    }
    if (y2 < y1) {
      tmp = x1; x1 = x2; x2 = tmp;
      tmp = y1; y1 = y2; y2 = tmp;
    }

    const totalH = y2 - y0;
    if (totalH < 0.001) return;

    const topH = y1 - y0;
    const botH = y2 - y1;
    const yStart = ceil(y0 - 0.5);
    const yEnd = ceil(y2 - 0.5);

    for (let y = yStart; y < yEnd; y++) {
      const sy = y + 0.5;
      const xa = x0 + ((sy - y0) * (x2 - x0)) / totalH;
      let xb = xa;
      if (sy < y1) {
        if (topH < 0.001) continue;
        xb = x0 + ((sy - y0) * (x1 - x0)) / topH;
      } else {
        if (botH < 0.001) continue;
        xb = x1 + ((sy - y1) * (x2 - x1)) / botH;
      }
      const lo = xa < xb ? xa : xb;
      const hi = xa < xb ? xb : xa;
      const left = ceil(lo - 0.5);
      const right = ceil(hi - 0.5);
      if (right > left) {
        ctx.fillRect(left, y, right - left, 1);
      }
    }
  }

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

  function fillPixelDisc(ctx, cx, cy, r) {
    const r2 = r * r;
    for (let dy = -r; dy <= r; dy++) {
      const span = floor(sqrt(r2 - dy * dy));
      if (span >= 0) {
        ctx.fillRect(cx - span, cy + dy, span * 2 + 1, 1);
      }
    }
  }

  function ensureGlowStampsBaked() {
    if (_stampsBaked) return;
    _stampsBaked = true;

    if (festoonStampCtx && festoonStamp && festoonStamp.width > 0) {
      festoonStampCtx.clearRect(0, 0, festoonStamp.width, festoonStamp.height);
      const c = FESTOON_STAMP_HALF;
      festoonStampCtx.fillStyle = '#f28e3c';
      festoonStampCtx.globalAlpha = 0.24;
      fillDitheredEllipse(festoonStampCtx, c, c, 14, 14, 0, 31, 0, 31, 0.22);
      festoonStampCtx.fillStyle = '#ffc058';
      festoonStampCtx.globalAlpha = 0.40;
      fillDitheredEllipse(festoonStampCtx, c, c, 9, 9, 4, 28, 4, 28, 0.28);
      festoonStampCtx.fillStyle = '#ffea9e';
      festoonStampCtx.globalAlpha = 0.62;
      fillDitheredEllipse(festoonStampCtx, c, c, 4, 4, 10, 22, 10, 22, 0.34);
      festoonStampCtx.globalAlpha = 1;
    }

    if (winStampCtx && winStamp && winStamp.width > 0) {
      winStampCtx.clearRect(0, 0, winStamp.width, winStamp.height);
      const c = WIN_STAMP_HALF;
      winStampCtx.fillStyle = '#ee9644';
      winStampCtx.globalAlpha = 0.22;
      fillDitheredEllipse(winStampCtx, c, c, 12, 12, 0, 27, 0, 27, 0.20);
      winStampCtx.fillStyle = '#ffd478';
      winStampCtx.globalAlpha = 0.44;
      fillDitheredEllipse(winStampCtx, c, c, 6, 6, 5, 23, 5, 23, 0.30);
      winStampCtx.globalAlpha = 1;
    }

    // 4-ring Bayer-dithered warm amber ground pool south of Cycladic lantern bollard plinth
    if (bollardStampCtx && bollardStamp && bollardStamp.width > 0) {
      bollardStampCtx.clearRect(0, 0, bollardStamp.width, bollardStamp.height);
      bollardStampCtx.fillStyle = '#d97a30';
      bollardStampCtx.globalAlpha = 0.22;
      fillDitheredEllipse(bollardStampCtx, BOLLARD_STAMP_CX, BOLLARD_STAMP_CY, 32, 12, 0, 67, 0, 29, 0.24);
      bollardStampCtx.fillStyle = '#f09b40';
      bollardStampCtx.globalAlpha = 0.30;
      fillDitheredEllipse(bollardStampCtx, BOLLARD_STAMP_CX, BOLLARD_STAMP_CY, 24, 9, 8, 60, 4, 26, 0.28);
      bollardStampCtx.fillStyle = '#ffc058';
      bollardStampCtx.globalAlpha = 0.40;
      fillDitheredEllipse(bollardStampCtx, BOLLARD_STAMP_CX, BOLLARD_STAMP_CY, 15, 6, 17, 51, 8, 22, 0.32);
      bollardStampCtx.fillStyle = '#ffe48e';
      bollardStampCtx.globalAlpha = 0.50;
      fillDitheredEllipse(bollardStampCtx, BOLLARD_STAMP_CX, BOLLARD_STAMP_CY, 8, 3, 24, 44, 11, 19, 0.36);
      bollardStampCtx.globalAlpha = 1;
    }
  }

  // --------------------------------------------------------------------------
  // 1. Aegean Caldera Sun-Path Shimmer & Cliff-Base Foam Wavelets
  // --------------------------------------------------------------------------
  function renderSunPathShimmer(ctx, theta) {
    const cols = (_phaseIdx === 1 || _phaseIdx === 2) ? SHIMMER_COLS_CORAL : SHIMMER_COLS_GOLD;
    const baseAlpha = 0.30 * state.shimmerAlpha;

    for (let i = 0; i < SHIMMER_COUNT; i++) {
      const wave = sin(theta * shimFreq[i] + shimPhase[i]);
      if (wave < -0.22) continue;

      const fy = shimFy[i];
      const py = round(SEA_Y_MIN + fy * SEA_Y_SPAN);
      const maxEdge = round(queryCliffEdgeX(py)) - 6;
      const clampedRight = maxEdge < SUN_PATH_MAX_X ? maxEdge : SUN_PATH_MAX_X;
      if (clampedRight <= SUN_PATH_MIN_X + 6) continue;

      // Perspective widening from narrow horizon reflection down to bottom edge
      const halfSpread = 14 + fy * 48;
      const sway = sin(theta * 2.0 + fy * 4.5) * (2 + fy * 3);
      const center = SUN_PATH_SPINE_X + sway + shimU[i] * halfSpread;
      let pw = round(shimW[i] + wave * (2 + fy * 3));
      if (pw < 3) continue;

      let px = round(center - pw * 0.5);
      if (px < SUN_PATH_MIN_X) px = SUN_PATH_MIN_X;
      if (px + pw > clampedRight) {
        pw = clampedRight - px;
        if (pw < 2) continue;
      }

      const h = (fy > 0.62 && (i & 3) === 0) ? 2 : 1;
      const alpha = baseAlpha * (0.38 + (wave + 0.22) * 0.52);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = cols[shimColor[i]];
      ctx.fillRect(px, py, pw, h);

      // Subtle trailing highlight fleck right on bright golden crests
      if (wave > 0.58 && pw >= 8 && py + 2 <= SEA_Y_MAX) {
        ctx.globalAlpha = alpha * 0.55;
        ctx.fillStyle = cols[0];
        ctx.fillRect(px + floor(pw * 0.3), py + 2, maxLen(2, floor(pw * 0.4)), 1);
      }
    }
    ctx.globalAlpha = 1;
  }

  function maxLen(a, b) {
    return a > b ? a : b;
  }

  function renderCliffFoam(ctx, theta) {
    // Organic staggered broken curved surf arcs hugging cliffEdgeX(y) (no comb teeth)
    for (let i = 0; i < SURF_ARC_COUNT; i++) {
      const y0 = surfArcY[i];
      const len = surfArcLen[i];
      const bulge = surfArcBulge[i];
      const thickMax = surfArcThick[i];
      const wave = sin(theta * surfArcFreq[i] + surfArcPhase[i]);
      const lap = (0.5 + 0.5 * wave) * 2.5;
      const baseAlpha = 0.28 + 0.26 * (0.5 + 0.5 * wave);
      const gapMod = surfArcGap[i];

      for (let dy = 0; dy < len; dy += 2) {
        const py = y0 + dy;
        if (py < SEA_Y_MIN + 2 || py > SEA_Y_MAX) continue;
        if (py > 340 && py < 571) continue;
        const edgeX = round(queryCliffEdgeX(py));
        if (edgeX < 20 || edgeX > 1272) continue;

        const u = dy / len;
        const env = sin(u * Math.PI);
        if (env < 0.14) continue;

        // Break arc tips gently into lacy sea froth
        if ((dy + i) % gapMod === 0 && u > 0.15 && u < 0.85) continue;

        const swell = round(env * bulge + lap);
        const w = env > 0.55 ? thickMax : (env > 0.28 ? 2 : 1);
        const px = edgeX - swell - w;
        if (px < 0) continue;

        ctx.globalAlpha = baseAlpha * (0.45 + 0.55 * env);
        ctx.fillStyle = env > 0.58 ? FOAM_COLS[0] : FOAM_COLS[1];
        ctx.fillRect(px, py, w, 1);

        // Soft pale-aqua trailing foam lace slightly seaward of main surf lip
        if (env > 0.35 && ((dy + i * 3) & 3) !== 0 && px - 3 >= 0) {
          ctx.globalAlpha = baseAlpha * 0.48 * env;
          ctx.fillStyle = FOAM_COLS[2];
          ctx.fillRect(px - 2 - round(env * 2), py + 1, 1 + (env > 0.72 ? 1 : 0), 1);
        }
      }
    }
    ctx.globalAlpha = 1;
  }

  // --------------------------------------------------------------------------
  // 2. Sailboat Tapered V-Wake & Crisp Bow-Spray Particle Layer
  // --------------------------------------------------------------------------
  function renderSailboatWake(ctx, theta) {
    const sternX = _boatX - _boatDir * 22;
    const baseY = _boatY;

    // Bright immediate stern crest right behind the cobalt waterline
    const immediateX = round(sternX - _boatDir * 2);
    if (baseY >= SEA_Y_MIN && baseY <= SEA_Y_MAX && immediateX >= 0 && immediateX + 4 < queryCliffEdgeX(round(baseY)) - 1) {
      ctx.globalAlpha = 0.78;
      ctx.fillStyle = WAKE_COLS[0];
      ctx.fillRect(immediateX, round(baseY) - 1, 4, 2);
    }

    // Tapered high-contrast V-wake arms diverging backward behind stern
    for (let d = 2; d <= 58; d += 3) {
      const fade = 1.0 - d / 60.0;
      const spreadY = 2.0 + d * 0.18;
      const ripple = sin(d * 0.28 - theta * 12.0) * 1.1;
      const wx = round(sternX - _boatDir * d);
      const topY = round(baseY - spreadY + ripple);
      const botY = round(baseY + spreadY - ripple);
      const dashLen = d < 18 ? 4 : (d < 36 ? 3 : 2);
      const colIdx = d < 20 ? 0 : (d < 40 ? 1 : 2);

      if (topY >= SEA_Y_MIN && topY <= SEA_Y_MAX) {
        const edgeTop = queryCliffEdgeX(topY) - 2;
        if (wx >= 0 && wx + dashLen < edgeTop) {
          ctx.globalAlpha = 0.72 * fade;
          ctx.fillStyle = WAKE_COLS[colIdx];
          ctx.fillRect(wx, topY, dashLen, 1);
        }
      }

      if (botY >= SEA_Y_MIN && botY <= SEA_Y_MAX) {
        const edgeBot = queryCliffEdgeX(botY) - 2;
        if (wx >= 0 && wx + dashLen < edgeBot) {
          ctx.globalAlpha = 0.66 * fade;
          ctx.fillStyle = WAKE_COLS[colIdx];
          ctx.fillRect(wx, botY, dashLen, 1);
        }
      }

      // Crisp inner stern swirl dashes every 8px
      if (d % 8 === 2 && baseY >= SEA_Y_MIN && baseY <= SEA_Y_MAX) {
        const edgeMid = queryCliffEdgeX(round(baseY)) - 2;
        if (wx >= 0 && wx + 4 < edgeMid) {
          ctx.globalAlpha = 0.42 * fade;
          ctx.fillStyle = WAKE_COLS[1];
          ctx.fillRect(wx, round(baseY), 4, 1);
        }
      }
    }
    ctx.globalAlpha = 1;
  }

  function renderSoftBowSpray(ctx) {
    if (!sprayPool || sprayPool.getActiveCount() === 0) return;
    const ox = round(_boatX + _boatDir * 12) - SPRAY_HALF_W;
    const oy = round(_boatY) - SPRAY_HALF_H;
    if (sprayCtx && sprayCanvas && sprayCanvas.width > 0) {
      sprayCtx.clearRect(0, 0, sprayCanvas.width, sprayCanvas.height);
      sprayPool.render(sprayCtx, ox, oy);
      ctx.globalAlpha = 0.86;
      ctx.drawImage(sprayCanvas, ox, oy);
      ctx.globalAlpha = 1;
    } else {
      ctx.globalAlpha = 0.86;
      sprayPool.render(ctx, 0, 0);
      ctx.globalAlpha = 1;
    }
  }

  // --------------------------------------------------------------------------
  // 3. Rotating 12-Spoke Cycladic Windmill Sails (1.5 rev / 20s exact loop)
  // --------------------------------------------------------------------------
  function renderWindmillSails(ctx, theta) {
    readWindmillHub();
    const hx = _hubX;
    const hy = _hubY;
    const baseAngle = state.sailAngle;
    const billow = sin(theta * 6.0) * 0.025;

    // Precompute spoke tips & triangular linen jib vertices in typed arrays
    for (let i = 0; i < SPOKE_COUNT; i++) {
      const a = baseAngle + i * SPOKE_STEP;
      const ca = cos(a);
      const sa = sin(a);
      sparTipX[i] = hx + ca * SPAR_LEN;
      sparTipY[i] = hy + sa * SPAR_LEN;
      ringX[i] = hx + ca * CORD_RING_R;
      ringY[i] = hy + sa * CORD_RING_R;

      const trailA = a + SAIL_TRAIL_OFFSET + billow;
      sailAx[i] = hx + ca * SAIL_R_INNER;
      sailAy[i] = hy + sa * SAIL_R_INNER;
      sailBx[i] = hx + ca * SAIL_R_OUTER;
      sailBy[i] = hy + sa * SAIL_R_OUTER;
      sailCx[i] = hx + cos(trailA) * SAIL_TRAIL_R;
      sailCy[i] = hy + sin(trailA) * SAIL_TRAIL_R;

      // Golden left sunset light (-0.94, -0.34) vs cool right lavender shadow
      const midA = a + SAIL_TRAIL_OFFSET * 0.5;
      const sunDot = -cos(midA) * 0.94 - sin(midA) * 0.34;
      let shade = 2;
      if (sunDot > 0.55) shade = 4;
      else if (sunDot > 0.18) shade = 3;
      else if (sunDot > -0.18) shade = 2;
      else if (sunDot > -0.55) shade = 1;
      else shade = 0;
      sailShade[i] = shade;

      const sparDot = -ca * 0.94 - sa * 0.34;
      sparShade[i] = sparDot > 0.25 ? 2 : (sparDot > -0.3 ? 1 : 0);
    }

    // Pass A: Soft cast shadow shifted (+2, +2) behind sails onto curved tower cap
    ctx.globalAlpha = 0.16;
    ctx.fillStyle = '#3b3354';
    for (let i = 0; i < SPOKE_COUNT; i++) {
      fillTriangleTopLeft(
        ctx,
        sailAx[i] + 2, sailAy[i] + 2,
        sailBx[i] + 2, sailBy[i] + 2,
        sailCx[i] + 2, sailCy[i] + 2
      );
      plotLine1px(ctx, hx + 2, hy + 2, sparTipX[i] + 2, sparTipY[i] + 2);
    }
    ctx.globalAlpha = 1;

    // Pass B: 12 billowing linen jib sails with crisp 1px warm-umber/slate silhouette edges
    for (let i = 0; i < SPOKE_COUNT; i++) {
      const sIdx = sailShade[i];
      ctx.fillStyle = SAIL_COLS[sIdx];
      fillTriangleTopLeft(
        ctx,
        sailAx[i], sailAy[i],
        sailBx[i], sailBy[i],
        sailCx[i], sailCy[i]
      );

      // Crisp 1px silhouette outline so cream left sails never dissolve into pale sky glare
      ctx.fillStyle = sIdx >= 3 ? SAIL_EDGE_COLS[2] : (sIdx >= 2 ? SAIL_EDGE_COLS[1] : SAIL_EDGE_COLS[0]);
      ctx.globalAlpha = 0.90;
      plotLine1px(ctx, sailBx[i], sailBy[i], sailCx[i], sailCy[i]);
      plotLine1px(ctx, sailCx[i], sailCy[i], sailAx[i], sailAy[i]);
      plotLine1px(ctx, sailAx[i], sailAy[i], sailBx[i], sailBy[i]);
      ctx.globalAlpha = 1;
    }

    // Pass C: Outer cord ring & jib sheet ties linking neighbor spar tips
    for (let i = 0; i < SPOKE_COUNT; i++) {
      const next = (i + 1) % SPOKE_COUNT;
      const prev = (i + SPOKE_COUNT - 1) % SPOKE_COUNT;
      ctx.fillStyle = sailShade[i] >= 3 ? CORD_COLS[1] : CORD_COLS[0];
      ctx.globalAlpha = 0.92;
      plotLine1px(ctx, ringX[i], ringY[i], ringX[next], ringY[next]);

      // Trailing jib sheet cord from corner C toward previous spar tip
      ctx.globalAlpha = 0.68;
      plotLine1px(ctx, sailCx[i], sailCy[i], ringX[prev], ringY[prev]);
    }
    ctx.globalAlpha = 1;

    // Pass D: 12 crisp wooden radial spars drawn over linen roots
    for (let i = 0; i < SPOKE_COUNT; i++) {
      ctx.fillStyle = SPAR_COLS[sparShade[i]];
      plotLine1px(ctx, hx, hy, sparTipX[i], sparTipY[i]);

      // Warm 1px catchlight along inner sunlit side of west-facing spars
      if (sparShade[i] === 2) {
        ctx.fillStyle = '#c99666';
        ctx.globalAlpha = 0.72;
        plotLine1px(
          ctx,
          hx + (sparTipX[i] - hx) * 0.2,
          hy + (sparTipY[i] - hy) * 0.2,
          hx + (sparTipX[i] - hx) * 0.62,
          hy + (sparTipY[i] - hy) * 0.62
        );
        ctx.globalAlpha = 1;
      }
    }

    // Pass E: Dark timber center hub boss with iron collar & sunlit bolt pixel
    ctx.fillStyle = '#2d1c16';
    fillPixelDisc(ctx, hx, hy, 4);
    ctx.fillStyle = '#5e3e2d';
    fillPixelDisc(ctx, hx, hy, 2);
    ctx.fillStyle = '#cf9e6e';
    ctx.fillRect(hx - 1, hy - 1, 1, 1);
  }

  // --------------------------------------------------------------------------
  // 4. Direct-Draw Crisp White Aegean Gulls (y=78..186, zero boxes/outlines)
  // --------------------------------------------------------------------------
  function renderAegeanGulls(ctx, u, theta) {
    for (let i = 0; i < GULL_COUNT; i++) {
      const travel = gullTravel[i];
      let rawX = gullX0[i] + u * travel;
      // Seamless horizontal wrap across [-80..1360] (exact 1440px cycle per 20s)
      rawX = ((rawX + 80) % 1440 + 1440) % 1440 - 80;

      const gx = round(rawX);
      if (gx < -16 || gx > 1296) continue;

      const gy = round(gullY0[i] + sin(theta * gullBobFreq[i] + gullPhase[i]) * gullBobAmp[i]);
      const flap = sin(theta * gullFlapFreq[i] + gullPhase[i]);
      const span = gullSpan[i];
      const elbowX = maxLen(2, floor(span * 0.52));
      const elbowY = round(-2.0 - flap * 1.2);
      const tipY = round(-flap * 4.5 - 0.5);

      const baseA = gullAlpha[i];

      // Warm apricot sunset underside tint (1px below inner arches)
      ctx.globalAlpha = baseA * 0.72;
      ctx.fillStyle = GULL_BELLY;
      plotLine1px(ctx, gx - 1, gy + 1, gx - elbowX, gy + elbowY + 1);
      plotLine1px(ctx, gx + 1, gy + 1, gx + elbowX, gy + elbowY + 1);
      ctx.fillRect(gx - 1, gy + 1, 3, 1);

      // Crisp sunlit white arched crescent wings (1-2px body core)
      ctx.globalAlpha = baseA;
      ctx.fillStyle = GULL_WHITE;
      plotLine1px(ctx, gx - 1, gy, gx - elbowX, gy + elbowY);
      plotLine1px(ctx, gx - elbowX, gy + elbowY, gx - span, gy + tipY);
      plotLine1px(ctx, gx + 1, gy, gx + elbowX, gy + elbowY);
      plotLine1px(ctx, gx + elbowX, gy + elbowY, gx + span, gy + tipY);
      ctx.fillRect(gx - 1, gy, 3, 1);

      // Tiny cool slate wingtip pixel on larger foreground gulls
      if (span >= 7) {
        ctx.fillStyle = GULL_TIP;
        ctx.fillRect(gx - span, gy + tipY, 1, 1);
        ctx.fillRect(gx + span, gy + tipY, 1, 1);
      }
    }
    ctx.globalAlpha = 1;
  }

  // --------------------------------------------------------------------------
  // 5. Taverna Festoon String Lights & Soft Bayer-Dithered Window Halos
  // --------------------------------------------------------------------------
  function renderWarmWindows(ctx, theta) {
    ensureGlowStampsBaked();
    if (!winStamp || winStamp.width === 0) return;

    const baseGlow = 0.24 + 0.42 * state.sunsetArc;
    const sp = PC.SantoriniPasses;
    const glowList = sp && Array.isArray(sp.glowWindows) && sp.glowWindows.length > 0 ? sp.glowWindows : null;

    if (glowList) {
      for (let i = 0; i < glowList.length; i++) {
        const entry = glowList[i];
        if (!entry) continue;
        const wx = typeof entry.x === 'number' ? round(entry.x) : (typeof entry[0] === 'number' ? round(entry[0]) : -1);
        const wy = typeof entry.y === 'number' ? round(entry.y) : (typeof entry[1] === 'number' ? round(entry[1]) : -1);
        if (wx < 0 || wy < 0) continue;
        const pulse = 0.88 + 0.12 * sin(theta * (2 + (i % 4)) + i * 1.13);
        ctx.globalAlpha = baseGlow * pulse;
        ctx.drawImage(winStamp, wx - WIN_STAMP_HALF, wy - WIN_STAMP_HALF);
      }
    } else {
      for (let i = 0; i < WIN_GLOW_COUNT; i++) {
        const pulse = 0.88 + 0.12 * sin(theta * winFreq[i] + winPhase[i]);
        ctx.globalAlpha = baseGlow * pulse;
        ctx.drawImage(winStamp, winX[i] - WIN_STAMP_HALF, winY[i] - WIN_STAMP_HALF);
      }
    }
    ctx.globalAlpha = 1;
  }

  function renderBollardGroundGlow(ctx, theta) {
    ensureGlowStampsBaked();
    readBollardPos();
    if (!bollardStamp || bollardStamp.width === 0) return;

    const pulse = 0.88 + 0.12 * sin(theta * 5.0 + 0.9);
    const duskBoost = 0.74 + 0.26 * state.sunsetArc;
    // Center soft amber spill just south of plinth (y=488..498 when bollard base is y=482)
    ctx.globalAlpha = duskBoost * pulse;
    ctx.drawImage(bollardStamp, _bollardX - BOLLARD_STAMP_CX, _bollardY + 11 - BOLLARD_STAMP_CY);
    ctx.globalAlpha = 1;
  }

  function renderBollardLanternTop(ctx, theta) {
    readBollardPos();
    const pulse = 0.84 + 0.16 * sin(theta * 6.0 + 0.4);
    const strength = (0.58 + 0.42 * state.sunsetArc) * pulse;
    // Main domed bollard arched glass niche & companion slit (anchored via WorldLayout)
    const mainX = _bollardX - 4;
    const mainY = _bollardY - 21;
    const sideX = _bollardX + 8;
    const sideY = _bollardY - 16;

    ctx.fillStyle = '#ffcf66';
    ctx.globalAlpha = 0.48 * strength;
    ctx.fillRect(mainX - 1, mainY - 1, 3, 3);
    ctx.fillStyle = '#fff8d4';
    ctx.globalAlpha = 0.84 * strength;
    ctx.fillRect(mainX, mainY, 1, 1);

    ctx.fillStyle = '#ffcf66';
    ctx.globalAlpha = 0.56 * strength;
    ctx.fillRect(sideX, sideY, 1, 1);
    ctx.globalAlpha = 1;
  }

  function renderTavernaFestoonLights(ctx, theta) {
    ensureGlowStampsBaked();
    const glow = state.festoonGlow;
    const sp = PC.SantoriniPasses;
    const exportedBulbs = sp && Array.isArray(sp.festoonBulbs) && sp.festoonBulbs.length > 0 ? sp.festoonBulbs : null;
    const useFestoonFn = !exportedBulbs && !!(sp && typeof sp.festoonY === 'function');
    const count = exportedBulbs ? exportedBulbs.length : FESTOON_BULB_COUNT;

    // Soft pre-baked Bayer-dithered circular halos dead-center on Pass 3 bulbs (no +5px offset)
    for (let i = 0; i < count; i++) {
      let bx = 0;
      let by = 0;
      if (exportedBulbs) {
        const pt = exportedBulbs[i];
        if (!pt) continue;
        bx = typeof pt.x === 'number' ? round(pt.x) : round(pt[0]);
        by = typeof pt.y === 'number' ? round(pt.y) : round(pt[1]);
      } else {
        bx = bulbX[i];
        by = useFestoonFn ? round(sp.festoonY(bx)) : bulbY[i];
      }

      const shimmer = 0.86 + 0.14 * sin(theta * bulbFreq[i % FESTOON_BULB_COUNT] + bulbPhase[i % FESTOON_BULB_COUNT]);
      const strength = glow * shimmer;

      if (festoonStamp && festoonStamp.width > 0) {
        ctx.globalAlpha = 0.44 * strength;
        ctx.drawImage(festoonStamp, bx - FESTOON_STAMP_HALF, by - FESTOON_STAMP_HALF);
      }

      // Warm golden bulb halo & filament core centered dead-on at (bx, by)
      ctx.globalAlpha = 0.72 * strength;
      ctx.fillStyle = '#ffbe55';
      ctx.fillRect(bx - 1, by - 1, 3, 3);

      ctx.globalAlpha = 0.94;
      ctx.fillStyle = '#fff6d4';
      ctx.fillRect(bx, by, 1, 1);
    }
    ctx.globalAlpha = 1;
  }

  // --------------------------------------------------------------------------
  // 6. Seamless 20s Golden-Apricot to Coral-Rose Sunset Veil
  // --------------------------------------------------------------------------
  function renderSunsetArcVeil(ctx) {
    const arc = state.sunsetArc;
    const goldA = 0.028 * (1.0 - arc);
    const coralA = 0.050 * arc;

    if (goldA > 0.002) {
      ctx.fillStyle = '#ffb870';
      ctx.globalAlpha = goldA;
      ctx.fillRect(0, 0, 1280, 720);
    }

    if (coralA > 0.002) {
      ctx.fillStyle = '#e86f86';
      ctx.globalAlpha = coralA;
      ctx.fillRect(0, 0, 1280, 720);

      // Gentle stepped horizon-sky coral bloom keeping white walls bright below
      const skyCoral = 0.036 * arc;
      ctx.globalAlpha = skyCoral;
      ctx.fillRect(0, 0, 1280, 162);
      ctx.globalAlpha = skyCoral * 0.72;
      ctx.fillRect(0, 162, 1280, 40);
      ctx.globalAlpha = skyCoral * 0.44;
      ctx.fillRect(0, 202, 1280, 32);
      ctx.globalAlpha = skyCoral * 0.20;
      ctx.fillRect(0, 234, 1280, 26);
    }

    ctx.globalAlpha = 1;
  }

  // --------------------------------------------------------------------------
  // World Render Hooks
  // --------------------------------------------------------------------------
  world.renderBehindEntities = function (ctx) {
    const dialogue = global.PixelCity.DialogueSystem;
    const visit = dialogue.active && dialogue.landmark ? dialogue.landmark.id : '';
    if (!ctx) return;
    const t = state.time;
    const u = t / LOOP_DURATION;
    const theta = u * TWO_PI;

    renderSunPathShimmer(ctx, theta);
    renderCliffFoam(ctx, theta);
    renderSailboatWake(ctx, theta);
    renderSoftBowSpray(ctx);
    renderWarmWindows(ctx, theta);
    renderBollardGroundGlow(ctx, theta);
    ctx.globalAlpha = 1;

    if(visit==='cycladic_windmill'||visit==='sunset_belvedere'){
      for(let i=0;i<18;i++){
        const a=i*Math.PI/9+t*.45;
        const x=round(837+96*Math.cos(a)), y=round(583+51*Math.sin(a));
        ctx.fillStyle=i%2?'#fff9e4':'#ffd26b';
        ctx.fillRect(x-3,y,7,1);
        ctx.fillRect(x,y-3,1,7);
      }
    }

  };

  world.renderAboveEntities = function (ctx, _elapsed, _cfg, _MathUtils, isCustom) {
    if (!ctx || isCustom) return;
    const t = state.time;
    const u = t / LOOP_DURATION;
    const theta = u * TWO_PI;

    renderWindmillSails(ctx, theta);
    renderAegeanGulls(ctx, u, theta);
    renderBollardLanternTop(ctx, theta);
    renderTavernaFestoonLights(ctx, theta);
    if (petalPool) {
      // Clip drifting petals strictly to x >= 500 so zero stray specks touch the caldera sea
      ctx.save();
      ctx.beginPath();
      ctx.rect(PETAL_MIN_X, 0, 1280 - PETAL_MIN_X, 720);
      ctx.clip();
      petalPool.render(ctx, 0, 0);
      ctx.restore();
    }
    renderSunsetArcVeil(ctx);
    ctx.globalAlpha = 1;
  };
})(window);
