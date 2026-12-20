/* ==========================================================================
   World Pack: Kilimanjaro, Tanzania — backdrop-pass1.js (Native 1x1 1280x720)
   Track C — Grand Nature Vista
   Snow-Capped Kibo Massif, Mawenzi Spire & Golden Amboseli Savanna Morning
   Powered by PixelCity.ShaderKit at native 1280x720 resolution:
   - 24-stop Bayer-dithered equatorial cerulean-cobalt to pale-turquoise to
     warm golden-peach morning sky (generous airy negative space, clean upper
     sky, airy drifting-cloud lane kept open at y=240..300)
   - Delicate feathered high-altitude morning cirrus wisps (5:1..10:1 aspect)
   - Sculpted hero Mount Kilimanjaro massif (Shira Plateau, flat-crowned Kibo
     shield with warm-ivory sunlit glaciers & periwinkle-cobalt crevasse
     shadows, alpine Saddle, and jagged basalt Mawenzi spires with thin sunlit
     left rims and frost ribbons) dissolving organically into golden dust mist
   - Sweeping perspective-foreshortened golden Amboseli savanna plain with
     sunlight cloud-dapple bands, faint game trails, muted distant olive-gold
     horizon ridge, rich terracotta-ochre foreground soil, and damp mud apron
     + shadowed silt bed under Pass 2's watering hole oval
   Single tree ownership: Pass 2 owns all acacias, watering hole water & kopje.
   Pure hex reference tokens and integer channel triples only.
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity = global.PixelCity || {};
  const K = (PC.KilimanjaroPasses = PC.KilimanjaroPasses || {});

  const W = 1280;
  const H = 720;
  const HORIZON_Y = 358;
  const KIBO_PEAK = Object.freeze({ x: 560, y: 82 });
  const MAWENZI_PEAK = Object.freeze({ x: 922, y: 132 });
  const POOL_BOUNDS = Object.freeze({ cx: 808, cy: 554, rx: 278, ry: 62 });

  // Broad Kilimanjaro stratovolcano profile: Shira -> Kibo dome -> Saddle -> Mawenzi
  const MOUNTAIN_PTS = [
    [ 120, 358],
    [ 152, 348],
    [ 190, 326],
    [ 230, 294],
    [ 268, 266],
    [ 298, 248],
    [ 330, 240],
    [ 360, 208],
    [ 396, 172],
    [ 434, 132],
    [ 468, 102],
    [ 500,  89],
    [ 532,  84],
    [ 560,  82],
    [ 592,  88],
    [ 624,  87],
    [ 654, 106],
    [ 688, 138],
    [ 726, 178],
    [ 760, 210],
    [ 782, 222],
    [ 804, 227],
    [ 824, 222],
    [ 835, 216],
    [ 854, 198],
    [ 872, 178],
    [ 884, 186],
    [ 898, 152],
    [ 909, 162],
    [ 922, 132],
    [ 936, 156],
    [ 949, 146],
    [ 963, 176],
    [ 977, 168],
    [ 995, 208],
    [1010, 236],
    [1044, 278],
    [1084, 316],
    [1124, 344],
    [1160, 358]
  ];

  // Pure deterministic cubic profile helper so mountainY works standalone too
  function evalCubicProfile(pts, x) {
    if (x <= pts[0][0]) return pts[0][1];
    const last = pts.length - 1;
    if (x >= pts[last][0]) return pts[last][1];
    for (let i = 0; i < last; i++) {
      const x0 = pts[i][0];
      const x1 = pts[i + 1][0];
      if (x >= x0 && x <= x1) {
        const t = (x - x0) / (x1 - x0);
        const s = t * t * (3 - 2 * t);
        return pts[i][1] + (pts[i + 1][1] - pts[i][1]) * s;
      }
    }
    return pts[last][1];
  }

  function savannaHorizonY(x) {
    const xx = x < 0 ? 0 : (x > W ? W : x);
    const v =
      358.5 +
      Math.sin(xx * 0.0046 + 0.6) * 2.4 +
      Math.sin(xx * 0.0118 + 2.1) * 1.4 +
      Math.sin(xx * 0.0273 + 0.9) * 0.7;
    return Math.round(v < 354 ? 354 : (v > 364 ? 364 : v));
  }

  function mountainY(x) {
    if (x <= 120 || x >= 1160) return savannaHorizonY(x);
    let y = evalCubicProfile(MOUNTAIN_PTS, x);

    // Pin exact summit peaks and flanks cleanly while adding subtle rock relief
    const dKibo = Math.abs(x - KIBO_PEAK.x);
    const dMawenzi = Math.abs(x - MAWENZI_PEAK.x);
    const endFade = Math.min(1, Math.min(x - 120, 1160 - x) / 36);
    const peakPinK = dKibo < 14 ? (dKibo / 14) : 1;
    const peakPinM = dMawenzi < 8 ? (dMawenzi / 8) : 1;

    // Gentle snow-cap undulation on Kibo, sharper basalt serrations on Mawenzi
    const isMawenzi = x > 828 && x < 1018;
    if (isMawenzi) {
      const mEnv = Math.min(1, Math.min(x - 828, 1018 - x) / 18);
      const jagged =
        Math.sin(x * 0.31 + 0.7) * 2.2 +
        Math.sin(x * 0.73 + 2.1) * 1.4 +
        Math.cos(x * 0.17 - 0.5) * 1.0;
      y += jagged * mEnv * peakPinM;
    } else if (x > 250 && x < 380) {
      const sEnv = Math.min(1, Math.min(x - 250, 380 - x) / 24);
      y += (Math.sin(x * 0.19 + 1.2) * 1.6 + Math.cos(x * 0.43) * 0.9) * sEnv;
    } else {
      y += (Math.sin(x * 0.11 + 0.4) * 0.9 + Math.cos(x * 0.29 + 1.7) * 0.5) * endFade * peakPinK;
    }

    const hMax = HORIZON_Y;
    if (y > hMax) y = hMax;
    if (y < KIBO_PEAK.y) y = KIBO_PEAK.y;
    return Math.round(y);
  }

  function angDiff(a, b) {
    let d = a - b;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    return d;
  }

  // Sinuous Amboseli watering-hole radius factor matching Pass 2 shoreline:
  // gentle irregular bays, SW/south shallow sandy elephant-entry cove,
  // soft NW bend toward game trail, and slight tapered eastern marsh spit.
  function poolRadiusFactor(ang) {
    let r =
      0.99 +
      0.042 * Math.sin(ang * 2.0 + 0.45) +
      0.036 * Math.sin(ang * 3.0 - 1.05) +
      0.022 * Math.cos(ang * 5.0 + 0.72) +
      0.013 * Math.sin(ang * 7.0 + 2.15);

    // Shallow sandy SW elephant-entry cove (ang ≈ +2.38 rad)
    const dSw = angDiff(ang, 2.38);
    if (dSw > -0.72 && dSw < 0.72) {
      const k = Math.cos(dSw * (Math.PI * 0.5 / 0.72));
      r += 0.145 * k * k;
    }

    // Broad gentle south bay bulge preserving open Kibo reflection (ang ≈ +1.48 rad)
    const dS = angDiff(ang, 1.48);
    if (dS > -0.65 && dS < 0.65) {
      const k = Math.cos(dS * (Math.PI * 0.5 / 0.65));
      r += 0.055 * k * k;
    }

    // Inward NW bend facing incoming game trail (ang ≈ -2.18 rad)
    const dNw = angDiff(ang, -2.18);
    if (dNw > -0.62 && dNw < 0.62) {
      const k = Math.cos(dNw * (Math.PI * 0.5 / 0.62));
      r -= 0.115 * k * k;
    }

    // Gentle north-central bay indentation framing Kibo reflection (ang ≈ -1.20 rad)
    const dNc = angDiff(ang, -1.20);
    if (dNc > -0.56 && dNc < 0.56) {
      const k = Math.cos(dNc * (Math.PI * 0.5 / 0.56));
      r -= 0.075 * k * k;
    }

    // Tapered eastern marsh spit: NE/SE neck pinches framing narrow east tail
    const dNePinch = angDiff(ang, -0.44);
    if (dNePinch > -0.44 && dNePinch < 0.44) {
      const k = Math.cos(dNePinch * (Math.PI * 0.5 / 0.44));
      r -= 0.125 * k * k;
    }
    const dSePinch = angDiff(ang, 0.52);
    if (dSePinch > -0.44 && dSePinch < 0.44) {
      const k = Math.cos(dSePinch * (Math.PI * 0.5 / 0.44));
      r -= 0.115 * k * k;
    }
    const dEastSpit = angDiff(ang, 0.05);
    if (dEastSpit > -0.36 && dEastSpit < 0.36) {
      const k = Math.cos(dEastSpit * (Math.PI * 0.5 / 0.36));
      r += 0.135 * k * k;
    }

    // Subtle irregular grassy hummocks & mud-bank notches along open north rim (x=700..820)
    const dNh1 = angDiff(ang, -1.92);
    if (dNh1 > -0.095 && dNh1 < 0.095) {
      const k = Math.cos(dNh1 * (Math.PI * 0.5 / 0.095));
      r -= 0.062 * k * k;
    }
    const dNh2 = angDiff(ang, -1.78);
    if (dNh2 > -0.075 && dNh2 < 0.075) {
      const k = Math.cos(dNh2 * (Math.PI * 0.5 / 0.075));
      r += 0.044 * k * k;
    }
    const dNh3 = angDiff(ang, -1.66);
    if (dNh3 > -0.085 && dNh3 < 0.085) {
      const k = Math.cos(dNh3 * (Math.PI * 0.5 / 0.085));
      r -= 0.056 * k * k;
    }
    const dNh4 = angDiff(ang, -1.55);
    if (dNh4 > -0.070 && dNh4 < 0.070) {
      const k = Math.cos(dNh4 * (Math.PI * 0.5 / 0.070));
      r += 0.038 * k * k;
    }

    return r;
  }

  function isInWateringHole(x, y) {
    const nx = (x - POOL_BOUNDS.cx) / POOL_BOUNDS.rx;
    const ny = (y - POOL_BOUNDS.cy) / POOL_BOUNDS.ry;
    const d2 = nx * nx + ny * ny;
    if (d2 > 1.72) return false;
    if (d2 < 0.55) return true;
    const rf = poolRadiusFactor(Math.atan2(ny, nx));
    return d2 <= rf * rf;
  }

  // --------------------------------------------------------------------------
  // Stepped Integer Color Triples (Hex Reference Noted Beside Each Entry)
  // --------------------------------------------------------------------------

  // 24-stop equatorial cerulean-cobalt to turquoise-mist to amber-peach sky
  const SKY_PAL = [
    [ 31,  77, 140], // #1f4d8c deep equatorial cobalt zenith
    [ 35,  85, 152], // #235598 royal morning cobalt
    [ 40,  94, 162], // #285ea2 crisp high-altitude blue
    [ 44, 102, 173], // #2c66ad luminous cerulean zenith
    [ 52, 113, 184], // #3471b8 clear East African azure
    [ 61, 125, 194], // #3d7dc2 vibrant morning sky blue
    [ 73, 138, 203], // #498acb airy sky cerulean
    [ 86, 150, 211], // #5696d3 bright mid-upper blue
    [101, 163, 218], // #65a3da soft sky azure
    [118, 176, 224], // #76b0e0 pale cerulean
    [136, 189, 227], // #88bde3 cool azure-turquoise tint
    [155, 201, 228], // #9bc9e4 morning turquoise veil
    [174, 211, 226], // #aed3e2 pale mist turquoise
    [192, 220, 221], // #c0dcdd airy sea-glass haze
    [209, 226, 214], // #d1e2d6 sunlit vapor mist
    [224, 229, 205], // #e0e5cd pale warm horizon cream
    [235, 229, 195], // #ebe5c3 soft ivory-gold air
    [243, 226, 183], // #f3e2b7 warm morning champagne
    [248, 220, 170], // #f8dcaa apricot-ivory dawn wash
    [251, 213, 156], // #fbd59c soft peach-amber glow
    [252, 205, 141], // #fccd8d glowing golden-peach
    [250, 197, 128], // #fac580 warm Amboseli morning gold
    [246, 188, 117], // #f6bc75 amber horizon light
    [242, 179, 108]  // #f2b36c rich morning horizon dust glow
  ];

  // Crisp 4-stop 16-bit morning cirrus wisp palette (cool azure shadow -> sunlit ivory)
  const CIRRUS_PAL = [
    [151, 188, 222], // #97bcde cool upper cirrus blue
    [189, 214, 234], // #bdd6ea soft cerulean cloud mid
    [229, 232, 223], // #e5e8df pale sunlit ivory-mist
    [250, 240, 216]  // #faf0d8 crisp morning cream crest
  ];
  const CIRRUS_WARM   = [252, 228, 198]; // #fce4c6 delicate peach-tinted edge

  // Crisp savanna surface detail tokens (tufts, scrub flecks, limestone pebbles, wind ripples)
  const TUFT_ROOT     = [118,  98,  46]; // #76622e warm olive-ochre tuft base
  const TUFT_MID      = [148, 122,  50]; // #947a32 dry golden-olive blade
  const TUFT_GOLD     = [212, 174,  76]; // #d4ae4c sunlit grass blade
  const TUFT_TIP      = [238, 212, 130]; // #eed482 crisp straw highlight tip
  const SCRUB_DARK    = [ 72,  64,  34]; // #484022 dry savanna brush shadow
  const SCRUB_MID     = [102,  90,  44]; // #665a2c olive-brown scrub fleck
  const SCRUB_LIGHT   = [142, 122,  56]; // #8e7a38 sunlit brush edge
  const PEBBLE_DARK   = [118, 102,  76]; // #76664c pebble underside shade
  const PEBBLE_MID    = [178, 166, 136]; // #b2a688 pale savanna limestone
  const PEBBLE_LIGHT  = [214, 204, 174]; // #d6ccae bleached pebble glint
  const COVE_SAND     = [204, 166, 110]; // #cca66e shallow SW elephant-entry sand
  const MARSH_SILT    = [ 92, 100,  70]; // #5c6446 shallow east marsh-spit silt

  // Subtle off-left morning sun glow and golden savanna dust haze
  const SUN_GLOW_CORE = [255, 242, 204]; // #fff2cc soft morning radiance
  const SUN_GLOW_WASH = [250, 210, 144]; // #fad290 warm peach-amber aura
  const MIST_GOLD     = [236, 204, 148]; // #eccc94 sunlit golden dust haze
  const MIST_WARM     = [219, 192, 142]; // #dbc08e Amboseli horizon veil
  const MIST_COOL     = [182, 192, 198]; // #b6c0c6 cool flank valley mist

  // 10-stop Kibo glacial snowcap ramp (deep cobalt crevasse -> warm ivory sun)
  const SNOW_PAL = [
    [ 64,  94, 156], // #405e9c deep glacial crevasse blue
    [ 91, 126, 192], // #5b7ec0 crisp cobalt-periwinkle shadow
    [124, 158, 212], // #7c9ed4 cool periwinkle glacier ice
    [161, 190, 228], // #a1bee4 luminous glacier mist blue
    [197, 216, 238], // #c5d8ee soft cloud-white snow shadow
    [221, 230, 239], // #dde6ef crisp neutral snow midtone
    [238, 240, 235], // #eef0eb bright ivory snow
    [248, 241, 223], // #f8f1df warm morning cream snow
    [252, 244, 216], // #fcf4d8 sunlit golden-ivory snow
    [255, 249, 230]  // #fff9e6 sparkling Uhuru crest highlight
  ];

  // 9-stop volcanic basalt & Mawenzi spire ramp (indigo-plum -> sunlit ochre rim)
  const ROCK_PAL = [
    [ 36,  35,  54], // #242336 deep plum-charcoal fissure
    [ 52,  50,  74], // #34324a dark volcanic indigo-slate
    [ 72,  67,  93], // #48435d shadowed basalt cliff
    [ 94,  87, 112], // #5e5770 slate-mauve volcanic stone
    [117, 107, 128], // #756b80 weathered violet-grey scree
    [142, 125, 132], // #8e7d84 warm dusty taupe rock
    [169, 141, 126], // #a98d7e sunlit volcanic ochre-brown
    [199, 162, 131], // #c7a283 morning gold-rose rim face
    [224, 189, 148]  // #e0bd94 sunlit basalt crest rim
  ];

  // 6-stop atmospheric alpine moorland & montane forest lower skirt
  const FOOTHILL_PAL = [
    [ 64,  76, 100], // #404c64 deep misty indigo forest shadow
    [ 79,  95, 111], // #4f5f6f cool montane slate-teal
    [ 98, 113, 115], // #627173 hazy forest sage-slate
    [120, 128, 112], // #788070 distant sunlit olive-slate
    [145, 142, 110], // #918e6e misty golden-olive skirt
    [172, 158, 118]  // #ac9e76 warm savanna-edge haze
  ];

  // 9-stop golden Amboseli savanna grass ramp (cool olive shadow -> sunlit gold)
  const GRASS_PAL = [
    [ 92,  82,  42], // #5c522a deep olive-umber grass shadow
    [114,  99,  46], // #72632e shaded dry olive-ochre
    [138, 116,  50], // #8a7432 muted savanna olive-gold
    [164, 136,  56], // #a48838 warm olive-amber turf
    [186, 150,  62], // #ba963e golden-ochre dry grass
    [206, 166,  70], // #cea646 rich Serengeti gold
    [222, 184,  84], // #deb854 sunlit yellow-ochre plain
    [232, 200, 108], // #e8c86c bright morning straw-gold
    [238, 214, 140]  // #eed68c hazy sunlit far-plain crest
  ];

  // 7-stop foreground red-earth terracotta & trampled sandy soil ramp
  const SOIL_PAL = [
    [ 76,  48,  32], // #4c3020 deep foreground earth shadow
    [ 98,  60,  36], // #623c24 rich damp umber-red earth
    [125,  77,  44], // #7d4d2c East African terracotta soil
    [152,  98,  54], // #986236 warm ochre-terracotta mid
    [174, 122,  66], // #ae7a42 sunlit dusty ochre-earth
    [194, 148,  86], // #c29456 pale sandy savanna earth
    [208, 168, 108]  // #d0a86c dry bleached game-trail clay
  ];

  // Wet mud edge & recessed watering-hole silt bed tints (for Pass 2 water layering)
  const MUD_DARK     = [ 84,  58,  38]; // #543a26 saturated shoreline mud
  const MUD_WARM     = [118,  84,  52]; // #765434 damp trampled bank clay
  const POOL_BED_RIM = [ 74,  79,  71]; // #4a4f47 shallow olive-slate silt rim
  const POOL_BED_MID = [ 86, 108, 108]; // #566c6c calm shaded teal-grey basin
  const POOL_BED_CTR = [110, 134, 138]; // #6e868a sky-tinted central basin bed
  const HAZE_HORIZON = [218, 194, 138]; // #dac28a warm horizon dust-grass blend

  // Delicate high-altitude cirrus wisps [cx, cy, rx, ry, tilt, alpha, seedOffset]
  // Note: y=240..300 is intentionally left clean & airy for effects.js clouds!
  const CIRRUS_WISPS = [
    [ 190,  42, 204, 18, -0.036, 0.54, 1.3],
    [ 426,  32, 138, 13,  0.022, 0.30, 4.7],
    [ 956,  54, 242, 20, -0.046, 0.56, 7.9],
    [1172,  82, 162, 17, -0.032, 0.44, 2.4],
    [ 118, 114, 152, 19,  0.034, 0.48, 5.1],
    [ 312,  96, 118, 13,  0.026, 0.36, 8.6],
    [ 798,  78, 148, 15, -0.038, 0.40, 3.2],
    [1082, 132, 184, 18, -0.024, 0.44, 6.8],
    [ 184, 168, 142, 15,  0.020, 0.38, 9.4],
    [1206, 176, 118, 14, -0.022, 0.34, 1.9],
    [ 112, 214, 126, 14,  0.015, 0.30, 4.1]
  ];

  // --------------------------------------------------------------------------
  // Zero-Allocation Helpers
  // --------------------------------------------------------------------------

  function getSK(kits) {
    return (kits && kits.ShaderKit) || PC.ShaderKit;
  }

  function blendToward(out, base, tint, amt, clamp) {
    const k = clamp(amt, 0, 1);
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

  // Soft radial/couloir ridge relief heightfield for sculpted stratovolcano cones
  function kiboRidgeField(ang, dist, ridge3, fbm2) {
    const warp = (fbm2(ang * 2.1 + 3.4, dist * 2.4 + 1.2) - 0.5) * 0.42;
    const coarse = ridge3(ang * 4.4 + warp + 7.1, dist * 2.6 + 2.3);
    const fine = ridge3(ang * 10.2 - warp * 0.6 + 13.7, dist * 5.2 + 6.9);
    return coarse * 0.66 + fine * 0.34;
  }

  function mawenziRidgeField(ang, dist, ridge3, fbm2) {
    const warp = (fbm2(ang * 3.0 + 1.9, dist * 3.5 + 8.3) - 0.5) * 0.35;
    const spires = ridge3(ang * 7.8 + warp + 4.5, dist * 3.1 + 1.7);
    const crags = ridge3(ang * 15.6 - warp * 0.5 + 11.2, dist * 6.8 + 5.4);
    return spires * 0.62 + crags * 0.38;
  }

  // --------------------------------------------------------------------------
  // Pass 1 Native 1280x720 Pixel-Shader Renderer
  // --------------------------------------------------------------------------

  function renderPass1(ctx, cfg, kits) {
    const maybeKits = arguments.length >= 4 ? arguments[3] : kits;
    const SK = getSK(maybeKits || kits);
    const { BAYER4, clamp, lerp, smoothstep, hash2, vnoise, fbm2, fbm3, ridge2, ridge3 } = SK;

    const off = document.createElement('canvas');
    off.width = W;
    off.height = H;
    const octx = off.getContext('2d');
    const img = octx.createImageData(W, H);
    const data = img.data;

    // Precompute deterministic integer profiles once
    const horizonArr = new Int32Array(W);
    const mountArr = new Int32Array(W);
    const mountSlopeArr = new Float32Array(W);

    for (let x = 0; x < W; x++) {
      horizonArr[x] = savannaHorizonY(x);
      mountArr[x] = (x >= 120 && x <= 1160) ? mountainY(x) : horizonArr[x];
    }
    for (let x = 0; x < W; x++) {
      const xl = x > 0 ? x - 1 : 0;
      const xr = x < W - 1 ? x + 1 : W - 1;
      mountSlopeArr[x] = (mountArr[xr] - mountArr[xl]) * 0.5;
    }

    const wispCount = CIRRUS_WISPS.length;
    const activeWisps = new Int32Array(wispCount);
    let activeCount = 0;

    const col = [0, 0, 0];
    const tmpA = [0, 0, 0];
    const tmpB = [0, 0, 0];

    const sunGlowX = 330;
    const sunGlowY = 340;
    const poolCx = POOL_BOUNDS.cx;
    const poolCy = POOL_BOUNDS.cy;
    const poolRx = POOL_BOUNDS.rx;
    const poolRy = POOL_BOUNDS.ry;

    // ========================================================================
    // STAGE 1: Vast Equatorial Morning Sky & Feathered High Cirrus Wisps
    //          (y = 0 .. 365, clipped strictly above mountain & horizon)
    // ========================================================================
    for (let y = 0; y < 366; y++) {
      const by4 = (y & 3) << 2;
      const vSky = clamp(y / HORIZON_Y, 0, 1);

      // Ease sky ramp gently toward warm Amboseli horizon without upper banding
      const skyCurve = vSky < 0.72
        ? (vSky / 0.72) * 0.62
        : 0.62 + Math.pow((vSky - 0.72) / 0.28, 1.18) * 0.38;
      const skyBayerSpan = y < 120 ? 0.30 : (y < 230 ? 0.36 : 0.42);

      // Collect cirrus wisps potentially overlapping this row
      activeCount = 0;
      if (y >= 8 && y <= 246) {
        for (let i = 0; i < wispCount; i++) {
          const cw = CIRRUS_WISPS[i];
          const maxDy = cw[3] * 2.1 + Math.abs(cw[4]) * cw[2] * 1.4 + 8;
          if (Math.abs(y - cw[1]) <= maxDy) {
            activeWisps[activeCount++] = i;
          }
        }
      }

      for (let x = 0; x < W; x++) {
        const hY = horizonArr[x];
        const mY = mountArr[x];
        const drawTop = mY < hY ? mY : hY;
        if (y >= drawTop) continue;

        const bayer = BAYER4[by4 | (x & 3)];
        const pIdx = (y * W + x) << 2;

        // Subtle curved sky depth so zenith deepens gently toward flanks
        const edgeDip = Math.abs(x - 560) / 720;
        const tSky = clamp(skyCurve - edgeDip * 0.045 * (1 - vSky), 0, 1);
        quantizeInto(col, SKY_PAL, tSky, bayer, skyBayerSpan, SK);

        // Wide, gentle off-left morning sun aura across lower horizon (no target rings!)
        if (y > 160) {
          const gDx = (x - sunGlowX) / 560;
          const gDy = (y - sunGlowY) / 172;
          const gD2 = gDx * gDx + gDy * gDy;
          if (gD2 < 1.0) {
            const gAmt = (1.0 - gD2);
            const gStr = gAmt * gAmt * smoothstep(160, 344, y);
            blendToward(col, col, SUN_GLOW_WASH, gStr * 0.34, clamp);
            if (gD2 < 0.36) {
              const coreK = (1.0 - gD2 / 0.36);
              blendToward(col, col, SUN_GLOW_CORE, coreK * coreK * 0.22, clamp);
            }
          }
        }

        // Feathered high-altitude morning cirrus wisps (clean airy streaks)
        if (activeCount > 0) {
          let wispAlpha = 0;
          let wispLit = 0;
          for (let wi = 0; wi < activeCount; wi++) {
            const cw = CIRRUS_WISPS[activeWisps[wi]];
            const dx = x - cw[0];
            const dy = y - cw[1] - dx * cw[4];
            const rx = cw[2];
            const ry = cw[3];
            const nx = dx / rx;
            const ny = dy / ry;
            const d2 = nx * nx + ny * ny * 1.15;
            if (d2 >= 1.55) continue;

            const sd = cw[6];
            // Domain-warped stretched filament breakup (5:1..10:1 mares' tail wisps)
            const warpX = fbm2(dx * 0.011 + sd, dy * 0.068 + sd * 0.6) - 0.5;
            const streak = fbm3(
              dx * 0.016 + warpX * 1.85 + sd * 1.3,
              dy * 0.095 + warpX * 0.45 + 2.7
            );
            const tail = vnoise(dx * 0.036 + sd * 2.1, dy * 0.19 + 4.3);
            const env = smoothstep(1.38, 0.20, d2);
            const raw = env * (0.34 + 0.54 * streak + 0.22 * tail) - 0.30;
            if (raw > 0) {
              const a = clamp(raw * 1.75 * cw[5], 0, 0.72);
              if (a > wispAlpha) {
                wispAlpha = a;
                // Lit softly on left/bottom facing morning sun
                wispLit = clamp(0.45 + (-ny * 0.32) + (-nx * 0.28) + streak * 0.22, 0, 1);
              }
            }
          }

          if (wispAlpha > 0.04) {
            // Crisp 16-bit Bayer-stepped cirrus mask (avoids soft Gaussian blur feel)
            const dVal = wispAlpha + bayer * 0.22;
            const stepAmt = dVal > 0.56 ? 0.90 : (dVal > 0.34 ? 0.64 : (dVal > 0.16 ? 0.34 : 0));
            if (stepAmt > 0) {
              const warmMix = smoothstep(190, 80, y) * 0.20 + smoothstep(820, 160, x) * 0.30;
              quantizeInto(tmpA, CIRRUS_PAL, clamp(wispLit + (stepAmt - 0.5) * 0.26, 0, 1), bayer, 0.34, SK);
              if (warmMix > 0.18 && wispLit > 0.55) {
                blendToward(tmpA, tmpA, CIRRUS_WARM, warmMix * 0.48, clamp);
              }
              blendToward(col, col, tmpA, stepAmt * 0.78, clamp);
            }
          }
        }

        // Subtle warm golden-ivory Amboseli morning dust mist near horizon flanks
        if (y >= 306) {
          const hDist = hY - y;
          const mN = vnoise(x * 0.014 + 3.2, y * 0.11 + 5.7);
          const hazeAmt = smoothstep(54, 0, hDist) * (0.14 + 0.16 * mN);
          const flankWarm = smoothstep(700, 160, Math.abs(x - 360));
          blendToward(tmpA, MIST_COOL, MIST_GOLD, 0.45 + 0.55 * flankWarm, clamp);
          blendToward(col, col, tmpA, hazeAmt, clamp);
        }

        data[pIdx]     = col[0] < 0 ? 0 : (col[0] > 255 ? 255 : Math.round(col[0]));
        data[pIdx + 1] = col[1] < 0 ? 0 : (col[1] > 255 ? 255 : Math.round(col[1]));
        data[pIdx + 2] = col[2] < 0 ? 0 : (col[2] > 255 ? 255 : Math.round(col[2]));
        data[pIdx + 3] = 255;
      }
    }

    // ========================================================================
    // STAGE 2: Hero Mount Kilimanjaro Massif (Shira, Kibo, Saddle, Mawenzi)
    //          Native 1x1 analytical radial-ridge heightfield + morning light
    // ========================================================================
    for (let x = 120; x <= 1160; x++) {
      const mY = mountArr[x];
      const hY = horizonArr[x];
      if (mY >= hY) continue;

      const slope = mountSlopeArr[x];
      const yMax = Math.min(H - 1, hY + 6);

      // Sub-massif influence weights across x
      const mawenziW = smoothstep(790, 868, x) * (1 - smoothstep(992, 1086, x));
      const shiraW = smoothstep(140, 270, x) * (1 - smoothstep(336, 405, x));
      const kiboW = clamp(1 - mawenziW * 0.92 - shiraW * 0.65, 0, 1);

      for (let y = mY; y <= yMax; y++) {
        const by4 = (y & 3) << 2;
        const bayer = BAYER4[by4 | (x & 3)];
        const pIdx = (y * W + x) << 2;

        const depthBelowTop = y - mY;
        const elev = clamp((y - 82) / (HORIZON_Y - 82), 0, 1);

        // --- Kibo radial couloir & glacier ridge geometry (skip when outside Kibo) ---
        const kdx = x - KIBO_PEAK.x;
        const kdy = (y - 68) + 26;
        let kAng = 0;
        let kDist = 0;
        let kRidge = 0.5;
        let kGradX = 0;
        if (kiboW > 0.02) {
          kAng = Math.atan2(kdx * 1.18, kdy * 1.48);
          kDist = Math.sqrt(kdx * kdx * 0.000018 + kdy * kdy * 0.000042);
          kRidge = kiboRidgeField(kAng, kDist, ridge3, fbm2);
          const kRidgeR = kiboRidgeField(kAng + 0.024, kDist, ridge3, fbm2);
          kGradX = (kRidgeR - kRidge) * 15.5;
        }

        // --- Mawenzi sharp volcanic pinnacle & arête geometry (skip outside Mawenzi) ---
        const mdx = x - MAWENZI_PEAK.x;
        const mdy = (y - 122) + 18;
        let mAng = 0;
        let mDist = 0;
        let mRidge = 0.5;
        let mGradX = 0;
        if (mawenziW > 0.02) {
          mAng = Math.atan2(mdx * 1.55, mdy * 1.15);
          mDist = Math.sqrt(mdx * mdx * 0.000055 + mdy * mdy * 0.000048);
          mRidge = mawenziRidgeField(mAng, mDist, ridge3, fbm2);
          const mRidgeR = mawenziRidgeField(mAng + 0.028, mDist, ridge3, fbm2);
          mGradX = (mRidgeR - mRidge) * 16.5;
        }

        // --- Shira gentle stepped lava-bench geometry (skip outside Shira) ---
        let sGradX = 0;
        if (shiraW > 0.02) {
          const sStrata = fbm2(x * 0.022 + 2.5, y * 0.14 + 4.1);
          sGradX = (fbm2((x + 3) * 0.022 + 2.5, y * 0.14 + 4.1) - sStrata) * 12.0;
        }

        // Blended macro cone normal facing morning sun on LEFT (negative dx = sunlit!)
        const kMacroNx = clamp(kdx / 235, -1, 1);
        const mMacroNx = clamp(mdx / 68, -1, 1);
        const sMacroNx = clamp((x - 305) / 140, -0.7, 0.8);
        const macroNx = kMacroNx * kiboW + mMacroNx * mawenziW + sMacroNx * shiraW * 0.65;
        const gradX = kGradX * kiboW + mGradX * mawenziW + sGradX * shiraW * 0.5;

        // --- Mawenzi cross-crag horizontal/diagonal basalt fractures ---
        let mCrossGrad = 0;
        let mLedgeDark = 0;
        if (mawenziW > 0.08 && y < 306) {
          const cf0 = ridge2(x * 0.042 + mRidge * 1.45 + 5.2, y * 0.092 - x * 0.015 + 2.7);
          const cfD = ridge2(x * 0.042 + mRidge * 1.45 + 5.2, (y + 2) * 0.092 - x * 0.015 + 2.7);
          mCrossGrad = (cfD - cf0) * 14.5 * mawenziW;
          mLedgeDark = smoothstep(0.30, 0.07, cf0) * 0.22 * mawenziW;
        }

        // Broad sunlit-left vs cobalt-shaded-right lighting model (plus Mawenzi cross-crag breaks)
        let lit = clamp(0.56 - macroNx * 0.44 - gradX * 0.19 - mCrossGrad * 0.16 - mLedgeDark * 0.5, 0, 1);

        // Subtle volcanic strata stepping so slopes feel geological, never smooth plastic
        const strataN = fbm2(x * 0.016 + 11.4, y * 0.075 + 2.8);
        const rockGrain = vnoise(x * 0.11 + 3.7, y * 0.13 + 8.1);
        lit = clamp(lit + (strataN - 0.5) * 0.14 + (rockGrain - 0.5) * 0.06, 0, 1);

        // Crisp left-crest morning rim light on upper ridge silhouettes
        let rimLight = 0;
        if (depthBelowTop <= 5 && slope < -0.18) {
          rimLight = smoothstep(5, 0, depthBelowTop) * clamp(-slope * 0.95, 0, 1);
        }

        // --- Kibo Aperiodic Terraced Glacial Ice Walls (Rebmann / Furtwangler) ---
        let kCorniceLip = 0;
        let kCorniceShadow = 0;
        if (kiboW > 0.12 && y >= 84 && y <= 212) {
          // Aperiodic horizontal-tilted glacial strata breaks (zero periodic zebra bands!)
          const wN = fbm2(x * 0.018 + 3.1, y * 0.036 + 7.4) * 1.45;
          const tNow = ridge2(x * 0.012 + kAng * 0.85 + wN, y * 0.062 + wN * 0.65);
          const tDn = ridge2(x * 0.012 + kAng * 0.85 + wN, (y + 3) * 0.062 + wN * 0.65);
          const tDiff = (tDn - tNow) * 5.2;
          // Sunlit flat ice bench above sharp cliff vs cool cobalt undercut wall below
          kCorniceLip = smoothstep(0.18, 0.86, tDiff) * smoothstep(0.28, 0.72, tNow) * kiboW * 0.88;
          kCorniceShadow = smoothstep(-0.18, -0.88, tDiff) * smoothstep(0.26, 0.76, tNow) * kiboW * 0.92;
          // One crisp secondary upper crown cornice drop near Rebmann/Furtwangler shelf
          const crownShelfY = 112 + (fbm2(x * 0.022 + 9.1, 2.3) - 0.5) * 16 + (kdx * kdx) * 0.0005;
          const csDist = y - crownShelfY;
          if (csDist > -3 && csDist < 5 && Math.abs(kdx) < 118) {
            if (csDist < 0) kCorniceLip = Math.max(kCorniceLip, 0.62 * kiboW);
            else kCorniceShadow = Math.max(kCorniceShadow, smoothstep(5, 0, csDist) * 0.68 * kiboW);
          }
        }

        // --- Kibo Snowcap & Hanging Glacier Tongues ---
        const isKiboSpan = x >= 332 && x <= 788 && y <= 228;
        let snowAmt = 0;
        if (isKiboSpan) {
          // Broad uneven snowline sweeping lower inside concave radial glacial valleys
          const tongueVar =
            (kRidge - 0.46) * 74 +
            (fbm2(kAng * 7.6 + 5.2, 1.4) - 0.5) * 42 +
            (kCorniceLip - kCorniceShadow) * 10;
          const baseSnowLine = 154 + Math.cos(clamp(kdx / 230, -1.5, 1.5)) * 18;
          // Sun-baked spurs retreat slightly higher while deep gullies retain blue ice lower down
          const snowLimit = baseSnowLine + tongueVar - (kdx > 18 ? 4 : -6);
          snowAmt = smoothstep(snowLimit + 8, snowLimit - 12, y);

          // Keep iconic summit cap gleaming across crown rim (y=82..118)
          if (y < 118 && Math.abs(kdx) < 112) {
            snowAmt = Math.max(snowAmt, smoothstep(122, 92, y));
          }

          // Natural ridge-following dark volcanic rock ribs poking beneath deepest undercut ice terraces
          if (y > 112 && y < 188) {
            const spurMask =
              smoothstep(0.34, 0.12, kRidge) *
              smoothstep(112, 128, y) *
              smoothstep(188, 146, y);
            const shoulderExpose = smoothstep(0.36, 0.72, Math.abs(kdx) / 155);
            const terraceRock =
              smoothstep(0.55, 0.92, kCorniceShadow) *
              smoothstep(122, 148, y) *
              smoothstep(0.45, 0.16, kRidge);
            snowAmt *= clamp(1.0 - spurMask * (0.34 + shoulderExpose * 0.46) - terraceRock * 0.58, 0, 1);
          }

          // Longer asymmetric glacial hanging fingers broken slightly across terrace ledges
          if (y > 140 && y < 224) {
            const gullyIce = smoothstep(0.64, 0.82, ridge2(kAng * 10.6 + 1.8, kDist * 2.1 + 3.1));
            const fadeLower = smoothstep(224, 148, y);
            const kCapEnv = smoothstep(208, 86, Math.abs(kdx));
            const terraceBreak = 1.0 - clamp(kCorniceShadow * 0.36, 0, 0.4);
            snowAmt = Math.max(snowAmt, gullyIce * fadeLower * kCapEnv * 0.94 * terraceBreak);
          }
          // Taper snow off smoothly past Kibo flanks
          snowAmt *= smoothstep(334, 382, x) * (1 - smoothstep(730, 774, x));
        }

        // --- Mawenzi High-Altitude Frost Ribbons (thin crisp couloirs broken by cross-crags) ---
        if (mawenziW > 0.25 && y >= 136 && y <= 214) {
          const frostStreak = ridge2(mAng * 15.5 + 3.2, mDist * 2.1 + 1.9);
          const frostMask =
            smoothstep(0.74, 0.90, frostStreak) *
            smoothstep(216, 144, y) *
            mawenziW *
            smoothstep(0.14, 0.58, lit) *
            (1.0 - mLedgeDark * 1.6);
          snowAmt = Math.max(snowAmt, frostMask * 0.86);
        }

        // --- Sparse Shira high-shoulder morning frost flecks ---
        if (shiraW > 0.3 && y >= 238 && y <= 262 && depthBelowTop < 8) {
          const shFrost = vnoise(x * 0.12 + 4.1, y * 0.22 + 1.2);
          if (shFrost > 0.74) {
            snowAmt = Math.max(snowAmt, smoothstep(0.74, 0.88, shFrost) * 0.42);
          }
        }

        // Evaluate sculpted volcanic basalt base color (deeper indigo-plum contrast beneath snow)
        const rockTone = clamp(
          lit * 0.74 +
          (mawenziW > 0.4 ? -0.10 : -0.04) +
          (kRidge - 0.5) * 0.14 * kiboW -
          mLedgeDark * 0.45 +
          rimLight * 0.32,
          0, 1
        );
        quantizeInto(tmpA, ROCK_PAL, rockTone, bayer, 0.42, SK);

        // Apply crisp morning gold-cream rim on steep sunlit left faces of Mawenzi & Shira
        if (rimLight > 0.14 && snowAmt < 0.35) {
          blendToward(tmpA, tmpA, ROCK_PAL[8], rimLight * (mawenziW * 0.66 + 0.24), clamp);
        }

        // Blend Kibo/Mawenzi glistening glacier snowcap with terraced cornices & cobalt shadows
        if (snowAmt > 0.04) {
          const snowShadowPush = macroNx > 0.02 ? smoothstep(0.0, 0.58, macroNx) * 0.28 : 0;
          const crevasseCut = kiboW * smoothstep(0.36, 0.14, kRidge) * 0.22;
          const snowLit = clamp(
            0.54 - macroNx * 0.45 - gradX * 0.12 + rimLight * 0.24 +
            kCorniceLip * 0.21 - kCorniceShadow * 0.29 -
            snowShadowPush - crevasseCut + (strataN - 0.5) * 0.08,
            0, 1
          );
          quantizeInto(tmpB, SNOW_PAL, snowLit, bayer, 0.34, SK);
          const sMix = clamp(snowAmt + bayer * 0.10, 0, 1);
          blendToward(col, tmpA, tmpB, sMix, clamp);
        } else {
          col[0] = tmpA[0];
          col[1] = tmpA[1];
          col[2] = tmpA[2];
        }

        // --- Lower Ecological Belts: Alpine Scree -> Moorland -> Montane Forest ---
        const beltNoise = (fbm3(x * 0.018 + 6.3, y * 0.052 + 1.9) - 0.5) * 26;
        const beltY = y + beltNoise;
        if (beltY > 256) {
          const forestMix = smoothstep(256, 304, beltY);
          const canopyBump = fbm3(x * 0.068 + 2.4, y * 0.14 + 5.1);
          const fTone = clamp(
            0.30 + lit * 0.42 + (canopyBump - 0.48) * 0.32 + smoothstep(290, 356, y) * 0.26,
            0, 1
          );
          quantizeInto(tmpB, FOOTHILL_PAL, fTone, bayer, 0.44, SK);
          blendToward(col, col, tmpB, forestMix * 0.88, clamp);
        }

        // --- Aerial Perspective & Equatorial Morning Mist Wash ---
        // Soft atmospheric blue-haze pushes upper distant Shira & Mawenzi back behind Kibo
        const farFlankHaze = clamp(shiraW * 0.22 + mawenziW * 0.16 * smoothstep(100, 300, y), 0, 0.30);
        if (farFlankHaze > 0.01) {
          blendToward(col, col, MIST_COOL, farFlankHaze, clamp);
        }

        // Warm valley haze hugging lower alpine saddle & foothills (stays out of y=245..295 cloud belt!)
        if (y >= 306) {
          const hDist = hY - y;
          const mistRibbon = fbm2(x * 0.016 + 4.1, y * 0.12 + 2.3);
          const baseMist = smoothstep(54, 0, hDist) * (0.24 + 0.36 * smoothstep(322, 358, y));
          const tendril = smoothstep(306, 344, y) * smoothstep(0.46, 0.78, mistRibbon) * 0.28;
          const mAmt = clamp(baseMist + tendril, 0, 0.86);
          const warmBias = smoothstep(820, 260, x);
          blendToward(tmpA, MIST_WARM, MIST_GOLD, 0.35 + 0.65 * warmBias, clamp);
          blendToward(col, col, tmpA, mAmt, clamp);
        }

        // Feather mountain base gently below undulating savanna horizon line
        if (y >= hY - 3) {
          const footFade = smoothstep(hY - 3, hY + 6, y);
          blendToward(col, col, HAZE_HORIZON, footFade * 0.78, clamp);
        }

        // Tiny soft sky-air atmospheric blend across top 1px crest so jagged teeth never harsh-alias
        if (depthBelowTop === 0 && elev < 0.72) {
          blendToward(col, col, MIST_COOL, (mawenziW > 0.3 ? 0.18 : 0.12), clamp);
        }

        data[pIdx]     = col[0] < 0 ? 0 : (col[0] > 255 ? 255 : Math.round(col[0]));
        data[pIdx + 1] = col[1] < 0 ? 0 : (col[1] > 255 ? 255 : Math.round(col[1]));
        data[pIdx + 2] = col[2] < 0 ? 0 : (col[2] > 255 ? 255 : Math.round(col[2]));
        data[pIdx + 3] = 255;
      }
    }

    // ========================================================================
    // STAGE 3: Sweeping Golden Amboseli Savanna Plain & Watering Hole Basin
    //          (y = savannaHorizonY(x) .. H - 1)
    // ========================================================================
    for (let y = 354; y < H; y++) {
      const by4 = (y & 3) << 2;
      const vPlain = clamp((y - HORIZON_Y) / (H - HORIZON_Y), 0, 1);
      // Pure vertical perspective compression: tight far bands, broad foreground bands
      // (constant horizontal scale avoids any diagonal shear anchored at x=0!)
      const wyBand = Math.pow(vPlain + 0.01, 0.44) * 5.0;
      const wyTurf = Math.pow(vPlain + 0.01, 0.48) * 18.5;

      for (let x = 0; x < W; x++) {
        const hY = horizonArr[x];
        if (y < hY) continue;

        const bayer = BAYER4[by4 | (x & 3)];
        const pIdx = (y * W + x) << 2;
        const depth = y - hY;

        // Broad horizontal sunlight cloud-dapple islands sweeping calmly across plain
        const wxBand = x * 0.0026 + Math.sin(wyBand * 0.85) * 0.16;
        const dapple = fbm2(wxBand + 2.4, wyBand * 0.90 + 5.1);
        const sunBand = smoothstep(0.36, 0.70, dapple);

        // Level horizontal perspective-compressed golden dry-grass turf texture
        const turfCoarse = fbm3(
          x * 0.017 + 7.2,
          wyTurf * 0.95 + 1.4
        );
        const turfFine = vnoise(
          x * 0.068 + 3.1,
          wyTurf * 6.8 + 6.4
        );
        const grit = hash2(x, y);

        // Broad grass tonal value: luminous sunlit gold near midground/horizon, deeper in foreground
        const morningSunX = smoothstep(1060, 100, Math.abs(x - 390)) * 0.09;
        const grassTone = clamp(
          0.46 +
          sunBand * 0.25 +
          (turfCoarse - 0.50) * 0.22 +
          (turfFine - 0.50) * 0.11 +
          (grit - 0.5) * 0.05 +
          morningSunX -
          vPlain * 0.20,
          0, 1
        );

        quantizeInto(tmpA, GRASS_PAL, grassTone, bayer, 0.44, SK);

        // --- Rich African Terracotta-Ochre Foreground Soil & Sparse Earth Patches ---
        const fgSoilRamp = smoothstep(468, 690, y);
        const soilPatch = smoothstep(0.47, 0.75, turfCoarse + fgSoilRamp * 0.34 - (turfFine - 0.5) * 0.12);
        const soilTone = clamp(
          0.39 +
          sunBand * 0.21 +
          (turfCoarse - 0.5) * 0.19 +
          (turfFine - 0.5) * 0.11 +
          (grit - 0.5) * 0.06 -
          smoothstep(586, 719, y) * 0.25,
          0, 1
        );
        quantizeInto(tmpB, SOIL_PAL, soilTone, bayer, 0.44, SK);
        blendToward(col, tmpA, tmpB, clamp(soilPatch * (0.22 + fgSoilRamp * 0.68), 0, 0.92), clamp);

        // --- Subtle Winding Pale Game Trail Leading Toward Watering Hole ---
        if (y >= 418 && y <= 576 && x >= 110 && x <= 586) {
          const tPath = clamp((y - 418) / 158, 0, 1);
          const trailCx = lerp(175, 550, tPath) + Math.sin(tPath * Math.PI * 1.35 + 0.35) * 38;
          const trailHalfW = lerp(5, 26, tPath);
          const td = Math.abs(x - trailCx) / trailHalfW;
          if (td < 1.25) {
            const pathMask =
              smoothstep(1.25, 0.26, td) *
              smoothstep(418, 444, y) *
              (0.38 + 0.38 * vnoise(x * 0.08 + 1.1, y * 0.16 + 3.2));
            blendToward(col, col, SOIL_PAL[5], pathMask * 0.44, clamp);
          }
        }

        // --- Soft Dusty Horizon Ridge Band (y = hY .. hY + 34) ---
        if (depth < 34) {
          const ridgeWave = Math.sin(x * 0.009 + 1.1) * 4 + Math.sin(x * 0.025) * 2;
          const hFade = smoothstep(34 + ridgeWave, 0, depth);
          const dustWarm = smoothstep(0.32, 0.72, turfCoarse) * 0.16;
          blendToward(col, col, HAZE_HORIZON, hFade * (0.62 + dustWarm), clamp);
          // Delicate distant grass-olive shadow crease just under crest for subtle rolling plain depth
          if (depth >= 8 && depth <= 18) {
            const farBand = smoothstep(8, 12, depth) * smoothstep(18, 13, depth) * smoothstep(0.38, 0.68, vnoise(x * 0.015, 2.2));
            blendToward(col, col, GRASS_PAL[3], farBand * 0.24, clamp);
          }
        }

        // --- Watering Hole Damp Mud Apron, Sandy SW Cove & Recessed Basin Silt Bed ---
        const nx = (x - poolCx) / poolRx;
        const ny = (y - poolCy) / poolRy;
        const d2 = nx * nx + ny * ny;
        if (d2 < 2.30) {
          const ang = Math.atan2(ny, nx);
          const rf = poolRadiusFactor(ang);
          const rNorm = Math.sqrt(d2) / rf;
          const swDiff = Math.abs(angDiff(ang, 2.38));
          const isSwCove = swDiff < 0.72 ? Math.cos(swDiff * (Math.PI * 0.5 / 0.72)) : 0;
          const eastDiff = Math.abs(angDiff(ang, 0.05));
          const isEastSpit = eastDiff < 0.42 ? Math.cos(eastDiff * (Math.PI * 0.5 / 0.42)) : 0;

          if (rNorm <= 1.0) {
            // Cohesive shaded shallow silt bed waiting beneath Pass 2 reflective water
            const bedNoise = fbm2(x * 0.028 + 3.3, y * 0.088 + 1.7);
            const innerK = smoothstep(1.0, 0.36, rNorm);
            blendToward(tmpA, POOL_BED_RIM, POOL_BED_MID, innerK, clamp);
            blendToward(tmpA, tmpA, POOL_BED_CTR, smoothstep(0.76, 0.10, rNorm) * (0.52 + 0.30 * bedNoise), clamp);
            // Shallow sandy floor tint inside SW elephant-entry cove
            if (isSwCove > 0.05 && rNorm > 0.62) {
              blendToward(tmpA, tmpA, COVE_SAND, isSwCove * smoothstep(0.62, 1.0, rNorm) * 0.46, clamp);
            }
            // Shallow olive-marsh silt inside tapered eastern spit
            if (isEastSpit > 0.05 && rNorm > 0.56) {
              blendToward(tmpA, tmpA, MARSH_SILT, isEastSpit * smoothstep(0.56, 1.0, rNorm) * 0.44, clamp);
            }
            // Deeper recessed shadow lip right beneath north shoreline bank
            if (ny < 0 && rNorm > 0.76) {
              const lipAO = smoothstep(0.76, 1.0, rNorm) * clamp(-ny * 1.1, 0, 1);
              blendToward(tmpA, tmpA, MUD_DARK, lipAO * 0.44, clamp);
            }
            col[0] = tmpA[0];
            col[1] = tmpA[1];
            col[2] = tmpA[2];
          } else if (rNorm < 1.24) {
            // Crisp 16-bit Bayer-dithered sandy-clay apron transitioning into damp shoreline mud
            const bankTex = fbm2(x * 0.085 + 2.7, y * 0.20 + 6.1);
            const coveBoost = isSwCove * 0.32;
            const dustK = smoothstep(1.24 + coveBoost * 0.2, 1.04, rNorm) * (0.45 + 0.40 * bankTex + coveBoost);
            const wetK = smoothstep(1.11, 1.00, rNorm) * (0.72 + 0.28 * bankTex);
            const mudPick = clamp(dustK + bayer * 0.16, 0, 1);
            const wetPick = clamp(wetK + bayer * 0.14, 0, 1);
            if (mudPick > 0.22) {
              blendToward(col, col, isSwCove > 0.2 ? COVE_SAND : SOIL_PAL[6], mudPick * 0.58, clamp);
            }
            if (wetPick > 0.16 && isSwCove < 0.65) {
              blendToward(col, col, MUD_WARM, wetPick * 0.68, clamp);
            }
            if (rNorm < 1.045) {
              blendToward(col, col, isSwCove > 0.35 ? MUD_WARM : MUD_DARK, smoothstep(1.045, 1.00, rNorm) * 0.62, clamp);
            }
          }
        }

        // Gentle grounding depth darkening at far bottom corners to frame Pass 2/3 hero zone
        if (y > 540) {
          const cornerX = Math.max(0, Math.abs(x - 640) - 360) / 280;
          const cornerY = smoothstep(540, 719, y);
          const edgeAO = cornerX * cornerY * 0.28 + smoothstep(668, 719, y) * 0.14;
          if (edgeAO > 0.01) {
            blendToward(col, col, SOIL_PAL[0], edgeAO, clamp);
          }
        }

        data[pIdx]     = col[0] < 0 ? 0 : (col[0] > 255 ? 255 : Math.round(col[0]));
        data[pIdx + 1] = col[1] < 0 ? 0 : (col[1] > 255 ? 255 : Math.round(col[1]));
        data[pIdx + 2] = col[2] < 0 ? 0 : (col[2] > 255 ? 255 : Math.round(col[2]));
        data[pIdx + 3] = 255;
      }
    }

    // ========================================================================
    // STAGE 4: Crisp 16-Bit Savanna Detail Stamp Pass (y = 376 .. 612)
    //          Sweeping wind-rippled grass streaks, dry golden tuft clusters,
    //          tiny olive-brown scrub flecks & faint pale limestone pebbles.
    //          Respects sinuous watering-hole mask + mud rim strictly!
    // ========================================================================
    function putPx(px, py, c) {
      if (px < 0 || px >= W || py < 0 || py >= H) return;
      const idx = (py * W + px) << 2;
      data[idx]     = c[0];
      data[idx + 1] = c[1];
      data[idx + 2] = c[2];
      data[idx + 3] = 255;
    }

    function blendPx(px, py, c, amt) {
      if (px < 0 || px >= W || py < 0 || py >= H) return;
      const idx = (py * W + px) << 2;
      data[idx]     = Math.round(data[idx]     + (c[0] - data[idx])     * amt);
      data[idx + 1] = Math.round(data[idx + 1] + (c[1] - data[idx + 1]) * amt);
      data[idx + 2] = Math.round(data[idx + 2] + (c[2] - data[idx + 2]) * amt);
      data[idx + 3] = 255;
    }

    function outsidePoolMargin(px, py, padScale) {
      const pnx = (px - poolCx) / poolRx;
      const pny = (py - poolCy) / poolRy;
      const pd2 = pnx * pnx + pny * pny;
      if (pd2 > 2.30) return true;
      const prf = poolRadiusFactor(Math.atan2(pny, pnx)) * padScale;
      return pd2 > prf * prf;
    }

    // 4A. Subtle tapered horizontal wind-rippled grass streaks (zero morse-code dashes!)
    for (let i = 0; i < 480; i++) {
      const ry = Math.floor(376 + Math.pow(hash2(i, 101), 0.90) * 230);
      const rx = Math.floor(hash2(i, 107) * (W - 36));
      const vR = clamp((ry - 376) / 230, 0, 1);
      const len = Math.floor(8 + vR * 18 + hash2(i, 113) * (10 + vR * 16));
      const toneLight = hash2(i, 127) > 0.45;
      const streakCol = toneLight ? GRASS_PAL[6] : GRASS_PAL[2];
      const maxAmt = toneLight ? (0.34 + vR * 0.14) : (0.30 + vR * 0.14);
      for (let dx = 0; dx < len; dx++) {
        const px = rx + dx;
        if (px >= W || ry < horizonArr[px] + 4) continue;
        if (!outsidePoolMargin(px, ry, 1.12)) break;
        const u = (dx + 0.5) / len;
        const env = Math.sin(u * Math.PI);
        // Subtle 1px wave breakup so streaks feel wind-swept, never ruler lines
        if (hash2(px, ry + i) < 0.18) continue;
        const pyOff = (u > 0.35 && u < 0.65 && hash2(i, 131) > 0.65) ? -1 : 0;
        const py = ry + pyOff;
        if (py >= horizonArr[px] + 4 && outsidePoolMargin(px, py, 1.12)) {
          blendPx(px, py, streakCol, env * maxAmt);
        }
      }
    }

    // 4B. Organically clustered dry golden grass tufts (fbm2 mask leaves ~35% silky open gold)
    let rowY = 382;
    let rowIdx = 0;
    while (rowY < 612) {
      const vT = clamp((rowY - 380) / 232, 0, 1);
      const stepX = Math.floor(20 + vT * 18);
      const stepY = Math.floor(6 + vT * 11);
      for (let cx = 8; cx < W - 8; cx += stepX) {
        const clusterN = fbm2(cx * 0.0085 + 4.3, rowY * 0.022 + 1.9);
        if (clusterN < 0.45) continue;
        const hKeep = hash2(cx, rowIdx * 19 + 3);
        const keepThresh = 0.72 - smoothstep(0.45, 0.72, clusterN) * 0.52;
        if (hKeep < keepThresh) continue;
        const tx = Math.floor(cx + (hash2(cx, rowIdx * 31 + 7) - 0.5) * stepX * 1.15);
        const ty = Math.floor(rowY + (hash2(cx, rowIdx * 43 + 11) - 0.5) * stepY * 1.05);
        if (tx < 4 || tx >= W - 4 || ty < horizonArr[tx] + 6 || ty >= H - 4) continue;
        if (!outsidePoolMargin(tx, ty, 1.11)) continue;

        const lean = hash2(cx, rowIdx * 53 + 13) > 0.5 ? 1 : -1;
        const variant = (Math.floor(hash2(cx, rowIdx * 61 + 17) * 3)) | 0;

        if (vT < 0.28) {
          // Far midground tiny crisp tuft fleck
          blendPx(tx, ty, TUFT_ROOT, 0.72);
          blendPx(tx + lean, ty, TUFT_ROOT, 0.55);
          blendPx(tx, ty - 1, TUFT_GOLD, 0.78);
          if (variant > 0) blendPx(tx + lean, ty - 1, TUFT_TIP, 0.65);
        } else if (vT < 0.68) {
          // Varied asymmetric 2-3 blade mid-plain dry grass tuft
          blendPx(tx - 1, ty, TUFT_ROOT, 0.78);
          blendPx(tx, ty, TUFT_ROOT, 0.85);
          blendPx(tx + 1, ty, TUFT_ROOT, 0.70);
          blendPx(tx - 1, ty - 1, variant === 0 ? TUFT_MID : TUFT_GOLD, 0.88);
          blendPx(tx, ty - 1, TUFT_GOLD, 0.86);
          if (variant !== 1) blendPx(tx + 1, ty - 1, TUFT_MID, 0.80);
          blendPx(tx + lean * -1, ty - 2, TUFT_GOLD, 0.82);
          if (variant === 2) {
            blendPx(tx + lean, ty - 2, TUFT_TIP, 0.78);
            blendPx(tx, ty - 3, TUFT_TIP, 0.66);
          } else {
            blendPx(tx, ty - 2, TUFT_TIP, 0.76);
            if (hKeep > 0.76) blendPx(tx + lean * 2, ty - 1, TUFT_GOLD, 0.70);
          }
        } else {
          // Foreground-adjacent organic 3-4 blade dry savanna grass cluster
          putPx(tx - 1, ty, TUFT_ROOT);
          putPx(tx, ty, TUFT_ROOT);
          putPx(tx + 1, ty, TUFT_ROOT);
          blendPx(tx - 2, ty, TUFT_ROOT, 0.65);
          blendPx(tx + 2, ty, TUFT_ROOT, 0.60);
          putPx(tx - 2, ty - 1, TUFT_GOLD);
          putPx(tx - 1, ty - 1, TUFT_MID);
          putPx(tx, ty - 1, TUFT_GOLD);
          putPx(tx + 1, ty - 1, TUFT_MID);
          if (variant > 0) blendPx(tx + 2, ty - 1, TUFT_GOLD, 0.82);
          blendPx(tx - 2, ty - 2, variant === 1 ? TUFT_MID : TUFT_TIP, 0.82);
          putPx(tx + lean * -1, ty - 2, TUFT_GOLD);
          putPx(tx + lean, ty - 2, TUFT_TIP);
          if (variant === 2) {
            blendPx(tx + 3, ty - 2, TUFT_GOLD, 0.75);
            blendPx(tx + lean, ty - 3, TUFT_TIP, 0.72);
          } else if (hKeep > 0.72) {
            blendPx(tx, ty - 3, TUFT_TIP, 0.74);
            blendPx(tx - lean * 2, ty - 3, TUFT_GOLD, 0.68);
          }
        }
      }
      rowY += stepY;
      rowIdx++;
    }

    // 4C. Tiny olive-brown dry savanna scrub flecks (never trees/acacias!)
    for (let i = 0; i < 88; i++) {
      const sy = Math.floor(390 + Math.pow(hash2(i, 211), 0.92) * 196);
      const sx = Math.floor(14 + hash2(i, 223) * (W - 28));
      if (sy < horizonArr[sx] + 10 || !outsidePoolMargin(sx, sy, 1.15)) continue;
      const vS = clamp((sy - 390) / 196, 0, 1);
      const hw = vS > 0.52 ? 2 : 1;
      for (let dx = -hw; dx <= hw; dx++) {
        blendPx(sx + dx, sy, SCRUB_DARK, 0.84);
      }
      for (let dx = -hw; dx <= hw; dx++) {
        if (Math.abs(dx) === hw && hash2(i, 229 + dx) > 0.50) continue;
        blendPx(sx + dx, sy - 1, dx < 0 ? SCRUB_LIGHT : SCRUB_MID, 0.88);
      }
      if (vS > 0.36 && hash2(i, 239) > 0.30) {
        blendPx(sx - 1, sy - 2, SCRUB_LIGHT, 0.80);
        blendPx(sx, sy - 2, SCRUB_MID, 0.78);
      }
    }

    // 4D. Faint pale limestone pebbles across dry plain & sandy trail / pool apron
    for (let i = 0; i < 78; i++) {
      const py = Math.floor(426 + hash2(i, 307) * 192);
      const px = Math.floor(12 + hash2(i, 313) * (W - 24));
      if (py < horizonArr[px] + 18 || !outsidePoolMargin(px, py, 1.09)) continue;
      const big = py > 510 && hash2(i, 317) > 0.52;
      blendPx(px, py, PEBBLE_MID, 0.86);
      if (big) {
        blendPx(px + 1, py, PEBBLE_DARK, 0.78);
        blendPx(px, py - 1, PEBBLE_LIGHT, 0.80);
      } else {
        blendPx(px + 1, py, PEBBLE_LIGHT, 0.72);
      }
    }

    octx.putImageData(img, 0, 0);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(off, 0, 0);
    off.width = 0;
    off.height = 0;
    ctx.globalAlpha = 1;
  }

  // --------------------------------------------------------------------------
  // Export Shared Geometry Constants, Helpers & Pass 1 Renderer
  // --------------------------------------------------------------------------

  K.W = W;
  K.H = H;
  K.HORIZON_Y = HORIZON_Y;
  K.KIBO_PEAK = KIBO_PEAK;
  K.MAWENZI_PEAK = MAWENZI_PEAK;
  K.POOL_BOUNDS = POOL_BOUNDS;
  K.mountainY = mountainY;
  K.savannaHorizonY = savannaHorizonY;
  K.isInWateringHole = isInWateringHole;
  K.pass1 = renderPass1;
})(window);
