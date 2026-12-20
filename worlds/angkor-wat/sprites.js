/* ==========================================================================
   World Pack: Angkor Wat, Cambodia — sprites.js
   - 6 bespoke ancient Khmer heritage props via StreetKit + WorldLayout.defineProps:
     incenseShrine, lotusOfferingJar, singhaBollard, heritagePlaque,
     sandstoneBlockA, sandstoneBlockB
   - world.createEntities powered by PixelCity.ActorKit:
     1) khmer_lotus_skiff: 76x46 carved dark-teak wooden lotus harvest boat
        gliding calmly across the east lotus moat (x=890..1050, y=482) with
        upturned Khmer bow/stern, angled oar, oarsman & pink lotus basket,
        publishing live skiffX/skiffY/skiffDir/skiffBob on PC.AngkorWatState
     2) wading_white_egret: 30x32 slender ~22px-tall snowy egret stalking
        calmly in shallow emergent reeds (x=721..739, y=556) and dipping beak
        toward water periodically, publishing egretX/egretY/egretDip/egretDir
   Note: Gliding egrets & golden butterflies are drawn directly in effects.js
   without 4-neighbor outlines so distant birds and insects stay razor crisp.
   All per-frame rendering is strictly Zero-GC using integer PixelRaster.
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const world = PC.Worlds['angkor-wat'];
  const { prop } = PC.StreetKit;
  const { createArticulatedEntity } = PC.ActorKit;

  // Locate incense shrine anchor dynamically so effects.js smoke/glow tracks placement
  const shrinePlacement = (world.config.placements || []).find(entry => entry[0] === 'incenseShrine');
  const defaultShrineX = shrinePlacement ? shrinePlacement[1] : 935;
  const defaultShrineY = shrinePlacement ? shrinePlacement[2] - 20 : 598;

  const angkorState = PC.AngkorWatState = PC.AngkorWatState || {
    skiffX: 930,
    skiffY: 482,
    skiffDir: 1,
    skiffBob: 0,
    egretX: 730,
    egretY: 556,
    egretDir: 1,
    egretDip: 0,
    shrinePos: { x: defaultShrineX, y: defaultShrineY }
  };
  angkorState.shrinePos = { x: defaultShrineX, y: defaultShrineY };

  // --- 1. Bespoke Ancient Khmer Heritage Props ---
  // Warm golden-apricot dawn sunlight enters from LEFT; cool plum-slate moss shadow falls RIGHT.

  // Mossy carved Khmer sandstone incense & lotus offering shrine with twin glowing brass urns
  const incenseShrine = prop(56, 52, [36, 14], g => {
    const { rect, poly, oval, line, shadow, ink } = g;
    shadow(28, 46, 22, 5);

    // Wide stepped mossy laterite & sandstone plinth base
    poly([[5, 46], [8, 39], [48, 39], [51, 46]], '#6b5952', ink);
    rect(8, 40, 14, 5, '#b88f6c');
    rect(34, 40, 15, 5, '#42353d');
    // Subtle carved lotus-petal molding steps
    poly([[9, 40], [11, 34], [45, 34], [47, 40]], '#8c7666', ink);
    rect(11, 35, 13, 4, '#d9ab7c');
    rect(32, 35, 13, 4, '#4e414c');
    // Upper pedestal cornice table
    poly([[7, 35], [8, 28], [48, 28], [49, 35]], '#9c8369', ink);
    rect(9, 29, 15, 5, '#e8bc89');
    rect(33, 29, 15, 5, '#59484d');
    // Carved diamond relief panels across front plinth
    rect(17, 36, 3, 2, '#59484d');
    rect(26, 36, 4, 2, '#695754');
    rect(36, 36, 3, 2, '#362c36');
    rect(14, 31, 4, 2, '#695754');
    rect(26, 31, 4, 2, '#59484d');
    rect(38, 31, 4, 2, '#362c36');
    // Moss tufts softening dawn stone joints
    rect(7, 43, 4, 2, '#335236');
    rect(8, 42, 2, 1, '#72995d');
    rect(43, 42, 5, 3, '#293b29');
    rect(44, 41, 3, 1, '#4c7046');
    rect(12, 38, 3, 2, '#4c7046');
    rect(39, 34, 4, 2, '#2f5434');

    // Twin carved Khmer altar niche pillars & stepped stone backrest framing lotus bowl
    // Outer low carved pilasters behind brass urns
    poly([[10, 29], [10, 14], [14, 14], [14, 29]], '#7d695e', ink);
    rect(11, 15, 2, 13, '#d9ab7c');
    poly([[42, 29], [42, 14], [46, 14], [46, 29]], '#59484d', ink);
    rect(43, 15, 2, 13, '#42353d');
    // Broad arched sandstone lintel & corbeled Khmer pediment backrest
    poly([[12, 27], [13, 13], [19, 8], [28, 5], [37, 8], [43, 13], [44, 27]], '#806d63', ink);
    // Sunlit left pediment step & cool plum shaded right pediment step
    poly([[13, 13], [19, 8], [28, 5], [28, 11], [15, 16]], '#c99f77');
    poly([[28, 5], [37, 8], [43, 13], [41, 16], [28, 11]], '#4e414c');
    // Carved recessed arched inner stone niche framing the pink lotus bowl
    poly([[17, 26], [18, 16], [23, 12], [33, 12], [38, 16], [39, 26]], '#332a36', ink);
    rect(20, 15, 16, 10, '#423742');
    // Subtle carved apsara/lotus rosette relief medallion inside arched recess
    oval(28, 17, 4, 3, '#6e5c5a');
    rect(27, 16, 2, 2, '#9c8369');
    // Moss accents across stepped gable shoulders
    rect(13, 13, 4, 2, '#335236');
    rect(15, 12, 2, 1, '#72995d');
    rect(39, 12, 4, 2, '#293b29');
    rect(26, 6, 3, 2, '#d9b589');

    // Central carved sandstone lotus offering basin brimming with pink lotus buds
    oval(28, 27, 10, 4, ink);
    oval(28, 26, 9, 3, '#7d695e');
    oval(28, 26, 7, 2, '#243a47');
    rect(22, 25, 5, 1, '#4c7046');
    rect(29, 25, 4, 1, '#335236');
    // Pink & cream lotus blossoms resting on water surface
    poly([[23, 26], [26, 20], [29, 26]], '#d95b8b', ink);
    rect(25, 22, 2, 3, '#ffb0cd');
    rect(25, 21, 1, 1, '#ffe6f0');
    poly([[28, 26], [31, 22], [34, 26]], '#c24676', ink);
    rect(30, 23, 2, 2, '#ff9ec2');
    poly([[20, 26], [22, 23], [24, 26]], '#e878a2', ink);
    rect(21, 24, 1, 1, '#ffd1e3');

    // Marigold offering garland draped on left-front corner & fallen petals
    rect(20, 30, 3, 2, '#f0a635');
    rect(21, 31, 3, 2, '#d97a26');
    rect(23, 30, 2, 2, '#ffd46e');
    rect(18, 45, 2, 1, '#ffb0cd');
    rect(37, 45, 2, 1, '#e36493');

    // Twin glowing hammered brass incense urns flanking lotus basin
    const urnXs = [15, 41];
    for (let i = 0; i < urnXs.length; i++) {
      const ux = urnXs[i];
      // Pedestal foot & bellied brass bowl
      rect(ux - 3, 26, 6, 2, ink);
      rect(ux - 2, 27, 4, 1, '#7d501d');
      oval(ux, 23, 5, 4, ink);
      oval(ux, 23, 4, 3, '#c48935');
      rect(ux - 3, 22, 2, 2, '#ffd77a');
      rect(ux + 2, 22, 2, 2, '#694015');
      // Ash bed rim
      oval(ux, 20, 4, 1, '#6e6563');
      rect(ux - 2, 20, 4, 1, '#b8ada3');
      // Slanted sandalwood incense sticks with glowing crimson-amber embers
      line(ux - 2, 20, ux - 3, 12, '#6e4933', 1);
      line(ux, 20, ux, 10, '#7d5239', 1);
      line(ux + 2, 20, ux + 3, 13, '#5c3c29', 1);
      rect(ux - 3, 11, 1, 2, '#ff7d38');
      rect(ux, 9, 1, 2, '#ffd466');
      rect(ux, 9, 1, 1, '#fff5cc');
      rect(ux + 3, 12, 1, 2, '#ff6e2b');
    }
  });

  // Khmer glazed terracotta offering jar brimming with tall pink lotus stems & leaves
  const lotusOfferingJar = prop(24, 28, [12, 8], g => {
    const { rect, poly, oval, line, shadow, ink } = g;
    shadow(12, 24, 9, 3);

    // Rounded brown-glazed Khmer stoneware jar
    oval(12, 19, 7, 6, ink);
    oval(12, 19, 6, 5, '#6e453b');
    rect(7, 16, 4, 5, '#9e6854');
    rect(14, 17, 4, 5, '#3d2526');
    // Subtle carved shoulder collar & rolled mouth rim
    oval(12, 14, 5, 2, ink);
    oval(12, 14, 4, 1, '#85583c');
    rect(8, 13, 3, 1, '#cf996b');
    // Emerald lily stems & broad saucer leaf poking above rim
    line(11, 13, 8, 6, '#335236', 1);
    line(13, 13, 16, 7, '#293b29', 1);
    line(12, 13, 12, 4, '#4c7046', 1);
    oval(7, 10, 4, 2, '#2f5434');
    oval(7, 9, 3, 1, '#72995d');
    // Unfolding pink lotus buds catching morning gold
    poly([[10, 6], [12, 1], [14, 6]], '#d95b8b', ink);
    rect(11, 3, 1, 2, '#ffb0cd');
    poly([[14, 9], [16, 5], [18, 9]], '#c24676', ink);
    rect(15, 6, 1, 2, '#ff9ec2');
  });

  // Wider crouched 3/4 weathered sandstone Khmer guardian lion (singha) on low lotus plinth
  const singhaBollard = prop(38, 34, [26, 10], g => {
    const { rect, poly, oval, line, shadow, ink } = g;
    shadow(19, 30, 15, 3);

    // Wide low carved Khmer lotus-petal plinth
    poly([[3, 30], [5, 25], [33, 25], [35, 30]], '#73655e', ink);
    rect(6, 26, 11, 3, '#c7a480');
    rect(22, 26, 11, 3, '#473c46');
    rect(11, 27, 3, 1, '#4f434a');
    rect(18, 27, 4, 1, '#5e5054');
    rect(26, 27, 3, 1, '#362d38');
    // Subtle moss creeping over plinth corners
    rect(4, 28, 4, 2, '#335236');
    rect(5, 27, 2, 1, '#72995d');
    rect(30, 28, 4, 2, '#293b29');

    // Crouched muscular rear haunches (left-back 3/4 angle)
    poly([[6, 25], [7, 15], [17, 14], [19, 25]], '#806e64', ink);
    rect(8, 16, 4, 8, '#b89472');
    rect(13, 17, 4, 7, '#54474e');
    // Curled stone tail tucked cleanly over rear flank
    line(7, 23, 5, 16, '#9c8369', 2);
    rect(5, 15, 2, 2, '#c7a480');
    // Rear crouched paw on plinth
    rect(7, 23, 5, 2, '#695854');

    // Broad muscular chest & shoulders thrust forward right
    poly([[14, 25], [15, 13], [27, 13], [29, 22], [25, 25]], '#947e6c', ink);
    rect(15, 14, 5, 10, '#cfab82');
    rect(22, 14, 5, 8, '#594b52');
    // Heavy crouched forelegs & planted stone paws
    poly([[18, 25], [18, 19], [23, 19], [24, 25]], '#9c8369', ink);
    rect(19, 20, 2, 4, '#d9b589');
    rect(19, 24, 5, 2, '#73655e');
    rect(19, 24, 3, 1, '#cfab82');
    poly([[26, 25], [25, 19], [30, 19], [32, 25]], '#6e5e59', ink);
    rect(27, 20, 2, 4, '#8f7968');
    rect(27, 24, 5, 2, '#473c46');

    // Sculpted wide Khmer lion mane ruff with spiral stone curl notches
    poly([[15, 16], [14, 9], [19, 5], [27, 5], [31, 9], [29, 17]], '#8c7666', ink);
    rect(16, 7, 6, 8, '#cfa97f');
    rect(24, 7, 5, 8, '#54474e');
    // Spiral mane collar ridges
    rect(15, 11, 2, 2, '#59484d');
    rect(17, 14, 2, 2, '#59484d');
    rect(21, 15, 2, 2, '#473c46');
    rect(27, 12, 2, 2, '#3b303c');
    // Broad squared guardian lion snout, brow & weathered open jaw
    poly([[21, 14], [21, 8], [30, 9], [32, 14], [27, 16]], '#9c8369', ink);
    rect(22, 9, 4, 4, '#e0ba8d');
    rect(27, 10, 3, 3, '#635356');
    rect(23, 10, 2, 1, '#26202e');
    rect(28, 10, 2, 1, '#26202e');
    rect(25, 13, 6, 2, '#362b38');
    rect(26, 13, 4, 1, '#c9a17b');
    // Low rounded Khmer ears & soft moss cap along mane crown
    rect(18, 4, 3, 2, '#8c7666');
    rect(25, 4, 3, 2, '#54474e');
    rect(19, 5, 4, 2, '#335236');
    rect(20, 5, 2, 1, '#72995d');
  });

  // Low carved dark-teak & sandstone heritage marker bearing a golden Khmer five-lotus emblem
  const heritagePlaque = prop(44, 36, [20, 10], g => {
    const { rect, poly, line, shadow, ink } = g;
    shadow(22, 32, 16, 3);

    // Mossy stone anchor sockets
    rect(9, 28, 7, 5, ink);
    rect(10, 29, 5, 3, '#8f8479');
    rect(10, 29, 2, 3, '#c9a17b');
    rect(28, 28, 7, 5, ink);
    rect(29, 29, 5, 3, '#544a54');
    // Twin angled dark-teak timber posts
    line(12, 29, 13, 9, '#4d3226', 3);
    line(31, 29, 30, 9, '#291a16', 3);
    rect(12, 11, 1, 17, '#85583c');

    // Slanted dark-teak heritage plaque housing with bronze corner pins
    poly([[4, 21], [6, 5], [38, 5], [40, 21]], '#4d3226', ink);
    rect(6, 6, 32, 1, '#9e6854');
    rect(7, 8, 30, 11, '#241c24');
    rect(8, 9, 28, 9, '#2e242e');
    // Corner bronze rivets
    rect(8, 9, 1, 1, '#d99e43');
    rect(35, 9, 1, 1, '#d99e43');
    rect(8, 17, 1, 1, '#d99e43');
    rect(35, 17, 1, 1, '#d99e43');

    // Delicate golden carved Angkor five-lotus temple emblem (zero external font needed)
    rect(11, 14, 14, 1, '#d99e43');
    rect(12, 12, 2, 2, '#d99e43');
    rect(15, 11, 2, 3, '#ffd77a');
    rect(17, 9, 2, 5, '#ffecc9');
    rect(19, 11, 2, 3, '#ffd77a');
    rect(22, 12, 2, 2, '#d99e43');
    // Subtle inscribed horizontal stone rules beside emblem
    rect(27, 11, 6, 1, '#c9a17b');
    rect(27, 13, 7, 1, '#9c8369');
    rect(27, 15, 5, 1, '#9c8369');
    // Tiny moss lip along bottom edge of timber
    rect(10, 31, 3, 2, '#4c7046');
    rect(32, 30, 3, 2, '#293b29');
  });

  // Sharper carved Khmer lotus-frieze sandstone ashlar block tucked on grassy verge
  const sandstoneBlockA = prop(44, 24, [28, 10], g => {
    const { rect, poly, line, shadow, ink } = g;
    shadow(22, 20, 18, 3);

    // Dressed bevelled sandstone lintel block with sharp architectural corners
    poly([[4, 20], [4, 11], [31, 9], [37, 13], [36, 20]], '#8c7968', ink);
    // Warm sunlit upper chamfered bevel plane
    poly([[4, 11], [31, 9], [32, 12], [5, 14]], '#e0b787', ink);
    // Vertical side face in cool plum shadow
    poly([[31, 9], [37, 13], [36, 20], [31, 20]], '#4f434e', ink);
    // Stepped lower & upper cornice moldings
    rect(5, 14, 26, 2, '#c9a17b');
    rect(5, 19, 26, 1, '#544a54');
    // Crisp carved repeating Khmer lotus-petal frieze pockets
    for (let px = 7; px <= 27; px += 5) {
      rect(px, 16, 3, 2, '#3d333d');
      rect(px + 1, 16, 1, 1, '#c9a17b');
    }
    // Weathered vertical masonry seam & lichen patches
    line(19, 10, 18, 19, '#2e2633', 1);
    rect(8, 9, 9, 2, '#335236');
    rect(9, 9, 5, 1, '#72995d');
    rect(23, 10, 5, 2, '#293b29');
    rect(5, 18, 4, 2, '#4c7046');
    // Arching emerald fern fronds emerging cleanly at right verge corner
    line(34, 19, 41, 12, '#335236', 1);
    line(35, 19, 42, 16, '#4c7046', 1);
    line(33, 19, 37, 8, '#72995d', 1);
    rect(38, 9, 2, 1, '#a8cc7a');
    rect(40, 14, 2, 1, '#73a35b');
  });

  // Layered tumbled mossy laterite & sandstone ruin blocks near the Ta Prohm Banyan corner
  const sandstoneBlockB = prop(46, 26, [30, 10], g => {
    const { rect, poly, line, shadow, ink } = g;
    shadow(23, 22, 19, 4);

    // Rear taller laterite block draped in creeping moss & thin root tendril
    poly([[14, 21], [15, 7], [37, 6], [40, 14], [39, 21]], '#6e453b', ink);
    rect(16, 8, 9, 12, '#9e6854');
    rect(29, 8, 9, 12, '#3d2526');
    poly([[15, 7], [37, 6], [38, 9], [16, 10]], '#c99474', ink);
    // Front smaller canted sandstone lintel chunk
    poly([[5, 22], [7, 13], [26, 14], [25, 22]], '#8f8479', ink);
    rect(7, 14, 8, 7, '#d9b589');
    rect(19, 15, 6, 6, '#544a54');
    rect(10, 17, 5, 2, '#59484d');
    // Pale grey-tan silk-cotton rootlet curving over rear corner
    line(33, 6, 31, 13, '#b8a99e', 2);
    line(31, 13, 34, 21, '#8c7e76', 2);
    line(32, 7, 30, 13, '#e3d5c8', 1);
    // Lush emerald moss cushions & corner fern spray
    rect(16, 6, 11, 2, '#335236');
    rect(18, 6, 5, 1, '#a2c27e');
    rect(9, 12, 7, 2, '#4c7046');
    rect(6, 20, 4, 2, '#293b29');
    line(38, 21, 44, 15, '#4c7046', 1);
    line(37, 21, 42, 11, '#73a35b', 1);
    rect(41, 11, 2, 1, '#a8cc7a');
  });

  PC.WorldLayout.defineProps(world, {
    incenseShrine,
    lotusOfferingJar,
    singhaBollard,
    heritagePlaque,
    sandstoneBlockA,
    sandstoneBlockB
  });

  // --- 2. Articulated Hero Entities via PixelCity.ActorKit (Strict Zero-GC) ---

  // Hoisted constant palettes (zero allocations inside update/render loops)
  const TEAK_DARK = '#291a16';
  const TEAK_BASE = '#4d3226';
  const TEAK_LIT = '#9e6742';
  const TEAK_SUN = '#e3a86b';
  const GOLD_FINIAL = '#e3ad4f';
  const GOLD_HI = '#ffe296';

  const OAR_WOOD = '#6e4933';
  const OAR_LIT = '#b07b54';
  const HAT_STRAW = '#deb466';
  const HAT_SUN = '#ffe19c';
  const HAT_SHADE = '#9e7438';
  const ROW_TUNIC = '#2b3654';
  const ROW_TUNIC_HI = '#475982';
  const ROW_SCARF = '#b8353c';
  const ROW_SKIN = '#cf9366';

  const BASKET_DARK = '#664324';
  const BASKET_MID = '#a37544';
  const BASKET_HI = '#d4a363';
  const PAD_DARK = '#234530';
  const PAD_LIT = '#4d805b';
  const LOTUS_DARK = '#992c5c';
  const LOTUS_MID = '#de5b8d';
  const LOTUS_HI = '#ffb3cf';

  const EGRET_WHITE = '#f0f4fa';
  const EGRET_DAWN = '#ffe8d4';
  const EGRET_SHADE = '#aeb8d4';
  const EGRET_LEG = '#2d3447';
  const EGRET_FOOT = '#c9a64d';
  const EGRET_BEAK = '#f0b848';
  const EGRET_BEAK_SHADE = '#ab7826';
  const EGRET_EYE = '#1d192b';

  // Read optional director dawn factor cleanly without assuming fixed schema
  function readDawnFactor() {
    const ds = world._directorState;
    if (!ds) return 0.5;
    if (typeof ds.dawn === 'number') return ds.dawn;
    if (typeof ds.sunbeam === 'number') return ds.sunbeam;
    if (typeof ds.glow === 'number') return ds.glow;
    if (typeof ds.dusk === 'number') return 1 - Math.max(0, Math.min(1, ds.dusk));
    return 0.5;
  }

  // Integer scanline triangle helper for crisp upturned Khmer prow & lotus blooms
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

  // Crisp traditional carved dark-teak Khmer lotus skiff on 76x46 outline surface (keel waterline at sy=36)
  function drawKhmerLotusSkiff(sctx, ent, R) {
    const st = ent.state;
    const dir = st.dir >= 0 ? 1 : -1;
    const oarPhase = st.time * 2.15;
    const oarSweep = Math.round(Math.sin(oarPhase) * 6);
    const oarDip = Math.round(Math.cos(oarPhase) * 2.5);
    const headBob = Math.round(Math.sin(oarPhase) * 0.8);
    const dawn = readDawnFactor();
    const gunwaleRim = dawn > 0.35 ? TEAK_SUN : TEAK_LIT;

    sctx.save();
    sctx.translate(38, 36);
    sctx.scale(dir, 1);

    // Oarsman seated aft-center (traditional conical bamboo hat, indigo tunic, crimson krama scarf)
    const ox = -10;
    const oy = -15 + headBob;
    // Indigo tunic torso leaning subtly with oar stroke
    const lean = Math.round(Math.sin(oarPhase) * 1.1);
    R.drawTaperedCapsule(sctx, ox - 2, -6, ox + lean, oy + 2, 4.1, 3.4, ROW_TUNIC);
    sctx.fillStyle = ROW_TUNIC_HI;
    sctx.fillRect(ox - 4 + lean, oy + 1, 2, 6);
    // Crimson Khmer krama scarf draped around neck
    sctx.fillStyle = ROW_SCARF;
    sctx.fillRect(ox - 3 + lean, oy, 7, 2);
    sctx.fillRect(ox - 4 + lean, oy + 2, 2, 2);
    // Warm skin face & reaching arms gripping carved wooden paddle
    R.fillDisc(sctx, ox + lean, oy - 2, 2.5, ROW_SKIN);
    R.drawLine1px(sctx, ox + 1 + lean, oy + 2, ox + 7 + Math.floor(oarSweep * 0.4), oy + 5, ROW_SKIN);
    // Woven bamboo conical hat (ngop / Khmer sun hat) with golden dawn sheen
    fillTri(sctx, ox - 8 + lean, oy - 4, ox + lean, oy - 11, ox + 8 + lean, oy - 4, HAT_STRAW);
    fillTri(sctx, ox - 7 + lean, oy - 4, ox + lean, oy - 10, ox + lean, oy - 4, HAT_SUN);
    fillTri(sctx, ox + lean, oy - 10, ox + 7 + lean, oy - 4, ox + 2 + lean, oy - 4, HAT_SHADE);

    // Woven bamboo lotus harvest basket resting forward amidships overflowing with pink blossoms
    sctx.fillStyle = BASKET_DARK;
    sctx.fillRect(4, -12, 13, 6);
    sctx.fillStyle = BASKET_MID;
    sctx.fillRect(5, -11, 11, 5);
    sctx.fillStyle = BASKET_HI;
    sctx.fillRect(5, -11, 11, 1);
    sctx.fillRect(7, -9, 1, 2);
    sctx.fillRect(10, -9, 1, 2);
    sctx.fillRect(13, -9, 1, 2);
    // Folded emerald lotus leaves & piled pink lotus buds
    sctx.fillStyle = PAD_DARK;
    sctx.fillRect(4, -14, 13, 3);
    sctx.fillStyle = PAD_LIT;
    sctx.fillRect(5, -14, 8, 2);
    fillTri(sctx, 5, -14, 7, -19, 9, -14, LOTUS_MID);
    sctx.fillStyle = LOTUS_HI;
    sctx.fillRect(6, -17, 1, 2);
    fillTri(sctx, 9, -14, 11, -20, 14, -14, LOTUS_MID);
    sctx.fillStyle = LOTUS_HI;
    sctx.fillRect(10, -18, 2, 2);
    fillTri(sctx, 13, -14, 15, -18, 17, -14, LOTUS_DARK);
    sctx.fillStyle = LOTUS_HI;
    sctx.fillRect(14, -17, 1, 1);

    // Carved dark-teak dugout Khmer hull with gracefully upturned bow & stern
    R.drawTaperedCapsule(sctx, -20, -3, 20, -3, 3.8, 3.8, TEAK_BASE);
    // Swept carved upturned bow (right) rising gracefully like a Khmer river serpent finial
    fillTri(sctx, 17, -7, 32, -16, 23, -1, TEAK_BASE);
    fillTri(sctx, 25, -12, 33, -18, 30, -10, GOLD_FINIAL);
    sctx.fillStyle = GOLD_HI;
    sctx.fillRect(31, -17, 2, 2);
    // Swept carved stern (left) rising slightly lower
    fillTri(sctx, -31, -14, -17, -7, -23, -1, TEAK_DARK);
    fillTri(sctx, -32, -16, -26, -11, -29, -8, GOLD_FINIAL);
    // Shaded waterline band anchoring hull tightly into moat
    sctx.fillStyle = TEAK_DARK;
    sctx.fillRect(-23, -2, 46, 2);
    // Sunlit teak upper sheer plank & dawn rim highlight
    R.drawLine1px(sctx, -28, -11, -20, -6, gunwaleRim);
    R.drawLine1px(sctx, -20, -6, 20, -6, gunwaleRim);
    R.drawLine1px(sctx, 20, -6, 29, -13, gunwaleRim);
    sctx.fillStyle = TEAK_LIT;
    sctx.fillRect(-19, -5, 22, 2);

    // Carved wooden oar angled cleanly diagonally backward (never straight vertical)
    const oarBack = Math.round(Math.sin(oarPhase) * 3.5);
    const gripX = ox + 5;
    const gripY = oy + 5;
    const bladeX = -26 + oarBack;
    const bladeY = 1 + Math.max(0, oarDip);
    R.drawLine1px(sctx, gripX, gripY, bladeX, bladeY, OAR_WOOD);
    R.drawLine1px(sctx, gripX, gripY - 1, bladeX, bladeY - 1, OAR_LIT);
    // Slanted flat wooden paddle blade trailing aft into moat surface
    fillTri(sctx, bladeX + 4, bladeY - 3, bladeX - 2, bladeY + 1, bladeX + 2, bladeY + 2, OAR_WOOD);
    sctx.fillStyle = OAR_LIT;
    sctx.fillRect(bladeX, bladeY - 1, 2, 1);

    sctx.restore();
  }

  // Authentic ~22px-tall snowy wading white egret on 30x32 outline surface (feet at sy=28)
  function drawWadingEgret(sctx, ent, R) {
    const st = ent.state;
    const dir = st.dir >= 0 ? 1 : -1;
    const dip = st.dip;
    const rearLift = Math.round(Math.max(0, Math.sin(st.time * 0.9)) * 1.1 * (1 - dip));
    const headShiftX = Math.round(dip * 4);
    const headShiftY = Math.round(dip * 10);
    const plumeSway = Math.round(Math.sin(st.time * 2.3) * 0.6);
    const dawn = readDawnFactor();
    const chestRim = dawn > 0.35 ? EGRET_DAWN : EGRET_WHITE;

    sctx.save();
    sctx.translate(15, 28);
    sctx.scale(dir, 1);

    // Delicate slim charcoal wading legs anchored at shallow-water ankles
    const fx = -2;
    const fy = -rearLift;
    R.drawLine1px(sctx, -1, -8, fx, -4, EGRET_LEG);
    R.drawLine1px(sctx, fx, -4, fx, fy, EGRET_LEG);
    sctx.fillStyle = EGRET_FOOT;
    sctx.fillRect(fx, fy - 1, 2, 1);

    R.drawLine1px(sctx, 1, -8, 2, -4, EGRET_LEG);
    R.drawLine1px(sctx, 2, -4, 1, 0, EGRET_LEG);
    sctx.fillStyle = EGRET_FOOT;
    sctx.fillRect(1, -1, 2, 1);

    // Compact snowy egret body (~11px long) pitched gently forward when dipping
    const pitchY = Math.round(dip * 1.6);
    R.drawTaperedCapsule(sctx, -5, -9 - pitchY, 2, -12 + pitchY, 1.8, 2.4, EGRET_WHITE);
    R.drawLine1px(sctx, -4, -8 - pitchY, 1, -10 + pitchY, EGRET_SHADE);
    R.drawLine1px(sctx, -4, -10 - pitchY, 2, -13 + pitchY, chestRim);
    // Subtle folded tail & wing tip
    fillTri(sctx, -7, -8 - pitchY, -2, -11 - pitchY, -2, -8 - pitchY, EGRET_SHADE);

    // Slender curved S-neck rising to ~20-22px total silhouette height
    const nx1 = 3 + Math.round(dip * 2);
    const ny1 = -16 + Math.round(dip * 5);
    const hx = 4 + headShiftX;
    const hy = -20 + headShiftY;
    R.drawTaperedCapsule(sctx, 2, -12 + pitchY, nx1, ny1, 1.2, 0.9, EGRET_WHITE);
    R.drawTaperedCapsule(sctx, nx1, ny1, hx, hy, 0.9, 0.9, EGRET_WHITE);
    R.drawLine1px(sctx, 3, -13 + pitchY, hx + 1, hy, chestRim);

    // Crisp petite head, tiny nape plume, eye & golden dagger bill
    R.fillDisc(sctx, hx, hy, 1.3, EGRET_WHITE);
    sctx.fillStyle = EGRET_SHADE;
    sctx.fillRect(hx - 3 + plumeSway, hy - 1, 2, 1);
    const bx = hx + 4 - Math.round(dip * 1);
    const by = hy + Math.round(dip * 4);
    R.drawLine1px(sctx, hx + 1, hy, bx, by, EGRET_BEAK);
    sctx.fillStyle = EGRET_BEAK_SHADE;
    sctx.fillRect(hx + 2, hy + 1, 1, 1);
    sctx.fillStyle = EGRET_EYE;
    sctx.fillRect(hx, hy - 1, 1, 1);

    sctx.restore();
  }

  world.createEntities = function () {
    // Reset shared live state cleanly on every world activation / switch
    const sp = (world.config.placements || []).find(entry => entry[0] === 'incenseShrine');
    angkorState.shrinePos.x = sp ? sp[1] : 935;
    angkorState.shrinePos.y = sp ? sp[2] - 20 : 598;
    angkorState.skiffX = 930;
    angkorState.skiffY = 482;
    angkorState.skiffDir = 1;
    angkorState.skiffBob = 0;
    angkorState.egretX = 730;
    angkorState.egretY = 556;
    angkorState.egretDir = 1;
    angkorState.egretDip = 0;

    const skiffState = { x: 930, y: 482, dir: 1, bob: 0, time: 0 };
    const egretState = { x: 730, y: 556, dir: 1, dip: 0, time: 0 };

    // 1. Carved wooden Khmer lotus skiff gliding across calm east lotus moat (x=890..1050, y=482)
    const skiff = createArticulatedEntity({
      id: 'khmer_lotus_skiff',
      x: skiffState.x,
      y: skiffState.y,
      z: 0,
      yBaseOffset: 0,
      manualYBase: true,
      state: skiffState,
      surfaceWidth: 76,
      surfaceHeight: 46,
      offsetX: -38,
      offsetY: -36,
      outlineRgb: [29, 25, 43],
      update(ent, _dt, elapsed) {
        const loopSec = 42.0;
        const legSec = 18.0;
        const pauseSec = 3.0;
        // Phase-shift by 4.5s so t=0..6s glides across open rose-emerald water (x=930..983)
        const shift = (elapsed + 4.5) % loopSec;
        skiffState.time = elapsed;

        if (shift < legSec) {
          skiffState.x = 890 + (shift / legSec) * 160;
          skiffState.dir = 1;
        } else if (shift < legSec + pauseSec) {
          skiffState.x = 1050;
          skiffState.dir = 1;
        } else if (shift < legSec * 2 + pauseSec) {
          skiffState.x = 1050 - ((shift - legSec - pauseSec) / legSec) * 160;
          skiffState.dir = -1;
        } else {
          skiffState.x = 890;
          skiffState.dir = -1;
        }

        const bob = Math.round(Math.sin(elapsed * 1.9) * 1.0);
        skiffState.bob = bob;
        skiffState.y = 482 + bob;
        ent.x = skiffState.x;
        ent.y = skiffState.y;
        ent.yBase = 482;

        // Publish exact live skiff coordinates for effects.js water wake & ripples
        angkorState.skiffX = skiffState.x;
        angkorState.skiffY = skiffState.y;
        angkorState.skiffDir = skiffState.dir;
        angkorState.skiffBob = bob;
      },
      renderShadow(ctx, ent, R) {
        const cx = Math.round(ent.x);
        const dir = ent.state.dir >= 0 ? 1 : -1;
        const t = ent.state.time;
        // Crisp darker keel contact shadow anchoring wooden hull directly into calm moat water
        ctx.globalAlpha = 0.56;
        R.fillEllipse(ctx, cx, 482, 26, 2, '#100e1b');
        ctx.globalAlpha = 0.34;
        ctx.fillStyle = '#1b141e';
        ctx.fillRect(cx - 22, 483, 44, 2);
        // Broken horizontal rippled hull, lotus basket & oarsman reflection below keel
        ctx.globalAlpha = 0.30;
        for (let r = 0; r < 8; r++) {
          const ry = 485 + r * 2;
          const sway = Math.round(Math.sin(t * 2.2 + r * 0.9) * (1 + r * 0.14));
          if (r === 0) {
            ctx.fillStyle = '#241714';
            ctx.fillRect(cx - 21 + sway, ry, 42, 1);
          } else if (r <= 2) {
            ctx.fillStyle = '#5c3726';
            ctx.fillRect(cx - 17 + sway, ry, 34, 1);
            ctx.fillStyle = '#d95b8b';
            ctx.fillRect(cx + dir * 6 - 3 + sway, ry + 1, 7, 1);
          } else {
            const halfW = Math.max(2, 11 - r);
            ctx.fillStyle = r % 2 === 0 ? '#deb466' : '#4a435c';
            ctx.fillRect(cx - dir * 10 - halfW + sway, ry, halfW * 2, 1);
          }
        }
        ctx.globalAlpha = 1;
      },
      renderOnSurface(sctx, ent, R) {
        drawKhmerLotusSkiff(sctx, ent, R);
      }
    });

    // 2. Wading white egret (~22px tall) stalking shallow emergent reeds at (x=721..739, y=556)
    const egret = createArticulatedEntity({
      id: 'wading_white_egret',
      x: egretState.x,
      y: egretState.y,
      z: 0,
      yBaseOffset: 0,
      manualYBase: true,
      state: egretState,
      surfaceWidth: 30,
      surfaceHeight: 32,
      offsetX: -15,
      offsetY: -28,
      outlineRgb: [24, 24, 40],
      update(ent, _dt, elapsed) {
        egretState.time = elapsed;
        // Slow serene patrol shift in shallow emergent reed bank (north of bank edge y~564)
        const pace = Math.sin(elapsed * 0.16);
        const nextX = 730 + pace * 9;
        egretState.dir = Math.cos(elapsed * 0.16) >= 0 ? 1 : -1;
        egretState.x = nextX;
        egretState.y = 556;
        // Occasional calm head-dip fishing gesture toward moat surface
        const wave = Math.sin(elapsed * 0.68 - 0.8);
        egretState.dip = wave > 0 ? Math.pow(wave, 6) : 0;

        ent.x = egretState.x;
        ent.y = 556;
        ent.yBase = 556;

        angkorState.egretX = egretState.x;
        angkorState.egretY = 556;
        angkorState.egretDir = egretState.dir;
        angkorState.egretDip = egretState.dip;
      },
      renderShadow(ctx, ent, R) {
        const cx = Math.round(ent.x);
        const dir = ent.state.dir >= 0 ? 1 : -1;
        const dip = ent.state.dip;
        const pulse = Math.round(Math.sin(ent.state.time * 2.1) * 1);
        // Subtle ankle-level concentric ripple rings anchoring feet in shallow water
        ctx.globalAlpha = 0.28;
        R.fillEllipse(ctx, cx, 556, 6, 2, '#182033');
        ctx.globalAlpha = 0.24;
        ctx.fillStyle = '#c9d7ed';
        ctx.fillRect(cx - 7 - pulse, 556, 2, 1);
        ctx.fillRect(cx + 6 + pulse, 556, 2, 1);
        ctx.fillRect(cx - 4, 558, 9, 1);
        // Dark slender leg reflections tapering directly under ankles
        ctx.globalAlpha = 0.34;
        ctx.fillStyle = '#242b3d';
        ctx.fillRect(cx - 2, 557, 1, 4);
        ctx.fillRect(cx + 1, 557, 1, 5);
        ctx.globalAlpha = 0.18;
        ctx.fillStyle = '#e0e9f7';
        ctx.fillRect(cx - 3, 560, 7, 1);
        // Subtle expanding ripple ring when beak dips close to shallow water
        if (dip > 0.45) {
          const rx = Math.round(3 + (dip - 0.45) * 10);
          ctx.globalAlpha = 0.32 * (1 - (dip - 0.45));
          R.fillEllipse(ctx, cx + dir * 9, 556, rx, 1, '#ffe8c4');
        }
        ctx.globalAlpha = 1;
      },
      renderOnSurface(sctx, ent, R) {
        drawWadingEgret(sctx, ent, R);
      }
    });

    return [skiff, egret];
  };
})(window);
