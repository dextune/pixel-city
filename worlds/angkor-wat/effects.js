/* ==========================================================================
   World Pack: Angkor Wat, Cambodia — effects.js
   Track B — Monumental Heritage Citadel (DirectorKit + ParticleKit)
   - 20.0s seamless DirectorKit dawn bloom loop:
     predawn_indigo -> saffron_rise -> golden_bloom -> rose_return
   - Pre-baked Bayer-dithered sunrise halo bloom & gopura arch glow
     anchored to PC.AngkorWatPasses.gopuraGlow (fallback 640, 318)
   - Lotus moat rose-saffron dawn shimmer (x=460..820, y=352..525) clipped
     against southBankY(x) and naga_causeway polygon so dry sandstone stays
     completely untouched, plus soft moat reflection bloom
   - Live Khmer skiff V-wake reading PC.AngkorWatState (skiffX/Y/Dir)
   - 2 graceful direct-draw soaring white egrets across sky flanks
     (y=265..320, clear of the central lotus spire peak)
   - 5 fluttering golden dawn butterflies across south bank & shrine
     (x=140..1060, y=580..675)
   - Zero-GC ParticleKit pools: curling sandalwood incense wisps rising
     from brass urns at PC.AngkorWatState.shrinePos (fallback 935, 598)
     + glowing golden water-lily motes drifting above moat & palms (y=370..640)
   Strict Zero-GC inside updateDirector / cue / render hooks.
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  if (!PC || !PC.Worlds) return;
  const world = PC.Worlds['angkor-wat'];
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
  const INITIAL_SEED = 1150;

  // Fallback anchors (aligned to Angkor Wat Round 2 layout)
  const DEFAULT_GOPURA_X = 640;
  const DEFAULT_GOPURA_Y = 318;
  const DEFAULT_SHRINE_X = 935;
  const DEFAULT_SHRINE_Y = 598;
  const DEFAULT_SKIFF_Y = 482;
  const DEFAULT_MOAT_TOP_Y = 346;

  // Fallback central-axis diagonal Naga causeway polygon (Round 2 layout)
  const FALLBACK_CAUSEWAY_POLY = [
    [608, 346],
    [672, 346],
    [518, 596],
    [358, 596]
  ];

  // Lotus moat reflection lane & water safety bounds (southBankY curves around ~565)
  const MOAT_LANE_MIN_X = 460;
  const MOAT_LANE_MAX_X = 820;
  const SHIMMER_Y_MIN = 352;
  const SHIMMER_Y_MAX = 525;
  const SHIMMER_Y_SPAN = SHIMMER_Y_MAX - SHIMMER_Y_MIN;
  const MOAT_Y_MAX = 578;
  const MOAT_CENTER_X = 640;
  const MOAT_REFLECT_Y = 398;

  // Butterfly flight bounds over lotus coves, far-west turf & bottom fern margins
  const BFLY_MIN_X = 68;
  const BFLY_MAX_X = 1140;
  const BFLY_MIN_Y = 536;
  const BFLY_MAX_Y = 708;

  // Deterministic Zero-GC LCG PRNG for reproducible captures & 20s loops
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

  // Hoisted phase names & pure-hex color palettes
  const PHASE_NAMES = [
    'predawn_indigo',
    'saffron_rise',
    'golden_bloom',
    'rose_return'
  ];

  // Lotus moat shimmer palettes across the 4 dawn phases
  const SHIMMER_COLS_PREDAWN = ['#f4b8c2', '#d49ab4', '#a892bd', '#f8cfa6'];
  const SHIMMER_COLS_RISE = ['#ffe0a4', '#f8b482', '#e88e96', '#ffd09c'];
  const SHIMMER_COLS_BLOOM = ['#fff0be', '#ffd27e', '#f4a86e', '#ffe4aa'];
  const SHIMMER_COLS_RETURN = ['#f8c6b2', '#e69ea4', '#c894b2', '#ffd8aa'];

  // Khmer lotus skiff wake pure-hex palette (crest + crisp dark water trough)
  const WAKE_COLS = ['#fff4dc', '#f7cfa8', '#d9a4a8'];
  const WAKE_TROUGH = '#1a2436';

  // Sandalwood incense ribbon & golden water-lily mote palettes
  const INCENSE_OUTER = '#ddd3ea';
  const INCENSE_INNER = '#f6effb';
  const INCENSE_COLS = ['#f2ebf6', '#dcd2e8', '#e8dff0', '#f6e8ec'];
  const MOTE_COLS = ['#fff4b8', '#ffdb78', '#f6c268', '#f8dfd0'];

  // White egret plumage tones (ivory top, warm dawn underside, slate tip/legs)
  const EGRET_WHITE = '#fffaf0';
  const EGRET_BELLY_ROSE = '#f5c4a8';
  const EGRET_BELLY_GOLD = '#ffe0a4';
  const EGRET_TIP = '#6c6e84';
  const EGRET_BEAK = '#e8a254';
  const EGRET_LEG = '#9a8b96';

  // Golden dawn butterfly wing palettes (with warm dark thorax for turf contrast)
  const BFLY_GOLD = '#ffe47c';
  const BFLY_AMBER = '#ffc24a';
  const BFLY_GLINT = '#fff5c0';
  const BFLY_EDGE = '#5c361a';

  // Shared mutable director state (exposes dawn for sprites.js skiff/egret rim light)
  const state = world._directorState || (world._directorState = {
    time: 0,
    phase: PHASE_NAMES[0],
    dawn: 0,
    dawnBloom: 0,
    roseBlush: 0,
    indigoVeil: 1,
    gopuraGlow: 0.52,
    shrineGlow: 0.68,
    shimmerAlpha: 0.84,
    breezeSway: 0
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

  // Grand sunrise halo behind central lotus prang & gateway arch
  const HALO_W = 264;
  const HALO_H = 192;
  const HALO_CX = 132;
  const HALO_CY = 114;
  const haloStamp = makeScratchCanvas(HALO_W, HALO_H);
  const haloStampCtx = haloStamp ? haloStamp.getContext('2d') : null;

  // Tight warm gopura arch lantern & dawn aperture glow
  const ARCH_W = 76;
  const ARCH_H = 64;
  const ARCH_CX = 38;
  const ARCH_CY = 32;
  const archStamp = makeScratchCanvas(ARCH_W, ARCH_H);
  const archStampCtx = archStamp ? archStamp.getContext('2d') : null;

  // Localized warm amber candlelight hugging the incense urns & stone plinth
  const SHRINE_GLOW_W = 60;
  const SHRINE_GLOW_H = 32;
  const SHRINE_GLOW_CX = 30;
  const SHRINE_GLOW_CY = 16;
  const shrineGlowStamp = makeScratchCanvas(SHRINE_GLOW_W, SHRINE_GLOW_H);
  const shrineGlowStampCtx = shrineGlowStamp ? shrineGlowStamp.getContext('2d') : null;

  // Soft translucent compositing buffer for curling sandalwood incense ribbons
  const INCENSE_HALF_W = 90;
  const INCENSE_RISE_H = 132;
  const INCENSE_W = 180;
  const INCENSE_H = 152;
  const incenseCanvas = makeScratchCanvas(INCENSE_W, INCENSE_H);
  const incenseCtx = incenseCanvas ? incenseCanvas.getContext('2d') : null;

  // Soft translucent compositing buffer for golden dawn pollen / lily motes
  const MOTE_OX = 0;
  const MOTE_OY = 340;
  const MOTE_W = 1280;
  const MOTE_H = 320;
  const moteCanvas = makeScratchCanvas(MOTE_W, MOTE_H);
  const moteCtx = moteCanvas ? moteCanvas.getContext('2d') : null;

  let _stampsBaked = false;

  // --------------------------------------------------------------------------
  // Pre-allocated TypedArray Geometry & Motion Tables
  // --------------------------------------------------------------------------
  const SHIMMER_COUNT = 68;
  const shimFy = new Float32Array(SHIMMER_COUNT);
  const shimU = new Float32Array(SHIMMER_COUNT);
  const shimW = new Uint8Array(SHIMMER_COUNT);
  const shimPhase = new Float32Array(SHIMMER_COUNT);
  const shimFreq = new Uint8Array(SHIMMER_COUNT);
  const shimColor = new Uint8Array(SHIMMER_COUNT);

  // 2 soaring white egrets gliding in open dawn sky (strictly clear of outer towers & palms)
  // West: x=[217..353], y=[141..163]; East center: x=[938..1050], wingtips=[929..1060], y=[147..169]
  const EGRET_COUNT = 2;
  const egretCx = new Float32Array([285, 994]);
  const egretCy = new Float32Array([152, 158]);
  const egretRx = new Float32Array([68, 56]);
  const egretRy = new Float32Array([11, 11]);
  const egretPhase = new Float32Array([0.0, 1.9]);
  const egretFlapFreq = new Uint8Array([8, 9]);
  const egretSpan = new Uint8Array([11, 9]);
  const egretAlpha = new Float32Array([0.98, 0.94]);

  // 5 graceful golden dawn butterflies over lotus coves, far-west turf & bottom margins
  // Strictly clear of grey stone walkway slabs, causeway & octagonal shrine apron
  const BFLY_COUNT = 5;
  const bflyCx = new Float32Array([235, 122, 360, 822, 955]);
  const bflyCy = new Float32Array([554, 636, 694, 554, 694]);
  const bflyRx = new Float32Array([38, 28, 46, 34, 48]);
  const bflyRy = new Float32Array([10, 22, 9, 9, 9]);
  const bflyFx = new Uint8Array([1, 2, 1, 2, 1]);
  const bflyFy = new Uint8Array([2, 3, 3, 2, 2]);
  const bflyBeatFreq = new Uint8Array([24, 28, 26, 30, 22]);
  const bflyPhase = new Float32Array([0.2, 1.7, 3.1, 4.4, 5.5]);
  const bflyTone = new Uint8Array([0, 1, 0, 1, 0]);

  // Twin brass urn ribbon mouths relative to shrinePos (935, 598)
  const URN_COUNT = 2;
  const urnDx = new Int8Array([-13, 13]);
  const urnDy = new Int8Array([-22, -22]);
  const urnPhase = new Float32Array([0.0, 2.3]);

  // Exact 6 slanted sandalwood incense stick ember tips on twin brass urns (sprites.js)
  // shrinePos = (sp[1], sp[2] - 20); sprite top-left = (shrineX - 28, shrineY - 32)
  const EMBER_COUNT = 6;
  const emberDx = new Int8Array([-16, -13, -10, 10, 13, 16]);
  const emberDy = new Int8Array([-21, -23, -20, -21, -23, -20]);
  const emberPhase = new Float32Array([0.4, 1.5, 2.7, 3.6, 4.7, 5.4]);
  const emberFreq = new Uint8Array([6, 8, 7, 5, 8, 6]);

  // Hoisted mutable scratch variables for live coordinate reads
  let _gopuraX = DEFAULT_GOPURA_X;
  let _gopuraY = DEFAULT_GOPURA_Y;
  let _shrineX = DEFAULT_SHRINE_X;
  let _shrineY = DEFAULT_SHRINE_Y;
  let _skiffX = 890;
  let _skiffY = DEFAULT_SKIFF_Y;
  let _skiffDir = 1;
  let _prevSkiffX = 890;
  let _hasPrevSkiff = false;
  let _phaseIdx = 0;

  function initGeometryTables() {
    let s = 3847;
    function tRng() {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      return s / 4294967296;
    }

    for (let i = 0; i < SHIMMER_COUNT; i++) {
      const fy = i / (SHIMMER_COUNT - 1);
      shimFy[i] = fy;
      shimU[i] = (tRng() - 0.5) * 2.0;
      shimW[i] = round(4 + tRng() * (10 + fy * 20));
      shimPhase[i] = tRng() * TWO_PI;
      shimFreq[i] = 2 + (i % 5);
      shimColor[i] = floor(tRng() * 4);
    }
  }
  initGeometryTables();

  // --------------------------------------------------------------------------
  // Zero-GC Live Coordinate Queries & Spatial Water Masking
  // --------------------------------------------------------------------------
  function readGopuraGlow() {
    const ap = PC.AngkorWatPasses;
    const g = ap && ap.gopuraGlow;
    if (g) {
      if (typeof g.x === 'number' && typeof g.y === 'number') {
        _gopuraX = round(g.x);
        _gopuraY = round(g.y);
        return;
      }
      if (typeof g[0] === 'number' && typeof g[1] === 'number') {
        _gopuraX = round(g[0]);
        _gopuraY = round(g[1]);
        return;
      }
    }
    _gopuraX = DEFAULT_GOPURA_X;
    _gopuraY = DEFAULT_GOPURA_Y;
  }

  function readShrinePos() {
    const st = PC.AngkorWatState;
    const sp = st && st.shrinePos;
    if (sp) {
      if (typeof sp.x === 'number' && typeof sp.y === 'number') {
        _shrineX = round(sp.x);
        _shrineY = round(sp.y);
        return;
      }
      if (typeof sp[0] === 'number' && typeof sp[1] === 'number') {
        _shrineX = round(sp[0]);
        _shrineY = round(sp[1]);
        return;
      }
    }
    _shrineX = DEFAULT_SHRINE_X;
    _shrineY = DEFAULT_SHRINE_Y;
  }

  function readSkiffState(theta) {
    const st = PC.AngkorWatState;
    let found = false;
    let sx = _skiffX;
    let sy = _skiffY;
    let dirHint = 0;

    if (st) {
      const skiff = st.skiff;
      if (typeof st.skiffX === 'number' && typeof st.skiffY === 'number') {
        sx = st.skiffX;
        sy = st.skiffY;
        found = true;
        if (typeof st.skiffDir === 'number' && st.skiffDir !== 0) dirHint = st.skiffDir > 0 ? 1 : -1;
        else if (typeof st.skiffVx === 'number' && abs(st.skiffVx) > 0.01) dirHint = st.skiffVx > 0 ? 1 : -1;
      } else if (skiff && typeof skiff.x === 'number' && typeof skiff.y === 'number') {
        sx = skiff.x;
        sy = skiff.y;
        found = true;
        if (typeof skiff.dir === 'number' && skiff.dir !== 0) dirHint = skiff.dir > 0 ? 1 : -1;
        else if (typeof skiff.vx === 'number' && abs(skiff.vx) > 0.01) dirHint = skiff.vx > 0 ? 1 : -1;
      }
    }

    if (!found) {
      // Smooth periodic fallback glide across lotus moat channel x=890..1050, y=482
      sx = 970 - 80 * cos(theta);
      sy = DEFAULT_SKIFF_Y + sin(theta * 4.0) * 1.2;
      dirHint = sin(theta) >= 0 ? 1 : -1;
    }

    if (dirHint !== 0) {
      _skiffDir = dirHint;
    } else if (_hasPrevSkiff) {
      const dx = sx - _prevSkiffX;
      if (dx > 0.02 && dx < 40) _skiffDir = 1;
      else if (dx < -0.02 && dx > -40) _skiffDir = -1;
    }

    _prevSkiffX = sx;
    _hasPrevSkiff = true;
    _skiffX = sx;
    _skiffY = sy;
  }

  function pointInPoly(x, y, poly) {
    const n = poly.length;
    if (n < 3) return false;
    let inside = false;
    for (let i = 0, j = n - 1; i < n; j = i++) {
      const pi = poly[i];
      const pj = poly[j];
      const xi = typeof pi[0] === 'number' ? pi[0] : pi.x;
      const yi = typeof pi[1] === 'number' ? pi[1] : pi.y;
      const xj = typeof pj[0] === 'number' ? pj[0] : pj.x;
      const yj = typeof pj[1] === 'number' ? pj[1] : pj.y;
      if (((yi > y) !== (yj > y)) && (x < ((xj - xi) * (y - yi)) / (yj - yi) + xi)) {
        inside = !inside;
      }
    }
    return inside;
  }

  function queryMoatTopY() {
    const ap = PC.AngkorWatPasses;
    if (ap && typeof ap.MOAT_TOP_Y === 'number') {
      return ap.MOAT_TOP_Y;
    }
    return DEFAULT_MOAT_TOP_Y;
  }

  function querySouthBankY(x) {
    const ap = PC.AngkorWatPasses;
    if (ap && typeof ap.southBankY === 'function') {
      const val = ap.southBankY(x);
      if (val >= DEFAULT_MOAT_TOP_Y && val <= 719) return val;
    }
    return 565;
  }

  function queryNorthBankY(x) {
    const ap = PC.AngkorWatPasses;
    if (ap && typeof ap.northBankY === 'function') {
      const val = ap.northBankY(x);
      if (val >= 0 && val <= MOAT_Y_MAX) return val;
    }
    return queryMoatTopY();
  }

  function isOnCausewayRaw(x, y) {
    const ap = PC.AngkorWatPasses;
    if (ap) {
      if (typeof ap.isOnCauseway === 'function') {
        if (ap.isOnCauseway(x, y)) return true;
      }
      if (typeof ap.causewayBounds === 'function') {
        const b = ap.causewayBounds(y);
        if (b) {
          const left = typeof b.left === 'number' ? b.left : b[0];
          const right = typeof b.right === 'number' ? b.right : b[1];
          if (typeof left === 'number' && typeof right === 'number' && x >= left && x <= right) {
            return true;
          }
        }
      }
      const poly = ap.CAUSEWAY_POLY || (ap.layout && ap.layout.causewayPoly) || ap.nagaCausewayPoly || ap.nagaCauseway || ap.causewayPoly;
      if (Array.isArray(poly) && poly.length >= 3 && pointInPoly(x, y, poly)) {
        return true;
      }
    }

    const mask = world._lastRegionMask;
    if (mask) {
      if (typeof mask.compiledIsBlocked === 'function') {
        if (mask.compiledIsBlocked(x, y, 'naga_causeway')) return true;
      } else if (typeof mask.hasTagAt === 'function') {
        if (mask.hasTagAt(x, y, 'naga_causeway')) return true;
      }
    }

    // Guaranteed fallback matching backdrop-pass1.js diagonal Naga causeway
    return pointInPoly(x, y, FALLBACK_CAUSEWAY_POLY);
  }

  function isWaterSafe(x, y) {
    // Keep water effects clear of east Ta Prohm foliage & ashlar starting at x=1096
    if (x < 0 || x >= 1096) return false;
    if (y < queryMoatTopY() + 2 || y > MOAT_Y_MAX) return false;
    if (y < queryNorthBankY(x) + 1) return false;
    if (y > querySouthBankY(x) - 2) return false;
    // Keep 2px curb margin clear of the dry sandstone Naga causeway balustrades
    if (isOnCausewayRaw(x, y)) return false;
    if (isOnCausewayRaw(x - 2, y)) return false;
    if (isOnCausewayRaw(x + 2, y)) return false;
    return true;
  }

  // --------------------------------------------------------------------------
  // 2 Zero-GC ParticleKit Pools (Allocated ONCE at module scope)
  // --------------------------------------------------------------------------
  const incensePool = PK ? PK.createPool(68) : null;
  const motePool = PK ? PK.createPool(44) : null;

  let incenseAccum = 0;
  let moteAccum = 0;
  let preSeeded = false;

  // Hoisted reusable burst option records (Strict Zero-GC)
  const _incenseOpt = {
    count: 1, x: DEFAULT_SHRINE_X - 13, y: DEFAULT_SHRINE_Y - 22,
    spreadX: 1, spreadY: 1,
    speedMin: 1, speedMax: 3, angleMin: -1.70, angleMax: -1.44,
    vxBias: 0, vyBias: -9, gravity: -0.8, drag: 0.34,
    lifeMin: 1.0, lifeMax: 1.8, sizeMin: 1, sizeMax: 2,
    colors: INCENSE_COLS, rng: rng
  };

  const _moteOpt = {
    count: 1, x: 640, y: 500,
    spreadX: 28, spreadY: 14,
    speedMin: 2, speedMax: 7, angleMin: -Math.PI, angleMax: Math.PI,
    vxBias: 2, vyBias: -2.2, gravity: -0.6, drag: 0.46,
    lifeMin: 2.2, lifeMax: 4.5, sizeMin: 1, sizeMax: 2,
    colors: MOTE_COLS, rng: rng
  };

  function emitIncenseWisp(count) {
    if (!incensePool) return;
    readShrinePos();
    const sway = state.breezeSway * 1.8;
    for (let i = 0; i < count; i++) {
      // Soft wisps spawn inside lift=26..48 and dissolve below the skiff wake
      const u = i & 1;
      const lift = 26 + rng() * 22;
      _incenseOpt.x = _shrineX + urnDx[u] + sin(lift * 0.115 + urnPhase[u]) * 3.8 + sway * 0.5;
      _incenseOpt.y = _shrineY + urnDy[u] - lift;
      _incenseOpt.vxBias = sway * 1.1;
      _incenseOpt.count = 1;
      incensePool.spawnBurst(_incenseOpt);
    }
  }

  function emitLilyMote(count) {
    if (!motePool) return;
    const sway = state.breezeSway * 4.0;
    _moteOpt.count = 1;
    _moteOpt.vxBias = sway;
    for (let i = 0; i < count; i++) {
      _moteOpt.x = 76 + rng() * 1128;
      _moteOpt.y = 376 + rng() * 256;
      motePool.spawnBurst(_moteOpt);
    }
  }

  // Timeline cue callbacks (Zero-GC hoisted functions)
  function cueIncenseSwirl() {
    emitIncenseWisp(5);
  }

  function cueDawnMoteDrift() {
    emitLilyMote(6);
  }

  // --------------------------------------------------------------------------
  // 20.0s Seamless DirectorKit Timeline & Locked 1280x720 Camera Track
  // --------------------------------------------------------------------------
  const timeline = DK ? DK.createTimeline(LOOP_DURATION, [
    {
      id: 'predawn_indigo',
      start: 0.0,
      end: 5.0,
      cues: [
        { at: 1.8, id: 'incense_predawn', fn: cueIncenseSwirl },
        { at: 3.6, id: 'motes_predawn', fn: cueDawnMoteDrift }
      ]
    },
    {
      id: 'saffron_rise',
      start: 5.0,
      end: 10.0,
      cues: [
        { at: 6.4, id: 'motes_rise', fn: cueDawnMoteDrift },
        { at: 8.2, id: 'incense_rise', fn: cueIncenseSwirl }
      ]
    },
    {
      id: 'golden_bloom',
      start: 10.0,
      end: 15.0,
      cues: [
        { at: 11.2, id: 'motes_bloom', fn: cueDawnMoteDrift },
        { at: 13.4, id: 'incense_bloom', fn: cueIncenseSwirl }
      ]
    },
    {
      id: 'rose_return',
      start: 15.0,
      end: 20.0,
      cues: [
        { at: 16.5, id: 'incense_return', fn: cueIncenseSwirl },
        { at: 18.4, id: 'motes_return', fn: cueDawnMoteDrift }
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

    // Integer-harmonic curves so t=20.0s joins t=0.0s seamlessly
    // bloom peaks at t=10.0s (saffron-gold dawn); indigoVeil peaks at t=0s/20s
    const bloom = 0.5 - 0.5 * cos(theta);
    state.dawn = bloom;
    state.dawnBloom = bloom;
    state.indigoVeil = 1.0 - bloom;
    state.roseBlush = 0.5 - 0.5 * cos(theta * 2.0);

    // Gentle warm pulse inside central gopura arch & brass shrine candles
    const gopuraBreath = 0.5 + 0.5 * sin(theta * 3.0 + 0.4);
    state.gopuraGlow = 0.46 + 0.40 * bloom + 0.14 * gopuraBreath;

    const shrineFlicker = 0.5 + 0.5 * sin(theta * 5.0 + 0.9);
    state.shrineGlow = 0.60 + 0.24 * (1.0 - bloom * 0.45) + 0.16 * shrineFlicker;

    // Lotus moat shimmer intensifies smoothly through saffron-gold bloom
    state.shimmerAlpha = 0.72 + 0.28 * bloom;

    // Lazy alternating morning breeze over moat & sandalwood incense column
    state.breezeSway = sin(theta * 2.0 + 0.5);

    readGopuraGlow();
    readShrinePos();
    readSkiffState(theta);
  }

  function resetDirectorState() {
    _gopuraX = DEFAULT_GOPURA_X;
    _gopuraY = DEFAULT_GOPURA_Y;
    _shrineX = DEFAULT_SHRINE_X;
    _shrineY = DEFAULT_SHRINE_Y;
    _skiffX = 890;
    _skiffY = DEFAULT_SKIFF_Y;
    _skiffDir = 1;
    _prevSkiffX = 890;
    _hasPrevSkiff = false;
    _phaseIdx = 0;
    updateDirectorState(0);
  }

  function preSeedPools() {
    if (preSeeded) return;
    preSeeded = true;
    readShrinePos();

    if (incensePool) {
      _incenseOpt.count = 1;
      for (let i = 0; i < 14; i++) {
        const u = i & 1;
        const lift = 26 + (i / 14) * 22;
        _incenseOpt.x = _shrineX + urnDx[u] + sin(lift * 0.115 + urnPhase[u]) * 3.8;
        _incenseOpt.y = _shrineY + urnDy[u] - lift;
        _incenseOpt.vxBias = sin(lift * 0.10 + urnPhase[u]) * 1.2;
        incensePool.spawnBurst(_incenseOpt);
      }
    }

    if (motePool) {
      _moteOpt.count = 1;
      for (let i = 0; i < 22; i++) {
        _moteOpt.x = 76 + rng() * 1128;
        _moteOpt.y = 376 + rng() * 256;
        motePool.spawnBurst(_moteOpt);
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

    // 1. Curling sandalwood incense wisps rising lazily from brass urns
    if (incensePool) {
      incenseAccum += safeDt * 7.8;
      while (incenseAccum >= 1) {
        incenseAccum -= 1;
        emitIncenseWisp(1);
      }
      incensePool.step(safeDt);
    }

    // 2. Sparse glowing golden dawn pollen / water-lily motes
    if (motePool) {
      moteAccum += safeDt * (3.6 + state.dawnBloom * 2.4);
      while (moteAccum >= 1) {
        moteAccum -= 1;
        emitLilyMote(1);
      }
      motePool.step(safeDt);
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
    if (incensePool) incensePool.clear();
    if (motePool) motePool.clear();
    if (PK && typeof PK.clearAll === 'function') PK.clearAll();

    if (haloStampCtx && haloStamp) haloStampCtx.clearRect(0, 0, haloStamp.width, haloStamp.height);
    if (archStampCtx && archStamp) archStampCtx.clearRect(0, 0, archStamp.width, archStamp.height);
    if (shrineGlowStampCtx && shrineGlowStamp) shrineGlowStampCtx.clearRect(0, 0, shrineGlowStamp.width, shrineGlowStamp.height);
    if (incenseCtx && incenseCanvas) incenseCtx.clearRect(0, 0, incenseCanvas.width, incenseCanvas.height);
    if (moteCtx && moteCanvas) moteCtx.clearRect(0, 0, moteCanvas.width, moteCanvas.height);

    _stampsBaked = false;
    incenseAccum = 0;
    moteAccum = 0;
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

  function fillWaterDitheredEllipse(ctx, cx, cy, rx, ry, innerRatio) {
    if (rx <= 0 || ry <= 0) return;
    const icx = round(cx);
    const icy = round(cy);
    const moatTop = queryMoatTopY() + 2;
    const y0 = Math.max(moatTop, icy - ry);
    const y1 = Math.min(MOAT_Y_MAX, icy + ry);
    const invRx2 = 1 / (rx * rx);
    const invRy2 = 1 / (ry * ry);
    const innerR2 = innerRatio * innerRatio;
    const featherDenom = 1 - innerRatio > 0.001 ? (1 - innerRatio) : 0.001;

    for (let py = y0; py <= y1; py++) {
      const dy = py - icy;
      const ny2 = dy * dy * invRy2;
      if (ny2 > 1) continue;
      const span = floor(rx * sqrt(1 - ny2));
      const x0 = Math.max(MOAT_LANE_MIN_X, icx - span);
      const x1 = Math.min(MOAT_LANE_MAX_X, icx + span);
      if (x1 < x0) continue;

      const rowOff = (py & 3) << 2;
      let runStart = -1;
      for (let px = x0; px <= x1; px++) {
        if (!isWaterSafe(px, py)) {
          if (runStart >= 0) {
            ctx.fillRect(runStart, py, px - runStart, 1);
            runStart = -1;
          }
          continue;
        }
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

  function drawWaterClippedSpan(ctx, x, y, w, h) {
    if (w <= 0 || h <= 0) return;
    const iy = round(y);
    const moatTop = queryMoatTopY() + 2;
    if (iy < moatTop || iy > MOAT_Y_MAX) return;
    const x0 = round(x);
    const x1 = x0 + round(w);
    const ih = h > 1 && iy + h - 1 <= MOAT_Y_MAX ? h : 1;
    let runStart = -1;

    for (let px = x0; px < x1; px++) {
      const ok = isWaterSafe(px, iy) && (ih === 1 || isWaterSafe(px, iy + ih - 1));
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

  function ensureGlowStampsBaked() {
    if (_stampsBaked) return;
    _stampsBaked = true;

    // 1. Pre-baked wide Bayer-dithered sunrise halo behind central lotus prang
    if (haloStampCtx && haloStamp && haloStamp.width > 0) {
      haloStampCtx.clearRect(0, 0, haloStamp.width, haloStamp.height);
      const maxX = HALO_W - 1;
      const maxY = HALO_H - 1;

      haloStampCtx.fillStyle = '#d96b62';
      haloStampCtx.globalAlpha = 0.08;
      fillDitheredEllipse(haloStampCtx, HALO_CX, HALO_CY, 126, 88, 0, maxX, 0, maxY, 0.14);

      haloStampCtx.fillStyle = '#f09458';
      haloStampCtx.globalAlpha = 0.11;
      fillDitheredEllipse(haloStampCtx, HALO_CX, HALO_CY, 96, 68, 0, maxX, 0, maxY, 0.18);

      haloStampCtx.fillStyle = '#f8be68';
      haloStampCtx.globalAlpha = 0.14;
      fillDitheredEllipse(haloStampCtx, HALO_CX, HALO_CY, 68, 49, 0, maxX, 0, maxY, 0.22);

      haloStampCtx.fillStyle = '#ffdf90';
      haloStampCtx.globalAlpha = 0.16;
      fillDitheredEllipse(haloStampCtx, HALO_CX, HALO_CY, 42, 30, 0, maxX, 0, maxY, 0.26);

      haloStampCtx.fillStyle = '#fff2c6';
      haloStampCtx.globalAlpha = 0.18;
      fillDitheredEllipse(haloStampCtx, HALO_CX, HALO_CY, 20, 14, 0, maxX, 0, maxY, 0.30);

      haloStampCtx.globalAlpha = 1;
    }

    // 2. Pre-baked warm rounded glow centered inside the central gopura arch
    if (archStampCtx && archStamp && archStamp.width > 0) {
      archStampCtx.clearRect(0, 0, archStamp.width, archStamp.height);
      const maxX = ARCH_W - 1;
      const maxY = ARCH_H - 1;

      archStampCtx.fillStyle = '#e68448';
      archStampCtx.globalAlpha = 0.18;
      fillDitheredEllipse(archStampCtx, ARCH_CX, ARCH_CY, 34, 28, 0, maxX, 0, maxY, 0.18);

      archStampCtx.fillStyle = '#f8b658';
      archStampCtx.globalAlpha = 0.26;
      fillDitheredEllipse(archStampCtx, ARCH_CX, ARCH_CY, 22, 19, 0, maxX, 0, maxY, 0.24);

      archStampCtx.fillStyle = '#ffe08e';
      archStampCtx.globalAlpha = 0.34;
      fillDitheredEllipse(archStampCtx, ARCH_CX, ARCH_CY, 12, 11, 0, maxX, 0, maxY, 0.30);

      archStampCtx.fillStyle = '#fff6d2';
      archStampCtx.globalAlpha = 0.42;
      fillDitheredEllipse(archStampCtx, ARCH_CX, ARCH_CY, 5, 5, 0, maxX, 0, maxY, 0.34);

      archStampCtx.globalAlpha = 1;
    }

    // 3. Localized stepped amber candlelight hugging incense urns & stone plinth
    if (shrineGlowStampCtx && shrineGlowStamp && shrineGlowStamp.width > 0) {
      shrineGlowStampCtx.clearRect(0, 0, shrineGlowStamp.width, shrineGlowStamp.height);
      const maxX = SHRINE_GLOW_W - 1;
      const maxY = SHRINE_GLOW_H - 1;

      shrineGlowStampCtx.fillStyle = '#b86834';
      shrineGlowStampCtx.globalAlpha = 0.11;
      fillDitheredEllipse(shrineGlowStampCtx, SHRINE_GLOW_CX, SHRINE_GLOW_CY, 25, 11, 0, maxX, 0, maxY, 0.18);

      shrineGlowStampCtx.fillStyle = '#e09242';
      shrineGlowStampCtx.globalAlpha = 0.17;
      fillDitheredEllipse(shrineGlowStampCtx, SHRINE_GLOW_CX, SHRINE_GLOW_CY, 16, 7, 0, maxX, 0, maxY, 0.24);

      shrineGlowStampCtx.fillStyle = '#ffcf70';
      shrineGlowStampCtx.globalAlpha = 0.24;
      fillDitheredEllipse(shrineGlowStampCtx, SHRINE_GLOW_CX, SHRINE_GLOW_CY, 9, 4, 0, maxX, 0, maxY, 0.30);

      shrineGlowStampCtx.globalAlpha = 1;
    }
  }

  // --------------------------------------------------------------------------
  // 1. Sunrise Halo Bloom, Gopura Arch Glow & Water-Clipped Moat Sheen
  // --------------------------------------------------------------------------
  function renderSunriseHaloAndArch(ctx, theta) {
    ensureGlowStampsBaked();
    const bloom = state.dawnBloom;
    const pulse = 0.90 + 0.10 * sin(theta * 3.0 + 0.4);

    if (haloStamp && haloStamp.width > 0) {
      const ap = PC.AngkorWatPasses;
      const sx = (ap && typeof ap.SUN_X === 'number') ? round(ap.SUN_X) : _gopuraX;
      const sy = (ap && typeof ap.SUN_Y === 'number') ? round(ap.SUN_Y) : (_gopuraY - 42);
      ctx.globalAlpha = (0.30 + 0.56 * bloom) * pulse;
      ctx.drawImage(haloStamp, sx - HALO_CX, sy - HALO_CY);
    }

    if (archStamp && archStamp.width > 0) {
      ctx.globalAlpha = 0.44 + 0.40 * state.gopuraGlow;
      ctx.drawImage(archStamp, _gopuraX - ARCH_CX, _gopuraY - ARCH_CY);
    }

    // Subtle pulsing dawn shrine lamps flanking the central gopura gateway
    const apL = PC.AngkorWatPasses;
    const lanterns = apL && Array.isArray(apL.dawnLanterns) ? apL.dawnLanterns : null;
    if (lanterns) {
      for (let i = 0; i < lanterns.length; i++) {
        const pt = lanterns[i];
        if (!pt) continue;
        const lx = typeof pt.x === 'number' ? round(pt.x) : round(pt[0]);
        const ly = typeof pt.y === 'number' ? round(pt.y) : round(pt[1]);
        const lp = 0.80 + 0.20 * sin(theta * (4 + (i % 3)) + i * 1.3);
        ctx.fillStyle = '#ffbe58';
        ctx.globalAlpha = 0.36 * state.gopuraGlow * lp;
        ctx.fillRect(lx - 1, ly - 1, 3, 3);
        ctx.fillStyle = '#fff5cc';
        ctx.globalAlpha = 0.72 * state.gopuraGlow * lp;
        ctx.fillRect(lx, ly, 1, 1);
      }
    }

    // Soft water-clipped sunrise sheen mirrored onto glassy central moat
    const sheenAlpha = (0.045 + 0.085 * bloom) * pulse;
    ctx.fillStyle = '#df7d74';
    ctx.globalAlpha = sheenAlpha * 0.72;
    fillWaterDitheredEllipse(ctx, _gopuraX, MOAT_REFLECT_Y + 6, 98, 42, 0.16);

    ctx.fillStyle = '#f4a668';
    ctx.globalAlpha = sheenAlpha * 0.88;
    fillWaterDitheredEllipse(ctx, _gopuraX, MOAT_REFLECT_Y + 2, 66, 28, 0.22);

    ctx.fillStyle = '#ffdb92';
    ctx.globalAlpha = sheenAlpha;
    fillWaterDitheredEllipse(ctx, _gopuraX, MOAT_REFLECT_Y, 34, 15, 0.28);

    ctx.globalAlpha = 1;
  }

  // --------------------------------------------------------------------------
  // 2. Lotus Moat Dawn Shimmer & Live Khmer Skiff V-Wake
  // --------------------------------------------------------------------------
  function renderLotusMoatShimmer(ctx, theta) {
    const cols = _phaseIdx === 0
      ? SHIMMER_COLS_PREDAWN
      : (_phaseIdx === 1 ? SHIMMER_COLS_RISE : (_phaseIdx === 2 ? SHIMMER_COLS_BLOOM : SHIMMER_COLS_RETURN));

    const baseAlpha = 0.28 * state.shimmerAlpha;

    for (let i = 0; i < SHIMMER_COUNT; i++) {
      const wave = sin(theta * shimFreq[i] + shimPhase[i]);
      if (wave < -0.24) continue;

      const fy = shimFy[i];
      const py = round(SHIMMER_Y_MIN + fy * SHIMMER_Y_SPAN);
      if (py < SHIMMER_Y_MIN || py > SHIMMER_Y_MAX) continue;

      // Narrower directly below central prang spire, wider across foreground reflection
      const halfSpread = 52 + fy * 116;
      const sway = sin(theta * 2.0 + fy * 4.2) * (2.5 + fy * 3.0);
      const center = MOAT_CENTER_X + sway + shimU[i] * halfSpread;
      let pw = round(shimW[i] + wave * (2 + fy * 3));
      if (pw < 3) continue;

      let px = round(center - pw * 0.5);
      if (px < MOAT_LANE_MIN_X) {
        pw -= MOAT_LANE_MIN_X - px;
        px = MOAT_LANE_MIN_X;
      }
      if (px + pw > MOAT_LANE_MAX_X) {
        pw = MOAT_LANE_MAX_X - px;
      }
      if (pw < 2) continue;

      const h = (fy > 0.60 && (i & 3) === 0) ? 2 : 1;
      const alpha = baseAlpha * (0.36 + (wave + 0.24) * 0.52);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = cols[shimColor[i]];
      drawWaterClippedSpan(ctx, px, py, pw, h);

      // Subtle trailing crest glint on brightest dawn ripples
      if (wave > 0.60 && pw >= 8 && py + 2 <= SHIMMER_Y_MAX) {
        const subW = floor(pw * 0.4);
        if (subW >= 2) {
          ctx.globalAlpha = alpha * 0.56;
          ctx.fillStyle = cols[0];
          drawWaterClippedSpan(ctx, px + floor(pw * 0.3), py + 2, subW, 1);
        }
      }
    }
    ctx.globalAlpha = 1;
  }

  function renderSkiffWake(ctx, theta) {
    const sternX = _skiffX - _skiffDir * 24;
    const baseY = round(_skiffY);

    // Immediate dark trough shadow & bright crest behind the Khmer lotus skiff waterline
    const immX = round(sternX - _skiffDir * 2);
    ctx.globalAlpha = 0.62;
    ctx.fillStyle = WAKE_TROUGH;
    drawWaterClippedSpan(ctx, immX, baseY + 1, 5, 1);

    ctx.globalAlpha = 0.72;
    ctx.fillStyle = WAKE_COLS[0];
    drawWaterClippedSpan(ctx, immX, baseY - 1, 4, 2);

    // Subtle bow kiss crest & dark trough shadow ahead of the prow
    const bowX = round(_skiffX + _skiffDir * 22);
    ctx.globalAlpha = 0.48;
    ctx.fillStyle = WAKE_TROUGH;
    drawWaterClippedSpan(ctx, bowX, baseY, 2, 1);
    ctx.globalAlpha = 0.56;
    ctx.fillStyle = WAKE_COLS[0];
    drawWaterClippedSpan(ctx, bowX, baseY - 1, 2, 1);
    drawWaterClippedSpan(ctx, bowX - _skiffDir * 2, baseY + 1, 2, 1);

    // High-contrast tapered V-wake arms: dark #1a2436 trough paired right beside #fff4dc crest
    for (let d = 3; d <= 60; d += 3) {
      const fade = 1.0 - d / 62.0;
      const spreadY = 2.0 + d * 0.16;
      const ripple = sin(d * 0.28 - theta * 10.0) * 1.1;
      const wx = round(sternX - _skiffDir * d);
      const topY = round(baseY - spreadY + ripple);
      const botY = round(baseY + spreadY - ripple);
      const dashLen = d < 21 ? 4 : (d < 42 ? 3 : 2);
      const colIdx = d < 20 ? 0 : (d < 40 ? 1 : 2);

      // Dark water-trough shadows for crisp legibility over both golden shimmer & indigo moat
      ctx.globalAlpha = 0.62 * fade;
      ctx.fillStyle = WAKE_TROUGH;
      drawWaterClippedSpan(ctx, wx, topY + 1, dashLen, 1);
      drawWaterClippedSpan(ctx, wx, botY + 1, dashLen, 1);

      // Bright pale-ivory/saffron wave crests
      ctx.globalAlpha = 0.72 * fade;
      ctx.fillStyle = WAKE_COLS[colIdx];
      drawWaterClippedSpan(ctx, wx, topY, dashLen, 1);

      ctx.globalAlpha = 0.66 * fade;
      ctx.fillStyle = WAKE_COLS[colIdx];
      drawWaterClippedSpan(ctx, wx, botY, dashLen, 1);

      // Faint inner stern ripple pair
      if (d % 9 === 3) {
        ctx.globalAlpha = 0.36 * fade;
        ctx.fillStyle = WAKE_TROUGH;
        drawWaterClippedSpan(ctx, wx, baseY + 1, 4, 1);
        ctx.globalAlpha = 0.38 * fade;
        ctx.fillStyle = WAKE_COLS[1];
        drawWaterClippedSpan(ctx, wx, baseY, 4, 1);
      }
    }
    ctx.globalAlpha = 1;
  }

  // --------------------------------------------------------------------------
  // 3. Localized Shrine Plinth Glow & Brass Urn Ember Flicker
  // --------------------------------------------------------------------------
  function renderShrineBaseGlow(ctx, theta) {
    ensureGlowStampsBaked();
    if (!shrineGlowStamp || shrineGlowStamp.width === 0) return;
    const flicker = 0.90 + 0.10 * sin(theta * 6.0 + 0.6);
    // Hug carved sandstone plinth base tightly without flooding surrounding apron
    ctx.globalAlpha = state.shrineGlow * 0.76 * flicker;
    ctx.drawImage(shrineGlowStamp, _shrineX - SHRINE_GLOW_CX, _shrineY + 8 - SHRINE_GLOW_CY);
    ctx.globalAlpha = 1;
  }

  function renderShrineIncenseEmbers(ctx, theta) {
    // Soft localized warm amber halos right around twin brass urn mouths
    for (let u = 0; u < URN_COUNT; u++) {
      const ux = _shrineX + urnDx[u];
      const uy = _shrineY + urnDy[u];
      const up = 0.88 + 0.12 * sin(theta * 5.0 + urnPhase[u]);
      ctx.fillStyle = '#e89644';
      ctx.globalAlpha = 0.14 * state.shrineGlow * up;
      ctx.fillRect(ux - 5, uy - 2, 11, 5);
      ctx.fillRect(ux - 3, uy - 4, 7, 9);
      ctx.fillStyle = '#ffcf70';
      ctx.globalAlpha = 0.22 * state.shrineGlow * up;
      ctx.fillRect(ux - 3, uy - 1, 7, 3);
    }

    for (let i = 0; i < EMBER_COUNT; i++) {
      const fx = _shrineX + emberDx[i];
      const fy = _shrineY + emberDy[i];
      const flick = 0.72 + 0.28 * sin(theta * emberFreq[i] + emberPhase[i]);

      ctx.fillStyle = '#ff9844';
      ctx.globalAlpha = 0.42 * state.shrineGlow * flick;
      ctx.fillRect(fx - 1, fy - 1, 3, 3);

      ctx.fillStyle = '#fff5cc';
      ctx.globalAlpha = 0.86 * flick;
      ctx.fillRect(fx, fy, 1, 1);
    }
    ctx.globalAlpha = 1;
  }

  // --------------------------------------------------------------------------
  // 4. Direct-Draw Graceful White Egrets (y=140..215, open dawn sky)
  // --------------------------------------------------------------------------
  function renderWhiteEgrets(ctx, theta) {
    const bellyCol = state.dawnBloom > 0.52 ? EGRET_BELLY_GOLD : EGRET_BELLY_ROSE;

    for (let i = 0; i < EGRET_COUNT; i++) {
      const phase = egretPhase[i];
      const fx = sin(theta + phase);
      const vx = cos(theta + phase);
      const dir = vx >= 0 ? 1 : -1;

      const gx = round(egretCx[i] + fx * egretRx[i]);
      const gy = round(egretCy[i] + sin(theta * 2.0 + phase * 1.4) * egretRy[i]);

      // Gentle soaring cadence: soft arched glide punctuated by slow wing strokes
      const rawBeat = sin(theta * egretFlapFreq[i] + phase);
      const flap = rawBeat * 0.72 + 0.22;
      const span = egretSpan[i];
      const elbowX = Math.max(2, floor(span * 0.48));
      const elbowY = round(-2.2 - flap * 1.4);
      const tipY = round(-flap * 4.2 - 0.3);
      const baseA = egretAlpha[i];

      // Subtle trailing tucked egret legs behind torso
      ctx.globalAlpha = baseA * 0.72;
      ctx.fillStyle = EGRET_LEG;
      ctx.fillRect(gx - dir * 3, gy + 1, 2, 1);

      // Warm sunrise underside highlight along lower arch of wings & body
      ctx.globalAlpha = baseA * 0.78;
      ctx.fillStyle = bellyCol;
      plotLine1px(ctx, gx - 1, gy + 1, gx - elbowX, gy + elbowY + 1);
      plotLine1px(ctx, gx + 1, gy + 1, gx + elbowX, gy + elbowY + 1);
      ctx.fillRect(gx - 2, gy + 1, 4, 1);

      // Crisp sunlit ivory arched crescent wings (1-2px body core, zero box outlines)
      ctx.globalAlpha = baseA;
      ctx.fillStyle = EGRET_WHITE;
      plotLine1px(ctx, gx - 1, gy, gx - elbowX, gy + elbowY);
      plotLine1px(ctx, gx - elbowX, gy + elbowY, gx - span, gy + tipY);
      plotLine1px(ctx, gx + 1, gy, gx + elbowX, gy + elbowY);
      plotLine1px(ctx, gx + elbowX, gy + elbowY, gx + span, gy + tipY);
      ctx.fillRect(gx - 2, gy, span >= 10 ? 5 : 4, 1);

      // Extended slender egret neck & pale golden beak facing travel direction
      ctx.fillRect(gx + dir * 2, gy - 1, 2, 1);
      ctx.fillStyle = EGRET_BEAK;
      ctx.fillRect(gx + dir * 4, gy - 1, 1, 1);

      // Tiny cool slate wingtips
      ctx.fillStyle = EGRET_TIP;
      ctx.fillRect(gx - span, gy + tipY, 1, 1);
      ctx.fillRect(gx + span, gy + tipY, 1, 1);
    }
    ctx.globalAlpha = 1;
  }

  // --------------------------------------------------------------------------
  // 5. Larger Golden Dawn Butterflies (5-6px span over lush grass/lotus/ferns)
  // --------------------------------------------------------------------------
  function renderGoldenButterflies(ctx, theta) {
    for (let i = 0; i < BFLY_COUNT; i++) {
      const p = bflyPhase[i];
      let bx = round(bflyCx[i] + sin(theta * bflyFx[i] + p) * bflyRx[i]);
      let by = round(bflyCy[i] + cos(theta * bflyFy[i] + p * 0.8) * bflyRy[i]);

      if (bx < BFLY_MIN_X) bx = BFLY_MIN_X;
      else if (bx > BFLY_MAX_X) bx = BFLY_MAX_X;
      if (by < BFLY_MIN_Y) by = BFLY_MIN_Y;
      else if (by > BFLY_MAX_Y) by = BFLY_MAX_Y;

      const beat = sin(theta * bflyBeatFreq[i] + p);
      const wingCol = bflyTone[i] === 0 ? BFLY_GOLD : BFLY_AMBER;

      // Slender dark umber thorax & body spine for vivid contrast on mossy turf
      ctx.globalAlpha = 0.88;
      ctx.fillStyle = BFLY_EDGE;
      ctx.fillRect(bx, by - 1, 1, 3);

      ctx.globalAlpha = 0.94;
      if (beat > 0.12) {
        // Open graceful 5-6px wingspan with diagonal upper/lower lobes
        ctx.fillStyle = wingCol;
        ctx.fillRect(bx - 3, by - 2, 2, 1);
        ctx.fillRect(bx + 2, by - 2, 2, 1);
        ctx.fillRect(bx - 2, by - 1, 2, 2);
        ctx.fillRect(bx + 1, by - 1, 2, 2);
        // Rounded lower hindwing tips
        ctx.fillStyle = BFLY_AMBER;
        ctx.fillRect(bx - 2, by + 1, 1, 1);
        ctx.fillRect(bx + 2, by + 1, 1, 1);
        // Crisp ivory-gold leading specular pixels
        ctx.fillStyle = BFLY_GLINT;
        ctx.fillRect(bx - 3, by - 2, 1, 1);
        ctx.fillRect(bx + 3, by - 2, 1, 1);
      } else if (beat >= -0.30) {
        // Mid-stroke tilted V-wings (5px span)
        ctx.fillStyle = wingCol;
        ctx.fillRect(bx - 2, by - 2, 2, 2);
        ctx.fillRect(bx + 1, by - 2, 2, 2);
        ctx.fillStyle = BFLY_AMBER;
        ctx.fillRect(bx - 1, by, 1, 1);
        ctx.fillRect(bx + 1, by, 1, 1);
        ctx.fillStyle = BFLY_GLINT;
        ctx.fillRect(bx - 2, by - 2, 1, 1);
        ctx.fillRect(bx + 2, by - 2, 1, 1);
      } else {
        // Folded upright golden wing crest catching morning light
        ctx.fillStyle = wingCol;
        ctx.fillRect(bx, by - 3, 1, 2);
        ctx.fillRect(bx - 1, by - 2, 1, 2);
        ctx.fillStyle = BFLY_GLINT;
        ctx.fillRect(bx, by - 3, 1, 1);
      }
    }
    ctx.globalAlpha = 1;
  }

  // --------------------------------------------------------------------------
  // 6. Coherent Curling Sandalwood Incense Ribbons & Water-Lily Motes
  // --------------------------------------------------------------------------
  function drawIncenseRibbons(tCtx, ox, oy, theta) {
    // Two smooth coherent sinusoidal ribbons rising 62px from twin brass urns
    // (shrinePos 935,598 -> urn mouths at y=576 -> dissolving near y=514, below skiff wake)
    const riseH = 62;
    const innerH = 50;
    const baseY = round(_shrineY);
    const swayGlobal = state.breezeSway * 4.2;

    for (let u = 0; u < URN_COUNT; u++) {
      const startX = _shrineX + urnDx[u];
      const startY = baseY + urnDy[u];
      const phase = urnPhase[u];

      // Pass A: Soft outer lavender-ivory layered curling puffs tapering into dawn mist
      tCtx.fillStyle = INCENSE_OUTER;
      for (let h = 0; h <= riseH; h += 2) {
        const p = h / riseH;
        const fade = (1.0 - p) * (1.0 - p * 0.45);
        if (fade < 0.06) continue;
        const wave = sin(h * 0.12 - theta * 6.0 + phase) * (1.6 + p * 5.6);
        const rx = round(startX + wave + swayGlobal * p - ox);
        const ry = round(startY - h - oy);
        const pw = p < 0.24 ? 2 : (p < 0.72 ? 3 : 2);
        const ph = p < 0.20 ? 3 : 3;
        tCtx.globalAlpha = 0.42 * fade;
        tCtx.fillRect(rx - (pw >> 1), ry - 1, pw, ph);
      }

      // Pass B: Delicate inner ivory core ribbon weaving smoothly inside the curl
      tCtx.fillStyle = INCENSE_INNER;
      for (let h = 0; h <= innerH; h += 2) {
        const p = h / innerH;
        const fade = 1.0 - p;
        const wave = sin(h * 0.12 - theta * 6.0 + phase) * (1.6 + (h / riseH) * 5.6);
        const rx = round(startX + wave + swayGlobal * (h / riseH) - ox);
        const ry = round(startY - h - oy);
        tCtx.globalAlpha = 0.68 * fade;
        tCtx.fillRect(rx, ry, p < 0.45 ? 2 : 1, 3);
      }
    }
    tCtx.globalAlpha = 1;
  }

  function renderIncenseSmoke(ctx, theta) {
    const ox = round(_shrineX) - INCENSE_HALF_W;
    const oy = round(_shrineY) - INCENSE_RISE_H;
    const ribbonAlpha = 0.50 + 0.08 * (0.5 + 0.5 * sin(theta * 2.0 + 0.7));
    const wispAlpha = 0.22 + 0.04 * (0.5 + 0.5 * sin(theta * 3.0 + 0.4));

    if (incenseCtx && incenseCanvas && incenseCanvas.width > 0) {
      if (incensePool && incensePool.getActiveCount() > 0) {
        incenseCtx.clearRect(0, 0, incenseCanvas.width, incenseCanvas.height);
        incensePool.render(incenseCtx, ox, oy);
        ctx.globalAlpha = wispAlpha;
        ctx.drawImage(incenseCanvas, ox, oy);
      }
      incenseCtx.clearRect(0, 0, incenseCanvas.width, incenseCanvas.height);
      drawIncenseRibbons(incenseCtx, ox, oy, theta);
      ctx.globalAlpha = ribbonAlpha;
      ctx.drawImage(incenseCanvas, ox, oy);
      ctx.globalAlpha = 1;
    } else {
      if (incensePool && incensePool.getActiveCount() > 0) {
        ctx.globalAlpha = wispAlpha;
        incensePool.render(ctx, 0, 0);
      }
      ctx.globalAlpha = ribbonAlpha;
      drawIncenseRibbons(ctx, 0, 0, theta);
      ctx.globalAlpha = 1;
    }
  }

  function renderWaterLilyMotes(ctx) {
    if (!motePool || motePool.getActiveCount() === 0) return;
    const alpha = 0.42 + 0.26 * state.dawnBloom;

    if (moteCtx && moteCanvas && moteCanvas.width > 0) {
      moteCtx.clearRect(0, 0, moteCanvas.width, moteCanvas.height);
      motePool.render(moteCtx, MOTE_OX, MOTE_OY);
      ctx.globalAlpha = alpha;
      ctx.drawImage(moteCanvas, MOTE_OX, MOTE_OY);
      ctx.globalAlpha = 1;
    } else {
      ctx.globalAlpha = alpha;
      motePool.render(ctx, 0, 0);
      ctx.globalAlpha = 1;
    }
  }

  // --------------------------------------------------------------------------
  // 7. Seamless 20s Rose-Indigo Pre-Dawn -> Saffron-Gold Bloom Veil
  // --------------------------------------------------------------------------
  function renderDawnBloomVeil(ctx) {
    const indigo = state.indigoVeil;
    const rose = state.roseBlush;
    const bloom = state.dawnBloom;

    // Hushed rose-indigo pre-dawn tint at t=0s / t=20s (very gentle to keep shadows crisp)
    const indigoA = 0.030 * indigo;
    if (indigoA > 0.002) {
      ctx.fillStyle = '#4b447a';
      ctx.globalAlpha = indigoA;
      ctx.fillRect(0, 0, 1280, 720);
    }

    // Soft rose-apricot first-light blush peaking smoothly at t=5s and t=15s
    const roseA = 0.026 * rose + 0.014 * indigo;
    if (roseA > 0.002) {
      ctx.fillStyle = '#d97c88';
      ctx.globalAlpha = roseA;
      ctx.fillRect(0, 0, 1280, 210);
      ctx.globalAlpha = roseA * 0.65;
      ctx.fillRect(0, 210, 1280, 82);
      ctx.globalAlpha = roseA * 0.36;
      ctx.fillRect(0, 292, 1280, 58);
    }

    // Luminous warm saffron-gold dawn peak at t=10s
    const goldA = 0.036 * bloom;
    if (goldA > 0.002) {
      ctx.fillStyle = '#f8b658';
      ctx.globalAlpha = goldA;
      ctx.fillRect(0, 0, 1280, 720);

      // Stepped sky-horizon golden glow keeping foreground foliage & shadows detailed
      const skyGold = 0.032 * bloom;
      ctx.globalAlpha = skyGold;
      ctx.fillRect(0, 0, 1280, 180);
      ctx.globalAlpha = skyGold * 0.72;
      ctx.fillRect(0, 180, 1280, 56);
      ctx.globalAlpha = skyGold * 0.44;
      ctx.fillRect(0, 236, 1280, 48);
      ctx.globalAlpha = skyGold * 0.22;
      ctx.fillRect(0, 284, 1280, 42);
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

    readGopuraGlow();
    readShrinePos();
    readSkiffState(theta);

    renderSunriseHaloAndArch(ctx, theta);
    renderLotusMoatShimmer(ctx, theta);
    renderSkiffWake(ctx, theta);
    renderShrineBaseGlow(ctx, theta);
    ctx.globalAlpha = 1;
  };

  world.renderAboveEntities = function (ctx, _elapsed, _cfg, _MathUtils, isCustom) {
    if (!ctx || isCustom) return;
    const t = state.time;
    const theta = (t / LOOP_DURATION) * TWO_PI;

    readShrinePos();

    renderWhiteEgrets(ctx, theta);
    renderShrineIncenseEmbers(ctx, theta);
    renderIncenseSmoke(ctx, theta);
    renderWaterLilyMotes(ctx);
    renderGoldenButterflies(ctx, theta);
    renderDawnBloomVeil(ctx);
    ctx.globalAlpha = 1;
  };
})(window);
