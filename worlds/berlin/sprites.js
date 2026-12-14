/* Bespoke Berlin foreground props built with StreetKit. */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const { prop, furniture } = PC.StreetKit;

  // Classic Berlin Currywurst Imbiss stand with red-white striped awning & steaming counter.
  const imbiss = prop(116, 84, [96, 20], g => {
    const { rect, frame, block, awning, sign, shadow, p, ink } = g;
    shadow(58, 79, 55, 4);
    block(7, 25, 92, 53, '#f2e6cf', '#8c8075', p.light, 10);
    // Serving window & warm lit interior
    frame(14, 34, 78, 25, '#2b3344');
    rect(16, 36, 74, 21, '#ffd27a');
    rect(16, 36, 74, 6, '#e08b4a');
    // Grill & currywurst trays
    frame(22, 47, 28, 10, '#4f5d78');
    rect(24, 49, 24, 4, '#c94a3b');
    rect(26, 50, 20, 2, '#f0a648');
    // Condiment bottles (red ketchup & yellow mustard)
    rect(56, 48, 4, 8, '#c93b34');
    rect(57, 46, 2, 2, '#fff5d6');
    rect(63, 48, 4, 8, '#e8b93c');
    rect(64, 46, 2, 2, '#fff5d6');
    // Menu board inside
    rect(72, 41, 14, 11, '#1c202c');
    rect(74, 43, 10, 2, '#ffe38f');
    rect(74, 47, 8, 2, '#f2a463');
    // Wooden counter shelf
    frame(6, 57, 94, 6, '#9c6344');
    rect(7, 58, 92, 2, '#d69969');
    // Red terracotta base paneling
    rect(10, 64, 86, 12, '#b55d47');
    for (let x = 16; x < 92; x += 12) rect(x, 65, 2, 10, '#873d30');
    awning(6, 19, 98, 13, '#c43b34');
    sign(54, 2, 'CURRY', '#b5342d', '#ffe38f', 2);
    sign(54, 64, 'IMBISS', '#2b3344', '#fff5d6', 1);
  });

  // Iconic late-night Berlin Spati (Spatkauf) corner kiosk with chilled drink coolers.
  const spati = prop(104, 82, [84, 20], g => {
    const { rect, frame, block, awning, sign, shadow, p, ink } = g;
    shadow(52, 77, 49, 4);
    block(7, 24, 80, 52, '#d9cdb8', '#6e7685', p.light, 9);
    // Glowing drink fridges
    for (let i = 0; i < 3; i++) {
      const x = 13 + i * 24;
      frame(x, 34, 20, 28, '#1c202c');
      rect(x + 2, 36, 16, 24, i === 1 ? '#57b8a8' : '#7ad1c4');
      for (let row = 0; row < 3; row++) {
        rect(x + 3, 41 + row * 7, 14, 2, '#2b3344');
        rect(x + 4, 38 + row * 7, 3, 3, row % 2 ? '#e0644a' : '#f2c85b');
        rect(x + 9, 38 + row * 7, 3, 3, '#3b739e');
        rect(x + 14, 38 + row * 7, 2, 3, '#67a85b');
      }
    }
    // Magazine / postcard rack
    frame(12, 64, 70, 10, '#2b3344');
    for (let i = 0; i < 6; i++) {
      rect(15 + i * 11, 66, 8, 6, ['#e87a5a', '#f2c86b', '#5ea698', '#d96255', '#8aa6c9', '#ece0cb'][i]);
    }
    awning(6, 18, 86, 12, '#3e8e82');
    sign(48, 2, 'SPATI', '#2b3344', '#7be3d2', 2);
    sign(48, 62, '24H', '#b55d47', '#ffe38f', 1);
  });

  // Berlin Ampelmann pedestrian signal with iconic red & green hatted silhouettes.
  const ampel = prop(28, 68, [10, 6], g => {
    const { rect, frame, oval, shadow, ink } = g;
    shadow(14, 65, 10, 2);
    // Pole & base
    frame(10, 58, 9, 7, '#4f5d78');
    frame(12, 26, 5, 34, '#3a4459');
    rect(13, 28, 1, 30, '#7886a1');
    // Signal housing
    frame(6, 4, 17, 28, '#2b3344');
    rect(7, 5, 15, 2, '#5a6882');
    // Red Ampelmann lens (top)
    oval(14, 12, 5, 5, '#1c202c');
    oval(14, 12, 4, 4, '#d9453b');
    rect(12, 10, 5, 1, '#ffadad');
    rect(13, 11, 3, 3, '#ffe38f');
    // Green Ampelmann lens (bottom, glowing brightly)
    oval(14, 24, 5, 5, '#1c202c');
    oval(14, 24, 4, 4, '#38c97a');
    rect(12, 22, 5, 1, '#b8ffd6');
    rect(13, 23, 3, 3, '#e8fff0');
    rect(12, 26, 2, 1, '#e8fff0');
    rect(15, 26, 2, 1, '#e8fff0');
    // Top cap
    rect(8, 2, 13, 2, ink);
  });

  // Classic Berlin Litfasssaule (cylindrical poster column) with verdigris dome cap.
  const litfass = prop(38, 66, [22, 10], g => {
    const { rect, frame, oval, poly, shadow, p, ink } = g;
    shadow(19, 62, 17, 4);
    // Stone base
    frame(7, 53, 24, 9, '#6e7685');
    rect(8, 54, 22, 2, p.stone);
    // Cylindrical poster drum
    frame(9, 17, 20, 37, '#ece0cb');
    rect(24, 18, 4, 35, '#968c7e');
    // Colorful layered cultural posters
    rect(11, 20, 11, 10, '#c44b45');
    rect(13, 22, 7, 3, '#ffe38f');
    rect(11, 32, 9, 11, '#3e8e82');
    rect(13, 34, 5, 4, '#fff5d6');
    rect(20, 29, 7, 13, '#e09a48');
    rect(11, 44, 14, 7, '#35507d');
    rect(13, 46, 8, 2, '#f2c86b');
    // Ornate cornice & verdigris copper cap
    frame(6, 13, 26, 5, '#3e8e82');
    poly([[8, 13], [19, 3], [30, 13]], '#3e8e82', ink);
    poly([[10, 13], [19, 5], [22, 13]], '#62b5a8');
    rect(18, 0, 2, 4, ink);
    oval(19, 2, 2, 2, '#e3b859');
  });

  // Lush golden-hour Unter den Linden tree.
  const linden = prop(86, 116, [18, 10], g => {
    const { rect, line, cluster, shadow, p, ink } = g;
    shadow(45, 111, 30, 5);
    // Bark trunk & boughs
    rect(39, 54, 9, 57, ink);
    rect(40, 55, 7, 55, '#594238');
    rect(41, 56, 2, 53, '#8c6952');
    line(43, 66, 24, 46, ink, 3);
    line(43, 66, 62, 44, ink, 3);
    // Layered golden-green crown
    cluster(25, 44, 21, p.leaves, 11);
    cluster(61, 43, 22, p.leaves, 23);
    cluster(43, 32, 25, p.leaves, 37);
    cluster(44, 50, 19, p.leaves, 51);
  });

  // Wooden Berlin beer garden table with benches, steins and warm lantern.
  const beerGarden = prop(74, 44, [52, 14], g => {
    const { rect, frame, shadow, ink } = g;
    shadow(37, 40, 32, 5);
    // Back bench
    frame(11, 14, 52, 6, '#9c6344');
    rect(12, 15, 50, 2, '#cf9465');
    // Table legs
    rect(15, 25, 4, 15, ink);
    rect(55, 25, 4, 15, ink);
    // Tabletop
    frame(8, 19, 58, 10, '#b5784d');
    rect(9, 20, 56, 3, '#e0ac77');
    // Two golden beer steins & warm table lantern
    frame(20, 11, 6, 9, '#e8b93c');
    rect(21, 11, 4, 2, '#fff5d6');
    frame(48, 12, 6, 8, '#e8b93c');
    rect(49, 12, 4, 2, '#fff5d6');
    frame(34, 10, 6, 10, '#ffe38f');
    rect(35, 9, 4, 2, '#2b3344');
    // Front bench
    frame(11, 30, 52, 6, '#9c6344');
    rect(12, 31, 50, 2, '#cf9465');
    rect(16, 36, 3, 5, ink);
    rect(55, 36, 3, 5, ink);
  });

  // East Side Gallery painted Berlin Wall concrete segment.
  const wallMural = prop(90, 64, [76, 14], g => {
    const { rect, frame, oval, poly, sign, shadow, ink } = g;
    shadow(45, 59, 41, 4);
    // Concrete base foot
    frame(5, 52, 80, 9, '#8c8984');
    rect(6, 53, 78, 2, '#c8c3ba');
    // Wall slab panels
    frame(7, 10, 76, 44, '#e6dfd3');
    rect(44, 11, 2, 42, '#968c7e');
    // Rounded concrete top pipe
    frame(5, 5, 80, 7, '#b5afa6');
    rect(6, 6, 78, 2, '#ece6dc');
    // Vibrant street-art mural motifs
    poly([[10, 50], [22, 18], [38, 50]], '#d9534f', ink);
    oval(26, 28, 7, 7, '#f2c85b');
    rect(12, 38, 18, 4, '#3e8e82');
    rect(48, 14, 32, 36, '#2d4a7a');
    oval(64, 30, 10, 10, '#e87a5a');
    oval(64, 30, 5, 5, '#ffe38f');
    poly([[48, 50], [64, 36], [80, 50]], '#5ea698', ink);
    sign(45, 42, 'BERLIN', '#1c202c', '#ffe38f', 1);
  });

  PC.WorldLayout.defineProps(PC.Worlds.berlin, {
    ...furniture(),
    imbiss,
    spati,
    ampel,
    litfass,
    linden,
    beerGarden,
    wallMural
  });
})(window);
