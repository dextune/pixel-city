/* ==========================================================================
   World Pack: Petra, Jordan — sprites.js
   - 6 bespoke Nabataean & Bedouin props via StreetKit + WorldLayout.defineProps:
     sandstoneBrazier, amphoraCluster, nabataeanAltar, bedouinSaddle,
     siqCairn, trailSignpost
   - world.createEntities powered by PixelCity.ActorKit:
     1) camel_caravan_1 & camel_caravan_2: Articulated pacing Bedouin
        dromedary camels (64x52) along isolated sandy lane y=578, x=382..858
     2) resting_camel: Kneeling cream-sand dromedary at (320, 588) with
        gentle breathing & lazy head-turn animation
     3) canyon_swift_1..3: Delicate 1px direct-draw desert swifts gliding
        through upper Siq sky above the rock brow (x=465..815, y=22..64)
   All per-frame rendering is strictly Zero-GC using integer PixelRaster.
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const world = PC.Worlds.petra;
  const { prop } = PC.StreetKit;
  const { createArticulatedEntity } = PC.ActorKit;

  // --- 1. Bespoke Petra Heritage & Bedouin Props ---

  // Nabataean stepped crowstep incense altar with carved betyl niche
  const nabataeanAltar = prop(38, 44, [28, 12], g => {
    const { rect, poly, oval, shadow, ink } = g;
    shadow(19, 38, 15, 4);
    // Stepped sandstone plinth
    poly([[4, 38], [6, 31], [32, 31], [34, 38]], '#8f4d3e', ink);
    rect(6, 32, 26, 2, '#d99374');
    rect(7, 35, 24, 2, '#69342a');
    // Main carved altar body
    poly([[8, 31], [9, 13], [29, 13], [30, 31]], '#b86d55', ink);
    rect(10, 14, 7, 16, '#cf8468');
    rect(23, 14, 6, 16, '#87483b');
    // Recessed betyl stele panel & diamond rosette
    rect(13, 16, 12, 13, '#4f2923');
    rect(15, 18, 8, 9, '#a35d49');
    rect(17, 21, 4, 3, '#e0a07d');
    rect(18, 20, 2, 5, '#e0a07d');
    rect(14, 28, 10, 1, '#e8b28e');
    // Characteristic Nabataean crowstep merlon horns crowning top corners
    rect(6, 11, 26, 3, ink);
    rect(7, 12, 24, 1, '#e6aa87');
    poly([[6, 12], [6, 5], [10, 5], [10, 8], [13, 8], [13, 12]], '#c97e61', ink);
    rect(7, 6, 2, 5, '#edb593');
    poly([[32, 12], [32, 5], [28, 5], [28, 8], [25, 8], [25, 12]], '#9e5645', ink);
    rect(26, 9, 2, 2, '#d49070');
    // Shallow bronze incense bowl & glowing frankincense ember
    oval(19, 11, 5, 2, '#6e4526');
    oval(19, 10, 4, 1, '#c98842');
    rect(18, 8, 2, 2, '#ffae4a');
    rect(18, 7, 1, 1, '#fff2bd');
  });

  // Hammered brass tripod brazier with warm ember flame
  const sandstoneBrazier = prop(28, 44, [18, 10], g => {
    const { rect, poly, oval, line, shadow, ink } = g;
    shadow(14, 40, 10, 3);
    // Low carved sandstone ring base
    oval(14, 39, 9, 3, '#784438');
    oval(14, 38, 8, 2, '#ba7257');
    // Three crossed forged-bronze tripod legs
    line(14, 21, 6, 39, '#2b1b16', 3);
    line(14, 21, 22, 39, '#2b1b16', 3);
    line(14, 20, 14, 40, '#2b1b16', 2);
    line(14, 22, 7, 38, '#7a5232', 1);
    line(14, 22, 21, 38, '#b57b42', 1);
    // Riveted central collar band
    rect(9, 27, 10, 3, ink);
    rect(10, 28, 8, 1, '#d99a4e');
    // Fluted hammered brass fire bowl
    poly([[4, 15], [24, 15], [20, 23], [8, 23]], '#8c572b', ink);
    rect(6, 16, 16, 2, '#e8b361');
    rect(8, 18, 4, 4, '#c98842');
    rect(16, 18, 3, 4, '#5e381c');
    oval(14, 15, 10, 3, '#3b2019');
    // Charred embers & layered crisp pixel flame
    rect(8, 13, 12, 3, '#542219');
    rect(9, 11, 10, 4, '#d94c24');
    rect(11, 8, 6, 6, '#ff8e38');
    rect(12, 5, 4, 6, '#ffd257');
    rect(13, 4, 2, 3, '#fff6cc');
    rect(16, 3, 1, 2, '#ffc954');
  });

  // Ancient terracotta Nabataean water amphora cluster
  const amphoraCluster = prop(36, 34, [26, 10], g => {
    const { rect, poly, oval, line, shadow, ink } = g;
    shadow(18, 28, 15, 4);
    // Tall slender left amphora with arched handles
    oval(11, 20, 6, 8, '#733728');
    oval(11, 20, 5, 7, '#bd6b4b');
    rect(8, 15, 2, 8, '#e39f7d');
    rect(9, 7, 4, 6, ink);
    rect(10, 8, 2, 5, '#c97856');
    rect(8, 6, 6, 2, '#8a4332');
    line(8, 9, 6, 15, '#59291f', 2);
    line(14, 9, 16, 15, '#59291f', 2);
    // Ribs on amphora belly
    rect(7, 18, 8, 1, '#944a36');
    rect(7, 22, 8, 1, '#944a36');
    // Plump central rose-clay water jug
    oval(22, 22, 7, 6, ink);
    oval(22, 22, 6, 5, '#c97854');
    oval(20, 20, 3, 2, '#edb690');
    rect(19, 12, 6, 5, ink);
    rect(20, 13, 4, 4, '#b86646');
    rect(18, 11, 8, 2, '#e3a684');
    rect(20, 12, 4, 1, '#3b1c17');
    // Woven hemp neck cord
    rect(19, 16, 6, 1, '#d9bd8c');
    // Small tilted buff clay pitcher on right
    poly([[26, 28], [28, 20], [33, 20], [34, 28]], '#bfa07d', ink);
    rect(29, 21, 2, 6, '#e6cba8');
    rect(29, 18, 3, 2, '#8a6b4f');
    rect(32, 21, 2, 4, '#73543b');
  });

  // Asymmetric 3/4 side silhouette of a wooden Bedouin shaddad camel saddle
  const bedouinSaddle = prop(36, 28, [26, 10], g => {
    const { rect, poly, line, shadow, ink } = g;
    shadow(18, 24, 15, 3);
    // Slanted wooden side ribs grounding the saddle on sand
    line(8, 23, 12, 13, '#4f2f1c', 3);
    line(25, 23, 21, 13, '#4f2f1c', 3);
    line(9, 22, 12, 14, '#7d5030', 1);
    line(24, 22, 21, 14, '#7d5030', 1);
    line(11, 20, 22, 20, '#3d2419', 2);
    // Compact asymmetric draped wool saddlebag slung along near-left flank
    poly([[5, 23], [7, 13], [16, 12], [17, 23]], '#8c2228', ink);
    rect(8, 14, 7, 7, '#a62d34');
    rect(7, 16, 8, 2, '#2d4575');
    rect(8, 19, 7, 1, '#e0a94c');
    rect(7, 23, 1, 2, '#ede3d2');
    rect(11, 23, 1, 2, '#ede3d2');
    rect(14, 23, 1, 2, '#ede3d2');
    // Rear curved wooden cantle horn (left side)
    poly([[9, 13], [8, 7], [11, 5], [13, 6], [12, 12]], '#5c351e', ink);
    rect(10, 6, 2, 5, '#9e653a');
    // Concave weathered leather seat dipping between pommel horns
    poly([[11, 12], [16, 15], [22, 13], [22, 16], [16, 18], [11, 15]], '#6b3e22', ink);
    line(12, 13, 16, 15, '#ab7446', 1);
    line(16, 15, 21, 13, '#ab7446', 1);
    // Taller curved front cedar pommel horn sweeping right
    poly([[21, 13], [22, 5], [25, 3], [27, 4], [25, 13]], '#5c351e', ink);
    rect(23, 5, 2, 7, '#b87d4b');
    // Short braided leather cinch & brass buckle hanging on right rib
    rect(21, 16, 3, 5, '#3d2419');
    rect(22, 18, 1, 2, '#f0be52');
  });

  // Asymmetrically stacked rounded desert sandstone cairn (organic ochre/tan stones)
  const siqCairn = prop(32, 34, [20, 10], g => {
    const { rect, oval, shadow, ink } = g;
    shadow(16, 30, 13, 3);
    // Broad rounded base boulder shifted slightly left
    oval(14, 26, 10, 5, ink);
    oval(14, 26, 9, 4, '#6e4e3d');
    oval(13, 25, 7, 2, '#a37b5b');
    oval(11, 24, 3, 1, '#c9a37d');
    // Smaller weathered partner stone tucked right at base
    oval(24, 27, 5, 4, ink);
    oval(24, 27, 4, 3, '#7d5944');
    oval(23, 26, 2, 1, '#bd946f');
    // Mid rounded stone offset slightly right
    oval(17, 20, 7, 4, ink);
    oval(17, 20, 6, 3, '#8c654b');
    oval(16, 19, 4, 1, '#c99f77');
    // Asymmetric tilted tan stone perched left of center
    oval(14, 14, 5, 3, ink);
    oval(14, 14, 4, 2, '#9e7556');
    oval(13, 13, 2, 1, '#d9b58e');
    // Leaning oblong ochre rock offset right
    oval(16, 9, 4, 3, ink);
    oval(16, 9, 3, 2, '#b08663');
    oval(15, 8, 2, 1, '#e3c39d');
    // Small rounded cap pebble resting slightly off-axis
    oval(15, 5, 2, 2, ink);
    oval(15, 5, 1, 1, '#d9b38c');
    // Tiny dry desert sage tuft tucked beside left boulder
    rect(4, 27, 2, 3, '#526346');
    rect(3, 26, 1, 3, '#758a66');
    rect(6, 28, 1, 2, '#3d4d35');
  });

  // Carved weathered trail marker signpost ("<- SIQ") pointing left toward canyon edge
  const trailSignpost = prop(34, 48, [12, 8], g => {
    const { ctx, rect, poly, oval, shadow, ink } = g;
    shadow(17, 44, 11, 3);
    // Small stacked sandstone anchor stones
    oval(12, 42, 4, 2, '#8c4f3e');
    oval(22, 42, 4, 2, '#a6634d');
    oval(17, 41, 5, 2, '#cf8d6d');
    // Gnarled desert cedar post
    poly([[15, 41], [15, 8], [19, 8], [19, 41]], '#633c29', ink);
    rect(16, 9, 1, 31, '#996444');
    // Carved top bevel
    rect(14, 6, 6, 3, '#4d2e20');
    rect(15, 7, 4, 1, '#b87f5a');
    // Left-pointing carved arrow plaque guiding west toward the Siq water channel
    poly([[2, 18], [7, 13], [30, 13], [30, 23], [7, 23]], '#784830', ink);
    rect(8, 14, 21, 1, '#a86e48');
    rect(8, 21, 21, 1, '#4f2d1d');
    PC.PixelFont.drawText(ctx, 'SIQ', 19, 16, { color: '#fff0d4', scale: 1, align: 'center' });
    // Small Bedouin crimson-turquoise ribbon tied below plaque
    rect(14, 25, 6, 2, '#a82a34');
    rect(15, 27, 2, 5, '#c93a42');
    rect(18, 27, 2, 4, '#3d8a8a');
  });

  PC.WorldLayout.defineProps(world, {
    sandstoneBrazier,
    amphoraCluster,
    nabataeanAltar,
    bedouinSaddle,
    siqCairn,
    trailSignpost
  });

  // --- 2. Articulated Hero Entities via PixelCity.ActorKit (Strict Zero-GC) ---

  // Hoisted constant palettes (zero allocations inside update/render loops)
  const CAMEL_COAT_A = '#c99864';
  const CAMEL_SHADE_A = '#8f623c';
  const CAMEL_LIT_A = '#e8c28c';
  const CAMEL_LIT_DUSK_A = '#d99e70';

  const CAMEL_COAT_B = '#d4a670';
  const CAMEL_SHADE_B = '#996b44';
  const CAMEL_LIT_B = '#f0cf9c';
  const CAMEL_LIT_DUSK_B = '#e0ab7d';

  const CAMEL_HOOF = '#2b1e16';
  const CAMEL_PAD = '#594232';
  const CAMEL_EYE = '#1d1413';

  const SADDLE_CRIMSON = '#a32930';
  const SADDLE_CRIMSON_DARK = '#6e1920';
  const SADDLE_INDIGO = '#263459';
  const SADDLE_GOLD = '#f0be52';
  const SADDLE_CREAM = '#f2e6d0';
  const WOOD_POMMEL = '#694024';

  const SWIFT_COL = '#3b2a3c';
  const SWIFT_ALT = '#4e3b4e';

  // Read optional director Dusk/Sunbeam factor without assuming a fixed schema
  function readDuskFactor() {
    const ds = world._directorState;
    if (!ds) return 0;
    if (typeof ds.dusk === 'number') return ds.dusk;
    if (typeof ds.sunbeam === 'number') return 1 - Math.max(0, Math.min(1, ds.sunbeam));
    return 0;
  }

  // Draw an articulated walking Bedouin dromedary camel on a 64x52 outline surface
  function drawWalkingCamel(sctx, ent, R, coat, shade, litDay, litDusk, blanketMain, trimCol) {
    const st = ent.state;
    const dir = st.dir >= 0 ? 1 : -1;
    const moveEnv = st.moveEnv; // 0 = paused calmly, 1 = full pacing stride
    const ph = st.phase;
    const dusk = readDuskFactor();
    const lit = dusk > 0.35 ? litDusk : litDay;

    // Dromedaries pace: ipsilateral left pair & right pair swing together
    const swingL = Math.sin(ph) * moveEnv;
    const swingR = -swingL;
    const liftL = Math.max(0, Math.cos(ph)) * moveEnv;
    const liftR = Math.max(0, -Math.cos(ph)) * moveEnv;
    const bodyBob = Math.round(Math.abs(Math.sin(ph)) * 1.1 * moveEnv);
    const headBob = Math.round(Math.sin(ph * 2 + 0.6) * 0.9 * moveEnv + Math.sin(st.time * 1.4 + st.idOff) * 0.7 * (1 - moveEnv));

    sctx.save();
    sctx.translate(32, 31 - bodyBob);
    sctx.scale(dir, 1);

    // Far legs (ipsilateral dark pair drawn behind body for 3/4 depth)
    const rKneeFx = Math.round(-10 + swingR * 4);
    const rKneeFy = 6 - Math.round(liftR * 2);
    const rFootFx = Math.round(-11 + swingR * 7);
    const rFootFy = 15 - Math.round(liftR * 3);
    R.drawTaperedCapsule(sctx, -9, -2, rKneeFx, rKneeFy, 2.7, 1.8, shade);
    R.drawTaperedCapsule(sctx, rKneeFx, rKneeFy, rFootFx, rFootFy, 1.7, 1.3, shade);
    sctx.fillStyle = CAMEL_PAD;
    sctx.fillRect(rFootFx - 1, rFootFy, 4, 2);

    const fKneeFx = Math.round(9 + swingR * 4);
    const fKneeFy = 6 - Math.round(liftR * 2);
    const fFootFx = Math.round(9 + swingR * 7);
    const fFootFy = 15 - Math.round(liftR * 3);
    R.drawTaperedCapsule(sctx, 8, -2, fKneeFx, fKneeFy, 2.5, 1.7, shade);
    R.drawTaperedCapsule(sctx, fKneeFx, fKneeFy, fFootFx, fFootFy, 1.6, 1.2, shade);
    sctx.fillStyle = CAMEL_PAD;
    sctx.fillRect(fFootFx - 1, fFootFy, 4, 2);

    // Lazily swaying tufted camel tail behind hip
    const tailSway = Math.round(Math.sin(st.time * 3.1 + st.idOff) * 1.4);
    R.drawLine1px(sctx, -13, -7, -16 + tailSway, 1, shade);
    sctx.fillStyle = CAMEL_HOOF;
    sctx.fillRect(-17 + tailSway, 0, 2, 3);

    // Barrel torso, pale underbelly & single rounded dromedary hump
    R.drawTaperedCapsule(sctx, -10, -5, 9, -6, 5.8, 6.2, coat);
    R.drawTaperedCapsule(sctx, -9, -2, 8, -3, 3.6, 3.8, shade);
    R.fillEllipse(sctx, -1, -12, 6, 5, coat);
    R.fillEllipse(sctx, -1, -14, 4, 2, lit);

    // Ornate crimson-gold woven Bedouin saddle & fringed blanket
    R.fillEllipse(sctx, -1, -10, 8, 5, blanketMain);
    sctx.fillStyle = SADDLE_CRIMSON_DARK;
    sctx.fillRect(-8, -8, 15, 5);
    sctx.fillStyle = trimCol;
    sctx.fillRect(-8, -9, 15, 2);
    sctx.fillStyle = SADDLE_GOLD;
    sctx.fillRect(-7, -5, 13, 1);
    sctx.fillRect(-5, -11, 2, 2);
    sctx.fillRect(0, -11, 2, 2);
    sctx.fillRect(4, -10, 2, 2);
    // Dangling woven tassel beads swaying slightly with stride
    const tShift = Math.round(swingL * 1.0);
    sctx.fillStyle = SADDLE_GOLD;
    sctx.fillRect(-6 + tShift, -3, 1, 2);
    sctx.fillRect(-1 + tShift, -3, 1, 2);
    sctx.fillRect(4 + tShift, -3, 1, 2);
    // Wooden pommel frame gripping hump
    R.drawTaperedCapsule(sctx, -4, -15, 2, -15, 2.2, 2.2, WOOD_POMMEL);
    sctx.fillStyle = SADDLE_CREAM;
    sctx.fillRect(-2, -17, 2, 2);

    // Near legs (lit coat with darker bent knee pads & splayed hooves)
    const rKneeNx = Math.round(-8 + swingL * 4);
    const rKneeNy = 6 - Math.round(liftL * 2);
    const rFootNx = Math.round(-9 + swingL * 7);
    const rFootNy = 16 - Math.round(liftL * 3);
    R.drawTaperedCapsule(sctx, -8, -2, rKneeNx, rKneeNy, 3.0, 1.9, coat);
    R.drawTaperedCapsule(sctx, -8, -2, rKneeNx - 1, rKneeNy - 1, 1.5, 1.1, lit);
    R.drawTaperedCapsule(sctx, rKneeNx, rKneeNy, rFootNx, rFootNy, 1.8, 1.3, coat);
    sctx.fillStyle = shade;
    sctx.fillRect(rKneeNx - 1, rKneeNy - 1, 2, 2);
    sctx.fillStyle = CAMEL_HOOF;
    sctx.fillRect(rFootNx - 1, rFootNy, 4, 2);

    const fKneeNx = Math.round(10 + swingL * 4);
    const fKneeNy = 6 - Math.round(liftL * 2);
    const fFootNx = Math.round(10 + swingL * 7);
    const fFootNy = 16 - Math.round(liftL * 3);
    R.drawTaperedCapsule(sctx, 9, -2, fKneeNx, fKneeNy, 2.7, 1.8, coat);
    R.drawTaperedCapsule(sctx, 10, -2, fKneeNx + 1, fKneeNy - 1, 1.4, 1.0, lit);
    R.drawTaperedCapsule(sctx, fKneeNx, fKneeNy, fFootNx, fFootNy, 1.7, 1.2, coat);
    sctx.fillStyle = shade;
    sctx.fillRect(fKneeNx, fKneeNy - 1, 2, 2);
    sctx.fillStyle = CAMEL_HOOF;
    sctx.fillRect(fFootNx - 1, fFootNy, 4, 2);

    // Graceful S-curved dromedary neck sweeping up to proud sculpted head
    const neckX = 20;
    const neckY = -16 + headBob;
    R.drawTaperedCapsule(sctx, 9, -7, 16, -4 + (headBob >> 1), 4.0, 3.0, coat);
    R.drawTaperedCapsule(sctx, 16, -4 + (headBob >> 1), neckX, neckY, 3.0, 2.3, coat);
    R.drawTaperedCapsule(sctx, 17, -6 + (headBob >> 1), neckX + 1, neckY - 1, 1.3, 1.1, lit);

    // Head, elongated muzzle, ear & calm eye
    R.fillEllipse(sctx, neckX + 3, neckY - 1, 4, 2, coat);
    R.drawTaperedCapsule(sctx, neckX + 2, neckY - 1, neckX + 7, neckY + 1, 2.0, 1.3, coat);
    sctx.fillStyle = shade;
    sctx.fillRect(neckX + 6, neckY + 1, 2, 2);
    sctx.fillStyle = lit;
    sctx.fillRect(neckX + 1, neckY - 3, 4, 1);
    sctx.fillStyle = shade;
    sctx.fillRect(neckX - 1, neckY - 4, 2, 2);
    sctx.fillStyle = CAMEL_EYE;
    sctx.fillRect(neckX + 3, neckY - 2, 1, 1);

    // Crimson halter noseband & gently swaying lead rope back to saddle pommel
    sctx.fillStyle = SADDLE_CRIMSON;
    sctx.fillRect(neckX + 4, neckY - 1, 1, 3);
    sctx.fillRect(neckX + 1, neckY + 1, 4, 1);
    const ropeDip = Math.round(Math.sin(ph) * 1.1 * moveEnv);
    R.drawLine1px(sctx, neckX + 3, neckY + 2, 12, -4 + ropeDip, SADDLE_CRIMSON);
    R.drawLine1px(sctx, 12, -4 + ropeDip, 2, -14, SADDLE_GOLD);

    sctx.restore();
  }

  // Draw kneeling cream-sand camel resting calmly at (320, 588) on a 60x46 outline surface
  function drawRestingCamel(sctx, ent, R) {
    const st = ent.state;
    const breathe = Math.sin(st.time * 1.55) * 0.8;
    const chestLift = Math.round(breathe);
    const headTurn = Math.sin(st.time * 0.52);
    const headShiftX = Math.round(headTurn * 1.6);
    const headShiftY = Math.round(Math.sin(st.time * 1.2) * 0.8);
    const dusk = readDuskFactor();
    const lit = dusk > 0.35 ? CAMEL_LIT_DUSK_B : CAMEL_LIT_B;

    sctx.save();
    sctx.translate(28, 31);

    // Woven crimson-indigo Bedouin resting mat with diamond motif & subtle fringe
    R.fillEllipse(sctx, 0, 7, 22, 4, SADDLE_CRIMSON_DARK);
    R.fillEllipse(sctx, 0, 7, 19, 3, SADDLE_INDIGO);
    sctx.fillStyle = SADDLE_GOLD;
    sctx.fillRect(-16, 6, 32, 1);
    // Crisp woven diamond pattern across front mat band
    for (let dx = -12; dx <= 12; dx += 6) {
      sctx.fillStyle = SADDLE_CRIMSON;
      sctx.fillRect(dx - 1, 6, 3, 3);
      sctx.fillStyle = SADDLE_GOLD;
      sctx.fillRect(dx, 7, 1, 1);
    }
    // Subtle cream fringe tassels along front & side rug edges
    sctx.fillStyle = SADDLE_CREAM;
    for (let fx = -20; fx <= 20; fx += 4) {
      if (Math.abs(fx) >= 18) {
        sctx.fillRect(fx, 8, 1, 2);
      } else {
        sctx.fillRect(fx, 10, 1, 1);
      }
    }

    // Folded tucked hindleg & foreleg resting on sand
    R.drawTaperedCapsule(sctx, -10, 1, -15, 5, 3.0, 2.0, CAMEL_SHADE_B);
    R.drawTaperedCapsule(sctx, -15, 5, -5, 6, 2.0, 1.5, CAMEL_SHADE_B);
    R.drawTaperedCapsule(sctx, 9, 1, 14, 5, 2.6, 1.7, CAMEL_COAT_B);
    R.drawTaperedCapsule(sctx, 14, 5, 5, 6, 1.7, 1.4, CAMEL_COAT_B);
    sctx.fillStyle = CAMEL_HOOF;
    sctx.fillRect(3, 5, 3, 2);

    // Relaxed barrel torso & gentle breathing hump
    R.drawTaperedCapsule(sctx, -12, 1, 9, 0 - chestLift, 5.6, 6.0, CAMEL_COAT_B);
    R.drawTaperedCapsule(sctx, -10, 4, 8, 3, 3.6, 3.4, CAMEL_SHADE_B);
    R.fillEllipse(sctx, -2, -6 - chestLift, 6, 5, CAMEL_COAT_B);
    R.fillEllipse(sctx, -2, -8 - chestLift, 4, 2, lit);

    // Folded saddle blanket & saddlebag draped over resting hump
    R.fillEllipse(sctx, -2, -4 - chestLift, 8, 4, SADDLE_CRIMSON);
    sctx.fillStyle = SADDLE_INDIGO;
    sctx.fillRect(-8, -3 - chestLift, 13, 2);
    sctx.fillStyle = SADDLE_GOLD;
    sctx.fillRect(-6, -5 - chestLift, 2, 2);
    sctx.fillRect(-1, -5 - chestLift, 2, 2);
    sctx.fillRect(3, -4 - chestLift, 2, 2);
    sctx.fillStyle = SADDLE_CREAM;
    sctx.fillRect(-4, -9 - chestLift, 4, 2);

    // Lazy resting neck curving smoothly outward and slightly up
    const hx = 17 + headShiftX;
    const hy = -9 + headShiftY - chestLift;
    R.drawTaperedCapsule(sctx, 10, 0 - chestLift, 15, 2, 3.6, 2.7, CAMEL_COAT_B);
    R.drawTaperedCapsule(sctx, 15, 2, hx, hy, 2.6, 2.1, CAMEL_COAT_B);
    R.drawTaperedCapsule(sctx, 16, 0, hx + 1, hy - 1, 1.2, 1.0, lit);

    // Head, sleepy eye & crimson halter
    R.fillEllipse(sctx, hx + 2, hy - 1, 4, 2, CAMEL_COAT_B);
    R.drawTaperedCapsule(sctx, hx + 2, hy - 1, hx + 6, hy + 1, 1.9, 1.2, CAMEL_COAT_B);
    sctx.fillStyle = CAMEL_SHADE_B;
    sctx.fillRect(hx + 5, hy + 1, 2, 1);
    sctx.fillStyle = CAMEL_EYE;
    sctx.fillRect(hx + 2, hy - 2, 1, 1);
    sctx.fillStyle = SADDLE_CRIMSON;
    sctx.fillRect(hx + 3, hy - 1, 1, 3);
    sctx.fillStyle = CAMEL_SHADE_B;
    sctx.fillRect(hx - 2, hy - 4, 2, 2);

    sctx.restore();
  }

  // Draw compact 8-11px curved crescent gull/swift silhouette (zero fighter-jet edges)
  function drawCanyonSwiftDirect(ctx, ent) {
    const st = ent.state;
    const cx = Math.round(ent.x);
    const cy = Math.round(ent.y);
    const f = Math.sin(st.flap);
    const dir = st.dir >= 0 ? 1 : -1;

    ctx.fillStyle = st.idx === 1 ? SWIFT_ALT : SWIFT_COL;
    // Compact 2x2 rounded bird body core
    ctx.fillRect(cx, cy, 2, 1);
    ctx.fillRect(cx, cy + 1, 1, 1);

    if (f >= 0.3) {
      // Soft arched upstroke crescent ("m" gull silhouette, ~10px span)
      ctx.fillRect(cx - 1, cy - 1, 1, 1);
      ctx.fillRect(cx - 2, cy - 2, 2, 1);
      ctx.fillRect(cx - 4, cy - 1, 1, 1);
      ctx.fillRect(cx + 2, cy - 1, 1, 1);
      ctx.fillRect(cx + 3, cy - 2, 2, 1);
      ctx.fillRect(cx + 5, cy - 1, 1, 1);
    } else if (f > -0.3) {
      // Level graceful soaring arc (~9px span)
      ctx.fillRect(cx - 1, cy, 1, 1);
      ctx.fillRect(cx - 3, cy - 1, 2, 1);
      ctx.fillRect(cx - 4, cy, 1, 1);
      ctx.fillRect(cx + 2, cy, 1, 1);
      ctx.fillRect(cx + 3, cy - 1, 2, 1);
      ctx.fillRect(cx + 5, cy, 1, 1);
    } else {
      // Gentle sweeping downstroke crescent (~10px span, subtle trailing dip)
      ctx.fillRect(cx - 1, cy, 1, 1);
      ctx.fillRect(cx - 2, cy - 1, 1, 1);
      ctx.fillRect(cx - 3, cy, 1, 1);
      ctx.fillRect(cx - 4, cy + 1, 1, 1);
      ctx.fillRect(cx + 2, cy, 1, 1);
      ctx.fillRect(cx + 3, cy - 1, 1, 1);
      ctx.fillRect(cx + 4, cy, 1, 1);
      ctx.fillRect(cx + 5, cy + 1, 1, 1);
    }
    // Single subtle trailing tip pixel emphasizing flight direction
    if (f > -0.2) {
      ctx.fillRect(cx - dir * 5, cy + 1, 1, 1);
    }
  }

  // Shared deterministic Zero-GC pacing updater for the two-camel caravan pair (y=578, x=382..858)
  function updateCaravanCamel(ent, st, elapsed, baseOffset) {
    const loopSec = 44.0;
    const legSec = 18.0;
    const pauseSec = 4.0;
    const t = elapsed % loopSec;
    st.time = elapsed;

    if (t < legSec) {
      // Marching left-to-right across forecourt lane y=578
      const u = t / legSec;
      st.x = 382 + baseOffset + u * 400;
      st.dir = 1;
      st.moveEnv = u < 0.06 ? u / 0.06 : (u > 0.94 ? (1 - u) / 0.06 : 1);
      st.phase = t * 4.5 + st.idOff;
    } else if (t < legSec + pauseSec) {
      // Calm rest pause at eastern end (camel1 x=858, muzzle x=885, >30px clear of alcove_guest_2)
      st.x = 782 + baseOffset;
      st.dir = 1;
      st.moveEnv = 0;
    } else if (t < legSec * 2 + pauseSec) {
      // Marching smoothly right-to-left (trailing camel naturally leads back, zero pass-through)
      const lt = t - legSec - pauseSec;
      const u = lt / legSec;
      st.x = 782 + baseOffset - u * 400;
      st.dir = -1;
      st.moveEnv = u < 0.06 ? u / 0.06 : (u > 0.94 ? (1 - u) / 0.06 : 1);
      st.phase = lt * 4.5 + st.idOff;
    } else {
      // Calm rest pause at western turn
      st.x = 382 + baseOffset;
      st.dir = -1;
      st.moveEnv = 0;
    }

    ent.x = st.x;
    ent.y = 578;
    ent.yBase = 579;
  }

  world.createEntities = function () {
    // Persistent entity state objects allocated once (Zero-GC per frame)
    const camel1State = { x: 458, y: 578, dir: 1, phase: 0, moveEnv: 1, time: 0, idOff: 0.0 };
    const camel2State = { x: 382, y: 578, dir: 1, phase: 1.8, moveEnv: 1, time: 0, idOff: 1.8 };
    const restingState = { time: 0 };

    // Strictly clamped inside open sky slit ABOVE rock brow: x=465..815, y=22..64
    const swiftStates = [
      { idx: 0, x: 625, y: 36, dir: 1, flap: 0, cx: 625, rx: 155, cy: 36, ry: 10, spd: 0.42, ph: 0.0 },
      { idx: 1, x: 655, y: 38, dir: -1, flap: 2.1, cx: 655, rx: 155, cy: 38, ry: 6, spd: 0.36, ph: 2.2 },
      { idx: 2, x: 615, y: 33, dir: 1, flap: 4.3, cx: 615, rx: 145, cy: 33, ry: 9, spd: 0.50, ph: 4.5 }
    ];

    // 1. Lead Bedouin dromedary camel pacing along sandy lane y=578 (x=458..858)
    const camel1 = createArticulatedEntity({
      id: 'camel_caravan_1',
      x: camel1State.x,
      y: camel1State.y,
      z: 0,
      yBaseOffset: 1,
      manualYBase: true,
      state: camel1State,
      surfaceWidth: 64,
      surfaceHeight: 52,
      offsetX: -32,
      offsetY: -48,
      outlineRgb: [29, 20, 19],
      update(ent, _dt, elapsed) {
        updateCaravanCamel(ent, camel1State, elapsed, 76);
      },
      renderShadow(ctx, ent, R) {
        ctx.globalAlpha = 0.28;
        R.fillEllipse(ctx, ent.x, ent.y + 1, 18, 4, '#1d1413');
        ctx.globalAlpha = 1;
      },
      renderOnSurface(sctx, ent, R) {
        drawWalkingCamel(sctx, ent, R, CAMEL_COAT_A, CAMEL_SHADE_A, CAMEL_LIT_A, CAMEL_LIT_DUSK_A, SADDLE_CRIMSON, SADDLE_INDIGO);
      }
    });

    // 2. Following Bedouin dromedary camel pacing 76px behind (x=382..782)
    const camel2 = createArticulatedEntity({
      id: 'camel_caravan_2',
      x: camel2State.x,
      y: camel2State.y,
      z: 0,
      yBaseOffset: 1,
      manualYBase: true,
      state: camel2State,
      surfaceWidth: 64,
      surfaceHeight: 52,
      offsetX: -32,
      offsetY: -48,
      outlineRgb: [29, 20, 19],
      update(ent, _dt, elapsed) {
        updateCaravanCamel(ent, camel2State, elapsed, 0);
      },
      renderShadow(ctx, ent, R) {
        ctx.globalAlpha = 0.28;
        R.fillEllipse(ctx, ent.x, ent.y + 1, 18, 4, '#1d1413');
        ctx.globalAlpha = 1;
      },
      renderOnSurface(sctx, ent, R) {
        drawWalkingCamel(sctx, ent, R, CAMEL_COAT_B, CAMEL_SHADE_B, CAMEL_LIT_B, CAMEL_LIT_DUSK_B, SADDLE_INDIGO, SADDLE_CRIMSON);
      }
    });

    // 3. Kneeling cream-sand dromedary resting calmly in left cliff shadow at (320, 588)
    const restingCamel = createArticulatedEntity({
      id: 'resting_camel',
      x: 320,
      y: 588,
      z: 0,
      yBaseOffset: 2,
      manualYBase: true,
      state: restingState,
      surfaceWidth: 60,
      surfaceHeight: 46,
      offsetX: -28,
      offsetY: -38,
      outlineRgb: [29, 20, 19],
      update(ent, _dt, elapsed) {
        restingState.time = elapsed;
        ent.yBase = 590;
      },
      renderShadow(ctx, ent, R) {
        ctx.globalAlpha = 0.30;
        R.fillEllipse(ctx, ent.x, ent.y + 2, 22, 5, '#1d1413');
        ctx.globalAlpha = 1;
      },
      renderOnSurface(sctx, ent, R) {
        drawRestingCamel(sctx, ent, R);
      }
    });

    // 4. Three desert canyon swifts gliding directly in open sky slit (no outline expansion)
    const swifts = swiftStates.map((st, idx) => ({
      id: 'canyon_swift_' + (idx + 1),
      x: st.x,
      y: st.y,
      yBase: 10,
      state: st,
      update(_dt, elapsed) {
        const ang = elapsed * st.spd + st.ph;
        st.x = st.cx + Math.sin(ang) * st.rx;
        st.y = st.cy + Math.sin(ang * 2) * st.ry;
        st.dir = Math.cos(ang) >= 0 ? 1 : -1;
        // Alternate delicate swift wingbeats with brief effortless glides
        const beat = Math.sin(elapsed * 1.4 + st.ph);
        st.flap = beat > -0.25 ? elapsed * 13.5 + st.ph : 0.35;
        this.x = st.x;
        this.y = st.y;
        this.yBase = 10;
      },
      render(ctx) {
        drawCanyonSwiftDirect(ctx, this);
      },
      dispose() {}
    }));

    return [swifts[0], swifts[1], swifts[2], camel2, camel1, restingCamel];
  };
})(window);
