/* ==========================================================================
   World Pack: Santorini, Greece — backdrop-pass1.js (Native 1x1 1280x720)
   Track A — Dense Stepped Cliffside Urban (Oia & Aegean Caldera Sunset)
   Powered by PixelCity.ShaderKit at native 1280x720 resolution:
   - 18-stop Bayer-dithered golden-to-periwinkle sunset sky with faint zenith
     stars, clean luminous Aegean sun disc at (210, 215), and multi-lobe
     sculpted golden-rose cirrus & altocumulus cloud banks
   - Dual-layer Nea Kameni & Thirassia volcanic caldera island silhouettes on
     HORIZON_Y = 250 with peach-amber solar rim haze & soft water reflection
   - Deep sapphire-cobalt Aegean caldera sea filling the entire left &
     bottom-left with perspective swells, crisp shimmering amber-gold
     sun-path glints (x=140..295 flaring smoothly downward), cliff shadow,
     and broken organic white volcanic foam hugging the rocky cliff toe
   - Faceted Santorini volcanic caldera cliff strata (near-horizontal dusty
     rose-ochre pumice rim, iron-oxide rust-terracotta mid-band tuff, and
     dark charcoal-basalt lower buttresses) with angular stepped rock planes,
     western sunset rim light, and cool indigo-plum shadow troughs merging
     organically to x=1280
   Pure hex palettes and integer color triples only.
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity = global.PixelCity || {};
  const S = (PC.SantoriniPasses = PC.SantoriniPasses || {});

  const W = 1280;
  const H = 720;
  const HORIZON_Y = 250;
  const SUN_X = 210;
  const SUN_Y = 215;
  const WINDMILL_HUB = Object.freeze({ x: 640, y: 250 });
  const WINDMILL_BASE_Y = 322;

  const BASE_CLIFF_PTS = Object.freeze([
    Object.freeze([445, 720]),
    Object.freeze([515, 585]),
    Object.freeze([575, 450]),
    Object.freeze([595, 325]),
    Object.freeze([710, 285]),
    Object.freeze([875, 245]),
    Object.freeze([1120, 212]),
    Object.freeze([1280, 198])
  ]);

  // Sorted ascending by y for evalProfile(CLIFF_Y_PTS, y) -> x
  const CLIFF_Y_PTS = [
    [198, 1280],
    [212, 1120],
    [245, 875],
    [285, 710],
    [325, 595],
    [450, 575],
    [585, 515],
    [720, 445]
  ];

  // Upper volcanic headland ridge supporting Oia (x=595..1280 -> y)
  const UPPER_RIDGE_PTS = [
    [595, 325],
    [710, 285],
    [875, 245],
    [1120, 212],
    [1280, 198]
  ];

  // Distant Thirassia outer caldera haze silhouette (x=12..498)
  const FAR_ISLAND_PTS = [
    [12, 252], [38, 245], [76, 232], [118, 224], [156, 229],
    [192, 238], [228, 241], [268, 236], [312, 230], [358, 226],
    [402, 231], [442, 239], [478, 246], [498, 252]
  ];

  // Closer Nea Kameni volcanic shield silhouette (low saddle at sun x=210)
  const NEA_KAMENI_PTS = [
    [48, 252], [74, 244], [104, 234], [134, 227], [160, 230],
    [186, 237], [210, 241], [234, 239], [260, 233], [292, 228],
    [332, 226], [372, 229], [408, 235], [438, 243], [462, 252]
  ];

  const LAYOUT = Object.freeze({
    width: W,
    height: H,
    horizonY: HORIZON_Y,
    sunX: SUN_X,
    sunY: SUN_Y,
    windmillHub: WINDMILL_HUB,
    windmillBaseY: WINDMILL_BASE_Y,
    baseCliffPts: BASE_CLIFF_PTS
  });

  // --------------------------------------------------------------------------
  // Stepped Integer Color Triples (Hex Reference Noted Beside Each Entry)
  // --------------------------------------------------------------------------

  // 18-stop Aegean golden-to-periwinkle sunset sky
  const SKY_PAL = [
    [ 34,  43,  86], // #222b56 twilight indigo-periwinkle zenith
    [ 42,  52, 102], // #2a3466 rich periwinkle-cobalt
    [ 53,  62, 118], // #353e76 periwinkle dusk
    [ 68,  72, 130], // #444882 dusty slate-periwinkle
    [ 88,  79, 138], // #584f8a cool twilight iris
    [112,  86, 140], // #70568c muted lavender-violet
    [138,  94, 138], // #8a5e8a dusk orchid-mauve
    [164, 103, 132], // #a46784 dusty rose-mauve
    [189, 114, 124], // #bd727c warm Cycladic rose
    [210, 127, 114], // #d27f72 coral-terracotta dusk
    [226, 142, 104], // #e28e68 warm peach-salmon
    [237, 158,  98], // #ed9e62 glowing apricot
    [244, 174,  96], // #f4ae60 golden tangerine
    [249, 190, 102], // #f9be66 amber-gold sky
    [252, 206, 116], // #fcce74 luminous honey gold
    [254, 222, 140], // #fede8c pale warm gold
    [255, 236, 170], // #ffecaa champagne horizon glow
    [255, 246, 204]  // #fff6cc sun-kissed mist
  ];

  // 10-stop sunset cirrus & altocumulus cloud ramp
  const CLOUD_PAL = [
    [ 66,  61, 108], // #423d6c cool violet cloud shadow
    [ 92,  73, 120], // #5c4978 dusky iris crown
    [124,  84, 124], // #7c547c mauve-plum midtone
    [156,  96, 120], // #9c6078 rose-mauve cloud body
    [188, 112, 112], // #bc7070 warm coral-rose
    [216, 132, 104], // #d88468 peach-salmon flank
    [236, 158,  98], // #ec9e62 apricot-lit belly
    [249, 186, 110], // #f9ba6e golden under-rim
    [254, 214, 138], // #fed68a bright honey rim
    [255, 238, 184]  // #ffeeb8 sun-kissed cirrus wisp
  ];

  // Distant caldera haze silhouettes
  const FAR_ISLAND_PAL = [
    [ 92,  82, 126], // #5c527e atmospheric violet-slate
    [116,  92, 130], // #745c82 dusty slate-mauve
    [144, 102, 130], // #906682 rose-slate haze
    [178, 118, 124], // #b2767c peach-violet crest
    [214, 146, 122], // #d6927a warm mist rim
    [238, 184, 136]  // #eeb888 solar haze kiss
  ];

  const NEA_KAMENI_PAL = [
    [ 48,  46,  82], // #302e52 deep volcanic indigo
    [ 64,  54,  90], // #40365a slate-violet shield body
    [ 84,  62,  96], // #543e60 dusky lava facet
    [110,  74,  98], // #6e4a62 warm-lit lava ridge
    [144,  92, 100], // #905c64 rose-slate sun slope
    [188, 120, 104], // #bc7868 amber-peach ridge glow
    [232, 168, 118]  // #e8a876 bright caldera rim
  ];

  // 14-stop Aegean sapphire-cobalt caldera sea ramp
  const SEA_PAL = [
    [ 10,  22,  52], // #0a1634 abyssal midnight Aegean
    [ 13,  31,  69], // #0d1f45 deep foreground sapphire
    [ 17,  42,  89], // #112a59 rich cobalt-sapphire
    [ 22,  56, 112], // #163870 Aegean cobalt
    [ 29,  71, 134], // #1d4786 clear Mediterranean blue
    [ 39,  86, 152], // #275698 bright pelagic sapphire
    [ 54,  96, 158], // #36609e mid caldera blue
    [ 74,  98, 152], // #4a6298 slate-indigo swell
    [ 98,  98, 148], // #626294 periwinkle water haze
    [126,  98, 142], // #7e628e lavender-rose mirror
    [158, 102, 132], // #9e6684 dusty rose reflection
    [188, 114, 118], // #bc7276 coral-rose sheen
    [216, 138, 108], // #d88a6c peach-amber horizon
    [238, 174, 126]  // #eeae7e luminous sunlit mirror
  ];

  // 8-stop shimmering amber-gold sun-path glints
  const SUNPATH_PAL = [
    [142,  92, 108], // #8e5c6c dusty copper-mauve edge
    [186, 114,  94], // #ba725e warm bronze-peach
    [218, 140,  86], // #da8c56 burnt amber
    [239, 168,  84], // #efa854 tangerine gold
    [250, 194,  98], // #fac262 bright Aegean gold
    [254, 218, 126], // #feda7e honey shimmer
    [255, 236, 164], // #ffeca4 champagne sparkle
    [255, 248, 212]  // #fff8d4 crisp sun-glint core
  ];

  // Volcanic cliff strata palettes
  // 1. Upper rim dusty rose-ochre pumice & pale ash tuff
  const PUMICE_PAL = [
    [ 72,  48,  60], // #48303c cool shadow pumice crease
    [104,  66,  72], // #684248 shadowed ash-rose
    [136,  86,  79], // #88564f muted rose-ochre
    [168, 108,  90], // #a86c5a warm tuff rose
    [194, 132, 104], // #c28468 dusty rose-ochre pumice
    [216, 158, 122], // #d89e7a sunlit ochre-peach
    [236, 188, 148]  // #ecbc94 pale cream-gold pumice
  ];

  // 2. Mid-band iron-oxide rust-terracotta volcanic tuff
  const RUST_TUFF_PAL = [
    [ 38,  22,  38], // #261626 deep indigo-plum shadow
    [ 60,  30,  42], // #3c1e2a dark scoria wine
    [ 88,  40,  44], // #58282c iron-oxide rust dark
    [118,  52,  48], // #763430 burnt volcanic scoria
    [148,  66,  52], // #944234 Santorini terracotta
    [176,  84,  58], // #b0543a sunlit rust-sienna
    [204, 108,  70], // #cc6c46 warm orange-terracotta
    [228, 142,  92]  // #e48e5c sunset rust catchlight
  ];

  // 3. Lower steep charcoal-basalt & deep indigo-plum shadow troughs
  const BASALT_PAL = [
    [ 18,  15,  29], // #120f1d obsidian-indigo abyss
    [ 28,  22,  42], // #1c162a deep indigo-plum trough
    [ 40,  32,  52], // #282034 charcoal-violet basalt
    [ 56,  44,  62], // #382c3e weathered dark basalt
    [ 74,  58,  72], // #4a3a48 slate-basalt mid
    [ 98,  74,  80], // #624a50 mauve-charcoal facet
    [126,  92,  88], // #7e5c58 sunlit basalt facet
    [164, 114,  92], // #a4725c amber-grazed basalt nose
    [204, 138,  98]  // #cc8a62 sunset rim highlight
  ];

  // Accent pure triples
  const SUN_CORE_COL   = [255, 250, 224]; // #fffae0
  const SUN_HALO_COL   = [255, 226, 148]; // #ffe294
  const SUN_GLOW_SOFT  = [255, 210, 124]; // #ffd27c
  const STAR_COOL_COL  = [224, 228, 252]; // #e0e4fc
  const STAR_WARM_COL  = [255, 238, 206]; // #ffeece
  const FOAM_BRIGHT    = [232, 240, 246]; // #e8f0f6
  const FOAM_WARM      = [246, 224, 198]; // #f6e0c6
  const FOAM_SHADE     = [148, 180, 208]; // #94b4d0
  const SURF_TEAL      = [ 62, 118, 166]; // #3e76a6
  const SURF_LIGHT     = [118, 168, 202]; // #76a8ca
  const WET_BASALT     = [ 20,  24,  42]; // #14182a
  const CLIFF_SHADOW_W = [ 11,  21,  48]; // #0b1530
  const RIM_AMBER      = [244, 170, 100]; // #f4aa64
  const RIM_PEACH      = [224, 132,  92]; // #e0845c
  const HAZE_PEACH     = [248, 188, 132]; // #f8bc84
  const ISLAND_WATER   = [ 30,  34,  68]; // #1e2244
  const OCHRE_VEIN     = [214, 154, 106]; // #d69a6a
  const SCORIA_VEIN    = [ 50,  26,  38]; // #321a26
  const PLUM_SHADOW    = [ 30,  20,  44]; // #1e142c

  // Asymmetric billowing cumulo-cirrus banks (rx/ry ~4.5:1..10:1) with angled
  // shoulder puffs & feathered wispy trailing tails:
  // [cx, cy, rx, ry, tilt, weight, kind(0=wispy tail, 1=billow crown)]
  const CLOUD_BANDS = [
    // Upper-left billowing violet-rose bank + sweeping feathered tail
    [138,  46,  86, 15.5, -0.04, 0.72, 1],
    [206,  41,  64, 10.5, -0.05, 0.62, 1],
    [268,  38,  72,  7.5, -0.06, 0.48, 0],
    // High-mid dramatic diagonal cumulo-cirrus sweep across Aegean sky
    [412,  52,  94, 18.0, -0.05, 0.78, 1],
    [484,  44,  70, 12.2, -0.06, 0.66, 1],
    [556,  38,  84,  8.5, -0.07, 0.50, 0],
    [346,  62,  66,  8.2, -0.04, 0.52, 0],
    // Central billowing twilight bank framing right horizon
    [714,  64,  98, 17.5, -0.04, 0.76, 1],
    [788,  56,  72, 11.8, -0.05, 0.64, 1],
    [864,  50,  88,  9.0, -0.05, 0.50, 0],
    [638,  74,  62,  7.4, -0.03, 0.48, 0],
    // Far-right high twilight indigo-rose puffs
    [1018, 48,  92, 16.0, -0.03, 0.72, 1],
    [1092, 43,  68, 10.4, -0.04, 0.60, 1],
    [1168, 56,  86, 11.2,  0.02, 0.56, 0],
    // Mid-low golden-bellied sunset banks around sun corridor
    [ 62, 128,  78, 17.0, -0.03, 0.76, 1],
    [116, 138,  58, 11.0, -0.02, 0.62, 1],
    [356, 124,  86, 18.5, -0.04, 0.80, 1],
    [428, 132,  66, 12.0, -0.03, 0.68, 1],
    [496, 122,  74,  8.2, -0.05, 0.52, 0],
    [598, 146,  84, 14.5, -0.02, 0.70, 1],
    [668, 139,  64, 10.5, -0.03, 0.58, 1],
    [796, 126,  92, 16.5, -0.03, 0.72, 1],
    [874, 133,  68, 11.2, -0.02, 0.60, 1],
    [942, 124,  76,  8.0, -0.04, 0.48, 0],
    [1066,130,  86, 14.5, -0.02, 0.66, 1],
    [1144,124,  68,  9.5, -0.03, 0.54, 0],
    // Low warm-lit apricot tufts near horizon
    [ 92, 176,  68, 10.5, -0.01, 0.60, 1],
    [332, 174,  72, 11.2, -0.02, 0.66, 1],
    [504, 184,  76,  9.0, -0.02, 0.54, 0],
    [688, 176,  84, 11.5, -0.01, 0.58, 1],
    [926, 166,  78, 10.2, -0.02, 0.52, 0]
  ];

  // Four dramatic volcanic buttresses jutting 22-42px westward into the sea
  // [yStart, yPeak, yEnd, reachPx] (asymmetric: sloping shoulder, steep toe)
  const BUTTRESS_PROFILES = [
    [346, 386, 424, 27],
    [432, 476, 518, 36],
    [530, 580, 626, 39],
    [638, 694, 728, 41]
  ];

  // --------------------------------------------------------------------------
  // Shared Deterministic Geometry Functions
  // --------------------------------------------------------------------------

  function getSK(kits) {
    return (kits && kits.ShaderKit) || PC.ShaderKit;
  }

  function evalCliffEdgeX(y, SK) {
    const yy = SK.clamp(y, 198, H);
    const base = SK.evalProfile(CLIFF_Y_PTS, yy);
    if (yy <= 198) return W;
    // Pin exact 595 support right at the windmill headland base y=325
    const pinW = SK.smoothstep(0, 26, Math.abs(yy - 325));
    const upperScale = yy < 325 ? SK.smoothstep(198, 250, yy) * 0.42 : 1.0;
    const rawWobble =
      (SK.fbm2(yy * 0.032 + 2.3, 4.7) - 0.5) * 9.0 +
      (SK.ridge2(yy * 0.068 + 8.1, 1.9) - 0.5) * 4.5;
    const clampedWobble = SK.clamp(rawWobble, -6, 6);
    return base + clampedWobble * pinW * upperScale;
  }

  // Sculptural westward volcanic basalt/scoria promontory offset (0 above y=340)
  function evalButtressOutcrop(y, SK) {
    if (y < 342) return 0;
    let out = 0;
    for (let i = 0; i < BUTTRESS_PROFILES.length; i++) {
      const bp = BUTTRESS_PROFILES[i];
      if (y < bp[0] || y > bp[2]) continue;
      let shape = 0;
      if (y <= bp[1]) {
        const t = (y - bp[0]) / (bp[1] - bp[0]);
        shape = Math.pow(t, 1.35);
      } else {
        const t = (bp[2] - y) / (bp[2] - bp[1]);
        shape = Math.pow(t, 0.72);
      }
      const val = shape * bp[3];
      if (val > out) out = val;
    }
    if (out <= 0.1) return 0;
    const crag = 0.74 + 0.42 * SK.ridge2(y * 0.055 + 3.7, 2.9) +
                 0.24 * (SK.fbm2(y * 0.11 + 8.3, 5.1) - 0.5);
    return SK.clamp(out * crag, 0, 42);
  }

  function evalCliffBaseY(x, SK) {
    if (x <= 595) return 325;
    if (x >= W) return 198;
    const base = SK.evalProfile(UPPER_RIDGE_PTS, x);
    const pinMill = SK.smoothstep(595, 680, x);
    const pinEnd = SK.smoothstep(W, W - 24, x);
    const undul = (SK.fbm2(x * 0.024 + 5.1, 3.3) - 0.5) * 5.0;
    return base + undul * pinMill * pinEnd;
  }

  function cliffEdgeX(y) {
    const SK = PC.ShaderKit;
    if (y < 198) return W;
    const val = evalCliffEdgeX(y, SK);
    if (Math.abs(y - 325) <= 0.5) return Math.max(595, Math.round(val));
    return Math.round(val);
  }

  function cliffBaseY(x) {
    const SK = PC.ShaderKit;
    return Math.round(evalCliffBaseY(x, SK));
  }

  function isOnSea(x, y) {
    if (y < HORIZON_Y || y >= H || x < 0 || x >= W) return false;
    return x < cliffEdgeX(y);
  }

  // --------------------------------------------------------------------------
  // Color Helpers (Zero Allocation)
  // --------------------------------------------------------------------------

  function setCol(out, src) {
    out[0] = src[0];
    out[1] = src[1];
    out[2] = src[2];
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

  // --------------------------------------------------------------------------
  // Pass 1 Native 1280x720 Pixel-Shader Renderer
  // --------------------------------------------------------------------------

  function renderPass1(ctx, cfg, kits) {
    const maybeKits = arguments.length >= 4 ? arguments[3] : kits;
    const SK = getSK(maybeKits || kits);
    const { BAYER4, clamp, smoothstep, hash2, vnoise, fbm2, ridge2 } = SK;

    const off = document.createElement('canvas');
    off.width = W;
    off.height = H;
    const octx = off.getContext('2d');
    const img = octx.createImageData(W, H);
    const data = img.data;

    // Precompute 1D silhouettes once (zero per-pixel allocations)
    const edgeX = new Float32Array(H);
    const buttressX = new Float32Array(H);
    const topYAtX = new Float32Array(W);
    const farIslY = new Float32Array(W);
    const neaIslY = new Float32Array(W);
    const foamNoiseY = new Float32Array(H);
    const edgeSlopeY = new Float32Array(H);

    // Precompute crisp 1-3px discrete horizontal glint row specs (zero zebra bars!)
    const glintCoreId = new Int32Array(H);
    const glintMidId = new Int32Array(H);
    const glintFleckId = new Int32Array(H);
    glintCoreId.fill(-1);
    glintMidId.fill(-1);
    glintFleckId.fill(-1);

    let gy = HORIZON_Y + 1;
    let gid = 1;
    while (gy < H) {
      const vG = (gy - HORIZON_Y) / (H - HORIZON_Y);
      const thick = gy < 430 ? 1 : (gy < 610 ? (hash2(gid, 41) > 0.68 ? 2 : 1) : (hash2(gid, 43) > 0.56 ? 2 : 1));
      for (let t = 0; t < thick && gy + t < H; t++) glintCoreId[gy + t] = gid;
      const gap = gy < 305 ? 1 : Math.floor(1 + vG * 2.8 + hash2(gid, 17) * (1.8 + vG * 2.6));
      gy += thick + gap;
      gid++;
    }
    gy = HORIZON_Y + 2;
    gid = 101;
    while (gy < H) {
      const vG = (gy - HORIZON_Y) / (H - HORIZON_Y);
      const thick = gy < 520 ? 1 : (hash2(gid, 53) > 0.72 ? 2 : 1);
      for (let t = 0; t < thick && gy + t < H; t++) glintMidId[gy + t] = gid;
      const gap = Math.floor(1 + vG * 3.4 + hash2(gid, 29) * (2.0 + vG * 3.0));
      gy += thick + gap;
      gid++;
    }
    gy = HORIZON_Y + 3;
    gid = 201;
    while (gy < H) {
      const vG = (gy - HORIZON_Y) / (H - HORIZON_Y);
      const thick = 1;
      for (let t = 0; t < thick && gy + t < H; t++) glintFleckId[gy + t] = gid;
      const gap = Math.floor(2 + vG * 3.8 + hash2(gid, 31) * (2.4 + vG * 3.4));
      gy += thick + gap;
      gid++;
    }

    for (let y = 0; y < H; y++) {
      edgeX[y] = y < 198 ? W : evalCliffEdgeX(y, SK);
      buttressX[y] = y < 342 ? edgeX[y] : edgeX[y] - evalButtressOutcrop(y, SK);
      foamNoiseY[y] = fbm2(y * 0.088 + 1.7, 9.3);
    }
    for (let y = 0; y < H; y++) {
      const y0 = y > 3 ? y - 3 : 0;
      const y1 = y < H - 4 ? y + 3 : H - 1;
      edgeSlopeY[y] = buttressX[y1] - buttressX[y0];
    }
    for (let x = 0; x < W; x++) {
      topYAtX[x] = evalCliffBaseY(x, SK);
      if (x >= 12 && x <= 498) {
        const fj = (fbm2(x * 0.048 + 3.1, 2.2) - 0.5) * 4.5 +
                   (ridge2(x * 0.095 + 7.4, 5.1) - 0.5) * 2.2;
        farIslY[x] = SK.evalProfile(FAR_ISLAND_PTS, x) + fj * smoothstep(12, 48, x) * smoothstep(498, 460, x);
      } else {
        farIslY[x] = HORIZON_Y + 4;
      }
      if (x >= 48 && x <= 462) {
        const nj = (fbm2(x * 0.052 + 8.3, 4.7) - 0.5) * 3.8 +
                   (ridge2(x * 0.115 + 1.9, 6.4) - 0.5) * 2.0;
        const sunDipPin = smoothstep(18, 42, Math.abs(x - SUN_X));
        neaIslY[x] = SK.evalProfile(NEA_KAMENI_PTS, x) + nj * (0.45 + 0.55 * sunDipPin) *
                     smoothstep(48, 76, x) * smoothstep(462, 434, x);
      } else {
        neaIslY[x] = HORIZON_Y + 4;
      }
    }

    // Pre-index active cloud bands per sky row to eliminate redundant tests
    const bandCount = CLOUD_BANDS.length;
    const activeBandIdx = new Int32Array(bandCount);
    let activeCount = 0;

    // Precompute cliff facet height cache across a 2-row rolling ring buffer
    // for ultra-fast angular finite-difference shading at native 1x1 pixels!
    const rockHPrev = new Float32Array(W + 4);
    const rockHCurr = new Float32Array(W + 4);
    let rockPrevY = -999;

    const col = [0, 0, 0];
    const tmpA = [0, 0, 0];
    const tmpB = [0, 0, 0];

    for (let y = 0; y < H; y++) {
      const by4 = (y & 3) << 2;
      const ex = edgeX[y];
      const bx = buttressX[y];
      const fny = foamNoiseY[y];
      const eSlope = edgeSlopeY[y];

      // Refresh active cloud list for this scanline
      if (y >= 10 && y <= 212) {
        activeCount = 0;
        for (let i = 0; i < bandCount; i++) {
          const cb = CLOUD_BANDS[i];
          const maxDy = cb[3] * 1.65 + Math.abs(cb[4]) * cb[2] * 1.4 + 8;
          if (y >= cb[1] - maxDy && y <= cb[1] + maxDy) {
            activeBandIdx[activeCount++] = i;
          }
        }
      }

      // Sea vertical perspective parameters precomputed per scanline
      const vSea = y >= HORIZON_Y ? (y - HORIZON_Y) / (H - HORIZON_Y) : 0;
      const dSea = y >= HORIZON_Y ? Math.pow(vSea, 0.48) : 0;
      const sunHalfW = 24.0 + Math.pow(vSea, 0.85) * 90.0;
      const waveYFreq = 0.46 / (0.10 + vSea * 0.90);
      const wavePhaseY = Math.pow(vSea, 0.58) * 165.0;

      // Refresh unified volcanic rock facet cache across outer buttress shoreline
      const xStartCliff = Math.max(0, Math.floor(bx) - 2);
      if (xStartCliff < W) {
        if (rockPrevY !== y - 1) {
          const py = Math.max(0, y - 1);
          for (let rx = xStartCliff; rx < W + 2; rx++) {
            const xx = rx < W ? rx : W - 1;
            const wA = (vnoise(xx * 0.011 + 3.1, py * 0.013 + 7.4) - 0.5) * 38.0;
            const wB = (vnoise(xx * 0.023 + 9.7, py * 0.019 + 2.3) - 0.5) * 16.0;
            // Steep diagonal volcanic buttresses & erosion chutes
            const buttress = ridge2((xx + wA * 0.65) * 0.018 + py * 0.009, py * 0.012 + wB * 0.015);
            const chute = ridge2((xx + wB) * 0.038 + py * 0.014, py * 0.016 + 4.9);
            // Craggy medium boulders / angular cliff faces
            const plane = fbm2(xx * 0.036 + 5.3 + wB * 0.025, py * 0.044 + 1.9);
            // Irregular eroded bedding steps (discontinuous, natural)
            const bedNoise = (vnoise(xx * 0.007 + 2.2, py * 0.012 + 8.1) - 0.5) * 26.0;
            const bedShelf = Math.sin((py + xx * 0.032 + bedNoise) * 0.072) * 0.16;
            const detail = (vnoise(xx * 0.105 + 1.4, py * 0.095 + 6.3) - 0.5) * 0.18;
            rockHPrev[rx] = buttress * 0.92 + (1.0 - chute) * 0.34 + plane * 0.56 + bedShelf + detail;
          }
        }
        for (let rx = xStartCliff; rx < W + 2; rx++) {
          const xx = rx < W ? rx : W - 1;
          const wA = (vnoise(xx * 0.011 + 3.1, y * 0.013 + 7.4) - 0.5) * 38.0;
          const wB = (vnoise(xx * 0.023 + 9.7, y * 0.019 + 2.3) - 0.5) * 16.0;
          const buttress = ridge2((xx + wA * 0.65) * 0.018 + y * 0.009, y * 0.012 + wB * 0.015);
          const chute = ridge2((xx + wB) * 0.038 + y * 0.014, y * 0.016 + 4.9);
          const plane = fbm2(xx * 0.036 + 5.3 + wB * 0.025, y * 0.044 + 1.9);
          const bedNoise = (vnoise(xx * 0.007 + 2.2, y * 0.012 + 8.1) - 0.5) * 26.0;
          const bedShelf = Math.sin((y + xx * 0.032 + bedNoise) * 0.072) * 0.16;
          const detail = (vnoise(xx * 0.105 + 1.4, y * 0.095 + 6.3) - 0.5) * 0.18;
          rockHCurr[rx] = buttress * 0.92 + (1.0 - chute) * 0.34 + plane * 0.56 + bedShelf + detail;
        }
        rockPrevY = y;
      }

      for (let x = 0; x < W; x++) {
        const bayer = BAYER4[by4 | (x & 3)];
        const pIdx = (y * W + x) << 2;

        if (x >= bx) {
          // ==================================================================
          // L1_TERRAIN: Sculpted Santorini Volcanic Caldera Cliff & Buttresses
          // Unified craggy angular facets + 22-42px westward sea promontories
          // ==================================================================
          const distEdge = x - bx;
          const isButtress = x < ex;
          const rTop = topYAtX[x];
          const distTop = Math.max(0, y - rTop);

          // Low-frequency tectonic strata warp + craggy gully displacement
          const sWarp =
            (vnoise(x * 0.0075 + 1.8, y * 0.009 + 5.3) - 0.5) * 48.0 +
            (vnoise(x * 0.022 + 7.2, y * 0.025 + 2.1) - 0.5) * 18.0;
          const geoY = y + x * 0.028 + sWarp;
          const strataLocal = distTop + sWarp * 0.52;

          // Broad stepped facet normals from unified cliff elevation field
          const h0 = rockHCurr[x];
          const hx = rockHCurr[x + 2 < W + 2 ? x + 2 : x];
          const hx4 = rockHCurr[x + 4 < W + 2 ? x + 4 : x];
          const hy = rockHPrev[x];
          const dx = (h0 - hx) * 0.65 + (h0 - hx4) * 0.35; // > 0 => faces LEFT (sun)
          const dy = hy - h0; // > 0 => faces UP (sky)

          // Crisp chiseled facet quantization reminiscent of volcanic basalt
          const rawLit = dx * 1.95 + dy * 1.25;
          const facetLit = clamp(rawLit, -0.62, 0.68);
          const ridgeBody = (h0 - 0.92) * 0.42;
          const fineGrain = (vnoise(x * 0.14 + 4.1, y * 0.13 + 3.7) - 0.5) * 0.13;

          // Deep angular shadow planes on right-facing cliff buttress backs
          const overhang = smoothstep(-0.08, -0.34, dx);
          const shelfSun = smoothstep(0.06, 0.24, dy);
          const edgeSunGlow = smoothstep(28, 0, distEdge) * (0.42 + 0.58 * smoothstep(-0.10, 0.14, dx));
          const upperSun = smoothstep(380, 32, distTop) * 0.16;
          const townSoft = smoothstep(790, 1280, x) * smoothstep(220, 0, distTop) * 0.08;
          const lowAO = smoothstep(505, 718, y) * 0.14;

          const tone = clamp(
            0.46 + ridgeBody + facetLit * 0.64 + shelfSun * 0.16 - overhang * 0.24 +
            fineGrain + upperSun + townSoft - lowAO + edgeSunGlow * 0.22,
            0, 1
          );

          // Eroded near-horizontal Santorini geological bands broken by ridges:
          // Upper rim: dusty rose-ochre pumice
          // Mid cliff: iron-oxide rust-terracotta volcanic tuff
          // Lower cliff: deep charcoal-basalt & cool indigo-plum troughs
          const ridgeBreak = (h0 - 0.95) * 28.0;
          const pBlend = geoY * 0.60 + (strataLocal + 295) * 0.40 + ridgeBreak;
          const sPick = pBlend + bayer * 18.0;
          const rustStart = 326.0;
          const basaltStart = 452.0;

          if (sPick < rustStart) {
            quantizeInto(col, PUMICE_PAL, clamp(tone * 0.92 + 0.10, 0, 1), bayer, 0.34, SK);
          } else if (sPick < basaltStart) {
            quantizeInto(col, RUST_TUFF_PAL, clamp(tone * 0.96 + 0.02, 0, 1), bayer, 0.34, SK);
          } else {
            quantizeInto(col, BASALT_PAL, clamp(tone * 0.90 - 0.04, 0, 1), bayer, 0.36, SK);
          }

          // Subtle broken pale ochre tuff ledges & dark scoria bands
          const ledgeBreak = vnoise(x * 0.032 + 5.7, y * 0.028 + 3.1);
          const veinWave = Math.sin(geoY * 0.068 + sWarp * 0.055);
          if (pBlend > rustStart - 22 && pBlend < basaltStart + 24 && ledgeBreak > 0.38) {
            if (veinWave > 0.80 && dy > -0.05) {
              blendToward(col, col, OCHRE_VEIN, smoothstep(0.80, 0.98, veinWave) * 0.34 * ledgeBreak, clamp);
            } else if (veinWave < -0.82 && overhang > 0.15) {
              blendToward(col, col, SCORIA_VEIN, smoothstep(-0.82, -0.98, veinWave) * 0.42 * ledgeBreak, clamp);
            }
          }

          // Crisp sunlit upper-left bevel glints on projecting rock shoulders
          if (dx > 0.14 && dy > 0.08) {
            const catchCol = sPick < rustStart ? PUMICE_PAL[6] : (sPick < basaltStart ? RUST_TUFF_PAL[7] : BASALT_PAL[7]);
            blendToward(col, col, catchCol, clamp((dx - 0.14) * 1.4, 0, 0.44), clamp);
          }

          // Cool deep indigo-plum shadow troughs inside right-facing gullies
          if (overhang > 0.08) {
            blendToward(col, col, PLUM_SHADOW, overhang * 0.46, clamp);
          }

          // Subtle dark talus/basalt lower outcrops dipping down into the water
          if (distTop > 220 && dy < -0.14 && ledgeBreak < 0.56) {
            blendToward(col, col, BASALT_PAL[0], smoothstep(-0.14, -0.36, dy) * 0.42, clamp);
          }

          // Sturdy Windmill headland rock cap (x=595..695, y=310..356)
          if (x < 700 && distTop < 26 && y >= 306 && y <= 356) {
            const capBoost = smoothstep(26, 2, distTop) * smoothstep(700, 608, x) * 0.22;
            blendToward(col, col, PUMICE_PAL[5], capBoost, clamp);
          }

          // Warm amber-peach sunset rim highlight on left-facing cliff noses
          const rimSlope = eSlope < 0 ? 1.0 : 0.72;
          if (distEdge < 16 && y >= 200) {
            const sunFace = smoothstep(-0.10, 0.12, dx + 0.04) * rimSlope;
            const rimStrength = smoothstep(15, 0, distEdge) * sunFace * (y < 360 ? 0.54 : 0.42) * (1.0 - overhang * 0.72);
            if (rimStrength > 0.05) {
              blendToward(col, col, distEdge < 3.5 ? RIM_AMBER : RIM_PEACH, rimStrength, clamp);
            }
          }

          // Warm horizon mist kissing upper ridge slightly where rock meets sky
          if (distTop < 4 && x < 915) {
            blendToward(col, col, HAZE_PEACH, smoothstep(4, 0, distTop) * smoothstep(915, 625, x) * 0.30, clamp);
          }

          // Subtle 3D relief seam where outer buttresses jut out of inner cliff wall
          if (isButtress) {
            const buttDepth = ex - x;
            const noseSun = smoothstep(0, 14, buttDepth) * 0.14;
            const backAO = smoothstep(7, 0, Math.abs(x - ex)) * 0.18;
            blendToward(col, col, RIM_PEACH, noseSun * smoothstep(-0.08, 0.18, dx), clamp);
            blendToward(col, col, PLUM_SHADOW, backAO, clamp);
          }

          // Wet darkened obsidian-basalt toe band where sea spray coats rock
          if (y >= HORIZON_Y - 1 && distEdge < 14) {
            const wetH = 6.5 + fny * 7.5;
            if (distEdge < wetH) {
              const wetAmt = smoothstep(wetH, 0, distEdge) * 0.78;
              blendToward(col, col, WET_BASALT, wetAmt, clamp);
            }
          }
        } else if (y < HORIZON_Y) {
          // ==================================================================
          // L0_SKY: Sunset Ramp + Sun Disc + Multi-Lobe Clouds + Caldera
          // ==================================================================
          const tVert = Math.pow(clamp(y / (HORIZON_Y + 2), 0, 1), 1.18);
          const eastCool = smoothstep(260, 1280, x) * (1.0 - tVert * 0.45) * 0.13;
          const sdx = x - SUN_X;
          const sdy = y - SUN_Y;
          // Broader, flatter solar scatter + wide Bayer spread removes y=155 arch edge
          const sHaloWide = Math.exp(-(sdx * sdx) / 148000.0 - (sdy * sdy) / 28000.0);
          const sHaloMid = Math.exp(-(sdx * sdx + sdy * sdy * 1.35) / 8600.0);
          const skyTone = clamp(tVert * 0.90 - eastCool + sHaloWide * 0.26 + sHaloMid * 0.17, 0, 1);

          const skySpan = sHaloWide > 0.08 ? 0.78 : 0.48;
          quantizeInto(col, SKY_PAL, skyTone, bayer, skySpan, SK);

          // Seamless golden solar glow (wide soft fade, zero arch seam)
          if (sHaloMid > 0.05) {
            blendToward(col, col, SUN_GLOW_SOFT, smoothstep(0.05, 0.98, sHaloMid) * 0.34, clamp);
          }

          // Sparse single-pixel zenith stars (y=4..108)
          if (y >= 4 && y <= 108) {
            const gx = x >> 4;
            const gy = y >> 4;
            const sh = hash2(gx * 31 + 7, gy * 17 + 13);
            if (sh > 0.905) {
              const sxStar = (gx << 4) + ((hash2(gx + 3, gy + 9) * 14) | 0) + 1;
              const syStar = (gy << 4) + ((hash2(gx + 11, gy + 5) * 14) | 0) + 1;
              if (x === sxStar && y === syStar) {
                const sFade = smoothstep(108, 12, y) * smoothstep(260, 560, Math.abs(x - SUN_X) + y * 2.0);
                if (sFade > 0.18) {
                  blendToward(col, col, sh > 0.965 ? STAR_WARM_COL : STAR_COOL_COL, sFade * 0.78, clamp);
                }
              }
            }
          }

          // Clean luminous pixel sun disc at (210, 215) (zero concentric rings!)
          const sunDist = Math.sqrt(sdx * sdx + sdy * sdy);
          if (sunDist < 23.0) {
            if (sunDist < 19.2) {
              setCol(col, SUN_CORE_COL);
            } else {
              const edgeT = (sunDist - 19.2) / 3.8;
              if (edgeT < 0.48 + bayer * 0.65) {
                blendToward(col, SUN_CORE_COL, SUN_HALO_COL, edgeT * 0.65, clamp);
              } else {
                blendToward(col, col, SUN_HALO_COL, smoothstep(1.0, 0.35, edgeT) * 0.80, clamp);
              }
            }
          }

          // Asymmetric billowing cumulo-cirrus banks with angled wispy tails
          if (activeCount > 0) {
            let bestDensity = 0;
            let bestLit = 0;
            for (let k = 0; k < activeCount; k++) {
              const i = activeBandIdx[k];
              const cb = CLOUD_BANDS[i];
              const dxC = x - cb[0];
              const rx = cb[2];
              if (dxC > rx * 1.40 || dxC < -rx * 1.38) continue;
              const ry = cb[3];
              const kind = cb[6];
              // Billow curl warp breaks smooth ovals into puffy cloud tops
              const billowWarp = kind === 1
                ? (fbm2(x * 0.032 + i * 3.7, y * 0.048 + i * 1.9) - 0.5) * ry * 0.95
                : (vnoise(x * 0.045 + i * 2.1, y * 0.08 + i) - 0.5) * ry * 0.55;
              const dyC = (y - cb[1]) - dxC * cb[4] + billowWarp;
              if (dyC > ry * 1.50 || dyC < -ry * 1.65) continue;

              const nxC = dxC / rx;
              // Flattened sunlit base, taller rounded billowing crown
              const yScale = (kind === 1 && dyC > 0) ? 0.62 : (kind === 1 ? 1.18 : 1.0);
              const nyC = dyC / (ry * yScale);
              // Taper eastward tail slightly narrower for wind-swept asymmetry
              const asym = dxC > 0 ? 0.82 : 1.08;
              const env = 1.0 - (nxC * nxC * asym + nyC * nyC * 1.12);
              if (env <= -0.24) continue;

              const nFreqX = kind === 0 ? 0.026 : 0.038;
              const nFreqY = kind === 0 ? 0.088 : 0.062;
              const cNoise = fbm2(x * nFreqX + i * 7.3, y * nFreqY + i * 3.1);
              const wispCut = vnoise(x * 0.068 + i * 2.9, y * 0.098 + i) - 0.5;
              const dRaw = env * cb[5] + (cNoise - 0.45) * (kind === 0 ? 0.64 : 0.68) + wispCut * 0.28;
              if (dRaw > bestDensity) {
                bestDensity = dRaw;
                const sunNear = smoothstep(820, 30, Math.abs(x - SUN_X));
                const underLit = smoothstep(-ry * 0.95, ry * 0.68, dyC);
                // Cool violet-periwinkle tops -> warm sunlit apricot-gold bellies
                bestLit = clamp(
                  0.06 + underLit * 0.64 + sunNear * 0.30 + (kind === 0 ? 0.14 : 0) -
                  Math.max(0, 0.26 - env) * 0.28,
                  0, 1
                );
              }
            }
            if (bestDensity > 0.15) {
              const sunClear = sunDist < 24 ? smoothstep(14, 26, sunDist) * 0.35 : 1.0;
              const cAlpha = smoothstep(0.15, 0.48, bestDensity) * sunClear;
              if (cAlpha > 0.06) {
                quantizeInto(tmpA, CLOUD_PAL, bestLit, bayer, 0.40, SK);
                if (bestLit > 0.74 && cAlpha > 0.32) {
                  blendToward(tmpA, tmpA, SUN_HALO_COL, (bestLit - 0.74) * 1.45, clamp);
                }
                const cBlend = cAlpha > 0.86 ? 0.90 : cAlpha * 0.84;
                blendToward(col, col, tmpA, cBlend, clamp);
              }
            }
          }

          // Distant Thirassia caldera silhouette (atmospheric slate-violet haze)
          const fTop = farIslY[x];
          if (y >= fTop && x >= 12 && x <= 498) {
            const islDepth = y - fTop;
            const sunProx = smoothstep(230, 0, Math.abs(x - SUN_X));
            const iNoise = vnoise(x * 0.046 + 2.3, y * 0.072 + 4.1);
            const iTone = clamp(
              0.24 + (1.0 - smoothstep(0, 22, islDepth)) * 0.30 +
              sunProx * 0.34 + (iNoise - 0.5) * 0.16,
              0, 1
            );
            quantizeInto(tmpA, FAR_ISLAND_PAL, iTone, bayer, 0.36, SK);
            if (islDepth < 3.0) {
              blendToward(tmpA, tmpA, HAZE_PEACH, smoothstep(3.0, 0, islDepth) * (0.28 + 0.50 * sunProx), clamp);
            }
            const tipFade = smoothstep(12, 46, x) * smoothstep(498, 464, x);
            const mistBase = smoothstep(HORIZON_Y + 1, HORIZON_Y - 5, y);
            blendToward(col, col, tmpA, (0.62 + 0.28 * mistBase) * (0.45 + 0.55 * tipFade), clamp);
          }

          // Closer Nea Kameni volcanic shield silhouette feathered gently onto horizon mist
          const nTop = neaIslY[x];
          if (y >= nTop && x >= 48 && x <= 462) {
            const islDepth = y - nTop;
            const sunProx = smoothstep(185, 0, Math.abs(x - SUN_X));
            const nRidge = ridge2(x * 0.062 + 6.4, y * 0.085 + 1.3);
            const nTone = clamp(
              0.12 + (1.0 - smoothstep(0, 18, islDepth)) * 0.24 +
              sunProx * 0.38 + (nRidge - 0.5) * 0.22 - smoothstep(14, 26, islDepth) * 0.10,
              0, 1
            );
            quantizeInto(tmpA, NEA_KAMENI_PAL, nTone, bayer, 0.36, SK);
            if (islDepth < 2.6) {
              blendToward(tmpA, tmpA, RIM_AMBER, smoothstep(2.6, 0, islDepth) * (0.22 + 0.62 * sunProx), clamp);
            }
            const tipFadeN = smoothstep(48, 76, x) * smoothstep(462, 434, x);
            // Dissolve lower 3px cleanly into coastal peach haze (no razor cut at y=250!)
            const baseMist = smoothstep(HORIZON_Y - 4, HORIZON_Y + 1, y);
            if (baseMist > 0.02) {
              blendToward(tmpA, tmpA, HAZE_PEACH, baseMist * (0.36 + 0.36 * sunProx), clamp);
            }
            blendToward(col, col, tmpA, 0.88 * (0.42 + 0.58 * tipFadeN) * (1.0 - baseMist * 0.35), clamp);
          }

          // Feather soft horizon mist wisps at y=247..249 beneath islands
          if (y >= HORIZON_Y - 3 && x >= 24 && x <= 490) {
            const mStreak = vnoise(x * 0.065 + 3.4, y * 0.55 + 1.2);
            const mProx = smoothstep(260, 0, Math.abs(x - SUN_X));
            if (mStreak > 0.42) {
              blendToward(col, col, HAZE_PEACH, smoothstep(HORIZON_Y - 4, HORIZON_Y, y) * (mStreak - 0.38) * (0.45 + 0.45 * mProx), clamp);
            }
          }
        } else {
          // ==================================================================
          // L0_SEA: Deep Sapphire-Cobalt Aegean Caldera Sea + 1-3px Glints
          // ==================================================================
          const distCliff = bx - x;

          // Perspective-foreshortened calm horizontal swells
          const swWarp = (vnoise(x * 0.011 + 4.2, wavePhaseY * 0.14 + 2.7) - 0.5) * 1.9;
          const swellA = Math.sin(wavePhaseY + swWarp + x * 0.008);
          const swellB = vnoise(x * (0.042 - vSea * 0.024) + 1.3, wavePhaseY * 0.72 + y * waveYFreq * 0.12);
          const ripple = swellA * 0.42 + (swellB - 0.5) * 1.05;

          const horizFade = Math.exp(-vSea * 3.8);
          const eastDeep = smoothstep(280, 1080, x) * (0.06 + vSea * 0.08);
          let seaTone = clamp(1.0 - dSea * 0.96 - eastDeep + ripple * 0.070 + horizFade * 0.08, 0, 1);

          const dxSun = Math.abs(x - SUN_X);
          const sunFlank = Math.exp(-(dxSun * dxSun) / (sunHalfW * sunHalfW * 5.8));
          seaTone = clamp(seaTone + sunFlank * 0.15 * (1.0 - vSea * 0.42), 0, 1);

          quantizeInto(col, SEA_PAL, seaTone, bayer, 0.38, SK);

          // Crisp horizontal swell crest glint
          if (swellA > 0.70 && swellB > 0.54) {
            const crestAmt = clamp((swellA - 0.70) * (swellB - 0.54) * 1.45, 0, 0.58);
            blendToward(col, col, SEA_PAL[Math.min(13, Math.floor(seaTone * 13) + 2)], crestAmt, clamp);
          }

          // Subtle dark caldera reflection beneath Nea Kameni (soft start y=251..276)
          if (y > HORIZON_Y && y < HORIZON_Y + 28 && x >= 52 && x <= 458) {
            const mirrorY = HORIZON_Y - (y - HORIZON_Y) * 0.92;
            if (mirrorY >= neaIslY[x]) {
              const rWobble = Math.sin(y * 1.6 + vnoise(x * 0.09, y * 0.55) * 4.5);
              const tipFadeR = smoothstep(52, 82, x) * smoothstep(458, 428, x);
              const rFade = smoothstep(HORIZON_Y + 28, HORIZON_Y + 2, y) * (0.28 + 0.14 * rWobble) * tipFadeR;
              blendToward(col, col, ISLAND_WATER, rFade, clamp);
            }
          }

          // Crisp staggered 2-14px specular flecks with soft amber edge falloff
          // (no foreground horizontal bar-coding!)
          const gCoreR = glintCoreId[y];
          const gMidR = glintMidId[y];
          const gFleckR = glintFleckId[y];
          if (dxSun < sunHalfW * 2.35 && (gCoreR !== -1 || gMidR !== -1 || gFleckR !== -1)) {
            const nxS = dxSun / sunHalfW;
            const env = Math.exp(-nxS * nxS * 2.15);
            const cellBase = 9.0 + Math.pow(vSea, 0.72) * 15.0;
            const maxHalfPx = 2.0 + vSea * 5.0; // full dash length capped to 2..14px
            let hitLevel = -1;
            let hitAlpha = 0;

            if (gFleckR !== -1) {
              const span = cellBase * 1.18;
              const rowShift = hash2(gFleckR, 71) * span * 2.4;
              const pxCell = x + rowShift;
              const cx = Math.floor(pxCell / span);
              const localX = (pxCell - cx * span) - span * (0.28 + hash2(cx * 11, gFleckR + 5) * 0.44);
              const sh = hash2(cx * 17 + 3, gFleckR * 13 + 7);
              const halfPx = clamp(1.0 + hash2(cx * 29, gFleckR) * (maxHalfPx * 0.72), 1.0, 5.5);
              const dAbs = Math.abs(localX);
              if (sh > 0.42 - env * 0.28 && dAbs < halfPx && env > 0.04) {
                const tipFade = smoothstep(halfPx, halfPx * 0.25, dAbs);
                hitLevel = nxS < 1.15 ? 1 : 0;
                hitAlpha = clamp((0.30 + env * 0.38) * tipFade, 0, 0.72);
              }
            }
            if (gMidR !== -1 && env > 0.10) {
              const span = cellBase * 0.96;
              const rowShift = hash2(gMidR, 83) * span * 1.9;
              const pxCell = x + rowShift;
              const cx = Math.floor(pxCell / span);
              const localX = (pxCell - cx * span) - span * (0.26 + hash2(cx * 13, gMidR + 11) * 0.48);
              const sh = hash2(cx * 23 + 11, gMidR * 19 + 5);
              const halfPx = clamp(1.2 + hash2(cx * 31, gMidR + 3) * (maxHalfPx * (0.58 + env * 0.32)), 1.2, 6.2);
              const dAbs = Math.abs(localX);
              if (sh > 0.50 - env * 0.40 && dAbs < halfPx) {
                const tipFade = smoothstep(halfPx, halfPx * 0.18, dAbs);
                const baseLvl = env > 0.58 ? 3 : (env > 0.30 ? 2 : 1);
                hitLevel = tipFade < 0.48 ? Math.max(1, baseLvl - 1) : baseLvl;
                hitAlpha = clamp((0.46 + env * 0.36) * (0.45 + 0.55 * tipFade), 0, 0.84);
              }
            }
            if (gCoreR !== -1 && env > 0.20) {
              const span = cellBase * 0.82;
              const rowShift = hash2(gCoreR, 97) * span * 1.7;
              const pxCell = x + rowShift;
              const cx = Math.floor(pxCell / span);
              const localX = (pxCell - cx * span) - span * (0.24 + hash2(cx * 19, gCoreR + 17) * 0.52);
              const sh = hash2(cx * 37 + 13, gCoreR * 23 + 9);
              const halfPx = clamp(1.4 + hash2(cx * 19, gCoreR + 7) * (maxHalfPx * (0.62 + env * 0.36)), 1.4, 7.0);
              const dAbs = Math.abs(localX);
              if (sh > 0.46 - env * 0.38 && dAbs < halfPx) {
                const tipFade = smoothstep(halfPx, halfPx * 0.15, dAbs);
                let baseLvl = 4;
                if (x >= 140 && x <= 295 && env > 0.56 && tipFade > 0.62 && sh > 0.38) {
                  baseLvl = 7;
                } else if (env > 0.50) {
                  baseLvl = 6;
                } else if (env > 0.32) {
                  baseLvl = 5;
                }
                // Soft amber edge falloff on outer dash tips
                hitLevel = tipFade < 0.38 ? Math.max(2, baseLvl - 3) : (tipFade < 0.65 ? Math.max(3, baseLvl - 1) : baseLvl);
                hitAlpha = clamp((0.52 + env * 0.42) * (0.42 + 0.58 * tipFade), 0, 0.94);
              }
            }

            if (hitLevel >= 0) {
              const pIdxSpark = clamp(hitLevel - (nxS > 0.92 ? 1 : 0), 0, 7);
              blendToward(col, col, SUNPATH_PAL[pIdxSpark], hitAlpha, clamp);
            }
          }

          // Deep cool navy ambient shadow cast by volcanic cliff & buttresses
          if (distCliff < 82) {
            const shW = 48.0 + smoothstep(250, 720, y) * 32.0;
            const shAmt = smoothstep(shW, 0, distCliff) * 0.50;
            blendToward(col, col, CLIFF_SHADOW_W, shAmt, clamp);
          }

          // Subtle organic broken white volcanic foam seam hugging rocky buttresses
          if (distCliff < 18) {
            const gapMask = vnoise(y * 0.082 + 4.3, x * 0.065 + 2.1);
            const isFarShoulder = y < 325;
            const lapW = (isFarShoulder ? 0.9 : 1.5) + fny * (isFarShoulder ? 1.8 : 2.8) + (eSlope < -4 ? 1.1 : 0);
            const aeratedW = lapW + 3.2 + vnoise(x * 0.15 + 3.2, y * 0.18 + 7.1) * 6.8;
            const nearSunCliff = smoothstep(540, 260, y) * 0.42;

            if (distCliff <= lapW && gapMask > (isFarShoulder ? 0.40 : 0.24)) {
              const fBright = smoothstep(lapW + 0.6, 0.2, distCliff);
              if (fBright > 0.34 + bayer * 0.28) {
                setCol(tmpA, nearSunCliff > 0.24 ? FOAM_WARM : FOAM_BRIGHT);
                blendToward(col, col, tmpA, 0.66 + 0.28 * fBright, clamp);
              } else {
                blendToward(col, col, FOAM_SHADE, 0.52, clamp);
              }
            } else if (distCliff < aeratedW) {
              const laceN = vnoise(x * 0.25 + 5.7, y * 0.23 + 2.3);
              const lace = smoothstep(aeratedW, lapW, distCliff) * smoothstep(0.42, 0.74, laceN) * (0.55 + 0.45 * gapMask);
              if (lace > 0.14) {
                blendToward(col, col, lace > 0.46 ? SURF_LIGHT : SURF_TEAL, lace * 0.78, clamp);
              }
            }
          }

          // Organic noise-broken golden mist wisps softening island waterline (y=250..255)
          if (y <= HORIZON_Y + 5) {
            const islBand = (x >= 32 && x <= 488) ? 1.0 : 0.0;
            const hStreak = vnoise(x * 0.072 + 2.8, y * 0.65 + 4.1);
            const hFade = smoothstep(HORIZON_Y + 5, HORIZON_Y, y);
            const mistAmt = hFade * (0.20 + sunFlank * 0.26 + islBand * 0.14 * smoothstep(0.35, 0.78, hStreak));
            blendToward(col, col, HAZE_PEACH, mistAmt, clamp);
            if (islBand > 0 && y <= HORIZON_Y + 2) {
              const wispA = vnoise(x * 0.19 + 7.3, y * 0.85 + 2.1);
              const wispB = fbm2(x * 0.058 + 1.4, y * 0.42 + 9.2);
              const wispAmt = smoothstep(0.54, 0.82, wispA * 0.62 + wispB * 0.38) * smoothstep(0.46, 0.76, hStreak);
              if (wispAmt > 0.05) {
                blendToward(col, col, SUNPATH_PAL[5], hFade * wispAmt * 0.48, clamp);
              }
            }
          }
        }

        const r = col[0] < 0 ? 0 : (col[0] > 255 ? 255 : Math.round(col[0]));
        const g = col[1] < 0 ? 0 : (col[1] > 255 ? 255 : Math.round(col[1]));
        const b = col[2] < 0 ? 0 : (col[2] > 255 ? 255 : Math.round(col[2]));
        data[pIdx]     = r;
        data[pIdx + 1] = g;
        data[pIdx + 2] = b;
        data[pIdx + 3] = 255;
      }

      // Swap rolling cliff height buffer row for next scanline
      rockHPrev.set(rockHCurr);
    }

    octx.putImageData(img, 0, 0);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(off, 0, 0);
    off.width = 0;
    off.height = 0;
    ctx.globalAlpha = 1;
  }

  // --------------------------------------------------------------------------
  // Export Shared Constants, Geometry Helpers & Pass 1 Renderer
  // --------------------------------------------------------------------------

  S.W = W;
  S.H = H;
  S.HORIZON_Y = HORIZON_Y;
  S.SUN_X = SUN_X;
  S.SUN_Y = SUN_Y;
  S.WINDMILL_HUB = WINDMILL_HUB;
  S.WINDMILL_BASE_Y = WINDMILL_BASE_Y;
  S.BASE_CLIFF_PTS = BASE_CLIFF_PTS;
  S.layout = LAYOUT;
  S.cliffEdgeX = cliffEdgeX;
  S.cliffBaseY = cliffBaseY;
  S.isOnSea = isOnSea;
  S.pass1 = renderPass1;
})(window);
