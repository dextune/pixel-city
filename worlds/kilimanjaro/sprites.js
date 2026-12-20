/* ==========================================================================
   World Pack: Kilimanjaro, Tanzania — sprites.js
   - 5 bespoke grounded safari overlook & footpath props via StreetKit +
     WorldLayout.defineProps (zero urban stalls):
     elevationPost (66x44 KIBO 5895M carved timber signpost),
     spottingScope (30x42 brass safari scope on wooden tripod),
     timberBench (56x28 weathered acacia deck bench),
     fieldPack (32x24 canvas rucksack & steel canteen beside kopje stone),
     trailCairn (28x34 stacked granite ranger cairn with route blaze)
   - world.createEntities powered by PixelCity.ActorKit (strictly north of
     walkable trail y=622; flying birds are drawn directly in effects.js):
     1) elephant_bull (88x68): wading African savanna bull elephant at
        x=706..748, y=568 with large scalloped ears, ivory tusks, and smooth
        drink-to-lift-and-spray trunk cycle synced to _directorState.sprayCue,
        publishing live coordinates & sprayActive on PC.KilimanjaroState
     2) giraffe_a (56x96): adult Masai giraffe on dry land (1022..1030, 476)
        facing left to browse the mid-right acacia canopy
     3) giraffe_b (56x96): Masai giraffe on dry land (1105..1111, 488)
        facing right to browse the far-right acacia canopy
   All per-frame rendering is strictly Zero-GC using integer PixelRaster.
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const world = PC.Worlds.kilimanjaro;
  const { prop } = PC.StreetKit;
  const { createArticulatedEntity } = PC.ActorKit;

  // Shared live state read by effects.js for water spray droplets, ripples & leaf drift
  const kiliState = PC.KilimanjaroState = PC.KilimanjaroState || {
    elephantX: 726,
    elephantY: 568,
    elephantDir: 1,
    trunkTipX: 756,
    trunkTipY: 565,
    sprayCue: 0,
    sprayActive: false,
    earFlap: 0,
    drinkAmt: 0,
    giraffeAX: 1026,
    giraffeAY: 476,
    giraffeBX: 1108,
    giraffeBY: 488
  };

  // --- 1. Bespoke Safari Overlook & Trail Props (Morning sun from LEFT) ---

  // Carved weathered timber signpost KIBO 5895M (66x44, generous padding on all 4 sides)
  const elevationPost = prop(66, 44, [18, 6], g => {
    const { rect, poly, line, shadow, ink } = g;
    shadow(33, 40, 18, 2);

    // Volcanic basalt & sandstone anchor stones at post base
    poly([[21, 41], [24, 35], [42, 35], [45, 41]], '#786961', ink);
    rect(24, 36, 7, 4, '#b89c7f');
    rect(35, 36, 7, 4, '#4a3f45');
    // Tiny dry golden grass tufts tucked beside base stones
    line(22, 41, 20, 36, '#8f723b', 1);
    line(23, 41, 22, 34, '#e0be6f', 1);
    line(43, 41, 45, 35, '#a88743', 1);
    line(44, 41, 46, 37, '#e0be6f', 1);

    // Sturdy weathered acacia timber support post
    rect(28, 28, 10, 11, ink);
    rect(29, 28, 8, 11, '#6e4d32');
    rect(29, 28, 3, 11, '#a87a4e');
    rect(35, 28, 2, 11, '#3b281c');
    rect(32, 31, 1, 5, '#452d1e');

    // Clean top timber silhouette without stray cap ornament (bevel reads crisp at 1x)

    // Wide beveled plank signboard (x=5..60, y=5..29; generous 5px left/right margins)
    rect(4, 4, 58, 26, ink);
    rect(5, 5, 56, 24, '#7d5839');
    // Sunlit top & left plank bevels, cool dark underside bevel
    rect(5, 5, 56, 2, '#bf8e5b');
    rect(5, 7, 2, 20, '#a87a4e');
    rect(5, 27, 56, 2, '#452d1e');
    rect(59, 7, 2, 22, '#543924');
    // Subtle plank seam line along border
    rect(5, 16, 56, 1, '#5c3e26');

    // Dark recessed carved wood text panel (x=8..57, y=7..26; 50x19 interior!)
    rect(8, 7, 50, 19, '#2b1c14');
    rect(9, 8, 48, 17, '#38251a');
    // Subtle top shadow inside recess
    rect(9, 8, 48, 1, '#21150f');

    // Hammered brass corner rivets
    rect(6, 6, 1, 1, '#ffe79c');
    rect(59, 6, 1, 1, '#d9a441');
    rect(6, 26, 1, 1, '#d9a441');
    rect(59, 26, 1, 1, '#8c6222');

    // Stacked high-contrast typography via PC.PixelFont (12px-15px interior side padding!)
    if (PC.PixelFont) {
      PC.PixelFont.drawText(g.ctx, 'KIBO', 33, 10, {
        color: '#fff0cf',
        outlineColor: '#1e140e',
        scale: 1,
        gap: 1,
        align: 'center'
      });
      rect(16, 17, 34, 1, '#c48d44');
      rect(16, 17, 14, 1, '#f2c86d');
      PC.PixelFont.drawText(g.ctx, '5895M', 33, 19, {
        color: '#ffd373',
        outlineColor: '#1e140e',
        scale: 1,
        gap: 1,
        align: 'center'
      });
    } else {
      rect(22, 11, 22, 3, '#fff0cf');
      rect(19, 20, 28, 3, '#ffd373');
    }
  });

  // Safari brass spotting scope on weathered wooden tripod (30x42, facing east/northeast)
  const spottingScope = prop(30, 42, [16, 8], g => {
    const { rect, poly, line, oval, shadow, ink } = g;
    shadow(15, 38, 11, 2);

    // Three splayed oiled-hardwood tripod legs with dark iron collars & brass tips
    line(14, 16, 21, 37, ink, 3);
    line(14, 16, 21, 36, '#452d1e', 1);
    line(14, 16, 8, 38, ink, 3);
    line(14, 16, 8, 37, '#8f653e', 1);
    line(14, 16, 14, 39, ink, 3);
    line(14, 16, 14, 38, '#bf8e5b', 1);
    // Tripod spreader bar & brass leg ferrules
    rect(10, 27, 9, 2, ink);
    rect(11, 27, 7, 1, '#7d5839');
    rect(7, 37, 2, 2, '#d9a441');
    rect(13, 38, 2, 2, '#ffe79c');
    rect(20, 36, 2, 2, '#8c6222');

    // Brass gimbal yoke cradle & mounting collar
    rect(12, 13, 5, 5, ink);
    rect(13, 14, 3, 3, '#8c6222');
    rect(13, 14, 1, 2, '#ffe79c');
    rect(11, 11, 7, 2, ink);
    rect(12, 11, 5, 1, '#d9a441');

    // Long tapered brass telescope barrel angled upward-right toward Kibo & elephant
    poly([[5, 14], [24, 6], [26, 12], [6, 17]], '#b8822e', ink);
    // Sunlit upper specular brass edge
    line(6, 14, 24, 7, '#ffe79c', 1);
    line(6, 15, 24, 8, '#f0bf5d', 1);
    // Deep bronze shaded underside
    line(7, 16, 25, 11, '#6e4819', 1);
    // Knurled focus collar ring
    line(12, 11, 13, 15, ink, 2);
    rect(12, 12, 1, 3, '#ffe79c');
    // Matte dark rubber eyepiece cup (west end)
    rect(3, 13, 3, 4, ink);
    rect(4, 14, 1, 2, '#4a3d42');
    // Flared brass objective dew hood & pale sky reflection lens (east end)
    poly([[22, 6], [27, 5], [28, 12], [23, 13]], '#d9a441', ink);
    line(23, 6, 27, 5, '#ffe79c', 1);
    oval(27, 9, 1, 3, '#6e9ab8');
    rect(26, 7, 1, 2, '#e6f5ff');
  });

  // Weathered acacia timber safari deck bench (56x28)
  const timberBench = prop(56, 28, [44, 10], g => {
    const { rect, poly, shadow, ink } = g;
    shadow(28, 24, 24, 2);

    // Forged dark-iron side legs & seat framing brackets
    rect(6, 13, 5, 12, ink);
    rect(7, 14, 3, 10, '#4a3d42');
    rect(45, 13, 5, 12, ink);
    rect(46, 14, 3, 10, '#2e272b');
    // Angled back support stanchions
    poly([[8, 14], [10, 4], [13, 4], [11, 14]], '#5e4028', ink);
    rect(9, 5, 2, 8, '#9e7045');
    poly([[43, 14], [45, 4], [48, 4], [46, 14]], '#452d1e', ink);

    // Slatted backrest planks with warm sunlit top edges
    rect(6, 4, 44, 4, ink);
    rect(7, 5, 42, 2, '#9e7045');
    rect(7, 5, 32, 1, '#d4a36e');
    rect(6, 9, 44, 4, ink);
    rect(7, 10, 42, 2, '#7d5839');
    rect(7, 10, 28, 1, '#bf8e5b');

    // Deep under-seat shadow lip
    rect(6, 18, 44, 3, '#2b1c14');
    // Thick chamfered wooden seat deck planks
    rect(4, 14, 48, 5, ink);
    rect(5, 15, 46, 3, '#8f643e');
    rect(5, 15, 46, 1, '#d9ab75');
    rect(5, 17, 46, 1, '#543924');
    // Subtle iron bolt heads & end-grain joints
    rect(10, 6, 1, 1, '#d9a441');
    rect(45, 6, 1, 1, '#9c7228');
    rect(10, 16, 1, 1, '#d9a441');
    rect(45, 16, 1, 1, '#9c7228');
    rect(26, 16, 1, 2, '#543924');
    rect(34, 10, 1, 2, '#543924');
    // Lower leg crossbar
    rect(11, 21, 34, 2, ink);
    rect(11, 21, 34, 1, '#543924');
  });

  // Canvas field rucksack & brushed steel canteen resting beside kopje stone (32x24)
  const fieldPack = prop(32, 24, [24, 8], g => {
    const { rect, poly, oval, line, shadow, ink } = g;
    shadow(16, 20, 13, 2);

    // Rounded weathered granite kopje boulder behind-right
    poly([[14, 20], [16, 10], [22, 6], [28, 9], [30, 19]], '#786961', ink);
    poly([[16, 10], [22, 6], [23, 13], [16, 17]], '#b5a38e');
    rect(18, 8, 4, 2, '#d4c3aa');
    poly([[23, 7], [28, 9], [29, 19], [23, 19]], '#4a3f45');
    // Subtle olive alpine lichen patches
    rect(21, 11, 3, 2, '#9ea672');
    rect(17, 15, 2, 1, '#858f5e');

    // Classic olive-khaki canvas field rucksack leaning against boulder
    poly([[3, 21], [4, 9], [16, 8], [19, 15], [18, 21]], '#a89a6e', ink);
    rect(5, 10, 6, 10, '#c9b885');
    rect(13, 12, 4, 8, '#6e6243');
    // Rolled terracotta-ochre camp blanket strapped across top
    oval(10, 8, 6, 3, ink);
    oval(10, 8, 5, 2, '#b87a46');
    rect(6, 6, 6, 1, '#e0a96e');
    // Side utility pouch & brown leather flap straps with brass buckles
    rect(3, 14, 4, 5, ink);
    rect(4, 15, 2, 3, '#8f8259');
    line(7, 9, 7, 18, '#4f3320', 1);
    line(13, 9, 13, 18, '#3b2517', 1);
    rect(7, 15, 1, 1, '#ffe79c');
    rect(13, 15, 1, 1, '#d9a441');

    // Brushed steel safari canteen resting upright in front-right
    oval(23, 18, 4, 4, ink);
    oval(23, 18, 3, 3, '#96a0a8');
    rect(21, 16, 2, 3, '#d7e3eb');
    rect(24, 17, 2, 3, '#5c6670');
    rect(22, 13, 3, 2, ink);
    rect(23, 13, 1, 1, '#c9d4dc');
    line(22, 14, 19, 18, '#5e3c26', 1);
  });

  // Organic stacked irregular granite & sandstone ranger trail cairn (28x34)
  const trailCairn = prop(28, 34, [20, 8], g => {
    const { rect, poly, line, shadow, ink } = g;
    shadow(15, 30, 11, 2);

    // Subtle ankle companion cobble wedged right-front
    poly([[16, 30], [18, 25], [24, 24], [26, 28], [24, 31]], '#695f5b', ink);
    poly([[18, 25], [21, 25], [20, 29], [17, 29]], '#9e8d7a');
    poly([[22, 25], [25, 28], [23, 30], [21, 29]], '#453c42');

    // Stone 1: broad angular foundation boulder leaning subtly left
    poly([[2, 28], [4, 22], [11, 20], [18, 23], [20, 29], [6, 31]], '#7a6c64', ink);
    poly([[4, 22], [11, 20], [12, 26], [3, 28]], '#bfa68a');
    rect(5, 22, 4, 2, '#d9c5a8');
    poly([[12, 21], [18, 23], [19, 28], [13, 29]], '#4a4046');
    // Subtle sage lichen fleck & soft uneven crevice AO under Stone 2
    rect(4, 25, 3, 2, '#99a36f');
    rect(6, 24, 2, 1, '#b5bd86');
    rect(7, 21, 8, 2, '#3d3336');

    // Stone 2: tilted asymmetric granite slab shifted right bearing park blaze
    poly([[6, 22], [7, 16], [15, 14], [22, 17], [23, 22], [13, 24]], '#8c7a6e', ink);
    poly([[7, 16], [15, 14], [14, 21], [7, 21]], '#cbb396');
    rect(9, 15, 4, 1, '#e3d1b6');
    poly([[15, 15], [22, 17], [22, 22], [15, 22]], '#4f444a');
    // Weathered painted ochre-terracotta & cream ranger route blaze on angled face
    line(11, 18, 17, 17, '#332924', 2);
    line(11, 18, 17, 17, '#f2e5c9', 1);
    line(11, 20, 16, 19, '#d97c38', 1);
    rect(16, 19, 2, 1, '#b55e28');
    rect(13, 18, 1, 1, '#d6cbb4');

    // Stone 3: leaning angular cobble offset left with warm sunlit bevel
    poly([[4, 15], [6, 10], [12, 9], [16, 13], [15, 16], [7, 16]], '#756761', ink);
    poly([[6, 10], [12, 9], [11, 14], [5, 14]], '#ba9f82');
    poly([[12, 10], [15, 13], [14, 15], [12, 15]], '#42393f');
    rect(6, 13, 2, 1, '#99a36f');

    // Stone 4: tilted flat sandstone wedge counter-balancing right
    poly([[9, 11], [11, 7], [19, 6], [21, 10], [15, 12]], '#917f72', ink);
    poly([[11, 7], [18, 6], [16, 10], [10, 10]], '#d4c0a5');
    poly([[17, 7], [20, 10], [16, 11], [16, 9]], '#4e444a');

    // Stone 5: perched irregular pebble capstone catching crisp sunrise edge
    poly([[10, 7], [11, 3], [15, 2], [17, 5], [15, 7]], '#b59c7e', ink);
    rect(11, 3, 3, 2, '#f0e0c4');
    rect(15, 4, 1, 2, '#5c4e52');
  });

  PC.WorldLayout.defineProps(world, {
    elevationPost,
    spottingScope,
    timberBench,
    fieldPack,
    trailCairn
  });

  // --- 2. Articulated Savanna Wildlife Entities via PixelCity.ActorKit ---

  // Hoisted constant palettes (zero allocations inside update/render loops)
  const ELE_DARK = '#3b3740';
  const ELE_SHADE = '#4d474e';
  const ELE_BASE = '#665d5d';
  const ELE_DUST = '#85756c';
  const ELE_LIT = '#a69282';
  const ELE_GOLD = '#c9b098';
  const ELE_EAR_IN = '#574a4d';
  const ELE_WET = '#312c30';
  const ELE_IVORY = '#ede4cf';
  const ELE_IVORY_HI = '#fff9eb';
  const ELE_IVORY_SHADE = '#b5a48c';
  const ELE_EYE = '#1c1618';
  const ELE_EYE_GLINT = '#ede4cf';
  const WATER_DEEP = '#38698b';
  const WATER_MID = '#528aa8';
  const WATER_CUT = '#487e9e';
  const WATER_FOAM = '#b7d1df';
  const WATER_GLINT = '#e6eff3';
  const SAVANNA_SHADOW = '#2e2922';

  const GIR_CREAM = '#e6c88c';
  const GIR_SUN = '#f5e0ad';
  const GIR_FAR = '#9c8052';
  const GIR_SHADE = '#b59763';
  const GIR_PATCH = '#7d4227';
  const GIR_PATCH_DARK = '#4f2718';
  const GIR_PATCH_LIT = '#9e5932';
  const GIR_MANE = '#3b251b';
  const GIR_HOOF = '#2b1e1a';
  const GIR_EYE = '#1a1412';

  // Reusable coordinate scratch buffers (Zero-GC per frame)
  const trunkPtsX = [0, 0, 0, 0, 0, 0, 0];
  const trunkPtsY = [0, 0, 0, 0, 0, 0, 0];
  const eleLegXs = [0, 0, 0, 0];
  const GIR_HOOF_LOCAL_X = [-18, -10, 5, 15];
  const BAYER4 = [
    0, 8, 2, 10,
    12, 4, 14, 6,
    3, 11, 1, 9,
    15, 7, 13, 5
  ];

  function clamp01(v) {
    return v < 0 ? 0 : (v > 1 ? 1 : v);
  }

  function smooth01(t) {
    const c = clamp01(t);
    return c * c * (3 - 2 * c);
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  // Integer scanline triangle helper for sharp scalloped ears, tusks & jagged Masai patches
  function fillTri(sctx, x0, y0, x1, y1, x2, y2, color) {
    sctx.fillStyle = color;
    const minY = Math.min(y0, y1, y2);
    const maxY = Math.max(y0, y1, y2);
    for (let y = minY; y <= maxY; y++) {
      let left = 9999;
      let right = -9999;
      if ((y0 <= y && y1 >= y) || (y1 <= y && y0 >= y)) {
        const t = y1 === y0 ? 0 : (y - y0) / (y1 - y0);
        const ix = Math.round(x0 + (x1 - x0) * t);
        if (ix < left) left = ix;
        if (ix > right) right = ix;
      }
      if ((y1 <= y && y2 >= y) || (y2 <= y && y1 >= y)) {
        const t = y2 === y1 ? 0 : (y - y1) / (y2 - y1);
        const ix = Math.round(x1 + (x2 - x1) * t);
        if (ix < left) left = ix;
        if (ix > right) right = ix;
      }
      if ((y2 <= y && y0 >= y) || (y0 <= y && y2 >= y)) {
        const t = y0 === y2 ? 0 : (y - y2) / (y0 - y2);
        const ix = Math.round(x2 + (x0 - x2) * t);
        if (ix < left) left = ix;
        if (ix > right) right = ix;
      }
      if (left <= right) {
        sctx.fillRect(left, y, right - left + 1, 1);
      }
    }
  }

  // Irregular serrated polygonal chestnut-mahogany Masai giraffe blotch (no rectangular crosses!)
  function drawMasaiPatch(sctx, cx, cy, size, colMain, colShade, variant) {
    const r = Math.max(1.4, size);
    const v = variant || 0;
    const x0 = Math.round(cx + (v % 2 === 0 ? -r * 1.15 : -r * 0.85));
    const y0 = Math.round(cy + (v % 3 === 0 ? -r * 0.35 : -r * 0.95));
    const x1 = Math.round(cx + (v % 2 === 0 ? r * 0.45 : r * 1.1));
    const y1 = Math.round(cy - r * 1.05);
    const x2 = Math.round(cx + (v === 2 ? r * 0.75 : r * 1.2));
    const y2 = Math.round(cy + r * 0.25);
    const x3 = Math.round(cx + (v % 2 === 1 ? -r * 0.2 : r * 0.4));
    const y3 = Math.round(cy + r * 1.1);
    const x4 = Math.round(cx - r * 0.9);
    const y4 = Math.round(cy + (v % 2 === 0 ? r * 0.85 : r * 0.3));
    const icx = Math.round(cx);
    const icy = Math.round(cy);

    fillTri(sctx, icx, icy, x0, y0, x1, y1, colMain);
    fillTri(sctx, icx, icy, x1, y1, x2, y2, colMain);
    fillTri(sctx, icx, icy, x2, y2, x3, y3, colShade);
    fillTri(sctx, icx, icy, x3, y3, x4, y4, colShade);
    fillTri(sctx, icx, icy, x4, y4, x0, y0, colMain);
    // Serrated asymmetric corner notch giving jagged Masai leaf edge
    const sx = v % 2 === 0 ? x1 + 1 : x0 - 1;
    const sy = v % 3 === 0 ? y2 : y4;
    fillTri(sctx, icx, icy, sx, Math.round(cy), x2, y2, colMain);
  }

  // Compute elephant trunk Bezier control points & update reusable trunkPts buffers
  function computeTrunkCurve(st) {
    const sway = Math.sin(st.time * 1.4) * 1.2;
    const drink = st.drinkAmt;
    const spray = st.sprayCue;

    // Rest pose -> drinking pose -> proud lifted spray pose
    let c1x = lerp(25, 25, drink);
    let c1y = lerp(-15, -14, drink);
    let c2x = lerp(26, 26, drink);
    let c2y = lerp(-6, -4, drink);
    let tx = lerp(30, 28, drink);
    let ty = lerp(-4, 0, drink);

    c1x = lerp(c1x, 28, spray);
    c1y = lerp(c1y, -28, spray);
    c2x = lerp(c2x, 35, spray);
    c2y = lerp(c2y, -40, spray);
    tx = lerp(tx, 31, spray) + sway * (1 - drink * 0.6);
    ty = lerp(ty, -49, spray);

    const x0 = 18;
    const y0 = -24;
    for (let i = 0; i <= 6; i++) {
      const t = i / 6;
      const omt = 1 - t;
      trunkPtsX[i] = Math.round(
        omt * omt * omt * x0 +
        3 * omt * omt * t * c1x +
        3 * omt * t * t * c2x +
        t * t * t * tx
      );
      trunkPtsY[i] = Math.round(
        omt * omt * omt * y0 +
        3 * omt * omt * t * c1y +
        3 * omt * t * t * c2y +
        t * t * t * ty
      );
    }
  }

  // Update reusable exact leg world-ankle X coordinates for waterline cut & foam
  function updateElephantLegCoords(ent) {
    const st = ent.state;
    const cx = Math.round(ent.x);
    const legSwing = Math.round(Math.sin(st.walkPhase) * 2.1 * st.walkMix);
    eleLegXs[0] = cx - 21 - legSwing; // far rear
    eleLegXs[1] = cx - 12 + legSwing; // near rear
    eleLegXs[2] = cx + 6 - legSwing;  // near front
    eleLegXs[3] = cx + 15 + legSwing; // far front
  }

  // Bull African savanna elephant on 88x68 outline surface (pivot at sx=44, sy=60)
  function drawElephantBull(sctx, ent, R) {
    const st = ent.state;
    computeTrunkCurve(st);
    const dir = st.dir >= 0 ? 1 : -1;
    const step = Math.sin(st.walkPhase);
    const bodyBob = Math.round(Math.abs(step) * 0.7 + st.sprayCue * -1.2);
    const legSwing = Math.round(step * 2.1 * st.walkMix);
    const tailSwing = Math.round(Math.sin(st.time * 2.1) * 1.9);
    const earScale = 1 + st.earFlap * 0.28;

    sctx.save();
    sctx.translate(44, 60);
    sctx.scale(dir, 1);

    // 1. Far rear & far front legs in staggered stride (cool shadow slate, tapered knees)
    R.drawTaperedCapsule(sctx, -18, -21 + bodyBob, -20 - Math.round(legSwing * 0.6), -9 + bodyBob, 4.4, 3.6, ELE_DARK);
    R.drawTaperedCapsule(sctx, -20 - Math.round(legSwing * 0.6), -9 + bodyBob, -21 - legSwing, 0, 3.5, 3.3, ELE_DARK);

    R.drawTaperedCapsule(sctx, 11, -20 + bodyBob, 14 + Math.round(legSwing * 0.6), -9 + bodyBob, 4.3, 3.5, ELE_DARK);
    R.drawTaperedCapsule(sctx, 14 + Math.round(legSwing * 0.6), -9 + bodyBob, 15 + legSwing, 0, 3.5, 3.3, ELE_DARK);

    // 2. Gently curved bristled tail sweeping off sloping rump
    R.drawTaperedCapsule(sctx, -26, -24 + bodyBob, -29 + Math.round(tailSwing * 0.5), -17 + bodyBob, 1.2, 0.9, ELE_SHADE);
    R.drawLine1px(sctx, -29 + Math.round(tailSwing * 0.5), -17 + bodyBob, -31 + tailSwing, -11 + bodyBob, ELE_SHADE);
    sctx.fillStyle = ELE_DARK;
    sctx.fillRect(-32 + tailSwing, -12 + bodyBob, 3, 4);

    // 3. Muscular continuous sloping African back, saddle dip, barrel torso & haunches
    R.fillEllipse(sctx, -16, -24 + bodyBob, 12, 11, ELE_SHADE);
    R.fillEllipse(sctx, -4, -24 + bodyBob, 20, 12, ELE_BASE);
    R.fillEllipse(sctx, 8, -27 + bodyBob, 13, 12, ELE_BASE);
    // Smooth muscular bridge connecting high shoulders down sloping rump (no floating balls!)
    fillTri(sctx, -25, -26 + bodyBob, -12, -35 + bodyBob, 8, -38 + bodyBob, ELE_DUST);
    fillTri(sctx, -25, -26 + bodyBob, 8, -38 + bodyBob, 16, -30 + bodyBob, ELE_BASE);
    // Slight authentic African back saddle dip behind shoulder ridge
    R.fillEllipse(sctx, -2, -31 + bodyBob, 14, 5, ELE_DUST);
    R.fillEllipse(sctx, 7, -33 + bodyBob, 9, 4, ELE_LIT);
    R.drawLine1px(sctx, -23, -29 + bodyBob, -10, -35 + bodyBob, ELE_LIT);
    R.drawLine1px(sctx, -10, -35 + bodyBob, -2, -34 + bodyBob, ELE_GOLD);
    R.drawLine1px(sctx, -2, -34 + bodyBob, 8, -37 + bodyBob, ELE_GOLD);
    // Subtle dark chest/belly contour & vertical hide-fold creases
    R.fillEllipse(sctx, -3, -14 + bodyBob, 15, 4, ELE_SHADE);
    R.drawLine1px(sctx, -13, -25 + bodyBob, -12, -16 + bodyBob, ELE_SHADE);
    R.drawLine1px(sctx, -5, -26 + bodyBob, -4, -15 + bodyBob, ELE_SHADE);
    R.drawLine1px(sctx, 2, -25 + bodyBob, 3, -15 + bodyBob, ELE_SHADE);
    // Far slender curved ivory tusk lifted higher & locked to skull headLift
    const farLift = bodyBob + Math.round(st.sprayCue * -2.0);
    R.drawTaperedCapsule(sctx, 20, -26 + farLift, 29, -27 + farLift, 1.25, 0.8, ELE_IVORY_SHADE);
    R.drawTaperedCapsule(sctx, 29, -27 + farLift, 35, -33 + farLift, 0.8, 0.45, ELE_IVORY);

    // 4. Near rear muscular thigh merging into knee & near front foreleg (submerged cleanly below y=0!)
    R.fillEllipse(sctx, -15, -20 + bodyBob, 7, 9, ELE_BASE);
    R.drawTaperedCapsule(sctx, -15, -19 + bodyBob, -13 + Math.round(legSwing * 0.5), -9 + bodyBob, 5.2, 3.8, ELE_BASE);
    R.drawTaperedCapsule(sctx, -13 + Math.round(legSwing * 0.5), -9 + bodyBob, -12 + legSwing, 0, 3.8, 3.6, ELE_BASE);
    R.drawLine1px(sctx, -19, -20 + bodyBob, -16 + legSwing, -3, ELE_DUST);
    sctx.fillStyle = ELE_SHADE;
    sctx.fillRect(-15 + legSwing, -9, 5, 1);

    R.fillEllipse(sctx, 5, -21 + bodyBob, 6, 8, ELE_BASE);
    R.drawTaperedCapsule(sctx, 5, -19 + bodyBob, 5 - Math.round(legSwing * 0.5), -9 + bodyBob, 4.9, 3.7, ELE_BASE);
    R.drawTaperedCapsule(sctx, 5 - Math.round(legSwing * 0.5), -9 + bodyBob, 6 - legSwing, 0, 3.7, 3.5, ELE_BASE);
    R.drawLine1px(sctx, 1, -20 + bodyBob, 3 - legSwing, -3, ELE_DUST);
    R.drawLine1px(sctx, 1, -19 + bodyBob, 2 - legSwing, -9, ELE_LIT);
    sctx.fillStyle = ELE_SHADE;
    sctx.fillRect(3 - legSwing, -9, 5, 1);

    // Damp darker hide band hugging ankle waterline (no underwater pale toenails!)
    sctx.fillStyle = ELE_WET;
    sctx.fillRect(-25 - legSwing, -3, 8, 3);
    sctx.fillRect(-16 + legSwing, -3, 8, 3);
    sctx.fillRect(2 - legSwing, -3, 8, 3);
    sctx.fillRect(11 + legSwing, -3, 8, 3);

    // 5. High domed African bull head & expressive eye
    const headLift = Math.round(st.sprayCue * -2.0);
    const hx = 14;
    const hy = -29 + bodyBob + headLift;
    R.fillEllipse(sctx, hx, hy, 9, 10, ELE_BASE);
    R.fillEllipse(sctx, hx - 1, hy - 5, 7, 5, ELE_DUST);
    R.drawLine1px(sctx, hx - 5, hy - 9, hx + 4, hy - 8, ELE_GOLD);
    R.fillEllipse(sctx, hx + 3, hy + 4, 6, 5, ELE_BASE);
    // Warm brow ridge & alert dark eye
    sctx.fillStyle = ELE_LIT;
    sctx.fillRect(hx + 3, hy - 4, 3, 1);
    sctx.fillStyle = ELE_EYE;
    sctx.fillRect(hx + 4, hy - 2, 2, 2);
    sctx.fillStyle = ELE_EYE_GLINT;
    sctx.fillRect(hx + 4, hy - 2, 1, 1);

    // 6. Articulated S-curved wrinkled trunk from Bezier points
    for (let i = 0; i < 6; i++) {
      const r0 = lerp(4.0, 1.8, i / 6);
      const r1 = lerp(4.0, 1.8, (i + 1) / 6);
      R.drawTaperedCapsule(
        sctx,
        trunkPtsX[i], trunkPtsY[i] + bodyBob + headLift,
        trunkPtsX[i + 1], trunkPtsY[i + 1] + bodyBob + headLift,
        r0, r1, ELE_BASE
      );
    }
    for (let i = 0; i < 6; i++) {
      R.drawLine1px(
        sctx,
        trunkPtsX[i] + 1, trunkPtsY[i] + bodyBob + headLift - 1,
        trunkPtsX[i + 1] + 1, trunkPtsY[i + 1] + bodyBob + headLift - 1,
        i < 3 ? ELE_LIT : ELE_DUST
      );
      if (i > 0 && i < 5) {
        sctx.fillStyle = ELE_DARK;
        sctx.fillRect(trunkPtsX[i] - 1, trunkPtsY[i] + bodyBob + headLift, 2, 1);
      }
    }
    sctx.fillStyle = ELE_DARK;
    sctx.fillRect(trunkPtsX[6] - 1, trunkPtsY[6] + bodyBob + headLift, 2, 2);

    // 7. Near slender curved ivory tusk sweeping lower (~11px tip gap from far tusk)
    R.drawTaperedCapsule(sctx, 16, hy + 8, 24, hy + 11, 1.5, 0.95, ELE_IVORY);
    R.drawTaperedCapsule(sctx, 24, hy + 11, 30, hy + 6, 0.95, 0.5, ELE_IVORY);
    R.drawLine1px(sctx, 17, hy + 7, 24, hy + 10, ELE_IVORY_HI);
    R.drawLine1px(sctx, 24, hy + 10, 30, hy + 5, ELE_IVORY_HI);
    R.drawLine1px(sctx, 18, hy + 9, 24, hy + 12, ELE_IVORY_SHADE);

    // 8. Sweeping rounded-scalloped Africa-shaped African elephant ear
    const ex = 8 - Math.round(st.earFlap * 2.4);
    const ey = hy - 2;
    const ew = Math.round(8 * earScale);
    R.fillEllipse(sctx, ex - ew * 0.45, ey - 2, Math.max(5, ew), 8, ELE_DUST);
    R.fillEllipse(sctx, ex - ew * 0.35, ey + 5, Math.max(4, ew - 2), 6, ELE_BASE);
    R.fillEllipse(sctx, ex - ew * 0.65, ey + 2, Math.max(3, ew - 3), 5, ELE_EAR_IN);
    R.drawLine1px(sctx, ex - ew - 1, ey - 6, ex + 1, ey - 9, ELE_GOLD);
    R.drawLine1px(sctx, ex - ew, ey - 5, ex - ew + 1, ey + 8, ELE_SHADE);
    // Subtle lower scalloped contour notches
    sctx.fillStyle = ELE_DARK;
    sctx.fillRect(ex - ew - 1, ey + 1, 2, 2);
    sctx.fillRect(ex - ew + 1, ey + 6, 2, 2);
    sctx.fillStyle = ELE_EAR_IN;
    sctx.fillRect(ex - ew + 3, ey - 2, Math.max(2, ew - 3), 5);

    // Clip everything strictly below waterline y=0 inside surface so ankles submerge cleanly!
    sctx.clearRect(-44, 0, 88, 9);

    sctx.restore();
  }

  // Post-commit meniscus cut & individual aqua/white foam ellipses hugging each leg separately
  function drawElephantWaterline(ctx, ent, R) {
    updateElephantLegCoords(ent);
    const t = ent.state.time;
    const drink = ent.state.drinkAmt;
    const wy = 568;

    // Paint crisp 2px translucent water-matched meniscus cut over bottom 1px outline of each leg
    for (let i = 0; i < 4; i++) {
      const lx = eleLegXs[i];
      const wave = Math.round(Math.sin(t * 2.5 + i * 1.4));
      ctx.globalAlpha = 0.88;
      ctx.fillStyle = i === 0 || i === 3 ? WATER_DEEP : WATER_CUT;
      ctx.fillRect(lx - 5, wy - 1, 10, 2);
      ctx.globalAlpha = 0.72;
      ctx.fillStyle = WATER_MID;
      ctx.fillRect(lx - 6, wy, 12, 1);

      // Individual curved aqua/white foam ellipse hugging this leg separately
      ctx.globalAlpha = 0.56;
      ctx.fillStyle = WATER_FOAM;
      ctx.fillRect(lx - 5 - (wave > 0 ? 1 : 0), wy - 1, 3, 1);
      ctx.fillRect(lx - 3, wy, 6 + (wave & 1), 1);
      ctx.fillRect(lx + 3, wy - 1, 3, 1);
      ctx.globalAlpha = 0.78;
      ctx.fillStyle = WATER_GLINT;
      ctx.fillRect(lx - 4, wy - 1, 3, 1);
      ctx.fillRect(lx + 1, wy, 2, 1);
    }

    // Concentric delicate ripple right around dipping trunk tip while drinking
    if (drink > 0.35) {
      const tipX = Math.round(kiliState.trunkTipX);
      const rx = Math.round(4 + (drink - 0.35) * 14);
      ctx.globalAlpha = 0.42 * (1 - (drink - 0.35) * 0.5);
      R.fillEllipse(ctx, tipX, wy, rx, 1, WATER_GLINT);
      ctx.globalAlpha = 0.28;
      ctx.fillStyle = WATER_FOAM;
      ctx.fillRect(tipX - rx - 2, wy, 2, 1);
      ctx.fillRect(tipX + rx + 1, wy, 2, 1);
    }
    ctx.globalAlpha = 1;
  }

  // Graceful Masai giraffe on 56x96 outline surface (pivot at sx=28, sy=90)
  // Wide striding/browsing stance separates all 4 slender legs with >=6-8px golden air gaps!
  function drawMasaiGiraffe(sctx, ent, R) {
    const st = ent.state;
    const dir = st.dir >= 0 ? 1 : -1;
    const scale = st.sizeScale;
    const neckSway = Math.sin(st.time * st.browseRate + st.phase);
    const nod = Math.sin(st.time * (st.browseRate * 2.3) + st.phase) * 1.4;
    const earFlick = Math.sin(st.time * 1.9 + st.phase) > 0.88 ? -2 : 0;
    const tailSway = Math.round(Math.sin(st.time * 2.2 + st.phase) * 1.5);

    sctx.save();
    sctx.translate(28, 90);
    sctx.scale(dir * scale, scale);

    // 1. Far slender legs splayed cleanly back & forward (deepened #9c8052 shade!)
    // Far hind leg -> hoof (-18, -1)
    R.drawTaperedCapsule(sctx, -14, -33, -17, -17, 1.8, 1.15, GIR_FAR);
    R.drawTaperedCapsule(sctx, -17, -17, -18, -1, 1.15, 0.95, GIR_FAR);
    R.fillDisc(sctx, -17, -17, 1.2, GIR_FAR);
    sctx.fillStyle = GIR_HOOF;
    sctx.fillRect(-20, -2, 3, 2);

    // Far fore leg -> hoof (+15, -1)
    R.drawTaperedCapsule(sctx, 9, -38, 13, -18, 1.85, 1.15, GIR_FAR);
    R.drawTaperedCapsule(sctx, 13, -18, 15, -1, 1.15, 0.95, GIR_FAR);
    R.fillDisc(sctx, 13, -18, 1.2, GIR_FAR);
    sctx.fillStyle = GIR_HOOF;
    sctx.fillRect(14, -2, 3, 2);

    // 2. Slender whip tail with dark switch tuft
    R.drawLine1px(sctx, -15, -34, -18 + tailSway, -21, GIR_SHADE);
    sctx.fillStyle = GIR_HOOF;
    sctx.fillRect(-19 + tailSway, -22, 2, 4);

    // 3. Signature sloping giraffe torso (tall shoulders -> tapered rump)
    fillTri(sctx, -15, -33, 6, -45, 11, -34, GIR_CREAM);
    fillTri(sctx, -15, -33, 11, -34, -11, -29, GIR_CREAM);
    R.drawTaperedCapsule(sctx, -11, -32, 6, -40, 5.0, 6.2, GIR_CREAM);
    R.drawLine1px(sctx, -14, -34, 6, -45, GIR_SUN);
    R.drawLine1px(sctx, -10, -28, 7, -33, GIR_SHADE);
    // Irregular serrated polygonal chestnut-mahogany Masai body blotches
    drawMasaiPatch(sctx, -10, -33, 2.5, GIR_PATCH, GIR_PATCH_DARK, 0);
    drawMasaiPatch(sctx, -3, -37, 2.9, GIR_PATCH_LIT, GIR_PATCH, 1);
    drawMasaiPatch(sctx, 4, -40, 2.7, GIR_PATCH, GIR_PATCH_DARK, 2);
    drawMasaiPatch(sctx, -3, -31, 2.2, GIR_PATCH_DARK, GIR_PATCH, 3);
    drawMasaiPatch(sctx, 5, -34, 2.2, GIR_PATCH, GIR_PATCH_DARK, 4);

    // 4. Near slender jointed legs with subtle hock/ankle taper (>=6-8px air gap!)
    // Near hind leg -> subtle outward hock curve -> hoof (-10, -1)
    R.drawTaperedCapsule(sctx, -10, -32, -12, -16, 1.85, 1.05, GIR_CREAM);
    R.drawTaperedCapsule(sctx, -12, -16, -10, -1, 1.05, 0.9, GIR_CREAM);
    drawMasaiPatch(sctx, -10, -28, 1.5, GIR_PATCH, GIR_PATCH_DARK, 1);
    R.fillDisc(sctx, -12, -16, 1.15, GIR_CREAM);
    R.drawLine1px(sctx, -12, -29, -11, -4, GIR_SUN);
    sctx.fillStyle = GIR_HOOF;
    sctx.fillRect(-11, -2, 3, 2);

    // Near fore leg -> graceful slim knee -> hoof (+5, -1)
    R.drawTaperedCapsule(sctx, 6, -38, 6, -18, 1.85, 1.05, GIR_CREAM);
    R.drawTaperedCapsule(sctx, 6, -18, 5, -1, 1.05, 0.9, GIR_CREAM);
    drawMasaiPatch(sctx, 6, -33, 1.6, GIR_PATCH_LIT, GIR_PATCH, 2);
    R.fillDisc(sctx, 6, -18, 1.15, GIR_CREAM);
    R.drawLine1px(sctx, 4, -35, 4, -4, GIR_SUN);
    sctx.fillStyle = GIR_HOOF;
    sctx.fillRect(4, -2, 3, 2);

    // 5. Long gracefully swaying neck reaching toward overhead acacia foliage
    const nx0 = 6;
    const ny0 = -43;
    const headX = Math.round(13 + neckSway * 2.0);
    const headY = Math.round(-78 + Math.abs(neckSway) * 1.3);
    const mx = Math.round((nx0 + headX) * 0.5);
    const my = Math.round((ny0 + headY) * 0.5);

    R.drawTaperedCapsule(sctx, nx0, ny0, mx, my, 4.3, 2.9, GIR_CREAM);
    R.drawTaperedCapsule(sctx, mx, my, headX, headY, 2.9, 2.0, GIR_CREAM);
    R.drawLine1px(sctx, nx0 + 3, ny0, headX + 2, headY, GIR_SUN);
    R.drawLine1px(sctx, nx0 - 4, ny0 - 1, mx - 3, my, GIR_MANE);
    R.drawLine1px(sctx, mx - 3, my, headX - 2, headY, GIR_MANE);
    for (let i = 0; i < 4; i++) {
      const t = (i + 0.6) / 4.4;
      const px = lerp(nx0, headX, t) + (i % 2 === 0 ? -0.5 : 0.7);
      const py = lerp(ny0, headY, t);
      drawMasaiPatch(sctx, px, py, lerp(2.1, 1.4, t), i % 2 === 0 ? GIR_PATCH : GIR_PATCH_LIT, GIR_PATCH_DARK, i);
    }

    // 6. Sculpted wedge head, ossicones, pointed ear & browsing snout
    const snoutX = headX + 7;
    const snoutY = Math.round(headY + 3 + nod);
    R.drawTaperedCapsule(sctx, headX, headY, snoutX, snoutY, 2.6, 1.4, GIR_CREAM);
    R.drawLine1px(sctx, headX, headY - 2, snoutX, snoutY - 1, GIR_SUN);
    sctx.fillStyle = GIR_PATCH_DARK;
    sctx.fillRect(snoutX - 1, snoutY, 2, 1);
    sctx.fillStyle = GIR_EYE;
    sctx.fillRect(headX + 1, headY - 1, 1, 1);
    R.drawLine1px(sctx, headX - 1, headY - 2, headX - 2, headY - 7, GIR_CREAM);
    sctx.fillStyle = GIR_MANE;
    sctx.fillRect(headX - 3, headY - 8, 2, 2);
    R.drawLine1px(sctx, headX + 1, headY - 2, headX + 1, headY - 7, GIR_FAR);
    sctx.fillStyle = GIR_MANE;
    sctx.fillRect(headX, headY - 8, 2, 2);
    fillTri(sctx, headX - 2, headY - 1, headX - 6, headY - 4 + earFlick, headX - 3, headY + 1, GIR_CREAM);

    sctx.restore();
  }

  // Long east-southeast morning cast shadow matching Pass 2 acacia key light (WNW sun)
  function drawGiraffeShadow(ctx, ent, R, shadowReach) {
    const cx = Math.round(ent.x);
    const cy = ent.y;
    const dir = ent.state.dir >= 0 ? 1 : -1;
    const sc = ent.state.sizeScale;

    // 4 thin slanted leg shadow stems anchored directly to each individual hoof
    ctx.globalAlpha = 0.25;
    for (let i = 0; i < 4; i++) {
      const hx = cx + Math.round(dir * sc * GIR_HOOF_LOCAL_X[i]);
      R.drawTaperedCapsule(ctx, hx, cy, hx + Math.round(21 * sc), cy + Math.round(3.5 * sc), 0.9, 1.15, SAVANNA_SHADOW);
    }
    // Stretched oblique torso shadow + slender long neck/head silhouette extending ESE (~44-52px)
    ctx.globalAlpha = 0.24;
    R.fillEllipse(ctx, cx + Math.round(24 * sc), cy + Math.round(4.5 * sc), Math.round(12 * sc), 2.5, SAVANNA_SHADOW);
    ctx.globalAlpha = 0.19;
    R.drawTaperedCapsule(
      ctx,
      cx + Math.round(29 * sc), cy + Math.round(4.5 * sc),
      cx + Math.round(shadowReach * sc), cy + Math.round(7.5 * sc),
      2.2, 1.1, SAVANNA_SHADOW
    );
    R.fillEllipse(ctx, cx + Math.round(shadowReach * sc + 2), cy + Math.round(7.5 * sc), 3, 1.2, SAVANNA_SHADOW);
    ctx.globalAlpha = 1;
  }

  // Hoisted Zero-GC scratch object returned by computeFallbackCycle
  const _fallbackCycle = { drink: 0, spray: 0 };

  // Smooth deterministic 20s DirectorKit fallback when _directorState.sprayCue is absent
  function computeFallbackCycle(elapsed) {
    const u = elapsed % 10;
    // Drink dip on u = 1.6 .. 3.9
    let drink = 0;
    if (u >= 1.5 && u < 2.5) drink = smooth01((u - 1.5) / 1.0);
    else if (u >= 2.5 && u < 3.4) drink = 1;
    else if (u >= 3.4 && u < 4.2) drink = 1 - smooth01((u - 3.4) / 0.8);

    // Spray lift & peak on u = 4.2 .. 6.5 (sprayActive true across ~4.4..6.2 and ~14.4..16.2)
    let spray = 0;
    if (u >= 4.0 && u < 4.8) spray = smooth01((u - 4.0) / 0.8);
    else if (u >= 4.8 && u < 5.7) spray = 1;
    else if (u >= 5.7 && u < 6.7) spray = 1 - smooth01((u - 5.7) / 1.0);

    _fallbackCycle.drink = drink;
    _fallbackCycle.spray = spray;
    return _fallbackCycle;
  }

  world.createEntities = function () {
    // Reset shared live state cleanly on every world activation / switch
    kiliState.elephantX = 726;
    kiliState.elephantY = 568;
    kiliState.elephantDir = 1;
    kiliState.trunkTipX = 756;
    kiliState.trunkTipY = 565;
    kiliState.sprayCue = 0;
    kiliState.sprayActive = false;
    kiliState.earFlap = 0;
    kiliState.drinkAmt = 0;
    kiliState.giraffeAX = 1004;
    kiliState.giraffeAY = 462;
    kiliState.giraffeBX = 1062;
    kiliState.giraffeBY = 478;

    const eleState = {
      x: 726,
      y: 568,
      dir: 1,
      time: 0,
      walkPhase: 0,
      walkMix: 0,
      earFlap: 0,
      drinkAmt: 0,
      sprayCue: 0
    };

    const giraffeAState = {
      baseX: 1004,
      x: 1004,
      y: 462,
      dir: -1,
      sizeScale: 1.0,
      browseRate: 0.72,
      phase: 0.4,
      time: 0
    };

    const giraffeBState = {
      baseX: 1062,
      x: 1062,
      y: 478,
      dir: 1,
      sizeScale: 0.82,
      browseRate: 0.64,
      phase: 2.3,
      time: 0
    };

    // 1. Bull African Savanna Elephant wading ankle-deep at y=568 (x=706..748)
    const elephant = createArticulatedEntity({
      id: 'elephant_bull',
      x: eleState.x,
      y: eleState.y,
      z: 0,
      yBaseOffset: 0,
      manualYBase: true,
      state: eleState,
      surfaceWidth: 88,
      surfaceHeight: 68,
      offsetX: -44,
      offsetY: -60,
      outlineRgb: [26, 20, 22],
      update(ent, _dt, elapsed) {
        eleState.time = elapsed;

        const drift = Math.sin(elapsed * 0.14);
        const speedCos = Math.cos(elapsed * 0.14);
        eleState.x = 727 + drift * 21;
        eleState.dir = 1;
        eleState.walkMix = Math.abs(speedCos) > 0.25 ? 0.65 : 0.15;
        eleState.walkPhase = elapsed * 1.6;

        const ds = world._directorState;
        const fallback = computeFallbackCycle(elapsed);
        let spray = fallback.spray;
        let drink = fallback.drink;
        if (ds && typeof ds.sprayCue === 'number') {
          spray = clamp01(ds.sprayCue);
          drink = typeof ds.drinkCue === 'number'
            ? clamp01(ds.drinkCue)
            : (spray > 0.08 ? 0 : fallback.drink);
        }

        eleState.sprayCue = spray;
        eleState.drinkAmt = drink;
        eleState.earFlap = Math.max(0, Math.sin(elapsed * 1.55)) * 0.55 + spray * 0.45;

        computeTrunkCurve(eleState);

        ent.x = eleState.x;
        ent.y = 568;
        ent.yBase = 568;
        updateElephantLegCoords(ent);

        const bodyBob = Math.round(Math.abs(Math.sin(eleState.walkPhase)) * 0.7 + spray * -1.2);
        const headLift = Math.round(spray * -2.0);

        kiliState.elephantX = eleState.x;
        kiliState.elephantY = 568;
        kiliState.elephantDir = eleState.dir;
        kiliState.trunkTipX = eleState.x + eleState.dir * trunkPtsX[6];
        kiliState.trunkTipY = 568 + trunkPtsY[6] + bodyBob + headLift;
        kiliState.sprayCue = spray;
        kiliState.sprayActive = spray >= 0.35;
        kiliState.earFlap = eleState.earFlap;
        kiliState.drinkAmt = drink;
      },
      renderShadow(ctx, ent) {
        updateElephantLegCoords(ent);
        const cx = Math.round(ent.x);
        const t = ent.state.time;

        // Deeper Bayer-dithered inverted leg reflections right beneath each separate ankle
        ctx.globalAlpha = 0.42;
        for (let i = 0; i < 4; i++) {
          const lx = eleLegXs[i];
          const isFar = i === 0 || i === 3;
          const reflH = isFar ? 11 : 14;
          for (let ry = 0; ry < reflH; ry++) {
            const sway = Math.round(Math.sin(t * 2.1 + ry * 0.75 + i) * (0.6 + ry * 0.1));
            const wy = 569 + ry;
            const halfW = Math.max(2, 4 - (ry >> 3));
            const fade = Math.round((1 - ry / reflH) * 14);
            for (let dx = -halfW; dx <= halfW; dx++) {
              const px = lx + dx + sway;
              if (BAYER4[((wy & 3) << 2) + (px & 3)] <= fade) {
                ctx.fillStyle = ry < 4 ? '#222836' : (isFar ? '#2a3d52' : '#323845');
                ctx.fillRect(px, wy, 1, 1);
              }
            }
          }
        }

        // Soft Bayer-dithered dark-slate torso reflection below submerged legs
        ctx.globalAlpha = 0.24;
        for (let ry = 0; ry < 11; ry++) {
          const wy = 574 + ry;
          const sway = Math.round(Math.sin(t * 1.8 + ry * 0.85) * (1 + ry * 0.1));
          const hw = Math.max(8, 22 - ry);
          const fade = Math.round((1 - ry / 11) * 12);
          ctx.fillStyle = ry % 2 === 0 ? '#2b394d' : WATER_DEEP;
          for (let dx = -hw; dx <= hw; dx += 2) {
            const px = cx + dx + sway;
            if (BAYER4[((wy & 3) << 2) + (px & 3)] <= fade) {
              ctx.fillRect(px, wy, 2, 1);
            }
          }
        }
        ctx.globalAlpha = 1;
      },
      renderOnSurface(sctx, ent, R) {
        drawElephantBull(sctx, ent, R);
      }
    });

    // Post-commit waterline overlay cuts bottom leg outline & wraps each leg in foam
    const baseElephantRender = elephant.render.bind(elephant);
    elephant.render = function (ctx) {
      baseElephantRender(ctx);
      drawElephantWaterline(ctx, this, PC.ActorKit.PixelRaster);
    };

    // 2. Masai Giraffe A — adult browsing mid-right acacia east rim from dry savanna (1004, 462)
    const giraffeA = createArticulatedEntity({
      id: 'giraffe_a',
      x: giraffeAState.x,
      y: giraffeAState.y,
      z: 0,
      yBaseOffset: 0,
      manualYBase: true,
      state: giraffeAState,
      surfaceWidth: 56,
      surfaceHeight: 96,
      offsetX: -28,
      offsetY: -90,
      outlineRgb: [66, 48, 36],
      update(ent, _dt, elapsed) {
        giraffeAState.time = elapsed;
        giraffeAState.x = giraffeAState.baseX + Math.sin(elapsed * 0.12) * 2.5;
        ent.x = giraffeAState.x;
        ent.y = giraffeAState.y;
        ent.yBase = giraffeAState.y;
        kiliState.giraffeAX = giraffeAState.x;
        kiliState.giraffeAY = giraffeAState.y;
      },
      renderShadow(ctx, ent, R) {
        drawGiraffeShadow(ctx, ent, R, 48);
      },
      renderOnSurface(sctx, ent, R) {
        drawMasaiGiraffe(sctx, ent, R);
      }
    });

    // 3. Masai Giraffe B — head cleanly silhouetted beneath far-right acacia west pad (1062, 478)
    const giraffeB = createArticulatedEntity({
      id: 'giraffe_b',
      x: giraffeBState.x,
      y: giraffeBState.y,
      z: 0,
      yBaseOffset: 0,
      manualYBase: true,
      state: giraffeBState,
      surfaceWidth: 56,
      surfaceHeight: 96,
      offsetX: -28,
      offsetY: -90,
      outlineRgb: [66, 48, 36],
      update(ent, _dt, elapsed) {
        giraffeBState.time = elapsed;
        giraffeBState.x = giraffeBState.baseX + Math.sin(elapsed * 0.11 + 1.8) * 2.5;
        ent.x = giraffeBState.x;
        ent.y = giraffeBState.y;
        ent.yBase = giraffeBState.y;
        kiliState.giraffeBX = giraffeBState.x;
        kiliState.giraffeBY = giraffeBState.y;
      },
      renderShadow(ctx, ent, R) {
        drawGiraffeShadow(ctx, ent, R, 46);
      },
      renderOnSurface(sctx, ent, R) {
        drawMasaiGiraffe(sctx, ent, R);
      }
    });

    return [elephant, giraffeA, giraffeB];
  };
})(window);
