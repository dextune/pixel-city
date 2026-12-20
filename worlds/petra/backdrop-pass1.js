/* ==========================================================================
   World Pack: Petra, Jordan — backdrop-pass1.js (Round 3 Master 1x1 Native)
   Track B — Monumental Landmark (1280x720 16-bit pixel art)
   Native 1280x720 pixel-shader buffer powered by PixelCity.ShaderKit:
   - Smooth 16-stop twilight-cobalt -> mauve -> apricot -> sunlit-peach sky
     with sparse single-pixel zenith stars & elongated broken cirrus wisps
   - Dual-tier sculpted Nubian sandstone mesa skyline (distant dusky rose
     ridge tier at y=46..72 + bold foreground mesa crown at y=58..94)
   - Arched cavern brow recess matching Pass 2 cavernOuterY(x) cleanly so
     warm striated sandstone continues solidly past both upper arch corners
     with zero dark rectangular notches & soft 6-10px reveal fade (no dots)
   - Broad angular cross-bedded sandstone Siq walls with staggered vertical
     block joints that STOP on dipping bedding ledges (zero melting-wax
     curtains) and crisp 2-5px solid facet-lit inward rock-nose bevels
   - Organic curved cliff-base contour cliffBaseY(x) with drifted sand aprons
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity = global.PixelCity || {};
  PC.PetraPasses = PC.PetraPasses || {};

  const W = 1280;
  const H = 720;

  const SUN_ORIGIN_X = 385;
  const SUN_SLOPE_DX_DY = 0.62486935; // tan(32 deg)

  const LAYOUT = Object.freeze({
    skySlit: Object.freeze({ x0: 360, x1: 920, y0: 0, y1: 112 }),
    sandstoneFace: Object.freeze({ x0: 220, x1: 1060, y0: 46, y1: 526 }),
    alcove: Object.freeze({ x0: 368, x1: 912, y0: 84, y1: 508 }),
    floorY: 508,
    sunOriginX: SUN_ORIGIN_X,
    sunSlopeDxDy: SUN_SLOPE_DX_DY
  });

  // --------------------------------------------------------------------------
  // Stepped Pure Integer RGB Palettes
  // --------------------------------------------------------------------------

  const SKY_PAL = [
    [ 27,  32,  61], // #1b203d deep twilight-cobalt zenith
    [ 34,  37,  68], // #222544
    [ 43,  41,  78], // #2b294e
    [ 54,  45,  87], // #362d57
    [ 68,  52,  94], // #44345e
    [ 82,  60,  99], // #523c63 dusky mauve
    [104,  68, 102], // #684466
    [126,  77, 103], // #7e4d67
    [149,  87, 101], // #955765
    [172,  98, 100], // #ac6264
    [192, 111,  98], // #c06f62
    [206, 123,  98], // #ce7b62
    [217, 135,  98], // #d98762 warm apricot-rose
    [227, 150, 108], // #e3966c
    [237, 168, 122], // #eda87a
    [245, 186, 136]  // #f5ba88 sunlit peach horizon
  ];

  const WISP_PAL = [
    [118,  78, 103], // #764e67
    [164, 102, 102], // #a46666
    [208, 136, 108], // #d0886c
    [235, 174, 130], // #ebae82
    [249, 206, 162]  // #f9cea2
  ];

  // Secondary distant mesa ridge tier (atmospheric dusky rose-mauve haze)
  const FAR_MESA_PAL = [
    [ 98,  59,  76], // #623b4c
    [124,  70,  80], // #7c4650
    [152,  84,  86], // #985456
    [178, 102,  92], // #b2665c
    [204, 122,  99], // #cc7a63
    [222, 144, 110]  // #de906e
  ];

  // Primary foreground Nubian mesa crown (deep rich rose-terracotta)
  const MESA_PAL = [
    [ 52,  24,  38], // #341826
    [ 72,  32,  44], // #48202c
    [ 94,  40,  48], // #5e2830
    [118,  49,  52], // #763134
    [142,  60,  58], // #8e3c3a
    [164,  74,  64], // #a44a40
    [186,  90,  72], // #ba5a48
    [208, 110,  84], // #d06e54
    [226, 134,  98]  // #e28662
  ];

  // Recessed Nubian rose-terracotta sandstone face & shoulders
  const SANDSTONE_PAL = [
    [ 54,  28,  42], // #361c2a deep plum-violet shadow vein
    [ 72,  33,  46], // #48212e dark wine-plum
    [ 92,  43,  54], // #5c2b36 plum-mahogany band
    [112,  50,  58], // #70323a deep rose-umber
    [130,  56,  60], // #82383c iron-oxide rust
    [150,  66,  64], // #964240 crimson terracotta
    [168,  75,  68], // #a84b44 Nabataean terracotta
    [186,  89,  74], // #ba594a warm brick rose
    [196, 102,  79], // #c4664f rose-terracotta mid
    [214, 122,  92], // #d67a5c dusty salmon
    [228, 140, 104], // #e48c68 warm rose-ochre
    [240, 164, 124]  // #f0a47c sunlit peach-sandstone
  ];

  const VEIN_OCHRE = [228, 166, 112];
  const VEIN_PLUM  = [ 82,  42,  62];
  const SUN_GOLD   = [248, 198, 134];

  // Deep recessed rock-cut alcove cavity (clean behind Pass 2 Al-Khazneh)
  const ALCOVE_PAL = [
    [ 22,  14,  25], // #160e19 deepest vault shadow
    [ 28,  18,  30], // #1c121e recessed umber-plum
    [ 35,  22,  35], // #231623 cool carved depth
    [ 44,  25,  38], // #2c1926 warm plum-umber bounce
    [ 54,  30,  41]  // #361e29 subtle lower/right bounce
  ];

  // Left Siq canyon wall: angular plum-indigo to rose-rust cross-bedded blocks
  const LEFT_SIQ_PAL = [
    [ 25,  18,  32], // #191220 deep joint shadow
    [ 36,  24,  42], // #24182a indigo-plum base
    [ 51,  31,  51], // #331f33 core shadow plum
    [ 70,  37,  55], // #462537 shadowed wine
    [ 92,  46,  60], // #5c2e3c muted rose-umber
    [118,  57,  65], // #763941 warm rose-rust
    [144,  70,  69], // #904645 Nabataean rust
    [172,  88,  75], // #ac584b sunlit bounced terracotta
    [198, 110,  86]  // #c66e56 crisp rock-nose catchlight
  ];

  // Right Siq canyon wall: broader warm terracotta block faces + cool shadow steps
  const RIGHT_SIQ_PAL = [
    [ 24,  17,  31], // #18111f deep joint abyss
    [ 35,  23,  41], // #231729 dark plum-violet
    [ 53,  30,  49], // #351e31 core shadow rock
    [ 76,  38,  55], // #4c2637 deep burgundy-plum
    [102,  49,  61], // #66313d shadowed rose-rust
    [131,  62,  66], // #833e42 weathered sandstone
    [160,  77,  70], // #a04d46 warm terracotta slab
    [188,  96,  77], // #bc604d sunlit brick-rose
    [214, 120,  90], // #d6785a warm oblique bevel
    [228, 146, 104]  // #e49268 crisp facet nose highlight
  ];

  // Crisp inward-facing solid bevel highlights (2-5px on protruding rock noses only)
  const BEVEL_LEFT  = [210, 124,  92]; // #d27c5c
  const BEVEL_RIGHT = [226, 142, 102]; // #e28e66

  // Stepped sandy wadi floor + drifted rose-sand aprons
  const SAND_PAL = [
    [ 58,  36,  40], // #3a2428 concave toe AO
    [ 74,  48,  48], // #4a3030 shaded rose-umber sand
    [ 92,  58,  52], // #5c3a34 cool shadow sand
    [112,  69,  59], // #70453b dusky mid-dark sand
    [135,  82,  68], // #875244 mid rose-ochre sand
    [156,  98,  74], // #9c624a warm rose sand
    [172, 110,  80], // #ac6e50 sunlit apricot sand
    [186, 119,  85], // #ba7755 bright rose-ochre
    [206, 140,  97]  // #ce8c61 peak courtyard sun pool
  ];

  // --------------------------------------------------------------------------
  // Asymmetric Siq Silhouettes & Multi-Tier Mesa Curves (1280x720)
  // --------------------------------------------------------------------------

  const LEFT_SIQ_PTS = [
    [  0, 405], [ 72, 376], [156, 336], [260, 295],
    [352, 272], [442, 250], [510, 235], [576, 215],
    [646, 198], [720, 192]
  ];

  const RIGHT_SIQ_PTS = [
    [  0, 875], [ 84, 908], [168, 938], [280, 980],
    [366, 1008], [446, 1028], [510, 1045], [580, 1064],
    [648, 1078], [720, 1085]
  ];

  // Secondary stepped distant mesa ridge peeking at y=46..72 above foreground brow
  const FAR_MESA_PTS = [
    [280,  76], [358,  62], [428,  52], [492,  48],
    [556,  58], [620,  64], [692,  54], [768,  46],
    [844,  52], [918,  64], [1000, 74]
  ];

  // Primary foreground Nubian sandstone mesa crown towering cleanly above cavern arch
  const MESA_CROWN_PTS = [
    [210,  94], [280,  88], [344,  76], [412,  66],
    [474,  58], [528,  64], [582,  73], [642,  74],
    [694,  70], [752,  56], [820,  60], [880,  72],
    [940,  82], [1006, 90], [1070, 96]
  ];

  // Organic curved cliff-to-sand contour (eliminates razor horizontal y=508 line)
  const CLIFF_BASE_PTS = [
    [180, 526], [218, 514], [262, 502], [308, 512], [348, 503],
    [372, 509], [440, 508], [640, 508], [840, 508], [908, 509],
    [934, 501], [978, 514], [1024, 504], [1066, 518], [1100, 528]
  ];

  // Elongated multi-lobe desert cirrus filaments: [cx, cy, rx, ry, tilt, weight]
  const CIRRUS_FILAMENTS = [
    [468, 22, 138, 5.2, -0.02, 0.62],
    [560, 26,  92, 4.0, -0.01, 0.50],
    [672, 34, 168, 4.8, -0.02, 0.64],
    [814, 24, 134, 4.4, -0.03, 0.58],
    [518, 42, 122, 3.6,  0.01, 0.48],
    [762, 44, 142, 3.8, -0.02, 0.52]
  ];

  function anchorPin(y, a, b, c, d) {
    const m = Math.min(Math.abs(y - a), Math.abs(y - b), Math.abs(y - c), Math.abs(y - d));
    return Math.min(1, m / 36);
  }

  function getSK(kits) {
    return (kits && kits.ShaderKit) || PC.ShaderKit;
  }

  // Arched cavern brow curve matching backdrop-pass2.js cavernOuterY(x)
  function evalCavernOuterY(x, SK) {
    const dx = Math.abs(x - 640);
    const span = Math.max(0, dx - 76) / 212;
    const arch = Math.pow(span, 1.55) * 44;
    const crag = (SK.fbm2(x * 0.022 + 1.9, 4.3) - 0.5) * 8 +
                 (SK.ridge2(x * 0.045 + 3.1, 7.7) - 0.5) * 4;
    return 84 + arch + crag;
  }

  function evalFarMesaY(x, SK) {
    const base = SK.evalProfile(FAR_MESA_PTS, x);
    const crag = (SK.ridge3(x * 0.021 + 8.4, 1.9) - 0.5) * 8.5 +
                 (SK.fbm2(x * 0.055 + 3.7, 6.2) - 0.5) * 3.5;
    return base + crag;
  }

  function evalCliffCrown(x, SK) {
    const base = SK.evalProfile(MESA_CROWN_PTS, x);
    const crag = (SK.ridge3(x * 0.026 + 2.1, 4.7) - 0.5) * 10.5 +
                 (SK.fbm2(x * 0.068 + 9.4, 2.3) - 0.5) * 4.5;
    return base + crag;
  }

  function evalCliffBase(x, SK) {
    const base = SK.evalProfile(CLIFF_BASE_PTS, x);
    const edgeFactor = x < 374 ? SK.smoothstep(374, 342, x)
                     : (x > 906 ? SK.smoothstep(906, 938, x) : 0);
    if (edgeFactor <= 0.001) return base;
    const undul = (SK.fbm3(x * 0.024 + 5.7, 1.9) - 0.5) * 16.0 +
                  (SK.fbm2(x * 0.065 + 2.3, 8.1) - 0.5) * 6.5;
    return base + undul * edgeFactor;
  }

  function evalLeftEdge(y, SK) {
    const base = SK.evalProfile(LEFT_SIQ_PTS, y);
    const pin = anchorPin(y, 0, 260, 510, 720);
    const wave = (SK.fbm3(1.7, y * 0.016 + 3.1) - 0.5) * 20.0 * pin +
                 (SK.ridge3(5.3, y * 0.036 + 1.4) - 0.5) * 9.0 * (0.28 + 0.72 * pin);
    let bulge = 0;
    if (y > 124 && y < 208) bulge += SK.smoothstep(208, 174, y) * SK.smoothstep(124, 152, y) * 12.0;
    if (y > 372 && y < 448) bulge += SK.smoothstep(448, 412, y) * SK.smoothstep(372, 398, y) * 10.5;
    return base + wave + bulge;
  }

  function evalRightEdge(y, SK) {
    const base = SK.evalProfile(RIGHT_SIQ_PTS, y);
    const pin = anchorPin(y, 0, 280, 510, 720);
    const wave = (SK.fbm3(11.9, y * 0.015 + 6.8) - 0.5) * 21.0 * pin +
                 (SK.ridge3(16.1, y * 0.034 + 4.9) - 0.5) * 9.5 * (0.28 + 0.72 * pin);
    let bulge = 0;
    if (y > 96 && y < 186) bulge -= SK.smoothstep(186, 146, y) * SK.smoothstep(96, 126, y) * 14.0;
    if (y > 316 && y < 388) bulge -= SK.smoothstep(388, 356, y) * SK.smoothstep(316, 340, y) * 9.5;
    if (y > 452 && y < 502) bulge -= SK.smoothstep(502, 480, y) * SK.smoothstep(452, 468, y) * 7.5;
    return base + wave + bulge;
  }

  // Exported exact world-space contour queries for Pass 2 / Pass 3 / effects
  function leftCliffEdgeX(y) {
    const SK = PC.ShaderKit;
    return Math.round(evalLeftEdge(SK.clamp(y, 0, H), SK));
  }

  function rightCliffEdgeX(y) {
    const SK = PC.ShaderKit;
    return Math.round(evalRightEdge(SK.clamp(y, 0, H), SK));
  }

  function cliffCrownY(x) {
    const SK = PC.ShaderKit;
    return Math.round(evalCliffCrown(SK.clamp(x, 210, 1070), SK));
  }

  function farMesaY(x) {
    const SK = PC.ShaderKit;
    return Math.round(evalFarMesaY(SK.clamp(x, 280, 1000), SK));
  }

  function cliffBaseY(x) {
    const SK = PC.ShaderKit;
    return Math.round(evalCliffBase(SK.clamp(x, 0, W), SK));
  }

  function cavernOuterY(x) {
    const SK = PC.ShaderKit;
    return Math.round(evalCavernOuterY(SK.clamp(x, 360, 920), SK));
  }

  function blendToward(out, base, tint, amount, clamp) {
    const k = clamp(amount, 0, 1);
    out[0] = base[0] + (tint[0] - base[0]) * k;
    out[1] = base[1] + (tint[1] - base[1]) * k;
    out[2] = base[2] + (tint[2] - base[2]) * k;
  }

  function quantizeInto(out, pal, t, bayer, span, SK) {
    const c = SK.quantize(pal, t, bayer, span);
    out[0] = c[0];
    out[1] = c[1];
    out[2] = c[2];
  }

  // Cross-bedded angular sandstone block shader (shared helper for Left & Right Siq)
  // Vertical fractures warp organically, vary in width, and STOP on bedding ledges!
  function shadeSandstoneBlockWall(out, x, y, distEdge, edgeSlope, isRight, pal, bevelCol, SK) {
    const { clamp, smoothstep, hash2, fbm2, ridge3 } = SK;
    const wallSeed = isRight ? 37 : 13;
    const dipSign = isRight ? -0.088 : 0.102;
    const lowLift = smoothstep(470, 690, y) * 0.58;
    const farShade = (isRight ? smoothstep(1040, 1272, x) * 0.22 : smoothstep(230, 8, x) * 0.22) * (1.0 - lowLift);
    const baseAO = smoothstep(495, 712, y) * 0.13;
    const upperErode = smoothstep(235, 78, y);

    // Organic geological warp (extra wind erosion on upper Siq y=95..205)
    const warpAmp = 48.0 + upperErode * 24.0;
    const shearWarp = (fbm2(x * 0.009 + wallSeed, y * 0.008 + 4.1) - 0.5) * warpAmp +
                      (fbm2(x * 0.022 + 3.1, y * 0.018 + wallSeed) - 0.5) * (14.0 + upperErode * 8.0);
    // Curve lower bedding toes smoothly downward toward the shadowed sand platform
    const toeCurve = smoothstep(480, 720, y) * smoothstep(160, 0, distEdge) * 28.0;
    const bedY = y + x * dipSign + shearWarp - toeCurve;

    // Uneven natural bedding tiers with organic shelf step undulation
    const tierScale = 0.0145 + upperErode * 0.0038 * Math.sin(y * 0.026 + wallSeed);
    const shelfRipple = (fbm2(x * 0.028 + 11.7, y * 0.015 + wallSeed) - 0.5) * 0.36;
    const tierVal = bedY * tierScale + Math.sin(bedY * 0.027 + wallSeed) * (0.52 + upperErode * 0.32) + shelfRipple;
    const tierId = Math.floor(tierVal);
    const tierFrac = tierVal - tierId;

    // Fade horizontal ledge highlights smoothly before floor & break straight ledgeBot shelves
    const ledgeMask = smoothstep(565, 455, y);
    const shelfBreak = fbm2(x * 0.031 + wallSeed, tierId * 4.3);
    const ledgeTop = smoothstep(0.14, 0.01, tierFrac) * 0.18 * ledgeMask * (0.55 + 0.55 * shelfBreak);
    const ledgeBot = smoothstep(0.84, 0.99, tierFrac) * (0.24 * (0.55 + 0.45 * ledgeMask)) * (0.40 + 0.72 * shelfBreak);
    const tierTint = (hash2(tierId, wallSeed) - 0.5) * 0.20;

    // Irregular angular slab fractures warped by noise (extra tilt variation on upper Siq)
    const slabW = isRight ? (96 + (tierId & 3) * 28) : (88 + ((tierId + 1) & 3) * 24);
    const staggerX = hash2(tierId, wallSeed + 7) * 190.0;
    const fracWarp = (fbm2(x * 0.018 + 7.3, y * 0.024 + tierId * 1.7) - 0.5) * (26.0 + upperErode * 14.0);
    const baseTilt = isRight ? 0.20 : -0.18;
    const tiltVar = baseTilt + upperErode * (hash2(tierId, wallSeed + 31) - 0.5) * 0.44;
    const jointTilt = (y - tierId / 0.0145) * tiltVar;
    const bxVal = (x + staggerX + fracWarp + jointTilt) / slabW;
    const blockId = Math.floor(bxVal);
    const bxFrac = bxVal - blockId;

    // Skip ~40% of vertical joints & soften upper joints so cliffs read eroded, not masonry
    const hasJoint = hash2(blockId * 17 + wallSeed, tierId * 23) > 0.38;
    const jointDist = Math.min(bxFrac, 1.0 - bxFrac);
    const jointFade = (0.35 + 0.65 * Math.sin(tierFrac * 3.14159)) * (1.0 - upperErode * 0.46) * (0.45 + 0.55 * ledgeMask);
    const jointCrack = hasJoint ? smoothstep(0.042, 0.0, jointDist) * 0.28 * jointFade : 0;

    // Subtle secondary oblique fracture & facet variation inside broad unjointed slabs
    let subCrack = 0;
    let subFacet = 0;
    if (!hasJoint) {
      const diagCoord = (x * 0.019 + y * (isRight ? 0.009 : -0.008) + fracWarp * 0.032) + tierId * 0.61;
      const diagFrac = diagCoord - Math.floor(diagCoord);
      const dEdge = Math.min(diagFrac, 1.0 - diagFrac);
      subCrack = smoothstep(0.055, 0.0, dEdge) * 0.14 * (0.35 + 0.65 * shelfBreak) * Math.sin(tierFrac * 3.14159);
      subFacet = (diagFrac < 0.5 ? 0.055 : -0.045) * (0.5 + 0.5 * shelfBreak);
    }

    const blockShade = (hash2(blockId * 13 + wallSeed, tierId * 7) - 0.5) * 0.24;
    const blockFaceLit = hasJoint
      ? (isRight
          ? smoothstep(0.24, 0.03, bxFrac) * 0.16 - smoothstep(0.78, 0.98, bxFrac) * 0.12
          : smoothstep(0.76, 0.97, bxFrac) * 0.15 - smoothstep(0.22, 0.02, bxFrac) * 0.12)
      : 0;

    const erosion = (ridge3(x * 0.019 + wallSeed, y * 0.021 + 2.9) - 0.5) * 0.28;
    const grain = (fbm2(x * 0.048 + wallSeed, y * 0.052 + 2.3) - 0.5) * 0.15;

    // Warm canyon interior bounce peaks in mid-chasm and fades down into shadowed base y=500..720
    const bounceDist = isRight ? 182 : 150;
    const bounceFloorFade = smoothstep(640, 445, y);
    const bounce = smoothstep(bounceDist, 0, distEdge) * smoothstep(28, 340, y) * bounceFloorFade * (isRight ? 0.28 : 0.24);

    const lit = 0.29 + tierTint + blockShade + blockFaceLit + subFacet + ledgeTop - ledgeBot -
                jointCrack - subCrack + erosion + grain + bounce - farShade - baseAO;

    quantizeInto(out, pal, clamp(lit, 0, 1), 0, 0.13, SK);

    // Crisp 2-5px solid facet-lit bevel plane on inward-facing protruding rock noses (above base AO)
    const floorMask = smoothstep(520, 420, y);
    if (floorMask > 0.15 && distEdge < 5.5 && edgeSlope > 0.12 && tierFrac > 0.06 && tierFrac < 0.88 && jointDist > 0.04) {
      const noseW = 2.0 + Math.min(3.2, edgeSlope * 1.45) * floorMask;
      if (distEdge < noseW) {
        const amt = clamp((0.46 + edgeSlope * 0.16) * floorMask, 0, 0.82);
        blendToward(out, out, bevelCol, amt, clamp);
      }
    }

    // Subtle grounded contact shadow darkening near the cliff-to-sand seam (keeps plum strata legible)
    if (y > 495) {
      const toeFade = smoothstep(495, 710, y);
      const nearEdgeAO = smoothstep(82, 0, distEdge) * toeFade * 0.24;
      blendToward(out, out, SAND_PAL[0], clamp(toeFade * 0.12 + nearEdgeAO, 0, 0.38), clamp);
    }
  }

  function renderPass1(ctx, _cfg, kits) {
    const SK = getSK(kits);
    const { BAYER4, clamp, smoothstep, hash2, fbm2, fbm3, ridge3 } = SK;

    const off = document.createElement('canvas');
    off.width = W;
    off.height = H;
    const octx = off.getContext('2d');
    const img = octx.createImageData(W, H);
    const data = img.data;

    const leftEdge  = new Float32Array(H);
    const rightEdge = new Float32Array(H);
    const farMesa   = new Float32Array(W);
    const crownY    = new Float32Array(W);
    const archY     = new Float32Array(W);
    const baseY     = new Float32Array(W);

    for (let y = 0; y < H; y++) {
      leftEdge[y]  = evalLeftEdge(y, SK);
      rightEdge[y] = evalRightEdge(y, SK);
    }
    for (let x = 0; x < W; x++) {
      farMesa[x] = evalFarMesaY(x, SK);
      crownY[x]  = evalCliffCrown(x, SK);
      archY[x]   = evalCavernOuterY(x, SK);
      baseY[x]   = evalCliffBase(x, SK);
    }

    const col  = [0, 0, 0];
    const tmpA = [0, 0, 0];

    for (let y = 0; y < H; y++) {
      const by4 = (y & 3) << 2;
      const lx = leftEdge[y];
      const rx = rightEdge[y];
      const lSlope = leftEdge[y < H - 5 ? y + 4 : H - 1] - leftEdge[y > 4 ? y - 4 : 0];
      const rSlope = rightEdge[y > 4 ? y - 4 : 0] - rightEdge[y < H - 5 ? y + 4 : H - 1];

      for (let x = 0; x < W; x++) {
        const bayer = BAYER4[by4 | (x & 3)];
        const pIdx = (y * W + x) << 2;

        if (x <= lx) {
          shadeSandstoneBlockWall(col, x, y, lx - x, lSlope, false, LEFT_SIQ_PAL, BEVEL_LEFT, SK);
        } else if (x >= rx) {
          shadeSandstoneBlockWall(col, x, y, x - rx, rSlope, true, RIGHT_SIQ_PAL, BEVEL_RIGHT, SK);
        } else {
          const fTop = farMesa[x];
          const cTop = crownY[x];
          const aTop = archY[x];
          const bFloor = baseY[x];

          if (y < fTop && y < cTop) {
            // ================================================================
            // LAYER 1: Smooth 16-Stop Twilight Sky + Feathered Cirrus Filaments
            // ================================================================
            const skyNorm = clamp(y / 84.0, 0, 1);
            const waveShift = (fbm2(x * 0.011 + 1.4, y * 0.035 + 2.8) - 0.5) * 0.034;
            const dxSun = (x - 430) / 360;
            const dySun = (y - 14) / 180;
            const dSun2 = dxSun * dxSun + dySun * dySun;
            const sunWarm = dSun2 < 1.0 ? (1.0 - dSun2) * (1.0 - dSun2) * 0.16 : 0;
            const skyT = clamp(Math.pow(skyNorm, 0.92) + waveShift + sunWarm, 0, 1);

            quantizeInto(col, SKY_PAL, skyT, bayer, 0.20, SK);

            if (y < 42 && sunWarm < 0.08 && hash2(x, y) > 0.9988) {
              const warmStar = (x + y * 3) % 5 === 0;
              col[0] = warmStar ? 248 : 210;
              col[1] = warmStar ? 236 : 220;
              col[2] = warmStar ? 214 : 246;
            }

            // Stretched horizontally broken cirrus wisps (zero oval dither shells!)
            if (y > 4 && y < 62) {
              let cSum = 0;
              const streak = fbm3(x * 0.012 + 3.1, y * 0.145 + 1.7);
              const breakX = fbm2(x * 0.022 + 9.4, y * 0.032 + 5.1);
              const yCurl = (fbm2(x * 0.009 + 4.2, 2.9) - 0.5) * 6.5;
              for (let c = 0; c < CIRRUS_FILAMENTS.length; c++) {
                const w = CIRRUS_FILAMENTS[c];
                const ddx = x - w[0];
                const ddy = y + yCurl - w[1] - ddx * w[4];
                const u = ddx / w[2];
                const v = ddy / w[3];
                const d2 = u * u + v * v;
                if (d2 < 1.0) {
                  const env = (1.0 - d2) * (1.0 - Math.abs(u) * 0.35);
                  const dens = env * w[5] * (0.45 + 0.95 * streak) - (0.5 - breakX) * 0.30;
                  if (dens > cSum) cSum = dens;
                }
              }
              if (cSum > 0.22) {
                const wLit = clamp((cSum - 0.22) * 1.85 + skyNorm * 0.26 + sunWarm * 1.05, 0, 1);
                quantizeInto(tmpA, WISP_PAL, wLit, bayer, 0.22, SK);
                blendToward(col, col, tmpA, smoothstep(0.22, 0.50, cSum) * 0.78, clamp);
              }
            }
          } else if (y < cTop) {
            // ================================================================
            // LAYER 1B: Secondary Stepped Distant Rose-Terracotta Mesa Ridge
            // ================================================================
            const fDepth = clamp((y - fTop) / 28, 0, 1);
            const f0 = ridge3(x * 0.022 + 6.4, y * 0.032 + 2.1);
            const fx = ridge3((x + 3.0) * 0.022 + 6.4, y * 0.032 + 2.1);
            const srcX = x - y * SUN_SLOPE_DX_DY;
            const sunLit = smoothstep(370, 520, srcX) * smoothstep(860, 680, srcX);
            const fLit = clamp(0.46 + (f0 - fx) * 1.45 + sunLit * 0.28 - fDepth * 0.24, 0, 1);
            quantizeInto(col, FAR_MESA_PAL, fLit, 0, 0.14, SK);
            if (y > 64 && x > rx - 28) {
              const rTuck = smoothstep(rx - 28, rx, x) * smoothstep(64, 84, y) * 0.62;
              if (rTuck > 0.01) blendToward(col, col, RIGHT_SIQ_PAL[1], rTuck, clamp);
            }
          } else if (y >= bFloor) {
            // ================================================================
            // LAYER 4: Sandy Wadi Floor + Organic Drifted Sand Aprons
            // ================================================================
            const depthFloor = y - bFloor;
            const fy = clamp((y - 504) / 216, 0, 1);
            const centerX = 644 + (y - 504) * 0.06;
            const uFan = (x - centerX) / (230 + fy * 320);
            const persp = 1.0 / (0.30 + fy * 1.12);
            const rippleFreq = (y - 498) * persp * 0.19;
            const rippleWarp = (fbm3(x * 0.0085 + 3.2, y * 0.022 + 1.1) - 0.5) * 4.5 + uFan * uFan * 2.0;
            const ripple = Math.sin(rippleFreq + rippleWarp) * 0.5 + 0.5;
            const sandGrain = fbm2(x * 0.048 + 4.7, y * 0.058 + 8.3);

            const srcX = x - y * SUN_SLOPE_DX_DY;
            const rayMod = 0.89 + 0.11 * Math.sin(srcX * 0.024 + 0.9);
            const sunPool = smoothstep(355, 485, srcX) * smoothstep(855, 675, srcX) * rayMod;
            const leftWallShadow = smoothstep(lx, lx + 112, x);
            const rightWallShadow = smoothstep(rx, rx - 70, x);
            const cliffAO = smoothstep(0, 26, depthFloor);

            let sandLit = 0.26 + fy * 0.30 + sunPool * 0.30 + (ripple - 0.5) * 0.10 + (sandGrain - 0.5) * 0.09;
            sandLit *= (0.46 + 0.54 * leftWallShadow) * (0.56 + 0.44 * rightWallShadow);
            sandLit *= (0.48 + 0.52 * cliffAO);

            const dxMid = (x - 676) / 310;
            const dyMid = (y - 636) / 120;
            const poolGlow = Math.max(0, 1.0 - (dxMid * dxMid + dyMid * dyMid));
            sandLit += poolGlow * 0.12 * sunPool;

            quantizeInto(col, SAND_PAL, clamp(sandLit, 0, 1), bayer, 0.24, SK);

            if ((x < 378 || x > 902) && depthFloor < 22) {
              blendToward(col, col, SAND_PAL[2], smoothstep(22, 0, depthFloor) * 0.42, clamp);
            }
          } else {
            // Compute gentle organic rock-cut recess walls matching arch curve (no straight 90 deg box!)
            const edgeWarp = y < 190 ? (fbm2(y * 0.025 + 1.3, 2.7) - 0.5) * 6.0 : 0;
            const archL = 368 + (y < 140 ? (140 - y) * 0.06 : 0) + edgeWarp;
            const archR = 912 - (y < 140 ? (140 - y) * 0.06 : 0) + edgeWarp;
            const inArchRecess = x >= archL && x < archR && y >= aTop + 4;

            if (inArchRecess) {
              // ==============================================================
              // LAYER 3: Clean Arched Rock-Cut Alcove Recess (fits Pass 2 brow)
              // ==============================================================
              const distTop = y - (aTop + 4);
              const distL = x - archL;
              const distR = archR - x;
              const distBot = bFloor - y;

              const chisel = Math.sin(y * 0.16 + Math.sin(x * 0.019) * 2.2) * 0.5 + 0.5;
              const strataHint = Math.sin((y + Math.cos(x * 0.013) * 10.0) * 0.068) * 0.5 + 0.5;
              const subtleGrad = smoothstep(0, 290, distTop) * 0.28 + smoothstep(0, 140, distBot) * 0.08;
              let aLit = 0.05 + subtleGrad + (chisel - 0.5) * 0.06 + (strataHint - 0.5) * 0.04;

              if (distTop < 26) aLit *= smoothstep(0, 26, distTop);
              const srcX = x - y * SUN_SLOPE_DX_DY;
              aLit += smoothstep(520, 896, x) * 0.14 * smoothstep(405, 520, srcX);

              quantizeInto(col, ALCOVE_PAL, clamp(aLit, 0, 1), 0, 0.14, SK);

              // Smooth 6-10px carved rock edge blend (zero 35px vertical dot sheets!)
              if (distL < 9) {
                blendToward(col, ALCOVE_PAL[0], col, smoothstep(0, 9, distL), clamp);
              } else if (distR < 10 && srcX > 400 && srcX < 825 && distTop > 18) {
                const warmFade = smoothstep(10, 0, distR) * smoothstep(18, 48, distTop) * 0.52;
                blendToward(col, col, SANDSTONE_PAL[4], warmFade, clamp);
              }
            } else {
              // ==============================================================
              // LAYER 2: Solid Sculpted Mesa Crown & Continuous Arch Shoulders
              // ==============================================================
              const isCrownBand = y < aTop + 4;
              const warpX = (fbm3(x * 0.011 + 5.1, y * 0.015 + 2.3) - 0.5) * 48.0;
              const warpY = (fbm3(x * 0.009 + 14.3, y * 0.012 + 6.7) - 0.5) * 38.0 +
                            (fbm2(x * 0.026 + 3.1, y * 0.019 + 9.2) - 0.5) * 12.0;
              const sxW = x + warpX;
              const syW = y + warpY;

              const bedA = Math.sin((syW + Math.sin(sxW * 0.009) * 10.5) * 0.088) * 0.5 + 0.5;
              const bedB = ridge3(sxW * 0.007 + 4.1, syW * 0.036 + 1.9);
              const bedC = Math.sin(syW * 0.22 + Math.cos(sxW * 0.013) * 2.4) * 0.5 + 0.5;
              const fineTex = fbm2(x * 0.048 + 7.2, y * 0.040 + 3.6);

              const f0 = ridge3(x * 0.024 + 1.4, y * 0.018 + 5.8);
              const fx = ridge3((x + 3.2) * 0.024 + 1.4, y * 0.018 + 5.8);
              const fy = ridge3(x * 0.024 + 1.4, (y + 3.2) * 0.018 + 5.8);
              const fisRaw = ridge3(x * 0.036 + warpX * 0.012, y * 0.006 + 2.7);
              const fissure = smoothstep(0.76, 0.94, fisRaw);

              const srcX = x - y * SUN_SLOPE_DX_DY;
              const shaftMod = 0.87 + 0.13 * Math.sin(srcX * 0.022 + 0.8);
              const sunCore = smoothstep(365, 465, srcX) * smoothstep(845, 685, srcX) * shaftMod;

              const leftEdgeShade = smoothstep(lx, lx + 50, x);
              const rightEdgeShade = smoothstep(rx, rx - 44, x);
              const shoulderMask = 0.58 + 0.42 * Math.min(leftEdgeShade, rightEdgeShade);

              let tone = 0.36 + bedA * 0.20 + (bedB - 0.5) * 0.24 + (bedC - 0.5) * 0.13 +
                         (f0 - fx) * 1.15 + (f0 - fy) * 0.72 + (fineTex - 0.5) * 0.10 - fissure * 0.36;

              if (isCrownBand) {
                const distTop = y - cTop;
                const distArch = (aTop + 4) - y;
                const browShade = smoothstep(16, 0, distArch) * 0.30;
                const crownLit = clamp((tone * 0.68 + sunCore * 0.34 - browShade) * (distTop < 2.2 ? 0.86 : 1.0) * shoulderMask, 0, 1);
                quantizeInto(col, MESA_PAL, crownLit, 0, 0.14, SK);
                if (distArch < 6) {
                  blendToward(col, col, ALCOVE_PAL[0], smoothstep(6, 0, distArch) * 0.68, clamp);
                }
                // Tuck outer brow ends cleanly under upper Siq canyon shadows (sealed from y > 68)
                if (y > 68) {
                  const abut = Math.max(smoothstep(rx - 28, rx, x), smoothstep(lx + 24, lx, x)) * smoothstep(68, 96, y) * 0.62;
                  if (abut > 0.01) blendToward(col, col, RIGHT_SIQ_PAL[1], abut, clamp);
                }
              } else {
                const distBase = bFloor - y;
                const lowerRightBoost = smoothstep(140, 480, y) * smoothstep(520, 960, x) * 0.12;
                tone = (tone * 0.72 + sunCore * 0.46 + lowerRightBoost) * shoulderMask;
                quantizeInto(tmpA, SANDSTONE_PAL, clamp(tone, 0, 1), 0, 0.14, SK);

                // Smooth ochre & plum-violet cross-bedded veins (zero dot sheets!)
                const veinWave = Math.sin((syW * 0.14 + sxW * 0.015) + bedA * 2.4);
                if (veinWave > 0.74 && fissure < 0.32) {
                  const ochreAmt = smoothstep(0.74, 0.98, veinWave) * 0.46 * (0.45 + 0.55 * sunCore);
                  blendToward(col, tmpA, VEIN_OCHRE, ochreAmt, clamp);
                } else if (veinWave < -0.74) {
                  const plumAmt = smoothstep(-0.74, -0.98, veinWave) * 0.50;
                  blendToward(col, tmpA, VEIN_PLUM, plumAmt, clamp);
                } else {
                  col[0] = tmpA[0]; col[1] = tmpA[1]; col[2] = tmpA[2];
                }

                if (sunCore > 0.36 && fissure < 0.34) {
                  blendToward(col, col, SUN_GOLD, (sunCore - 0.36) * 0.24, clamp);
                }

                // Smooth shadow tuck behind right/left Siq brow abutments (x=902..926, y=100..158)
                const abutY = smoothstep(172, 102, y) * smoothstep(82, 108, y);
                if (abutY > 0.02) {
                  const rAbut = smoothstep(rx - 30, rx, x) * abutY;
                  const lAbut = smoothstep(lx + 26, lx, x) * abutY;
                  const abutAmt = Math.max(rAbut, lAbut) * 0.58;
                  if (abutAmt > 0.01) {
                    blendToward(col, col, RIGHT_SIQ_PAL[1], abutAmt, clamp);
                  }
                }

                // Soft 8px tonal fade cleanly into arched alcove shadow (zero vertical dot seam!)
                const distArchX = x < 640 ? (archL - x) : (x - archR);
                if (distArchX >= 0 && distArchX < 8 && y >= aTop + 2) {
                  blendToward(col, ALCOVE_PAL[1], col, smoothstep(0, 8, distArchX), clamp);
                }

                // Curved sand-apron dust creeping up lower sandstone shoulders
                if (distBase < 30) {
                  blendToward(col, col, SAND_PAL[2], smoothstep(30, 0, distBase) * 0.56, clamp);
                  if (distBase < 9) {
                    blendToward(col, col, SAND_PAL[0], smoothstep(9, 0, distBase) * 0.36, clamp);
                  }
                }
              }
            }
          }
        }

        data[pIdx]     = clamp(Math.round(col[0]), 0, 255);
        data[pIdx + 1] = clamp(Math.round(col[1]), 0, 255);
        data[pIdx + 2] = clamp(Math.round(col[2]), 0, 255);
        data[pIdx + 3] = 255;
      }
    }

    octx.putImageData(img, 0, 0);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(off, 0, 0);
    off.width = 0;
    off.height = 0;
    ctx.globalAlpha = 1;
  }

  PC.PetraPasses.layout = LAYOUT;
  PC.PetraPasses.leftCliffEdgeX = leftCliffEdgeX;
  PC.PetraPasses.rightCliffEdgeX = rightCliffEdgeX;
  PC.PetraPasses.cliffCrownY = cliffCrownY;
  PC.PetraPasses.farMesaY = farMesaY;
  PC.PetraPasses.cliffBaseY = cliffBaseY;
  PC.PetraPasses.cavernOuterY = cavernOuterY;
  PC.PetraPasses.pass1 = renderPass1;
})(window);
