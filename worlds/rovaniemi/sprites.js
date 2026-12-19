/* ==========================================================================
   World Pack: Rovaniemi, Finland — sprites.js
   Santa Claus Village & Arctic Circle Aurora Night:
   - 16 bespoke Lapland festive props via StreetKit + WorldLayout.defineProps
   - world.createEntities powered by PixelCity.ActorKit:
     1) Articulated Santa's Sleigh + 2 galloping Lapland reindeer (Rudolph!)
     2) Articulated bounding white Arctic fox
   All per-frame rendering is Strict Zero-GC using integer PixelRaster.
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const world = PC.Worlds.rovaniemi;
  const { prop, furniture } = PC.StreetKit;
  const { createArticulatedEntity } = PC.ActorKit;

  // --- 1. Bespoke Rovaniemi / Lapland Festive Props ---

  const christmasTree = prop(116, 132, [42, 18], g => {
    const { rect, frame, poly, oval, line, shadow, ink } = g;
    const cx = 58;
    shadow(cx, 124, 48, 8);
    // Octagonal Nordic timber planter base & sturdy trunk
    frame(44, 110, 28, 14, '#593624', ink);
    rect(46, 112, 24, 3, '#82543a');
    rect(42, 108, 32, 3, '#e6f1fc');
    rect(53, 94, 10, 18, ink);
    rect(54, 94, 7, 17, '#4d3022');
    // Lush ring of 6 wrapped gifts around the tree skirt
    frame(18, 114, 13, 10, '#a82230', ink);
    rect(24, 114, 2, 10, '#ffd45e');
    frame(32, 112, 15, 11, '#c42b2b', ink);
    rect(38, 112, 2, 11, '#ffd45e');
    rect(32, 117, 15, 2, '#ffd45e');
    frame(46, 117, 12, 8, '#2d5894', ink);
    rect(51, 117, 2, 8, '#9bd6ff');
    frame(60, 116, 14, 9, '#d99829', ink);
    rect(66, 116, 2, 9, '#fff5dc');
    frame(74, 111, 16, 12, '#1f5e46', ink);
    rect(81, 111, 3, 12, '#f5efe6');
    frame(88, 115, 11, 9, '#8c2444', ink);
    rect(92, 115, 2, 9, '#ffe073');

    // 7 lush jagged asymmetric snow-laden Lapland spruce tiers
    const tiers = [
      { top: 76, bot: 108, hw: 51, sx: -1 },
      { top: 62, bot: 93,  hw: 45, sx: 1 },
      { top: 49, bot: 78,  hw: 39, sx: -1 },
      { top: 37, bot: 64,  hw: 33, sx: 1 },
      { top: 27, bot: 50,  hw: 26, sx: 0 },
      { top: 18, bot: 37,  hw: 19, sx: -1 },
      { top: 11, bot: 26,  hw: 12, sx: 0 }
    ];
    for (let i = 0; i < tiers.length; i++) {
      const t = tiers[i];
      const tx = cx + t.sx;
      const midY = Math.round((t.top + t.bot) * 0.52);
      // Deep shadow jagged pine boughs
      poly([
        [tx, t.top],
        [tx + Math.round(t.hw * 0.65), midY - 2],
        [tx + t.hw, t.bot - 4],
        [tx + Math.round(t.hw * 0.72), t.bot],
        [tx + Math.round(t.hw * 0.35), t.bot - 3],
        [tx, t.bot + 2],
        [tx - Math.round(t.hw * 0.36), t.bot - 2],
        [tx - Math.round(t.hw * 0.74), t.bot + 1],
        [tx - t.hw, t.bot - 3],
        [tx - Math.round(t.hw * 0.62), midY - 1]
      ], '#0b211f', ink);
      // Mid Arctic pine body
      poly([
        [tx, t.top + 3],
        [tx + Math.round(t.hw * 0.84), t.bot - 6],
        [tx + Math.round(t.hw * 0.35), t.bot - 4],
        [tx - Math.round(t.hw * 0.32), t.bot - 5],
        [tx - Math.round(t.hw * 0.82), t.bot - 5]
      ], '#174038');
      // Highlighted evergreen needles
      poly([
        [tx, t.top + 5],
        [tx + Math.round(t.hw * 0.58), t.bot - 9],
        [tx - Math.round(t.hw * 0.48), t.bot - 8]
      ], '#245e4e');
      // Pillowy uneven snow-laden bough tips
      oval(tx - Math.round(t.hw * 0.56), midY + 4, Math.max(4, Math.round(t.hw * 0.32)), 3, '#cfe0f0');
      oval(tx + Math.round(t.hw * 0.52), midY + 5, Math.max(4, Math.round(t.hw * 0.30)), 3, '#e6f1fc');
      oval(tx, t.top + 5, Math.max(4, Math.round(t.hw * 0.28)), 3, '#ffffff');
      // Sweeping golden tinsel garland draped across each tier
      if (i < 6) {
        const gy = t.bot - 8;
        const gSpan = Math.round(t.hw * 0.72);
        for (let gx = -gSpan; gx <= gSpan; gx += 3) {
          const u = gx / Math.max(1, gSpan);
          const sag = Math.round((1 - u * u) * 4);
          rect(tx + gx, gy + sag, 2, 1, (gx & 2) ? '#ffd86b' : '#f2c14e');
        }
      }
      // Abundant crimson, gold, cyan, emerald glass baubles & tiny white candles
      const step = i < 2 ? 10 : (i < 5 ? 9 : 8);
      for (let ox = tx - t.hw + 8; ox <= tx + t.hw - 8; ox += step) {
        const oy = t.bot - 12 + ((ox * 3 + i * 5) & 3);
        const mod = (Math.abs(ox) + i * 3) % 4;
        const c = mod === 0 ? '#e03640' : (mod === 1 ? '#ffd86b' : (mod === 2 ? '#7ae8ff' : '#4be0a2'));
        rect(ox, oy, 3, 3, c);
        rect(ox + 1, oy + 1, 1, 1, '#ffffff');
        if (i < 5 && ((ox + i) % 13 === 0)) {
          // Tiny glowing white Christmas candle
          rect(ox, oy - 5, 1, 3, '#f5f2e6');
          rect(ox, oy - 7, 1, 2, '#fff5a6');
        }
      }
    }
    // Grand 8-point radiant Bethlehem star topper centered at (58, 8)
    oval(cx, 8, 9, 7, '#ffe073');
    line(cx, 0, cx, 16, '#fff8c8', 2);
    line(cx - 8, 8, cx + 8, 8, '#ffe073', 2);
    line(cx - 6, 2, cx + 6, 14, '#ffd452', 1);
    line(cx - 6, 14, cx + 6, 2, '#ffd452', 1);
    rect(cx - 2, 6, 4, 4, '#fffbe0');
    rect(cx - 1, 7, 2, 2, '#ffffff');
  });

  const glogiStall = prop(104, 86, [76, 18], g => {
    const { rect, frame, block, poly, oval, line, sign, shadow, ink } = g;
    shadow(52, 81, 46, 4);
    // Wooden glögi barrel tucked beside left wall
    frame(2, 54, 12, 18, '#6e4226', ink);
    rect(4, 56, 4, 14, '#945d3a');
    rect(2, 58, 12, 2, '#3d4659');
    rect(2, 66, 12, 2, '#3d4659');
    rect(2, 53, 12, 2, '#e8f1fa');

    block(14, 34, 74, 46, '#6e432e', '#402418', '#945f44', 8);
    // Warm amber serving window
    frame(20, 42, 62, 20, ink);
    rect(22, 44, 58, 16, '#ffb85c');
    rect(22, 44, 58, 5, '#d97836');
    // Copper glögi cauldron & steaming mugs
    oval(37, 55, 8, 5, '#b85c2e');
    oval(37, 52, 6, 2, '#f0a868');
    for (let i = 0; i < 3; i++) {
      frame(52 + i * 9, 53, 6, 7, '#f2e8dc', ink);
      rect(53 + i * 9, 54, 4, 2, '#8c1e28');
      rect(54 + i * 9, 48, 2, 3, '#fff6e0');
    }
    // Crimson & cream festive bunting valance
    for (let i = 0; i < 8; i++) {
      rect(16 + i * 9, 37, 8, 6, i % 2 ? '#b82830' : '#f7f2eb');
    }
    frame(13, 61, 76, 5, '#85553b', ink);
    rect(14, 62, 74, 2, '#bd8562');
    rect(18, 68, 66, 11, '#4d2e20');
    // Warm timber gable roof (steep A-frame peak) with thick snow cap
    poly([[8, 36], [51, 8], [96, 36]], '#472c20', ink);
    poly([[14, 34], [51, 12], [88, 34]], '#633c2a');
    poly([[6, 34], [51, 5], [98, 34], [94, 38], [51, 12], [10, 38]], '#e6f0fa', '#8ca3bf');
    poly([[14, 31], [51, 7], [88, 31], [82, 32], [51, 12], [20, 32]], '#ffffff');
    // Hanging copper lantern on left bracket
    line(9, 38, 15, 38, '#2a3040', 2);
    rect(11, 39, 1, 5, '#2a3040');
    frame(8, 43, 7, 8, '#ffd46e', ink);
    rect(9, 44, 4, 5, '#fff5cc');
    sign(51, 17, 'GLOGI', '#8c1e28', '#ffd87a', 1);
    sign(51, 68, 'BERRY', '#3b241a', '#fff5e0', 1);
  });

  const toyShopStall = prop(104, 90, [76, 18], g => {
    const { rect, frame, block, poly, oval, sign, shadow, ink } = g;
    shadow(52, 85, 46, 4);
    block(10, 38, 74, 46, '#215442', '#143328', '#33755d', 8);
    // Warm golden toy workshop display window
    frame(16, 46, 62, 20, ink);
    rect(18, 48, 58, 16, '#ffd87a');
    rect(18, 48, 58, 5, '#e09a48');
    // Tiny painted wooden toys: red locomotive, teddy, gift stack
    rect(22, 58, 12, 6, '#c42b2b');
    rect(30, 54, 4, 5, '#2b3347');
    rect(23, 62, 3, 2, '#1f2433');
    rect(30, 62, 3, 2, '#1f2433');
    frame(41, 55, 9, 9, '#9e683a', ink);
    rect(43, 57, 5, 4, '#c78c56');
    frame(56, 56, 10, 8, '#2d5894', ink);
    rect(60, 56, 2, 8, '#ffd45e');
    frame(67, 58, 7, 6, '#c42b2b', ink);
    // Side wooden toy rack on right edge
    frame(86, 50, 14, 30, '#6e452b', ink);
    rect(88, 58, 10, 2, '#9e683a');
    rect(88, 69, 10, 2, '#9e683a');
    rect(89, 53, 4, 5, '#c42b2b');
    rect(94, 54, 4, 4, '#ffd45e');
    rect(89, 63, 5, 6, '#2d5894');
    rect(95, 64, 3, 5, '#e8f1fa');
    rect(86, 49, 14, 2, '#edf5fc');
    // Striped emerald & crimson valance
    for (let i = 0; i < 8; i++) {
      rect(12 + i * 9, 41, 8, 6, i % 2 ? '#1e5c45' : '#c42b2b');
    }
    frame(9, 65, 76, 5, '#7a4d34', ink);
    rect(10, 66, 74, 2, '#ad7856');
    rect(14, 72, 66, 11, '#183b2e');
    // Steep elf-green peaked roof with overhanging eaves
    poly([[2, 42], [47, 8], [92, 42]], '#143b2e', ink);
    poly([[10, 39], [47, 13], [84, 39]], '#215946');
    poly([[0, 39], [47, 5], [94, 39], [89, 43], [47, 12], [5, 43]], '#e6f0fa', '#8ca3bf');
    poly([[10, 35], [47, 8], [84, 35], [76, 36], [47, 14], [18, 36]], '#ffffff');
    // Gold star crest on gable peak
    oval(47, 7, 5, 4, '#ffd452');
    rect(46, 2, 2, 10, '#ffe88a');
    rect(42, 6, 10, 2, '#ffe88a');
    rect(46, 6, 2, 2, '#ffffff');
    sign(47, 22, 'TOYS', '#b82830', '#fff5e0', 1);
    sign(47, 72, 'ELVES', '#16382c', '#ffd87a', 1);
  });

  const postiBooth = prop(96, 82, [74, 18], g => {
    const { rect, frame, block, poly, oval, sign, shadow, ink } = g;
    shadow(48, 77, 43, 4);
    block(8, 30, 72, 46, '#6e4733', '#42281c', '#946349', 8);
    // Finnish blue & cream post office service window
    frame(14, 38, 60, 20, ink);
    rect(16, 40, 56, 16, '#ffe0a3');
    rect(16, 40, 56, 5, '#d9a452');
    // Stacks of parchment letters & crimson wax seals
    for (let i = 0; i < 3; i++) {
      frame(20 + i * 16, 48, 12, 7, '#f7f2e8', ink);
      rect(24 + i * 16, 51, 4, 2, '#c42b2b');
    }
    // Mounted red letter slot box on right edge
    frame(81, 44, 11, 20, '#c42b2b', ink);
    rect(83, 48, 7, 2, '#241818');
    rect(83, 54, 7, 2, '#ffd45e');
    rect(80, 43, 13, 2, '#edf5fc');
    // Finnish blue-and-white top bunting
    for (let i = 0; i < 8; i++) {
      rect(10 + i * 8, 33, 7, 6, i % 2 ? '#1f4f8c' : '#f2f6fa');
    }
    frame(7, 57, 74, 5, '#85553b', ink);
    rect(12, 64, 64, 11, '#1c3e6b');
    // Distinct blue curved/slanted postal shed roof
    poly([[2, 32], [6, 16], [84, 10], [90, 28]], '#1c3e6b', ink);
    oval(44, 14, 42, 6, '#265694');
    poly([[0, 29], [5, 13], [86, 8], [92, 24], [88, 28], [4, 33]], '#e6f0fa', '#8ca3bf');
    poly([[6, 25], [10, 14], [82, 10], [86, 21]], '#ffffff');
    sign(44, 16, 'POSTI', '#1f4f8c', '#ffffff', 1);
    sign(44, 64, 'STAMP', '#8c1e28', '#ffd87a', 1);
  });

  const laplandCraftStall = prop(104, 82, [76, 18], g => {
    const { rect, frame, block, poly, oval, sign, shadow, ink } = g;
    shadow(52, 77, 46, 4);
    // Wooden supply crate beside left wall
    frame(2, 60, 14, 14, '#7d5034', ink);
    rect(4, 62, 10, 2, '#a8744e');
    rect(2, 66, 14, 2, '#4d301e');
    rect(2, 59, 14, 2, '#edf5fc');

    block(14, 30, 74, 46, '#5c3c2a', '#362116', '#825941', 8);
    // Warm amber handicraft window
    frame(20, 38, 62, 20, ink);
    rect(22, 40, 58, 16, '#ffd485');
    rect(22, 40, 58, 5, '#cf8f46');
    // Carved wooden kuksa cups & woven Sámi blanket swatch
    for (let i = 0; i < 3; i++) {
      oval(30 + i * 11, 52, 4, 3, '#9c6639');
      rect(33 + i * 11, 51, 3, 2, '#734824');
    }
    frame(60, 43, 16, 13, '#1f3b78', ink);
    rect(62, 45, 12, 3, '#c42b2b');
    rect(62, 49, 12, 2, '#f0be4a');
    rect(62, 52, 12, 2, '#c42b2b');
    // Hanging Sámi woven tapestry banner on right side
    frame(90, 38, 11, 24, '#1d3c78', ink);
    rect(92, 42, 7, 3, '#c42b2b');
    rect(92, 47, 7, 2, '#f0be4a');
    rect(92, 51, 7, 3, '#c42b2b');
    rect(91, 61, 2, 3, '#f0be4a');
    rect(95, 61, 2, 3, '#f0be4a');
    rect(98, 61, 2, 3, '#f0be4a');
    // Royal indigo & gold scalloped valance
    for (let i = 0; i < 8; i++) {
      rect(16 + i * 9, 33, 8, 6, i % 2 ? '#233f7a' : '#d49a38');
    }
    frame(13, 57, 76, 5, '#7a4d34', ink);
    rect(18, 64, 66, 11, '#1e2f59');
    // Slanted cedar shed roof sloping down to the right
    poly([[8, 22], [96, 30], [96, 36], [8, 30]], '#4d3020', ink);
    poly([[6, 19], [98, 27], [98, 32], [6, 25]], '#e6f0fa', '#8ca3bf');
    poly([[10, 19], [92, 26], [92, 29], [10, 22]], '#ffffff');
    sign(51, 6, 'KUKSA', '#233f7a', '#ffd87a', 1);
    sign(51, 64, 'CRAFT', '#7a1f28', '#fff5e0', 1);
  });

  const iceReindeer = prop(52, 62, [34, 14], g => {
    const { rect, frame, poly, oval, line, shadow, ink } = g;
    shadow(26, 56, 21, 5);
    // Frosted crystalline pedestal plinth
    frame(8, 45, 36, 12, '#3c6282', ink);
    rect(10, 47, 32, 4, '#6aaed6');
    rect(9, 44, 34, 2, '#e8f9ff');
    // Translucent cyan sculpted ice reindeer body, neck & head
    poly([[14, 38], [18, 28], [32, 27], [36, 36], [33, 40], [16, 40]], '#63c7ed', '#1f4f6e');
    poly([[17, 30], [31, 29], [33, 35], [19, 36]], '#a6ecff');
    // Slender crystalline legs
    rect(17, 38, 3, 9, '#4db0d9');
    rect(21, 39, 3, 8, '#8be0ff');
    rect(29, 39, 3, 8, '#4db0d9');
    rect(33, 38, 3, 9, '#8be0ff');
    // Proud neck & snout facing left
    poly([[15, 30], [12, 19], [18, 18], [22, 29]], '#78d6f7', '#1f4f6e');
    oval(11, 18, 5, 3, '#b8f3ff');
    rect(7, 18, 2, 2, '#e8fbff');
    // Luminous branching ice antlers
    line(16, 16, 22, 6, '#b8f3ff', 2);
    line(19, 11, 15, 5, '#e8fbff', 1);
    line(21, 9, 27, 5, '#b8f3ff', 1);
    line(18, 15, 28, 10, '#8be0ff', 2);
    line(24, 12, 30, 7, '#e8fbff', 1);
    // Shimmering white inner specular glints
    rect(22, 31, 6, 2, '#ffffff');
    rect(14, 21, 2, 5, '#ffffff');
    rect(20, 48, 12, 2, '#b8f3ff');
  });

  const worldSignpost = prop(48, 72, [12, 8], g => {
    const { rect, frame, poly, sign, shadow, ink } = g;
    shadow(24, 67, 11, 3);
    // Sturdy snow-frosted timber post with subtle vertical grain
    frame(21, 10, 6, 58, '#5c3c28', ink);
    rect(22, 11, 2, 55, '#85593c');
    rect(25, 22, 1, 14, '#3d2618');
    rect(23, 44, 1, 18, '#3d2618');
    rect(18, 8, 12, 3, '#edf5fc');
    // Multi-directional painted distance arrow planks with wood grain & crisp snow caps
    poly([[4, 16], [28, 16], [32, 20], [28, 24], [4, 24]], '#1f4f8c', ink);
    rect(6, 18, 18, 4, '#3675c4');
    rect(6, 20, 14, 1, '#1a4275');
    rect(5, 15, 22, 2, '#edf5fc');
    poly([[44, 26], [18, 26], [14, 30], [18, 34], [44, 34]], '#b82830', ink);
    rect(22, 28, 18, 4, '#db3d46');
    rect(24, 30, 12, 1, '#941e25');
    rect(19, 25, 24, 2, '#edf5fc');
    poly([[6, 36], [32, 36], [36, 40], [32, 44], [6, 44]], '#1f5e46', ink);
    rect(8, 38, 20, 4, '#2d8262');
    rect(10, 40, 15, 1, '#164533');
    rect(7, 35, 24, 2, '#edf5fc');
    poly([[42, 46], [20, 46], [16, 50], [20, 54], [42, 54]], '#d99e32', ink);
    rect(24, 48, 14, 4, '#f2c252');
    rect(26, 50, 10, 1, '#b57e22');
    rect(21, 45, 20, 2, '#edf5fc');
    sign(24, 1, '66N', '#141b2c', '#7ae8ff', 1);
  });

  const arcticPostbox = prop(32, 54, [18, 10], g => {
    const { rect, frame, oval, shadow, ink } = g;
    shadow(16, 49, 13, 4);
    // Granite plinth & iconic red Finnish cylindrical Santa postbox
    frame(6, 44, 20, 7, '#6d788c', ink);
    frame(7, 16, 18, 29, '#c42b2b', ink);
    rect(9, 18, 5, 25, '#e84848');
    rect(20, 18, 3, 25, '#8a1c1c');
    // Domed top & pillowy snow cap
    oval(16, 16, 10, 6, ink);
    oval(16, 16, 9, 5, '#d93636');
    oval(16, 12, 8, 4, '#edf5fc');
    // Brass mail slot & golden posthorn crest
    frame(10, 22, 12, 4, '#241818', ink);
    rect(11, 23, 10, 2, '#f2c252');
    rect(13, 30, 6, 4, '#ffd45e');
    rect(14, 31, 4, 2, '#fff5d1');
  });

  const firepit = prop(56, 40, [38, 16], g => {
    const { rect, oval, line, shadow, ink } = g;
    shadow(28, 33, 23, 6);
    // Side low log stools with snow dusting
    oval(8, 26, 5, 4, '#6e452b');
    oval(8, 24, 5, 2, '#a36e48');
    rect(5, 22, 4, 1, '#edf5fc');
    oval(48, 26, 5, 4, '#6e452b');
    oval(48, 24, 5, 2, '#a36e48');
    rect(46, 22, 4, 1, '#edf5fc');
    // Dark ash pit bed
    oval(28, 26, 13, 6, '#211816');
    // Realistic uneven multi-stone ring hearth with slate highlights & snow flecks
    const stones = [
      [15, 24, 4, 3, '#5c6678'], [18, 29, 5, 3, '#4a5366'],
      [24, 32, 5, 3, '#6e7a91'], [31, 32, 5, 3, '#525c70'],
      [37, 29, 5, 3, '#7b879e'], [41, 24, 4, 3, '#5c6678'],
      [37, 20, 4, 3, '#4a5366'], [31, 18, 5, 3, '#636e82'],
      [24, 18, 5, 3, '#525c70'], [18, 20, 4, 3, '#6e7a91']
    ];
    for (let i = 0; i < stones.length; i++) {
      const [sx, sy, rx, ry, col] = stones[i];
      oval(sx, sy, rx + 1, ry + 1, ink);
      oval(sx, sy, rx, ry, col);
      rect(sx - 2, sy - ry + 1, 3, 1, '#a0aec2');
    }
    rect(14, 21, 2, 1, '#edf5fc');
    rect(40, 22, 2, 1, '#edf5fc');
    // Crossed charred birch logs & glowing ember core (organic animated flames rendered by effects.js!)
    line(19, 26, 36, 21, '#3b2820', 3);
    line(20, 21, 37, 26, '#c7b8a3', 3);
    line(22, 22, 33, 25, '#2b1b16', 2);
    oval(28, 24, 6, 3, '#b83c18');
    oval(28, 23, 4, 2, '#ff8f33');
    rect(27, 22, 2, 1, '#ffe073');
  });

  const photoSleigh = prop(64, 44, [48, 16], g => {
    const { rect, frame, poly, line, shadow, ink } = g;
    shadow(32, 38, 27, 5);
    // Curled golden steel runners
    rect(6, 36, 50, 3, '#d9a438');
    rect(8, 37, 46, 1, '#fff0ad');
    line(6, 36, 3, 27, '#d9a438', 2);
    line(3, 27, 8, 24, '#ffd86b', 2);
    // Support struts
    rect(18, 31, 3, 6, '#8f6322');
    rect(44, 31, 3, 6, '#8f6322');
    // Ornate crimson wooden sleigh body & gold trim
    poly([[10, 32], [14, 16], [52, 16], [58, 8], [60, 12], [54, 32]], '#b8242c', ink);
    poly([[14, 29], [17, 19], [48, 19], [52, 29]], '#d93840');
    rect(14, 18, 36, 2, '#ffd86b');
    // Cozy cream-and-red plaid wool seat blanket
    frame(22, 12, 20, 9, '#f2e8dc', ink);
    rect(24, 14, 16, 2, '#b8242c');
    rect(24, 17, 16, 2, '#1f5e46');
    rect(10, 16, 6, 2, '#edf5fc'); // light snow dusting
  });

  const giftPile = prop(40, 32, [30, 12], g => {
    const { rect, frame, shadow, ink } = g;
    shadow(20, 27, 16, 4);
    frame(4, 12, 15, 14, '#c42b2b', ink);
    rect(10, 12, 3, 14, '#ffd45e');
    rect(4, 17, 15, 2, '#ffd45e');
    frame(18, 8, 16, 18, '#1f5e46', ink);
    rect(25, 8, 2, 18, '#f5efe6');
    rect(18, 15, 16, 2, '#f5efe6');
    frame(14, 19, 13, 10, '#234a8c', ink);
    rect(19, 19, 3, 10, '#9bd6ff');
    // Tiny ribbon bows on top
    rect(8, 10, 7, 2, '#ffe073');
    rect(22, 6, 8, 2, '#f5efe6');
  });

  const snowman = prop(30, 42, [18, 10], g => {
    const { rect, oval, line, shadow, ink } = g;
    shadow(15, 38, 11, 3);
    // Birch twig arms
    line(6, 24, 1, 18, '#593622', 1);
    line(24, 24, 29, 18, '#593622', 1);
    oval(15, 29, 10, 8, ink);
    oval(15, 29, 9, 7, '#eaf2fa');
    oval(15, 17, 7, 6, ink);
    oval(15, 17, 6, 5, '#f5f9fd');
    // Festive crimson scarf, coal buttons, carrot nose & emerald beanie
    rect(9, 21, 12, 3, '#c42b2b');
    rect(18, 23, 3, 6, '#c42b2b');
    rect(14, 27, 2, 2, '#1c2233');
    rect(14, 31, 2, 2, '#1c2233');
    rect(12, 15, 2, 2, '#1c2233');
    rect(17, 15, 2, 2, '#1c2233');
    rect(15, 17, 5, 2, '#eb7834');
    rect(10, 9, 10, 4, '#1f5e46');
    rect(13, 6, 4, 3, '#f5f9fd');
  });

  const snowLantern = prop(20, 26, [12, 8], g => {
    const { rect, oval, shadow } = g;
    shadow(10, 22, 8, 3);
    // Authentic Finnish lumilyhty stacked snowball pyramid with warm inner glow
    oval(10, 17, 7, 6, '#c7d9ed');
    oval(10, 16, 6, 5, '#eaf2fa');
    oval(10, 15, 4, 3, '#ffbe4f');
    oval(10, 15, 2, 2, '#fff5cc');
    oval(6, 19, 3, 2, '#d9e7f5');
    oval(14, 19, 3, 2, '#d9e7f5');
    oval(10, 9, 4, 3, '#f5f9fd');
    rect(9, 14, 2, 2, '#ffffff');
  });

  const santaLamp = prop(28, 66, [10, 6], g => {
    const { rect, frame, oval, shadow, ink } = g;
    shadow(14, 62, 8, 2);
    frame(10, 54, 8, 8, '#2b3347', ink);
    frame(12, 14, 4, 42, '#242c3e', ink);
    // Evergreen garland wrap & crimson ribbon bow
    rect(11, 22, 6, 3, '#1f5e46');
    rect(11, 30, 6, 3, '#1f5e46');
    rect(11, 38, 6, 3, '#1f5e46');
    rect(11, 18, 6, 3, '#c42b2b');
    // Double brass crossbar & glowing amber globes with snow caps
    rect(4, 14, 20, 3, '#a67b2e');
    oval(6, 11, 5, 5, ink);
    oval(6, 11, 4, 4, '#ffd87a');
    oval(6, 10, 2, 2, '#fff9db');
    rect(4, 5, 5, 2, '#f0f6fc');
    oval(22, 11, 5, 5, ink);
    oval(22, 11, 4, 4, '#ffd87a');
    oval(22, 10, 2, 2, '#fff9db');
    rect(20, 5, 5, 2, '#f0f6fc');
    rect(12, 9, 4, 5, '#d9a438');
  });

  const peltBench = prop(46, 28, [36, 10], g => {
    const { rect, frame, shadow, ink } = g;
    shadow(23, 24, 19, 3);
    // Timber bench legs & plank seat
    frame(8, 17, 5, 8, '#4d3020', ink);
    frame(33, 17, 5, 8, '#4d3020', ink);
    frame(4, 11, 38, 8, '#7d4f34', ink);
    rect(6, 12, 34, 2, '#ab7452');
    // Draped cream-and-taupe reindeer fur pelt
    frame(10, 10, 26, 9, '#d9cbb8', '#7a6c5d');
    rect(12, 12, 22, 4, '#ede3d5');
    rect(14, 18, 6, 3, '#c4b49e');
    rect(26, 18, 7, 3, '#c4b49e');
    rect(4, 10, 6, 2, '#edf5fc');
  });

  const tykkySpruce = prop(72, 106, [18, 10], g => {
    const { rect, poly, oval, shadow, ink } = g;
    shadow(36, 100, 26, 5);
    rect(32, 76, 8, 24, ink);
    rect(33, 76, 5, 23, '#4a3022');
    // Jagged asymmetric multi-tier Lapland pine boughs (deep shadows, mid green, uneven pillowy snow caps)
    const tiers = [
      { cy: 62, y2: 88, lx: 4, rx: 67, dl: 2, dr: -3 },
      { cy: 46, y2: 72, lx: 9, rx: 63, dl: -2, dr: 2 },
      { cy: 31, y2: 55, lx: 15, rx: 58, dl: 3, dr: -1 },
      { cy: 17, y2: 39, lx: 21, rx: 52, dl: -1, dr: 2 },
      { cy: 4, y2: 24, lx: 27, rx: 45, dl: 0, dr: 0 }
    ];
    for (let i = 0; i < tiers.length; i++) {
      const t = tiers[i];
      const cx = 36 + (i % 2 === 0 ? -1 : 1);
      // Deep shadow pine bough silhouette with jagged drooping tips
      poly([
        [cx, t.cy],
        [t.rx - 6, t.cy + 11], [t.rx, t.y2 + t.dr], [t.rx - 12, t.y2 - 4],
        [cx + 10, t.y2 + 2], [cx, t.y2 - 4], [cx - 9, t.y2 + 3],
        [t.lx + 11, t.y2 - 3], [t.lx, t.y2 + t.dl], [t.lx + 5, t.cy + 10]
      ], '#0c2422', ink);
      // Mid-tone pine foliage facets
      poly([
        [cx, t.cy + 2],
        [t.rx - 8, t.cy + 12], [t.rx - 3, t.y2 - 4],
        [cx + 8, t.y2 - 2], [cx - 2, t.y2 - 6],
        [t.lx + 4, t.y2 - 5], [t.lx + 7, t.cy + 11]
      ], '#1b4740');
      // Asymmetric snow-laden pillowy drifts resting on top-left/right limbs
      oval(cx - Math.round((cx - t.lx) * 0.42), t.cy + 10, Math.max(5, Math.round((cx - t.lx) * 0.48)), 5, '#dceaf7');
      oval(cx + Math.round((t.rx - cx) * 0.36), t.cy + 12, Math.max(4, Math.round((t.rx - cx) * 0.42)), 4, '#cfe0f0');
      oval(cx, t.cy + 6, Math.max(4, Math.round((t.rx - t.lx) * 0.24)), 5, '#e6f1fc');
      oval(cx - 2, t.cy + 5, Math.max(3, Math.round((t.rx - t.lx) * 0.16)), 3, '#ffffff');
      // Subtle warm golden fairy-light specks nestled under the snow boughs
      rect(cx - Math.round((cx - t.lx) * 0.45), t.y2 - 5, 2, 2, '#ffd87a');
      rect(cx + Math.round((t.rx - cx) * 0.32), t.y2 - 4, 2, 2, (i & 1) ? '#ffe8a8' : '#7ae8ff');
    }
  });

  // Second distinct botanical silhouette: taller, narrower wind-leaned festive Lapland spruce
  const festiveSpruce = prop(64, 112, [18, 10], g => {
    const { rect, poly, oval, shadow, ink } = g;
    shadow(32, 106, 21, 4);
    rect(29, 82, 7, 24, ink);
    rect(30, 82, 4, 23, '#452b1e');
    const tiers = [
      { cy: 66, y2: 94, lx: 8,  rx: 57, ox: 0 },
      { cy: 50, y2: 76, lx: 11, rx: 54, ox: 1 },
      { cy: 36, y2: 60, lx: 14, rx: 51, ox: 2 },
      { cy: 23, y2: 45, lx: 18, rx: 48, ox: 2 },
      { cy: 12, y2: 31, lx: 22, rx: 44, ox: 3 },
      { cy: 3,  y2: 19, lx: 26, rx: 41, ox: 3 }
    ];
    for (let i = 0; i < tiers.length; i++) {
      const t = tiers[i];
      const cx = 32 + t.ox;
      poly([
        [cx, t.cy],
        [t.rx - 4, t.cy + 11], [t.rx, t.y2 - 1], [t.rx - 10, t.y2 - 5],
        [cx + 6, t.y2 + 2], [cx - 3, t.y2 - 4], [t.lx + 9, t.y2 + 1],
        [t.lx, t.y2 - 2], [t.lx + 5, t.cy + 10]
      ], '#0b211f', ink);
      poly([
        [cx, t.cy + 2],
        [t.rx - 6, t.cy + 12], [t.rx - 3, t.y2 - 5],
        [cx + 4, t.y2 - 2], [cx - 4, t.y2 - 6],
        [t.lx + 4, t.y2 - 5], [t.lx + 7, t.cy + 10]
      ], '#184239');
      // Crisp asymmetric snow crown tilted with prevailing breeze
      oval(cx + 4, t.cy + 8, Math.max(4, Math.round((t.rx - cx) * 0.44)), 3, '#e6f1fc');
      oval(cx - 5, t.cy + 11, Math.max(3, Math.round((cx - t.lx) * 0.36)), 3, '#cfe0f0');
      oval(cx + 1, t.cy + 5, Math.max(3, Math.round((t.rx - t.lx) * 0.22)), 2, '#ffffff');
      // Warm spiral amber fairy lights wrapping the narrow spruce
      const fx = cx + ((i & 1) ? 4 : -4);
      rect(fx, t.y2 - 7, 2, 2, '#ffd86b');
      rect(fx + 1, t.y2 - 7, 1, 1, '#ffffff');
      if (i < 4) {
        rect(cx - ((i & 1) ? 8 : -7), t.y2 - 5, 2, 2, '#ffae42');
      }
    }
    // Crimson velvet ribbon bow near the crown
    rect(32, 16, 6, 3, '#c42b2b');
    rect(34, 17, 2, 5, '#e03640');
    rect(31, 19, 2, 3, '#a82028');
  });

  // 4 new village-filling Lapland props
  const skateHut = prop(76, 66, [54, 14], g => {
    const { rect, frame, block, poly, line, sign, shadow, ink } = g;
    shadow(38, 61, 34, 4);
    // Wooden skate rack leaning on left side
    frame(4, 34, 10, 26, '#593624', ink);
    rect(6, 40, 6, 2, '#9e683a');
    rect(6, 49, 6, 2, '#9e683a');
    rect(7, 36, 4, 3, '#d9e8fa');
    rect(7, 45, 4, 3, '#b82830');
    rect(3, 33, 12, 2, '#e6f1fc');

    block(14, 24, 52, 36, '#234c6e', '#153047', '#356c96', 6);
    // Glowing golden skate-rental counter window
    frame(19, 31, 42, 16, ink);
    rect(21, 33, 38, 12, '#ffd87a');
    rect(21, 33, 38, 4, '#e09a48');
    // Tiny hanging ice skate silhouettes inside window
    for (let i = 0; i < 3; i++) {
      const sx = 26 + i * 12;
      rect(sx, 36, 3, 5, '#edf5fc');
      rect(sx, 41, 5, 1, '#9ab4cf');
    }
    frame(18, 46, 44, 4, '#85553b', ink);
    rect(19, 47, 42, 1, '#bd8562');
    // Steep snow-laden gable roof
    poly([[8, 26], [40, 5], [72, 26]], '#3c261c', ink);
    poly([[6, 24], [40, 2], [74, 24], [70, 28], [40, 9], [10, 28]], '#dceaf7', '#7c99be');
    poly([[14, 21], [40, 5], [66, 21], [60, 22], [40, 10], [20, 22]], '#ffffff');
    // Hanging brass lantern & crisp SKATES sign
    line(66, 28, 72, 28, '#242c3e', 1);
    frame(68, 30, 5, 6, '#ffd46e', ink);
    rect(69, 31, 3, 4, '#fff5cc');
    sign(40, 14, 'SKATES', '#1f5e46', '#ffd87a', 1);
  });

  const glogiTable = prop(36, 34, [24, 10], g => {
    const { rect, frame, oval, shadow, ink } = g;
    shadow(18, 29, 13, 3);
    // Snow-dusted oak barrel pub table
    frame(8, 14, 20, 15, '#6e4226', ink);
    rect(10, 15, 5, 13, '#945d3a');
    rect(21, 15, 4, 13, '#472a18');
    rect(8, 18, 20, 2, '#3d4659');
    rect(8, 25, 20, 2, '#3d4659');
    // Table top & crimson wool runner
    oval(18, 13, 14, 5, ink);
    oval(18, 13, 13, 4, '#8c5636');
    rect(10, 10, 16, 6, '#b82830');
    rect(10, 11, 16, 1, '#ffd45e');
    // Two steaming ceramic glögi mugs + warm brass candle
    frame(11, 7, 4, 5, '#f2e8dc', ink);
    frame(21, 7, 4, 5, '#f2e8dc', ink);
    rect(12, 3, 1, 2, '#fff5dc');
    rect(22, 3, 1, 2, '#fff5dc');
    rect(16, 6, 4, 5, '#ffd46e');
    rect(17, 7, 2, 3, '#fff9d6');
  });

  const miniSprucePlanter = prop(30, 46, [16, 8], g => {
    const { rect, frame, poly, oval, shadow, ink } = g;
    shadow(15, 42, 10, 2);
    // Carved Nordic wooden planter box with snow rim
    frame(6, 31, 18, 11, '#593624', ink);
    rect(8, 33, 14, 2, '#8a593c');
    rect(5, 30, 20, 2, '#e6f1fc');
    // Compact 3-tier snow-laden spruce
    const tiers = [[20, 32, 12], [11, 23, 10], [3, 15, 7]];
    for (let i = 0; i < tiers.length; i++) {
      const [top, bot, hw] = tiers[i];
      poly([[15, top], [15 + hw, bot], [15 - hw, bot]], '#143b30', ink);
      oval(15 - Math.round(hw * 0.4), top + 5, Math.max(2, Math.round(hw * 0.35)), 2, '#dceaf7');
      oval(15 + Math.round(hw * 0.3), top + 4, Math.max(2, Math.round(hw * 0.32)), 2, '#f5f9fd');
      rect(15 - Math.round(hw * 0.5) + (i & 1) * 4, bot - 4, 2, 2, '#ffd86b');
    }
    rect(13, 2, 4, 3, '#e03640');
    rect(14, 1, 2, 2, '#ffd86b');
  });

  const sleighBusStop = prop(26, 54, [10, 6], g => {
    const { rect, frame, oval, sign, shadow, ink } = g;
    shadow(13, 50, 7, 2);
    // Candy-cane striped wooden post
    frame(11, 12, 4, 38, '#f7fbff', ink);
    for (let y = 14; y < 48; y += 6) {
      rect(12, y, 2, 3, '#c42b2b');
    }
    frame(8, 46, 10, 5, '#4d3020', ink);
    // Timber timetable plaque
    frame(4, 24, 18, 12, '#6e4226', ink);
    rect(6, 26, 14, 8, '#f2e8dc');
    rect(7, 28, 12, 1, '#5c3c2e');
    rect(7, 30, 9, 1, '#5c3c2e');
    rect(7, 32, 11, 1, '#5c3c2e');
    // Hanging brass snow-capped lantern
    rect(15, 16, 6, 2, '#a67b2e');
    oval(20, 21, 3, 4, ink);
    oval(20, 21, 2, 3, '#ffd87a');
    rect(20, 20, 1, 1, '#ffffff');
    // Crisp top BUS sign
    sign(13, 4, 'BUS', '#b8242c', '#ffd87a', 1);
  });

  PC.WorldLayout.defineProps(world, {
    ...furniture(),
    christmasTree,
    glogiStall,
    toyShopStall,
    postiBooth,
    laplandCraftStall,
    iceReindeer,
    worldSignpost,
    arcticPostbox,
    firepit,
    photoSleigh,
    giftPile,
    snowman,
    snowLantern,
    santaLamp,
    peltBench,
    tykkySpruce,
    festiveSpruce,
    skateHut,
    glogiTable,
    miniSprucePlanter,
    sleighBusStop
  });

  // --- 2. Articulated Hero Entities via PixelCity.ActorKit (Strict Zero-GC) ---

  const DEER_BODY = '#8c5f3b';
  const DEER_LIT = '#b88358';
  const DEER_DARK = '#543620';
  const DEER_BELLY = '#e0cfb8';
  const ANTLER = '#c9a46d';
  const SLEIGH_RED = '#b81d26';
  const SLEIGH_HI = '#e03640';
  const SLEIGH_GOLD = '#f2c14e';
  const GOLD_HI = '#fff0a6';
  const HARNESS = '#3d2214';
  const SANTA_RED = '#c9242d';
  const SANTA_FUR = '#f5f7fa';
  const SANTA_SKIN = '#f2c8aa';
  const SACK_TAN = '#9e7348';
  const RUDOLPH_NOSE = '#ff2e43';

  function drawReindeer(sctx, R, ox, oy, phase, isLead) {
    const stride = Math.sin(phase);
    const lift = Math.cos(phase);
    const fX = Math.round(stride * 5);
    const fY = Math.round(Math.max(0, -lift) * 3);
    const rX = Math.round(-stride * 5);
    const rY = Math.round(Math.max(0, lift) * 3);

    // Far legs
    R.drawTaperedCapsule(sctx, ox - 8, oy + 2, ox - 11 + rX, oy + 9 - rY, 2.2, 1.3, DEER_DARK);
    R.drawTaperedCapsule(sctx, ox + 6, oy + 2, ox + 9 + fX, oy + 9 - fY, 2.2, 1.3, DEER_DARK);

    // Torso, cream chest & sunlit back
    R.drawTaperedCapsule(sctx, ox - 9, oy, ox + 7, oy - 1, 4.4, 5.0, DEER_BODY);
    R.drawTaperedCapsule(sctx, ox - 7, oy + 2, ox + 6, oy + 2, 2.4, 2.6, DEER_BELLY);
    R.drawTaperedCapsule(sctx, ox - 8, oy - 2, ox + 6, oy - 3, 2.2, 2.6, DEER_LIT);
    // Short white-tipped tail
    R.fillDisc(sctx, ox - 11, oy - 2, 2, DEER_BELLY);

    // Near galloping legs
    R.drawTaperedCapsule(sctx, ox - 6, oy + 2, ox - 8 - rX, oy + 10 - fY, 2.3, 1.4, DEER_BODY);
    R.drawTaperedCapsule(sctx, ox + 5, oy + 2, ox + 10 - fX, oy + 10 - rY, 2.3, 1.4, DEER_BODY);
    // Dark hooves
    R.fillDisc(sctx, ox - 8 - rX, oy + 10 - fY, 1.3, '#1f1814');
    R.fillDisc(sctx, ox + 10 - fX, oy + 10 - rY, 1.3, '#1f1814');

    // Neck, snout & golden collar
    const hx = ox + 12;
    const hy = oy - 9 + Math.round(stride * 1.1);
    R.drawTaperedCapsule(sctx, ox + 6, oy - 2, hx, hy, 3.6, 2.6, DEER_BODY);
    R.drawTaperedCapsule(sctx, hx, hy, hx + 6, hy + 1, 2.4, 1.5, DEER_LIT);
    R.drawLine1px(sctx, ox + 6, oy - 4, ox + 10, oy + 1, SLEIGH_RED);
    R.fillDisc(sctx, ox + 9, oy + 1, 1.5, SLEIGH_GOLD);

    // Eye & nose (glowing ruby nose on lead reindeer Rudolph!)
    R.fillDisc(sctx, hx + 2, hy - 1, 0.8, '#141824');
    if (isLead) {
      R.fillDisc(sctx, hx + 7, hy + 1, 2.2, RUDOLPH_NOSE);
      R.fillDisc(sctx, hx + 7, hy, 0.9, '#ffd6db');
    } else {
      R.fillDisc(sctx, hx + 6, hy + 1, 1.2, '#1f1814');
    }

    // Branched golden-brown antlers
    R.drawLine1px(sctx, hx - 1, hy - 2, hx - 6, hy - 10, ANTLER);
    R.drawLine1px(sctx, hx - 3, hy - 6, hx - 1, hy - 11, ANTLER);
    R.drawLine1px(sctx, hx - 5, hy - 8, hx - 9, hy - 9, ANTLER);
    R.drawLine1px(sctx, hx + 1, hy - 2, hx - 2, hy - 10, '#e8cfa0');
    R.drawLine1px(sctx, hx - 1, hy - 6, hx + 3, hy - 10, '#e8cfa0');
  }

  // Hoisted passenger colors (Strict Zero-GC!)
  const PAX_COATS = ['#2b7fd4', '#26805c', '#e09a2b', '#8c3b9c', '#34a8b8', '#c9404b'];
  const PAX_HATS = ['#f5e8c8', '#ff6454', '#7cf0ff', '#ffe07a', '#ff9cd6', '#ffffff'];
  const CANOPY_GREEN = '#1a4f3d';
  const CANOPY_CREAM = '#f2e8d5';
  const CANOPY_DARK = '#0f3025';
  const CANOPY_SNOW = '#e6f1fc';

  // Long bus-like articulated Passenger Santa Sleigh-Bus (~176px) pulled by 3 reindeer!
  function drawSantaSleigh(sctx, _ent, R) {
    const st = world._directorState;
    if (!st) return;

    const dir = st.sleighDir >= 0 ? 1 : -1;
    const gallop = st.sleighGallop || 0;
    const t = st.time || 0;
    const rideBob = Math.round(Math.sin(gallop * 2) * 0.65);

    sctx.save();
    sctx.translate(98, 42 + rideBob);
    sctx.scale(dir, 1);

    // 1. Harness reins linking all 3 galloping reindeer back to the sleigh-bus bow
    R.drawLine1px(sctx, 14, 1, 78, -2, HARNESS);
    R.drawLine1px(sctx, 14, 3, 74, 0, SLEIGH_GOLD);

    // 2. Three articulated galloping reindeer in tandem (Rudolph leading!)
    drawReindeer(sctx, R, 34, 3, gallop + 2.1, false);
    drawReindeer(sctx, R, 56, 2, gallop + 1.05, false);
    drawReindeer(sctx, R, 78, 1, gallop, true);

    // 3. Long continuous curled golden steel runners & 5 brass support struts
    R.drawLine1px(sctx, -86, 13, 19, 13, SLEIGH_GOLD);
    R.drawLine1px(sctx, -86, 14, 19, 14, '#b88628');
    R.drawTaperedCapsule(sctx, 19, 13, 24, 6, 1.5, 1.0, SLEIGH_GOLD);
    R.fillDisc(sctx, 23, 5, 1.6, GOLD_HI);
    for (let sx = -80; sx <= 10; sx += 22) {
      R.drawLine1px(sctx, sx, 9, sx, 13, SLEIGH_GOLD);
    }

    // 4. Rear luggage gift rack & glowing ruby tail-lantern
    sctx.fillStyle = '#26805c';
    sctx.fillRect(-91, -4, 6, 7);
    sctx.fillStyle = '#ffd86b';
    sctx.fillRect(-89, -4, 2, 7);
    sctx.fillStyle = '#2d5894';
    sctx.fillRect(-90, -10, 5, 6);
    sctx.fillStyle = '#e6f1fc';
    sctx.fillRect(-88, -10, 1, 6);
    R.fillDisc(sctx, -90, 5, 1.8, '#ff3b47');
    R.fillDisc(sctx, -90, 4, 0.8, '#ffd6db');

    // 5. Santa Claus seated at the front helm driving & waving
    R.fillEllipse(sctx, 2, -5, 5, 6, SANTA_RED);
    sctx.fillStyle = '#141824';
    sctx.fillRect(-3, -3, 10, 2);
    sctx.fillStyle = SLEIGH_GOLD;
    sctx.fillRect(1, -3, 3, 2);
    R.fillDisc(sctx, 3, -13, 3.6, SANTA_SKIN);
    R.fillEllipse(sctx, 5, -10, 3.5, 2.5, SANTA_FUR);
    R.drawTaperedCapsule(sctx, 1, -16, -5, -20, 2.4, 1.3, SANTA_RED);
    sctx.fillStyle = SANTA_FUR;
    sctx.fillRect(-1, -17, 8, 2);
    R.fillDisc(sctx, -6, -20, 1.6, SANTA_FUR);
    const waveY = -12 + Math.round(Math.sin(t * 5.2) * 2.5);
    R.drawTaperedCapsule(sctx, 5, -6, 10, waveY, 1.9, 1.4, SANTA_RED);
    R.fillDisc(sctx, 10, waveY, 1.5, SANTA_FUR);

    // 6. Six waving winter passengers seated inside the sightseeing coach!
    for (let i = 0; i < 6; i++) {
      const px = -76 + i * 13;
      const pBob = Math.round(Math.sin(t * 4.5 + i * 1.1) * 0.7);
      const py = -5 + pBob;
      // Coat torso
      sctx.fillStyle = PAX_COATS[i];
      sctx.fillRect(px - 3, py - 2, 7, 6);
      // Warm head
      sctx.fillStyle = '#f2ccb0';
      sctx.fillRect(px - 2, py - 6, 5, 4);
      // Knit hat & white pom-pom
      sctx.fillStyle = PAX_HATS[i];
      sctx.fillRect(px - 2, py - 9, 5, 3);
      sctx.fillStyle = '#ffffff';
      sctx.fillRect(px, py - 10, 2, 1);
      // Dark eye pixel
      sctx.fillStyle = '#141b2c';
      sctx.fillRect(px + 2, py - 5, 1, 1);
      // Alternating waving mittened hands
      if ((i & 1) === 0 || Math.sin(t * 4.0 + i) > 0.25) {
        const wy = py - 8 + Math.round(Math.sin(t * 6.0 + i * 1.7) * 2);
        sctx.fillStyle = PAX_COATS[i];
        sctx.fillRect(px + 4, wy + 1, 2, 4);
        sctx.fillStyle = '#ffe07a';
        sctx.fillRect(px + 4, wy, 2, 2);
      }
    }

    // 7. Canopy stanchions (brass posts) supporting the open sightseeing roof
    sctx.fillStyle = SLEIGH_GOLD;
    for (let sx = -82; sx <= -4; sx += 19) {
      sctx.fillRect(sx, -16, 2, 18);
    }

    // 8. Extended crimson-and-gold sightseeing coach chassis (-86 .. +16)
    sctx.fillStyle = SLEIGH_RED;
    sctx.fillRect(-86, 2, 100, 8);
    sctx.fillRect(-86, -4, 5, 8);
    sctx.fillRect(10, -2, 7, 10);
    // Bright crimson bevel highlight
    sctx.fillStyle = SLEIGH_HI;
    sctx.fillRect(-84, 3, 95, 2);
    // Decorative gold side panel trim & miniature brass side windows
    sctx.fillStyle = '#2d1c16';
    for (let wx = -78; wx <= -10; wx += 13) {
      sctx.fillRect(wx, 5, 9, 3);
      sctx.fillStyle = '#ffd87a';
      sctx.fillRect(wx + 1, 6, 7, 1);
      sctx.fillStyle = '#2d1c16';
    }
    // Gold filigree rails & curved front bow dash
    R.drawLine1px(sctx, -86, 2, 15, 2, SLEIGH_GOLD);
    R.drawLine1px(sctx, -86, 10, 15, 10, '#c79544');
    R.drawLine1px(sctx, 15, 2, 18, -3, GOLD_HI);
    // Glowing brass front headlamp
    R.fillDisc(sctx, 17, 4, 2.1, '#ffd87a');
    R.fillDisc(sctx, 18, 4, 1.0, '#fffdf0');

    // 9. Striped pine-green & cream sightseeing canopy roof + snow dusting + fairy lights!
    sctx.fillStyle = CANOPY_DARK;
    sctx.fillRect(-85, -21, 86, 6);
    for (let cx = -84; cx < 0; cx += 8) {
      sctx.fillStyle = (((cx + 84) >> 3) & 1) === 0 ? CANOPY_GREEN : CANOPY_CREAM;
      sctx.fillRect(cx, -20, 8, 4);
    }
    // Snow blanket dusting canopy top
    sctx.fillStyle = CANOPY_SNOW;
    sctx.fillRect(-84, -22, 84, 2);
    // Glowing golden & cyan fairy bulbs along canopy eave
    const bPhase = Math.floor(t * 4);
    for (let bx = -80; bx <= -6; bx += 9) {
      const alt = (bPhase + Math.abs(bx)) % 3;
      sctx.fillStyle = alt === 0 ? '#ffd86b' : (alt === 1 ? '#8cf3ff' : '#ff6454');
      sctx.fillRect(bx, -15, 2, 2);
    }

    sctx.restore();
  }

  const FOX_WHITE = '#f2f7fc';
  const FOX_SHADE = '#c4d4e6';
  const FOX_DARK = '#252d40';

  function drawArcticFox(sctx, _ent, R) {
    const st = world._directorState;
    if (!st) return;

    const dir = st.foxDir >= 0 ? 1 : -1;
    const phase = st.foxPhase || 0;
    const step = Math.sin(phase);
    const bounce = Math.round(Math.abs(step) * 1.6);

    sctx.save();
    sctx.translate(22, 16 - bounce);
    sctx.scale(dir, 1);

    // Fluffy dark-tipped wagging tail
    const tailWag = Math.round(Math.cos(phase) * 2);
    R.drawTaperedCapsule(sctx, -6, 1, -15, -2 + tailWag, 3.0, 2.4, FOX_WHITE);
    R.fillDisc(sctx, -16, -2 + tailWag, 1.8, FOX_SHADE);

    // Far trotting legs
    R.drawTaperedCapsule(sctx, -5, 3, -6 - Math.round(step * 4), 9, 1.6, 1.0, FOX_SHADE);
    R.drawTaperedCapsule(sctx, 5, 3, 6 + Math.round(step * 4), 9, 1.6, 1.0, FOX_SHADE);

    // Compact snowy body
    R.drawTaperedCapsule(sctx, -6, 2, 6, 1, 3.4, 3.6, FOX_WHITE);
    R.drawTaperedCapsule(sctx, -5, 3, 5, 3, 2.0, 2.0, FOX_SHADE);

    // Near trotting legs
    R.drawTaperedCapsule(sctx, -4, 3, -4 + Math.round(step * 4), 9, 1.7, 1.0, FOX_WHITE);
    R.drawTaperedCapsule(sctx, 6, 3, 6 - Math.round(step * 4), 9, 1.7, 1.0, FOX_WHITE);

    // Head, pointed Arctic ears, dark eye & tiny nose
    R.fillDisc(sctx, 9, -2, 3.5, FOX_WHITE);
    R.drawTaperedCapsule(sctx, 10, -1, 15, 0, 2.0, 1.0, FOX_WHITE);
    R.drawLine1px(sctx, 7, -5, 6, -9, FOX_SHADE);
    R.drawLine1px(sctx, 10, -5, 10, -9, FOX_WHITE);
    sctx.fillStyle = FOX_DARK;
    sctx.fillRect(11, -3, 1, 1);
    sctx.fillRect(15, 0, 1, 1);

    sctx.restore();
  }

  world.createEntities = function () {
    const state = world._directorState || (world._directorState = {
      time: 0, auroraIntensity: 0.55,
      sleighX: 1020, sleighY: 642, sleighZ: 0, sleighDir: -1, sleighPitch: 0, sleighGallop: 0, sleighFlying: false,
      foxX: 180, foxY: 688, foxDir: 1, foxPhase: 0
    });

    // 1. Long articulated Passenger Santa Sleigh-Bus & 3 galloping reindeer (Rudolph!)
    const sleigh = createArticulatedEntity({
      id: 'santa_sleigh',
      x: state.sleighX,
      y: state.sleighY,
      z: state.sleighZ,
      yBaseOffset: 2,
      manualYBase: true,
      state: state,
      surfaceWidth: 196,
      surfaceHeight: 68,
      offsetX: -98,
      offsetY: -54,
      outlineRgb: [18, 22, 38],
      update(ent) {
        ent.x = state.sleighX;
        ent.y = state.sleighY;
        ent.z = state.sleighZ;
        ent.yBase = Math.max(438, Math.round(state.sleighY + 2));
      },
      renderShadow(ctx, ent, R) {
        ctx.globalAlpha = 0.36;
        R.fillEllipse(ctx, ent.x, ent.y + 2, 84, 6, '#141b2c');
        ctx.globalAlpha = 1;
      },
      renderOnSurface(sctx, ent, R) {
        drawSantaSleigh(sctx, ent, R);
      }
    });

    // 2. Cute bounding white Arctic fox near the snowy edges
    const fox = createArticulatedEntity({
      id: 'arctic_fox',
      x: state.foxX,
      y: state.foxY,
      z: 0,
      yBaseOffset: 2,
      manualYBase: true,
      state: state,
      surfaceWidth: 44,
      surfaceHeight: 28,
      offsetX: -22,
      offsetY: -22,
      outlineRgb: [22, 32, 52],
      update(ent) {
        ent.x = state.foxX;
        ent.y = state.foxY;
        ent.yBase = Math.round(state.foxY + 2);
      },
      renderShadow(ctx, ent, R) {
        ctx.globalAlpha = 0.30;
        R.fillEllipse(ctx, ent.x, ent.y + 1, 10, 2, '#162034');
        ctx.globalAlpha = 1;
      },
      renderOnSurface(sctx, ent, R) {
        drawArcticFox(sctx, ent, R);
      }
    });

    return [sleigh, fox];
  };
})(window);
