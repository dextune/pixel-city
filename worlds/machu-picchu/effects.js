/* ==========================================================================
   World Pack: Machu Picchu, Peru — effects.js (v2 Postcard Redesign)
   Vivid Sunlit High-Andes Cobalt & Emerald Day
   20.0s Seamless Deterministic DirectorKit Timeline + 3 Zero-GC ParticleKit Pools:
   - Drifting high-altitude white-and-cream cumulus wisps across the cerulean sky
     & subtle translucent slate-teal cloud shadow band sweeping across the
     emerald terraces and Main Plaza.
   - Crisp diagonal golden-white sunbeams slanting from upper-left across
     Huayna Picchu and the Andenes terraces.
   - Pools: mistWispPool (left canyon gorge), sunMotePool (terraces & Sacred
     Plaza), pollenPool (foreground emerald grass ridge).
   - 2 delicate Andean flutterers: iridescent green-gold hummingbird near the
     foreground boulders/wildflowers & electric-blue morpho butterfly near the
     left canyon moss edge.
   Strict Zero-GC inside all update/render hooks.
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const world = PC.Worlds['machu-picchu'] || (PC.Worlds['machu-picchu'] = {});
  const DK = PC.DirectorKit;
  const PK = PC.ParticleKit;
  const round = Math.round;

  const LOOP_DURATION = 20.0;
  const TWO_PI = Math.PI * 2;
  const LOOP_OMEGA = TWO_PI / LOOP_DURATION;

  // Deterministic Zero-GC LCG PRNG for reproducible captures & 20s GIF loops
  const INITIAL_SEED = 2430;
  let _seed = INITIAL_SEED;
  function rng() {
    _seed = (Math.imul(_seed, 1664525) + 1013904223) >>> 0;
    return _seed / 4294967296;
  }

  function smooth01(x) {
    const t = x < 0 ? 0 : (x > 1 ? 1 : x);
    return t * t * (3 - 2 * t);
  }

  // Hoisted constant color palettes (Strict Zero-GC, bright sunlit high-Andes day)
  const MIST_WISP_COLS = ['#f5fbff', '#e4f0f8', '#d2e4ef', '#eef6fc'];
  const SUN_MOTE_COLS = ['#fffbe0', '#fff2b8', '#ffe48c', '#ffffff'];
  const POLLEN_COLS = ['#ffffe8', '#f6f8b8', '#e8f59a', '#fff4c2'];

  // Left jungle canyon gorge mist emitters strictly inside x=0..220, y=280..580
  // [centerX, spreadX, centerY, spreadY]
  const MIST_SOURCES = [
    [70, 120, 340, 110],
    [115, 190, 445, 120],
    [130, 170, 520, 100]
  ];

  // Crisp layered high-altitude cumulus wisps in open cerulean sky (y=16..74)
  // [basePhase (0..1), y, scaleW, scaleH, speedMult, maxAlpha]
  const CLOUD_WISPS = [
    [0.06, 26, 1.15, 1.05, 1, 0.72],
    [0.32, 46, 0.90, 0.85, 1, 0.58],
    [0.57, 22, 1.28, 1.10, 1, 0.74],
    [0.83, 52, 0.98, 0.90, 1, 0.54]
  ];

  // Pre-allocated flat Int16Array of overlapping organic cloud puff lobes per wisp
  // 6 rounded lobes per wisp: [relX, relY, rx, ry] (Strict Zero-GC)
  const PUFF_LOBES = new Int16Array([
    -56,  6, 22,  8,
    -34,  1, 26, 12,
     -8, -5, 30, 14,
     20, -2, 27, 13,
     44,  3, 24, 10,
     62,  7, 18,  7
  ]);

  // Pre-allocated flat Float32Array for soft horizontal left-gorge mist puffs
  // 20 puffs x 6 floats: [baseX, baseY, rx, ry, phase, baseAlpha]
  const MIST_PUFF_COUNT = 20;
  const MIST_PUFFS = new Float32Array([
     38, 312, 34,  7, 0.00, 0.11,
     92, 336, 42,  8, 0.21, 0.10,
    144, 358, 36,  7, 0.43, 0.09,
     54, 382, 46,  9, 0.64, 0.12,
    118, 404, 40,  8, 0.85, 0.10,
     28, 428, 38,  8, 0.12, 0.13,
     86, 446, 48,  9, 0.34, 0.11,
    152, 462, 34,  7, 0.55, 0.09,
     46, 484, 44,  9, 0.76, 0.12,
    112, 502, 46,  9, 0.92, 0.11,
     68, 524, 42,  8, 0.08, 0.10,
    136, 540, 38,  8, 0.29, 0.09,
     30, 352, 30,  6, 0.50, 0.09,
     74, 416, 36,  7, 0.71, 0.10,
    166, 422, 32,  6, 0.17, 0.08,
     22, 468, 34,  7, 0.39, 0.11,
     98, 476, 40,  8, 0.60, 0.10,
    158, 512, 32,  6, 0.81, 0.08,
     52, 548, 38,  7, 0.46, 0.09,
    120, 376, 34,  6, 0.68, 0.09
  ]);

  // 5 crisp diagonal high-altitude sunbeams slanting from upper-left across
  // Huayna Picchu & the Andenes terraces
  // [startX, startY, endX, endY, startW, endW, phaseOffset, weight]
  const SUNBEAMS = [
    [20, -10, 404, 492, 14, 66, 0.0, 0.82],
    [140, -10, 578, 524, 18, 84, 1.25, 1.00],
    [280, -10, 748, 496, 16, 74, 2.50, 0.90],
    [430, -10, 886, 438, 14, 62, 3.75, 0.72],
    [560, -10, 1020, 398, 12, 52, 5.00, 0.60]
  ];

  // Shared mutable director state (Strict Zero-GC)
  const state = world._directorState || (world._directorState = {});
  state.time = 0;
  state.sunBeamIntensity = 0.72;
  state.cloudShadowX = -180;
  state.cloudShadowAlpha = 0.045;
  state.mistSurge = 0.65;

  // 3 TypedArray Zero-GC ParticleKit Pools
  const mistWispPool = PK.createPool(110);
  const sunMotePool = PK.createPool(85);
  const pollenPool = PK.createPool(75);

  let mistAccum = 0;
  let moteAccum = 0;
  let pollenAccum = 0;
  let preSeeded = false;

  // Hoisted reusable ParticleKit spawn option objects (Strict Zero-GC)
  const _mistOpt = {
    count: 1, x: 110, y: 420, spreadX: 160, spreadY: 110,
    speedMin: 4, speedMax: 11, angleMin: -1.85, angleMax: -1.05,
    vxBias: 6, vyBias: -9, gravity: -1.4, drag: 0.30,
    lifeMin: 2.6, lifeMax: 4.8, sizeMin: 3, sizeMax: 5,
    colors: MIST_WISP_COLS, rng: rng
  };

  const _moteOpt = {
    count: 1, x: 700, y: 410, spreadX: 640, spreadY: 220,
    speedMin: 3, speedMax: 9, angleMin: -2.50, angleMax: -0.45,
    vxBias: 4, vyBias: -2, gravity: -0.6, drag: 0.22,
    lifeMin: 2.6, lifeMax: 4.8, sizeMin: 1, sizeMax: 2,
    colors: SUN_MOTE_COLS, rng: rng
  };

  const _pollenOpt = {
    count: 1, x: 880, y: 610, spreadX: 720, spreadY: 140,
    speedMin: 4, speedMax: 11, angleMin: -2.85, angleMax: -0.25,
    vxBias: 7, vyBias: -3, gravity: -0.5, drag: 0.25,
    lifeMin: 2.4, lifeMax: 4.5, sizeMin: 1, sizeMax: 2,
    colors: POLLEN_COLS, rng: rng
  };

  // One-shot DirectorKit cue burst options (Hoisted, Strict Zero-GC)
  const _mistCueOpt = {
    count: 10, x: 110, y: 460, spreadX: 170, spreadY: 150,
    speedMin: 6, speedMax: 14, angleMin: -1.9, angleMax: -1.0,
    vxBias: 7, vyBias: -11, gravity: -1.6, drag: 0.28,
    lifeMin: 2.6, lifeMax: 4.6, sizeMin: 3, sizeMax: 5,
    colors: MIST_WISP_COLS, rng: rng
  };

  const _sunCueOpt = {
    count: 12, x: 690, y: 400, spreadX: 380, spreadY: 140,
    speedMin: 4, speedMax: 12, angleMin: -2.4, angleMax: -0.5,
    vxBias: 6, vyBias: -3, gravity: -0.8, drag: 0.22,
    lifeMin: 2.4, lifeMax: 4.2, sizeMin: 1, sizeMax: 2,
    colors: SUN_MOTE_COLS, rng: rng
  };

  const _pollenCueOpt = {
    count: 10, x: 900, y: 605, spreadX: 460, spreadY: 100,
    speedMin: 5, speedMax: 13, angleMin: -2.7, angleMax: -0.3,
    vxBias: 9, vyBias: -4, gravity: -0.4, drag: 0.22,
    lifeMin: 2.2, lifeMax: 4.0, sizeMin: 1, sizeMax: 2,
    colors: POLLEN_COLS, rng: rng
  };

  function cueMistSurge() {
    mistWispPool.spawnBurst(_mistCueOpt);
  }

  function cueSunShimmer() {
    sunMotePool.spawnBurst(_sunCueOpt);
  }

  function cuePollenBreeze() {
    pollenPool.spawnBurst(_pollenCueOpt);
  }

  // 20.0s Seamless DirectorKit Timeline synchronized with 20s showcase GIF loop
  const timeline = DK.createTimeline(LOOP_DURATION, [
    {
      id: 'crisp_zenith_morning',
      start: 0.0,
      end: 5.5,
      cues: [
        { at: 1.2, id: 'cueMistSurge', fn: cueMistSurge }
      ]
    },
    {
      id: 'sunbeam_crest',
      start: 5.5,
      end: 11.5,
      cues: [
        { at: 6.2, id: 'cueSunShimmer', fn: cueSunShimmer }
      ]
    },
    {
      id: 'cloud_shadow_sweep',
      start: 11.5,
      end: 16.0,
      cues: [
        { at: 12.6, id: 'cuePollenBreeze', fn: cuePollenBreeze }
      ]
    },
    {
      id: 'clear_ridge_return',
      start: 16.0,
      end: 20.0
    }
  ], { loop: true });

  const cameraTrack = DK.createCameraTrack([
    { t: 0.0, x: 0, y: 0, viewW: 1280, viewH: 720, ease: 'smoothstep' },
    { t: 20.0, x: 0, y: 0, viewW: 1280, viewH: 720, ease: 'smoothstep' }
  ]);

  function updateDirectorState(t) {
    state.time = t;
    const angle = t * LOOP_OMEGA;

    // 1. Periodic high-altitude sunbeam shimmer (smooth seamless 20s cycle)
    state.sunBeamIntensity = 0.62 + 0.30 * (0.5 + 0.5 * Math.sin(angle - 0.5)) + 0.08 * Math.sin(angle * 2);

    // 2. Gentle cloud shadow band sweeping left-to-right across Huayna Picchu & Main Plaza
    const sweepU = t / LOOP_DURATION;
    state.cloudShadowX = -260 + sweepU * 1800;
    const edgeFade = smooth01(sweepU * 4.5) * smooth01((1 - sweepU) * 4.5);
    state.cloudShadowAlpha = 0.052 * edgeFade;

    // 3. Subtle valley mist surge cycle rising from left jungle canyon
    state.mistSurge = 0.58 + 0.42 * (0.5 + 0.5 * Math.cos(angle - 0.4));
  }

  function preSeedParticles() {
    if (preSeeded) return;
    preSeeded = true;

    // Pre-seed silver-white canyon gorge mist so t=0 has immediate depth
    for (let i = 0; i < 34; i++) {
      const src = MIST_SOURCES[i % MIST_SOURCES.length];
      _mistOpt.x = src[0];
      _mistOpt.spreadX = src[1];
      _mistOpt.y = src[2] - round(rng() * 18);
      _mistOpt.spreadY = src[3];
      mistWispPool.spawnBurst(_mistOpt);
    }

    // Pre-seed sunlit golden mountain dust motes over terraces & Sacred Plaza
    for (let i = 0; i < 24; i++) {
      sunMotePool.spawnBurst(_moteOpt);
    }

    // Pre-seed subtle sunlit pollen flecks above foreground emerald grass ridge
    for (let i = 0; i < 22; i++) {
      pollenPool.spawnBurst(_pollenOpt);
    }
  }

  world.updateDirector = function (dt, _elapsed, camera) {
    if (!preSeeded) preSeedParticles();
    timeline.step(dt);
    const t = timeline.getTime();
    updateDirectorState(t);
    cameraTrack.apply(t, camera);

    // 1. Emit rising silver-white valley mist wisps from left jungle canyon gorge (x=0..220, y=280..580)
    const mistRate = 10 + state.mistSurge * 10;
    mistAccum += dt * mistRate;
    while (mistAccum >= 1) {
      mistAccum -= 1;
      const src = MIST_SOURCES[Math.floor(rng() * MIST_SOURCES.length)];
      _mistOpt.x = src[0];
      _mistOpt.spreadX = src[1];
      _mistOpt.y = src[2];
      _mistOpt.spreadY = src[3];
      mistWispPool.spawnBurst(_mistOpt);
    }

    // 2. Emit warm shimmering golden mountain dust motes over terraces & Sacred Plaza
    const moteRate = 6 + state.sunBeamIntensity * 9;
    moteAccum += dt * moteRate;
    while (moteAccum >= 1) {
      moteAccum -= 1;
      sunMotePool.spawnBurst(_moteOpt);
    }

    // 3. Emit subtle floating sunlit pollen flecks above foreground emerald grass ridge (x=520..1240, y=540..680)
    const pollenRate = 7 + state.sunBeamIntensity * 7;
    pollenAccum += dt * pollenRate;
    while (pollenAccum >= 1) {
      pollenAccum -= 1;
      pollenPool.spawnBurst(_pollenOpt);
    }

    mistWispPool.step(dt);
    sunMotePool.step(dt);
    pollenPool.step(dt);
  };

  world.disposeDirector = function () {
    timeline.reset();
    mistWispPool.clear();
    sunMotePool.clear();
    pollenPool.clear();
    if (PK && typeof PK.clearAll === 'function') {
      PK.clearAll();
    }
    mistAccum = 0;
    moteAccum = 0;
    pollenAccum = 0;
    preSeeded = false;
    _seed = INITIAL_SEED;
    updateDirectorState(0);
  };

  world.disposeWorld = function () {
    if (world.disposeDirector) world.disposeDirector();
  };

  // Deterministic seek helper for highlight-frame QA
  world._seekDirector = function (t) {
    const wrapped = timeline.seek(t);
    updateDirectorState(wrapped);
  };

  // --- Live Visual Render Helpers (Strict Zero-GC, Integer Pixel Coordinates) ---

  // Helper: draw one soft rounded pixel-stepped horizontal cloud/mist ellipse (Strict Zero-GC)
  function drawRoundedPuff(ctx, cx, cy, rx, ry, colorTop, colorMid, colorBot, alpha, ditherEdge) {
    if (rx < 2 || ry < 2 || alpha <= 0.008) return;
    const stepY = 2;
    const topY = -ry;
    for (let dy = topY; dy <= ry; dy += stepY) {
      const ny = dy / ry;
      const chord = Math.sqrt(Math.max(0, 1 - ny * ny));
      if (chord <= 0.12) continue;

      const halfW = round(rx * chord);
      if (halfW < 2) continue;
      const py = round(cy + dy);
      const px = round(cx - halfW);
      const pw = halfW * 2;

      // Soft vertical taper so top and bottom edges dissolve smoothly
      const edgeFade = ny < -0.55 ? smooth01((ny + 1) / 0.45)
        : (ny > 0.55 ? smooth01((1 - ny) / 0.45) : 1);
      const rowA = alpha * (0.45 + 0.55 * edgeFade);
      if (rowA <= 0.006) continue;

      // Pick cream highlight top / pure white mid / cool pale underside
      if (ny < -0.25) {
        ctx.fillStyle = colorTop;
      } else if (ny > 0.35) {
        ctx.fillStyle = colorBot;
      } else {
        ctx.fillStyle = colorMid;
      }

      ctx.globalAlpha = rowA;
      ctx.fillRect(px, py, pw, stepY);

      // Subtle 16-bit staggered dither fringe at outer left/right tips
      if (ditherEdge && halfW >= 6 && (((py >> 1) & 1) === 0)) {
        ctx.globalAlpha = rowA * 0.45;
        ctx.fillRect(px - 2, py, 2, stepY);
        ctx.fillRect(px + pw, py, 2, stepY);
      }
    }
  }

  function renderCumulusWisps(ctx, t) {
    // Soft, organic, rounded multi-puff 16-bit pixel-dithered clouds across open cerulean sky
    const cycleU = t / LOOP_DURATION;
    for (let i = 0; i < CLOUD_WISPS.length; i++) {
      const wisp = CLOUD_WISPS[i];
      const baseU = wisp[0];
      const baseY = wisp[1];
      const scaleW = wisp[2];
      const scaleH = wisp[3];
      const spd = wisp[4];
      const maxA = wisp[5];

      const u = (baseU + cycleU * spd) % 1;
      const cx = -200 + u * 1680;
      const fade = smooth01(u * 4.5) * smooth01((1 - u) * 4.5);
      const a = maxA * fade;
      if (a <= 0.02) continue;

      const bobY = round(Math.sin(t * LOOP_OMEGA * 2 + i * 1.4) * 1.5);

      // Pass 1: soft feathered outer aura lobes (eliminates hard rectangular silhouettes)
      for (let p = 0; p < 6; p++) {
        const oi = p * 4;
        const lx = cx + PUFF_LOBES[oi] * scaleW;
        const ly = baseY + bobY + PUFF_LOBES[oi + 1] * scaleH;
        const rx = round(PUFF_LOBES[oi + 2] * scaleW) + 5;
        const ry = round(PUFF_LOBES[oi + 3] * scaleH) + 3;
        if (lx + rx < 0 || lx - rx >= 1280) continue;
        drawRoundedPuff(ctx, lx, ly, rx, ry, '#eef7ff', '#dceeff', '#c4dff2', a * 0.22, true);
      }

      // Pass 2: inner sunlit cream-white organic cloud lobes
      for (let p = 0; p < 6; p++) {
        const oi = p * 4;
        const lx = cx + PUFF_LOBES[oi] * scaleW;
        const ly = baseY + bobY + PUFF_LOBES[oi + 1] * scaleH;
        const rx = round(PUFF_LOBES[oi + 2] * scaleW);
        const ry = round(PUFF_LOBES[oi + 3] * scaleH);
        if (lx + rx < 0 || lx - rx >= 1280) continue;
        drawRoundedPuff(ctx, lx, ly, rx, ry, '#fffdf5', '#f6fbff', '#cde4f5', a * 0.42, true);
      }
    }
    ctx.globalAlpha = 1;
  }

  function renderGorgeMistPuffs(ctx, t) {
    // Soft, wide, low-alpha rounded horizontal cloud-mist puffs rising gently
    // from the deep left jungle canyon gorge (x=0..220, y=290..560)
    // Zero tiny opaque white confetti squares!
    const cycleU = t / LOOP_DURATION;
    const surge = 0.72 + 0.28 * state.mistSurge;

    for (let i = 0; i < MIST_PUFF_COUNT; i++) {
      const oi = i * 6;
      const baseX = MIST_PUFFS[oi];
      const baseY = MIST_PUFFS[oi + 1];
      const rx = round(MIST_PUFFS[oi + 2]);
      const ry = round(MIST_PUFFS[oi + 3]);
      const phase = MIST_PUFFS[oi + 4];
      const baseA = MIST_PUFFS[oi + 5];

      // Seamless upward drift & gentle fade-in / fade-out
      const u = (phase + cycleU) % 1;
      const driftFade = smooth01(u * 4.0) * smooth01((1 - u) * 3.5);
      const a = baseA * surge * driftFade;
      if (a <= 0.01) continue;

      const px = baseX + Math.sin(t * LOOP_OMEGA + phase * TWO_PI) * 14 + u * 18;
      const py = baseY - u * 42;
      drawRoundedPuff(ctx, px, py, rx, ry, '#f2f9ff', '#dfeef8', '#c2dceb', a, true);
    }
    ctx.globalAlpha = 1;
  }

  function renderCloudShadowBand(ctx) {
    // Subtle translucent slate-teal cloud shadow band sweeping gently across
    // Huayna Picchu & sunlit emerald terraces (alpha kept very light so emerald stays bright)
    const peakA = state.cloudShadowAlpha;
    if (peakA <= 0.008) return;

    const baseX = state.cloudShadowX;
    const STEP_H = 8;
    const TOP_Y = 180;
    const BOT_Y = 560;
    const bandW = 240;
    const outerW = 320;
    const slant = -0.34;

    ctx.fillStyle = '#1d4252';
    for (let y = TOP_Y; y < BOT_Y; y += STEP_H) {
      const v = (y - TOP_Y) / (BOT_Y - TOP_Y);
      const vertFade = smooth01(v / 0.18) * smooth01((1 - v) / 0.24);
      if (vertFade <= 0.04) continue;

      const xShift = (y - TOP_Y) * slant;
      const ox = round(baseX + xShift - (outerW - bandW) * 0.5);
      const ix = round(baseX + xShift);

      if (ox + outerW < 0 || ox >= 1280) continue;

      // Soft feathered outer shadow edge
      ctx.globalAlpha = peakA * vertFade * 0.42;
      ctx.fillRect(ox, y, outerW, STEP_H);

      // Gentle inner cloud shadow core (total alpha stays <= 0.06)
      ctx.globalAlpha = peakA * vertFade * 0.58;
      ctx.fillRect(ix, y, bandW, STEP_H);
    }

    ctx.globalAlpha = 1;
  }

  function renderSunbeams(ctx, t) {
    // Subtle translucent golden-white high-altitude diagonal sunbeams slanting from
    // upper-left across Huayna Picchu & Andenes terraces (total alpha <= 0.095)
    const intensity = state.sunBeamIntensity;
    if (intensity <= 0.04) return;

    const STEP_H = 6;
    for (let r = 0; r < SUNBEAMS.length; r++) {
      const beam = SUNBEAMS[r];
      const sx = beam[0];
      const sy = beam[1];
      const ex = beam[2];
      const ey = beam[3];
      const startW = beam[4];
      const endW = beam[5];
      const phase = beam[6];
      const weight = beam[7];

      const pulse = 0.84 + 0.16 * Math.sin(t * LOOP_OMEGA * 2 + phase);
      const peakA = 0.072 * intensity * weight * pulse;
      const totalY = ey - sy;
      if (totalY <= STEP_H) continue;

      for (let y = sy; y < ey; y += STEP_H) {
        if (y < 0) continue;
        const u = (y - sy) / totalY;
        const fadeIn = smooth01(u / 0.10);
        const fadeOut = smooth01((1 - u) / 0.36);
        const a = peakA * fadeIn * fadeOut;
        if (a < 0.01) continue;

        const cx = sx + (ex - sx) * u;
        const w = round(startW + (endW - startW) * u);
        const ix = round(cx - w * 0.5);

        // Soft warm golden-white outer beam
        ctx.globalAlpha = a * 0.62;
        ctx.fillStyle = '#fff5cf';
        ctx.fillRect(ix, y, w, STEP_H);

        // Crisp luminous inner ray core
        const coreW = Math.max(4, w >> 1);
        ctx.globalAlpha = a * 0.38;
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(round(cx - coreW * 0.5), y, coreW, STEP_H);
      }
    }

    ctx.globalAlpha = 1;
  }

  function renderAndeanFlutterers(ctx, t) {
    const u = t * LOOP_OMEGA;

    // 1. Iridescent green-gold Andean Hummingbird darting near foreground boulders/wildflowers
    //    Strictly inside x=860..1180, y=560..635
    const hPrevX = 1020 + 112 * Math.sin(u * 2 - 0.04) + 38 * Math.cos(u * 5 - 0.04);
    const hx = round(1020 + 112 * Math.sin(u * 2) + 38 * Math.cos(u * 5));
    const hy = round(598 + 22 * Math.sin(u * 3) + 8 * Math.sin(u * 13));
    const hDir = hx >= round(hPrevX) ? 1 : -1;
    const hWingUp = (Math.floor(t * 26) & 1) === 0;

    // Rapid translucent mint-white wing blur
    ctx.globalAlpha = 0.58;
    ctx.fillStyle = hWingUp ? '#dcfff2' : '#74f0be';
    ctx.fillRect(hx - hDir * 2, hy - (hWingUp ? 3 : 1), 3, 2);
    ctx.fillRect(hx - hDir, hy - (hWingUp ? 4 : 0), 2, 1);
    ctx.globalAlpha = 1;

    // Deep forest tail tip
    ctx.fillStyle = '#0b5e36';
    ctx.fillRect(hx - hDir * 3, hy + 1, 2, 1);
    // Iridescent emerald-green body
    ctx.fillStyle = '#14b866';
    ctx.fillRect(hx - 1, hy, 3, 2);
    // Shimmering golden-lime throat/gorget glint
    ctx.fillStyle = ((Math.floor(t * 7) & 1) === 0) ? '#f2ff66' : '#f5c842';
    ctx.fillRect(hx + (hDir > 0 ? 1 : -1), hy, 1, 1);
    // Slender dark needle beak
    ctx.fillStyle = '#1f2428';
    ctx.fillRect(hx + (hDir > 0 ? 2 : -3), hy, 2, 1);

    // 2. Electric-blue Morpho Butterfly fluttering lazily near left canyon moss edge
    //    Readable 8x6px winged silhouette strictly inside x=300..470, y=455..525
    const bx = round(385 + 62 * Math.sin(u * 2 + 0.7) + 18 * Math.sin(u * 5));
    const by = round(490 + 24 * Math.sin(u * 3 + 0.4) + 8 * Math.cos(u * 11));
    const flapWave = Math.sin(t * LOOP_OMEGA * 56);
    const wingOpen = flapWave > -0.25;

    if (wingOpen) {
      // Spread 8x6px morpho wings: dark navy border, vivid cobalt interior, sky-blue shimmer
      // Upper forewings
      ctx.fillStyle = '#102248';
      ctx.fillRect(bx - 4, by - 3, 4, 3);
      ctx.fillRect(bx + 1, by - 3, 4, 3);
      // Lower hindwings (slightly narrower)
      ctx.fillRect(bx - 3, by, 3, 3);
      ctx.fillRect(bx + 1, by, 3, 3);

      // Bright cobalt-blue interior fill
      ctx.fillStyle = '#1478e8';
      ctx.fillRect(bx - 3, by - 2, 2, 2);
      ctx.fillRect(bx + 2, by - 2, 2, 2);
      ctx.fillRect(bx - 2, by + 1, 1, 1);
      ctx.fillRect(bx + 2, by + 1, 1, 1);

      // Iridescent cyan-blue sheen & tiny white wingtip dots
      ctx.fillStyle = '#3cc4ff';
      ctx.fillRect(bx - 3, by - 2, 1, 1);
      ctx.fillRect(bx + 2, by - 2, 1, 1);
      ctx.fillStyle = '#e8fbff';
      ctx.fillRect(bx - 4, by - 3, 1, 1);
      ctx.fillRect(bx + 4, by - 3, 1, 1);

      // Slender dark thorax & delicate 1px antennae
      ctx.fillStyle = '#181422';
      ctx.fillRect(bx, by - 2, 1, 4);
      ctx.fillRect(bx - 1, by - 3, 1, 1);
      ctx.fillRect(bx + 1, by - 3, 1, 1);
    } else {
      // Mid-flap angled 5x6px silhouette (clearly readable butterfly, never a 2px dot)
      ctx.fillStyle = '#102248';
      ctx.fillRect(bx - 2, by - 3, 5, 4);
      ctx.fillRect(bx - 1, by + 1, 3, 2);
      ctx.fillStyle = '#1478e8';
      ctx.fillRect(bx - 1, by - 2, 3, 2);
      ctx.fillStyle = '#68dfff';
      ctx.fillRect(bx, by - 2, 1, 2);
      ctx.fillStyle = '#181422';
      ctx.fillRect(bx, by, 1, 3);
    }
  }

  world.renderBehindEntities = function (ctx, t) {
    const lt = state.time || t || 0;
    renderCumulusWisps(ctx, lt);
    renderCloudShadowBand(ctx);
    renderGorgeMistPuffs(ctx, lt);
  };

  world.renderAboveEntities = function (ctx, t, _cfg, _math, custom) {
    if (custom) return;
    const lt = state.time || t || 0;
    renderSunbeams(ctx, lt);
    renderAndeanFlutterers(ctx, lt);
    sunMotePool.render(ctx, 0, 0);
    pollenPool.render(ctx, 0, 0);
  };
})(window);

(function(PC){
  'use strict';
  const world=PC.Worlds['machu-picchu'], cfg=world.config;
  const {path,route,rect:r,oval:o,line:l,shade,lamp,tree,awning,rng}=PC.Craft;
  const behind=world.renderBehindEntities;
  world.renderBehindEntities=function(c,t,config,math,atlas){
    if(behind)behind.call(world,c,t,config,math,atlas);
    const spot=PC.DialogueSystem.active?PC.DialogueSystem.landmark.id:'';

    for(let i=0;i<16;i++){
      const k=(i+Math.floor(t*(spot==='canal'?18:6)))%16;
      if(k%3===0)r(c,220+5*i,426+4*i,6,2,'#d9f6ee');
    }
  };
})(window.PixelCity);
