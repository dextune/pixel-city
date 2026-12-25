/* ==========================================================================
   World Pack: Kilimanjaro, Tanzania — effects.js
   Track C — Grand Nature Vista (DirectorKit + ParticleKit)
   - 20.0s seamless equatorial morning light arc:
     rose_alpenglow -> morning_spray -> amboseli_gold -> golden_return
   - Explicit periodic elephant_spray cues at t=5s and t=15s driving
     world._directorState.sprayCue (smooth bell 4.3..6.3s & 14.3..16.3s)
     and world._directorState.morning for synchronized elephant animation
   - ParticleKit parabolic trunk water spray arc & surface splash droplets
     reading live PC.KilimanjaroState (elephantX/Y, trunkTipX/Y, sprayActive)
   - Concentric oval ripples around the bull elephant's ankle-deep legs plus
     splash-impact rings & morning shimmer flecks clipped strictly to
     POOL_BOUNDS / isInWateringHole(x, y)
   - Soft asymmetric layered equatorial cumulus cloud belt (y=245..295)
     flanking Kibo & Mawenzi with seamless unidirectional morning breeze
   - 4 graceful direct-draw soaring savanna eagles & grey crowned cranes
     strictly in open west/east cerulean sky (y=90..155)
   - Sparse glowing amber savanna dust motes drifting across plain & trail
     (y=390..690) via pre-allocated offscreen scratch compositing
   Strict Zero-GC inside updateDirector / cue / render hooks.
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  if (!PC || !PC.Worlds) return;
  const world = PC.Worlds['kilimanjaro'];
  if (!world) return;

  const DK = PC.DirectorKit;
  const PK = PC.ParticleKit;
  const round = Math.round;
  const floor = Math.floor;
  const sin = Math.sin;
  const cos = Math.cos;
  const sqrt = Math.sqrt;
  const abs = Math.abs;

  const LOOP_DURATION = 20.0;
  const TWO_PI = Math.PI * 2;
  const INITIAL_SEED = 1961;

  // Stage-0 locked fallback coordinates (Kilimanjaro & Amboseli vista)
  const DEFAULT_POOL_CX = 808;
  const DEFAULT_POOL_CY = 554;
  const DEFAULT_POOL_RX = 278;
  const DEFAULT_POOL_RY = 62;
  const DEFAULT_ELEPHANT_X = 728;
  const DEFAULT_ELEPHANT_Y = 568;

  // Deterministic Zero-GC LCG PRNG for reproducible captures & 20s loops
  let _seed = INITIAL_SEED;
  function rng() {
    _seed = (Math.imul(_seed, 1664525) + 1013904223) >>> 0;
    return _seed / 4294967296;
  }

  function isFiniteNum(v) {
    return typeof v === 'number' && v === v && v !== Infinity && v !== -Infinity;
  }

  function clamp(v, lo, hi) {
    return v < lo ? lo : (v > hi ? hi : v);
  }

  function smooth01(u) {
    const c = clamp(u, 0, 1);
    return c * c * (3 - 2 * c);
  }

  // Hoisted 4x4 ordered-dither threshold matrix
  const BAYER16 = new Float32Array([
     0 / 16,  8 / 16,  2 / 16, 10 / 16,
    12 / 16,  4 / 16, 14 / 16,  6 / 16,
     3 / 16, 11 / 16,  1 / 16,  9 / 16,
    15 / 16,  7 / 16, 13 / 16,  5 / 16
  ]);

  // Hoisted phase labels & pure-hex palettes
  const PHASE_NAMES = [
    'rose_alpenglow',
    'morning_spray',
    'amboseli_gold',
    'golden_return'
  ];

  // Watering hole morning shimmer palettes across alpenglow -> sunrise -> gold
  const SHIMMER_COLS_ROSE = ['#fff0e6', '#f8c8be', '#ffdcc4', '#d8b8c8'];
  const SHIMMER_COLS_WARM = ['#fff4d2', '#ffd69a', '#f4b88e', '#e4f0f6'];
  const SHIMMER_COLS_GOLD = ['#fff8d8', '#ffe28e', '#f6c66e', '#e8f6fa'];

  // Elephant ripple crest & cool dark water-trough tones
  const RIPPLE_CREST_GOLD = '#fff6de';
  const RIPPLE_CREST_AQUA = '#e2f7fb';
  const RIPPLE_TROUGH = '#1e3c4e';
  const SHORE_LAP_CREST = '#f4ead8';

  // Parabolic water spray droplets, surface splash & savanna dust palettes
  const SPRAY_COLS = ['#ffffff', '#ffffff', '#f2fdff', '#d6f5fc', '#fff6e0'];
  const SPLASH_COLS = ['#ffffff', '#e8f9ff', '#c6ecf6', '#fff4dc'];
  const DUST_COLS = ['#fff0b8', '#f6d27a', '#e8b664', '#f8dfaa', '#d8a85e'];

  // Unified 4-stop cumulus cloud palettes (flat hazy slate base -> sunlit crest)
  // Harmonized with Pass 1 CIRRUS_PAL (#97bcde -> #bdd6ea -> #e5e8df -> #faf0d8)
  const CLOUD_ROSE_C0 = new Uint8Array([144, 194, 242, 255]);
  const CLOUD_ROSE_C1 = new Uint8Array([158, 182, 214, 240]);
  const CLOUD_ROSE_C2 = new Uint8Array([188, 198, 206, 226]);
  const CLOUD_ROSE_HEX = ['#909ebc', '#c2b6c6', '#f2d6ce', '#fff0e2'];

  const CLOUD_GOLD_C0 = new Uint8Array([151, 189, 232, 250]);
  const CLOUD_GOLD_C1 = new Uint8Array([182, 212, 232, 240]);
  const CLOUD_GOLD_C2 = new Uint8Array([212, 230, 220, 216]);
  const CLOUD_GOLD_HEX = ['#97b6d4', '#bdd4e6', '#e8e8dc', '#faf0d8'];

  // Soaring East African bird palettes (Savanna Eagle & Grey Crowned Crane)
  const EAGLE_DARK = '#2c221e';
  const EAGLE_RIM_ROSE = '#d99e86';
  const EAGLE_RIM_GOLD = '#e8c488';
  const EAGLE_TAIL = '#4a3a30';

  const CRANE_WHITE = '#fffaf0';
  const CRANE_PRIMARY = '#2e3442';
  const CRANE_BELLY_ROSE = '#f4cbb6';
  const CRANE_BELLY_GOLD = '#ffe4ad';
  const CRANE_CROWN = '#f2c14e';
  const CRANE_LEG = '#5a5058';

  // Shared mutable director state (read by sprites.js for synced elephant spray)
  const state = world._directorState || (world._directorState = {
    time: 0,
    phase: PHASE_NAMES[0],
    morning: 0,
    alpenglow: 1,
    sunWarmth: 0,
    sprayCue: 0,
    sprayActive: false,
    shimmerAlpha: 0.78,
    breezeSway: 0,
    cloudDrift: 0
  });

  // --------------------------------------------------------------------------
  // Pre-allocated Offscreen Scratch Canvases (Soft Low-Alpha Stamps & Pools)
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

  // Tightly framed soft compositing canvas for elephant trunk spray & splashes
  const SPRAY_OX = 520;
  const SPRAY_OY = 440;
  const SPRAY_W = 560;
  const SPRAY_H = 190;
  const sprayCanvas = makeScratchCanvas(SPRAY_W, SPRAY_H);
  const sprayCtx = sprayCanvas ? sprayCanvas.getContext('2d') : null;

  // Soft low-alpha compositing buffer for warm amber savanna dust motes
  const DUST_OX = 0;
  const DUST_OY = 388;
  const DUST_W = 1280;
  const DUST_H = 304;
  const dustCanvas = makeScratchCanvas(DUST_W, DUST_H);
  const dustCtx = dustCanvas ? dustCanvas.getContext('2d') : null;

  // 4 sculpted asymmetric cumulus cloud shapes x 2 morning tints (rose & gold)
  const CLOUD_STAMP_COUNT = 4;
  const cloudStampW = new Uint16Array([148, 124, 156, 118]);
  const cloudStampH = new Uint16Array([36, 32, 34, 28]);
  const cloudRoseCanvases = [
    makeScratchCanvas(148, 36),
    makeScratchCanvas(124, 32),
    makeScratchCanvas(156, 34),
    makeScratchCanvas(118, 28)
  ];
  const cloudGoldCanvases = [
    makeScratchCanvas(148, 36),
    makeScratchCanvas(124, 32),
    makeScratchCanvas(156, 34),
    makeScratchCanvas(118, 28)
  ];
  const cloudRoseCtxs = [
    cloudRoseCanvases[0] ? cloudRoseCanvases[0].getContext('2d') : null,
    cloudRoseCanvases[1] ? cloudRoseCanvases[1].getContext('2d') : null,
    cloudRoseCanvases[2] ? cloudRoseCanvases[2].getContext('2d') : null,
    cloudRoseCanvases[3] ? cloudRoseCanvases[3].getContext('2d') : null
  ];
  const cloudGoldCtxs = [
    cloudGoldCanvases[0] ? cloudGoldCanvases[0].getContext('2d') : null,
    cloudGoldCanvases[1] ? cloudGoldCanvases[1].getContext('2d') : null,
    cloudGoldCanvases[2] ? cloudGoldCanvases[2].getContext('2d') : null,
    cloudGoldCanvases[3] ? cloudGoldCanvases[3].getContext('2d') : null
  ];

  // Pre-baked seamless vertical Bayer-dithered morning light veil strips
  const VEIL_W = 1280;
  const VEIL_ROSE_H = 310;
  const VEIL_PEACH_H = 340;
  const VEIL_GOLD_H = 308;
  const veilRoseCanvas = makeScratchCanvas(VEIL_W, VEIL_ROSE_H);
  const veilRoseCtx = veilRoseCanvas ? veilRoseCanvas.getContext('2d') : null;
  const veilPeachCanvas = makeScratchCanvas(VEIL_W, VEIL_PEACH_H);
  const veilPeachCtx = veilPeachCanvas ? veilPeachCanvas.getContext('2d') : null;
  const veilGoldCanvas = makeScratchCanvas(VEIL_W, VEIL_GOLD_H);
  const veilGoldCtx = veilGoldCanvas ? veilGoldCanvas.getContext('2d') : null;

  let _cloudsBaked = false;
  let _veilsBaked = false;

  // --------------------------------------------------------------------------
  // Pre-allocated TypedArray Geometry & Motion Tables
  // --------------------------------------------------------------------------
  // 64 shimmering golden morning flecks distributed inside POOL_BOUNDS ellipse
  const SHIMMER_COUNT = 64;
  const shimNx = new Float32Array(SHIMMER_COUNT);
  const shimNy = new Float32Array(SHIMMER_COUNT);
  const shimW = new Uint8Array(SHIMMER_COUNT);
  const shimPhase = new Float32Array(SHIMMER_COUNT);
  const shimFreq = new Uint8Array(SHIMMER_COUNT);
  const shimColor = new Uint8Array(SHIMMER_COUNT);

  // 6 subtle ambient shoreline lap segments along interior perimeter of pool
  const SHORE_COUNT = 6;
  const shoreAngle = new Float32Array([0.45, 1.15, 2.02, 2.75, 4.18, 5.42]);
  const shoreArcW = new Uint8Array([14, 16, 12, 14, 16, 12]);
  const shorePhase = new Float32Array([0.2, 1.6, 2.9, 4.1, 5.0, 0.9]);

  // 6 flanking equatorial cloud banks drifting eastward across y=245..295
  // West clouds keep right edges <= 274 clear of Shira; East stays >= x=1044 clear of Mawenzi
  const CLOUD_INST_COUNT = 6;
  const cloudStampIdx = new Uint8Array([0, 1, 2, 3, 1, 3]);
  const cloudLaneMin = new Float32Array([-70, -32, 1048, 1074, -52, 1044]);
  const cloudLaneSpan = new Float32Array([196, 180, 200, 186, 194, 216]);
  const cloudBaseY = new Float32Array([246, 258, 245, 258, 260, 262]);
  const cloudPhaseU = new Float32Array([0.12, 0.64, 0.22, 0.72, 0.45, 0.90]);
  const cloudAlphaBase = new Float32Array([0.48, 0.42, 0.46, 0.38, 0.28, 0.28]);

  // 4 direct-draw soaring birds strictly in open cerulean sky (y=90..155)
  // West: x=[85..302], clear of Kibo snow dome x=360..760, y=82..210
  // East: x=[1063..1216], clear of Mawenzi spire x=835..1010, y=132..245
  // type: 0 = Savanna Eagle, 1 = Grey Crowned Crane
  const BIRD_COUNT = 4;
  const birdType = new Uint8Array([0, 1, 0, 1]);
  const birdCx = new Float32Array([165, 232, 1138, 1152]);
  const birdCy = new Float32Array([108, 136, 104, 134]);
  const birdRx = new Float32Array([72, 64, 68, 58]);
  const birdRy = new Float32Array([10, 10, 9, 11]);
  const birdPhase = new Float32Array([0.15, 2.25, 3.85, 5.10]);
  const birdOrbitFreq = new Uint8Array([1, 1, 1, 1]);
  const birdYFreq = new Uint8Array([2, 2, 2, 2]);
  const birdFlapFreq = new Uint8Array([5, 7, 5, 6]);
  const birdSpan = new Uint8Array([7, 6, 7, 6]);
  const birdAlpha = new Float32Array([0.92, 0.96, 0.90, 0.95]);

  // Pre-allocated cumulus puff lobe tables (relative coords, asymmetric organic)
  const PUFF_COUNTS = new Uint8Array([7, 6, 7, 6]);
  // Stamp 0 (148x36) — sweeping west-lit savanna bank
  const P0_X = new Float32Array([28, 48, 70, 92, 112, 126, 62]);
  const P0_Y = new Float32Array([24, 18, 15, 19, 22, 25, 24]);
  const P0_RX = new Float32Array([24, 24, 26, 22, 20, 18, 44]);
  const P0_RY = new Float32Array([7, 10, 12, 9, 8, 6, 8]);
  // Stamp 1 (124x32) — layered flat-bellied equatorial puff
  const P1_X = new Float32Array([24, 42, 64, 84, 100, 62]);
  const P1_Y = new Float32Array([22, 16, 14, 18, 22, 22]);
  const P1_RX = new Float32Array([20, 22, 24, 20, 18, 36]);
  const P1_RY = new Float32Array([6, 9, 10, 8, 6, 6]);
  // Stamp 2 (156x34) — long drifting flank ridge bank
  const P2_X = new Float32Array([26, 48, 72, 96, 118, 134, 78]);
  const P2_Y = new Float32Array([23, 18, 16, 17, 20, 23, 24]);
  const P2_RX = new Float32Array([24, 24, 28, 24, 22, 18, 48]);
  const P2_RY = new Float32Array([6, 9, 10, 9, 7, 5, 7]);
  // Stamp 3 (118x28) — thin wispy lower haze streak
  const P3_X = new Float32Array([24, 44, 64, 82, 96, 60]);
  const P3_Y = new Float32Array([18, 14, 13, 15, 18, 19]);
  const P3_RX = new Float32Array([20, 22, 22, 20, 16, 38]);
  const P3_RY = new Float32Array([5, 6, 6, 6, 4, 5]);

  const PUFF_X = [P0_X, P1_X, P2_X, P3_X];
  const PUFF_Y = [P0_Y, P1_Y, P2_Y, P3_Y];
  const PUFF_RX = [P0_RX, P1_RX, P2_RX, P3_RX];
  const PUFF_RY = [P0_RY, P1_RY, P2_RY, P3_RY];

  // Hoisted mutable scratch variables for live coordinate queries (Zero-GC)
  let _poolCx = DEFAULT_POOL_CX;
  let _poolCy = DEFAULT_POOL_CY;
  let _poolRx = DEFAULT_POOL_RX;
  let _poolRy = DEFAULT_POOL_RY;
  let _poolMinX = DEFAULT_POOL_CX - DEFAULT_POOL_RX;
  let _poolMaxX = DEFAULT_POOL_CX + DEFAULT_POOL_RX;
  let _poolMinY = DEFAULT_POOL_CY - DEFAULT_POOL_RY;
  let _poolMaxY = DEFAULT_POOL_CY + DEFAULT_POOL_RY;
  let _poolInvRx2 = 1 / ((DEFAULT_POOL_RX - 4) * (DEFAULT_POOL_RX - 4));
  let _poolInvRy2 = 1 / ((DEFAULT_POOL_RY - 3) * (DEFAULT_POOL_RY - 3));

  let _elephantX = DEFAULT_ELEPHANT_X;
  let _elephantY = DEFAULT_ELEPHANT_Y;
  let _elephantDir = 1;
  let _trunkTipX = DEFAULT_ELEPHANT_X + 22;
  let _trunkTipY = DEFAULT_ELEPHANT_Y - 14;
  let _sprayActive = false;
  let _splashLandX = DEFAULT_ELEPHANT_X + 74;
  let _splashLandY = DEFAULT_ELEPHANT_Y + 1;
  let _phaseIdx = 0;

  function initGeometryTables() {
    let s = 4817;
    function tRng() {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      return s / 4294967296;
    }

    for (let i = 0; i < SHIMMER_COUNT; i++) {
      // Uniform-area disc sample biased slightly inward for glassy Kibo reflection
      const ang = tRng() * TWO_PI;
      const rad = 0.12 + sqrt(tRng()) * 0.78;
      shimNx[i] = cos(ang) * rad;
      shimNy[i] = sin(ang) * rad;
      const depth = clamp((shimNy[i] + 1) * 0.5, 0, 1);
      shimW[i] = round(2 + tRng() * (4 + depth * 6));
      shimPhase[i] = tRng() * TWO_PI;
      shimFreq[i] = 2 + (i % 5);
      shimColor[i] = floor(tRng() * 4);
    }
  }
  initGeometryTables();

  // --------------------------------------------------------------------------
  // Zero-GC Live Coordinate Queries & Strict Watering-Hole Clipping
  // --------------------------------------------------------------------------
  function readWateringHoleBounds() {
    const kp = PC.KilimanjaroPasses;
    const pb = kp && kp.POOL_BOUNDS;
    if (pb && isFiniteNum(pb.cx) && isFiniteNum(pb.cy) && isFiniteNum(pb.rx) && isFiniteNum(pb.ry) && pb.rx > 8 && pb.ry > 4) {
      _poolCx = pb.cx;
      _poolCy = pb.cy;
      _poolRx = pb.rx;
      _poolRy = pb.ry;
    } else {
      _poolCx = DEFAULT_POOL_CX;
      _poolCy = DEFAULT_POOL_CY;
      _poolRx = DEFAULT_POOL_RX;
      _poolRy = DEFAULT_POOL_RY;
    }
    _poolMinX = round(_poolCx - _poolRx);
    _poolMaxX = round(_poolCx + _poolRx);
    _poolMinY = round(_poolCy - _poolRy);
    _poolMaxY = round(_poolCy + _poolRy);
    const srx = _poolRx > 8 ? _poolRx - 4 : _poolRx;
    const sry = _poolRy > 6 ? _poolRy - 3 : _poolRy;
    _poolInvRx2 = 1 / (srx * srx);
    _poolInvRy2 = 1 / (sry * sry);
  }

  function isPoolPixelSafe(x, y) {
    if (x < _poolMinX || x > _poolMaxX || y < _poolMinY || y > _poolMaxY) return false;
    const kp = PC.KilimanjaroPasses;
    if (kp && typeof kp.isInWateringHole === 'function') {
      return kp.isInWateringHole(x, y) &&
        kp.isInWateringHole(x - 2, y) &&
        kp.isInWateringHole(x + 2, y) &&
        kp.isInWateringHole(x, y - 1) &&
        kp.isInWateringHole(x, y + 1);
    }
    const ks = PC.KilimanjaroState;
    if (ks && typeof ks.isInWateringHole === 'function') {
      return ks.isInWateringHole(x, y) &&
        ks.isInWateringHole(x - 2, y) &&
        ks.isInWateringHole(x + 2, y);
    }
    const dx = x - _poolCx;
    const dy = y - _poolCy;
    return (dx * dx * _poolInvRx2 + dy * dy * _poolInvRy2) <= 1.0;
  }

  function readElephantState() {
    const st = PC.KilimanjaroState;
    let ex = DEFAULT_ELEPHANT_X;
    let ey = DEFAULT_ELEPHANT_Y;
    let dir = 1;
    let hasTip = false;
    let tx = 0;
    let ty = 0;
    let extSpray = false;

    if (st) {
      if (isFiniteNum(st.elephantX) && isFiniteNum(st.elephantY)) {
        ex = st.elephantX;
        ey = st.elephantY;
      }
      if (isFiniteNum(st.trunkTipX) && isFiniteNum(st.trunkTipY)) {
        tx = st.trunkTipX;
        ty = st.trunkTipY;
        hasTip = true;
      }
      if (isFiniteNum(st.elephantDir) && st.elephantDir !== 0) {
        dir = st.elephantDir > 0 ? 1 : -1;
      } else if (isFiniteNum(st.facing) && st.facing !== 0) {
        dir = st.facing > 0 ? 1 : -1;
      } else if (hasTip && abs(tx - ex) > 2) {
        dir = tx >= ex ? 1 : -1;
      } else {
        dir = ex <= _poolCx + 40 ? 1 : -1;
      }
      if (st.sprayActive) {
        extSpray = true;
      }
    }

    _elephantX = ex;
    _elephantY = ey;
    _elephantDir = dir;

    if (hasTip) {
      _trunkTipX = tx;
      _trunkTipY = ty;
    } else {
      const lift = state.sprayCue;
      _trunkTipX = ex + dir * (30 + 1 * lift);
      _trunkTipY = ey - (3 + 50 * lift);
    }

    _sprayActive = extSpray || state.sprayCue > 0.25;
    state.sprayActive = _sprayActive;

    // Estimated landing spot on watering-hole surface ahead of raised trunk
    const landMinX = _poolMinX + 24;
    const landMaxX = _poolMaxX - 24;
    const projDx = _trunkTipY <= 524 ? 47 : (_trunkTipY <= 540 ? 42 : 34);
    _splashLandX = clamp(_trunkTipX + dir * projDx, landMinX, landMaxX);
    _splashLandY = clamp(ey + 1, 554, 582);
  }

  // --------------------------------------------------------------------------
  // 3 Zero-GC ParticleKit Pools (Allocated ONCE at module scope)
  // --------------------------------------------------------------------------
  const sprayPool = PK ? PK.createPool(180) : null;
  const splashPool = PK ? PK.createPool(68) : null;
  const dustPool = PK ? PK.createPool(52) : null;

  let sprayAccum = 0;
  let splashAccum = 0;
  let dustAccum = 0;
  let preSeeded = false;

  // Hoisted reusable burst option records (Strict Zero-GC)
  const _sprayOpt = {
    count: 1, x: DEFAULT_ELEPHANT_X + 31, y: DEFAULT_ELEPHANT_Y - 53,
    spreadX: 3, spreadY: 3,
    speedMin: 56, speedMax: 90, angleMin: -0.78, angleMax: -0.34,
    vxBias: 0, vyBias: 0, gravity: 225, drag: 0.24,
    lifeMin: 0.74, lifeMax: 0.90, sizeMin: 1, sizeMax: 2,
    colors: SPRAY_COLS, rng: rng
  };

  const _splashOpt = {
    count: 1, x: DEFAULT_ELEPHANT_X + 78, y: DEFAULT_ELEPHANT_Y + 1,
    spreadX: 18, spreadY: 3,
    speedMin: 12, speedMax: 26, angleMin: -2.35, angleMax: -0.78,
    vxBias: 0, vyBias: -4, gravity: 130, drag: 0.35,
    lifeMin: 0.24, lifeMax: 0.44, sizeMin: 1, sizeMax: 1,
    colors: SPLASH_COLS, rng: rng
  };

  const _dustOpt = {
    count: 1, x: 640, y: 540,
    spreadX: 24, spreadY: 16,
    speedMin: 2, speedMax: 6, angleMin: -0.55, angleMax: 0.55,
    vxBias: 5.2, vyBias: -0.6, gravity: -0.15, drag: 0.20,
    lifeMin: 2.6, lifeMax: 4.8, sizeMin: 1, sizeMax: 2,
    colors: DUST_COLS, rng: rng
  };

  function emitSprayDroplets(count) {
    if (!sprayPool) return;
    // Match launch parabola to sprites.js trunk tip altitude (515 peak .. 548 lift)
    let aLo = -1.04;
    let aHi = -0.60;
    let lLo = 0.62;
    let lHi = 0.74;
    if (_trunkTipY <= 524) {
      aLo = -0.78;
      aHi = -0.34;
      lLo = 0.76;
      lHi = 0.90;
    } else if (_trunkTipY <= 540) {
      aLo = -0.88;
      aHi = -0.44;
      lLo = 0.72;
      lHi = 0.86;
    }
    _sprayOpt.count = count;
    _sprayOpt.x = _trunkTipX;
    _sprayOpt.y = _trunkTipY;
    if (_elephantDir >= 0) {
      _sprayOpt.angleMin = aLo;
      _sprayOpt.angleMax = aHi;
    } else {
      _sprayOpt.angleMin = -(Math.PI + aHi);
      _sprayOpt.angleMax = -(Math.PI + aLo);
    }
    _sprayOpt.speedMin = 56;
    _sprayOpt.speedMax = 90;
    _sprayOpt.lifeMin = lLo;
    _sprayOpt.lifeMax = lHi;
    sprayPool.spawnBurst(_sprayOpt);
  }

  function emitSplashBounce(count) {
    if (!splashPool) return;
    _splashOpt.count = count;
    _splashOpt.x = _splashLandX;
    _splashOpt.y = _splashLandY;
    splashPool.spawnBurst(_splashOpt);
  }

  function emitSavannaDust(count) {
    if (!dustPool) return;
    _dustOpt.count = 1;
    _dustOpt.vxBias = 5.0 + state.breezeSway * 2.0;
    for (let i = 0; i < count; i++) {
      _dustOpt.x = 28 + rng() * 1190;
      _dustOpt.y = 396 + rng() * 284;
      dustPool.spawnBurst(_dustOpt);
    }
  }

  // Timeline cue callbacks (Zero-GC hoisted functions)
  function cueElephantSpray() {
    readWateringHoleBounds();
    readElephantState();
    emitSprayDroplets(18);
    emitSplashBounce(7);
  }

  function cueSavannaBreeze() {
    emitSavannaDust(4);
  }

  // --------------------------------------------------------------------------
  // 20.0s Seamless DirectorKit Timeline & Locked 1280x720 Camera Track
  // --------------------------------------------------------------------------
  const timeline = DK ? DK.createTimeline(LOOP_DURATION, [
    {
      id: 'rose_alpenglow',
      start: 0.0,
      end: 5.0,
      cues: [
        { at: 2.2, id: 'dust_dawn', fn: cueSavannaBreeze }
      ]
    },
    {
      id: 'morning_spray',
      start: 5.0,
      end: 10.0,
      cues: [
        { at: 5.0, id: 'elephant_spray', fn: cueElephantSpray },
        { at: 8.0, id: 'dust_rise', fn: cueSavannaBreeze }
      ]
    },
    {
      id: 'amboseli_gold',
      start: 10.0,
      end: 15.0,
      cues: [
        { at: 12.2, id: 'dust_gold', fn: cueSavannaBreeze }
      ]
    },
    {
      id: 'golden_return',
      start: 15.0,
      end: 20.0,
      cues: [
        { at: 15.0, id: 'elephant_spray', fn: cueElephantSpray },
        { at: 17.8, id: 'dust_return', fn: cueSavannaBreeze }
      ]
    }
  ], { loop: true }) : null;

  const cameraTrack = DK ? DK.createCameraTrack([
    { t: 0.0, x: 0, y: 0, viewW: 1280, viewH: 720, ease: 'smoothstep' },
    { t: LOOP_DURATION, x: 0, y: 0, viewW: 1280, viewH: 720, ease: 'smoothstep' }
  ]) : null;

  function evalSprayBell(t) {
    if (t >= 4.3 && t <= 6.3) {
      return 0.5 - 0.5 * cos((t - 4.3) * 0.5 * TWO_PI);
    }
    if (t >= 14.3 && t <= 16.3) {
      return 0.5 - 0.5 * cos((t - 14.3) * 0.5 * TWO_PI);
    }
    return 0;
  }

  function updateDirectorState(t) {
    const wrapped = ((t % LOOP_DURATION) + LOOP_DURATION) % LOOP_DURATION;
    const u = wrapped / LOOP_DURATION;
    const theta = u * TWO_PI;

    state.time = wrapped;

    const phaseIdx = Math.min(3, floor(u * 4));
    _phaseIdx = phaseIdx;
    state.phase = PHASE_NAMES[phaseIdx];

    // Integer-harmonic curves: t=0s rose-gold alpenglow -> t=10s Amboseli gold -> t=20s exact wrap
    const morning = 0.5 - 0.5 * cos(theta);
    state.morning = morning;
    state.alpenglow = 1.0 - morning;
    state.sunWarmth = 0.5 - 0.5 * cos(theta * 2.0);
    state.sprayCue = evalSprayBell(wrapped);
    state.shimmerAlpha = 0.72 + 0.28 * morning;
    state.breezeSway = sin(theta * 2.0 + 0.4);
    state.cloudDrift = u;

    readWateringHoleBounds();
    readElephantState();
  }

  function resetDirectorState() {
    _phaseIdx = 0;
    _elephantX = DEFAULT_ELEPHANT_X;
    _elephantY = DEFAULT_ELEPHANT_Y;
    _elephantDir = 1;
    _sprayActive = false;
    updateDirectorState(0);
  }

  function preSeedPools() {
    if (preSeeded) return;
    preSeeded = true;

    if (dustPool) {
      _dustOpt.count = 1;
      for (let i = 0; i < 28; i++) {
        _dustOpt.x = 28 + rng() * 1190;
        _dustOpt.y = 396 + rng() * 284;
        dustPool.spawnBurst(_dustOpt);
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

    // 1. Parabolic elephant trunk water spray & surface bounce droplets
    if (_sprayActive) {
      const cueBoost = state.sprayCue > 0.25 ? state.sprayCue : 0.75;
      const rate = 42 + 64 * cueBoost;
      sprayAccum += safeDt * rate;
      while (sprayAccum >= 1) {
        sprayAccum -= 1;
        emitSprayDroplets(1);
      }
      splashAccum += safeDt * (16 + 26 * cueBoost);
      while (splashAccum >= 1) {
        splashAccum -= 1;
        emitSplashBounce(1);
      }
    } else {
      sprayAccum = 0;
      splashAccum = 0;
    }
    if (sprayPool) sprayPool.step(safeDt);
    if (splashPool) splashPool.step(safeDt);

    // 2. Sparse glowing golden savanna dust motes on morning breeze
    if (dustPool) {
      dustAccum += safeDt * (4.2 + state.morning * 2.2);
      while (dustAccum >= 1) {
        dustAccum -= 1;
        emitSavannaDust(1);
      }
      dustPool.step(safeDt);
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
    if (sprayPool) sprayPool.clear();
    if (splashPool) splashPool.clear();
    if (dustPool) dustPool.clear();
    if (PK && typeof PK.clearAll === 'function') PK.clearAll();

    if (sprayCtx && sprayCanvas) sprayCtx.clearRect(0, 0, sprayCanvas.width, sprayCanvas.height);
    if (dustCtx && dustCanvas) dustCtx.clearRect(0, 0, dustCanvas.width, dustCanvas.height);
    for (let i = 0; i < CLOUD_STAMP_COUNT; i++) {
      const rc = cloudRoseCtxs[i];
      const rcv = cloudRoseCanvases[i];
      if (rc && rcv) rc.clearRect(0, 0, rcv.width, rcv.height);
      const gc = cloudGoldCtxs[i];
      const gcv = cloudGoldCanvases[i];
      if (gc && gcv) gc.clearRect(0, 0, gcv.width, gcv.height);
    }

    if (veilRoseCtx && veilRoseCanvas) veilRoseCtx.clearRect(0, 0, veilRoseCanvas.width, veilRoseCanvas.height);
    if (veilPeachCtx && veilPeachCanvas) veilPeachCtx.clearRect(0, 0, veilPeachCanvas.width, veilPeachCanvas.height);
    if (veilGoldCtx && veilGoldCanvas) veilGoldCtx.clearRect(0, 0, veilGoldCanvas.width, veilGoldCanvas.height);

    _cloudsBaked = false;
    _veilsBaked = false;
    sprayAccum = 0;
    splashAccum = 0;
    dustAccum = 0;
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

  // Cloud heightfield evaluation reused cleanly across baking & fallback paths
  let _hcBaseY = 0;
  let _hcHeight = 0;

  function evalCloudColumn(x, w, h, idx) {
    const count = PUFF_COUNTS[idx] - 1;
    const px = PUFF_X[idx];
    const py = PUFF_Y[idx];
    const prx = PUFF_RX[idx];
    const pry = PUFF_RY[idx];

    // Gently flat equatorial cumulus belly matching distant Amboseli horizon
    const baseY = h - 6.0 + sin(x * 0.055 + idx * 1.3) * 0.8 + cos(x * 0.13 + idx * 0.7) * 0.4;
    let bestH = 0;

    for (let i = 0; i < count; i++) {
      const dx = (x - px[i]) / (prx[i] * 1.12);
      const d2 = dx * dx;
      if (d2 >= 1.0) continue;
      const omt = 1.0 - d2;
      const shape = omt * 0.38 + sqrt(omt) * 0.62;
      const lobePeak = (baseY - py[i]) + pry[i] * 0.68;
      const candH = lobePeak * shape;
      if (candH > bestH) bestH = candH;
    }

    const tipFade = smooth01(bestH / 5.5);
    const warp = (sin(x * 0.17 + idx * 2.1) * 1.35 + cos(x * 0.33 - idx * 1.3) * 0.65) * tipFade;
    const edgeFade = smooth01(x / 10.0) * smooth01((w - 1 - x) / 10.0);
    let colH = (bestH + warp) * edgeFade;
    const maxH = baseY - 2.0;
    if (colH < 0) colH = 0;
    else if (colH > maxH) colH = maxH;

    _hcBaseY = baseY;
    _hcHeight = colH;
  }

  function drawPoolClippedSpan(ctx, x, y, w, h) {
    if (w <= 0 || h <= 0) return;
    const iy = round(y);
    if (iy < _poolMinY || iy > _poolMaxY) return;
    const x0 = Math.max(_poolMinX, round(x));
    const x1 = Math.min(_poolMaxX, round(x + w));
    if (x1 <= x0) return;
    const ih = (h > 1 && iy + h - 1 <= _poolMaxY) ? h : 1;
    let runStart = -1;

    for (let px = x0; px < x1; px++) {
      const ok = isPoolPixelSafe(px, iy) && (ih === 1 || isPoolPixelSafe(px, iy + ih - 1));
      if (ok) {
        if (runStart < 0) runStart = px;
      } else if (runStart >= 0) {
        ctx.fillRect(runStart, iy, px - runStart, ih);
        runStart = -1;
      }
    }
    if (runStart >= 0) {
      ctx.fillRect(runStart, iy, x1 - runStart, ih);
    }
  }

  function drawPoolClippedOvalRing(ctx, cx, cy, rx, ry, colCrest, colTrough, alphaCrest, alphaTrough, dashPhase) {
    if (rx < 3 || ry < 1.5) return;
    const steps = Math.min(72, Math.max(24, round(rx * 1.45)));
    const dAng = TWO_PI / steps;

    // Subtle dark trough shifted 1px lower for crisp 16-bit ripple relief
    ctx.fillStyle = colTrough;
    ctx.globalAlpha = alphaTrough;
    for (let i = 0; i < steps; i++) {
      if (((i + dashPhase) & 7) === 0) continue;
      const a = i * dAng;
      const px = round(cx + cos(a) * rx);
      const py = round(cy + sin(a) * ry) + 1;
      if (isPoolPixelSafe(px, py)) {
        ctx.fillRect(px, py, 1, 1);
      }
    }

    // Crisp sunlit crest rim
    ctx.fillStyle = colCrest;
    ctx.globalAlpha = alphaCrest;
    for (let i = 0; i < steps; i++) {
      if (((i + dashPhase) & 7) === 0) continue;
      const a = i * dAng;
      const px = round(cx + cos(a) * rx);
      const py = round(cy + sin(a) * ry);
      if (isPoolPixelSafe(px, py)) {
        ctx.fillRect(px, py, 1, 1);
      }
    }
  }

  // --------------------------------------------------------------------------
  // 1. Pre-Baked Equatorial Cumulus Cloud Belt (y=245..295, Flanking Massif)
  // --------------------------------------------------------------------------
  function bakeCloudVariant(cctx, w, h, idx, c0Arr, c1Arr, c2Arr, hexPal) {
    if (!cctx || w <= 0 || h <= 0) return;
    cctx.clearRect(0, 0, w, h);

    if (typeof cctx.createImageData === 'function' && typeof cctx.putImageData === 'function') {
      const img = cctx.createImageData(w, h);
      const data = img.data;

      // Single pass per column over unified silhouette heightfield (zero disc rings)
      for (let x = 0; x < w; x++) {
        evalCloudColumn(x > 0 ? x - 1 : 0, w, h, idx);
        const hLeft = _hcHeight;
        evalCloudColumn(x < w - 1 ? x + 1 : w - 1, w, h, idx);
        const hRight = _hcHeight;
        evalCloudColumn(x, w, h, idx);
        const baseY = _hcBaseY;
        const colH = _hcHeight;
        if (colH < 1.1) continue;

        const topY = baseY - colH;
        const y0 = Math.max(0, floor(topY));
        const y1 = Math.min(h - 1, floor(baseY + 1.0));
        // Sunlit left-facing puff shoulders matching Kibo's sunrise rim light
        const slopeLight = clamp((hRight - hLeft) * 0.08, -0.18, 0.20);
        const tipAlpha = smooth01((colH - 0.9) / 5.4);

        for (let y = y0; y <= y1; y++) {
          const distTop = y - topY;
          const distBot = baseY - y;
          if (distTop < -0.5 || distBot < -0.7) continue;

          const hFrac = clamp(distBot / colH, 0, 1);
          const billow =
            sin(x * 0.085 + y * 0.145 + idx * 1.7) * 0.06 +
            cos(x * 0.21 - y * 0.12 + idx * 0.8) * 0.03;
          let shade = hFrac * 0.92 + slopeLight + billow - 0.05;
          // Crisp sunlit ivory crest along upper billow edge
          if (distTop <= 1.7 && colH >= 6.0) {
            shade = Math.max(shade, 0.93);
          }
          // Soft hazy slate flattening along lower underside
          if (distBot < 2.2) {
            shade *= smooth01(distBot / 2.2) * 0.65;
          }
          shade = clamp(shade, 0, 1);

          // 4-stop discrete tone selection with delicate 4x4 Bayer dither seam
          const scaled = shade * 3.0;
          const lvl = floor(scaled);
          const frac = scaled - lvl;
          let tone = frac > BAYER16[((y & 3) << 2) | (x & 3)] ? lvl + 1 : lvl;
          if (tone > 3) tone = 3;
          else if (tone < 0) tone = 0;

          const topAlpha = smooth01((distTop + 0.6) / 1.4);
          const botAlpha = smooth01((distBot + 0.8) / 3.4);
          const alpha = round(tipAlpha * topAlpha * botAlpha * 255);
          if (alpha <= 0) continue;

          const off = (y * w + x) * 4;
          data[off] = c0Arr[tone];
          data[off + 1] = c1Arr[tone];
          data[off + 2] = c2Arr[tone];
          data[off + 3] = alpha;
        }
      }

      cctx.putImageData(img, 0, 0);
      return;
    }

    // Minimal canvas fallback: non-overlapping vertical tone segments per column
    for (let x = 0; x < w; x++) {
      evalCloudColumn(x, w, h, idx);
      const colH = _hcHeight;
      if (colH < 1.5) continue;
      const baseY = round(_hcBaseY);
      const topY = round(_hcBaseY - colH);
      const span = Math.max(1, baseY - topY);
      cctx.globalAlpha = smooth01((colH - 1.0) / 5.5);
      const b1 = topY + round(span * 0.22);
      const b2 = topY + round(span * 0.52);
      const b3 = topY + round(span * 0.78);
      if (b1 > topY) { cctx.fillStyle = hexPal[3]; cctx.fillRect(x, topY, 1, b1 - topY); }
      if (b2 > b1) { cctx.fillStyle = hexPal[2]; cctx.fillRect(x, b1, 1, b2 - b1); }
      if (b3 > b2) { cctx.fillStyle = hexPal[1]; cctx.fillRect(x, b2, 1, b3 - b2); }
      if (baseY > b3) { cctx.fillStyle = hexPal[0]; cctx.fillRect(x, b3, 1, baseY - b3); }
    }
    cctx.globalAlpha = 1;
  }

  function ensureCloudsBaked() {
    if (_cloudsBaked) return;
    _cloudsBaked = true;

    for (let i = 0; i < CLOUD_STAMP_COUNT; i++) {
      const w = cloudStampW[i];
      const h = cloudStampH[i];
      bakeCloudVariant(cloudRoseCtxs[i], w, h, i, CLOUD_ROSE_C0, CLOUD_ROSE_C1, CLOUD_ROSE_C2, CLOUD_ROSE_HEX);
      bakeCloudVariant(cloudGoldCtxs[i], w, h, i, CLOUD_GOLD_C0, CLOUD_GOLD_C1, CLOUD_GOLD_C2, CLOUD_GOLD_HEX);
    }
  }

  function renderEquatorialClouds(ctx, theta) {
    ensureCloudsBaked();
    const m = state.morning;
    const r = 1.0 - m;
    const driftU = state.cloudDrift;

    for (let i = 0; i < CLOUD_INST_COUNT; i++) {
      const si = cloudStampIdx[i];
      const rcv = cloudRoseCanvases[si];
      const gcv = cloudGoldCanvases[si];
      if (!rcv || !gcv || rcv.width === 0) continue;

      const u = (driftU + cloudPhaseU[i]) % 1.0;
      const fadeIn = smooth01(u / 0.20);
      const fadeOut = smooth01((1.0 - u) / 0.20);
      const env = fadeIn * fadeOut;
      if (env < 0.03) continue;

      const cx = round(cloudLaneMin[i] + u * cloudLaneSpan[i]);
      const cy = round(cloudBaseY[i] + sin(theta + i * 1.3) * 1.5);
      const baseA = cloudAlphaBase[i] * env;

      if (r > 0.02) {
        ctx.globalAlpha = baseA * r;
        ctx.drawImage(rcv, cx, cy);
      }
      if (m > 0.02) {
        ctx.globalAlpha = baseA * m;
        ctx.drawImage(gcv, cx, cy);
      }
    }
    ctx.globalAlpha = 1;
  }

  // --------------------------------------------------------------------------
  // 2. Watering Hole Morning Shimmer & Concentric Elephant Foot Ripples
  // --------------------------------------------------------------------------
  function renderWateringHoleShimmer(ctx, theta) {
    const m = state.morning;
    const cols = m < 0.34 ? SHIMMER_COLS_ROSE : (m < 0.68 ? SHIMMER_COLS_WARM : SHIMMER_COLS_GOLD);
    const baseAlpha = 0.26 * state.shimmerAlpha;

    // Fine shimmering morning flecks strictly inside POOL_BOUNDS ellipse
    for (let i = 0; i < SHIMMER_COUNT; i++) {
      const wave = sin(theta * shimFreq[i] + shimPhase[i]);
      if (wave < -0.18) continue;

      const sway = sin(theta * 2.0 + shimNy[i] * 3.8) * 3.0;
      const px = round(_poolCx + shimNx[i] * (_poolRx - 16) + sway);
      const py = round(_poolCy + shimNy[i] * (_poolRy - 8));
      const pw = round(shimW[i] + wave * 2.0);
      if (pw < 2) continue;

      ctx.globalAlpha = baseAlpha * (0.34 + (wave + 0.18) * 0.56);
      ctx.fillStyle = cols[shimColor[i]];
      drawPoolClippedSpan(ctx, px - (pw >> 1), py, pw, 1);
    }

    // Gentle interior shoreline lapping ripples breathing along the muddy banks
    const lapRx = _poolRx - 10;
    const lapRy = _poolRy - 5;
    ctx.fillStyle = SHORE_LAP_CREST;
    for (let i = 0; i < SHORE_COUNT; i++) {
      const pulse = 0.5 + 0.5 * sin(theta * 3.0 + shorePhase[i]);
      if (pulse < 0.25) continue;
      const ang = shoreAngle[i] + sin(theta * 2.0 + i) * 0.04;
      const lx = round(_poolCx + cos(ang) * lapRx);
      const ly = round(_poolCy + sin(ang) * lapRy);
      const lw = round(shoreArcW[i] * (0.65 + 0.35 * pulse));
      ctx.globalAlpha = 0.22 * pulse * state.shimmerAlpha;
      drawPoolClippedSpan(ctx, lx - (lw >> 1), ly, lw, 1);
    }

    ctx.globalAlpha = 1;
  }

  function renderElephantRipples(ctx, theta) {
    const u = theta / TWO_PI;
    const ex = _elephantX;
    const ey = _elephantY + 2;
    const crestCol = state.morning > 0.5 ? RIPPLE_CREST_GOLD : RIPPLE_CREST_AQUA;

    // 4 staggered concentric oval ripples radiating from ankle-deep elephant legs
    for (let i = 0; i < 4; i++) {
      const p = (u * 4.0 + i * 0.25) % 1.0;
      const rx = 14 + p * 54;
      const ry = 3.5 + p * 12.0;
      const fade = (1.0 - p) * (0.35 + 0.65 * smooth01(p / 0.14));
      if (fade < 0.04) continue;
      drawPoolClippedOvalRing(
        ctx,
        ex,
        ey,
        rx,
        ry,
        crestCol,
        RIPPLE_TROUGH,
        0.54 * fade,
        0.30 * fade,
        i * 2
      );
    }

    // Extra lively splash-impact concentric rings where water spray hits the pool
    if (_sprayActive || state.sprayCue > 0.08) {
      const strength = _sprayActive ? Math.max(0.55, state.sprayCue) : state.sprayCue;
      for (let j = 0; j < 2; j++) {
        const sp = (u * 10.0 + j * 0.5) % 1.0;
        const srx = 8 + sp * 34;
        const sry = 2.2 + sp * 7.8;
        const sfade = (1.0 - sp) * strength;
        if (sfade < 0.05) continue;
        drawPoolClippedOvalRing(
          ctx,
          _splashLandX,
          _splashLandY,
          srx,
          sry,
          '#ffffff',
          RIPPLE_TROUGH,
          0.68 * sfade,
          0.34 * sfade,
          j * 3
        );
      }
    }

    ctx.globalAlpha = 1;
  }

  // --------------------------------------------------------------------------
  // 3. ParticleKit Elephant Water Spray Arc & Surface Splash Bounce
  // --------------------------------------------------------------------------
  function renderElephantSpray(ctx, theta) {
    const hasSpray = sprayPool && sprayPool.getActiveCount() > 0;
    const hasSplash = splashPool && splashPool.getActiveCount() > 0;
    if (!hasSpray && !hasSplash && !_sprayActive) return;

    // Sparkling parabolic mist-core arc for unmistakable 1x-zoom readability
    if (_sprayActive) {
      const strength = state.sprayCue > 0.25 ? state.sprayCue : 0.75;
      const sx = _trunkTipX;
      const sy = _trunkTipY;
      const ex = _splashLandX;
      const ey = _splashLandY;
      const spanX = ex - sx;
      const apexY = Math.min(sy, ey) - (sy <= 528 ? 7 : 11);
      const steps = 16;

      const streamPhase = ((theta / TWO_PI) * 14.0) % 1.0;

      for (let i = 0; i < steps; i++) {
        const p = (i + streamPhase) / steps;
        if (p < 0 || p > 1) continue;
        const omt = 1 - p;
        const bx = round(sx + spanX * p);
        const by = round(omt * omt * sy + 2 * omt * p * apexY + p * p * ey);
        const clampedY = by > 584 ? 584 : by;
        const twinkle = 0.60 + 0.40 * sin(theta * 18.0 + i * 1.15);

        ctx.fillStyle = '#c8f2fc';
        ctx.globalAlpha = 0.34 * strength * twinkle;
        ctx.fillRect(bx - 1, clampedY, 3, 2);

        ctx.fillStyle = '#ffffff';
        ctx.globalAlpha = (p < 0.72 ? 0.78 : 0.56) * strength * twinkle;
        ctx.fillRect(bx, clampedY, p < 0.55 ? 2 : 1, 1);
      }
    }

    if (sprayCtx && sprayCanvas && sprayCanvas.width > 0) {
      sprayCtx.clearRect(0, 0, SPRAY_W, SPRAY_H);
      if (hasSplash) splashPool.render(sprayCtx, SPRAY_OX, SPRAY_OY);
      if (hasSpray) sprayPool.render(sprayCtx, SPRAY_OX, SPRAY_OY);
      ctx.globalAlpha = 0.98;
      ctx.drawImage(sprayCanvas, SPRAY_OX, SPRAY_OY);
    } else {
      ctx.globalAlpha = 0.98;
      if (hasSplash) splashPool.render(ctx, 0, 0);
      if (hasSpray) sprayPool.render(ctx, 0, 0);
    }

    // Crisp sun-caught nozzle glint & bright jet flare at trunk tip while spraying
    if (_sprayActive) {
      const tx = round(_trunkTipX);
      const ty = round(_trunkTipY);
      const glint = 0.76 + 0.24 * sin(theta * 16.0);
      ctx.fillStyle = '#daf7ff';
      ctx.globalAlpha = 0.68 * glint;
      ctx.fillRect(tx - 1, ty - 2, 4, 4);
      ctx.fillStyle = '#ffffff';
      ctx.globalAlpha = 0.96 * glint;
      ctx.fillRect(tx, ty - 1, 2, 2);
      ctx.fillRect(tx + _elephantDir * 2, ty - 1, 2, 1);
      ctx.fillRect(tx + _elephantDir * 4, ty - 2, 1, 1);
    }

    ctx.globalAlpha = 1;
  }

  // --------------------------------------------------------------------------
  // 4. Direct-Draw Soaring Savanna Eagles & Grey Crowned Cranes (y=90..155)
  // --------------------------------------------------------------------------
  function renderSoaringBirds(ctx, theta) {
    const eagleRim = state.morning > 0.5 ? EAGLE_RIM_GOLD : EAGLE_RIM_ROSE;
    const craneBelly = state.morning > 0.5 ? CRANE_BELLY_GOLD : CRANE_BELLY_ROSE;

    for (let i = 0; i < BIRD_COUNT; i++) {
      const phase = birdPhase[i];
      const fx = sin(theta * birdOrbitFreq[i] + phase);
      const vx = cos(theta * birdOrbitFreq[i] + phase);
      const dir = vx >= 0 ? 1 : -1;

      const bx = round(birdCx[i] + fx * birdRx[i]);
      const by = round(birdCy[i] + sin(theta * birdYFreq[i] + phase * 1.3) * birdRy[i]);

      const span = birdSpan[i];
      const elbowX = Math.max(2, floor(span * 0.48));
      const baseA = birdAlpha[i];

      if (birdType[i] === 0) {
        // Savanna Eagle: graceful thin M-soar silhouette with sunlit leading rim
        const soar = sin(theta * birdFlapFreq[i] + phase) * 0.45 + 0.14;
        const elbowY = round(-1.8 - soar * 1.1);
        const tipY = round(-soar * 3.0 + 0.4);

        // Subtle warm alpenglow / golden rim along upper wing arch
        ctx.globalAlpha = baseA * 0.62;
        ctx.fillStyle = eagleRim;
        plotLine1px(ctx, bx - 1, by - 1, bx - elbowX, by + elbowY - 1);
        plotLine1px(ctx, bx + 1, by - 1, bx + elbowX, by + elbowY - 1);

        // Dark crisp 1px eagle wings, compact body & short fanned tail
        ctx.globalAlpha = baseA;
        ctx.fillStyle = EAGLE_DARK;
        plotLine1px(ctx, bx - 1, by, bx - elbowX, by + elbowY);
        plotLine1px(ctx, bx - elbowX, by + elbowY, bx - span, by + tipY);
        plotLine1px(ctx, bx + 1, by, bx + elbowX, by + elbowY);
        plotLine1px(ctx, bx + elbowX, by + elbowY, bx + span, by + tipY);
        ctx.fillRect(bx - 1, by, 3, 1);
        ctx.fillRect(bx + dir * 2, by, 1, 1);

        ctx.fillStyle = EAGLE_TAIL;
        ctx.fillRect(bx - dir * 2, by + 1, 2, 1);
      } else {
        // Grey Crowned Crane: ivory wing coverts, dark tips, slender neck & gold crown
        const beat = sin(theta * birdFlapFreq[i] + phase) * 0.65 + 0.18;
        const elbowY = round(-1.9 - beat * 1.2);
        const tipY = round(-beat * 3.5);

        // Trailing delicate legs behind crane torso
        ctx.globalAlpha = baseA * 0.68;
        ctx.fillStyle = CRANE_LEG;
        ctx.fillRect(bx - dir * 3, by + 1, 2, 1);

        // Morning belly highlight under arched inner wings
        ctx.globalAlpha = baseA * 0.72;
        ctx.fillStyle = craneBelly;
        plotLine1px(ctx, bx - 1, by + 1, bx - elbowX, by + elbowY + 1);
        plotLine1px(ctx, bx + 1, by + 1, bx + elbowX, by + elbowY + 1);

        // Crisp ivory inner wings & extended neck
        ctx.globalAlpha = baseA;
        ctx.fillStyle = CRANE_WHITE;
        plotLine1px(ctx, bx - 1, by, bx - elbowX, by + elbowY);
        plotLine1px(ctx, bx - elbowX, by + elbowY, bx - span + 1, by + tipY);
        plotLine1px(ctx, bx + 1, by, bx + elbowX, by + elbowY);
        plotLine1px(ctx, bx + elbowX, by + elbowY, bx + span - 1, by + tipY);
        ctx.fillRect(bx - 1, by, 3, 1);
        ctx.fillRect(bx + dir * 2, by - 1, 2, 1);

        // Iconic golden crown pixel & slate-charcoal flight tips
        ctx.fillStyle = CRANE_CROWN;
        ctx.fillRect(bx + dir * 3, by - 2, 1, 1);

        ctx.fillStyle = CRANE_PRIMARY;
        ctx.fillRect(bx - span, by + tipY, 1, 1);
        ctx.fillRect(bx + span, by + tipY, 1, 1);
      }
    }
    ctx.globalAlpha = 1;
  }

  // --------------------------------------------------------------------------
  // 5. Sparse Warm Golden Savanna Dust Motes (y=390..690)
  // --------------------------------------------------------------------------
  function renderSavannaDust(ctx) {
    if (!dustPool || dustPool.getActiveCount() === 0) return;
    const alpha = 0.28 + 0.16 * state.morning;

    if (dustCtx && dustCanvas && dustCanvas.width > 0) {
      dustCtx.clearRect(0, 0, DUST_W, DUST_H);
      dustPool.render(dustCtx, DUST_OX, DUST_OY);
      ctx.globalAlpha = alpha;
      ctx.drawImage(dustCanvas, DUST_OX, DUST_OY);
    } else {
      ctx.globalAlpha = alpha;
      dustPool.render(ctx, 0, 0);
    }

    ctx.globalAlpha = 1;
  }

  // --------------------------------------------------------------------------
  // 6. Seamless 20s Rose-Gold Alpenglow -> Warm Amboseli Gold Veil
  // --------------------------------------------------------------------------
  function bakeVerticalBayerVeil(vctx, w, h, c0, c1, c2, hexCol) {
    if (!vctx || w <= 0 || h <= 0) return;
    vctx.clearRect(0, 0, w, h);

    if (typeof vctx.createImageData === 'function' && typeof vctx.putImageData === 'function') {
      const img = vctx.createImageData(w, h);
      const data = img.data;
      const denom = h > 1 ? h - 1 : 1;
      const levels = 24;
      for (let y = 0; y < h; y++) {
        const v = 1.0 - smooth01(y / denom);
        const scaled = v * levels;
        const lvl = floor(scaled);
        const frac = scaled - lvl;
        const rowOff = (y & 3) << 2;
        let idx = y * w * 4;
        for (let x = 0; x < w; x++) {
          const q = frac > BAYER16[rowOff | (x & 3)] ? lvl + 1 : lvl;
          const a = q >= levels ? 255 : (q <= 0 ? 0 : round((q / levels) * 255));
          data[idx] = c0;
          data[idx + 1] = c1;
          data[idx + 2] = c2;
          data[idx + 3] = a;
          idx += 4;
        }
      }
      vctx.putImageData(img, 0, 0);
      return;
    }

    // Minimal canvas fallback: smooth 1px vertical ramp without hard slabs
    const denom = h > 1 ? h - 1 : 1;
    vctx.fillStyle = hexCol;
    for (let y = 0; y < h; y++) {
      vctx.globalAlpha = 1.0 - smooth01(y / denom);
      vctx.fillRect(0, y, w, 1);
    }
    vctx.globalAlpha = 1;
  }

  function ensureVeilsBaked() {
    if (_veilsBaked) return;
    _veilsBaked = true;
    bakeVerticalBayerVeil(veilRoseCtx, VEIL_W, VEIL_ROSE_H, 0xe8, 0x96, 0x9e, '#e8969e');
    bakeVerticalBayerVeil(veilPeachCtx, VEIL_W, VEIL_PEACH_H, 0xf4, 0xb0, 0x7e, '#f4b07e');
    bakeVerticalBayerVeil(veilGoldCtx, VEIL_W, VEIL_GOLD_H, 0xff, 0xda, 0x7e, '#ffda7e');
  }

  function renderMorningLightVeil(ctx) {
    ensureVeilsBaked();
    const alpenglow = state.alpenglow;
    const morning = state.morning;
    const warmth = state.sunWarmth;

    // Seamless Bayer-dithered rose-gold alpenglow across sky & Kibo snowcap (t=0s / t=20s)
    const roseSkyA = 0.044 * alpenglow;
    if (roseSkyA > 0.002) {
      if (veilRoseCanvas && veilRoseCanvas.width > 0) {
        ctx.globalAlpha = roseSkyA;
        ctx.drawImage(veilRoseCanvas, 0, 0);
      }

      // Whisper-cool early shadow tint preserving foreground grass contrast
      ctx.fillStyle = '#5a5078';
      ctx.globalAlpha = 0.015 * alpenglow;
      ctx.fillRect(0, 0, 1280, 720);
    }

    // Seamless Bayer-dithered peach transitional glow peaking near t=5s and t=15s
    const peachA = 0.025 * warmth;
    if (peachA > 0.002 && veilPeachCanvas && veilPeachCanvas.width > 0) {
      ctx.globalAlpha = peachA;
      ctx.drawImage(veilPeachCanvas, 0, 0);
    }

    // Warm sunlit Amboseli gold morning peak at t=10s
    const goldA = 0.022 * morning;
    if (goldA > 0.002) {
      ctx.fillStyle = '#f8c460';
      ctx.globalAlpha = goldA;
      ctx.fillRect(0, 0, 1280, 720);

      const skyGoldA = 0.038 * morning;
      if (skyGoldA > 0.002 && veilGoldCanvas && veilGoldCanvas.width > 0) {
        ctx.globalAlpha = skyGoldA;
        ctx.drawImage(veilGoldCanvas, 0, 0);
      }
    }

    ctx.globalAlpha = 1;
  }

  // --------------------------------------------------------------------------
  // World Render Hooks
  // --------------------------------------------------------------------------
  world.renderBehindEntities = function (ctx) {
    if (!ctx) return;
    const t = state.time;
    const theta = (t / LOOP_DURATION) * TWO_PI;

    readWateringHoleBounds();
    readElephantState();

    renderEquatorialClouds(ctx, theta);
    renderWateringHoleShimmer(ctx, theta);
    renderElephantRipples(ctx, theta);
    ctx.globalAlpha = 1;
  };

  world.renderAboveEntities = function (ctx, _elapsed, _cfg, _MathUtils, isCustom) {
    if (!ctx || isCustom) return;
    const t = state.time;
    const theta = (t / LOOP_DURATION) * TWO_PI;

    readWateringHoleBounds();
    readElephantState();

    renderSoaringBirds(ctx, theta);
    renderElephantSpray(ctx, theta);
    renderSavannaDust(ctx);
    renderMorningLightVeil(ctx);
    ctx.globalAlpha = 1;
  };
})(window);

(function(PC){
  'use strict';
  const world=PC.Worlds['kilimanjaro'], cfg=world.config;
  const {path,route,rect:r,oval:o,line:l,shade,lamp,tree,awning,rng}=PC.Craft;
  const behind=world.renderBehindEntities;
  world.renderBehindEntities=function(c,t,config,math,atlas){
    if(behind)behind.call(world,c,t,config,math,atlas);
    const spot=PC.DialogueSystem.active?PC.DialogueSystem.landmark.id:'';

    const flock=spot==='field_hide'||spot==='savanna_bull_elephant';
    for(let i=0;i<10;i++){
      const x=558+i*12+Math.round(Math.cos(i*6)*24);
      const y=493+Math.round(7*Math.cos(i*3.1))-(flock?Math.round(84+45*Math.sin(i+t*.9)):0);
      const f=flock?Math.round(4*Math.cos(t*8+i)):-1;
      l(c,x-3,y+f,x,y,'#f7f4d3');l(c,x,y,x+4,y+f,'#fff4dd');
      if(!flock){r(c,x+2,y-4,2,5,'#fff6ce');r(c,x+4,y-4,2,1,'#de7b37');}
    }
  };
})(window.PixelCity);
