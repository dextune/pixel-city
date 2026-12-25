/* ==========================================================================
   World Pack: Zermatt, Switzerland — effects.js
   20.0s Synchronized DirectorKit Timeline + 4 Zero-GC ParticleKit Pools:
   - Mist parts -> Pink-gold Alpenglow blooms on Matterhorn East Face ->
     Red Gornergrat train climbs diagonal stone viaduct ->
     Hero Alpine Ibex leaps across the right granite chasm with snow & rock bursts!
   - Continuous pools: summit snow plume, train/chimney steam, ibex bursts, snowfall.
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const world = PC.Worlds.zermatt;
  const DK = PC.DirectorKit;
  const PK = PC.ParticleKit;
  const round = Math.round;

  // Deterministic Zero-GC LCG PRNG for reproducible capture & GIF loops
  let _seed = 4478;
  function rng() {
    _seed = (Math.imul(_seed, 1664525) + 1013904223) >>> 0;
    return _seed / 4294967296;
  }

  // Hoisted constant color palettes (Strict Zero-GC!)
  const PLUME_COOL = ['#dce8f5', '#f2f7fc', '#b6cde6'];
  const PLUME_GLOW = ['#ffd6c9', '#ffe8dc', '#f5a998'];
  const STEAM_COLS = ['#f5f8fc', '#dce6f2', '#bcc9d9'];
  const SMOKE_COLS = ['#d4dce8', '#b4bfd0', '#96a2b5'];
  const BURST_SNOW = ['#ffffff', '#e6f0fa', '#c2d7ec'];
  const BURST_ROCK = ['#666b80', '#484c5e', '#9ea2b0'];
  const SNOW_COLS = ['#ffffff', '#e4eef8', '#c8dcf0'];

  const CHIMNEY_POS = [
    [26, 326], [108, 326], [150, 386], [248, 376], [954, 290]
  ];

  // Hoisted constants for zero-GC live animations
  const SKIER_COLS = ['#e8463a', '#2e88d4', '#f2b830', '#38a86b', '#e86fa8'];
  const SKIER_OFFS = [0.0, 0.21, 0.43, 0.64, 0.85];
  const SKATER_COLS = ['#e85a4f', '#ffd87a', '#7ce0ff', '#a8e67e', '#f2a4c8', '#ffffff'];
  const SKATER_RX = [68, 52, 74, 44, 62, 36];
  const SKATER_RY = [16, 13, 18, 11, 14, 10];
  const SKATER_SPD = [0.55, -0.68, 0.44, -0.80, 0.62, -0.52];
  const SKATER_PHS = [0.0, 1.1, 2.4, 3.6, 4.9, 5.8];
  const TREE_BULBS = [
    [278, 524], [269, 536], [286, 538], [260, 550], [278, 552], [295, 550],
    [253, 566], [270, 568], [286, 566], [302, 564], [248, 580], [264, 584],
    [280, 582], [296, 584], [308, 580]
  ];
  const BULB_COLS = ['#ffd87a', '#ff6454', '#7ce0ff', '#fff5d6'];
  const CHAIR_COLS = ['#c9342b', '#2e88d4', '#f2b830', '#2e9e68', '#c9342b', '#2e88d4'];

  // Shared mutable director state read by articulated actors in sprites.js
  const state = world._directorState || (world._directorState = {
    time: 0,
    alpenglow: 0,
    cloudParting: 0,
    trainT: 0,
    trainVisible: true,
    gondolaT: 0.25,
    ibexX: 956,
    ibexY: 538,
    ibexZ: 0,
    ibexDir: 1,
    ibexPose: 0,
    ibexPoseT: 0
  });

  // 4 TypedArray Zero-GC ParticleKit Pools
  const plumePool = PK.createPool(90);
  const steamPool = PK.createPool(70);
  const ibexBurstPool = PK.createPool(80);
  const snowPool = PK.createPool(110);

  let plumeAccum = 0;
  let steamAccum = 0;
  let snowAccum = 0;
  let preSeeded = false;

  // Reusable burst options objects (Strict Zero-GC)
  const _plumeOpt = {
    count: 1, x: 648, y: 56, spreadX: 6, spreadY: 4,
    speedMin: 28, speedMax: 52, angleMin: -0.22, angleMax: 0.14,
    vxBias: 18, vyBias: -4, gravity: 6, drag: 0.45,
    lifeMin: 1.4, lifeMax: 2.6, sizeMin: 2, sizeMax: 4,
    colors: PLUME_COOL, rng: rng
  };
  const _trainSteamOpt = {
    count: 1, x: 400, y: 360, spreadX: 4, spreadY: 2,
    speedMin: 8, speedMax: 16, angleMin: -1.85, angleMax: -1.15,
    vxBias: 8, vyBias: -14, gravity: -8, drag: 0.65,
    lifeMin: 0.9, lifeMax: 1.6, sizeMin: 3, sizeMax: 5,
    colors: STEAM_COLS, rng: rng
  };
  const _chimneyOpt = {
    count: 1, x: 0, y: 0, spreadX: 2, spreadY: 1,
    speedMin: 6, speedMax: 12, angleMin: -1.75, angleMax: -1.25,
    vxBias: 6, vyBias: -10, gravity: -5, drag: 0.5,
    lifeMin: 1.5, lifeMax: 2.6, sizeMin: 2, sizeMax: 4,
    colors: SMOKE_COLS, rng: rng
  };
  const _burstSnowOpt = {
    count: 18, x: 956, y: 538, spreadX: 14, spreadY: 4,
    speedMin: 26, speedMax: 74, angleMin: -2.6, angleMax: -0.5,
    vxBias: 0, vyBias: -12, gravity: 155, drag: 1.2,
    lifeMin: 0.45, lifeMax: 0.95, sizeMin: 2, sizeMax: 3,
    colors: BURST_SNOW, rng: rng
  };
  const _burstRockOpt = {
    count: 8, x: 956, y: 538, spreadX: 10, spreadY: 3,
    speedMin: 22, speedMax: 62, angleMin: -2.4, angleMax: -0.7,
    vxBias: 0, vyBias: -8, gravity: 210, drag: 0.6,
    lifeMin: 0.4, lifeMax: 0.85, sizeMin: 2, sizeMax: 3,
    colors: BURST_ROCK, rng: rng
  };
  const _snowOpt = {
    count: 1, x: 0, y: -4, spreadX: 1320, spreadY: 2,
    speedMin: 14, speedMax: 28, angleMin: 1.45, angleMax: 1.95,
    vxBias: -8, vyBias: 18, gravity: 0, drag: 0,
    lifeMin: 4.5, lifeMax: 8.5, sizeMin: 1, sizeMax: 2,
    colors: SNOW_COLS, rng: rng
  };

  function spawnIbexBurst(x, y, vxPush) {
    _burstSnowOpt.x = x;
    _burstSnowOpt.y = y;
    _burstSnowOpt.vxBias = vxPush;
    ibexBurstPool.spawnBurst(_burstSnowOpt);

    _burstRockOpt.x = x;
    _burstRockOpt.y = y;
    _burstRockOpt.vxBias = vxPush * 0.7;
    ibexBurstPool.spawnBurst(_burstRockOpt);
  }

  function cueLaunchRight() { spawnIbexBurst(956, 538, -28); }
  function cueLandRight() { spawnIbexBurst(1128, 492, 22); }
  function cueLaunchLeft() { spawnIbexBurst(1128, 492, 26); }
  function cueLandLeft() { spawnIbexBurst(956, 538, -22); }

  // 20.0-second DirectorKit Timeline matching README 20s GIF loop seamlessly!
  const timeline = DK.createTimeline(20.0, [
    { id: 'mist_parting', start: 0.0, end: 5.0 },
    {
      id: 'alpenglow_climax',
      start: 5.0,
      end: 12.0,
      cues: [
        { at: 7.0, id: 'ibex_launch_right', fn: cueLaunchRight },
        { at: 8.4, id: 'ibex_land_right', fn: cueLandRight }
      ]
    },
    {
      id: 'return_leap',
      start: 12.0,
      end: 16.5,
      cues: [
        { at: 13.0, id: 'ibex_launch_left', fn: cueLaunchLeft },
        { at: 14.3, id: 'ibex_land_left', fn: cueLandLeft }
      ]
    },
    { id: 'twilight_settle', start: 16.5, end: 20.0 }
  ], { loop: true });

  // Keeps camera crisply framed on the full 1280x720 alpine tableau
  const cameraTrack = DK.createCameraTrack([
    { t: 0.0, x: 0, y: 0, viewW: 1280, viewH: 720, ease: 'smoothstep' },
    { t: 20.0, x: 0, y: 0, viewW: 1280, viewH: 720, ease: 'smoothstep' }
  ]);

  function smooth01(x) {
    const t = x < 0 ? 0 : (x > 1 ? 1 : x);
    return t * t * (3 - 2 * t);
  }

  function updateDirectorState(t) {
    state.time = t;

    // 1. Valley cloud parting (clouds drift aside as Alpenglow arrives)
    if (t < 5.5) state.cloudParting = smooth01(t / 5.5);
    else if (t < 13.5) state.cloudParting = 1.0;
    else state.cloudParting = 1.0 - smooth01((t - 13.5) / 6.5);

    // 2. Luminous pink-gold Alpenglow sweeping across Matterhorn East Face
    if (t < 4.5) state.alpenglow = 0;
    else if (t < 7.2) state.alpenglow = smooth01((t - 4.5) / 2.7);
    else if (t < 11.2) state.alpenglow = 1.0;
    else if (t < 16.5) state.alpenglow = 1.0 - smooth01((t - 11.2) / 5.3);
    else state.alpenglow = 0;

    // 3. Red Gornergrat Train climbs steadily across the diagonal viaduct (t=3.5..12.8s)
    if (t >= 3.2 && t <= 13.0) {
      state.trainVisible = true;
      state.trainT = (t - 3.2) / 9.8;
    } else {
      state.trainVisible = false;
      state.trainT = 0;
    }

    // 4. High Swiss Glacier Gondola glides smoothly back & forth across the 20s cycle
    state.gondolaT = 0.5 - 0.5 * Math.cos((t / 20.0) * Math.PI * 2 + 0.8);

    // 5. Synchronized Hero Alpine Ibex leap choreography across the open chasm!
    if (t < 6.4) {
      state.ibexX = 956; state.ibexY = 538; state.ibexZ = 0;
      state.ibexDir = 1; state.ibexPose = 0; state.ibexPoseT = 0;
    } else if (t < 7.0) {
      state.ibexX = 956; state.ibexY = 538; state.ibexZ = 0;
      state.ibexDir = 1; state.ibexPose = 1; state.ibexPoseT = (t - 6.4) / 0.6;
    } else if (t < 8.4) {
      const u = (t - 7.0) / 1.4;
      state.ibexX = 956 + (1128 - 956) * u;
      state.ibexY = 538 + (492 - 538) * u;
      state.ibexZ = 4 * 58 * u * (1 - u); // dramatic 58px parabolic apex over chasm!
      state.ibexDir = 1;
      if (u < 0.34) { state.ibexPose = 2; state.ibexPoseT = u / 0.34; }
      else if (u < 0.70) { state.ibexPose = 3; state.ibexPoseT = (u - 0.34) / 0.36; }
      else { state.ibexPose = 4; state.ibexPoseT = (u - 0.70) / 0.30; }
    } else if (t < 9.0) {
      state.ibexX = 1128; state.ibexY = 492; state.ibexZ = 0;
      state.ibexDir = 1; state.ibexPose = 5; state.ibexPoseT = (t - 8.4) / 0.6;
    } else if (t < 12.4) {
      state.ibexX = 1128; state.ibexY = 492; state.ibexZ = 0;
      state.ibexDir = -1; state.ibexPose = 0; state.ibexPoseT = 0;
    } else if (t < 13.0) {
      state.ibexX = 1128; state.ibexY = 492; state.ibexZ = 0;
      state.ibexDir = -1; state.ibexPose = 1; state.ibexPoseT = (t - 12.4) / 0.6;
    } else if (t < 14.3) {
      const u = (t - 13.0) / 1.3;
      state.ibexX = 1128 + (956 - 1128) * u;
      state.ibexY = 492 + (538 - 492) * u;
      state.ibexZ = 4 * 54 * u * (1 - u);
      state.ibexDir = -1;
      if (u < 0.34) { state.ibexPose = 2; state.ibexPoseT = u / 0.34; }
      else if (u < 0.70) { state.ibexPose = 3; state.ibexPoseT = (u - 0.34) / 0.36; }
      else { state.ibexPose = 4; state.ibexPoseT = (u - 0.70) / 0.30; }
    } else if (t < 14.9) {
      state.ibexX = 956; state.ibexY = 538; state.ibexZ = 0;
      state.ibexDir = -1; state.ibexPose = 5; state.ibexPoseT = (t - 14.3) / 0.6;
    } else {
      state.ibexX = 956; state.ibexY = 538; state.ibexZ = 0;
      state.ibexDir = 1; state.ibexPose = 0; state.ibexPoseT = 0;
    }
  }

  function preSeedSnow() {
    if (preSeeded) return;
    preSeeded = true;
    for (let i = 0; i < 65; i++) {
      _snowOpt.x = 640;
      _snowOpt.y = round(rng() * 700);
      snowPool.spawnBurst(_snowOpt);
    }
    _snowOpt.y = -4;
  }

  world.updateDirector = function (dt, _elapsed, camera) {
    if (!preSeeded) preSeedSnow();
    timeline.step(dt);
    const t = timeline.getTime();
    updateDirectorState(t);
    cameraTrack.apply(t, camera);

    // 1. Emit summit snow plume (tints rose-gold during Alpenglow)
    plumeAccum += dt * 26;
    _plumeOpt.colors = state.alpenglow > 0.35 ? PLUME_GLOW : PLUME_COOL;
    while (plumeAccum >= 1) {
      plumeAccum -= 1;
      plumePool.spawnBurst(_plumeOpt);
    }

    // 2. Emit Gornergrat train steam & chalet chimney smoke
    steamAccum += dt * 12;
    while (steamAccum >= 1) {
      steamAccum -= 1;
      if (state.trainVisible) {
        const v = PC.ZermattPasses && PC.ZermattPasses.VIADUCT;
        const x0 = v ? v.x0 : 274;
        const y0 = v ? v.y0 : 432;
        const x1 = v ? v.x1 : 912;
        const y1 = v ? v.y1 : 326;
        const tx = x0 - 72 + (x1 - x0 + 144) * state.trainT;
        if (tx > 282 && tx < 896) {
          _trainSteamOpt.x = tx + 24;
          _trainSteamOpt.y = y0 + (y1 - y0) * ((tx - x0) / (x1 - x0)) - 18;
          steamPool.spawnBurst(_trainSteamOpt);
        }
      }
      const ch = CHIMNEY_POS[Math.floor(t * 10 + rng() * 5) % CHIMNEY_POS.length];
      _chimneyOpt.x = ch[0];
      _chimneyOpt.y = ch[1];
      steamPool.spawnBurst(_chimneyOpt);
    }

    // 3. Emit gentle alpine snowfall
    snowAccum += dt * 14;
    while (snowAccum >= 1) {
      snowAccum -= 1;
      _snowOpt.x = 640;
      _snowOpt.y = -4;
      snowPool.spawnBurst(_snowOpt);
    }

    plumePool.step(dt);
    steamPool.step(dt);
    ibexBurstPool.step(dt);
    snowPool.step(dt);
  };

  world.disposeDirector = function () {
    timeline.reset();
    plumePool.clear();
    steamPool.clear();
    ibexBurstPool.clear();
    snowPool.clear();
    plumeAccum = 0;
    steamAccum = 0;
    snowAccum = 0;
    preSeeded = false;
    _seed = 4478;
  };

  // Expose timeline jump helper for deterministic highlight frame QA
  world._seekDirector = function (t) {
    timeline.seek(t);
    updateDirectorState(t);
  };

  // --- Render Helpers (Strict Zero-GC!) ---

  function renderAlpenglow(ctx) {
    const glow = state.alpenglow;
    if (glow <= 0.01) return;
    const passes = PC.ZermattPasses;
    if (!passes || !passes.eastRows || passes.eastCount <= 0) return;

    const rows = passes.eastRows;
    const count = passes.eastCount;

    // Rose-gold sunlit Alpenglow blooming across the Matterhorn East Face
    ctx.fillStyle = '#ff9885';
    for (let i = 0; i < count; i++) {
      const y = rows[i * 3];
      const x0 = rows[i * 3 + 1];
      const x1 = rows[i * 3 + 2];
      const heightFade = 1 - (y - 52) / 390;
      ctx.globalAlpha = glow * (0.20 + heightFade * 0.34);
      ctx.fillRect(x0, y, x1 - x0, 2);
    }
    // Crisp warm peach crest highlight along the upper sunlit shoulder
    ctx.fillStyle = '#ffe0b8';
    for (let i = 0; i < Math.min(count, 96); i++) {
      const y = rows[i * 3];
      const x0 = rows[i * 3 + 1];
      const x1 = rows[i * 3 + 2];
      const w = Math.max(2, Math.min(28, round((x1 - x0) * 0.38)));
      ctx.globalAlpha = glow * (0.28 * (1 - i / 110));
      ctx.fillRect(x1 - w, y, w, 2);
    }
    ctx.globalAlpha = 1;
  }

  function drawCloudWisp(ctx, cx, cy, w, colBody, colTop) {
    // Organic 3-tier pixel cloud silhouette (no boxy rectangles!)
    ctx.fillStyle = colBody;
    ctx.fillRect(cx - (w >> 1), cy + 6, w, 10);
    ctx.fillRect(cx - Math.round(w * 0.42), cy + 2, Math.round(w * 0.84), 6);
    ctx.fillRect(cx - Math.round(w * 0.28), cy - 4, Math.round(w * 0.56), 8);
    ctx.fillRect(cx - Math.round(w * 0.14), cy - 8, Math.round(w * 0.28), 6);
    ctx.fillStyle = colTop;
    ctx.fillRect(cx - Math.round(w * 0.38), cy + 2, Math.round(w * 0.76), 3);
    ctx.fillRect(cx - Math.round(w * 0.22), cy - 4, Math.round(w * 0.44), 3);
  }

  function renderPartingClouds(ctx) {
    const remain = 1 - state.cloudParting;
    if (remain <= 0.02) return;
    const drift = state.cloudParting * 155;
    ctx.globalAlpha = remain * 0.52;
    drawCloudWisp(ctx, round(545 - drift), 214, 186, '#cfdceb', '#f5f9fd');
    drawCloudWisp(ctx, round(725 + drift), 236, 206, '#cfdceb', '#f5f9fd');
    ctx.globalAlpha = 1;
  }

  function renderGorgeStreamGlints(ctx, t) {
    for (let i = 0; i < 16; i++) {
      const phase = Math.sin(t * 2.8 + i * 1.1);
      if (phase < 0.35) continue;
      const y = 516 + i * 11;
      const cx = 652 + round(Math.sin(y * 0.042) * 18);
      ctx.globalAlpha = phase * 0.65;
      ctx.fillStyle = (i & 1) ? '#d6f5ff' : '#8ed6f0';
      ctx.fillRect(cx - 4 + round(phase * 3), y, 6 + round(phase * 4), 2);
    }
    ctx.globalAlpha = 1;
  }

  function renderSkyTraffic(ctx, t) {
    // 1. Red-and-white AIR ZERMATT alpine rescue helicopter cruising across twilight sky
    const heliCycle = (t * 0.055) % 1;
    const hx = round(1360 - heliCycle * 1480);
    const hy = round(92 + Math.sin(t * 1.4) * 5);
    if (hx > -60 && hx < 1340) {
      // Spinning main & tail rotors (2-frame crisp pixel alternation)
      const rWide = (Math.floor(t * 24) & 1) === 0 ? 22 : 12;
      ctx.fillStyle = '#dce8f5';
      ctx.fillRect(hx - rWide, hy - 7, rWide * 2, 2);
      ctx.fillRect(hx - 1, hy - 6, 2, 4);
      // Tail boom & white stabilizer fin
      ctx.fillStyle = '#161b2e';
      ctx.fillRect(hx + 10, hy - 2, 20, 5);
      ctx.fillStyle = '#c9342b';
      ctx.fillRect(hx + 11, hy - 1, 18, 3);
      ctx.fillRect(hx + 27, hy - 6, 4, 8);
      // Tail rotor tick
      ctx.fillStyle = '#eef5fc';
      if ((Math.floor(t * 24) & 1) === 0) ctx.fillRect(hx + 30, hy - 7, 2, 9);
      else ctx.fillRect(hx + 27, hy - 3, 7, 2);
      // Rescue cabin fuselage + glowing cockpit + skids
      ctx.fillStyle = '#161b2e';
      ctx.fillRect(hx - 13, hy - 3, 24, 11);
      ctx.fillStyle = '#c9342b';
      ctx.fillRect(hx - 12, hy - 2, 22, 9);
      ctx.fillStyle = '#f5f8fc';
      ctx.fillRect(hx - 12, hy + 2, 22, 3);
      ctx.fillStyle = '#ffd87a';
      ctx.fillRect(hx - 11, hy - 1, 7, 4);
      ctx.fillStyle = '#242c3e';
      ctx.fillRect(hx - 12, hy + 9, 20, 2);
      ctx.fillRect(hx - 8, hy + 7, 2, 3);
      ctx.fillRect(hx + 4, hy + 7, 2, 3);
      // Blinking rescue beacon strobe
      if ((Math.floor(t * 6) & 1) === 0) {
        ctx.fillStyle = '#ff6854';
        ctx.fillRect(hx + 27, hy - 9, 3, 3);
      }
    }

    // 2. Two colorful alpine paragliders soaring peacefully across Matterhorn flanks
    for (let i = 0; i < 2; i++) {
      const pu = (t * (0.028 + i * 0.008) + i * 0.48) % 1;
      const px = i === 0 ? round(120 + pu * 1020) : round(1120 - pu * 960);
      const py = round(142 + i * 28 + Math.sin(t * 1.1 + i * 2.1) * 9);
      ctx.fillStyle = i === 0 ? '#e85a4f' : '#3ec7e0';
      ctx.fillRect(px - 10, py, 20, 4);
      ctx.fillStyle = i === 0 ? '#ffe082' : '#f5f9fd';
      ctx.fillRect(px - 6, py - 2, 12, 3);
      ctx.fillStyle = '#1b2236';
      ctx.fillRect(px - 7, py + 4, 1, 6);
      ctx.fillRect(px + 6, py + 4, 1, 6);
      ctx.fillRect(px - 2, py + 9, 4, 4);
    }

    // 3. Three circling alpine choughs riding summit thermals
    const flap = (Math.floor(t * 8) & 1) === 0 ? 1 : -1;
    ctx.fillStyle = '#1b2236';
    for (let i = 0; i < 3; i++) {
      const ang = t * (0.65 + i * 0.14) + i * 2.2;
      const bx = round(730 + Math.cos(ang) * (58 + i * 24));
      const by = round(128 + i * 18 + Math.sin(ang * 2) * 8);
      ctx.fillRect(bx, by, 2, 2);
      ctx.fillRect(bx - 3, by - flap, 3, 1);
      ctx.fillRect(bx + 2, by - flap, 3, 1);
    }
  }

  function renderChairlift(ctx, t) {
    const ch = PC.ZermattPasses && PC.ZermattPasses.CHAIRLIFT;
    if (!ch) return;
    const dx = ch.bx - ch.ax;
    const dy = ch.by - ch.ay;
    for (let i = 0; i < 6; i++) {
      const u = (i / 6 + t * 0.045) % 1;
      const cx = round(ch.ax + dx * u);
      const cy = round(ch.ay + dy * u - 10);
      // Hanger arm + tiny suspended ski chair + seated skier jacket
      ctx.fillStyle = '#242c3e';
      ctx.fillRect(cx, cy, 2, 9);
      ctx.fillRect(cx - 4, cy + 8, 10, 3);
      ctx.fillStyle = CHAIR_COLS[i];
      ctx.fillRect(cx - 2, cy + 4, 5, 5);
      ctx.fillStyle = '#f2ccb0';
      ctx.fillRect(cx - 1, cy + 2, 3, 2);
      // Tiny dangling skis
      ctx.fillStyle = '#dce8f5';
      ctx.fillRect(cx - 5, cy + 11, 10, 1);
    }
  }

  function renderSkiPisteSkiers(ctx, t) {
    // 5 animated skiers carving S-turns strictly inside the open valley run (clear of station roof!)
    ctx.save();
    ctx.beginPath();
    ctx.rect(450, 420, 146, 134);
    ctx.clip();
    for (let i = 0; i < 5; i++) {
      const u = (t * (0.11 + (i & 1) * 0.03) + SKIER_OFFS[i]) % 1;
      const sx = round(458 + u * 126 + Math.sin(u * Math.PI * 4 + i) * 12);
      const sy = round(436 + u * 102);
      ctx.fillStyle = '#f5f9fd';
      ctx.fillRect(sx - 6, sy + 4, 4, 2);
      ctx.fillRect(sx - 9, sy + 2, 3, 2);
      ctx.fillStyle = '#1b2236';
      ctx.fillRect(sx - 4, sy + 6, 9, 2);
      ctx.fillStyle = SKIER_COLS[i];
      ctx.fillRect(sx - 2, sy, 5, 6);
      ctx.fillStyle = '#242c3e';
      ctx.fillRect(sx - 1, sy - 3, 3, 3);
    }
    ctx.restore();
  }

  function renderValleyIceRink(ctx, t) {
    // 6 graceful figure skaters looping around the frozen alpine rink (x=586..776, y=502..538)
    for (let i = 0; i < 6; i++) {
      const a = t * SKATER_SPD[i] + SKATER_PHS[i];
      const sx = round(680 + Math.cos(a) * SKATER_RX[i]);
      const sy = round(520 + Math.sin(a) * SKATER_RY[i]);
      // Ice skate blade gleam
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(sx - 2, sy + 6, 5, 1);
      // Skater coat & knit hat
      ctx.fillStyle = SKATER_COLS[i];
      ctx.fillRect(sx - 2, sy, 4, 6);
      ctx.fillStyle = '#242c3e';
      ctx.fillRect(sx - 1, sy - 3, 3, 3);
    }
    // Twinkling golden rink perimeter bulbs
    for (let i = 0; i < 7; i++) {
      const bx = 584 + i * 32;
      ctx.fillStyle = ((Math.floor(t * 4) + i) & 1) === 0 ? '#fff5c2' : '#ffaa4a';
      ctx.fillRect(bx, 472, 2, 2);
    }
  }

  function renderWaterfallAndSignals(ctx, t) {
    // 1. Live cascading Vispa glacial waterfall streaks under Arch 5
    for (let i = 0; i < 10; i++) {
      const fy = 438 + ((Math.floor(t * 52 + i * 17)) % 96);
      const fx = 816 + (i % 5) * 6;
      ctx.fillStyle = (i & 1) === 0 ? '#ffffff' : '#c8f2ff';
      ctx.fillRect(fx, fy, 3, 9);
    }
    // Frothy base mist pulse
    const mistP = Math.floor(t * 8) & 1;
    ctx.fillStyle = '#e8f9ff';
    ctx.fillRect(812 - mistP * 2, 536, 42 + mistP * 4, 4);

    // 2. Twin viaduct tunnel railway signal lamps (green when train crosses, red otherwise)
    const v = PC.ZermattPasses && PC.ZermattPasses.VIADUCT;
    const x0 = v ? v.x0 : 274;
    const y0 = v ? v.y0 : 432;
    const x1 = v ? v.x1 : 912;
    const y1 = v ? v.y1 : 326;
    const sigCol = state.trainVisible ? '#4be37a' : '#ff5a4f';
    ctx.fillStyle = sigCol;
    ctx.fillRect(x0 + 11, y0 - (state.trainVisible ? 32 : 37), 3, 3);
    ctx.fillRect(x1 - 14, y1 - (state.trainVisible ? 32 : 37), 3, 3);
  }

  function renderVillageStreetTraffic(ctx, t) {
    // 1. Iconic Swiss red-and-cream electric e-BUS gliding east->west along y=684
    // Smooth 2.2s boarding pause centered at bus shelter x=320 across 20s loop
    const cycle = t % 20;
    let bx = -120;
    if (cycle < 7.2) {
      const u = cycle / 7.2;
      bx = round(920 - u * (920 - 320));
    } else if (cycle < 9.4) {
      bx = 320;
    } else if (cycle < 14.5) {
      const u = (cycle - 9.4) / 5.1;
      bx = round(320 - u * 440);
    }
    if (bx > -70 && bx < 890) {
      const by = 676;
      // Clip cleanly at the village curb edge (x=870)
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 670, 872, 50);
      ctx.clip();
      // Ground shadow
      ctx.globalAlpha = 0.45;
      ctx.fillStyle = '#161b2e';
      ctx.fillRect(bx - 2, by + 20, 56, 5);
      ctx.globalAlpha = 1;
      // Rooftop ski rack box
      ctx.fillStyle = '#242c3e';
      ctx.fillRect(bx + 12, by - 4, 28, 4);
      ctx.fillStyle = '#dce8f5';
      ctx.fillRect(bx + 14, by - 3, 24, 2);
      // Boxy Swiss e-BUS body (crimson + warm cream stripe)
      ctx.fillStyle = '#161b2e';
      ctx.fillRect(bx, by, 52, 22);
      ctx.fillStyle = '#c9342b';
      ctx.fillRect(bx + 1, by + 1, 50, 20);
      ctx.fillStyle = '#f5eee4';
      ctx.fillRect(bx + 1, by + 12, 50, 5);
      // Warm lit panoramic passenger windows
      ctx.fillStyle = '#ffd87a';
      for (let w = 0; w < 4; w++) {
        ctx.fillRect(bx + 4 + w * 11, by + 4, 8, 7);
      }
      ctx.fillStyle = '#fff5d6';
      ctx.fillRect(bx + 4, by + 5, 8, 2);
      // Headlight beam projecting left
      ctx.globalAlpha = 0.25;
      ctx.fillStyle = '#fff2b0';
      ctx.fillRect(bx - 24, by + 12, 24, 7);
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#fff9d6';
      ctx.fillRect(bx, by + 14, 3, 3);
      // Wheels
      ctx.fillStyle = '#1b2030';
      ctx.fillRect(bx + 8, by + 19, 8, 5);
      ctx.fillRect(bx + 36, by + 19, 8, 5);
      ctx.restore();
    }

    // 2. Classic green-and-gold Horse-Drawn Alpine Carriage gliding west->east along y=694
    const cCycle = (t + 5.0) % 20;
    const cx = round(-110 + (cCycle / 20) * 1060);
    if (cx > -90 && cx < 880) {
      const cy = 686;
      const trot = (Math.floor(t * 7) & 1) === 0 ? 1 : -1;
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 670, 872, 50);
      ctx.clip();
      // Carriage body + snow-dusted canopy
      ctx.fillStyle = '#161b2e';
      ctx.fillRect(cx, cy, 34, 18);
      ctx.fillStyle = '#2b5442';
      ctx.fillRect(cx + 1, cy + 1, 32, 16);
      ctx.fillStyle = '#e8c45f';
      ctx.fillRect(cx + 1, cy + 10, 32, 2);
      ctx.fillStyle = '#eef5fc';
      ctx.fillRect(cx - 1, cy - 2, 36, 3);
      ctx.fillStyle = '#ffd87a';
      ctx.fillRect(cx + 10, cy + 4, 12, 6);
      ctx.fillRect(cx + 32, cy + 6, 3, 3); // warm carriage lantern
      // Spoked wheels
      ctx.fillStyle = '#3d281f';
      ctx.fillRect(cx + 4, cy + 15, 7, 7);
      ctx.fillRect(cx + 22, cy + 15, 7, 7);
      // Harness + trotting alpine horse
      ctx.fillStyle = '#4a3228';
      ctx.fillRect(cx + 34, cy + 11, 10, 2);
      ctx.fillStyle = '#6e452c';
      ctx.fillRect(cx + 42, cy + 6, 14, 8);
      ctx.fillRect(cx + 53, cy + 2, 5, 7);
      ctx.fillRect(cx + 56, cy + 3, 4, 3);
      // Alternating animated trotting legs
      ctx.fillStyle = '#3d281f';
      ctx.fillRect(cx + 43 + trot, cy + 14, 2, 7);
      ctx.fillRect(cx + 52 - trot, cy + 14, 2, 7);
      ctx.restore();
    }
  }

  function renderFestiveLights(ctx, t) {
    // Twinkling plaza Christmas Tree ornaments & golden star pulse around (278, 520..594)
    const phase = Math.floor(t * 4);
    for (let i = 0; i < TREE_BULBS.length; i++) {
      const b = TREE_BULBS[i];
      if (((phase + i) % 3) === 0) continue;
      ctx.fillStyle = BULB_COLS[(phase + i) & 3];
      ctx.fillRect(b[0] - 1, b[1] - 1, 3, 3);
    }
    // Star pulse on tree crown (winterTree at 278,604, height 112 -> star ~498)
    ctx.globalAlpha = 0.45 + 0.35 * Math.sin(t * 5);
    ctx.fillStyle = '#ffe899';
    ctx.fillRect(274, 494, 8, 8);
    ctx.globalAlpha = 1;

    // Warm string-light garland twinkling over chalet terrace & market square
    for (let i = 0; i < 8; i++) {
      const gx = 136 + i * 12;
      const gy = round(446 + Math.sin((i / 7) * Math.PI) * 8);
      ctx.fillStyle = ((phase + i) & 1) === 0 ? '#ffd87a' : '#ffae54';
      ctx.fillRect(gx, gy, 2, 2);
    }
  }

  world.renderBehindEntities = function (ctx, t) {
    const dialogue = global.PixelCity.DialogueSystem;
    const visit = dialogue.active && dialogue.landmark ? dialogue.landmark.id : '';
    renderAlpenglow(ctx);
    renderPartingClouds(ctx);
    renderSkyTraffic(ctx, t);
    renderChairlift(ctx, t);
    renderSkiPisteSkiers(ctx, t);
    renderValleyIceRink(ctx, t);
    renderWaterfallAndSignals(ctx, t);
    plumePool.render(ctx, 0, 0);
    renderGorgeStreamGlints(ctx, t);

    if(visit==='alpine_ibex_crag'||visit==='gorge_viaduct'){
      for(let j=0;j<11;j++){
        const x=862+j*25, y=round(626-9*j/10+17*Math.sin(j*Math.PI/10));
        ctx.fillStyle=(j+Math.floor(t*6))%3?'#f9a050':'#fff9cd';
        ctx.fillRect(x-2,y-36,5,5);
        ctx.fillRect(x-4,y-34,9,1);
      }
    }

  };

  world.renderAboveEntities = function (ctx, t, _cfg, _math, custom) {
    if (custom) return;
    renderFestiveLights(ctx, t);
    steamPool.render(ctx, 0, 0);
    ibexBurstPool.render(ctx, 0, 0);
    renderVillageStreetTraffic(ctx, t);
    snowPool.render(ctx, 0, 0);
  };
})(window);
