/* Bespoke Sydney coastal headland & harbourside props built with StreetKit. */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const { prop, furniture } = PC.StreetKit;

  // Harbour Fish & Chips timber kiosk with ocean-blue striped awning & golden fryer window.
  const fishChips = prop(116, 84, [96, 20], g => {
    const { rect, frame, block, awning, sign, shadow, p } = g;
    shadow(58, 79, 55, 4);
    block(7, 25, 92, 53, '#f4ecdc', '#6b7d91', p.light, 10);
    // Serving window & warm lit kitchen interior
    frame(14, 34, 78, 25, '#233b56');
    rect(16, 36, 74, 21, '#ffd985');
    rect(16, 36, 74, 6, '#e09a4a');
    // Golden fish & chips baskets on the counter
    frame(22, 47, 24, 10, '#4a607a');
    rect(24, 49, 20, 4, '#e8a63c');
    rect(26, 48, 16, 2, '#ffe594');
    // Vinegar & tomato sauce bottles + lemon wedge dish
    rect(52, 48, 4, 8, '#c94338');
    rect(53, 46, 2, 2, '#fff7e0');
    rect(59, 48, 4, 8, '#3b739e');
    rect(60, 46, 2, 2, '#fff7e0');
    rect(66, 51, 5, 4, '#f5c75d');
    // Chalkboard harbour menu
    rect(74, 40, 14, 13, '#162333');
    rect(76, 42, 10, 2, '#ffe594');
    rect(76, 46, 8, 2, '#7be3d2');
    rect(76, 50, 9, 1, '#fff7e0');
    // Sunlit timber counter shelf
    frame(6, 57, 94, 6, '#b88558');
    rect(7, 58, 92, 2, '#e3ba8a');
    // Coastal weatherboard blue-teal lower paneling
    rect(10, 64, 86, 12, '#2a7b8c');
    for (let y = 66; y < 75; y += 4) rect(10, y, 86, 1, '#1d5a69');
    awning(6, 19, 98, 13, '#1f64a8');
    sign(54, 2, 'CHIPS', '#1f64a8', '#ffe594', 2);
    sign(54, 64, 'HARBOUR', '#162333', '#fff7e0', 1);
  });

  // Aussie Flat White Coffee & Gelato stand with espresso bar & colorful gelato display.
  const coffeeGelato = prop(104, 82, [84, 20], g => {
    const { rect, frame, block, awning, sign, shadow, p } = g;
    shadow(52, 77, 49, 4);
    block(7, 24, 80, 52, '#e8dcc6', '#69798c', p.light, 9);
    // Espresso bar (left)
    frame(13, 34, 34, 26, '#162333');
    rect(15, 36, 30, 22, '#ffdf99');
    frame(18, 43, 14, 12, '#8b99ab');
    rect(20, 45, 10, 3, '#d9e3f0');
    rect(21, 50, 4, 4, '#fff7e0');
    rect(27, 50, 4, 4, '#fff7e0');
    rect(35, 48, 7, 7, '#6b472c');
    rect(36, 46, 5, 2, '#fff7e0');
    // Chilled gelato display case (right)
    frame(51, 34, 30, 26, '#162333');
    rect(53, 36, 26, 22, '#85d6cf');
    const scoops = ['#f28c99', '#ffe594', '#7fd49c', '#d99862', '#b894e0', '#fff7e0'];
    for (let i = 0; i < 6; i++) {
      const sx = 55 + (i % 3) * 8;
      const sy = 42 + ((i / 3) | 0) * 8;
      rect(sx, sy, 6, 5, scoops[i]);
      rect(sx + 1, sy, 4, 1, '#ffffff');
    }
    // Sandstone counter & tiled base
    frame(12, 62, 70, 12, '#2e8c83');
    for (let x = 16; x < 78; x += 10) rect(x, 64, 6, 8, '#4cb0a5');
    awning(6, 18, 86, 12, '#2e8c83');
    sign(48, 2, 'COFFEE', '#233b56', '#ffe594', 2);
    sign(48, 62, 'GELATO', '#c4583c', '#fff7e0', 1);
  });

  // Circular Quay Ferry info board & amber departure timetable (NSW green & gold).
  const ferrySign = prop(36, 70, [14, 8], g => {
    const { rect, frame, oval, sign, shadow, ink } = g;
    shadow(18, 66, 14, 3);
    frame(8, 58, 20, 8, '#d9be98');
    rect(9, 59, 18, 2, '#fff7e0');
    rect(11, 20, 3, 39, '#233b56');
    rect(22, 20, 3, 39, '#233b56');
    frame(4, 22, 28, 28, '#162333');
    rect(6, 24, 24, 4, '#247a4b');
    rect(8, 25, 16, 2, '#ffe594');
    rect(6, 30, 24, 18, '#1b2b3d');
    rect(8, 32, 12, 2, '#ffe594');
    rect(23, 32, 5, 2, '#7be3d2');
    rect(8, 37, 14, 2, '#f5c75d');
    rect(23, 37, 5, 2, '#7be3d2');
    rect(8, 42, 10, 2, '#ffe594');
    rect(23, 42, 5, 2, '#7be3d2');
    oval(18, 11, 10, 10, ink);
    oval(18, 11, 9, 9, '#247a4b');
    oval(18, 11, 7, 7, '#f5c75d');
    oval(18, 11, 5, 5, '#247a4b');
    rect(16, 8, 2, 7, '#fff7e0');
    rect(18, 8, 3, 2, '#fff7e0');
    rect(18, 11, 2, 2, '#fff7e0');
    sign(18, 49, 'FERRY', '#247a4b', '#ffe594', 1);
  });

  // Beachside striped umbrella & harbour bistro table with flat white cups.
  const cafeUmbrella = prop(74, 62, [44, 14], g => {
    const { rect, frame, poly, oval, shadow, ink } = g;
    shadow(37, 57, 30, 5);
    frame(10, 42, 12, 14, '#2a7b8c');
    rect(11, 43, 10, 2, '#7be3d2');
    frame(52, 42, 12, 14, '#2a7b8c');
    rect(53, 43, 10, 2, '#7be3d2');
    rect(35, 36, 4, 20, '#233b56');
    rect(30, 54, 14, 3, ink);
    oval(37, 42, 18, 6, ink);
    oval(37, 41, 16, 5, '#f4ecdc');
    rect(28, 37, 4, 4, '#fff7e0');
    rect(29, 38, 2, 1, '#6b472c');
    rect(43, 37, 4, 4, '#fff7e0');
    rect(44, 38, 2, 1, '#6b472c');
    rect(35, 39, 5, 2, '#e8a63c');
    rect(36, 16, 2, 26, '#4a607a');
    poly([[5, 22], [37, 6], [69, 22]], '#2a7b8c', ink);
    poly([[16, 22], [37, 6], [48, 22]], '#f4ecdc');
    poly([[28, 22], [37, 6], [37, 22]], '#2a7b8c');
    poly([[48, 22], [37, 6], [58, 22]], '#2a7b8c');
    poly([[58, 22], [37, 6], [68, 22]], '#f4ecdc');
    rect(5, 22, 64, 3, ink);
    for (let x = 6; x < 68; x += 8) {
      rect(x, 22, 4, 2, (x % 16 === 6) ? '#2a7b8c' : '#fff7e0');
    }
    oval(37, 5, 2, 2, '#f5c75d');
  });

  // Carved Hawkesbury sandstone heritage harbour lamppost with colonial glass lantern.
  const sandstoneLamp = prop(28, 62, [10, 6], g => {
    const { rect, frame, poly, shadow, p, ink } = g;
    shadow(14, 59, 10, 2);
    frame(8, 49, 13, 10, p.stone);
    rect(9, 50, 11, 2, p.light);
    rect(17, 50, 3, 8, '#9e8564');
    frame(12, 18, 5, 32, '#233b56');
    rect(13, 20, 1, 28, '#5a738f');
    rect(9, 20, 11, 2, ink);
    frame(8, 7, 13, 12, '#ffe594');
    rect(10, 9, 4, 8, '#fff7e0');
    rect(14, 7, 1, 12, '#233b56');
    poly([[6, 7], [14, 1], [22, 7]], '#233b56', ink);
    rect(13, 0, 3, 2, '#f5c75d');
  });

  // Broad Australian Moreton Bay Fig / Eucalyptus tree with buttressed trunk & sunlit crown.
  const figTree = prop(92, 116, [18, 10], g => {
    const { rect, line, cluster, shadow, p, ink } = g;
    shadow(46, 111, 34, 5);
    // Buttressed Moreton Bay fig root flare & trunk
    rect(37, 98, 18, 13, ink);
    rect(38, 99, 16, 11, '#6e5c4c');
    rect(41, 54, 10, 56, ink);
    rect(42, 55, 8, 54, '#6e5c4c');
    rect(43, 56, 3, 52, '#a8957e');
    line(45, 66, 22, 46, ink, 3);
    line(47, 66, 68, 44, ink, 3);
    cluster(24, 44, 22, p.leaves, 13);
    cluster(66, 43, 22, p.leaves, 29);
    cluster(46, 31, 27, p.leaves, 41);
    cluster(46, 50, 20, p.leaves, 53);
  });

  // Weathered timber harbour bollard with red-white lifebuoy & leaning Aussie surfboard.
  const pierPost = prop(38, 60, [20, 10], g => {
    const { rect, frame, oval, poly, shadow, ink } = g;
    shadow(19, 56, 16, 4);
    poly([[24, 54], [32, 10], [36, 16], [30, 54]], '#f5c75d', ink);
    poly([[28, 48], [32, 16], [34, 18], [30, 48]], '#2a7b8c');
    frame(10, 18, 12, 38, '#7a5940');
    rect(11, 19, 3, 36, '#b08660');
    rect(10, 16, 12, 3, '#c9a67d');
    rect(9, 44, 14, 3, '#d9be98');
    rect(9, 48, 14, 3, '#bfa27a');
    oval(16, 31, 9, 9, ink);
    oval(16, 31, 8, 8, '#fff7e0');
    rect(14, 23, 4, 16, '#d43f35');
    rect(8, 29, 16, 4, '#d43f35');
    oval(16, 31, 4, 4, '#162333');
    oval(16, 31, 3, 3, '#7a5940');
  });

  // Coastal timber surfboard rack holding three colorful Sydney surfboards.
  const surfRack = prop(50, 62, [36, 10], g => {
    const { rect, frame, poly, shadow, ink } = g;
    shadow(25, 58, 22, 4);
    // Timber A-frame rack legs
    frame(6, 32, 5, 26, '#876548');
    frame(39, 32, 5, 26, '#876548');
    rect(8, 36, 34, 3, ink);
    rect(8, 37, 34, 1, '#c9a67d');
    rect(8, 52, 34, 3, ink);
    // Board 1: Sunlit gold with ocean stripe
    poly([[12, 54], [15, 8], [19, 13], [18, 54]], '#f5c75d', ink);
    rect(15, 18, 2, 32, '#1f64a8');
    // Board 2: Coral-crimson with cream stripe
    poly([[22, 54], [25, 5], [29, 10], [28, 54]], '#d95b43', ink);
    rect(25, 16, 2, 34, '#fff7e0');
    // Board 3: Pacific turquoise with gold fin stripe
    poly([[32, 54], [35, 11], [39, 16], [38, 54]], '#369ea6', ink);
    rect(35, 20, 2, 30, '#ffe594');
    // Front crossbar
    frame(7, 40, 36, 4, '#b88e65');
  });

  // Hawkesbury sandstone planter overflowing with crimson Australian waratahs.
  const waratahBed = prop(52, 38, [40, 12], g => {
    const { rect, block, cluster, shadow, p } = g;
    shadow(26, 34, 24, 4);
    block(4, 22, 38, 12, p.stone, '#8c7559', p.light, 6);
    rect(8, 26, 30, 5, '#c4aa84');
    for (let i = 0; i < 4; i++) {
      cluster(11 + i * 9, 18, 8, p.leaves, i + 11);
    }
    // Bright crimson waratah & golden banksia blooms
    cluster(13, 12, 5, ['#8c1d2c', '#c93241', '#e85654', '#ff8c7a', '#ffe594'], 3);
    cluster(25, 10, 6, ['#8c1d2c', '#c93241', '#e85654', '#ff8c7a', '#ffe594'], 7);
    cluster(37, 13, 5, ['#8c1d2c', '#c93241', '#e85654', '#ff8c7a', '#ffe594'], 13);
  });

  PC.WorldLayout.defineProps(PC.Worlds.sydney, {
    ...furniture(),
    fishChips,
    coffeeGelato,
    ferrySign,
    cafeUmbrella,
    sandstoneLamp,
    figTree,
    pierPost,
    surfRack,
    waratahBed
  });
})(window);
