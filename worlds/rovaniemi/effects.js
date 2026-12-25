/* ==========================================================================
   World Pack: Rovaniemi, Finland — effects.js (Round 2 Refined)
   Santa Claus Village & Arctic Circle Aurora Night
   20.0s Synchronized DirectorKit Timeline + 4 Zero-GC ParticleKit Pools:
   - Village twilight -> Aurora Borealis surges to dazzling emerald/violet climax ->
     Santa's Reindeer Sleigh takes off across the clear polar sky above the fell
     ridge & ski jump -> Smooth touchdown on the open foreground snow lane.
   - Continuous pools: snowfall, chimney hearth smoke & campfire embers,
     sleigh stardust trail, takeoff/touchdown bursts.
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const world = PC.Worlds.rovaniemi;
  const DK = PC.DirectorKit;
  const PK = PC.ParticleKit;
  const round = Math.round;

  // Deterministic Zero-GC LCG PRNG for reproducible capture & GIF loops
  const INITIAL_SEED = 6633;
  let _seed = INITIAL_SEED;
  function rng() {
    _seed = (Math.imul(_seed, 1664525) + 1013904223) >>> 0;
    return _seed / 4294967296;
  }

  function smooth01(x) {
    const t = x < 0 ? 0 : (x > 1 ? 1 : x);
    return t * t * (3 - 2 * t);
  }

  // Hoisted constant color palettes (Strict Zero-GC!)
  const SNOW_COLS = ['#ffffff', '#e4f2ff', '#c2dff8', '#d4ecff'];
  const SMOKE_COLS = ['#d6dfed', '#b4c0d4', '#8f9eb8'];
  const EMBER_COLS = ['#ffaa3b', '#ff6d2e', '#ffe07a'];
  const STARDUST_COLS = ['#ffe882', '#7ef4ff', '#fff8e0', '#ffd052'];
  const BURST_GOLD_COLS = ['#ffe87a', '#fff7d6', '#ffb845', '#7ef4ff'];
  const BURST_SNOW_COLS = ['#ffffff', '#dff2ff', '#b5e6ff'];
  const BULB_COLS = ['#ff5a4f', '#ffd86b', '#52e5ff', '#62f5a0', '#ff8cd8', '#fff4d4'];

  // Exact chimney tops: SANTA POST, ROOSEVELT, SAMI KOTA cupola, SALMON smokehouse
  const CHIMNEY_POS = [
    [41, 292],
    [801, 322],
    [954, 314],
    [1022, 354]
  ];

  // Exact FAR_FELL_PTS from backdrop-pass1.js scaled x2 to 1280x720 space
  const FAR_FELL_1280 = [
    [0, 172], [92, 154], [192, 142], [300, 162],
    [412, 178], [536, 168], [660, 188], [788, 176],
    [904, 158], [1032, 166], [1152, 146], [1280, 156]
  ];

  // Precomputed per-4px-column ceiling so Aurora NEVER draws over fells or ski-jump tower
  const AURORA_COLS = 320;
  const AURORA_MAX_Y = new Int16Array(AURORA_COLS);
  (function initAuroraCeiling() {
    for (let i = 0; i < AURORA_COLS; i++) {
      const x = i * 4;
      let y = 156;
      for (let k = 0; k < FAR_FELL_1280.length - 1; k++) {
        const a = FAR_FELL_1280[k];
        const b = FAR_FELL_1280[k + 1];
        if (x >= a[0] && x <= b[0]) {
          const u = (x - a[0]) / (b[0] - a[0]);
          y = a[1] + (b[1] - a[1]) * u;
          break;
        }
      }
      // 10px safety margin above distant fbm ridge noise
      let maxY = Math.floor(y - 10);
      // Keep clear above Ounasvaara ski-jump tower peak (x=200..280, topY=146)
      if (x >= 196 && x <= 284) {
        const dist = Math.abs(x - 240);
        const towerClear = dist < 24 ? 132 : Math.round(132 + ((dist - 24) / 20) * 18);
        if (towerClear < maxY) maxY = towerClear;
      }
      AURORA_MAX_Y[i] = Math.max(84, maxY);
    }
  })();

  // Exact Arctic Circle pillars & catenary cables from backdrop-pass3.js
  const PILLARS = [
    [340, 448],
    [472, 470],
    [604, 492],
    [736, 514],
    [868, 534]
  ];
  const BULBS_PER_SPAN = 5;
  const CABLE_BULB_COUNT = (PILLARS.length - 1) * BULBS_PER_SPAN;
  const CABLE_BULB_X = new Int16Array(CABLE_BULB_COUNT);
  const CABLE_BULB_Y = new Int16Array(CABLE_BULB_COUNT);
  (function initCatenaryBulbs() {
    let idx = 0;
    for (let p = 0; p < PILLARS.length - 1; p++) {
      const a = PILLARS[p];
      const b = PILLARS[p + 1];
      const ax = a[0];
      const ay = a[1] - 58;
      const bx = b[0];
      const by = b[1] - 58;
      const sag = 15 + ((p & 1) ? 3 : 0);
      for (let j = 1; j <= BULBS_PER_SPAN; j++) {
        const u = j / (BULBS_PER_SPAN + 1);
        CABLE_BULB_X[idx] = round(ax + (bx - ax) * u);
        CABLE_BULB_Y[idx] = round(ay + (by - ay) * u + 4 * sag * u * (1 - u));
        idx++;
      }
    }
  })();

  // 24 delicate twinkling polar stars (x, y, hasArms, phaseOffset)
  const POLAR_STARS = [
    [42, 22, 1, 0.2], [96, 48, 0, 1.4], [148, 16, 1, 2.7], [204, 62, 0, 0.9],
    [258, 30, 1, 3.8], [316, 14, 0, 5.1], [374, 54, 1, 1.9], [428, 24, 0, 4.3],
    [486, 42, 1, 0.6], [538, 18, 0, 2.2], [592, 58, 0, 3.5], [648, 26, 1, 5.6],
    [704, 16, 0, 1.1], [762, 46, 1, 4.0], [818, 22, 0, 2.9], [872, 64, 1, 0.4],
    [928, 18, 0, 3.3], [984, 52, 1, 5.0], [1038, 28, 0, 1.7], [1096, 44, 1, 4.6],
    [1148, 18, 0, 2.5], [1198, 56, 1, 0.8], [1238, 30, 0, 3.9], [1262, 82, 0, 5.4]
  ];

  // 5 recognizable miniature 16-bit ice skaters inside frozen pond oval (cx=1026, cy=574)
  const SKATER_COATS = ['#d94350', '#2b7fd4', '#e09a2b', '#2ca86c', '#9d4fd9'];
  const SKATER_HATS = ['#f5e8c8', '#ff6454', '#ffe07a', '#7cf0ff', '#ff9cd6'];
  const SKATER_SCARFS = ['#fff5dc', '#ffe07a', '#d94350', '#ffffff', '#7cf0ff'];
  const SKATER_RX = [72, 54, 80, 42, 62];
  const SKATER_RY = [24, 18, 26, 13, 20];
  const SKATER_SPD = [0.58, -0.74, 0.46, -0.82, 0.66];
  const SKATER_PHS = [0.0, 1.3, 2.6, 3.9, 5.1];

  // 3 paddock huskies inside HUSKY PARK (raised 2px to clear the wooden rail cleanly)
  const HUSKY_BASE_X = [1124, 1172, 1216];
  const HUSKY_BASE_Y = [452, 456, 451];
  const HUSKY_RANGE = [18, 22, 16];
  const HUSKY_SPD = [0.55, 0.42, 0.64];
  const HUSKY_PHS = [0.0, 2.1, 4.2];
  const HUSKY_COAT = ['#c8d2de', '#8b96a8', '#d9d0c4'];

  // 24 ornament bulbs mapped inside the upgraded 116x132 Giant Christmas Tree at (632, 588)
  const TREE_BULBS = [
    [632, 478],
    [624, 488], [640, 490],
    [618, 501], [632, 502], [646, 500],
    [612, 514], [626, 516], [640, 514], [652, 516],
    [606, 528], [620, 530], [634, 528], [648, 531], [660, 529],
    [599, 543], [614, 544], [629, 542], [644, 545], [659, 543],
    [605, 558], [623, 559], [641, 558], [658, 560]
  ];

  // Ice reindeer rim sparkle offsets around (514, 536)
  const ICE_SPARKLES = [
    [-18, -14], [-8, -22], [8, -18], [18, -10],
    [-22, 2], [20, 4], [-10, 14], [10, 12]
  ];

  // Shared mutable director state read by articulated actors in sprites.js
  const state = world._directorState || (world._directorState = {
    time: 0,
    auroraIntensity: 0.45,
    sleighX: 1120,
    sleighY: 668,
    sleighZ: 0,
    sleighDir: -1,
    foxX: 72,
    foxY: 688,
    foxDir: 1,
    foxPhase: 0
  });

  // 4 TypedArray Zero-GC ParticleKit Pools
  const snowfallPool = PK.createPool(150);
  const chimneyEmberPool = PK.createPool(80);
  const stardustTrailPool = PK.createPool(140);
  const sleighBurstPool = PK.createPool(90);

  let snowAccum = 0;
  let chimneyAccum = 0;
  let emberAccum = 0;
  let stardustAccum = 0;
  let preSeeded = false;

  // Reusable burst option objects (Strict Zero-GC!)
  const _snowOpt = {
    count: 1, x: 640, y: -4, spreadX: 1320, spreadY: 2,
    speedMin: 14, speedMax: 30, angleMin: 1.42, angleMax: 1.88,
    vxBias: -7, vyBias: 18, gravity: 0, drag: 0,
    lifeMin: 4.5, lifeMax: 8.8, sizeMin: 1, sizeMax: 2,
    colors: SNOW_COLS, rng: rng
  };

  const _chimneyOpt = {
    count: 1, x: 0, y: 0, spreadX: 3, spreadY: 1,
    speedMin: 6, speedMax: 12, angleMin: -1.85, angleMax: -1.25,
    vxBias: 7, vyBias: -10, gravity: -4, drag: 0.45,
    lifeMin: 1.6, lifeMax: 2.8, sizeMin: 2, sizeMax: 4,
    colors: SMOKE_COLS, rng: rng
  };

  const _emberOpt = {
    count: 1, x: 294, y: 640, spreadX: 10, spreadY: 3,
    speedMin: 12, speedMax: 26, angleMin: -2.05, angleMax: -1.10,
    vxBias: 4, vyBias: -16, gravity: -8, drag: 0.55,
    lifeMin: 0.7, lifeMax: 1.5, sizeMin: 1, sizeMax: 2,
    colors: EMBER_COLS, rng: rng
  };

  const _stardustOpt = {
    count: 2, x: 0, y: 0, spreadX: 14, spreadY: 6,
    speedMin: 14, speedMax: 42, angleMin: 2.4, angleMax: 3.9,
    vxBias: -18, vyBias: 12, gravity: 24, drag: 1.0,
    lifeMin: 0.55, lifeMax: 1.25, sizeMin: 1, sizeMax: 3,
    colors: STARDUST_COLS, rng: rng
  };

  const _takeoffGoldOpt = {
    count: 22, x: 445, y: 664, spreadX: 28, spreadY: 8,
    speedMin: 30, speedMax: 92, angleMin: -2.8, angleMax: -0.35,
    vxBias: -16, vyBias: -24, gravity: 65, drag: 1.15,
    lifeMin: 0.65, lifeMax: 1.35, sizeMin: 2, sizeMax: 3,
    colors: BURST_GOLD_COLS, rng: rng
  };

  const _takeoffSnowOpt = {
    count: 18, x: 445, y: 671, spreadX: 34, spreadY: 6,
    speedMin: 22, speedMax: 68, angleMin: -2.7, angleMax: -0.45,
    vxBias: 8, vyBias: -14, gravity: 130, drag: 1.3,
    lifeMin: 0.5, lifeMax: 1.0, sizeMin: 2, sizeMax: 3,
    colors: BURST_SNOW_COLS, rng: rng
  };

  const _touchdownSnowOpt = {
    count: 20, x: 1120, y: 668, spreadX: 36, spreadY: 6,
    speedMin: 24, speedMax: 72, angleMin: -2.75, angleMax: -0.4,
    vxBias: 12, vyBias: -12, gravity: 140, drag: 1.35,
    lifeMin: 0.5, lifeMax: 1.0, sizeMin: 2, sizeMax: 3,
    colors: BURST_SNOW_COLS, rng: rng
  };

  const _touchdownSparkOpt = {
    count: 14, x: 1120, y: 662, spreadX: 26, spreadY: 8,
    speedMin: 28, speedMax: 78, angleMin: -2.9, angleMax: -0.25,
    vxBias: 0, vyBias: -18, gravity: 55, drag: 1.2,
    lifeMin: 0.55, lifeMax: 1.15, sizeMin: 1, sizeMax: 2,
    colors: STARDUST_COLS, rng: rng
  };

  function cueSleighTakeoff() {
    _takeoffGoldOpt.x = state.sleighX;
    _takeoffGoldOpt.y = state.sleighY - state.sleighZ - 6;
    sleighBurstPool.spawnBurst(_takeoffGoldOpt);

    _takeoffSnowOpt.x = state.sleighX;
    _takeoffSnowOpt.y = state.sleighY;
    sleighBurstPool.spawnBurst(_takeoffSnowOpt);
  }

  function cueSleighTouchdown() {
    _touchdownSnowOpt.x = state.sleighX;
    _touchdownSnowOpt.y = state.sleighY - Math.max(0, state.sleighZ * 0.25);
    sleighBurstPool.spawnBurst(_touchdownSnowOpt);

    _touchdownSparkOpt.x = state.sleighX;
    _touchdownSparkOpt.y = state.sleighY - state.sleighZ - 4;
    sleighBurstPool.spawnBurst(_touchdownSparkOpt);
  }

  // 20.0-second DirectorKit Timeline matching README 20s GIF loop seamlessly!
  const timeline = DK.createTimeline(20.0, [
    { id: 'village_twilight', start: 0.0, end: 3.8 },
    {
      id: 'aurora_flight_climax',
      start: 3.8,
      end: 13.5,
      cues: [
        { at: 3.85, id: 'cueSleighTakeoff', fn: cueSleighTakeoff },
        { at: 13.45, id: 'cueSleighTouchdown', fn: cueSleighTouchdown }
      ]
    },
    { id: 'polar_return', start: 13.5, end: 16.8 },
    { id: 'loop_settle', start: 16.8, end: 20.0 }
  ], { loop: true });

  const cameraTrack = DK.createCameraTrack([
    { t: 0.0, x: 0, y: 0, viewW: 1280, viewH: 720, ease: 'smoothstep' },
    { t: 20.0, x: 0, y: 0, viewW: 1280, viewH: 720, ease: 'smoothstep' }
  ]);

  function updateDirectorState(t) {
    state.time = t;

    // 1. Aurora Borealis intensity across the 4 phases (0.45 -> 0.72 -> 1.0 -> 0.62 -> 0.45)
    if (t < 4.5) {
      state.auroraIntensity = 0.45 + (0.72 - 0.45) * smooth01(t / 4.5);
    } else if (t < 8.0) {
      state.auroraIntensity = 0.72 + (1.0 - 0.72) * smooth01((t - 4.5) / 3.5);
    } else if (t < 13.5) {
      state.auroraIntensity = 1.0;
    } else if (t < 16.8) {
      state.auroraIntensity = 1.0 + (0.62 - 1.0) * smooth01((t - 13.5) / 3.3);
    } else {
      state.auroraIntensity = 0.62 + (0.45 - 0.62) * smooth01((t - 16.8) / 3.2);
    }

    // 2. Grounded Passenger Santa Sleigh-Bus touring along groomed boulevard (y=688..691)
    let isStopped = false;
    if (t < 6.2) {
      // Phase 1: Westward cruise from east edge to Santa Square Bus Stop (1140 -> 570)
      const u = smooth01(t / 6.2);
      state.sleighX = 1140 + (570 - 1140) * u;
      state.sleighY = 688;
      state.sleighZ = 0;
      state.sleighDir = -1;
    } else if (t < 7.8) {
      // Phase 2: Boarding stop at Santa Square Bus Stop (x=570)
      state.sleighX = 570;
      state.sleighY = 688;
      state.sleighZ = 0;
      state.sleighDir = -1;
      isStopped = true;
    } else if (t < 11.2) {
      // Phase 3: Westward cruise past Elf Market (570 -> 150)
      const u = smooth01((t - 7.8) / 3.4);
      state.sleighX = 570 + (150 - 570) * u;
      state.sleighY = 688;
      state.sleighZ = 0;
      state.sleighDir = -1;
    } else if (t < 17.6) {
      // Phase 4: Turn east and cruise full boulevard to Aurora Pond Bus Stop (150 -> 1080)
      const u = smooth01((t - 11.2) / 6.4);
      state.sleighX = 150 + (1080 - 150) * u;
      state.sleighY = 691;
      state.sleighZ = 0;
      state.sleighDir = 1;
    } else if (t < 18.8) {
      // Phase 5: Scenic boarding stop at Aurora Pond Bus Stop (x=1080)
      state.sleighX = 1080;
      state.sleighY = 691;
      state.sleighZ = 0;
      state.sleighDir = 1;
      isStopped = true;
    } else {
      // Phase 6: Return glide back to (1140, 688, dir=-1) for seamless 20.0s loop
      const u = smooth01((t - 18.8) / 1.2);
      state.sleighX = 1080 + (1140 - 1080) * u;
      state.sleighY = 691 + (688 - 691) * u;
      state.sleighZ = 0;
      state.sleighDir = t < 19.7 ? 1 : -1;
    }
    state.sleighGallop = isStopped ? Math.sin(t * 2.2) * 0.28 : t * 7.6;

    // 3. Arctic Fox trotting playfully across clear open snow south of SAMI KOTA (zero pillars/lamps!)
    const fAngle = (t / 20.0) * Math.PI * 2;
    state.foxX = 955 - 61 * Math.cos(fAngle);
    state.foxY = 458;
    state.foxDir = Math.sin(fAngle) >= 0 ? 1 : -1;
    state.foxPhase = t * 5.2;
  }

  function preSeedSnow() {
    if (preSeeded) return;
    preSeeded = true;
    for (let i = 0; i < 95; i++) {
      _snowOpt.x = 640;
      _snowOpt.y = round(rng() * 704);
      snowfallPool.spawnBurst(_snowOpt);
    }
    _snowOpt.y = -4;
  }

  world.updateDirector = function (dt, _elapsed, camera) {
    if (!preSeeded) preSeedSnow();
    timeline.step(dt);
    const t = timeline.getTime();
    updateDirectorState(t);
    cameraTrack.apply(t, camera);

    // 1. Emit gentle drifting Arctic snowflakes
    snowAccum += dt * 18;
    while (snowAccum >= 1) {
      snowAccum -= 1;
      _snowOpt.x = 640;
      _snowOpt.y = -4;
      snowfallPool.spawnBurst(_snowOpt);
    }

    // 2. Emit warm rising hearth smoke from village chimneys
    chimneyAccum += dt * 11;
    while (chimneyAccum >= 1) {
      chimneyAccum -= 1;
      const ch = CHIMNEY_POS[Math.floor(rng() * CHIMNEY_POS.length)];
      _chimneyOpt.x = ch[0];
      _chimneyOpt.y = ch[1];
      chimneyEmberPool.spawnBurst(_chimneyOpt);
    }

    // 3. Emit orange sparks/embers drifting upward from foreground campfire (294, 640)
    emberAccum += dt * 9;
    while (emberAccum >= 1) {
      emberAccum -= 1;
      _emberOpt.x = 294;
      _emberOpt.y = 640;
      chimneyEmberPool.spawnBurst(_emberOpt);
    }

    // 4. Emit snow-spray & golden sleigh-bell sparkles behind moving Sleigh-Bus runners
    const movingSleigh = !((t >= 6.2 && t < 7.8) || (t >= 17.6 && t < 18.8));
    if (movingSleigh) {
      stardustAccum += dt * 18;
      const tailOffset = state.sleighDir > 0 ? -84 : 84;
      _stardustOpt.vxBias = state.sleighDir > 0 ? -24 : 24;
      while (stardustAccum >= 1) {
        stardustAccum -= 1;
        _stardustOpt.x = state.sleighX + tailOffset;
        _stardustOpt.y = state.sleighY + 1;
        stardustTrailPool.spawnBurst(_stardustOpt);
      }
    } else {
      stardustAccum = 0;
    }

    snowfallPool.step(dt);
    chimneyEmberPool.step(dt);
    stardustTrailPool.step(dt);
    sleighBurstPool.step(dt);
  };

  world.disposeDirector = function () {
    timeline.reset();
    snowfallPool.clear();
    chimneyEmberPool.clear();
    stardustTrailPool.clear();
    sleighBurstPool.clear();
    snowAccum = 0;
    chimneyAccum = 0;
    emberAccum = 0;
    stardustAccum = 0;
    preSeeded = false;
    _seed = INITIAL_SEED;
    state.time = 0;
    state.auroraIntensity = 0.45;
    state.sleighX = 1140;
    state.sleighY = 688;
    state.sleighZ = 0;
    state.sleighDir = -1;
    state.foxX = 894;
    state.foxY = 458;
    state.foxDir = 1;
    state.foxPhase = 0;
  };

  world.disposeWorld = function () {
    if (world.disposeDirector) world.disposeDirector();
  };

  // Expose timeline jump helper for deterministic highlight frame QA
  world._seekDirector = function (t) {
    timeline.seek(t);
    updateDirectorState(t);
  };

  // --- Render Helpers (Strict Zero-GC!) ---

  function drawAuroraRibbon(ctx, t, xStart, xEnd, baseY, slope, freq1, spd1, amp1, hBase, colTop, colBot, colRim, alphaBase) {
    const intensity = state.auroraIntensity;
    if (intensity <= 0.02) return;
    const spanX = xEnd - xStart;
    if (spanX <= 0) return;

    for (let x = xStart; x < xEnd; x += 4) {
      const colIdx = x >> 2;
      if (colIdx < 0 || colIdx >= AURORA_COLS) continue;

      const u = (x - xStart) / spanX;
      // Smoothly taper BOTH left and right ends to alpha=0 (zero razor-sharp cuts!)
      const edgeRaw = Math.min(u, 1 - u) * 4.5;
      const edgeFade = smooth01(edgeRaw);
      if (edgeFade <= 0.02) continue;

      const maxSkyY = AURORA_MAX_Y[colIdx];
      const wave = Math.sin(x * freq1 + t * spd1) * amp1 + Math.sin(x * (freq1 * 2.15) - t * (spd1 * 0.65)) * (amp1 * 0.35);
      const bot = Math.min(maxSkyY, round(baseY + x * slope + wave));
      const h = round((hBase + Math.sin(x * (freq1 * 1.4) + t * (spd1 * 1.35)) * 12) * (0.35 + 0.65 * edgeFade));
      const top = Math.max(10, bot - h);
      const span = bot - top;
      if (span < 4) continue;

      const shimmer = 0.50 + 0.50 * Math.sin(x * 0.022 + t * (spd1 * 1.9));
      // Soft organic vertical aurora curtain ray shimmer (staggered height & feathered width, zero barcode!)
      const ray = 0.78 + 0.22 * Math.sin(x * 0.055 + t * 1.1) * Math.cos(x * 0.029 - t * 0.65);
      const a = intensity * edgeFade * ray * (alphaBase + 0.16 * shimmer);
      const upperH = span >> 1;
      const midH = Math.max(2, span >> 2);
      const rimH = span >= 14 ? 3 : 2;

      // Luminous magenta-violet / cyan upper veil fading upward
      ctx.globalAlpha = a * 0.56;
      ctx.fillStyle = colTop;
      ctx.fillRect(x, top, 4, upperH);

      // Soft staggered 4px glowing filament tapering upward into the upper veil
      if (ray > 0.88 && span >= 16) {
        const rayOff = Math.round((Math.sin(x * 0.17 + t * 0.9) * 0.5 + 0.5) * (upperH >> 1));
        const rayStart = top + rayOff;
        const rayLen = Math.max(4, (bot - midH) - rayStart);
        ctx.globalAlpha = Math.min(0.24, a * 0.45);
        ctx.fillStyle = colRim;
        ctx.fillRect(x, rayStart, 4, rayLen);
        ctx.globalAlpha = Math.min(0.16, a * 0.28);
        ctx.fillRect(x, rayStart + (rayLen >> 2), 4, rayLen >> 1);
      }

      // Luminous body
      ctx.globalAlpha = a;
      ctx.fillStyle = colBot;
      ctx.fillRect(x, top + upperH, 4, span - upperH - midH);

      // Brighter lower curtain band + crisp emerald/ice rim
      ctx.globalAlpha = a * 1.18;
      ctx.fillStyle = colBot;
      ctx.fillRect(x, bot - midH, 4, midH);

      ctx.globalAlpha = Math.min(0.90, a * 1.50);
      ctx.fillStyle = colRim;
      ctx.fillRect(x, bot - rimH, 4, rimH);
    }
  }

  function renderAuroraBorealis(ctx, t) {
    // 3 tapered multi-curtain fluted ribbons strictly clamped above Ounasvaara fells & ski-jump tower!
    drawAuroraRibbon(ctx, t, 24, 1248, 122, -0.022, 0.0082, 0.50, 20, 50, '#b972ff', '#20bfa8', '#68ffd8', 0.15);
    drawAuroraRibbon(ctx, t, 140, 1180, 134, -0.028, 0.0110, -0.66, 18, 44, '#ff74d4', '#32eeae', '#b2ffe4', 0.19);
    drawAuroraRibbon(ctx, t, 260, 1080, 142, -0.026, 0.0145, 0.84, 14, 32, '#30f0b4', '#46f5c2', '#d2fff0', 0.17);
    ctx.globalAlpha = 1;
  }

  function renderChimneySmoke(ctx, t) {
    // Soft drifting pixel smoke puffs curling gently rightward from each real chimney top
    for (let c = 0; c < CHIMNEY_POS.length; c++) {
      const cx = CHIMNEY_POS[c][0];
      const cy = CHIMNEY_POS[c][1];
      for (let p = 0; p < 5; p++) {
        const u = ((t * 0.34 + p * 0.2 + c * 0.17) % 1);
        const sx = round(cx + u * 22 + Math.sin(u * 5 + c) * 3);
        const sy = round(cy - u * 30);
        const sz = u < 0.35 ? 3 : (u < 0.7 ? 5 : 7);
        ctx.globalAlpha = (1 - u) * 0.36;
        ctx.fillStyle = u < 0.5 ? '#dce6f5' : '#9eb0c9';
        ctx.fillRect(sx - (sz >> 1), sy - (sz >> 1), sz, sz - 1);
      }
    }
    ctx.globalAlpha = 1;
  }

  function renderOunasvaaraSkiJumper(ctx, t) {
    // Miniature pixel ski-jumper looping every 10s down the Ounasvaara ramp into a telemark arc
    const u = (t % 10.0) / 10.0;
    if (u > 0.42) return;
    let jx = 0, jy = 0, airborne = false;
    if (u < 0.16) {
      // Accelerating down the lit inrun track (232,158) -> (282,202)
      const k = u / 0.16;
      const curve = k * k * 0.35 + k * 0.65;
      jx = round(232 + k * 50);
      jy = round(156 + curve * 46);
    } else if (u < 0.32) {
      // Graceful mid-air soaring arc (282,202) -> (344,238)
      const k = (u - 0.16) / 0.16;
      jx = round(282 + k * 62);
      jy = round(202 + k * 36 - Math.sin(k * Math.PI) * 18);
      airborne = true;
    } else {
      // Landing & sliding down the outrun slope (344,238) -> (376,264)
      const k = (u - 0.32) / 0.10;
      jx = round(344 + k * 32);
      jy = round(238 + k * 26);
    }
    // Crisp dark skis
    ctx.fillStyle = '#182436';
    ctx.fillRect(jx - 3, jy + 1, 7, 1);
    if (!airborne && u >= 0.32) {
      // Tiny landing snow spray burst behind skis
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(jx - 5, jy, 2, 1);
      ctx.fillRect(jx - 7, jy - 1, 2, 1);
    }
    // Red winter ski suit & white helmet dot
    ctx.fillStyle = '#d93840';
    ctx.fillRect(jx - 1, jy - 3, 3, 4);
    ctx.fillStyle = '#f5f9fd';
    ctx.fillRect(jx, jy - 5, 2, 2);
  }

  function renderPolarStars(ctx, t) {
    // Crisp 1x1 twinkling dots with delicate optional 1px cross arms (no coarse blocks!)
    for (let i = 0; i < POLAR_STARS.length; i++) {
      const s = POLAR_STARS[i];
      const twinkle = 0.30 + 0.70 * (0.5 + 0.5 * Math.sin(t * 2.5 + s[3]));
      const x = s[0];
      const y = s[1];
      ctx.globalAlpha = twinkle;
      ctx.fillStyle = (i & 3) === 0 ? '#d8f9ff' : '#fff8e8';
      ctx.fillRect(x, y, 1, 1);
      if (s[2] === 1 && twinkle > 0.70) {
        ctx.globalAlpha = twinkle * 0.55;
        ctx.fillRect(x - 1, y, 1, 1);
        ctx.fillRect(x + 1, y, 1, 1);
        ctx.fillRect(x, y - 1, 1, 1);
        ctx.fillRect(x, y + 1, 1, 1);
      }
    }
    ctx.globalAlpha = 1;
  }

  function renderFrozenPondAndSkaters(ctx, t) {
    // 1. Subtle shimmering aurora reflection streaks clipped to pond oval (cx=1026, cy=574)
    const intensity = state.auroraIntensity;
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(1026, 574, 102, 36, 0, 0, Math.PI * 2);
    ctx.clip();

    for (let i = 0; i < 18; i++) {
      const rx = 934 + i * 11;
      const sway = Math.sin(t * 1.9 + i * 0.85) * 6;
      const ry = round(546 + ((i * 19 + Math.floor(t * 6)) % 46));
      const rh = 10 + (i % 3) * 4;
      ctx.globalAlpha = intensity * (0.12 + 0.12 * (0.5 + 0.5 * Math.sin(t * 2.4 + i)));
      ctx.fillStyle = (i % 3 === 0) ? '#b46bff' : ((i & 1) ? '#39f5b2' : '#55e8ff');
      ctx.fillRect(round(rx + sway), ry, 4, rh);
    }
    ctx.restore();
    ctx.globalAlpha = 1;

    // 2. 5 recognizable miniature 16-bit ice skaters with dark outline, beanie, scarf, legs & blade glint
    for (let i = 0; i < 5; i++) {
      const a = t * SKATER_SPD[i] + SKATER_PHS[i];
      const sx = round(1026 + Math.cos(a) * SKATER_RX[i]);
      const sy = round(574 + Math.sin(a) * SKATER_RY[i]);
      const dir = -Math.sin(a) * SKATER_SPD[i] >= 0 ? 1 : -1;
      const stride = (Math.floor(t * 6 + i) & 1) === 0 ? 1 : -1;

      // Subtle 4px pale ice shadow & skate blade glint
      ctx.globalAlpha = 0.35;
      ctx.fillStyle = '#0d263b';
      ctx.fillRect(sx - 2, sy + 9, 5, 1);
      ctx.globalAlpha = 0.90;
      ctx.fillStyle = '#e8fbff';
      ctx.fillRect(sx - 2, sy + 10, 4, 1);
      ctx.globalAlpha = 1;

      // Tiny ice-spray glint ticks behind skating stride
      if (stride > 0) {
        ctx.fillStyle = '#d8f8ff';
        ctx.fillRect(sx - dir * 5, sy + 8, 1, 1);
        ctx.fillRect(sx - dir * 7, sy + 7, 1, 1);
      }

      // Dark 1px outline silhouette behind body & head
      ctx.fillStyle = '#182032';
      ctx.fillRect(sx - 3, sy + 1, 6, 6); // torso outline
      ctx.fillRect(sx - 2, sy - 4, 4, 5); // head/hat outline

      // Dark legs & skating boots
      ctx.fillStyle = '#1e283c';
      ctx.fillRect(sx - 2, sy + 7, 2, 2);
      ctx.fillRect(sx + (stride > 0 ? 1 : 0), sy + 7, 2, 2);
      ctx.fillStyle = '#c8e4f5';
      ctx.fillRect(sx - 2, sy + 9, 2, 1);
      ctx.fillRect(sx + (stride > 0 ? 1 : 0), sy + 9, 2, 1);

      // Winter coat body + swinging arm pixel
      ctx.fillStyle = SKATER_COATS[i];
      ctx.fillRect(sx - 2, sy + 2, 4, 5);
      ctx.fillRect(sx + dir * 2, sy + 3, 1, 2);

      // Trailing scarf pixel fluttering opposite motion direction
      ctx.fillStyle = SKATER_SCARFS[i];
      ctx.fillRect(sx - 1, sy + 1, 3, 1);
      ctx.fillRect(sx - dir * 3, sy + 2, 2, 1);

      // Peach head
      ctx.fillStyle = '#f2ccb0';
      ctx.fillRect(sx - 1, sy - 1, 3, 2);

      // Knit beanie hat + pom pixel
      ctx.fillStyle = SKATER_HATS[i];
      ctx.fillRect(sx - 2, sy - 3, 4, 2);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(sx - dir * 1, sy - 4, 1, 1);
    }
  }

  function renderPaddockHuskiesAndFire(ctx, t) {
    // 1. 3 cute trotting & tail-wagging huskies inside HUSKY PARK paddock (x=1100..1244, y=450..462)
    for (let i = 0; i < 3; i++) {
      const a = t * HUSKY_SPD[i] + HUSKY_PHS[i];
      const hx = round(HUSKY_BASE_X[i] + Math.sin(a) * HUSKY_RANGE[i]);
      const hy = HUSKY_BASE_Y[i] + (Math.sin(t * 6 + i * 2) > 0.6 ? -1 : 0);
      const dir = Math.cos(a) >= 0 ? 1 : -1;
      const wag = (Math.floor(t * 9 + i) & 1) === 0 ? -1 : 1;

      ctx.globalAlpha = 0.45;
      ctx.fillStyle = '#141a2b';
      ctx.fillRect(hx - 6, HUSKY_BASE_Y[i] + 7, 13, 2);
      ctx.globalAlpha = 1;

      ctx.fillStyle = '#1e2638';
      ctx.fillRect(hx - 5, hy + 1, 10, 5);
      ctx.fillStyle = HUSKY_COAT[i];
      ctx.fillRect(hx - 4, hy + 1, 8, 3);
      ctx.fillStyle = '#eef4fc';
      ctx.fillRect(hx - 4, hy + 4, 8, 2);
      ctx.fillStyle = '#eef4fc';
      const step = (Math.floor(t * 7 + i) & 1) === 0 ? 1 : -1;
      ctx.fillRect(hx - 4 + step, hy + 6, 2, 2);
      ctx.fillRect(hx + 2 - step, hy + 6, 2, 2);
      const headX = dir > 0 ? hx + 4 : hx - 8;
      ctx.fillStyle = HUSKY_COAT[i];
      ctx.fillRect(headX, hy - 1, 4, 4);
      ctx.fillStyle = '#1e2638';
      ctx.fillRect(headX + (dir > 0 ? 2 : 0), hy - 3, 2, 2);
      const tailX = dir > 0 ? hx - 7 : hx + 5;
      ctx.fillStyle = '#eef4fc';
      ctx.fillRect(tailX, hy - 1 + wag, 2, 3);
    }

    // 2. Organic animated multi-tongue campfire flame at (294, 646)
    const phA = Math.sin(t * 11.2);
    const phB = Math.sin(t * 15.7 + 1.9);
    const phC = Math.sin(t * 13.4 + 3.7);
    const tL = round(4 + (phA > 0 ? 2 : 0));
    const tM = round(8 + (phB > 0 ? 2 : (phB < -0.5 ? -1 : 0)));
    const tR = round(5 + (phC > 0 ? 2 : 0));
    const swayL = phA > 0.2 ? -1 : 0;
    const swayM = phB > 0.35 ? 1 : (phB < -0.35 ? -1 : 0);
    const swayR = phC > 0.2 ? 1 : 0;

    // Soft warm amber fire glow pool
    ctx.globalAlpha = 0.20 + 0.06 * phB;
    ctx.fillStyle = '#ff7e28';
    ctx.fillRect(281, 645, 26, 7);
    ctx.fillRect(285, 642, 18, 12);
    ctx.globalAlpha = 1;

    // Deep red outer base & charred ember bed
    ctx.fillStyle = '#a82218';
    ctx.fillRect(286, 647, 16, 4);
    ctx.fillRect(288, 646, 12, 5);
    ctx.fillStyle = '#cf381e';
    ctx.fillRect(287 + swayL, 646 - tL, 4, tL + 1);
    ctx.fillRect(291 + swayM, 646 - tM, 5, tM + 1);
    ctx.fillRect(296 + swayR, 646 - tR, 4, tR + 1);

    // Bright orange mid tongues
    ctx.fillStyle = '#ff7b24';
    ctx.fillRect(288 + swayL, 647 - (tL - 1), 3, Math.max(2, tL - 1));
    ctx.fillRect(291 + swayM, 647 - (tM - 2), 4, Math.max(3, tM - 1));
    ctx.fillRect(296 + swayR, 647 - (tR - 1), 2, Math.max(2, tR - 1));

    // Golden yellow inner core
    ctx.fillStyle = '#ffd14a';
    ctx.fillRect(291, 645, 5, 4);
    ctx.fillRect(292 + swayM, 643 - (phB > 0 ? 1 : 0), 3, 3);

    // Tiny white-hot tip
    ctx.fillStyle = '#fff9d6';
    ctx.fillRect(293 + swayM, 645 - (phB > 0.2 ? 1 : 0), 2, 2);
  }

  function renderArcticCirclePulse(ctx, t) {
    // 1. Subtle traveling cyan energy glint along diagonal Arctic Circle line (316, 444) -> (884, 536)
    const u1 = (t * 0.24) % 1;
    const u2 = (t * 0.24 + 0.5) % 1;

    for (let p = 0; p < 2; p++) {
      const u = p === 0 ? u1 : u2;
      for (let k = -3; k <= 3; k++) {
        const uk = u + k * 0.012;
        if (uk < 0 || uk > 1) continue;
        const px = round(316 + (884 - 316) * uk);
        const py = round(444 + (536 - 444) * uk);
        const fade = 1 - Math.abs(k) / 4;
        ctx.globalAlpha = fade * (0.42 + 0.22 * state.auroraIntensity);
        ctx.fillStyle = k === 0 ? '#e6ffff' : '#4df0ff';
        ctx.fillRect(px - 2, py - 1, 5, 3);
      }
    }
    ctx.globalAlpha = 1;

    // 2. Compact 2x2 twinkling fairy bulbs locked EXACTLY to catenary cables from backdrop-pass3.js
    const phase = Math.floor(t * 4);
    for (let i = 0; i < CABLE_BULB_COUNT; i++) {
      const bx = CABLE_BULB_X[i];
      const by = CABLE_BULB_Y[i];
      const alt = (phase + i) % 3;
      ctx.fillStyle = alt === 0 ? '#8cf3ff' : (alt === 1 ? '#ffe499' : '#fff8e0');
      ctx.fillRect(bx, by, 2, 2);
    }
  }

  function renderTreeAndIceReindeer(ctx, t) {
    // 1. Giant Christmas Tree 18 colored twinkling ornament bulbs (center 632, 588; y=486..568)
    const phase = Math.floor(t * 4);
    for (let i = 0; i < TREE_BULBS.length; i++) {
      const b = TREE_BULBS[i];
      if (((phase + i) % 4) === 0) continue;
      ctx.fillStyle = BULB_COLS[(phase + i) % BULB_COLS.length];
      ctx.fillRect(b[0] - 1, b[1] - 1, 2, 2);
    }

    // Pulsing golden gleam on the upgraded 8-point Bethlehem star at (632, 464)
    const gleam = 0.55 + 0.45 * Math.sin(t * 4.8);
    ctx.globalAlpha = gleam * 0.42;
    ctx.fillStyle = '#ffd86b';
    ctx.fillRect(625, 457, 14, 14);
    ctx.globalAlpha = gleam;
    ctx.fillStyle = '#fff9d6';
    ctx.fillRect(631, 454, 2, 20);
    ctx.fillRect(622, 463, 20, 2);
    ctx.globalAlpha = 1;

    // 2. Glowing Ice Reindeer soft cyan rim sparkle shimmer around (514, 536)
    for (let i = 0; i < ICE_SPARKLES.length; i++) {
      const sp = ICE_SPARKLES[i];
      const pulse = Math.sin(t * 3.8 + i * 1.3);
      if (pulse < 0.30) continue;
      const sx = 514 + sp[0];
      const sy = 536 + sp[1];
      ctx.globalAlpha = pulse * 0.85;
      ctx.fillStyle = (i & 1) === 0 ? '#aef8ff' : '#ffffff';
      ctx.fillRect(sx, sy, 1, 1);
      if (pulse > 0.78) {
        ctx.fillRect(sx - 1, sy, 1, 1);
        ctx.fillRect(sx + 1, sy, 1, 1);
        ctx.fillRect(sx, sy - 1, 1, 1);
        ctx.fillRect(sx, sy + 1, 1, 1);
      }
    }
    ctx.globalAlpha = 1;
  }

  function renderMarketGarlands(ctx, t) {
    // Festive warm twinkling fairy-light cables draped across GLOGI <-> TOYS <-> POSTI eaves
    const phase = Math.floor(t * 4);
    for (let s = 0; s < 2; s++) {
      const ax = s === 0 ? 156 : 278;
      const ay = 514;
      const bx = s === 0 ? 194 : 312;
      const by = s === 0 ? 514 : 516;
      const sag = 8;
      for (let i = 0; i <= 18; i++) {
        const u = i / 18;
        const px = round(ax + (bx - ax) * u);
        const py = round(ay + (by - ay) * u + 4 * sag * u * (1 - u));
        ctx.fillStyle = '#1e2736';
        ctx.fillRect(px, py, 2, 1);
        if (i % 3 === 1 && i < 17) {
          const ci = (phase + i + s * 2) % 3;
          ctx.fillStyle = ci === 0 ? '#ffd86b' : (ci === 1 ? '#ff6454' : '#8cf3ff');
          ctx.fillRect(px, py + 1, 2, 2);
        }
      }
    }
    // Gentle pulsing warm campfire snow-glow shimmer around (294, 654)
    const fp = 0.08 + 0.04 * Math.sin(t * 7.5);
    ctx.globalAlpha = fp;
    ctx.fillStyle = '#ff9838';
    ctx.fillRect(268, 646, 52, 14);
    ctx.globalAlpha = fp * 0.65;
    ctx.fillRect(258, 642, 72, 22);
    ctx.globalAlpha = 1;
  }

  function renderGrazingReindeer(ctx, t) {
    // 2 gentle Lapland reindeer grazing in clear open snow between Pillar 1 (472) & forecourt (548)
    const rx = [498, 526];
    const ry = [434, 438];
    const dir = [1, -1];
    for (let i = 0; i < 2; i++) {
      const x = rx[i];
      const y = ry[i];
      const d = dir[i];
      const nod = Math.sin(t * 1.4 + i * 2.2) > 0.25 ? 2 : 0;
      const wag = (Math.floor(t * 4 + i) & 1) === 0 ? 0 : 1;

      // Ground shadow
      ctx.globalAlpha = 0.30;
      ctx.fillStyle = '#141b2c';
      ctx.fillRect(x - 7, y + 6, 15, 2);
      ctx.globalAlpha = 1;

      // Legs
      ctx.fillStyle = '#543620';
      ctx.fillRect(x - 5, y + 2, 2, 5);
      ctx.fillRect(x + 3, y + 2, 2, 5);
      // Torso & cream belly
      ctx.fillStyle = '#8c5f3b';
      ctx.fillRect(x - 6, y - 2, 12, 5);
      ctx.fillStyle = '#e0cfb8';
      ctx.fillRect(x - 5, y + 1, 10, 2);
      ctx.fillRect(x - d * 7, y - 2 + wag, 2, 2); // tail
      // Neck, head & nodding graze
      const hx = x + d * 6;
      const hy = y - 5 + nod;
      ctx.fillStyle = '#8c5f3b';
      ctx.fillRect(hx - (d > 0 ? 1 : 3), hy, 4, 5);
      ctx.fillStyle = '#b88358';
      ctx.fillRect(hx + (d > 0 ? 1 : -4), hy, 4, 3);
      // Antlers
      ctx.fillStyle = '#c9a46d';
      ctx.fillRect(hx, hy - 4, 1, 4);
      ctx.fillRect(hx - d * 2, hy - 5, 2, 1);
      ctx.fillRect(hx + d * 2, hy - 5, 2, 1);
    }
  }

  function renderShootingStar(ctx, t) {
    // Delicate 1px shooting star streaking across the upper polar sky once every 10s
    const p = t % 10.0;
    if (p < 4.2 || p > 4.9) return;
    const u = (p - 4.2) / 0.7;
    const sx = round(420 + u * 260);
    const sy = round(18 + u * 64);
    const alpha = Math.sin(u * Math.PI);
    for (let k = 0; k < 10; k++) {
      ctx.globalAlpha = alpha * (1 - k / 10) * 0.85;
      ctx.fillStyle = k < 2 ? '#ffffff' : '#9eeeff';
      ctx.fillRect(sx - k * 3, sy - Math.round(k * 0.75), k === 0 ? 2 : 1, 1);
    }
    ctx.globalAlpha = 1;
  }

  world.renderBehindEntities = function (ctx, t) {
    renderAuroraBorealis(ctx, t);
    renderShootingStar(ctx, t);
    renderPolarStars(ctx, t);
    renderChimneySmoke(ctx, t);
    renderOunasvaaraSkiJumper(ctx, t);
    renderGrazingReindeer(ctx, t);
    renderFrozenPondAndSkaters(ctx, t);
    renderPaddockHuskiesAndFire(ctx, t);
    renderArcticCirclePulse(ctx, t);
    chimneyEmberPool.render(ctx, 0, 0);
    stardustTrailPool.render(ctx, 0, 0);
  };

  world.renderAboveEntities = function (ctx, t, _cfg, _math, custom) {
    if (custom) return;
    renderTreeAndIceReindeer(ctx, t);
    renderMarketGarlands(ctx, t);
    sleighBurstPool.render(ctx, 0, 0);
    snowfallPool.render(ctx, 0, 0);
  };
})(window);

(function(PC){
  'use strict';
  const world=PC.Worlds['rovaniemi'], cfg=world.config;
  const {path,route,rect:r,oval:o,line:l,shade,lamp,tree,awning,rng}=PC.Craft;
  const behind=world.renderBehindEntities;
  world.renderBehindEntities=function(c,t,config,math,atlas){
    if(behind)behind.call(world,c,t,config,math,atlas);
    const spot=PC.DialogueSystem.active?PC.DialogueSystem.landmark.id:'';

    const mail=spot==='santa_post_office'||spot==='christmas_tree';
    if(mail){
      const u=(t*.18)%1,x=Math.round(191+340*u),y=Math.round(485+132*u*u);
      r(c,x-7,y-6,15,10,'#9f303c');r(c,x-6,y-5,13,8,'#fff6df');
      l(c,x-5,y-5,x,y,'#c55b46');l(c,x,y,x+5,y-5,'#c55b46');
    }
  };
})(window.PixelCity);
