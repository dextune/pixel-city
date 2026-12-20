/* ==========================================================================
   World Pack: Machu Picchu, Peru — backdrop-pass1.js (v2 Postcard Redesign)
   High-altitude Andean cobalt-cerulean sky, crisp sunlit cumulus clouds,
   layered sapphire Andes ridges, colossal granite-striated Huayna Picchu
   cresting to the top frame, rounded emerald Huchuy Picchu dome, and steep
   plunging left jungle canyon spur.
   640x360 offscreen pixel-shader render (upscaled 2x nearest-neighbor)
   powered by PixelCity.ShaderKit (ridge3 + fbm3 + 4x4 BAYER4 dithering).
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity = global.PixelCity || {};
  PC.MachuPicchuPasses = PC.MachuPicchuPasses || {};

  const SK = PC.ShaderKit;
  const { BAYER4, clamp, lerp, smoothstep, hash2, vnoise, fbm2, fbm3, ridge3, evalProfile, quantize } = SK;

  const W = 640;
  const H = 360;

  // High-altitude Andean cobalt-cerulean sky palette (daylight upper-left sun)
  // #1464bd -> #3898df -> #82ccf4 -> #c8ecfa mist
  const SKY_PAL = [
    [ 20, 100, 189], // 0  #1464bd
    [ 28, 114, 199], // 1
    [ 38, 128, 208], // 2
    [ 47, 140, 216], // 3
    [ 56, 152, 223], // 4  #3898df
    [ 72, 166, 229], // 5
    [ 90, 180, 235], // 6
    [110, 192, 240], // 7
    [130, 204, 244], // 8  #82ccf4
    [148, 213, 246], // 9
    [168, 222, 248], // 10
    [184, 230, 249], // 11
    [200, 236, 250]  // 12 #c8ecfa
  ];

  // Crisp sunlit cumulus cloud palette (cool sky-blue base -> warm white crown)
  const CLOUD_PAL = [
    [ 86, 154, 216], // 0 deep cloud shadow underside
    [122, 182, 230], // 1 cool blue belly
    [168, 210, 242], // 2 soft periwinkle mid
    [214, 235, 250], // 3 bright cool rim
    [240, 248, 254], // 4 sunlit ivory-white
    [252, 254, 255]  // 5 peak sunlit crest
  ];

  // Far high Andes peak behind saddle (deep sapphire -> cool steel-blue aerial perspective)
  const FAR_ANDES_SHADE_PAL = [
    [ 18,  72, 124],
    [ 26,  90, 146],
    [ 38, 110, 168],
    [ 56, 132, 186],
    [ 82, 156, 204]
  ];

  const FAR_ANDES_LIT_PAL = [
    [ 32,  98, 152],
    [ 48, 122, 174],
    [ 68, 146, 196],
    [ 98, 170, 214],
    [134, 196, 230]
  ];

  // Mid-far valley ridge visible on far-left receding behind left canyon spur
  const MID_VALLEY_PAL = [
    [ 16,  66, 100],
    [ 24,  84, 118],
    [ 36, 104, 138],
    [ 52, 124, 154],
    [ 78, 148, 174],
    [114, 176, 198]
  ];

  // Hero Huayna Picchu palettes:
  // Sunlit upper-left warm-grey granite facets
  const HUAYNA_ROCK_LIT_PAL = [
    [ 58,  68,  74],
    [ 84,  92,  96],
    [114, 118, 118],
    [146, 146, 140],
    [178, 174, 164],
    [208, 202, 188]
  ];

  // Shadowed right cool slate-blue granite facets
  const HUAYNA_ROCK_SHADE_PAL = [
    [ 22,  36,  48],
    [ 32,  50,  64],
    [ 46,  68,  82],
    [ 64,  86, 100],
    [ 86, 108, 120],
    [112, 130, 138]
  ];

  // Sunlit emerald-olive cloud-forest flanks (left-facing ribs & upper sunlit crown)
  const HUAYNA_FOREST_LIT_PAL = [
    [ 24,  62,  46],
    [ 36,  84,  54],
    [ 52, 108,  62],
    [ 74, 132,  70],
    [102, 156,  78],
    [136, 178,  92]
  ];

  // Shadowed deep teal-emerald cloud-forest flanks
  const HUAYNA_FOREST_SHADE_PAL = [
    [ 12,  34,  34],
    [ 18,  48,  42],
    [ 26,  64,  50],
    [ 38,  84,  58],
    [ 52, 104,  66]
  ];

  // Huchuy Picchu rounded lush emerald dome palette
  const HUCHUY_PAL = [
    [ 14,  40,  36],
    [ 22,  58,  46],
    [ 34,  78,  54],
    [ 50, 102,  60],
    [ 72, 126,  66],
    [100, 150,  76],
    [132, 172,  88]
  ];

  // Left jungle canyon spur palettes (deep plunging gorge shadow -> sunlit moss crest)
  const LEFT_SPUR_FOREST_PAL = [
    [ 11,  30,  30],
    [ 17,  44,  38],
    [ 26,  62,  46],
    [ 39,  84,  54],
    [ 58, 108,  62],
    [ 84, 132,  70],
    [116, 156,  82]
  ];

  const LEFT_SPUR_ROCK_PAL = [
    [ 36,  48,  54],
    [ 58,  68,  72],
    [ 88,  94,  92],
    [122, 124, 116],
    [158, 154, 140]
  ];

  // Far-left deep Urubamba canyon misty wall
  const GORGE_BG_PAL = [
    [ 16,  52,  76],
    [ 24,  68,  94],
    [ 36,  88, 114],
    [ 54, 112, 136],
    [ 82, 140, 160],
    [120, 172, 190]
  ];

  // Undulating emerald Andean slope base under lower Pass 2 terraces
  const SLOPE_BASE_PAL = [
    [ 15,  42,  36],
    [ 24,  60,  44],
    [ 36,  82,  52],
    [ 54, 106,  60],
    [ 76, 130,  68],
    [104, 152,  78]
  ];

  // ---- Locked 640x360 Mountain Profiles (1280x720 divided by 2) ----

  // Layered far sapphire Andes peak (x=0..720 -> 0..360, high peak near x=440, y=28 -> 220, 14)
  const FAR_ANDES_PTS = [
    [  0,  76], [ 36,  72], [ 76,  68], [116,  60], [150,  46],
    [182,  30], [204,  19], [220,  14], // high distant Andes peak near x1280=440, y1280=28
    [238,  18], [260,  22], [282,  16], [308,  20], [336,  28], [362,  46]
  ];

  // Mid-far valley mountain ridge receding behind left canyon spur (x=0..255)
  const MID_VALLEY_PTS = [
    [  0,  58], [ 24,  64], [ 52,  74], [ 84,  88], [118,  96],
    [156, 106], [196, 118], [232, 128], [264, 144]
  ];

  // Hero Huayna Picchu (spans x=590..1260 -> 295..630, cresting to top frame y=0..4 at x=417..478)
  const HUAYNA_PTS = [
    [295, 138], [308, 118], [322,  94], [338,  70], [356,  46],
    [376,  24], [398,   9], [417,   2], [434,   0], [454,   0],
    [470,   1], [478,   4], // broad jagged crest at top frame y=0..8
    [496,  14], [516,  30], [536,  48], [556,  66],
    [578,  84], [602, 102], [630, 124]
  ];

  // Right valley spur extending off right frame (x=1100..1280 -> 550..640, y=75..260 -> 37..130)
  const RIGHT_SPUR_PTS = [
    [546,  64], [566,  52], [588,  44], [614,  40], [640,  38]
  ];

  // Huchuy Picchu rounded emerald dome tucked at saddle (x=520..735, y=134..275 -> 260..368, 67..138)
  const HUCHUY_PTS = [
    [258, 136], [270, 112], [284,  90], [298,  74], [312,  67],
    [326,  68], [340,  76], [354,  92], [368, 116], [376, 138]
  ];

  // Left jungle canyon spur (x=0..460 -> 0..230, peak x=235, y=98 -> 118, 49)
  // Plunges dramatically down far-left edge (x=0..165, y=240..660 -> 0..82, 120..330)
  const LEFT_SPUR_PTS = [
    [  0, 290], [ 14, 240], [ 28, 190], [ 44, 146], [ 62, 108],
    [ 80,  78], [ 96,  59], [108,  51], [118,  49], // sharp sugarloaf peak
    [130,  53], [146,  64], [164,  78], [184,  94], [206, 110], [230, 128]
  ];

  // Central sculpted granite ridge spine dividing sunlit left face & shadowed right face of Huayna Picchu
  const HUAYNA_SPINE_X_OF_Y = [
    [  0, 442], [ 18, 440], [ 44, 434], [ 76, 424], [112, 412], [152, 400]
  ];

  // Crisp sunlit cumulus cloud lobes (cx, cy, rx, ry, weight)
  // Upper-left (x1280=0..380, y1280=0..85 -> x640=0..190, y640=0..42.5)
  // Upper-right (x1280=1080..1280, y1280=0..95 -> x640=540..640, y640=0..47.5)
  const CLOUD_LOBES = [
    // Upper-left sunlit cumulus bank
    [ 18, 22, 34, 12, 0.96],
    [ 52, 18, 36, 13, 1.04],
    [ 92, 22, 38, 12, 0.98],
    [132, 26, 34, 10, 0.90],
    [164, 30, 24,  8, 0.80],
    [ 38, 10, 24, 10, 0.86],
    [ 74,  9, 26, 11, 0.94],
    [112, 13, 24,  9, 0.84],
    [146, 18, 18,  7, 0.72],
    [ 10, 32, 26,  6, 0.76],
    [ 68, 31, 42,  6, 0.82],
    [122, 34, 32,  5, 0.72],
    // Upper-right sunlit cumulus bank
    [562, 24, 28, 10, 0.86],
    [594, 18, 34, 13, 1.02],
    [628, 20, 32, 14, 1.06],
    [580, 32, 30,  7, 0.80],
    [618, 34, 34,  8, 0.86],
    [608,  8, 24, 10, 0.88],
    [636, 10, 20, 10, 0.82],
    [554, 16, 16,  7, 0.68]
  ];

  // Precomputed 640-column profile buffers + exported 320-element HORIZON_Y
  const farAndesY  = new Float32Array(W);
  const midValleyY = new Float32Array(W);
  const huaynaY    = new Float32Array(W);
  const rightSpurY = new Float32Array(W);
  const huchuyY    = new Float32Array(W);
  const leftSpurY  = new Float32Array(W);
  const spineXBuf  = new Float32Array(H);
  const HORIZON_Y  = new Int16Array(320);

  function buildMountainProfiles() {
    for (let x = 0; x < W; x++) {
      // Far sapphire Andes ridge
      if (x <= 362) {
        const crag = (ridge3(x * 0.064 + 2.1, 1.7) - 0.5) * 4.2;
        const peakLock = smoothstep(0, 10, Math.abs(x - 220)) * smoothstep(0, 8, Math.abs(x - 282));
        farAndesY[x] = evalProfile(FAR_ANDES_PTS, x) - crag * peakLock;
      } else {
        farAndesY[x] = 999;
      }

      // Mid-far valley mountain ridge (left side)
      if (x <= 264) {
        midValleyY[x] = evalProfile(MID_VALLEY_PTS, x) + (fbm2(x * 0.045 + 6.4, 2.9) - 0.5) * 4.2;
      } else {
        midValleyY[x] = 999;
      }

      // Colossal hero Huayna Picchu
      if (x >= 295 && x <= 630) {
        const base = evalProfile(HUAYNA_PTS, x);
        const crag = (ridge3(x * 0.088 + 4.3, 3.6) - 0.5) * 4.6;
        // Keep crest firmly anchored right along top edge y=0..4
        const topLock = smoothstep(0, 18, Math.abs(x - 446));
        huaynaY[x] = Math.max(0, base - crag * topLock);
      } else {
        huaynaY[x] = 999;
      }

      // Right valley spur extending off right frame
      if (x >= 546) {
        const crag = (fbm2(x * 0.052 + 8.1, 5.2) - 0.5) * 4.5;
        rightSpurY[x] = evalProfile(RIGHT_SPUR_PTS, x) + crag;
      } else {
        rightSpurY[x] = 999;
      }

      // Huchuy Picchu rounded dome at saddle
      if (x >= 258 && x <= 376) {
        const base = evalProfile(HUCHUY_PTS, x);
        const canopyBump = (fbm2(x * 0.14 + 3.7, 8.3) - 0.5) * 3.0;
        huchuyY[x] = base + canopyBump;
      } else {
        huchuyY[x] = 999;
      }

      // Left jungle canyon spur plunging off far-left edge
      if (x <= 230) {
        const base = evalProfile(LEFT_SPUR_PTS, x);
        const crag = (ridge3(x * 0.095 + 1.8, 5.4) - 0.5) * 3.8;
        const bump = (fbm2(x * 0.15 + 7.2, 1.9) - 0.5) * 2.8;
        const tipLock = smoothstep(0, 7, Math.abs(x - 118));
        leftSpurY[x] = base - (crag * 0.7 - bump * 0.5) * tipLock;
      } else {
        leftSpurY[x] = 999;
      }
    }

    for (let y = 0; y < H; y++) {
      spineXBuf[y] = evalProfile(HUAYNA_SPINE_X_OF_Y, y) + (fbm2(y * 0.075, 3.8) - 0.5) * 5.2;
    }

    // Export 320-element horizon profile in 1280x720 coordinates
    for (let i = 0; i < 320; i++) {
      const x640 = i * 2;
      const top640 = Math.min(farAndesY[x640], midValleyY[x640], huaynaY[x640], rightSpurY[x640], huchuyY[x640], leftSpurY[x640], 180);
      HORIZON_Y[i] = Math.round(top640 * 2);
    }
  }

  buildMountainProfiles();
  PC.MachuPicchuPasses.HORIZON_Y = HORIZON_Y;

  // Ordered Bayer RGB mixer (Zero-GC inline helper returns into out RGB array)
  function mixRgbDither(out, a, b, t, bayer) {
    const tc = clamp(t, 0, 1);
    const k = tc + bayer * 0.18;
    if (k <= 0.02) {
      out[0] = a[0]; out[1] = a[1]; out[2] = a[2];
      return;
    }
    if (k >= 0.98) {
      out[0] = b[0]; out[1] = b[1]; out[2] = b[2];
      return;
    }
    const f = clamp(Math.round(tc * 5 + bayer * 0.8) * 0.2, 0, 1);
    out[0] = Math.round(a[0] + (b[0] - a[0]) * f);
    out[1] = Math.round(a[1] + (b[1] - a[1]) * f);
    out[2] = Math.round(a[2] + (b[2] - a[2]) * f);
  }

  // Sample cumulus cloud density from overlapping puffs + fbm3 turbulence
  function sampleCloudDensity(x, y, turbBig, turbFine) {
    if (y > 49 || (x > 205 && x < 525)) return 0;
    let sum = 0;
    for (let i = 0; i < CLOUD_LOBES.length; i++) {
      const p = CLOUD_LOBES[i];
      const dx = (x - p[0]) / p[2];
      const dy = (y - p[1]) / p[3];
      const r2 = dx * dx + dy * dy;
      if (r2 < 1.0) {
        const w = 1.0 - r2;
        sum += w * w * p[4];
      }
    }
    if (sum <= 0.02) return 0;
    return sum + (turbBig - 0.5) * 0.36 + (turbFine - 0.5) * 0.22;
  }

  // Deterministic LCG PRNG for crisp 1280x720 foliage & rock details
  function seeded(seed) {
    let s = seed | 0;
    return function () {
      s = (Math.imul(s, 1664525) + 1013904223) | 0;
      return (s >>> 0) * 2.3283064365386963e-10;
    };
  }

  // ---- Crisp 1280x720 Post-Shader Detail Overlays ----

  // 1. Contoured Inca summit ruins anchored snugly into Huayna Picchu's upper rock face
  function drawHuaynaSummitTerraces(ctx) {
    // Stepped short ashlar ledges following the ridge slope (NOT wide horizontal bars)
    const ledges = [
      // [x, y, w, h, isLeftSunlit]
      [856, 40, 14, 3, true],
      [868, 42, 10, 3, false],
      [850, 49, 18, 4, true],
      [867, 51, 14, 4, false],
      [845, 59, 20, 4, true],
      [864, 61, 18, 4, false],
      [854, 70, 16, 4, true],
      [870, 72, 17, 4, false]
    ];

    for (let i = 0; i < ledges.length; i++) {
      const l = ledges[i];
      const tx = l[0];
      const ty = l[1];
      const tw = l[2];
      const th = l[3];
      const lit = l[4];

      // Deep recessed rock shadow anchoring ledge into cliff face
      ctx.fillStyle = lit ? '#2b3b44' : '#192a36';
      ctx.fillRect(tx - 1, ty + th, tw + 2, 2);
      ctx.fillRect(tx + tw, ty + 1, 2, th);

      // Tapered dry-stone masonry matching peak's upper-left -> right shadow gradient
      ctx.fillStyle = lit ? '#9a9a90' : '#4d606e';
      ctx.fillRect(tx, ty + 1, tw, th - 1);
      ctx.fillStyle = lit ? '#b8b5a7' : '#647684';
      ctx.fillRect(tx, ty + 1, Math.max(3, Math.floor(tw * 0.52)), 1);

      // Irregular ashlar vertical seams
      ctx.fillStyle = lit ? '#596366' : '#2d3f4c';
      for (let bx = tx + 4; bx < tx + tw - 1; bx += 5) {
        ctx.fillRect(bx, ty + 1, 1, th - 1);
      }

      // Subtle dark-olive high-altitude moss lip integrated with cliff flora
      ctx.fillStyle = lit ? '#4f7d4c' : '#285042';
      ctx.fillRect(tx, ty, tw, 1);
    }

    // Tiny weathered Inca watch-shelter nestled into crest pocket (x=858, y=35)
    ctx.fillStyle = '#a8a698';
    ctx.fillRect(858, 35, 5, 5);
    ctx.fillStyle = '#536572';
    ctx.fillRect(863, 35, 4, 5);
    ctx.fillStyle = '#1b2b34';
    ctx.fillRect(860, 37, 2, 3);
    ctx.fillStyle = '#3b4240';
    ctx.fillRect(857, 34, 11, 1);
  }

  // 2. Jagged organic 16-bit cloud-forest canopy clump (NO stacked rectangles!)
  function drawCanopyCluster(ctx, cx, cy, rx, ry, shadow, shade, mid, lit, rim, rng) {
    const ix = Math.round(cx);
    const iy = Math.round(cy);
    const h = Math.max(5, Math.round(ry * 2));
    const w = Math.max(6, Math.round(rx * 2));

    // Draw organic scalloped silhouette scanline by scanline with irregular leaf teeth
    for (let dy = -Math.floor(h * 0.5); dy <= Math.floor(h * 0.5); dy++) {
      const v = dy / Math.max(1, h * 0.5);
      const env = Math.sqrt(Math.max(0, 1.0 - v * v));
      const toothL = Math.floor((rng() - 0.35) * 3);
      const toothR = Math.floor((rng() - 0.35) * 3);
      const hw = Math.max(2, Math.round(w * 0.5 * env));
      const x0 = ix - hw + toothL;
      const x1 = ix + hw + toothR;
      const span = Math.max(2, x1 - x0);

      // Undercarriage dark shadow pocket along bottom third
      if (v > 0.32) {
        ctx.fillStyle = shadow;
        ctx.fillRect(x0, iy + dy, span, 1);
      } else if (v > -0.05) {
        ctx.fillStyle = shade;
        ctx.fillRect(x0, iy + dy, span, 1);
        ctx.fillStyle = mid;
        ctx.fillRect(x0, iy + dy, Math.max(2, Math.round(span * 0.62)), 1);
      } else {
        // Upper crown: mid emerald right, sunlit olive-lime left, crisp rim highlights
        ctx.fillStyle = mid;
        ctx.fillRect(x0, iy + dy, span, 1);
        ctx.fillStyle = lit;
        ctx.fillRect(x0, iy + dy, Math.max(2, Math.round(span * 0.52)), 1);
        if (rim && v < -0.45 && span >= 5) {
          ctx.fillStyle = rim;
          ctx.fillRect(x0 + 1, iy + dy, Math.max(1, Math.round(span * 0.28)), 1);
        }
      }
    }
  }

  // 3. Organic cascading 16-bit cloud-forest canopy along left canyon spur & Huchuy dome
  function drawCloudForestClusters(ctx) {
    const rng = seeded(19110724);

    const deepCanopyTone = ['#0a1d21', '#11302c', '#1c4a3a', '#306a44', '#508f4f'];
    const midCanopyTone  = ['#0e2926', '#183f33', '#275c3e', '#408048', '#6ca858'];
    const litCanopyTone  = ['#15362b', '#235138', '#367544', '#559650', '#86be62'];

    // Plunging left canyon spur flank canopy (strictly clamped inside leftSpurY silhouette + 6px inset)
    for (let i = 0; i < 82; i++) {
      const y = 132 + Math.pow(rng(), 0.88) * 535;
      const xMax = y < 270 ? 250 : (y < 420 ? 196 : 158);
      const x = 16 + rng() * (xMax - 16);
      const rx = 4.5 + rng() * 6.5;
      const ry = 3.5 + rng() * 4.5;
      const xL = clamp(Math.floor((x - rx) * 0.5) - 2, 0, 229);
      const xC = clamp(Math.round(x * 0.5), 0, 229);
      const xR = clamp(Math.ceil((x + rx) * 0.5) + 2, 0, 229);
      const minSurfaceY = Math.max(leftSpurY[xL], leftSpurY[xC], leftSpurY[xR]) * 2;
      if (y - ry < minSurfaceY + 6) continue;
      const edgeNorm = clamp(x / 185, 0, 1);
      const pal = edgeNorm < 0.34 ? deepCanopyTone : (rng() > 0.44 ? midCanopyTone : litCanopyTone);
      drawCanopyCluster(ctx, x, y, rx, ry, pal[0], pal[1], pal[2], pal[3], pal[4], rng);
    }

    // Fine serrated canopy tufts strictly anchored inside the plunging left cliff flank (x=10..136, y=240..630)
    for (let y = 248; y < 632; y += 15) {
      const cx = 18 + rng() * 96;
      const cy = y + (rng() - 0.5) * 8;
      const rx = 5 + rng() * 4.5;
      const ry = 4 + rng() * 3.0;
      const xL = clamp(Math.floor((cx - rx) * 0.5) - 2, 0, 229);
      const xC = clamp(Math.round(cx * 0.5), 0, 229);
      const xR = clamp(Math.ceil((cx + rx) * 0.5) + 2, 0, 229);
      const minSurfaceY = Math.max(leftSpurY[xL], leftSpurY[xC], leftSpurY[xR]) * 2;
      if (cy - ry >= minSurfaceY + 6) {
        drawCanopyCluster(ctx, cx, cy, rx, ry,
          '#0c2423', '#15392d', '#22553a', '#3a7846', '#62a154', rng);
      }
    }

    // Delicate organic tree-crown tufts across Huchuy Picchu dome (no blocky stamps!)
    for (let i = 0; i < 42; i++) {
      const ang = rng() * Math.PI;
      const dist = Math.sqrt(rng()) * 0.94;
      const cx = 626 + Math.cos(ang) * dist * 88;
      const cy = 250 - Math.sin(ang) * dist * 100;
      const isLeftLit = cx < 630;
      const pal = isLeftLit ? litCanopyTone : midCanopyTone;
      drawCanopyCluster(ctx, cx, cy, 3.8 + rng() * 3.6, 2.8 + rng() * 2.5, pal[0], pal[1], pal[2], pal[3], isLeftLit ? pal[4] : null, rng);
    }
  }

  // ---- Main Pass 1 Entrypoint ----

  function renderPass1(ctx, _mask, _cfg, _kits) {
    const off = document.createElement('canvas');
    off.width = W;
    off.height = H;
    const octx = off.getContext('2d');
    const img = octx.createImageData(W, H);
    const data = img.data;

    // Reusable RGB scratch array (Strict Zero-GC inside 230k pixel loop)
    const col = [0, 0, 0];
    const tmpA = [0, 0, 0];
    const tmpB = [0, 0, 0];
    const mistCol = [200, 236, 250];
    const valleyMistCol = [166, 218, 240];
    const gorgeMistCol = [104, 162, 192];

    for (let y = 0; y < H; y++) {
      const by4 = (y & 3) << 2;
      // Rich cobalt at top tapering smoothly into cerulean and misty cyan horizon
      const skyT = clamp(Math.pow(clamp(y / 145, 0, 1), 0.92), 0, 1);
      const spineX = spineXBuf[y];

      for (let x = 0; x < W; x++) {
        const bayer = BAYER4[by4 | (x & 3)];
        const pIdx = (y * W + x) << 2;

        // 1. Bright High-Altitude Andean Cobalt-Cerulean Sky
        const skyQ = quantize(SKY_PAL, skyT, bayer, 0.85);
        col[0] = skyQ[0]; col[1] = skyQ[1]; col[2] = skyQ[2];

        // 2. Crisp 16-Bit Sunlit Cumulus Clouds (upper-left & upper-right only)
        if (y < 49 && (x < 205 || x > 525)) {
          const tBig = fbm3(x * 0.055 + 1.4, y * 0.095 + 2.8);
          const tFine = fbm2(x * 0.14 + 5.7, y * 0.19 + 4.1);
          const cd = sampleCloudDensity(x, y, tBig, tFine);
          if (cd > 0.36) {
            // Daylight upper-left illumination: crowns crisp white, bellies cool sky-blue
            const topLight = smoothstep(38, 8, y) * 0.62;
            const puffLight = smoothstep(0.36, 0.86, cd) * 0.42;
            const sunSide = x < 205 ? 0.10 : 0.04;
            const cLit = clamp(0.14 + topLight + puffLight + sunSide, 0, 1);
            const cCol = quantize(CLOUD_PAL, cLit, bayer, 0.72);
            const cBlend = smoothstep(0.36, 0.48, cd);
            mixRgbDither(col, col, cCol, cBlend, bayer);
          }
        }

        // 3. Layered Deep Sapphire / Steel-Blue Far Andes Peak (organic ridge curves + Bayer dithering)
        const faTop = farAndesY[x];
        if (y >= faTop && y < 310) {
          const depth = clamp((y - faTop) / 145, 0, 1);
          // Organic fbm-modulated ridge curves matching the natural far-left valley ridge
          const rWobbleA = (fbm2(y * 0.048 + 3.1, x * 0.012 + 1.4) - 0.5) * 26.0;
          const rWobbleB = (fbm2(y * 0.062 + 7.4, 4.9) - 0.5) * 18.0;
          const mainSpine = 220 - (y - 14) * 0.34 + rWobbleA;
          const eastSpine = 282 - (y - 16) * 0.22 + rWobbleB;

          const f0 = fbm3((x + y * 0.28) * 0.052 + 2.3, y * 0.064 + 1.7);
          const fx = fbm3((x + 2.2 + y * 0.28) * 0.052 + 2.3, y * 0.064 + 1.7);
          const fy = fbm3((x + (y + 2.2) * 0.28) * 0.052 + 2.3, (y + 2.2) * 0.064 + 1.7);
          const slopeGrad = (f0 - fx) * 2.6 + (f0 - fy) * 1.5;

          // Softly blend sunlit upper-left slopes vs shadowed sapphire slopes (zero hard stripes!)
          const litBlendA = smoothstep(mainSpine + 12, mainSpine - 14, x);
          const litBlendB = smoothstep(eastSpine + 10, eastSpine - 10, x) * smoothstep(mainSpine + 8, mainSpine + 36, x) * 0.65;
          const sunMix = clamp(Math.max(litBlendA, litBlendB), 0, 1);
          const lit = clamp(0.32 + sunMix * 0.28 + slopeGrad - depth * 0.24, 0, 1);

          const faLitQ = quantize(FAR_ANDES_LIT_PAL, lit, bayer, 0.76);
          const faShQ  = quantize(FAR_ANDES_SHADE_PAL, lit, bayer, 0.76);
          mixRgbDither(col, faShQ, faLitQ, sunMix, bayer);

          // Subtle aerial valley mist fading gently toward lower gorge depth
          if (depth > 0.45) {
            mixRgbDither(col, col, mistCol, smoothstep(0.45, 0.98, depth) * 0.42, bayer);
          }
          // Crisp airy crest rim highlight
          if (y - faTop < 1.2) {
            col[0] = sunMix > 0.5 ? 156 : 94;
            col[1] = sunMix > 0.5 ? 210 : 162;
            col[2] = sunMix > 0.5 ? 240 : 214;
          }
        }

        // 4. Mid-Far Left Valley Mountain Ridge extending organically down into deep canyon (no y cutoff!)
        const mvTop = midValleyY[x];
        if (y >= mvTop) {
          const depth = clamp((y - mvTop) / 170, 0, 1);
          const m0 = fbm3((x + y * 0.40) * 0.058 + 4.9, y * 0.068 + 1.3);
          const mx = fbm3((x + 2.0 + y * 0.40) * 0.058 + 4.9, y * 0.068 + 1.3);
          const my = fbm3((x + (y + 2.0) * 0.40) * 0.058 + 4.9, (y + 2.0) * 0.068 + 1.3);
          const valleySpine = 84 - (y - 88) * 0.35;
          const sunFacet = x < valleySpine ? 0.14 : -0.06;
          const lit = clamp(0.46 + sunFacet + (m0 - mx) * 2.4 + (m0 - my) * 1.4 - depth * 0.24, 0, 1);
          const mvQ = quantize(MID_VALLEY_PAL, lit, bayer, 0.68);
          col[0] = mvQ[0]; col[1] = mvQ[1]; col[2] = mvQ[2];

          // Smooth blue-cyan atmospheric haze between ridge layers
          const hazeT = smoothstep(mvTop, mvTop + 6, y) * smoothstep(0.32, 0.96, depth) * 0.36;
          if (hazeT > 0.02) {
            mixRgbDither(col, col, valleyMistCol, hazeT, bayer);
          }
          if (y - mvTop < 1.1) {
            col[0] = 136; col[1] = 194; col[2] = 216;
          }
        }

        // 5. Right Valley Spur receding off far-right frame (x=546..640, y=37..135)
        const rsTop = rightSpurY[x];
        if (y >= rsTop && y < 145) {
          const depth = clamp((y - rsTop) / 86, 0, 1);
          const r0 = fbm3(x * 0.075 + 9.2, y * 0.088 + 4.6);
          const rx = fbm3((x + 2.0) * 0.075 + 9.2, y * 0.088 + 4.6);
          const lit = clamp(0.40 + (r0 - rx) * 2.4 - depth * 0.25, 0, 1);
          const rsQ = quantize(HUAYNA_FOREST_SHADE_PAL, lit, bayer, 0.55);
          col[0] = rsQ[0]; col[1] = rsQ[1]; col[2] = rsQ[2];
        }

        // 6. MASSIVE Hero Peak — Huayna Picchu (x=295..630, crests right to y=0..4)
        const hTop = huaynaY[x];
        if (y >= hTop && y < 168) {
          const hNorm = clamp(y / 150, 0, 1);
          const dxSpine = x - spineX;
          const isLitSide = dxSpine < 0;

          // Dramatic anisotropic vertical-diagonal granite striations fanning down from crest
          const fanScale = 0.72 + (1.0 - hNorm) * 0.48;
          const sx = (x - 442) * 0.068 * fanScale + 442 * 0.025;
          const sy = y * 0.036;
          const stria0 = ridge3(sx + 2.4, sy + 1.1);
          const striaX = ridge3(sx + 2.54, sy + 1.1);
          const striaY = ridge3(sx + 2.4, sy + 1.24);

          const crag0 = fbm3(x * 0.078 + 5.3, y * 0.095 + 2.2);
          const cragX = fbm3((x + 1.6) * 0.078 + 5.3, y * 0.095 + 2.2);
          const cragY = fbm3(x * 0.078 + 5.3, (y + 1.6) * 0.095 + 2.2);

          // Combined steep granite relief + upper-left sun directional dot product
          const r0 = stria0 * 0.64 + crag0 * 0.36;
          const rx = striaX * 0.64 + cragX * 0.36;
          const ry = striaY * 0.64 + cragY * 0.36;
          const sunDot = (r0 - rx) * 3.8 + (r0 - ry) * 2.2;

          // Upper granite face & sheer vertical ribs stay exposed rock; flanks hold lush cloud-forest
          const mossNoise = fbm3(x * 0.09 + 11.4, y * 0.105 + 6.7);
          const distFromCore = Math.abs(dxSpine) / 96;
          const rockBias = smoothstep(0.68, 0.18, hNorm) * 0.28 + smoothstep(0.55, 0.08, distFromCore) * 0.30 + (stria0 - 0.5) * 0.42;
          const isRock = (rockBias + (1.0 - mossNoise) * 0.24) > 0.48;

          if (isLitSide) {
            let lit = 0.50 + sunDot + smoothstep(0.70, 0.0, hNorm) * 0.14;
            if (dxSpine > -7) lit += (7 + dxSpine) * 0.04;
            lit = clamp(lit, 0, 1);
            const hQ = quantize(isRock ? HUAYNA_ROCK_LIT_PAL : HUAYNA_FOREST_LIT_PAL, lit, bayer, 0.48);
            col[0] = hQ[0]; col[1] = hQ[1]; col[2] = hQ[2];
          } else {
            let lit = 0.34 + sunDot * 0.85 + smoothstep(0.55, 0.0, hNorm) * 0.10;
            // Subtle sunlit ribs catching upper-left light on steeper ridges
            if (stria0 > 0.72 && sunDot > 0.15) lit += 0.16;
            lit = clamp(lit, 0, 1);
            const hQ = quantize(isRock ? HUAYNA_ROCK_SHADE_PAL : HUAYNA_FOREST_SHADE_PAL, lit, bayer, 0.48);
            col[0] = hQ[0]; col[1] = hQ[1]; col[2] = hQ[2];
          }

          // Deep dramatic shadow cleft along central rock crest spine
          if (Math.abs(dxSpine) < 1.1 && y > 4 && y < 138) {
            col[0] = 22; col[1] = 36; col[2] = 46;
          }

          // Crisp sunlit rim highlight along upper-left edge
          if (y - hTop < 1.3 && x < 448) {
            col[0] = isRock ? 216 : 148;
            col[1] = isRock ? 212 : 186;
            col[2] = isRock ? 200 : 106;
          }
        }

        // 7. Huchuy Picchu rounded emerald dome tucked at saddle (x=258..376, y=67..138)
        const huTop = huchuyY[x];
        if (y >= huTop && y < 146) {
          const depth = clamp((y - huTop) / 72, 0, 1);
          const domeNorm = (x - 314) / 56;
          const n0 = fbm3(x * 0.11 + 3.8, y * 0.12 + 7.1);
          const nx = fbm3((x + 1.8) * 0.11 + 3.8, y * 0.12 + 7.1);
          const ny = fbm3(x * 0.11 + 3.8, (y + 1.8) * 0.12 + 7.1);
          const domeLight = clamp(-domeNorm * 0.32 + 0.48 + (n0 - nx) * 2.5 + (n0 - ny) * 1.8 - depth * 0.22, 0, 1);
          const hucQ = quantize(HUCHUY_PAL, domeLight, bayer, 0.52);
          col[0] = hucQ[0]; col[1] = hucQ[1]; col[2] = hucQ[2];

          // Subtle small rock outcrop peeking on shadowed side
          if (domeNorm > 0.18 && domeNorm < 0.52 && y > 86 && y < 118 && n0 > 0.66) {
            const rkQ = quantize(HUAYNA_ROCK_SHADE_PAL, clamp(0.45 + (n0 - nx) * 2.2, 0, 1), bayer, 0.46);
            col[0] = rkQ[0]; col[1] = rkQ[1]; col[2] = rkQ[2];
          }

          if (y - huTop < 1.2 && domeNorm < 0.25) {
            col[0] = 142; col[1] = 182; col[2] = 96;
          }
        }

        // 8. Receding misty blue-green Urubamba canyon ridge behind far-left plunging spur (zero seam!)
        const canyonCrest = 112 + x * 0.24 + (fbm2(x * 0.048 + 3.1, 2.2) - 0.5) * 9.0;
        if (x < 185 && y >= canyonCrest) {
          const gDepth = clamp((y - canyonCrest) / 215, 0, 1);
          const g0 = fbm3((x + y * 0.32) * 0.055 + 7.2, y * 0.062 + 1.4);
          const gx = fbm3((x + 2.0 + y * 0.32) * 0.055 + 7.2, y * 0.062 + 1.4);
          const gLit = clamp(0.44 + (g0 - gx) * 2.2 - gDepth * 0.24, 0, 1);
          const gQ = quantize(GORGE_BG_PAL, gLit, bayer, 0.62);
          const cEdge = smoothstep(canyonCrest, canyonCrest + 7, y) * smoothstep(185, 110, x);
          mixRgbDither(tmpA, gQ, gorgeMistCol, smoothstep(0.0, 0.95, gDepth) * 0.34, bayer);
          mixRgbDither(col, col, tmpA, cEdge, bayer);
        }

        // 9. Left Jungle Canyon Spur (peak x=118, y=49, plunging far-left all the way to bottom edge)
        const lsTop = leftSpurY[x];
        if (y >= lsTop) {
          const depth = clamp((y - lsTop) / 145, 0, 1);
          const spurSpine = 118 - (y - 49) * 0.24;
          const isSunLeft = x < spurSpine;

          const f0 = fbm3(x * 0.095 + 4.1, y * 0.105 + 3.2);
          const fx = fbm3((x + 1.8) * 0.095 + 4.1, y * 0.105 + 3.2);
          const fy = fbm3(x * 0.095 + 4.1, (y + 1.8) * 0.105 + 3.2);

          const lit = clamp((isSunLeft ? 0.50 : 0.30) + (f0 - fx) * 2.9 + (f0 - fy) * 1.9 - depth * 0.24, 0, 1);
          // Exposed dark-grey granite crags cutting vertically near summit peak
          const rockMask = fbm2(x * 0.11 + 8.3, y * 0.046 + 2.1);
          const isSpurRock = rockMask > 0.64 && y < lsTop + 68 && x > 68 && x < 164;

          const lsQ = quantize(isSpurRock ? LEFT_SPUR_ROCK_PAL : LEFT_SPUR_FOREST_PAL, lit, bayer, 0.56);
          col[0] = lsQ[0]; col[1] = lsQ[1]; col[2] = lsQ[2];

          // Deep misty gorge shadow along plunging far-left cliff edge (smooth diagonal blend)
          if (x < 56 && y > 130) {
            const gorgeShadow = smoothstep(56, 2, x) * smoothstep(130, 220, y) * 0.42;
            tmpB[0] = 18; tmpB[1] = 48; tmpB[2] = 60;
            mixRgbDither(col, col, tmpB, gorgeShadow, bayer);
          }

          if (y - lsTop < 1.3 && isSunLeft) {
            col[0] = 134; col[1] = 176; col[2] = 94;
          }
        }

        // 10. Undulating Emerald Andean Mountainside Base (strictly right of plunging left canyon!)
        if (x >= 96) {
          const leftRamp = smoothstep(96, 178, x);
          const baseStart = 132 + Math.sin(x * 0.015 + 0.8) * 6 + (1.0 - leftRamp) * 120;
          if (y >= baseStart) {
            const dNorm = clamp((y - baseStart) / 180, 0, 1);
            const t0 = fbm3(x * 0.032 + 2.7, y * 0.048 + 4.3);
            const tx = fbm3((x + 2.2) * 0.032 + 2.7, y * 0.048 + 4.3);
            const ty = fbm3(x * 0.032 + 2.7, (y + 2.2) * 0.048 + 4.3);
            const lit = clamp(0.42 + (t0 - tx) * 2.4 + (t0 - ty) * 1.5 - dNorm * 0.14, 0, 1);
            const sQ = quantize(SLOPE_BASE_PAL, lit, bayer, 0.68);
            const blend = smoothstep(baseStart, baseStart + 14, y) * leftRamp;
            mixRgbDither(col, col, sQ, blend, bayer);
          }
        }

        data[pIdx] = col[0];
        data[pIdx + 1] = col[1];
        data[pIdx + 2] = col[2];
        data[pIdx + 3] = 255;
      }
    }

    octx.putImageData(img, 0, 0);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(off, 0, 0, W * 2, H * 2);
    off.width = 0;
    off.height = 0;

    // Crisp 1280x720 details: Huayna Picchu summit terraces + chunky cloud-forest clusters
    drawHuaynaSummitTerraces(ctx);
    drawCloudForestClusters(ctx);
  }

  PC.MachuPicchuPasses.pass1 = renderPass1;
})(window);
