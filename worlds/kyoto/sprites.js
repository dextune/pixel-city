/* Bespoke Kyoto foreground props built with StreetKit. */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const { prop, furniture } = PC.StreetKit;

  // Traditional Gion Matcha & Dango Teahouse stall with tiled eaves and emerald noren.
  const matcha = prop(114, 86, [92, 20], g => {
    const { rect, frame, block, poly, oval, sign, shadow, ink } = g;
    shadow(57, 81, 53, 4);
    // Dark cedar machiya stall body
    block(8, 28, 88, 52, '#4a3531', '#2b1e1c', '#735349', 10);
    // Warm shoji-lit counter interior
    frame(14, 36, 76, 24, '#282336');
    rect(16, 38, 72, 20, '#ffd87d');
    rect(16, 38, 72, 6, '#e09b52');
    // Matcha green noren curtains hanging under eaves
    for (let i = 0; i < 4; i++) {
      const nx = 16 + i * 18;
      frame(nx, 31, 16, 12, '#4f7d46');
      rect(nx + 2, 33, 12, 2, '#73a668');
      oval(nx + 8, 38, 2, 2, '#fff2d6');
    }
    // Whisked matcha bowl & tea kettle on counter
    frame(22, 49, 12, 8, '#2b2430');
    rect(24, 50, 8, 3, '#6eb559');
    rect(26, 51, 4, 1, '#a6e08b');
    // Tricolor hanami dango skewers (pink, white, matcha)
    for (let i = 0; i < 2; i++) {
      const dx = 42 + i * 12;
      rect(dx + 3, 46, 2, 11, '#8c6244');
      oval(dx + 4, 48, 3, 2, '#f2b8c6');
      oval(dx + 4, 51, 3, 2, '#fff2d6');
      oval(dx + 4, 54, 3, 2, '#6eb559');
    }
    // Hanging warm paper chochin lantern inside right corner
    frame(74, 42, 10, 13, '#ffe69e');
    rect(75, 44, 8, 2, '#c94432');
    rect(75, 51, 8, 2, '#c94432');
    rect(77, 40, 4, 2, ink);
    // Cedar serving counter & koshi latticework base
    frame(7, 58, 90, 6, '#7a523e');
    rect(8, 59, 88, 2, '#b88463');
    rect(12, 65, 80, 13, '#3b2926');
    for (let x = 16; x < 90; x += 6) rect(x, 66, 2, 11, '#66493e');
    // Sweeping Kyoto slate-blue kawara tile roof
    poly([[2, 30], [16, 17], [96, 17], [110, 30]], '#485469', ink);
    poly([[6, 28], [18, 19], [94, 19], [106, 28]], '#5e6d87');
    for (let x = 10; x < 102; x += 8) rect(x, 21, 2, 8, '#313a4a');
    rect(15, 15, 82, 4, '#2f3747');
    rect(16, 16, 80, 1, '#8596b3');
    sign(55, 2, 'MATCHA', '#31522b', '#fff2d6', 2);
    sign(55, 65, 'DANGO', '#4a3531', '#f2b8c6', 1);
  });

  // Lantern-lit Gion Ramen & Izakaya yatai stall with vermilion noren.
  const ramen = prop(112, 86, [90, 20], g => {
    const { rect, frame, block, poly, sign, shadow, ink } = g;
    shadow(56, 81, 51, 4);
    block(8, 28, 86, 52, '#3d2a28', '#241818', '#6b4942', 10);
    // Glowing warm kitchen counter
    frame(14, 36, 74, 24, '#282336');
    rect(16, 38, 70, 20, '#ffcf70');
    rect(16, 38, 70, 6, '#d97b43');
    // Vermilion noren curtains
    for (let i = 0; i < 4; i++) {
      const nx = 16 + i * 17;
      frame(nx, 31, 15, 11, '#c94432');
      rect(nx + 2, 33, 11, 2, '#e66c5a');
      rect(nx + 6, 36, 3, 3, '#fff2d6');
    }
    // Steaming ceramic ramen bowls
    for (let i = 0; i < 2; i++) {
      const bx = 24 + i * 24;
      frame(bx, 50, 14, 7, '#282336');
      rect(bx + 2, 51, 10, 3, '#e8a848');
      rect(bx + 3, 51, 4, 2, '#fff2d6');
      rect(bx + 8, 51, 3, 2, '#c94432');
      // Subtle static vapor hints
      rect(bx + 4, 45, 2, 3, '#fff2d6');
      rect(bx + 8, 43, 2, 4, '#fff2d6');
    }
    // Glowing red paper chochin lanterns flanking the stall
    for (const lx of [10, 84]) {
      frame(lx, 42, 10, 14, '#d94538');
      rect(lx + 2, 44, 6, 10, '#ff8a6b');
      rect(lx + 3, 46, 4, 6, '#ffe69e');
      rect(lx + 3, 40, 4, 2, ink);
      rect(lx + 3, 56, 4, 2, ink);
    }
    // Timber serving bar & slatted cedar apron
    frame(7, 58, 88, 6, '#87573e');
    rect(8, 59, 86, 2, '#c78c65');
    rect(12, 65, 78, 13, '#2f201e');
    for (let x = 16; x < 88; x += 6) rect(x, 66, 2, 11, '#593e36');
    // Curved slate-tile yatai roof
    poly([[2, 30], [16, 17], [94, 17], [108, 30]], '#485469', ink);
    poly([[6, 28], [18, 19], [92, 19], [104, 28]], '#5e6d87');
    for (let x = 10; x < 100; x += 8) rect(x, 21, 2, 8, '#313a4a');
    rect(15, 15, 80, 4, '#2f3747');
    sign(54, 2, 'RAMEN', '#9e281e', '#ffd87d', 2);
    sign(54, 65, 'GION', '#282336', '#fff2d6', 1);
  });

  // Iconic vermilion Kyoto Torii arch with curved kasagi lintel and gold plaque.
  const torii = prop(78, 84, [58, 12], g => {
    const { rect, frame, poly, shadow, ink } = g;
    shadow(39, 80, 34, 4);
    // Black stone nemaki pillar bases
    frame(13, 66, 12, 15, '#2b2636');
    frame(53, 66, 12, 15, '#2b2636');
    rect(15, 68, 3, 11, '#524963');
    rect(55, 68, 3, 11, '#524963');
    // Vermilion round hashira pillars
    frame(15, 18, 8, 50, '#c94432');
    frame(55, 18, 8, 50, '#c94432');
    rect(16, 20, 2, 46, '#eb6e5b');
    rect(56, 20, 2, 46, '#eb6e5b');
    rect(21, 20, 1, 46, '#87261c');
    rect(61, 20, 1, 46, '#87261c');
    // Lower horizontal nuki tie beam with black wedges
    frame(8, 27, 62, 7, '#c94432');
    rect(10, 28, 58, 2, '#eb6e5b');
    rect(14, 26, 10, 9, '#2b2636');
    rect(54, 26, 10, 9, '#2b2636');
    rect(16, 28, 6, 5, '#c94432');
    rect(56, 28, 6, 5, '#c94432');
    // Curved top kasagi lintel (vermilion underside + black tiled cap)
    poly([[2, 13], [14, 17], [64, 17], [76, 13], [74, 22], [4, 22]], '#c94432', ink);
    poly([[0, 8], [14, 13], [64, 13], [78, 8], [76, 15], [2, 15]], '#282336', ink);
    rect(14, 11, 50, 2, '#524963');
    // Central gold-rimmed gakuzuka name tablet
    frame(34, 16, 10, 16, '#282336');
    rect(36, 18, 6, 12, '#e8b948');
    rect(38, 20, 2, 8, '#1d1826');
  });

  // Carved stone Kitsune (Inari fox guardian) with crimson votive bib on granite plinth.
  const kitsune = prop(28, 46, [16, 10], g => {
    const { rect, frame, poly, shadow, ink } = g;
    shadow(14, 43, 11, 3);
    // Mossy granite shrine plinth
    frame(4, 33, 20, 10, '#8f867d');
    rect(6, 34, 16, 2, '#cfc6bc');
    rect(6, 39, 5, 2, '#4d6e46');
    // Seated granite fox body & curved upright tail
    frame(8, 18, 12, 16, '#c9bfb2');
    rect(10, 20, 4, 12, '#ece2d4');
    rect(16, 20, 3, 12, '#8c837a');
    poly([[18, 30], [24, 20], [21, 14], [17, 22]], '#d9d0c7', ink);
    // Pointed fox head & alert ears
    frame(9, 10, 10, 9, '#d9d0c7');
    rect(11, 12, 3, 5, '#f2eae0');
    poly([[9, 11], [10, 4], [13, 10]], '#c9bfb2', ink);
    poly([[15, 10], [18, 4], [19, 11]], '#c9bfb2', ink);
    rect(11, 14, 2, 1, ink);
    rect(15, 14, 2, 1, ink);
    // Sacred crimson votive bib (yodarekake) & golden shrine key
    poly([[9, 19], [19, 19], [17, 26], [11, 26]], '#c94432', ink);
    rect(11, 20, 6, 2, '#eb6e5b');
    rect(13, 16, 4, 2, '#e8b948');
  });

  // Carved mossy granite Stone Toro Lantern with glowing firebox.
  const toro = prop(32, 58, [16, 10], g => {
    const { rect, frame, poly, shadow, ink } = g;
    shadow(16, 55, 12, 3);
    // Stepped stone pedestal base
    frame(6, 46, 20, 9, '#9c9288');
    rect(8, 47, 16, 2, '#cfc6bc');
    // Carved stone shaft
    frame(11, 28, 10, 20, '#ada49a');
    rect(12, 30, 3, 16, '#d9d0c7');
    rect(18, 30, 2, 16, '#756d66');
    // Platform & glowing hibukuro firebox
    frame(7, 25, 18, 4, '#9c9288');
    frame(9, 15, 14, 11, '#5e5652');
    rect(11, 17, 10, 7, '#ffd87d');
    rect(13, 18, 6, 5, '#fff5d6');
    rect(15, 16, 2, 9, '#5e5652');
    // Curved stone kasa roof & lotus jewel finial
    poly([[2, 16], [10, 8], [22, 8], [30, 16]], '#9c9288', ink);
    poly([[5, 15], [11, 10], [21, 10], [27, 15]], '#c9bfb2');
    rect(13, 4, 6, 5, '#8c837a');
    rect(15, 2, 2, 3, '#d9d0c7');
    // Moss flecks
    rect(8, 49, 4, 2, '#567847');
    rect(20, 13, 4, 2, '#567847');
    rect(12, 38, 3, 2, '#567847');
  });

  // Red Wagasa tea parasol over a scarlet-cloth chaya bench with tea tray.
  const wagasa = prop(72, 64, [48, 14], g => {
    const { rect, frame, poly, line, oval, shadow, ink } = g;
    shadow(36, 59, 30, 5);
    // Wooden bench legs
    rect(15, 48, 4, 12, ink);
    rect(53, 48, 4, 12, ink);
    // Scarlet-cloth draped chaya bench (shogi)
    frame(10, 39, 52, 12, '#b83228');
    rect(11, 40, 50, 3, '#e35d4f');
    rect(12, 48, 48, 2, '#821f18');
    // Tea tray with matcha cups & dango plate on bench
    frame(22, 36, 20, 6, '#3d2a28');
    rect(24, 37, 4, 3, '#6eb559');
    rect(30, 37, 4, 3, '#6eb559');
    rect(36, 37, 4, 3, '#f2b8c6');
    // Bamboo umbrella pole
    rect(35, 22, 3, 24, '#7d5a3c');
    rect(36, 22, 1, 24, '#c79e6b');
    // Vibrant vermilion Wagasa oiled-paper parasol dome
    poly([[4, 25], [16, 12], [36, 6], [56, 12], [68, 25]], '#c94432', ink);
    poly([[10, 24], [20, 14], [36, 8], [46, 14], [48, 24]], '#e36352');
    // Concentric white paper ring & bamboo ribs
    line(14, 24, 36, 8, '#87261c');
    line(25, 24, 36, 8, '#87261c');
    line(47, 24, 36, 8, '#87261c');
    line(58, 24, 36, 8, '#87261c');
    rect(18, 17, 36, 2, '#fff2d6');
    oval(36, 6, 3, 2, '#282336');
  });

  // Blooming Kyoto Weeping Cherry Blossom Tree (Shidarezakura).
  const sakura = prop(92, 118, [18, 10], g => {
    const { rect, line, cluster, shadow, p, ink } = g;
    shadow(46, 113, 32, 5);
    // Dark cherry bark trunk & graceful arching boughs
    rect(42, 54, 9, 59, ink);
    rect(43, 55, 7, 57, '#473230');
    rect(44, 56, 2, 55, '#73534d');
    line(46, 66, 22, 44, ink, 3);
    line(46, 64, 70, 42, ink, 3);
    line(46, 56, 46, 34, ink, 3);
    // Cascading sakura blossom canopy
    cluster(24, 46, 22, p.leaves, 13);
    cluster(68, 45, 22, p.leaves, 29);
    cluster(46, 30, 26, p.leaves, 41);
    cluster(46, 52, 20, p.leaves, 53);
    // Trailing weeping blossom drapes
    for (const wx of [14, 24, 34, 58, 68, 78]) {
      rect(wx, 56, 3, 15, '#d9849f');
      rect(wx, 58, 3, 12, '#f2b8c6');
      rect(wx + 1, 63, 2, 12, '#ffe3ec');
    }
  });

  // Traditional Kyoto Rickshaw (Jinrikisha) with spoked wheels and lantern.
  const rickshaw = prop(66, 50, [46, 14], g => {
    const { rect, frame, poly, oval, line, shadow, ink } = g;
    shadow(33, 46, 26, 4);
    // Long wooden pulling shafts extending right
    line(36, 36, 63, 38, ink, 3);
    line(36, 35, 62, 37, '#8c6244', 1);
    // Folding black hood & crimson lacquered seat body
    poly([[8, 22], [16, 8], [32, 8], [34, 22]], '#282336', ink);
    poly([[11, 21], [18, 11], [28, 11], [30, 21]], '#423952');
    frame(12, 21, 26, 16, '#9e281e');
    rect(14, 23, 22, 4, '#d94d3f');
    rect(16, 28, 16, 7, '#ffd87d');
    // Brass carriage lantern
    frame(34, 20, 6, 8, '#ffd87d');
    rect(35, 19, 4, 2, ink);
    // Large spoked wooden wheel
    oval(26, 36, 12, 12, ink);
    oval(26, 36, 10, 10, '#6e4c36');
    oval(26, 36, 8, 8, '#282336');
    line(26, 28, 26, 44, '#c79e6b');
    line(18, 36, 34, 36, '#c79e6b');
    line(20, 30, 32, 42, '#c79e6b');
    line(32, 30, 20, 42, '#c79e6b');
    oval(26, 36, 3, 3, '#e8b948');
  });

  // Wooden Gion Maiko Lantern Post with pitched mini-roof & chochin lantern.
  const maikoPost = prop(28, 64, [10, 6], g => {
    const { rect, frame, poly, shadow, ink } = g;
    shadow(14, 61, 10, 2);
    // Stone base & dark cedar post
    frame(9, 54, 10, 7, '#756d66');
    frame(12, 16, 5, 40, '#3d2a28');
    rect(13, 18, 1, 36, '#6e4f47');
    // Pitched mini kawara roof cap
    poly([[4, 16], [14, 7], [24, 16]], '#485469', ink);
    poly([[7, 15], [14, 9], [21, 15]], '#6a7a96');
    // Hanging glowing Gion paper lantern (white & crimson plover motif)
    frame(8, 18, 12, 17, '#fff2d6');
    rect(9, 19, 10, 4, '#c94432');
    rect(9, 30, 10, 4, '#c94432');
    rect(11, 24, 6, 5, '#ffd87d');
    rect(12, 25, 4, 3, '#fff9e6');
    rect(11, 16, 6, 2, ink);
    rect(11, 35, 6, 2, ink);
  });

  PC.WorldLayout.defineProps(PC.Worlds.kyoto, {
    ...furniture(),
    matcha,
    ramen,
    torii,
    kitsune,
    toro,
    wagasa,
    sakura,
    rickshaw,
    maikoPost
  });
})(window);
