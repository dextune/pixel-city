/* Bespoke 16-bit Shanghai foreground props: Bund lamps, Xiaolongbao teahouse,
   red-lantern trees, guardian stone lions, binoculars, and neon tram kiosk. */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const { prop, furniture } = PC.StreetKit;

  // Ornate Art Deco Bund bronze lamppost with triple glowing milk-glass globes.
  const bundLamp = prop(36, 72, [12, 8], g => {
    const { rect, frame, oval, line, shadow, p, ink } = g;
    shadow(18, 69, 13, 3);
    // Fluted bronze pedestal & shaft
    frame(11, 61, 14, 8, '#3d4c5c');
    rect(13, 62, 4, 6, '#6e8196');
    frame(14, 52, 8, 10, '#2f3d4d');
    frame(16, 18, 4, 36, '#3d4c5c');
    rect(17, 20, 1, 32, '#8da2b8');
    // Curved Art Deco cross-arm brackets
    line(6, 22, 18, 28, ink, 2);
    line(30, 22, 18, 28, ink, 2);
    rect(6, 20, 24, 2, '#5c7085');
    // Three glowing milk-glass globes (left, right, top finial)
    for (const [cx, cy, r] of [[6, 14, 5], [30, 14, 5], [18, 7, 6]]) {
      oval(cx, cy, r + 1, r + 1, ink);
      oval(cx, cy, r, r, p.lampGlow);
      oval(cx - 1, cy - 1, Math.max(2, r - 2), Math.max(2, r - 2), p.light);
      rect(cx - 3, cy + r - 1, 6, 2, '#3d4c5c');
    }
    rect(17, 0, 2, 2, p.gold);
  });

  // Traditional Xiaolongbao & Tea kiosk with upturned pagoda eaves and red lanterns.
  const teaStall = prop(120, 88, [96, 24], g => {
    const { rect, frame, poly, oval, block, sign, shadow, line, p, ink } = g;
    shadow(60, 82, 56, 5);
    // Timber base counter & crimson lacquer pillars
    block(10, 52, 92, 30, '#8c2624', '#541419', '#c94338', 9);
    rect(14, 58, 84, 18, '#541419');
    rect(16, 60, 80, 14, '#b8302c');
    // Gold fretwork trim along counter
    for (let x = 18; x < 92; x += 10) {
      rect(x, 62, 6, 10, '#7a1c20');
      rect(x + 1, 63, 4, 8, p.gold);
      rect(x + 2, 64, 2, 6, '#b8302c');
    }
    // Warm serving interior & bamboo steamer stacks
    frame(14, 30, 84, 24, '#241826');
    rect(16, 32, 80, 20, '#3a2230');
    rect(18, 34, 76, 10, '#6e3b38');
    for (const sx of [24, 38, 68, 80]) {
      for (let tier = 0; tier < 3; tier++) {
        frame(sx, 45 - tier * 4, 11, 5, '#d9ad6c');
        rect(sx + 1, 45 - tier * 4, 9, 1, p.light);
      }
      // Tiny steam wisps
      rect(sx + 4, 33, 2, 2, p.light);
      rect(sx + 6, 30, 1, 2, p.light);
    }
    // Four crimson lacquer columns
    for (const cx of [12, 40, 72, 96]) {
      frame(cx, 28, 6, 54, '#b8302c');
      rect(cx + 1, 29, 2, 50, '#e85a50');
    }
    // Upturned curved slate-tile pagoda roof
    poly([[2, 28], [16, 12], [98, 12], [116, 28], [104, 32], [12, 32]], '#1f2b42', ink);
    poly([[12, 25], [22, 13], [92, 13], [104, 25]], '#2d3f5e');
    for (let rx = 20; rx <= 96; rx += 8) line(rx, 13, rx + (rx < 58 ? -4 : 4), 28, '#465d82');
    // Gold ridge & upturned corner finials
    rect(18, 10, 78, 3, p.gold);
    rect(2, 24, 5, 4, p.gold);
    rect(111, 24, 5, 4, p.gold);
    // Glowing red paper lanterns under eaves
    for (const lx of [22, 92]) {
      rect(lx, 30, 1, 4, p.gold);
      oval(lx, 38, 5, 6, ink);
      oval(lx, 38, 4, 5, '#e83b3b');
      oval(lx - 1, 37, 2, 3, '#ff9d5c');
      rect(lx - 2, 33, 5, 1, p.gold);
      rect(lx - 2, 43, 5, 1, p.gold);
      rect(lx, 44, 1, 4, '#e83b3b');
    }
    sign(57, 1, 'BAO TEA', '#8c2624', p.gold, 1);
  });

  // Manicured Bund ginkgo/willow tree in granite curb with hanging red lanterns.
  const redLanternTree = prop(92, 108, [26, 12], g => {
    const { rect, frame, oval, line, cluster, shadow, p, ink } = g;
    shadow(46, 102, 32, 5);
    // Granite tree pit
    frame(26, 94, 40, 10, p.stone);
    rect(28, 95, 36, 2, p.light);
    rect(30, 98, 32, 4, '#2b2433');
    // Trunk & graceful branches
    frame(42, 52, 9, 46, '#4d3a3c');
    rect(44, 54, 2, 42, '#7d625d');
    line(46, 66, 24, 46, ink, 3);
    line(46, 62, 68, 44, ink, 3);
    // Layered twilight foliage canopy
    cluster(26, 44, 20, p.leaves, 11);
    cluster(66, 42, 21, p.leaves, 23);
    cluster(46, 30, 25, p.leaves, 37);
    cluster(46, 48, 17, p.leaves, 51);
    // Hanging red lanterns
    for (const [lx, ly] of [[24, 58], [66, 56], [46, 52]]) {
      rect(lx, ly - 8, 1, 6, p.gold);
      oval(lx, ly, 4, 5, ink);
      oval(lx, ly, 3, 4, '#e83b3b');
      rect(lx - 1, ly - 1, 2, 2, '#ffe08a');
      rect(lx - 2, ly - 4, 5, 1, p.gold);
      rect(lx - 2, ly + 4, 5, 1, p.gold);
      rect(lx, ly + 5, 1, 3, '#e83b3b');
    }
  });

  // Guardian carved stone lion (Shishi) on a floodlit Bund granite pedestal.
  const stoneLion = prop(40, 50, [26, 12], g => {
    const { rect, frame, oval, block, shadow, p, ink } = g;
    shadow(20, 46, 16, 4);
    block(6, 33, 24, 13, p.stone, p.shade, p.light, 5);
    rect(9, 37, 18, 5, p.stucco);
    // Seated lion body & mane
    frame(11, 18, 16, 16, '#c7b08e');
    rect(12, 19, 6, 13, p.light);
    oval(19, 13, 8, 7, ink);
    oval(19, 13, 7, 6, '#d9c4a3');
    // Curled mane bumps & eyes
    for (const [mx, my] of [[14, 10], [19, 8], [24, 10], [14, 15], [24, 15]]) {
      oval(mx, my, 2, 2, p.light);
    }
    rect(16, 12, 2, 2, ink);
    rect(21, 12, 2, 2, ink);
    rect(17, 16, 5, 2, p.shade);
    // Paws resting on brocade ball
    frame(10, 28, 6, 6, p.stucco);
    frame(22, 28, 6, 6, p.stucco);
    oval(19, 31, 3, 3, p.gold);
  });

  // Bund coin-operated viewing binocular pedestal aimed across the Huangpu River.
  const telescope = prop(28, 44, [14, 8], g => {
    const { rect, frame, poly, oval, shadow, p, ink } = g;
    shadow(14, 41, 10, 3);
    frame(8, 36, 12, 5, '#4c5778');
    rect(9, 37, 4, 3, '#8da2b8');
    frame(12, 16, 4, 21, '#3d4c5c');
    rect(13, 17, 1, 19, p.light);
    // Binocular head tilted slightly toward Lujiazui
    poly([[6, 10], [22, 7], [24, 15], [8, 17]], '#5c7085', ink);
    rect(9, 10, 12, 2, p.light);
    oval(22, 11, 2, 3, p.cyan);
    rect(5, 12, 3, 4, ink);
  });

  // Retro Nanjing Road / Bund neon newsstand & tram ticket booth.
  const neonKiosk = prop(100, 78, [80, 22], g => {
    const { rect, frame, block, sign, shadow, p, ink } = g;
    shadow(50, 73, 46, 4);
    block(8, 22, 76, 50, '#2b3957', '#1a243b', '#52688f', 9);
    // Glowing Art Deco awning & neon magenta/cyan trim strips
    frame(5, 17, 84, 8, '#1a243b');
    rect(7, 19, 80, 2, p.cyan);
    rect(7, 22, 80, 2, p.pink);
    // Illuminated ticket & magazine window
    frame(14, 30, 64, 22, '#13182b');
    rect(16, 32, 60, 18, '#ffe08a');
    rect(16, 32, 60, 5, '#ffb762');
    // Silhouette of attendant & postcard rack
    rect(40, 36, 10, 14, '#2b3957');
    rect(42, 34, 6, 4, '#f0c4a0');
    for (let i = 0; i < 4; i++) {
      rect(19 + i * 5, 42, 3, 6, i % 2 ? p.pink : p.cyan);
    }
    // Granite base paneling
    frame(10, 52, 72, 4, p.stucco);
    for (let x = 15; x < 75; x += 14) {
      frame(x, 58, 10, 11, '#3d4f73');
      rect(x + 2, 60, 6, 2, p.gold);
    }
    sign(47, 2, 'TRAM NEWS', '#13182b', p.cyan, 1);
  });

  PC.WorldLayout.defineProps(PC.Worlds.shanghai, {
    ...furniture(),
    bundLamp,
    teaStall,
    redLanternTree,
    stoneLion,
    telescope,
    neonKiosk
  });
})(window);
