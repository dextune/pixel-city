/* ==========================================================================
   World Pack: Zermatt, Switzerland — sprites.js
   - 8 bespoke Swiss Alpine props via StreetKit + WorldLayout.defineProps
   - world.createEntities powered by PixelCity.ActorKit:
     1) Articulated leaping Alpine Ibex (steinbock) with ridged horns
     2) Articulated 3-car crimson Gornergrat cogwheel train on viaduct
     3) Articulated crimson Glacier Cable Car gondola
   All per-frame rendering is Strict Zero-GC using integer PixelRaster.
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const world = PC.Worlds.zermatt;
  const { prop, furniture } = PC.StreetKit;
  const { createArticulatedEntity } = PC.ActorKit;

  // --- 1. Bespoke Swiss Alpine Foreground Props ---

  const fondueStall = prop(106, 84, [86, 20], g => {
    const { rect, frame, block, poly, oval, sign, shadow, ink } = g;
    shadow(53, 79, 48, 4);
    block(8, 28, 82, 50, '#6e4938', '#422a20', '#96664f', 9);
    // Warm amber fondue serving interior
    frame(14, 36, 70, 22, ink);
    rect(16, 38, 66, 18, '#ffd87a');
    rect(16, 38, 66, 6, '#e09648');
    // Bubbling crimson enamel caquelon fondue pot & bread basket
    oval(36, 51, 9, 5, '#c9342b');
    oval(36, 48, 7, 2, '#ffe899');
    frame(56, 47, 16, 8, '#8c5a36', ink);
    rect(58, 48, 12, 4, '#d99e5b');
    // Counter apron & checkered alpine trim
    frame(7, 57, 84, 6, '#875a42', ink);
    rect(8, 58, 82, 2, '#c9936d');
    for (let x = 14; x < 84; x += 10) {
      rect(x, 65, 5, 11, '#8f2226');
      rect(x + 5, 65, 5, 11, '#f0f5fa');
    }
    // Snow-laden pitched Swiss timber gable roof
    poly([[2, 30], [16, 14], [84, 14], [98, 30]], '#4d3328', ink);
    poly([[0, 28], [14, 11], [86, 11], [100, 28], [96, 32], [4, 32]], '#eaf2fa', '#8ca2bf');
    sign(50, 2, 'FONDUE', '#8f2226', '#fff5e0', 2);
    sign(50, 64, 'CHEESE', '#3b2820', '#ffd87a', 1);
  });

  const gluhweinStall = prop(106, 84, [86, 20], g => {
    const { rect, frame, block, poly, sign, shadow, ink } = g;
    shadow(53, 79, 48, 4);
    block(8, 28, 82, 50, '#5c3c2e', '#36211a', '#875d48', 9);
    // Warm hearth counter glowing behind spiced wine awning
    frame(14, 36, 70, 22, ink);
    rect(16, 38, 66, 18, '#ffbe66');
    rect(16, 38, 66, 6, '#c96f38');
    // Copper kettle & steaming cocoa mugs
    frame(26, 44, 14, 12, '#c9783e', ink);
    rect(28, 46, 5, 8, '#f0aa6e');
    for (let i = 0; i < 3; i++) {
      frame(50 + i * 9, 49, 6, 7, '#f2eadc', ink);
      rect(51 + i * 9, 50, 4, 2, '#6e3622');
      rect(52 + i * 9, 44, 2, 3, '#fff5e0');
    }
    // Red & white Swiss bunting valance
    for (let i = 0; i < 7; i++) {
      const bx = 12 + i * 11;
      rect(bx, 31, 9, 7, i % 2 ? '#c9342b' : '#ffffff');
    }
    frame(7, 57, 84, 6, '#7a523c', ink);
    rect(12, 64, 74, 13, '#452c22');
    // Snow-capped Swiss pitched roof
    poly([[2, 30], [16, 14], [84, 14], [98, 30]], '#422c23', ink);
    poly([[0, 28], [14, 11], [86, 11], [100, 28], [96, 32], [4, 32]], '#eaf2fa', '#8ca2bf');
    sign(50, 2, 'COCOA', '#2b5442', '#fff5e0', 2);
    sign(50, 64, 'GLUHWEIN', '#8f2226', '#ffd87a', 1);
  });

  const skiRack = prop(46, 48, [34, 10], g => {
    const { rect, frame, line, shadow, ink } = g;
    shadow(23, 44, 20, 3);
    // Timber A-frame rack dusted with snow
    frame(6, 32, 34, 12, '#6e4938', ink);
    rect(8, 30, 30, 3, '#e6eff8');
    // 4 pairs of colorful Swiss alpine skis & poles leaning cleanly
    const skiCols = ['#c9342b', '#2c6b9e', '#e0a63b', '#2e7d5f'];
    for (let i = 0; i < 4; i++) {
      const sx = 10 + i * 7;
      rect(sx, 6, 4, 36, ink);
      rect(sx + 1, 7, 2, 34, skiCols[i]);
      rect(sx + 1, 4, 2, 3, '#fff5e0');
      line(sx + 4, 10, sx + 5, 40, '#b8c4d9', 1);
    }
  });

  const snowPine = prop(68, 102, [18, 10], g => {
    const { rect, poly, shadow, ink } = g;
    shadow(34, 96, 26, 5);
    rect(30, 74, 8, 22, ink);
    rect(31, 74, 5, 21, '#4f3528');
    // 5 stacked lush snow-heavy Swiss spruce tiers
    const tiers = [
      [34, 54, 31, 24],
      [34, 42, 27, 22],
      [34, 30, 22, 20],
      [34, 18, 17, 18],
      [34, 6, 11, 16]
    ];
    for (let i = 0; i < tiers.length; i++) {
      const [cx, top, hw, h] = tiers[i];
      poly([[cx - hw, top + h], [cx, top], [cx + hw, top + h]], '#1d3b34', ink);
      poly([[cx - hw + 3, top + h - 3], [cx, top + 3], [cx + hw - 3, top + h - 3]], '#2e594c');
      // Heavy sparkling snow blanket capping the upper bough
      poly([
        [cx - hw + 1, top + h - 8],
        [cx, top],
        [cx + hw - 1, top + h - 8],
        [cx + hw - 6, top + h - 5],
        [cx, top + 8],
        [cx - hw + 6, top + h - 5]
      ], '#dce8f5');
      poly([[cx, top + 1], [cx + hw - 4, top + h - 9], [cx + 2, top + 7]], '#ffffff');
    }
  });

  const alpineLamp = prop(26, 60, [10, 6], g => {
    const { rect, frame, poly, shadow, ink } = g;
    shadow(13, 56, 9, 2);
    frame(8, 49, 10, 8, '#3b4254', ink);
    frame(11, 16, 4, 34, '#242c3e', ink);
    // Warm timber-bracket lantern box with snow cap
    rect(6, 14, 14, 3, ink);
    frame(7, 6, 12, 11, '#ffd87a', ink);
    rect(9, 8, 8, 7, '#fff6d6');
    poly([[3, 6], [13, 0], [23, 6]], '#3b4254', ink);
    rect(6, 2, 14, 2, '#f0f5fa');
  });

  const woodSled = prop(44, 28, [34, 10], g => {
    const { rect, frame, line, shadow, ink } = g;
    shadow(22, 24, 18, 3);
    // Curved steel runners
    rect(4, 21, 36, 3, '#3b435e');
    rect(4, 22, 36, 1, '#dce8f5');
    line(4, 21, 2, 14, '#3b435e', 2);
    // Classic red-strapped wooden Davos sled slats
    frame(6, 12, 32, 6, '#9e6b43', ink);
    rect(8, 13, 28, 2, '#c99363');
    rect(12, 17, 4, 5, '#6e452c');
    rect(28, 17, 4, 5, '#6e452c');
    rect(6, 10, 12, 3, '#c9342b'); // cozy coiled scarf on sled
  });

  const swissPost = prop(36, 62, [10, 6], g => {
    const { rect, frame, sign, shadow, ink } = g;
    shadow(18, 58, 10, 2);
    frame(15, 16, 6, 43, '#5c3c2e', ink);
    rect(13, 14, 10, 3, '#f0f5fa');
    // Iconic Swiss yellow trail signposts
    frame(2, 18, 32, 9, '#f0b83a', ink);
    rect(4, 20, 26, 5, '#f5c74f');
    sign(18, 30, 'ZERMATT', '#c9342b', '#ffffff', 1);
  });

  const firePit = prop(46, 36, [34, 16], g => {
    const { rect, oval, shadow, ink } = g;
    shadow(23, 30, 20, 6);
    oval(23, 25, 17, 8, ink);
    oval(23, 25, 15, 6, '#3b4254');
    oval(23, 23, 12, 4, '#241b1a');
    // Stacked firewood & glowing ember core (live flame flicker via EffectsKit!)
    rect(14, 20, 18, 4, '#6e452c');
    rect(17, 17, 12, 4, '#ff7733');
    rect(19, 14, 8, 4, '#ffc857');
    rect(21, 12, 4, 3, '#fff5c2');
  });

  const winterTree = prop(78, 112, [24, 12], g => {
    const { rect, poly, oval, shadow, ink } = g;
    shadow(39, 105, 30, 6);
    // Wooden planter base & trunk
    rect(34, 84, 10, 22, ink);
    rect(35, 84, 7, 20, '#4f3528');
    oval(39, 103, 14, 5, '#593b2d');
    const tiers = [
      [39, 60, 35, 28],
      [39, 46, 30, 26],
      [39, 32, 24, 24],
      [39, 20, 18, 20],
      [39, 8, 12, 18]
    ];
    for (let i = 0; i < tiers.length; i++) {
      const [cx, top, hw, h] = tiers[i];
      poly([[cx - hw, top + h], [cx, top], [cx + hw, top + h]], '#18362e', ink);
      poly([[cx - hw + 3, top + h - 3], [cx, top + 3], [cx + hw - 3, top + h - 3]], '#265445');
      // Snow-tipped branches
      poly([
        [cx - hw + 1, top + h - 8], [cx, top], [cx + hw - 1, top + h - 8],
        [cx + hw - 6, top + h - 5], [cx, top + 7], [cx - hw + 6, top + h - 5]
      ], '#dce8f5');
      // Festive red & gold ornaments + warm garland beads
      for (let ox = cx - hw + 7; ox <= cx + hw - 7; ox += 8) {
        const oy = top + h - 10 + ((ox + i) & 3);
        rect(ox, oy, 3, 3, ((ox + i) % 16 === 0) ? '#d9382e' : '#ffd87a');
      }
    }
    // Bright golden Betlehem star topper
    rect(37, 2, 4, 8, '#ffe37a');
    rect(34, 4, 10, 4, '#ffd24d');
    rect(38, 5, 2, 2, '#ffffff');
  });

  const racletteStall = prop(96, 78, [76, 18], g => {
    const { rect, frame, block, poly, oval, sign, shadow, ink } = g;
    shadow(48, 73, 44, 4);
    block(8, 26, 76, 46, '#75503b', '#472f22', '#9e6e52', 8);
    // Warm amber raclette & Swiss bakery window
    frame(14, 34, 64, 20, ink);
    rect(16, 36, 60, 16, '#ffd275');
    rect(16, 36, 60, 5, '#e09242');
    // Half-wheel of melting alpine cheese + hanging golden Swiss pretzels
    oval(32, 47, 10, 5, '#e8a63b');
    oval(32, 45, 8, 3, '#ffe48f');
    for (let px = 52; px <= 68; px += 8) {
      oval(px, 44, 3, 3, '#c47b38');
      rect(px - 1, 44, 2, 2, '#ffd275');
    }
    // Counter & wood paneling
    frame(7, 53, 78, 5, '#8a5d45', ink);
    rect(12, 60, 68, 11, '#4f3326');
    // Snow-laden pitched Swiss roof
    poly([[2, 28], [16, 12], [78, 12], [92, 28]], '#4a3228', ink);
    poly([[0, 26], [14, 9], [80, 9], [94, 26], [90, 30], [4, 30]], '#eaf2fa', '#8ca2bf');
    sign(46, 2, 'BAKERY', '#8f2226', '#fff5e0', 1);
    sign(46, 60, 'RACLETTE', '#3b2820', '#ffd87a', 1);
  });

  const chocoKiosk = prop(86, 74, [68, 18], g => {
    const { rect, frame, block, poly, sign, shadow, ink } = g;
    shadow(43, 69, 39, 4);
    block(8, 24, 68, 44, '#59362e', '#361f1a', '#825246', 8);
    // Burgundy & cream striped alpine awning
    for (let ax = 10; ax < 74; ax += 8) {
      rect(ax, 27, 4, 8, '#8f2226');
      rect(ax + 4, 27, 4, 8, '#f5eee4');
    }
    frame(14, 35, 56, 18, ink);
    rect(16, 37, 52, 14, '#ffe19e');
    // Stacked golden Swiss chocolate bars in counter window
    for (let i = 0; i < 4; i++) {
      frame(19 + i * 12, 42, 9, 7, '#633522', ink);
      rect(20 + i * 12, 43, 7, 3, '#e8b647');
    }
    frame(7, 51, 70, 5, '#7a523c', ink);
    poly([[2, 26], [15, 11], [69, 11], [82, 26]], '#422823', ink);
    poly([[0, 24], [13, 8], [71, 8], [84, 24], [80, 27], [4, 27]], '#eaf2fa', '#8ca2bf');
    sign(42, 2, 'CHOCOLAT', '#632226', '#ffd87a', 1);
    sign(42, 57, 'SWISS', '#2b5442', '#fff5e0', 1);
  });

  const alpineFountain = prop(54, 52, [36, 16], g => {
    const { rect, frame, oval, shadow, ink } = g;
    shadow(27, 46, 22, 5);
    // Octagonal Valais granite fountain trough
    frame(6, 26, 42, 20, '#6e768c', ink);
    rect(8, 28, 38, 4, '#a6b1c7');
    rect(8, 25, 38, 3, '#e6eff8'); // frosted snow rim
    // Sparkling turquoise glacial spring water inside trough
    oval(27, 29, 17, 5, '#3b8db8');
    oval(27, 29, 13, 3, '#7cd1f2');
    rect(22, 28, 6, 1, '#e8f9ff');
    // Central carved stone pillar & bronze ibex spout
    frame(22, 8, 10, 22, '#7d859c', ink);
    rect(20, 6, 14, 3, '#e6eff8');
    rect(24, 1, 6, 6, '#9c7854'); // miniature bronze ibex ornament
    rect(25, 18, 2, 11, '#a8ecff'); // trickling spring water stream
  });

  const apresTable = prop(56, 38, [44, 14], g => {
    const { rect, frame, poly, shadow, ink } = g;
    shadow(28, 34, 24, 4);
    // Side benches
    frame(4, 24, 10, 9, '#6e4938', ink);
    frame(42, 24, 10, 9, '#6e4938', ink);
    // Timber table & steaming cocoa mugs
    frame(14, 20, 28, 14, '#7d5542', ink);
    rect(12, 18, 32, 4, '#9e6f54');
    rect(19, 14, 4, 4, '#c9342b');
    rect(33, 14, 4, 4, '#f5eee4');
    // Overhead snow-dusted patio umbrella & warm heater glow
    rect(27, 4, 2, 16, '#2b3347');
    poly([[4, 9], [28, 0], [52, 9]], '#8f2226', ink);
    poly([[5, 8], [28, 0], [51, 8], [49, 10], [28, 3], [7, 10]], '#eef5fc');
  });

  const busShelter = prop(74, 58, [60, 14], g => {
    const { rect, frame, poly, sign, shadow, ink } = g;
    shadow(37, 53, 33, 4);
    // Back timber & frosted glass waiting wall + glowing route timetable
    frame(6, 16, 56, 36, '#5c3c2e', ink);
    rect(10, 20, 32, 22, '#96bed9');
    rect(12, 22, 10, 18, '#c8e4f5');
    frame(44, 21, 14, 18, '#242c3e', ink);
    rect(46, 23, 10, 14, '#ffd87a');
    // Wooden bench inside shelter
    rect(10, 42, 34, 4, '#8a5d45');
    // Sloped snow-laden timber shelter roof
    poly([[2, 18], [8, 9], [60, 9], [66, 18]], '#4a3228', ink);
    poly([[0, 16], [6, 7], [62, 7], [68, 16], [64, 19], [4, 19]], '#eaf2fa', '#8ca2bf');
    sign(34, 3, 'e-BUS', '#1f4978', '#ffd87a', 1);
    // Classic yellow Swiss bus-stop lollipop post on right edge
    rect(66, 14, 3, 40, '#2b3347');
    frame(61, 6, 12, 10, '#f0b83a', ink);
    rect(64, 9, 6, 4, '#1f4978');
  });

  const telescope = prop(28, 44, [12, 8], g => {
    const { rect, frame, line, shadow, ink } = g;
    shadow(14, 40, 8, 2);
    frame(10, 34, 8, 7, '#5a6275', ink);
    frame(12, 16, 4, 20, '#363f54', ink);
    // Brass coin-operated panoramic Matterhorn/Ibex viewer aimed east
    line(6, 16, 22, 9, ink, 6);
    line(7, 16, 21, 9, '#d9a441', 4);
    line(7, 15, 21, 8, '#ffe082', 1);
    rect(20, 6, 4, 6, '#363f54');
  });

  const photoArch = prop(68, 64, [16, 10], g => {
    const { rect, frame, poly, sign, shadow, ink } = g;
    shadow(34, 59, 28, 3);
    // Twin sturdy Valais timber archway pillars
    frame(6, 18, 8, 42, '#694534', ink);
    frame(54, 18, 8, 42, '#694534', ink);
    // Overhead snow-capped crossbeam & heart-shaped alpine photo crest
    poly([[2, 20], [10, 10], [58, 10], [66, 20]], '#4f3326', ink);
    poly([[0, 18], [8, 7], [60, 7], [68, 18], [64, 21], [4, 21]], '#eef5fc', '#8ca2bf');
    sign(34, 14, 'ZERMATT', '#c9342b', '#ffffff', 1);
  });

  const snowman = prop(30, 40, [18, 10], g => {
    const { rect, oval, shadow, ink } = g;
    shadow(15, 36, 11, 3);
    oval(15, 28, 10, 8, ink);
    oval(15, 28, 9, 7, '#eef5fc');
    oval(15, 16, 7, 6, ink);
    oval(15, 16, 6, 5, '#f5f9fd');
    // Cozy red Swiss scarf, buttons, carrot nose & knit beanie
    rect(9, 20, 12, 3, '#c9342b');
    rect(18, 22, 3, 6, '#c9342b');
    rect(14, 26, 2, 2, '#1f2636');
    rect(14, 30, 2, 2, '#1f2636');
    rect(12, 14, 2, 2, '#1f2636');
    rect(17, 14, 2, 2, '#1f2636');
    rect(15, 16, 5, 2, '#e87838');
    rect(10, 8, 10, 4, '#2c6b9e');
    rect(13, 5, 4, 3, '#eef5fc');
  });

  PC.WorldLayout.defineProps(world, {
    ...furniture(),
    fondueStall,
    gluhweinStall,
    skiRack,
    snowPine,
    alpineLamp,
    woodSled,
    swissPost,
    firePit,
    winterTree,
    racletteStall,
    chocoKiosk,
    alpineFountain,
    apresTable,
    busShelter,
    telescope,
    photoArch,
    snowman
  });

  // --- 2. Articulated Hero Entities via PixelCity.ActorKit (Strict Zero-GC) ---

  const IBEX_COAT = '#8f7054';
  const IBEX_LIT = '#bda07e';
  const IBEX_DARK = '#594230';
  const IBEX_BELLY = '#d9c8b4';
  const IBEX_HORN = '#3d332f';
  const IBEX_HORN_HI = '#75665e';
  const IBEX_HOOF = '#1b1a24';

  function drawAlpineIbex(ctx, ent, R) {
    const st = world._directorState;
    if (!st) return;

    const dir = st.ibexDir >= 0 ? 1 : -1;
    const pose = st.ibexPose;
    const p = st.ibexPoseT;
    const cx = 34;
    const cy = 34;

    // Pitch body cleanly through crouch -> launch -> apex -> descend -> land
    let pitch = 0;
    let rearSpread = 0.25;
    let frontSpread = 0.25;
    let legLift = 0;
    let headPitch = 0;
    let bodyDrop = 0;

    if (pose === 0) {
      // Idle alert scanning the Matterhorn
      pitch = 0;
      headPitch = Math.sin(st.time * 1.6) * 0.08;
      rearSpread = 0.20;
      frontSpread = 0.18;
    } else if (pose === 1) {
      // Deep coiled crouch before leap
      bodyDrop = Math.round(4 * p);
      pitch = -0.18 * p;
      rearSpread = 0.55 * p + 0.15;
      frontSpread = 0.35 * p;
      headPitch = 0.22 * p;
    } else if (pose === 2) {
      // Powerful explosive upward launch
      pitch = -0.34 * (1 - p * 0.35);
      rearSpread = 1.05;
      frontSpread = -0.55;
      legLift = 4;
      headPitch = -0.12;
    } else if (pose === 3) {
      // Graceful mid-air apex stretch across the open chasm!
      pitch = -0.06 + 0.24 * p;
      rearSpread = 0.92;
      frontSpread = 0.85;
      legLift = 6;
      headPitch = -0.06;
    } else if (pose === 4) {
      // Reaching forelegs down for landing on the sheer granite pinnacle
      pitch = 0.28 * (1 - p * 0.45);
      rearSpread = 0.65;
      frontSpread = 0.72;
      legLift = 2;
      headPitch = 0.10;
    } else {
      // Landing shock absorption
      bodyDrop = Math.round(4 * (1 - p));
      pitch = 0.12 * (1 - p);
      rearSpread = 0.28;
      frontSpread = 0.30;
    }

    const by = cy + bodyDrop;
    const dxB = dir * 10;
    const dyB = Math.round(Math.sin(pitch) * 10);
    const hipX = cx - dxB;
    const hipY = by - dyB;
    const shX = cx + dxB;
    const shY = by + dyB;

    // Far legs (drawn behind torso for crisp 3/4 depth)
    const rKneeX = hipX - dir * Math.round(rearSpread * 7);
    const rKneeY = hipY + 7 - (legLift >> 1);
    const rHoofX = rKneeX - dir * Math.round(rearSpread * 7);
    const rHoofY = rKneeY + (pose === 3 ? 3 : 8 - legLift);
    R.drawTaperedCapsule(ctx, hipX, hipY + 1, rKneeX, rKneeY, 3, 2, IBEX_DARK);
    R.drawTaperedCapsule(ctx, rKneeX, rKneeY, rHoofX, rHoofY, 2, 1.5, IBEX_DARK);
    R.fillDisc(ctx, rHoofX, rHoofY, 1.5, IBEX_HOOF);

    const fKneeX = shX + dir * Math.round(frontSpread * 7);
    const fKneeY = shY + 6 - (legLift >> 1);
    const fHoofX = fKneeX + dir * Math.round(frontSpread * 6 - (pose === 2 ? dir * 4 : 0));
    const fHoofY = fKneeY + (pose === 2 ? 4 : 8 - (legLift >> 1));
    R.drawTaperedCapsule(ctx, shX, shY + 2, fKneeX, fKneeY, 3, 2, IBEX_DARK);
    R.drawTaperedCapsule(ctx, fKneeX, fKneeY, fHoofX, fHoofY, 2, 1.5, IBEX_DARK);
    R.fillDisc(ctx, fHoofX, fHoofY, 1.5, IBEX_HOOF);

    // Muscular ibex torso, pale underbelly, and warm Alpenglow sunlit back ridge
    R.drawTaperedCapsule(ctx, hipX, hipY, shX, shY, 5.2, 6.2, IBEX_COAT);
    R.drawTaperedCapsule(ctx, hipX, hipY + 2, shX, shY + 2, 3.0, 3.4, IBEX_BELLY);
    R.drawTaperedCapsule(ctx, hipX, hipY - 2, shX, shY - 3, 2.8, 3.2, st.alpenglow > 0.3 ? '#f0c4a8' : IBEX_LIT);

    // Short proud alpine tail
    R.drawTaperedCapsule(ctx, hipX - dir * 3, hipY - 2, hipX - dir * 7, hipY - 5, 2, 1.2, IBEX_DARK);

    // Near legs (lit coat highlights)
    R.drawTaperedCapsule(ctx, hipX + dir, hipY + 1, rKneeX + dir * 2, rKneeY + 1, 3.2, 2.1, IBEX_COAT);
    R.drawTaperedCapsule(ctx, rKneeX + dir * 2, rKneeY + 1, rHoofX + dir * 2, rHoofY + 1, 2, 1.4, IBEX_COAT);
    R.fillDisc(ctx, rHoofX + dir * 2, rHoofY + 1, 1.5, IBEX_HOOF);

    R.drawTaperedCapsule(ctx, shX - dir, shY + 2, fKneeX - dir, fKneeY + 1, 3.0, 2.0, IBEX_COAT);
    R.drawTaperedCapsule(ctx, fKneeX - dir, fKneeY + 1, fHoofX - dir, fHoofY + 1, 2, 1.4, IBEX_COAT);
    R.fillDisc(ctx, fHoofX - dir, fHoofY + 1, 1.5, IBEX_HOOF);

    // Proud neck, sculpted ibex head, beard tuft & eye
    const headX = shX + dir * 6;
    const headY = shY - 8 + Math.round(headPitch * 6);
    R.drawTaperedCapsule(ctx, shX, shY - 1, headX, headY, 4.2, 3.2, IBEX_COAT);
    R.drawTaperedCapsule(ctx, shX + dir, shY - 2, headX + dir, headY - 1, 2.4, 2.0, IBEX_LIT);
    const snoutX = headX + dir * 6;
    const snoutY = headY + 2;
    R.drawTaperedCapsule(ctx, headX, headY, snoutX, snoutY, 3.0, 1.8, IBEX_COAT);
    // Iconic dark ibex chin beard
    R.drawLine1px(ctx, headX + dir * 2, headY + 3, headX + dir * 1, headY + 6, IBEX_HORN);
    R.fillDisc(ctx, headX + dir * 2, headY - 1, 0.8, IBEX_HOOF);

    // ICONIC LONG BACKWARD-SWEEPING RIDGED STEINBOCK HORNS!
    for (let h = 0; h < 2; h++) {
      const off = h === 0 ? -1 : 1;
      const hx0 = headX - dir * 1 + off;
      const hy0 = headY - 2;
      const hx1 = hx0 - dir * 6;
      const hy1 = hy0 - 11;
      const hx2 = hx1 - dir * 9;
      const hy2 = hy1 + 1;
      const hx3 = hx2 - dir * 5;
      const hy3 = hy2 + 7;
      R.drawTaperedCapsule(ctx, hx0, hy0, hx1, hy1, 2.2, 1.9, h === 0 ? IBEX_HORN : IBEX_HORN_HI);
      R.drawTaperedCapsule(ctx, hx1, hy1, hx2, hy2, 1.9, 1.4, h === 0 ? IBEX_HORN : IBEX_HORN_HI);
      R.drawTaperedCapsule(ctx, hx2, hy2, hx3, hy3, 1.4, 0.8, h === 0 ? IBEX_HORN : IBEX_HORN_HI);
    }
  }

  function drawGornergratTrain(ctx) {
    const st = world._directorState;
    if (!st || !st.trainVisible) return;

    // 3 angled Swiss crimson & cream cogwheel carriages climbing the diagonal viaduct
    const slopeAngle = Math.atan2(326 - 432, 912 - 274);
    ctx.save();
    ctx.translate(84, 30);
    ctx.rotate(slopeAngle);

    for (let c = 0; c < 3; c++) {
      const cx = -72 + c * 49;
      // Dark undercarriage & cogwheel bogies
      ctx.fillStyle = '#1d2236';
      ctx.fillRect(cx + 2, 10, 42, 4);
      // Swiss crimson main livery body
      ctx.fillStyle = '#161b2e';
      ctx.fillRect(cx, -9, 46, 20);
      ctx.fillStyle = '#c9342b';
      ctx.fillRect(cx + 1, -8, 44, 18);
      // Warm cream lower Swiss stripe & silver roof
      ctx.fillStyle = '#f2eadc';
      ctx.fillRect(cx + 1, 2, 44, 4);
      ctx.fillStyle = '#dce8f5';
      ctx.fillRect(cx + 1, -8, 44, 3);
      // Warm glowing amber passenger windows
      ctx.fillStyle = '#ffd87a';
      for (let w = 0; w < 5; w++) {
        ctx.fillRect(cx + 4 + w * 8, -4, 6, 5);
      }
      ctx.fillStyle = '#fff6d6';
      for (let w = 0; w < 5; w++) {
        ctx.fillRect(cx + 5 + w * 8, -3, 4, 2);
      }
      // Flexible gangway coupler between carriages
      if (c < 2) {
        ctx.fillStyle = '#252c40';
        ctx.fillRect(cx + 46, -5, 3, 14);
      }
      // Diamond pantograph on center carriage reaching up to catenary wire
      if (c === 1) {
        ctx.fillStyle = '#cfd9e6';
        ctx.fillRect(cx + 18, -17, 10, 2);
        ctx.fillRect(cx + 20, -15, 2, 7);
        ctx.fillRect(cx + 24, -15, 2, 7);
      }
    }
    // Bright golden headlight on leading right nose
    ctx.fillStyle = '#fff9d6';
    ctx.fillRect(70, 2, 4, 4);
    // Swiss white cross emblem on lead car
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(62, -3, 2, 6);
    ctx.fillRect(60, -1, 6, 2);
    ctx.restore();
  }

  function drawGlacierGondola(ctx, ent) {
    const sway = Math.round(Math.sin((ent.state ? ent.state.time : 0) * 1.8) * 1.2);
    const ox = 22 + sway;
    // Overhead pulley wheel & steel suspension hanger arm
    ctx.fillStyle = '#1b2236';
    ctx.fillRect(19, 3, 6, 4);
    ctx.fillStyle = '#9aa4ba';
    ctx.fillRect(21, 5, 2, 13);
    // Red-and-white Swiss aerial cable car cabin
    ctx.fillStyle = '#161b2e';
    ctx.fillRect(ox - 12, 16, 24, 18);
    ctx.fillStyle = '#c9342b';
    ctx.fillRect(ox - 11, 17, 22, 16);
    ctx.fillStyle = '#f5f8fc';
    ctx.fillRect(ox - 11, 17, 22, 5);
    // Warm lit panoramic cabin windows
    ctx.fillStyle = '#ffd87a';
    ctx.fillRect(ox - 9, 22, 5, 6);
    ctx.fillRect(ox - 2, 22, 5, 6);
    ctx.fillRect(ox + 5, 22, 5, 6);
    ctx.fillStyle = '#fff6d6';
    ctx.fillRect(ox - 8, 23, 3, 2);
    ctx.fillRect(ox - 1, 23, 3, 2);
    ctx.fillRect(ox + 6, 23, 3, 2);
  }

  world.createEntities = function () {
    const state = world._directorState || (world._directorState = {
      time: 0, alpenglow: 0, cloudParting: 0,
      trainT: 0, trainVisible: true, gondolaT: 0.25,
      ibexX: 956, ibexY: 538, ibexZ: 0, ibexDir: 1, ibexPose: 0, ibexPoseT: 0
    });

    // 1. Hero Articulated Alpine Ibex leaping across the right granite chasm
    const ibex = createArticulatedEntity({
      id: 'alpine_ibex',
      x: 956,
      y: 538,
      z: 0,
      yBaseOffset: 24,
      manualYBase: true,
      state: state,
      surfaceWidth: 68,
      surfaceHeight: 58,
      offsetX: -34,
      offsetY: -50,
      outlineRgb: [22, 27, 46],
      update(ent) {
        ent.x = state.ibexX;
        ent.y = state.ibexY;
        ent.z = state.ibexZ;
        ent.yBase = 562; // Always clearly in front of the granite crags
      },
      renderShadow(ctx, ent, R) {
        const shrink = Math.max(0.35, 1 - (ent.z || 0) / 85);
        ctx.globalAlpha = 0.40 * shrink;
        R.fillEllipse(ctx, ent.x, ent.y + 1, Math.round(14 * shrink), 3, '#161b2e');
        ctx.globalAlpha = 1;
      },
      renderOnSurface(sctx, ent, R) {
        drawAlpineIbex(sctx, ent, R);
      }
    });

    // 2. Articulated Red Gornergrat Cogwheel Train crossing the diagonal viaduct
    const train = createArticulatedEntity({
      id: 'gornergrat_train',
      x: 420,
      y: 380,
      yBase: 260,
      manualYBase: true,
      state: state,
      update(ent) {
        const v = PC.ZermattPasses && PC.ZermattPasses.VIADUCT;
        const x0 = v ? v.x0 : 274;
        const y0 = v ? v.y0 : 432;
        const x1 = v ? v.x1 : 912;
        const y1 = v ? v.y1 : 326;
        ent.x = x0 - 72 + (x1 - x0 + 144) * state.trainT;
        ent.y = y0 + (y1 - y0) * ((ent.x - x0) / (x1 - x0)) - 22;
      },
      render(ctx, ent) {
        if (!state.trainVisible) return;
        ctx.save();
        // Clip cleanly inside the left & right viaduct tunnel portals
        ctx.beginPath();
        ctx.rect(278, 260, 628, 220);
        ctx.clip();
        ctx.translate(Math.round(ent.x - 84), Math.round(ent.y - 22));
        drawGornergratTrain(ctx);
        ctx.restore();
      }
    });

    // 3. Articulated Swiss Glacier Cable Car Gondola on high diagonal cable
    const gondola = createArticulatedEntity({
      id: 'glacier_gondola',
      x: 340,
      y: 230,
      yBase: 220,
      manualYBase: true,
      state: state,
      update(ent) {
        const c = PC.ZermattPasses && PC.ZermattPasses.CABLE;
        const ax = c ? c.ax : 146;
        const ay = c ? c.ay : 288;
        const bx = c ? c.bx : 616;
        const by = c ? c.by : 196;
        ent.x = ax + (bx - ax) * state.gondolaT;
        ent.y = ay + (by - ay) * state.gondolaT - 16;
      },
      render(ctx, ent) {
        ctx.save();
        ctx.translate(Math.round(ent.x - 22), Math.round(ent.y - 4));
        drawGlacierGondola(ctx, ent);
        ctx.restore();
      }
    });

    // 4. Sentinel Alpine Ibex watching from the far-right snowy pinnacle ridge
    const sentinel = createArticulatedEntity({
      id: 'sentinel_ibex',
      x: 1196,
      y: 484,
      yBase: 558,
      manualYBase: true,
      state: state,
      surfaceWidth: 46,
      surfaceHeight: 40,
      offsetX: -23,
      offsetY: -34,
      outlineRgb: [22, 27, 46],
      renderShadow(ctx, ent, R) {
        ctx.globalAlpha = 0.35;
        R.fillEllipse(ctx, ent.x, ent.y + 1, 9, 2, '#161b2e');
        ctx.globalAlpha = 1;
      },
      renderOnSurface(sctx, _ent, R) {
        const nod = Math.round(Math.sin(state.time * 1.1 + 1.4) * 1.0);
        const lit = state.alpenglow > 0.3 ? '#f0c4a8' : IBEX_LIT;
        // Compact facing-left alert ibex silhouette
        R.drawTaperedCapsule(sctx, 18, 22, 16, 30, 2, 1.2, IBEX_DARK);
        R.drawTaperedCapsule(sctx, 29, 22, 31, 30, 2, 1.2, IBEX_DARK);
        R.drawTaperedCapsule(sctx, 29, 21, 18, 20, 3.8, 4.4, IBEX_COAT);
        R.drawTaperedCapsule(sctx, 28, 19, 19, 18, 2.2, 2.5, lit);
        R.drawTaperedCapsule(sctx, 18, 19, 14, 14 + nod, 2.8, 2.2, IBEX_COAT);
        R.drawTaperedCapsule(sctx, 14, 14 + nod, 10, 15 + nod, 2.1, 1.3, IBEX_COAT);
        // Sweeping backward-curved steinbock horns
        R.drawTaperedCapsule(sctx, 15, 13 + nod, 20, 6 + nod, 1.6, 1.2, IBEX_HORN_HI);
        R.drawTaperedCapsule(sctx, 20, 6 + nod, 26, 8 + nod, 1.2, 0.7, IBEX_HORN);
      }
    });

    return [gondola, train, sentinel, ibex];
  };
})(window);
