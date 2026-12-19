/* ==========================================================================
   World Pack: Salzburg, Austria — sprites.js (v2_r3 Full Structural Fix)
   14 bespoke handcrafted 16-bit Austrian Baroque & Alpine props:
   - Sphaera orb: open black tubular iron cage frame + monumental 46px golden
     sphere + 13px miniature white-shirt/black-trouser Balkenhol figure
   - Sculpted bronze Mozart monument: clear 3/4 face, eye/brow accent, rolled
     powdered wig & queue, frock coat tails, violin & gleaming bow
   - Pixel-tufted organic horse-chestnut tree (irregular jagged leaf clusters,
     ZERO round bowling-ball circles, ZERO vertical pill capsules)
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const world = PC.Worlds.salzburg;
  const { prop, furniture } = PC.StreetKit;

  const mozartkugelStall = prop(100, 80, [80, 18], g => {
    const { rect, frame, block, poly, oval, sign, shadow, ink } = g;
    shadow(50, 75, 45, 4);
    block(10, 26, 78, 48, '#284a70', '#18304d', '#4874a6', 8);
    frame(16, 34, 66, 20, ink);
    rect(18, 36, 62, 16, '#fff0c4');
    rect(18, 36, 62, 4, '#d9b56c');
    for (let i = 0; i < 5; i++) {
      oval(25 + i * 12, 47, 4, 4, i % 2 ? '#2c6eb5' : '#e8c45f');
      rect(24 + i * 12, 46, 2, 2, '#f5f9fd');
    }
    frame(9, 53, 80, 5, '#e8c45f', ink);
    rect(14, 60, 70, 12, '#1e3a5c');
    poly([[4, 28], [16, 12], [82, 12], [94, 28]], '#284a70', ink);
    for (let ax = 8; ax < 88; ax += 10) {
      rect(ax, 18, 5, 10, '#f5f1e8');
      rect(ax + 5, 18, 5, 10, '#3f6ea6');
    }
    sign(49, 2, 'MOZARTKUGEL', '#1f3f66', '#ffd87a', 1);
    sign(49, 60, 'FURST', '#8f2226', '#fff5e0', 1);
  });

  const strudelCafe = prop(100, 80, [80, 18], g => {
    const { rect, frame, block, poly, oval, sign, shadow, ink } = g;
    shadow(50, 75, 45, 4);
    block(10, 26, 78, 48, '#784836', '#4a2a1e', '#9e664f', 8);
    frame(16, 35, 66, 19, ink);
    rect(18, 37, 62, 15, '#ffd880');
    frame(22, 45, 26, 6, '#e8e2d3', ink);
    rect(24, 46, 22, 4, '#c9883e');
    rect(26, 46, 3, 2, '#f5e6c8');
    rect(34, 46, 3, 2, '#f5e6c8');
    for (let i = 0; i < 3; i++) {
      frame(53 + i * 9, 45, 6, 6, '#f5f1e8', ink);
      oval(56 + i * 9, 45, 2, 1, '#6e452c');
    }
    frame(9, 53, 80, 5, '#8c5a42', ink);
    rect(14, 60, 70, 12, '#4a2c22');
    poly([[4, 28], [16, 12], [82, 12], [94, 28]], '#8f2226', ink);
    for (let ax = 8; ax < 88; ax += 10) {
      rect(ax, 19, 5, 9, '#f5eee4');
      rect(ax + 5, 19, 5, 9, '#8f2226');
    }
    sign(49, 2, 'APFELSTRUDEL', '#8f2226', '#fff5e0', 1);
    sign(49, 60, 'CAFE', '#3b2820', '#ffd87a', 1);
  });

  const brezelBakery = prop(96, 78, [76, 18], g => {
    const { rect, frame, block, poly, oval, sign, shadow, ink } = g;
    shadow(48, 73, 44, 4);
    block(8, 26, 76, 46, '#966b43', '#5c3f24', '#bd8e5c', 8);
    frame(14, 34, 64, 20, ink);
    rect(16, 36, 60, 16, '#ffd275');
    for (let px = 22; px <= 68; px += 11) {
      oval(px, 43, 4, 4, '#c47b38');
      rect(px - 2, 43, 4, 2, '#ffd275');
    }
    frame(7, 53, 78, 5, '#b0804f', ink);
    rect(12, 60, 68, 11, '#593b22');
    poly([[2, 28], [16, 12], [78, 12], [92, 28]], '#a84b3b', ink);
    poly([[8, 26], [18, 15], [76, 15], [86, 26]], '#d96f55');
    sign(46, 2, 'BAKERY', '#8f2226', '#fff5e0', 1);
    sign(46, 60, 'BREZEL', '#3b2820', '#ffd87a', 1);
  });

  const musikKiosk = prop(88, 76, [70, 18], g => {
    const { rect, frame, block, poly, sign, shadow, ink } = g;
    shadow(44, 71, 40, 4);
    block(8, 24, 70, 46, '#2b5442', '#193629', '#467a63', 8);
    frame(14, 34, 58, 18, ink);
    rect(16, 36, 54, 14, '#ffe19e');
    for (let i = 0; i < 3; i++) {
      const vx = 22 + i * 16;
      rect(vx + 2, 38, 2, 6, '#3b2820');
      rect(vx, 42, 6, 7, '#a85a2c');
      rect(vx + 1, 43, 4, 4, '#d98a4a');
    }
    for (let i = 0; i < 6; i++) {
      rect(10 + i * 11, 27, 9, 4, i % 3 === 1 ? '#ffffff' : '#c9342b');
    }
    frame(7, 51, 72, 5, '#4a8c7d', ink);
    poly([[2, 26], [15, 11], [71, 11], [84, 26]], '#4a8c7d', ink);
    sign(43, 2, 'MUSIK', '#8f2226', '#fff5e0', 1);
    sign(43, 57, 'FESTIVAL', '#1f3d2d', '#ffd87a', 1);
  });

  // Monumental Sphaera: Open Black Tubular Iron Cage Base + 46px Golden Sphere + 13px Miniature Man!
  const sphaeraOrb = prop(58, 92, [34, 16], g => {
    const { rect, frame, oval, line, shadow, ink } = g;
    shadow(29, 86, 23, 5);
    // Authentic open dark-iron cylindrical lattice pedestal (transparent gaps between iron struts!)
    oval(29, 83, 15, 4, '#1b202e');
    oval(29, 83, 12, 2, '#cfc7b4'); // open ground visible inside base ring!
    line(16, 83, 18, 62, '#1b202e', 2);
    line(42, 83, 40, 62, '#1b202e', 2);
    line(22, 85, 23, 63, '#2d3547', 2);
    line(36, 85, 35, 63, '#151924', 2);
    line(29, 85, 29, 63, '#252c3d', 2);
    line(17, 73, 41, 73, '#252c3d', 2); // mid-ring hoop

    // Monumental 46px-diameter gleaming golden Sphaera sphere (rx=23, ry=23 at cy=41)!
    oval(29, 41, 23, 23, ink);
    oval(29, 41, 22, 22, '#c48d1d');
    oval(26, 37, 18, 18, '#f0c546');
    oval(22, 32, 10, 10, '#fff2ad');
    oval(19, 28, 4, 4, '#ffffff');

    // Proportionally accurate 13px miniature Stephan Balkenhol man (y=6..19 — giant sphere, small human!)
    oval(29, 19, 4, 1, '#946712');
    rect(27, 14, 2, 5, '#181c28'); // left black-trouser leg
    rect(30, 14, 2, 5, '#181c28'); // right black-trouser leg
    frame(26, 9, 7, 6, '#ffffff', ink); // crisp white shirt
    frame(27, 5, 5, 5, '#f2c7a8', ink); // miniature head
    rect(27, 5, 5, 2, '#3b2b22');       // dark hair
  });

  // Sculpted Bronze Mozart Monument with distinct 3/4 face, eye accent & powdered 18th-century wig!
  const mozartStatue = prop(56, 92, [34, 16], g => {
    const { rect, frame, poly, oval, line, sign, shadow, ink } = g;
    shadow(28, 86, 24, 5);
    frame(7, 76, 42, 11, '#c7bfb0', ink);
    rect(9, 77, 30, 2, '#ebe5d8');
    frame(12, 48, 32, 29, '#efe9dc', ink);
    rect(14, 50, 22, 3, '#faf7f0');
    rect(38, 50, 5, 26, '#bfb7a4');
    oval(28, 57, 5, 4, '#d9a429');
    oval(28, 57, 3, 2, '#efe9dc');
    sign(28, 67, 'MOZART', '#8f2226', '#ffd87a', 1);

    frame(17, 45, 22, 4, '#2b3d37', ink);
    frame(20, 34, 5, 12, '#354f46', ink);
    frame(29, 34, 5, 12, '#283d36', ink);
    rect(21, 35, 2, 6, '#6ca18f');
    poly([[16, 35], [20, 20], [34, 20], [39, 35]], '#355248', ink);
    rect(21, 21, 6, 12, '#6ca18f');
    rect(25, 21, 3, 7, '#d9f5ea');
    rect(26, 30, 3, 5, '#1d2b26');

    // Clear 3/4 sculpted head, brow/eye shadow, nose highlight & white-patina rolled wig curls!
    frame(23, 10, 9, 10, '#4f7a6b', ink);
    rect(26, 13, 5, 5, '#96c9b5'); // sunlit bronze face cheek & nose
    rect(28, 14, 2, 1, '#1d2e28'); // sculpted eye/brow socket!
    rect(24, 18, 5, 2, '#2b3d37'); // chin shadow
    // Powdered 18th-century side-curl wig & queue pigtail
    rect(22, 8, 10, 4, ink);
    rect(23, 9, 8, 3, '#d4f2e6');
    rect(21, 12, 4, 5, '#b6e0cf'); // rolled side wig curl
    line(21, 17, 17, 21, '#2b3d37', 2);

    frame(14, 21, 7, 5, '#4b7365', ink);
    frame(32, 19, 9, 5, '#6ca18f', ink);
    oval(37, 18, 5, 3, '#d49b3d');
    line(31, 11, 43, 21, '#ffe07a', 1);
  });

  const residenzFountain = prop(80, 74, [58, 22], g => {
    const { rect, frame, poly, oval, line, shadow, ink } = g;
    shadow(40, 67, 36, 7);
    oval(40, 53, 36, 14, ink);
    oval(40, 53, 34, 12, '#e8e2d3');
    oval(40, 50, 29, 9, '#317a82');
    oval(40, 50, 23, 7, '#6dc2c4');
    oval(40, 50, 15, 4, '#b8f2f5');
    poly([[25, 51], [31, 35], [49, 35], [55, 51]], '#b8b0a0', ink);
    poly([[16, 42], [22, 33], [28, 37], [25, 48]], '#f5f0e5', ink);
    rect(14, 34, 6, 4, '#ffffff');
    line(13, 41, 17, 39, '#f5f0e5', 2);
    poly([[64, 42], [58, 33], [52, 37], [55, 48]], '#dfd8c7', ink);
    rect(60, 34, 6, 4, '#f5f0e5');
    line(63, 39, 67, 41, '#dfd8c7', 2);
    frame(34, 23, 12, 14, '#dcd5c5', ink);
    oval(40, 22, 15, 5, ink);
    oval(40, 22, 14, 4, '#f5f0e5');
    oval(40, 21, 10, 2, '#7ad4d6');
    frame(37, 11, 6, 11, '#ece6d8', ink);
    line(27, 23, 24, 47, '#d6f9fc', 1);
    line(53, 23, 56, 47, '#d6f9fc', 1);
  });

  const pegasusFountain = prop(74, 68, [52, 20], g => {
    const { rect, frame, poly, oval, line, shadow, ink } = g;
    shadow(37, 62, 32, 6);
    oval(37, 49, 31, 12, ink);
    oval(37, 49, 29, 10, '#ece6d8');
    oval(37, 46, 24, 7, '#35818a');
    oval(37, 46, 18, 5, '#85d8db');
    poly([[28, 47], [32, 30], [43, 30], [47, 47]], '#aba393', ink);
    rect(32, 32, 6, 13, '#d9d1c0');

    line(39, 31, 42, 24, '#243832', 3);
    poly([[27, 21], [34, 18], [43, 25], [37, 30]], '#3b5e53', ink);
    rect(29, 20, 8, 4, '#6ea392');
    poly([[23, 12], [29, 12], [31, 22], [25, 21]], '#4d786a', ink);
    frame(18, 11, 8, 5, '#6ea392', ink);
    line(25, 22, 18, 25, '#3b5e53', 2);
    line(27, 24, 20, 29, '#243832', 2);
    poly([[33, 19], [46, 5], [53, 9], [40, 22]], '#35574c', ink);
    poly([[34, 18], [46, 7], [49, 10], [38, 20]], '#7ab3a0');
    line(37, 17, 49, 11, '#b6e3d4', 1);
    line(39, 19, 50, 14, '#8ec4b2', 1);
  });

  const cafeTable = prop(58, 44, [44, 16], g => {
    const { rect, frame, poly, oval, shadow, ink } = g;
    shadow(29, 39, 25, 5);
    frame(4, 25, 10, 13, '#5c3c2e', ink);
    rect(5, 19, 3, 8, '#42291e');
    frame(44, 25, 10, 13, '#5c3c2e', ink);
    rect(50, 19, 3, 8, '#42291e');
    frame(16, 24, 26, 15, '#dfd8c7', ink);
    oval(29, 23, 15, 5, ink);
    oval(29, 23, 14, 4, '#f7f3ea');
    rect(22, 19, 4, 4, '#ffffff');
    rect(32, 19, 5, 4, '#8f2226');
    rect(28, 6, 2, 17, '#2b3347');
    poly([[3, 12], [29, 0], [55, 12]], '#8f2226', ink);
    poly([[16, 12], [29, 1], [42, 12]], '#f5eee4');
    rect(6, 12, 46, 2, '#f5eee4');
  });

  const flowerCart = prop(58, 46, [44, 14], g => {
    const { rect, frame, oval, line, shadow, ink } = g;
    shadow(29, 41, 25, 4);
    oval(16, 36, 7, 7, ink);
    oval(16, 36, 5, 5, '#784e35');
    oval(16, 36, 2, 2, '#2b2018');
    oval(40, 36, 7, 7, ink);
    oval(40, 36, 5, 5, '#784e35');
    oval(40, 36, 2, 2, '#2b2018');
    rect(46, 31, 2, 10, '#4a3020');
    frame(7, 22, 42, 12, '#8c5e42', ink);
    line(9, 27, 47, 27, '#5c3b28', 1);
    line(48, 24, 55, 21, '#5c3b28', 2);
    frame(11, 16, 10, 7, '#b86245', ink);
    frame(24, 15, 10, 8, '#c46d4e', ink);
    frame(37, 16, 9, 7, '#b86245', ink);
    oval(16, 14, 7, 5, '#2b5934');
    oval(29, 13, 8, 5, '#3b7342');
    oval(41, 14, 7, 5, '#2b5934');
    const blooms = [
      [12, 11, '#d9382e'], [16, 9, '#ff6e63'], [19, 12, '#d9382e'],
      [25, 9, '#f2b729'], [29, 7, '#ffe066'], [32, 10, '#f29f29'],
      [38, 11, '#8c58ad'], [41, 9, '#b98ae0'], [44, 12, '#8c58ad']
    ];
    for (let i = 0; i < blooms.length; i++) {
      const [bx, by, bc] = blooms[i];
      rect(bx, by, 3, 3, bc);
      rect(bx + 1, by, 1, 1, '#ffffff');
    }
  });

  const guildSignpost = prop(56, 64, [10, 6], g => {
    const { rect, frame, sign, shadow, ink } = g;
    shadow(28, 60, 10, 2);
    frame(25, 12, 6, 49, '#242c3e', ink);
    rect(24, 4, 8, 8, '#f2c94c');
    rect(26, 6, 4, 4, '#242c3e');
    sign(28, 22, 'SALZBURG', '#242c3e', '#ffd87a', 1);
  });

  const baroqueLamp = prop(24, 58, [10, 6], g => {
    const { rect, frame, oval, shadow, ink } = g;
    shadow(12, 54, 9, 2);
    frame(7, 47, 10, 8, '#2b473d', ink);
    frame(10, 16, 4, 32, '#243832', ink);
    rect(4, 14, 16, 2, '#e8c45f');
    oval(6, 10, 4, 5, '#ffd87a');
    oval(18, 10, 4, 5, '#ffd87a');
    rect(5, 9, 2, 2, '#fff6d6');
    rect(17, 9, 2, 2, '#fff6d6');
  });

  // Pixel-Tufted Asymmetric 16-Bit European Linden / Oak Tree (ZERO smooth spheres, ZERO pink pills!)
  const chestnutTree = prop(74, 96, [20, 10], g => {
    const { rect, poly, line, shadow, ink } = g;
    shadow(37, 90, 27, 5);
    poly([[31, 91], [33, 58], [41, 58], [44, 91]], '#3b261b', ink);
    rect(34, 59, 4, 31, '#5e3f2d');
    rect(36, 66, 1, 20, '#3b261b');
    line(35, 61, 22, 50, '#3b261b', 3);
    line(39, 60, 51, 51, '#3b261b', 3);

    // Jagged multi-cluster pixel-tuft boughs (stepped rect clusters -> authentic 16-bit SNES foliage!)
    const silhouette = [
      [10, 38, 26, 16], [38, 40, 26, 15], [20, 44, 34, 14],
      [14, 25, 24, 17], [36, 26, 24, 17], [23, 15, 26, 16], [28, 11, 16, 8]
    ];
    for (let i = 0; i < silhouette.length; i++) {
      const [sx, sy, sw, sh] = silhouette[i];
      rect(sx - 1, sy - 1, sw + 2, sh + 2, ink);
    }
    // Deep under-bough shadow mass
    for (let i = 0; i < silhouette.length; i++) {
      const [sx, sy, sw, sh] = silhouette[i];
      rect(sx, sy, sw, sh, '#193622');
    }
    // Mid-canopy layered leaf clusters
    const midTufts = [
      [12, 37, 20, 11, '#2d5c36'], [40, 39, 19, 10, '#275230'], [23, 42, 24, 10, '#2d5c36'],
      [16, 25, 20, 13, '#3c7542'], [37, 27, 19, 12, '#34693b'], [25, 15, 22, 13, '#468549'],
      [29, 12, 14, 7, '#589955']
    ];
    for (let i = 0; i < midTufts.length; i++) {
      const [tx, ty, tw, th, tc] = midTufts[i];
      rect(tx, ty, tw, th, tc);
    }
    // Sunlit upper-left leaf tufts & serrated pixel edge highlights
    const hiTufts = [
      [17, 26, 12, 7, '#64a65b'], [14, 38, 10, 5, '#549150'], [26, 16, 13, 7, '#78ba68'],
      [30, 12, 9, 4, '#92cf78'], [39, 28, 10, 6, '#589955'], [25, 34, 12, 6, '#549150']
    ];
    for (let i = 0; i < hiTufts.length; i++) {
      const [hx, hy, hw, hh, hc] = hiTufts[i];
      rect(hx, hy, hw, hh, hc);
      rect(hx + 2, hy - 1, Math.max(2, hw - 5), 2, hc);
    }
  });

  const cypressTopiary = prop(32, 66, [14, 8], g => {
    const { rect, frame, poly, shadow, ink } = g;
    shadow(16, 61, 11, 3);
    frame(8, 48, 16, 13, '#b8684b', ink);
    rect(6, 46, 20, 3, '#d98866');
    rect(19, 49, 4, 11, '#8c4b34');
    poly([[6, 46], [16, 6], [26, 46]], '#1f452c', ink);
    poly([[9, 44], [16, 10], [21, 44]], '#387045');
    poly([[11, 40], [16, 14], [17, 40]], '#5e9e63');
  });

  PC.WorldLayout.defineProps(world, {
    ...furniture(),
    mozartkugelStall,
    strudelCafe,
    brezelBakery,
    musikKiosk,
    sphaeraOrb,
    mozartStatue,
    residenzFountain,
    pegasusFountain,
    cafeTable,
    flowerCart,
    guildSignpost,
    baroqueLamp,
    chestnutTree,
    cypressTopiary
  });
})(window);
