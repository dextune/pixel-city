/* Bespoke Istanbul foreground props built with StreetKit. */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const { prop, furniture } = PC.StreetKit;

  // Turkish Mosaic Lamp, Nazar Charm & Anatolian Kilim Carpet Pavilion.
  const bazaar = prop(118, 90, [96, 20], g => {
    const { rect, frame, block, oval, awning, sign, shadow, p, ink } = g;
    shadow(59, 85, 55, 4);
    block(7, 29, 94, 55, '#dfc8a4', '#7a6354', p.light, 10);
    // Warm recessed bazaar alcove
    frame(13, 37, 82, 30, '#281d2b');
    rect(15, 39, 78, 26, '#4d2834');
    rect(15, 39, 78, 8, '#73383d');
    // Hanging glowing Turkish mosaic lanterns in amber, turquoise, ruby, gold, and amethyst
    const lampCols = ['#ffd77a', '#52c7bd', '#e85d52', '#f2a54a', '#c97ae8', '#ffd77a'];
    for (let i = 0; i < 6; i++) {
      const lx = 22 + i * 13;
      const ly = 44 + (i % 2) * 4;
      rect(lx, 39, 1, ly - 39, ink);
      oval(lx, ly + 3, 4, 5, ink);
      oval(lx, ly + 3, 3, 4, lampCols[i]);
      rect(lx - 1, ly + 2, 2, 2, '#fff7db');
    }
    // Draped Anatolian kilim carpets with geometric diamond motifs on the counter
    const rugCols = ['#c23b34', '#2a6f73', '#d98c3f'];
    for (let i = 0; i < 3; i++) {
      const rx = 18 + i * 26;
      frame(rx, 59, 22, 22, rugCols[i]);
      rect(rx + 2, 61, 18, 2, '#ffd77a');
      rect(rx + 2, 77, 18, 2, '#ffd77a');
      rect(rx + 8, 67, 6, 6, '#f2e2c4');
      rect(rx + 10, 69, 2, 2, '#281d2b');
      for (let fx = rx + 2; fx < rx + 20; fx += 3) {
        rect(fx, 81, 1, 2, '#f2e2c4');
      }
    }
    // Small hanging cobalt Nazar evil-eye charms on side posts
    for (const nx of [10, 96]) {
      oval(nx, 48, 3, 3, '#1e4ea8');
      oval(nx, 48, 2, 2, '#f5f2ea');
      rect(nx, 48, 1, 1, '#1c2b4a');
    }
    // Striped Turkish crimson & cream awning
    awning(6, 22, 100, 13, '#c23b34');
    sign(55, 2, 'CARPETS', '#8c2724', '#ffd77a', 2);
  });

  // Baklava, Simit & Turkish Tea (Cay) Kiosk with gleaming brass semaver.
  const cayStand = prop(108, 84, [88, 20], g => {
    const { rect, frame, block, oval, awning, sign, shadow, p, ink } = g;
    shadow(54, 79, 50, 4);
    block(7, 25, 84, 53, '#f2e2c4', '#7a685c', p.light, 9);
    // Warm lit serving counter interior
    frame(13, 34, 72, 24, '#283044');
    rect(15, 36, 68, 20, '#ffcf75');
    rect(15, 36, 68, 6, '#d98643');
    // Gleaming brass semaver (samovar) tea urn on the left
    frame(18, 40, 12, 16, '#d49a35');
    rect(20, 42, 4, 12, '#ffe594');
    rect(22, 37, 4, 4, '#d49a35');
    rect(30, 49, 3, 2, '#281d2b');
    // Tulip-shaped ruby cay glasses on a silver tray
    rect(35, 53, 18, 2, '#cfd6e0');
    for (let i = 0; i < 3; i++) {
      const gx = 37 + i * 5;
      rect(gx, 47, 4, 6, '#fff3d1');
      rect(gx + 1, 49, 2, 4, '#b82c26');
    }
    // Golden pistachio baklava & stacked sesame simit tray
    frame(56, 45, 24, 10, '#a66b38');
    rect(58, 47, 20, 6, '#e8a848');
    for (let bx = 60; bx < 77; bx += 4) {
      rect(bx, 48, 2, 2, '#5c9c46');
      rect(bx + 1, 51, 2, 2, '#ffd77a');
    }
    // Hanging amber tea lantern
    rect(52, 36, 1, 4, ink);
    oval(52, 42, 3, 3, '#fff3d1');
    // Counter ledge & Iznik-blue tiled base
    frame(6, 57, 86, 5, '#8c563a');
    rect(7, 58, 84, 2, '#cfa06e');
    rect(10, 63, 78, 13, '#2a6f73');
    for (let tx = 14; tx < 84; tx += 10) {
      rect(tx, 65, 6, 8, '#3f9699');
      rect(tx + 2, 67, 2, 4, '#fff3d1');
    }
    awning(6, 18, 90, 12, '#2a6f73');
    sign(50, 2, 'CAY & SIMIT', '#2a6f73', '#ffd77a', 1);
    sign(50, 64, 'BAKLAVA', '#1e1924', '#fff3d1', 1);
  });

  // Iconic red-and-gold Istanbul Simit sesame-bread street cart.
  const simitCart = prop(70, 64, [54, 16], g => {
    const { rect, frame, oval, sign, shadow, ink } = g;
    shadow(35, 60, 30, 4);
    for (const wx of [20, 50]) {
      oval(wx, 54, 7, 7, ink);
      oval(wx, 54, 5, 5, '#8c4b32');
      oval(wx, 54, 2, 2, '#ffd77a');
    }
    rect(4, 38, 8, 3, ink);
    rect(5, 39, 6, 1, '#d49a35');
    frame(11, 35, 48, 17, '#c23b34');
    rect(13, 37, 44, 2, '#ffd77a');
    rect(13, 48, 44, 2, '#ffd77a');
    frame(13, 15, 44, 21, '#283044');
    rect(15, 17, 40, 17, '#b5d6de');
    rect(15, 17, 40, 4, '#e3f4f7');
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 4; col++) {
        const sx = 20 + col * 10;
        const sy = 22 + row * 7;
        oval(sx, sy, 4, 3, '#c97e32');
        oval(sx, sy, 2, 1, '#fff3d1');
      }
    }
    frame(10, 11, 50, 5, '#c23b34');
    rect(12, 12, 46, 2, '#ffd77a');
    sign(35, 38, 'SIMIT', '#7a1f1c', '#ffd77a', 1);
  });

  // Carved Ottoman stone drinking fountain (Cesme) with Iznik tile panel.
  const cesme = prop(54, 76, [38, 16], g => {
    const { rect, frame, block, arch, poly, oval, shadow, p, ink } = g;
    shadow(27, 72, 24, 4);
    frame(7, 56, 40, 15, '#cbb99e');
    rect(11, 59, 32, 6, '#3a7d7b');
    rect(13, 60, 22, 2, '#8de0d6');
    block(10, 22, 34, 36, '#ebe0cc', '#8f7d6b', p.light, 6);
    arch(27, 54, 22, 24, '#2a6f73', '#dfc8a4');
    rect(21, 38, 12, 10, '#3e9699');
    rect(25, 40, 4, 4, '#c23b34');
    rect(26, 41, 2, 2, '#ffd77a');
    rect(26, 50, 3, 2, '#d49a35');
    rect(27, 52, 2, 8, '#9ae6de');
    poly([[4, 22], [27, 8], [50, 22]], '#6e788a', ink);
    poly([[8, 22], [27, 11], [32, 22]], '#9aa5b8');
    rect(26, 2, 2, 7, '#e8b948');
    oval(27, 4, 2, 2, '#ffd77a');
  });

  // Ornate Ottoman cast-iron street lamp with twin mosaic-amber globe lanterns.
  const bosphorusLamp = prop(30, 66, [10, 6], g => {
    const { rect, frame, line, oval, shadow, p, ink } = g;
    shadow(15, 63, 11, 2);
    frame(9, 57, 12, 6, '#343b4a');
    frame(12, 16, 6, 42, '#283044');
    rect(13, 18, 2, 38, '#5a6882');
    line(6, 17, 15, 25, ink, 2);
    line(24, 17, 15, 25, ink, 2);
    for (const lx of [6, 24]) {
      oval(lx, 12, 5, 6, ink);
      oval(lx, 12, 4, 5, p.lampGlow);
      rect(lx - 2, 10, 2, 3, p.light);
      rect(lx - 4, 6, 8, 2, ink);
      rect(lx - 1, 4, 2, 2, '#e8b948');
    }
    rect(14, 7, 2, 10, ink);
    oval(15, 6, 3, 3, '#e8b948');
    oval(16, 5, 2, 2, '#283044');
  });

  // Slender flame-shaped Mediterranean cypress tree with sunset rim highlight.
  const cypress = prop(48, 122, [14, 10], g => {
    const { rect, oval, shadow, ink } = g;
    shadow(25, 117, 18, 4);
    rect(21, 92, 6, 26, ink);
    rect(22, 93, 4, 24, '#593d32');
    rect(22, 94, 2, 22, '#855c47');
    const tiers = [
      [24, 90, 14, 12],
      [24, 76, 13, 14],
      [24, 60, 12, 15],
      [24, 44, 10, 14],
      [24, 30, 8, 12],
      [24, 18, 5, 10],
      [24, 10, 3, 6]
    ];
    for (let i = 0; i < tiers.length; i++) {
      const [cx, cy, rx, ry] = tiers[i];
      oval(cx, cy, rx + 1, ry + 1, ink);
      oval(cx, cy, rx, ry, '#1e362b');
      oval(cx + 2, cy - 1, Math.max(2, rx - 3), Math.max(2, ry - 2), '#2c4f3b');
      oval(cx + 4, cy - 2, Math.max(1, rx - 6), Math.max(1, ry - 4), '#4e784b');
      if (i > 1) rect(cx + rx - 4, cy - 3, 2, 5, '#c99e52');
    }
  });

  // Carved stone planter box with twin trimmed Mediterranean cypresses & tulips.
  const cypressPlanter = prop(48, 76, [34, 12], g => {
    const { rect, block, oval, cluster, shadow, p, ink } = g;
    shadow(24, 72, 22, 4);
    block(4, 54, 36, 18, '#dfc8a4', '#85715f', p.light, 5);
    rect(8, 58, 28, 10, '#2a6f73');
    rect(12, 60, 20, 6, '#3f9699');
    rect(18, 62, 8, 2, '#ffd77a');
    // Twin miniature cypresses
    for (const cx of [14, 32]) {
      const tiers = [[cx, 46, 7, 8], [cx, 35, 6, 9], [cx, 24, 4, 8], [cx, 15, 3, 5]];
      for (let i = 0; i < tiers.length; i++) {
        const [tx, ty, rx, ry] = tiers[i];
        oval(tx, ty, rx + 1, ry + 1, ink);
        oval(tx, ty, rx, ry, '#1e362b');
        oval(tx + 1, ty - 1, Math.max(1, rx - 2), Math.max(1, ry - 2), '#335c42');
      }
    }
    cluster(23, 52, 6, p.flowers, 11);
  });

  // Turkish Coffee, Tea & Backgammon (Tavla) Table with low woven stools & curled cat.
  const teaTable = prop(70, 46, [48, 14], g => {
    const { rect, frame, oval, shadow, ink } = g;
    shadow(35, 42, 31, 5);
    // Two low woven wooden tabure stools
    for (const sx of [7, 51]) {
      rect(sx + 1, 33, 2, 9, ink);
      rect(sx + 9, 33, 2, 9, ink);
      frame(sx, 27, 12, 8, '#9c6344');
      rect(sx + 1, 28, 10, 3, '#e0b67d');
    }
    // Carved wooden coffee & tavla table
    rect(33, 28, 4, 14, ink);
    rect(27, 40, 16, 3, ink);
    frame(17, 16, 36, 14, '#7a482d');
    rect(19, 18, 32, 10, '#c78c52');
    // Open inlaid wooden backgammon (tavla) board in the center
    frame(24, 18, 16, 10, '#3d2219');
    rect(25, 19, 6, 8, '#f0d7a8');
    rect(33, 19, 6, 8, '#f0d7a8');
    rect(26, 20, 2, 2, '#c23b34');
    rect(29, 24, 2, 2, '#1e1924');
    rect(34, 20, 2, 2, '#1e1924');
    rect(36, 24, 2, 2, '#c23b34');
    // Tulip cay glass & copper Turkish coffee fincan beside board
    rect(43, 16, 4, 6, '#fff3d1');
    rect(44, 18, 2, 4, '#c23b34');
    rect(20, 20, 3, 4, '#d49a35');
    rect(21, 19, 1, 1, '#fff3d1');
    // Curled ginger Istanbul street cat napping beside the right stool
    oval(60, 39, 5, 3, ink);
    oval(60, 39, 4, 2, '#e0853c');
    rect(57, 36, 2, 2, '#e0853c');
    rect(61, 36, 2, 2, '#e0853c');
    rect(59, 38, 2, 1, '#fff3d1');
  });

  // Colorful hanging Nazar boncugu (Turkish evil-eye charm) & ceramic artisan stand.
  const nazarRack = prop(48, 72, [32, 12], g => {
    const { rect, frame, oval, sign, shadow, ink } = g;
    shadow(24, 68, 20, 4);
    // Warm cedar wood frame & shelf
    frame(7, 16, 4, 52, '#7a482d');
    frame(37, 16, 4, 52, '#7a482d');
    frame(5, 14, 38, 5, '#9c5f3b');
    frame(9, 48, 30, 14, '#8c5335');
    // Hanging strings of cobalt-blue Nazar evil-eye glass beads
    for (let col = 0; col < 4; col++) {
      const nx = 14 + col * 7;
      rect(nx, 19, 1, 26, ink);
      for (let row = 0; row < 3; row++) {
        const ny = 24 + row * 9;
        oval(nx, ny, 3, 3, ink);
        oval(nx, ny, 2, 2, '#1d56c4');
        rect(nx - 1, ny - 1, 2, 2, '#f5f2ea');
        rect(nx, ny, 1, 1, '#12203d');
      }
    }
    // Painted Iznik ceramic bowls on lower shelf
    for (let i = 0; i < 3; i++) {
      const bx = 15 + i * 9;
      oval(bx, 55, 4, 4, '#2a6f73');
      oval(bx, 55, 2, 2, '#ffd77a');
      rect(bx, 55, 1, 1, '#c23b34');
    }
    sign(24, 2, 'NAZAR', '#1d4699', '#ffd77a', 1);
  });

  // Warm carved stone Galata steps with two curled sleeping Istanbul street cats.
  const catSteps = prop(44, 28, [30, 10], g => {
    const { rect, frame, oval, shadow, ink } = g;
    shadow(22, 24, 20, 4);
    frame(4, 14, 36, 11, '#cbb99e');
    rect(6, 15, 32, 3, '#f2e2c4');
    frame(8, 8, 28, 8, '#dfc8a4');
    rect(10, 9, 24, 2, '#fff3d1');
    // Ginger tabby sleeping on upper stone step
    oval(17, 7, 6, 3, ink);
    oval(17, 7, 5, 2, '#e0853c');
    rect(13, 4, 2, 2, '#e0853c');
    rect(18, 4, 2, 2, '#e0853c');
    rect(15, 7, 3, 1, '#fff3d1');
    // Tuxedo cat curled on lower stone step beside tiny turquoise water bowl
    oval(29, 14, 5, 3, ink);
    oval(29, 14, 4, 2, '#22202b');
    rect(27, 14, 3, 1, '#f5f2ea');
    rect(26, 11, 2, 2, '#22202b');
    rect(30, 11, 2, 2, '#22202b');
    oval(12, 16, 3, 2, '#3a7d7b');
    rect(11, 15, 2, 1, '#9ae6de');
  });

  // Vintage crimson-and-gold nostalgic Istiklal tram stop post & mini shelter.
  const tramStop = prop(52, 72, [34, 12], g => {
    const { rect, frame, awning, sign, shadow } = g;
    shadow(26, 68, 22, 4);
    frame(8, 24, 4, 44, '#343b4a');
    frame(40, 24, 4, 44, '#343b4a');
    frame(12, 48, 28, 7, '#9c6344');
    rect(13, 49, 26, 2, '#d9a46f');
    frame(14, 27, 24, 17, '#283044');
    rect(16, 29, 20, 13, '#f2e2c4');
    rect(18, 33, 16, 2, '#c23b34');
    rect(18, 37, 12, 2, '#2a6f73');
    awning(6, 17, 42, 9, '#c23b34');
    sign(26, 2, 'TRAM', '#c23b34', '#ffd77a', 1);
  });

  PC.WorldLayout.defineProps(PC.Worlds.istanbul, {
    ...furniture(),
    bazaar,
    cayStand,
    simitCart,
    cesme,
    bosphorusLamp,
    cypress,
    cypressPlanter,
    teaTable,
    nazarRack,
    catSteps,
    tramStop
  });
})(window);
