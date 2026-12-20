/* ==========================================================================
   World Pack: Machu Picchu, Peru — sprites.js (v2 Postcard Redesign)
   Pure Archaeological & Andean Nature Props (ZERO market stalls!):
   - 10 bespoke props via StreetKit + WorldLayout.defineProps:
     southRuinWallA, southRuinWallB, ceremonialAltar, carvedDryBasin,
     ashlarRuinBlock, cloudForestTree, graniteSlabA, graniteSlabB,
     graniteSlabC, vistaSign
   - 3 articulated hero entities via PixelCity.ActorKit (Strict Zero-GC):
     1) grazing_llama_1: White Andean llama grazing on emerald Main Plaza lawn
     2) grazing_llama_2: Cinnamon-tan Andean llama grazing on emerald Main Plaza lawn
     3) andean_condor: Soaring 78x44 Andean Condor gliding in front of Huayna Picchu
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const world = PC.Worlds['machu-picchu'];
  const { prop, furniture } = PC.StreetKit;
  const { createArticulatedEntity } = PC.ActorKit;

  // --- 1. Bespoke Inca Archaeological Ruin Walls & Stones ---

  // Front-right ruined south temple enclosure wall (main west span, footprint 104x10)
  const southRuinWallA = prop(112, 56, [104, 10], g => {
    const { rect, poly, oval, shadow, ink } = g;
    shadow(56, 52, 52, 4);

    // Rugged weathered Inca dry-stone silhouette with stepped ruined crest
    poly([
      [3, 52], [4, 16], [14, 14], [18, 18], [32, 17], [38, 12],
      [54, 11], [62, 16], [76, 15], [84, 19], [96, 18], [104, 24],
      [108, 52]
    ], '#8b8274', ink);

    // Warm sunlit upper masonry band & shaded lower course
    poly([
      [5, 32], [5, 17], [14, 15], [18, 19], [32, 18], [38, 13],
      [54, 12], [62, 17], [76, 16], [84, 20], [96, 19], [102, 25],
      [104, 32]
    ], '#a89f8e');
    rect(6, 32, 99, 19, '#766e62');
    rect(6, 44, 99, 7, '#5c554b');

    // Individual fitted polygonal ashlar granite blocks
    const rows = [
      [18, 9, [8, 22, 39, 55, 70, 86]],
      [27, 9, [14, 31, 47, 64, 79, 95]],
      [36, 9, [10, 26, 42, 59, 74, 90]],
      [45, 7, [16, 33, 50, 68, 84, 98]]
    ];
    for (let r = 0; r < rows.length; r++) {
      const [ry, rh, joints] = rows[r];
      rect(6, ry, 99, 1, '#474139');
      for (let j = 0; j < joints.length; j++) {
        const jx = joints[j];
        rect(jx, ry, 1, rh, '#474139');
        // Alternating warm sunlit & weathered face tints
        if ((r + j) % 3 === 0) {
          rect(jx + 2, ry + 2, 10, rh - 3, '#b8ae9c');
        } else if ((r + j) % 4 === 1) {
          rect(jx + 2, ry + 2, 9, rh - 3, '#8f8678');
        }
      }
    }

    // Authentic recessed trapezoidal Inca wall niches inside courtyard wall
    const niches = [24, 58, 88];
    for (let i = 0; i < niches.length; i++) {
      const nx = niches[i];
      poly([[nx, 35], [nx + 2, 23], [nx + 9, 23], [nx + 11, 35]], '#3c3630');
      rect(nx + 2, 24, 7, 2, '#28231e');
      rect(nx + 1, 34, 9, 1, '#b8ae9c');
    }

    // Golden-cream sunlit top bevel & clinging moss patches
    rect(14, 14, 18, 2, '#d8ceb8');
    rect(39, 12, 15, 2, '#dfd6c2');
    rect(62, 16, 14, 2, '#d4cab4');
    rect(85, 19, 11, 2, '#cdc3ad');
    oval(20, 17, 6, 2, '#3d7036');
    oval(52, 13, 5, 2, '#548c3f');
    oval(78, 17, 6, 2, '#3a6b33');
    oval(96, 22, 5, 2, '#629c46');
    // Tiny lichen flecks along shaded base
    rect(12, 48, 3, 2, '#5a8c44');
    rect(46, 47, 4, 2, '#4a7a38');
    rect(72, 49, 3, 2, '#5a8c44');
    rect(98, 46, 4, 2, '#467334');
  });

  // Front-right ruined south temple enclosure wall (east doorway return, footprint 46x10)
  const southRuinWallB = prop(54, 52, [46, 10], g => {
    const { rect, poly, oval, shadow, ink } = g;
    shadow(27, 48, 24, 4);

    // Battered trapezoidal doorway jamb on left edge + stepped ruined east edge
    poly([
      [5, 48], [8, 16], [18, 13], [32, 14], [40, 19], [48, 22], [50, 48]
    ], '#857c6e', ink);
    poly([
      [7, 30], [9, 17], [18, 14], [32, 15], [39, 20], [46, 23], [47, 30]
    ], '#a69d8c');
    rect(7, 30, 41, 17, '#70685c');
    rect(7, 40, 41, 7, '#575046');

    // Sunlit battered doorway jamb highlight
    poly([[5, 48], [8, 16], [12, 16], [10, 48]], '#bdb3a0');

    // Fitted granite masonry courses
    for (let y = 22; y <= 40; y += 9) {
      rect(8, y, 39, 1, '#433d35');
    }
    rect(22, 14, 1, 8, '#433d35');
    rect(18, 22, 1, 9, '#433d35');
    rect(34, 22, 1, 9, '#433d35');
    rect(26, 31, 1, 9, '#433d35');
    rect(38, 31, 1, 9, '#433d35');

    // Top sunlit bevel & emerald moss cushions
    rect(18, 13, 14, 2, '#dcd2bd');
    oval(14, 15, 4, 2, '#3d7036');
    oval(36, 17, 5, 2, '#548c3f');
    rect(42, 43, 3, 2, '#4a7a38');
  });

  // Iconic weathered carved Inca ceremonial altar block inside Sacred Plaza
  const ceremonialAltar = prop(46, 40, [32, 12], g => {
    const { rect, poly, oval, shadow, ink } = g;
    shadow(23, 35, 18, 4);
    // Low stepped granite plinth base
    poly([[5, 35], [7, 26], [39, 26], [41, 35]], '#787063', ink);
    rect(8, 27, 30, 3, '#a89f8e');
    // Main carved huaca altar monolith with stepped top lip
    poly([[9, 27], [11, 13], [35, 13], [37, 27]], '#8e8678', ink);
    poly([[11, 16], [13, 10], [33, 10], [35, 16]], '#c2b9a7', ink);
    rect(13, 11, 20, 3, '#e2d9c5');
    // Shaded eastern bevel & subtle vertical chisel lines
    poly([[28, 26], [28, 14], [34, 14], [36, 26]], '#635c51');
    rect(19, 17, 1, 8, '#544e45');
    rect(12, 20, 14, 1, '#544e45');
    // Tiny moss cushion & warm highlight
    oval(12, 28, 4, 2, '#467a38');
    oval(35, 31, 3, 2, '#589144');
  });

  // Authentic carved dark-granite dry-stone ceremonial basin / sundial altar (NO glowing cyan water!)
  const carvedDryBasin = prop(46, 36, [34, 12], g => {
    const { rect, poly, oval, shadow, ink } = g;
    shadow(23, 32, 19, 4);
    // Low battered dark granite altar body
    poly([[5, 32], [7, 15], [39, 15], [41, 32]], '#5e5a54', ink);
    poly([[7, 22], [8, 16], [38, 16], [39, 22]], '#8a857c');
    rect(19, 22, 1, 9, '#3d3a35');
    rect(30, 22, 1, 9, '#3d3a35');
    // Recessed dry carved stone offering bowl & central solar boss
    oval(23, 15, 13, 4, '#3d3a35');
    oval(23, 15, 10, 3, '#54504a');
    oval(23, 14, 4, 2, '#7a756c');
    rect(22, 13, 2, 1, '#b5afa2');
    // Sunlit bevel & subtle weathered lichen
    rect(8, 16, 12, 1, '#aba59a');
    oval(9, 18, 4, 2, '#4a6b42');
    oval(37, 28, 3, 2, '#5a7848');
  });

  // Weathered tumbled polygonal granite ruin block cluster
  const ashlarRuinBlock = prop(40, 30, [30, 10], g => {
    const { rect, poly, oval, shadow, ink } = g;
    shadow(20, 26, 17, 4);
    // Back angled ashlar block
    poly([[14, 25], [16, 11], [34, 12], [36, 25]], '#787064', ink);
    poly([[16, 14], [17, 12], [33, 13], [33, 16]], '#b8b09e');
    // Front larger sunlit granite block
    poly([[4, 26], [6, 15], [24, 14], [26, 26]], '#8f8779', ink);
    poly([[6, 18], [7, 16], [23, 15], [23, 19]], '#d2c9b6');
    rect(6, 21, 18, 4, '#5c554b');
    // Mossy tufts along top bevel & base
    oval(10, 15, 4, 2, '#427838');
    oval(29, 13, 4, 2, '#5c9644');
    rect(26, 23, 3, 2, '#4e853c');
  });

  // Subtle low wooden conservation trail stake & braided hemp rope nub
  const trailRopePost = prop(20, 34, [10, 8], g => {
    const { rect, poly, oval, shadow, ink } = g;
    shadow(10, 31, 6, 2);
    // Small stone stabilizing cairn around base
    oval(10, 30, 5, 2, '#736c61');
    oval(10, 29, 3, 2, '#9e9588');
    // Low weathered cedar post
    poly([[8, 29], [8, 13], [12, 13], [12, 29]], '#6e4c30', ink);
    rect(9, 14, 1, 14, '#a67b54');
    // Carved top cap & hemp rope collar
    rect(7, 11, 6, 3, '#543822');
    rect(8, 12, 4, 1, '#b88d62');
    rect(5, 17, 10, 2, '#c9ab78');
    rect(6, 18, 8, 1, '#94784d');
  });

  // --- 2. Andean Cloud-Forest Flora & Trail Marker ---

  // Gnarled dark-bark Andean Polylepis / queñua tree with dusty olive-emerald mossy foliage (NO fruit!)
  const cloudForestTree = prop(78, 98, [20, 10], g => {
    const { rect, poly, line, cluster, shadow, ink } = g;
    shadow(39, 93, 28, 5);
    // Twisted dark-bark gnarled Polylepis trunk & roots
    poly([[32, 93], [35, 62], [44, 62], [47, 93]], '#45352b', ink);
    poly([[35, 91], [36, 64], [39, 64], [39, 91]], '#695142');
    rect(41, 69, 2, 14, '#435e3b');
    // Gnarled crooked high-altitude boughs
    line(38, 65, 19, 46, '#3b2c23', 4);
    line(39, 64, 58, 44, '#3b2c23', 4);
    line(38, 60, 37, 35, '#3b2c23', 4);
    // Dusty olive-emerald cloud-forest foliage crowns
    const cols = ['#1f3322', '#2f4a2e', '#466639', '#618245', '#829e58'];
    cluster(19, 43, 16, cols, 17);
    cluster(59, 42, 16, cols, 39);
    cluster(39, 29, 20, cols, 61);
    cluster(26, 25, 13, cols, 77);
    cluster(52, 25, 13, cols, 91);
    // Hanging pale sage cloud-forest lichen/beard-moss wisps only
    rect(14, 53, 2, 8, '#8fa684');
    rect(62, 52, 2, 7, '#8fa684');
    rect(34, 42, 1, 6, '#9cb090');
  });

  // 3 distinct weathered Andean granite slab shapes (zero repeated flower-rock stamping)
  const graniteSlabA = prop(50, 34, [36, 12], g => {
    const { rect, poly, oval, shadow, ink } = g;
    shadow(25, 30, 21, 4);
    // Broad tilted flat-topped granite boulder with muted olive moss
    poly([
      [4, 30], [7, 17], [19, 10], [34, 12], [45, 22], [44, 30]
    ], '#706c64', ink);
    poly([[8, 19], [19, 11], [32, 13], [30, 21], [15, 24]], '#a8a296');
    poly([[32, 13], [44, 22], [42, 29], [30, 26]], '#4f4c45');
    oval(20, 12, 9, 3, '#435e36');
    oval(18, 11, 6, 2, '#628044');
    rect(12, 24, 4, 2, '#5a6e48');
  });

  const graniteSlabB = prop(46, 38, [32, 12], g => {
    const { rect, poly, oval, shadow, ink } = g;
    shadow(23, 34, 18, 4);
    // Angular twin-peak fractured granite outcrop
    poly([
      [4, 34], [6, 16], [16, 8], [24, 16], [34, 11], [42, 22], [40, 34]
    ], '#66625a', ink);
    poly([[7, 17], [16, 9], [22, 17], [18, 26], [8, 26]], '#9e988c');
    poly([[24, 17], [34, 12], [40, 23], [29, 27]], '#878177');
    poly([[30, 24], [41, 24], [39, 33], [26, 32]], '#47443e');
    oval(16, 10, 5, 2, '#4a663b');
    oval(34, 13, 6, 2, '#547040');
    rect(21, 29, 4, 2, '#6d7858');
  });

  const graniteSlabC = prop(42, 30, [30, 10], g => {
    const { rect, poly, oval, shadow, ink } = g;
    shadow(21, 26, 17, 3);
    // Low mossy tabular granite ledge slab
    poly([
      [3, 26], [5, 16], [18, 13], [36, 15], [39, 26]
    ], '#6e6961', ink);
    poly([[6, 17], [18, 14], [35, 16], [33, 20], [8, 21]], '#b0aa9d');
    rect(6, 22, 31, 3, '#4c4942');
    oval(12, 15, 6, 2, '#4d6b3c');
    oval(29, 16, 7, 2, '#638246');
    rect(20, 23, 3, 2, '#788563');
  });

  // Small weathered wooden trail marker signpost near the panoramic overlook
  const vistaSign = prop(36, 46, [14, 8], g => {
    const { rect, poly, oval, shadow, ink } = g;
    shadow(18, 42, 11, 3);
    // Small stacked apacheta stone base
    oval(13, 40, 4, 2, '#736c63');
    oval(23, 40, 4, 2, '#8c8478');
    oval(18, 39, 5, 2, '#a39b8d');
    // Weathered timber signpost
    poly([[16, 39], [16, 10], [20, 10], [20, 39]], '#6b472a', ink);
    rect(17, 11, 1, 27, '#9c704a');
    // Compact carved wooden directional trail plaque
    poly([[5, 14], [28, 14], [32, 19], [28, 24], [5, 24]], '#7a5232', ink);
    rect(7, 16, 20, 6, '#a6764c');
    rect(9, 18, 15, 2, '#f5ebd6');
    // Tiny moss cap & crimson trail ribbon
    rect(16, 9, 4, 2, '#467a38');
    rect(15, 25, 6, 2, '#b82534');
  });

  PC.WorldLayout.defineProps(world, {
    ...furniture(),
    southRuinWallA,
    southRuinWallB,
    ceremonialAltar,
    carvedDryBasin,
    ashlarRuinBlock,
    cloudForestTree,
    graniteSlabA,
    graniteSlabB,
    graniteSlabC,
    vistaSign
  });

  // --- 3. Articulated Hero Entities via PixelCity.ActorKit (Strict Zero-GC) ---

  // Hoisted constant palettes (zero allocations inside update/render loops!)
  const WHITE_WOOL = '#f7f3eb';
  const WHITE_SHADE = '#d5c7b2';
  const WHITE_HI = '#ffffff';
  const CINN_WOOL = '#b86e3b';
  const CINN_SHADE = '#824620';
  const CINN_HI = '#d99159';
  const MUZZLE_TAN = '#d4aa88';
  const HOOF_DARK = '#211a16';
  const TASSEL_RED = '#d9323e';
  const TASSEL_GOLD = '#f5c645';

  const CONDOR_BLACK = '#1f222b';
  const CONDOR_DARK = '#12141a';
  const CONDOR_GREY = '#3a404f';
  const CONDOR_WHITE = '#f5f7fa';
  const CONDOR_HEAD = '#7a4548';
  const CONDOR_BEAK = '#f0c454';

  function drawGrazingLlama(sctx, ent, R, coat, shade, hi, earTassel) {
    const st = ent.state;
    const dir = st.dir >= 0 ? 1 : -1;
    const graze = st.graze; // 0 = upright walking, 1 = lowered grazing
    const moveFactor = 1 - graze;
    const stride = Math.sin(st.phase) * moveFactor;
    const fX = Math.round(stride * 3.0);
    const bounce = Math.round(Math.abs(stride) * 1.0);

    sctx.save();
    sctx.translate(22, 24 - bounce);
    sctx.scale(dir, 1);

    // Far legs
    R.drawTaperedCapsule(sctx, -5, 3, -5 - fX, 11, 1.5, 0.9, shade);
    R.drawTaperedCapsule(sctx, 5, 3, 5 + fX, 11, 1.5, 0.9, shade);
    sctx.fillStyle = HOOF_DARK;
    sctx.fillRect(-5 - fX, 11, 1, 1);
    sctx.fillRect(5 + fX, 11, 1, 1);

    // Fluffy woolly tail & torso
    R.fillDisc(sctx, -9, 0, 2.2, coat);
    R.drawTaperedCapsule(sctx, -7, 0, 6, -1, 4.3, 4.4, coat);
    R.fillDisc(sctx, -4, -2, 3.3, hi);
    R.fillDisc(sctx, 4, -2, 3.2, hi);

    // Near legs
    R.drawTaperedCapsule(sctx, -3, 3, -3 + fX, 11, 1.6, 1.0, coat);
    R.drawTaperedCapsule(sctx, 6, 3, 6 - fX, 11, 1.6, 1.0, coat);
    sctx.fillStyle = HOOF_DARK;
    sctx.fillRect(-3 + fX, 11, 1, 1);
    sctx.fillRect(6 - fX, 11, 1, 1);

    // Articulated neck smoothly lowering to nibble emerald Main Plaza grass
    const nibble = graze > 0.6 ? Math.round(Math.sin(st.time * 7.2) * 1.2) : 0;
    const hx = Math.round(9 + graze * 6);
    const hy = Math.round(-12 + graze * 19 + nibble);
    R.drawTaperedCapsule(sctx, 5, -2, hx - 1, hy + 1, 2.8, 2.0, coat);
    R.drawTaperedCapsule(sctx, 6, -3, hx, hy, 1.5, 1.2, hi);

    // Head, muzzle & dark eye
    R.fillDisc(sctx, hx, hy, 2.6, coat);
    R.drawTaperedCapsule(sctx, hx + 1, hy, hx + 5, hy + 1, 1.5, 1.0, MUZZLE_TAN);
    sctx.fillStyle = HOOF_DARK;
    sctx.fillRect(hx + 2, hy - 1, 1, 1);

    // Curved banana-shaped llama ears + bright traditional t'ika tassel
    const earDx = Math.round(-graze * 2);
    R.drawLine1px(sctx, hx - 1, hy - 2, hx - 2 + earDx, hy - 7, shade);
    R.drawLine1px(sctx, hx + 1, hy - 2, hx + 1 + earDx, hy - 7, coat);
    sctx.fillStyle = earTassel;
    sctx.fillRect(hx - 3 + earDx, hy - 5, 2, 2);

    sctx.restore();
  }

  function drawAndeanCondor(sctx, ent, R) {
    const st = ent.state;
    const dir = st.dir >= 0 ? 1 : -1;
    const flap = Math.sin(st.flap);
    const wingY = Math.round(flap * 11);
    const tipY = Math.round(flap * 14);
    const bodyBob = Math.round(-flap * 1.4);

    sctx.save();
    sctx.translate(39, 22 + bodyBob);
    sctx.scale(dir, 1);

    // Far soaring wing behind torso
    R.drawTaperedCapsule(sctx, 1, -2, -16, -6 - Math.round(wingY * 0.72), 4.2, 2.2, CONDOR_DARK);
    R.drawTaperedCapsule(sctx, -16, -6 - Math.round(wingY * 0.72), -28, -4 - Math.round(tipY * 0.8), 2.2, 1.0, CONDOR_BLACK);
    R.drawLine1px(sctx, -26, -5 - Math.round(tipY * 0.8), -33, -7 - Math.round(tipY * 0.85), CONDOR_DARK);
    R.drawLine1px(sctx, -26, -4 - Math.round(tipY * 0.8), -34, -3 - Math.round(tipY * 0.8), CONDOR_DARK);

    // Broad dark fan tail
    R.drawTaperedCapsule(sctx, -8, 1, -18, 3, 3.2, 2.2, CONDOR_DARK);
    R.drawLine1px(sctx, -14, 0, -21, 1, CONDOR_GREY);
    R.drawLine1px(sctx, -14, 3, -21, 5, CONDOR_GREY);

    // Powerful dark torso
    R.drawTaperedCapsule(sctx, -8, 1, 8, -1, 4.2, 4.4, CONDOR_BLACK);
    R.drawTaperedCapsule(sctx, -6, 3, 6, 2, 2.2, 2.0, CONDOR_DARK);

    // Iconic fluffy snow-white neck ruff
    R.fillDisc(sctx, 10, -2, 3.6, CONDOR_WHITE);
    R.fillDisc(sctx, 11, 0, 2.6, '#dce4ed');

    // Bare slate-crimson head & golden hooked beak
    R.fillDisc(sctx, 15, -3, 2.6, CONDOR_HEAD);
    sctx.fillStyle = '#9e5458';
    sctx.fillRect(14, -7, 3, 2);
    R.drawTaperedCapsule(sctx, 17, -3, 21, -2, 1.5, 0.8, CONDOR_BEAK);
    sctx.fillStyle = CONDOR_BEAK;
    sctx.fillRect(21, -1, 1, 2);
    sctx.fillStyle = '#ffffff';
    sctx.fillRect(16, -4, 1, 1);

    // Massive articulated near wing with snow-white upper coverts
    const midX = -4;
    const midY = -2 + wingY;
    const endX = -22;
    const endY = -1 + tipY;
    R.drawTaperedCapsule(sctx, 4, -1, midX, midY, 5.2, 4.2, CONDOR_BLACK);
    R.drawTaperedCapsule(sctx, midX, midY, endX, endY, 4.0, 1.8, CONDOR_BLACK);
    R.drawTaperedCapsule(sctx, 3, -3, midX - 2, midY - 2, 2.4, 2.0, CONDOR_WHITE);
    R.drawTaperedCapsule(sctx, midX - 2, midY - 2, endX + 4, endY - 1, 1.8, 1.0, CONDOR_WHITE);
    // Distinct splayed black primary wingtip feathers
    R.drawLine1px(sctx, endX + 1, endY - 1, endX - 9, endY - 4, CONDOR_BLACK);
    R.drawLine1px(sctx, endX, endY, endX - 11, endY - 1, CONDOR_BLACK);
    R.drawLine1px(sctx, endX, endY + 1, endX - 10, endY + 2, CONDOR_BLACK);
    R.drawLine1px(sctx, endX + 2, endY + 2, endX - 7, endY + 4, CONDOR_GREY);

    sctx.restore();
  }

  // Shared deterministic Zero-GC patrol/graze updater for meadow llamas
  function updateMeadowLlama(ent, state, elapsed, minX, maxX, baseY, loopSec, phaseShift) {
    const t = (elapsed + phaseShift) % loopSec;
    const half = loopSec * 0.5;
    const walkDur = half * 0.62;
    const grazeDur = half - walkDur;
    state.time = elapsed;
    if (t < walkDur) {
      const u = t / walkDur;
      state.x = minX + u * (maxX - minX);
      state.dir = 1;
      state.graze = 0;
      state.phase = t * 5.8;
    } else if (t < half) {
      const u = (t - walkDur) / grazeDur;
      state.x = maxX;
      state.dir = 1;
      state.graze = u < 0.2 ? u / 0.2 : (u > 0.8 ? (1 - u) / 0.2 : 1);
    } else if (t < half + walkDur) {
      const u = (t - half) / walkDur;
      state.x = maxX - u * (maxX - minX);
      state.dir = -1;
      state.graze = 0;
      state.phase = (t - half) * 5.8;
    } else {
      const u = (t - half - walkDur) / grazeDur;
      state.x = minX;
      state.dir = -1;
      state.graze = u < 0.2 ? u / 0.2 : (u > 0.8 ? (1 - u) / 0.2 : 1);
    }
    state.y = baseY + Math.sin(elapsed * 0.5 + phaseShift) * 2.5;
    ent.x = state.x;
    ent.y = state.y;
    ent.yBase = Math.round(state.y + 2);
  }

  world.createEntities = function () {
    // Persistent entity state objects allocated once (Strict Zero-GC!)
    const llama1State = { x: 810, y: 354, dir: 1, phase: 0, graze: 0, time: 0 };
    const llama2State = { x: 992, y: 370, dir: -1, phase: 0, graze: 0, time: 0 };
    const condorState = { x: 640, y: 92, z: 0, dir: 1, flap: 0 };

    // 1. White Andean llama strolling/grazing strictly within x = 760..895 (zero overlap!)
    const llama1 = createArticulatedEntity({
      id: 'grazing_llama_1',
      x: llama1State.x,
      y: llama1State.y,
      z: 0,
      yBaseOffset: 2,
      manualYBase: true,
      state: llama1State,
      surfaceWidth: 44,
      surfaceHeight: 38,
      offsetX: -22,
      offsetY: -34,
      outlineRgb: [28, 22, 18],
      update(ent, _dt, elapsed) {
        updateMeadowLlama(ent, llama1State, elapsed, 760, 895, 354, 22.0, 0.0);
      },
      renderShadow(ctx, ent, R) {
        ctx.globalAlpha = 0.26;
        R.fillEllipse(ctx, ent.x, ent.y + 1, 11, 3, '#1c1816');
        ctx.globalAlpha = 1;
      },
      renderOnSurface(sctx, ent, R) {
        drawGrazingLlama(sctx, ent, R, WHITE_WOOL, WHITE_SHADE, WHITE_HI, TASSEL_RED);
      }
    });

    // 2. Cinnamon-tan Andean llama strolling/grazing strictly within x = 965..1125 (70px clear gap!)
    const llama2 = createArticulatedEntity({
      id: 'grazing_llama_2',
      x: llama2State.x,
      y: llama2State.y,
      z: 0,
      yBaseOffset: 2,
      manualYBase: true,
      state: llama2State,
      surfaceWidth: 44,
      surfaceHeight: 38,
      offsetX: -22,
      offsetY: -34,
      outlineRgb: [28, 22, 18],
      update(ent, _dt, elapsed) {
        updateMeadowLlama(ent, llama2State, elapsed, 965, 1125, 368, 26.0, 11.5);
      },
      renderShadow(ctx, ent, R) {
        ctx.globalAlpha = 0.26;
        R.fillEllipse(ctx, ent.x, ent.y + 1, 11, 3, '#1c1816');
        ctx.globalAlpha = 1;
      },
      renderOnSurface(sctx, ent, R) {
        drawGrazingLlama(sctx, ent, R, CINN_WOOL, CINN_SHADE, CINN_HI, TASSEL_GOLD);
      }
    });

    // 3. Articulated Andean Condor gliding across the cerulean sky in front of Huayna Picchu
    const condor = createArticulatedEntity({
      id: 'andean_condor',
      x: condorState.x,
      y: condorState.y,
      z: 0,
      manualYBase: true,
      state: condorState,
      surfaceWidth: 78,
      surfaceHeight: 44,
      offsetX: -39,
      offsetY: -22,
      outlineRgb: [20, 18, 22],
      update(ent, _dt, elapsed) {
        // Sweeping figure-8 thermal glide strictly within x = 240..1060, y = 46..138
        const angle = elapsed * 0.26;
        condorState.x = 650 + Math.sin(angle) * 405;
        condorState.y = 92 + Math.sin(angle * 2) * 42;
        condorState.z = 0;
        condorState.dir = Math.cos(angle) >= 0 ? 1 : -1;
        // Stately alternating thermal glide and slow wingbeats
        const beatEnv = 0.45 + 0.55 * Math.sin(elapsed * 0.72);
        condorState.flap = elapsed * 3.8 * (0.65 + beatEnv * 0.35);

        ent.x = condorState.x;
        ent.y = condorState.y;
        ent.z = condorState.z;
        ent.yBase = 720;
      },
      renderOnSurface(sctx, ent, R) {
        drawAndeanCondor(sctx, ent, R);
      }
    });

    return [llama1, llama2, condor];
  };
})(window);
