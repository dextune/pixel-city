/* Bespoke Cairo foreground props built with StreetKit. */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const { prop, furniture } = PC.StreetKit;

  // 1. Khan el-Khalili Spice & Brass Lantern Bazaar stall
  const spiceStall = prop(114, 88, [92, 20], g => {
    const { rect, frame, block, poly, awning, sign, shadow, ink } = g;
    shadow(57, 83, 53, 4);
    // Warm cedar & limestone bazaar kiosk body
    block(8, 30, 88, 52, '#6e452e', '#40251a', '#a36e48', 10);
    // Warm glowing interior niche with carved arches
    frame(14, 38, 76, 24, '#241815');
    rect(16, 40, 72, 20, '#ffd275');
    rect(16, 40, 72, 6, '#d9883b');
    // Hanging pierced brass fanous lanterns along top of stall opening
    for (const lx of [22, 42, 62, 78]) {
      rect(lx + 2, 38, 2, 4, ink);
      frame(lx, 41, 6, 8, '#e8a838');
      rect(lx + 1, 43, 4, 4, '#fff2c2');
      rect(lx + 2, 49, 2, 2, '#b87224');
    }
    // Colorful conical spice pyramids in wooden bowls on counter
    const spices = [
      [18, '#c9322b', '#eb5b49'], // crimson paprika
      [34, '#e8a825', '#ffd859'], // golden turmeric
      [50, '#d95b26', '#f78848'], // saffron-orange curry
      [66, '#7a223b', '#b53f5e']  // deep sumac
    ];
    for (let i = 0; i < spices.length; i++) {
      const [sx, dark, hi] = spices[i];
      poly([[sx, 57], [sx + 7, 48], [sx + 14, 57]], dark, ink);
      poly([[sx + 3, 56], [sx + 7, 50], [sx + 9, 56]], hi);
      frame(sx - 1, 56, 16, 4, '#8c5a38');
    }
    // Carved mashrabiya wood counter & lower apron
    frame(7, 60, 90, 6, '#9e6840');
    rect(8, 61, 88, 2, '#d49d6a');
    rect(12, 67, 80, 13, '#4a2d1e');
    for (let x = 16; x < 90; x += 8) {
      rect(x, 68, 6, 11, '#6e452e');
      rect(x + 2, 70, 2, 7, '#2e1a12');
    }
    // Striped crimson & desert-gold bazaar awning
    awning(8, 17, 94, 15, '#c93832', '#f5c768');
    sign(56, 2, 'SPICES', '#8f2420', '#fff0cf', 2);
    sign(56, 67, 'BAZAAR', '#2b1b15', '#ffd275', 1);
  });

  // 2. Cairo Street Food & Mint Tea Kiosk (Koshari)
  const koshariStall = prop(112, 86, [90, 20], g => {
    const { rect, frame, block, awning, oval, sign, shadow, ink } = g;
    shadow(56, 81, 51, 4);
    block(8, 28, 86, 52, '#dfc08e', '#8c6b47', '#f5deb3', 10);
    // Warm sunlit kitchen opening
    frame(14, 36, 74, 24, '#241815');
    rect(16, 38, 70, 20, '#ffcb6b');
    rect(16, 38, 70, 6, '#cc7635');
    // Steaming hammered copper koshari cauldron & serving bowls
    frame(20, 47, 22, 11, '#b85a2c');
    rect(22, 48, 18, 3, '#eb8c52');
    rect(24, 52, 14, 4, '#8c3d19');
    // Rising koshari steam wisps
    rect(26, 41, 2, 4, '#fff5db');
    rect(32, 39, 2, 5, '#fff5db');
    rect(37, 42, 2, 3, '#fff5db');
    // Brass samovar tea urn & glowing emerald-mint tea glasses
    frame(50, 43, 12, 15, '#d99e32');
    rect(52, 45, 4, 11, '#ffe082');
    rect(54, 40, 4, 3, '#a36b1a');
    for (let i = 0; i < 3; i++) {
      const gx = 66 + i * 6;
      frame(gx, 51, 5, 7, '#a8e0d8');
      rect(gx + 1, 53, 3, 4, '#b84b24');
      rect(gx + 2, 52, 2, 2, '#5ca856');
    }
    // Turquoise ceramic tile counter & lower panel
    frame(7, 58, 88, 6, '#246b75');
    rect(8, 59, 86, 2, '#4ba8b0');
    rect(12, 65, 78, 13, '#1f4f5c');
    for (let x = 16; x < 88; x += 10) {
      rect(x, 67, 8, 9, '#2c7785');
      oval(x + 4, 71, 2, 2, '#f5c768');
    }
    // Striped turquoise & amber awning
    awning(8, 16, 92, 14, '#246b75', '#f5b856');
    sign(54, 2, 'KOSHARI', '#1c4d59', '#ffd275', 2);
    sign(54, 65, 'TEA', '#6e361c', '#fff0cf', 1);
  });

  // 3. Handwoven Egyptian Carpet Display Rack
  const carpetRack = prop(74, 68, [56, 14], g => {
    const { rect, frame, poly, shadow, ink } = g;
    shadow(37, 63, 32, 4);
    // Carved dark-cedar wooden display frame
    frame(6, 10, 6, 54, '#5c3824');
    frame(62, 10, 6, 54, '#5c3824');
    rect(7, 12, 2, 50, '#8c5a38');
    rect(63, 12, 2, 50, '#8c5a38');
    frame(2, 8, 70, 6, '#784b30');
    rect(4, 9, 66, 2, '#b87d52');
    // Three richly patterned handwoven carpets draped side-by-side
    // Left: Crimson & gold diamond rug
    frame(12, 14, 16, 40, '#b82e28');
    rect(14, 16, 12, 36, '#d9483b');
    poly([[20, 20], [25, 28], [20, 36], [15, 28]], '#f5c768');
    poly([[20, 24], [22, 28], [20, 32], [18, 28]], '#245675');
    rect(14, 42, 12, 3, '#f5c768');
    // Center: Lapis & turquoise star medallion rug
    frame(29, 14, 16, 42, '#1e3e6e');
    rect(31, 16, 12, 38, '#2d5c94');
    poly([[37, 21], [42, 31], [37, 41], [32, 31]], '#4ba8b0');
    rect(35, 29, 4, 4, '#ffd275');
    rect(31, 18, 12, 2, '#f5c768');
    rect(31, 46, 12, 2, '#f5c768');
    // Right: Saffron & terracotta striped kilim
    frame(46, 14, 16, 39, '#d4882a');
    rect(48, 16, 12, 35, '#f0b24a');
    for (let y = 19; y < 48; y += 7) {
      rect(48, y, 12, 3, (y % 14 === 5) ? '#a83428' : '#245675');
      rect(51, y + 1, 6, 1, '#fff0cf');
    }
    // White wool fringes along bottom edge of all three rugs
    for (let x = 13; x < 61; x += 3) {
      rect(x, 54, 1, 4, '#f2e8d5');
    }
  });

  // 4. Ornate Egyptian Filigree Brass Lantern Post (Fanous Lamp)
  const brassLamp = prop(28, 64, [10, 8], g => {
    const { rect, frame, poly, shadow, ink } = g;
    shadow(14, 61, 10, 3);
    // Stepped sandstone & bronze base
    frame(8, 52, 12, 9, '#c7a273');
    rect(10, 53, 8, 2, '#f2dbb1');
    // Slender fluted bronze post
    frame(12, 22, 4, 32, '#4f3524');
    rect(13, 24, 1, 28, '#c79348');
    // Ornate curved lantern cradle
    rect(8, 22, 12, 2, ink);
    rect(9, 21, 10, 1, '#e8a838');
    // Glowing hexagonal filigree brass fanous lantern
    poly([[6, 12], [14, 4], [22, 12]], '#c7882c', ink);
    rect(13, 1, 2, 4, '#ffd275');
    frame(8, 12, 12, 13, '#8f5a1e');
    rect(10, 14, 8, 9, '#ffd275');
    rect(11, 15, 6, 7, '#fff5d1');
    // Vertical brass lattice muntin
    rect(13, 13, 2, 11, '#8f5a1e');
    rect(9, 18, 10, 1, '#8f5a1e');
  });

  // 5. Graceful Egyptian Date Palm Tree
  const datePalm = prop(92, 118, [16, 10], g => {
    const { rect, line, poly, oval, shadow, ink } = g;
    shadow(46, 113, 30, 5);
    // Gently curving ringed date-palm trunk
    for (let i = 0; i < 20; i++) {
      const ty = 42 + i * 3.6;
      const curve = Math.round(Math.sin(i * 0.14) * 4);
      const w = 7 + Math.floor(i * 0.18);
      const tx = 44 + curve - (w >> 1);
      rect(tx - 1, ty, w + 2, 4, ink);
      rect(tx, ty, w, 3, (i & 1) ? '#7d5336' : '#966644');
      rect(tx + 1, ty, 2, 2, '#c79367');
    }
    // Crown center
    const cx = 44, cy = 40;
    // Hanging golden date clusters beneath fronds
    for (const dx of [-8, 6]) {
      oval(cx + dx, cy + 7, 4, 5, '#b86a1f');
      oval(cx + dx - 1, cy + 6, 2, 3, '#f5b849');
    }
    // Radiating arching emerald palm fronds
    const fronds = [
      [-36, 12, -20, -6], [-32, -8, -16, -14], [-18, -26, -8, -16],
      [0, -32, 0, -18], [18, -26, 8, -16], [32, -8, 16, -14],
      [36, 12, 20, -6], [-26, 20, -14, 2], [26, 20, 14, 2]
    ];
    for (let i = 0; i < fronds.length; i++) {
      const [ex, ey, mx, my] = fronds[i];
      // Dark frond rib & underside
      poly([[cx, cy], [cx + mx, cy + my - 5], [cx + ex, cy + ey], [cx + mx, cy + my + 4]], '#1c3b28', ink);
      // Mid emerald leaf blades
      poly([[cx, cy - 1], [cx + mx, cy + my - 3], [cx + ex, cy + ey - 1], [cx + mx, cy + my + 2]], '#447d4a');
      // Sunlit golden-green top highlight
      line(cx, cy - 1, cx + mx, cy + my - 2, '#82bd68', 2);
      line(cx + mx, cy + my - 2, cx + ex, cy + ey - 1, '#6aa35d', 1);
    }
    oval(cx, cy, 6, 4, '#2c5938');
  });

  // 6. Low Egyptian Brass Ahwa Tea Table with Cushioned Stools
  const teaTable = prop(64, 44, [46, 14], g => {
    const { rect, frame, oval, shadow, ink } = g;
    shadow(32, 39, 26, 4);
    // Left & right cushioned wooden ahwa stools
    for (const sx of [6, 44]) {
      rect(sx + 2, 31, 3, 9, ink);
      rect(sx + 9, 31, 3, 9, ink);
      frame(sx, 25, 14, 8, '#6e452e');
      frame(sx + 1, 22, 12, 5, sx < 20 ? '#c93832' : '#246b75');
      rect(sx + 3, 23, 8, 2, sx < 20 ? '#eb6759' : '#4ba8b0');
    }
    // Carved folding wooden table base
    rect(26, 26, 3, 14, ink);
    rect(35, 26, 3, 14, ink);
    rect(28, 30, 8, 3, '#5c3824');
    // Hammered round brass tray tabletop
    oval(32, 23, 16, 6, ink);
    oval(32, 22, 14, 5, '#c7882c');
    oval(32, 21, 11, 3, '#f5c768');
    // Brass teapot, glowing mini lantern & two mint tea glasses
    frame(24, 15, 7, 7, '#d99e32');
    rect(26, 16, 3, 4, '#fff0cf');
    frame(32, 16, 4, 6, '#a8e0d8');
    rect(33, 18, 2, 3, '#c95228');
    frame(37, 17, 4, 5, '#a8e0d8');
    rect(38, 19, 2, 2, '#c95228');
  });

  // 7. Carved Rose-Granite Pharaonic Mini-Obelisk Monument
  const obelisk = prop(42, 92, [26, 14], g => {
    const { rect, frame, poly, shadow, ink } = g;
    shadow(21, 88, 18, 4);
    // Two-stepped sandstone pedestal plinth
    frame(5, 80, 32, 9, '#c7a273');
    rect(7, 81, 28, 2, '#f2dbb1');
    frame(9, 72, 24, 9, '#b88f60');
    rect(11, 73, 20, 2, '#e3c496');
    // Tapered Aswan rose-granite obelisk shaft (sunlit left, shaded right)
    poly([[12, 72], [15, 20], [27, 20], [30, 72]], '#b57b65', ink);
    poly([[13, 71], [16, 21], [21, 21], [21, 71]], '#d69c81');
    poly([[21, 71], [21, 21], [26, 21], [29, 71]], '#875444');
    // Subtle gold hieroglyph cartouche band down center
    rect(19, 28, 4, 36, '#6e3f32');
    for (let hy = 30; hy <= 60; hy += 6) {
      rect(20, hy, 2, 2, '#f5c768');
      rect(19, hy + 3, 4, 1, '#d99e32');
    }
    // Gleaming gilded pyramidion cap at apex
    poly([[15, 20], [21, 6], [27, 20]], '#e8a838', ink);
    poly([[16, 19], [21, 8], [21, 19]], '#ffe38f');
  });

  // 8. Artisan Papyrus Scroll & Terracotta Pottery Stand
  const papyrusStand = prop(62, 58, [44, 14], g => {
    const { rect, frame, oval, shadow, ink } = g;
    shadow(31, 54, 25, 4);
    // Wooden easel display board for painted papyrus scrolls
    rect(10, 40, 3, 14, ink);
    rect(39, 40, 3, 14, ink);
    frame(8, 10, 36, 32, '#5c3824');
    rect(10, 12, 32, 28, '#7d4f32');
    // Two unrolled painted papyrus scrolls with golden lotus & eye motifs
    frame(12, 14, 13, 24, '#f0d8a3');
    rect(14, 16, 9, 20, '#faecc8');
    rect(16, 19, 5, 3, '#245675');
    rect(17, 24, 3, 6, '#c93832');
    rect(15, 31, 7, 2, '#d99e32');
    frame(27, 14, 13, 24, '#f0d8a3');
    rect(29, 16, 9, 20, '#faecc8');
    oval(33, 22, 3, 2, '#246b75');
    rect(31, 26, 5, 5, '#e8a838');
    rect(30, 32, 7, 2, '#8c3b28');
    // Terracotta Egyptian pottery amphorae beside the stand
    oval(49, 44, 6, 9, ink);
    oval(49, 44, 5, 8, '#b85535');
    oval(47, 43, 2, 5, '#e07a52');
    rect(46, 33, 6, 4, '#b85535');
    rect(45, 32, 8, 2, '#e07a52');
    // Smaller painted jar in front
    oval(41, 48, 4, 5, ink);
    oval(41, 48, 3, 4, '#246b75');
    rect(39, 47, 4, 2, '#f5c768');
  });

  PC.WorldLayout.defineProps(PC.Worlds.cairo, {
    ...furniture(),
    spiceStall,
    koshariStall,
    carpetRack,
    brassLamp,
    datePalm,
    teaTable,
    obelisk,
    papyrusStand
  });
})(window);
