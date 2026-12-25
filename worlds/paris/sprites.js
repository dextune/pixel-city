/* Bespoke Parisian foreground props built with StreetKit. */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const { prop, furniture } = PC.StreetKit;

  // Parisian Bistro & Creperie stall with crimson-striped awning and warm brass counter.
  const bistro = prop(112, 86, [90, 20], g => {
    const { rect, frame, block, awning, oval, sign, shadow, ink } = g;
    shadow(56, 81, 51, 4);
    // Deep mahogany & cream limestone bistro kiosk body
    block(8, 28, 86, 52, '#4a242c', '#291319', '#783c45', 10);
    // Warm sunlit interior counter
    frame(14, 38, 74, 22, '#252638');
    rect(16, 40, 70, 18, '#ffd670');
    rect(16, 40, 70, 6, '#e09648');
    // Warm glowing brass pendant lights inside
    for (const lx of [28, 52, 74]) {
      rect(lx, 40, 1, 4, ink);
      oval(lx, 45, 3, 2, '#fff8de');
    }
    // Cast-iron crepe griddle & folded golden crepes on counter
    frame(20, 52, 20, 6, '#2b2a33');
    oval(30, 54, 7, 2, '#e6b865');
    rect(27, 53, 6, 1, '#fff3d6');
    // Wine bottles & espresso cup stack on right counter
    for (let i = 0; i < 3; i++) {
      const bx = 50 + i * 7;
      rect(bx, 48, 4, 9, i === 1 ? '#294d3b' : '#4a1d26');
      rect(bx + 1, 45, 2, 3, i === 1 ? '#294d3b' : '#4a1d26');
      rect(bx + 1, 51, 2, 3, '#fff3d6');
    }
    rect(74, 52, 6, 5, '#fff3d6');
    rect(75, 53, 4, 2, '#6b3e26');
    // Brass-trimmed zinc serving bar & paneled mahogany apron
    frame(7, 58, 88, 6, '#b88c4a');
    rect(8, 59, 86, 2, '#f0cc7a');
    rect(12, 65, 78, 13, '#381a21');
    for (let x = 16; x < 86; x += 14) {
      frame(x, 66, 10, 10, '#592934', '#241016');
    }
    // Mansard slate roof cap & striped crimson-and-cream canvas awning
    frame(6, 16, 90, 14, '#4a586e');
    rect(8, 18, 86, 3, '#6c7e9c');
    for (let x = 12; x < 92; x += 10) rect(x, 18, 2, 10, '#313b4d');
    awning(10, 27, 86, 11, '#a82834', '#fff3d6');
    sign(54, 2, 'BISTRO', '#781d27', '#ffd670', 2);
    sign(54, 65, 'CREPES', '#252638', '#fff3d6', 1);
  });

  // Artisan Parisian Boulangerie & Patisserie stall with croissant & macaron display.
  const patisserie = prop(112, 86, [90, 20], g => {
    const { rect, frame, block, awning, oval, sign, shadow, ink } = g;
    shadow(56, 81, 51, 4);
    // Belle Epoque verdigris & cream woodwork kiosk
    block(8, 28, 86, 52, '#35695f', '#1f423d', '#58998c', 10);
    // Bright pastry glass vitrine
    frame(14, 38, 74, 22, '#252638');
    rect(16, 40, 70, 18, '#fff2cf');
    rect(16, 40, 70, 5, '#e8c487');
    // Wicker basket of golden baguettes on left
    frame(18, 46, 14, 11, '#8c5d37');
    for (let i = 0; i < 3; i++) {
      rect(20 + i * 4, 41, 3, 10, '#d99843');
      rect(21 + i * 4, 42, 1, 7, '#f5cc7a');
    }
    // Flaky croissants & colorful macaron tiers in center-right
    for (let i = 0; i < 3; i++) {
      oval(42 + i * 8, 54, 3, 2, '#d98c38');
      rect(41 + i * 8, 53, 3, 1, '#ffe09e');
    }
    const macCols = ['#e67e96', '#8cc270', '#ffd670', '#c48cc9'];
    for (let i = 0; i < 4; i++) {
      rect(66 + i * 4, 51, 3, 4, macCols[i]);
      rect(66 + i * 4, 52, 3, 1, '#fff8eb');
    }
    // Glass glint streak across vitrine
    rect(22, 42, 3, 12, '#ffffff');
    rect(62, 42, 2, 10, '#ffffff');
    // Marble counter & ornate cream-gold paneled apron
    frame(7, 58, 88, 6, '#e8dcc6');
    rect(8, 59, 86, 2, '#fff8eb');
    rect(12, 65, 78, 13, '#28524a');
    for (let x = 16; x < 86; x += 14) {
      frame(x, 66, 10, 10, '#3f8578', '#1b3833');
      rect(x + 3, 69, 4, 4, '#ffd670');
    }
    // Slate Mansard cap & verdigris-cream awning
    frame(6, 16, 90, 14, '#4a586e');
    rect(8, 18, 86, 3, '#6c7e9c');
    awning(10, 27, 86, 11, '#3f8578', '#fff3d6');
    sign(54, 2, 'PATISSERIE', '#234a43', '#ffd670', 1);
    sign(54, 65, 'PAIN', '#e8dcc6', '#1c1724', 1);
  });

  // Iconic dark-green Seine riverbank Bouquiniste open bookstall box.
  const bouquiniste = prop(66, 52, [54, 14], g => {
    const { rect, frame, poly, shadow, ink } = g;
    shadow(33, 48, 28, 4);
    // Limestone parapet support legs
    frame(8, 36, 50, 12, '#cfc3ae');
    rect(10, 38, 46, 3, '#f2e8d5');
    // Dark bottle-green hinged metal book box base
    frame(6, 22, 54, 18, '#1f4739');
    rect(8, 24, 50, 14, '#2b5e4c');
    // Raised open lid angled upward with pinned vintage prints & posters
    poly([[6, 22], [11, 5], [55, 5], [60, 22]], '#1f4739', ink);
    poly([[9, 20], [13, 8], [53, 8], [57, 20]], '#2b5e4c');
    // Vintage Parisian prints & miniature Eiffel poster inside lid
    frame(14, 10, 11, 9, '#f5ebd6', '#163329');
    rect(18, 12, 3, 5, '#4a586e');
    frame(28, 10, 11, 9, '#ffe39c', '#163329');
    rect(31, 12, 5, 4, '#c94432');
    frame(42, 10, 10, 9, '#e8dcc6', '#163329');
    rect(45, 13, 4, 4, '#3f8578');
    // Colorful spines of antique books packed inside the box
    const bookCols = ['#a82834', '#2d4a7a', '#d99838', '#f5ebd6', '#5e3c6b', '#3f8578', '#c95d3e'];
    for (let i = 0; i < 11; i++) {
      const bx = 10 + i * 4;
      const bh = 9 + (i % 3);
      rect(bx, 37 - bh, 3, bh, bookCols[i % bookCols.length]);
      rect(bx, 37 - bh, 1, bh, '#fff3d6');
    }
    // Padlock clasp bar
    rect(29, 34, 8, 3, '#ffd670');
  });

  // Iconic Hector Guimard Art Nouveau green cast-iron METRO entrance arch.
  const metro = prop(82, 84, [62, 14], g => {
    const { rect, frame, poly, oval, line, sign, shadow, ink } = g;
    shadow(41, 80, 35, 4);
    // Cream stone curb & descending subway steps recess
    frame(10, 68, 62, 12, '#cfc3ae');
    rect(16, 70, 50, 9, '#252638');
    rect(18, 72, 46, 2, '#4a586e');
    rect(20, 75, 42, 2, '#353e52');
    // Recess under the iron canopy. Stone treads narrow toward the train.
    frame(16,40,51,39,'#192132');
    for(let i=0;i<8;i++){
      const x=24-i, y=44+4*i;
      rect(x,y,34+i*2,4,i<4?'#384052':'#61606a');
      rect(x,y,34+i*2,2,i<4?'#838494':'#c9b59b');
      rect(x,y,34+i*2,1,i<4?'#a69687':'#ead5a7');
    }
    for(const x of [17,56]){
      frame(x,37,8,23,'#235445');
      rect(x+1,39,2,19,'#63af94');
      rect(x+2,42,4,7,'#ffbc61');
    }
    // Art Nouveau green cast-iron balustrade rails on left and right
    frame(8, 52, 14, 18, '#285c4e');
    frame(60, 52, 14, 18, '#285c4e');
    rect(11, 55, 8, 12, '#3f8578');
    rect(63, 55, 8, 12, '#3f8578');
    // Sinuous curving Guimard cast-iron lamp stems
    line(14, 54, 14, 24, ink, 5);
    line(15, 54, 15, 25, '#3f8578', 3);
    line(16, 52, 16, 26, '#65b3a3', 1);
    line(66, 54, 66, 24, ink, 5);
    line(67, 54, 67, 25, '#3f8578', 3);
    line(68, 52, 68, 26, '#65b3a3', 1);
    // Arching botanical iron scrollwork supporting the central METRO plaque
    poly([[14, 26], [24, 14], [58, 14], [68, 26], [64, 29], [54, 19], [28, 19], [18, 29]], '#285c4e', ink);
    rect(26, 16, 30, 2, '#65b3a3');
    // Iconic amber-red lily-bud glass globes curving outward
    for (const gx of [12, 70]) {
      line(gx, 24, gx + (gx < 40 ? 4 : -4), 14, '#285c4e', 3);
      oval(gx + (gx < 40 ? 4 : -4), 12, 6, 7, ink);
      oval(gx + (gx < 40 ? 4 : -4), 12, 5, 6, '#e6783c');
      oval(gx + (gx < 40 ? 4 : -4), 11, 3, 4, '#ffd670');
      rect(gx + (gx < 40 ? 3 : -5), 9, 2, 2, '#fff9e6');
    }
    // Enamel cream & green Art Nouveau METRO signboard
    sign(41, 20, 'METRO', '#f5ebd6', '#1e4a3f', 1);
  });

  // Classic green Parisian Colonne Morris cylindrical poster kiosk.
  const morrisColumn = prop(40, 82, [22, 12], g => {
    const { rect, frame, poly, oval, shadow, ink } = g;
    shadow(20, 78, 15, 4);
    // Hexagonal fluted cast-iron base
    frame(8, 66, 24, 12, '#1f4739');
    rect(10, 68, 20, 3, '#3f8578');
    rect(6, 74, 28, 4, '#1b3d32');
    // Cylindrical poster drum wrapped with colorful Belle Epoque theatre bills
    frame(10, 28, 20, 40, '#e8dcc6');
    // Left opera poster (crimson & gold)
    rect(11, 31, 8, 16, '#a82834');
    rect(12, 33, 6, 4, '#ffd670');
    rect(12, 39, 6, 6, '#f5ebd6');
    // Right cabaret poster (cobalt & honey)
    rect(21, 31, 8, 16, '#2b4778');
    rect(22, 34, 6, 5, '#ffb866');
    rect(22, 41, 6, 4, '#fff3d6');
    // Lower concert poster (emerald & rose)
    rect(11, 49, 18, 15, '#3f8578');
    rect(13, 51, 14, 5, '#f2b89b');
    rect(14, 58, 12, 4, '#ffd670');
    // Scalloped green canopy eaves & domed cupola roof
    poly([[4, 29], [10, 21], [30, 21], [36, 29]], '#1f4739', ink);
    rect(6, 26, 28, 3, '#3f8578');
    for (let x = 7; x <= 31; x += 6) rect(x, 28, 3, 2, '#ffd670');
    oval(20, 17, 10, 7, ink);
    oval(20, 17, 9, 6, '#2b5e4c');
    oval(18, 15, 4, 3, '#65b3a3');
    // Ornate finial spire
    rect(19, 4, 2, 10, '#1f4739');
    rect(18, 6, 4, 3, '#ffd670');
  });

  // Round marble Parisian bistro table with two chairs, espresso & striped parasol.
  const cafeTable = prop(58, 60, [42, 14], g => {
    const { rect, frame, poly, oval, line, shadow, ink } = g;
    shadow(29, 56, 24, 4);
    // Left & right Parisian woven rattan bentwood bistro chairs
    for (const cx of [10, 44]) {
      rect(cx, 44, 2, 12, ink);
      rect(cx + 6, 44, 2, 12, ink);
      frame(cx - 1, 41, 10, 5, '#b8854b');
      frame(cx + (cx < 20 ? -1 : 5), 31, 4, 12, '#8c5d34');
      rect(cx + (cx < 20 ? 0 : 6), 33, 2, 8, '#e8dcc6');
    }
    // Cast-iron table pedestal & round white-marble tabletop
    rect(28, 42, 3, 14, ink);
    rect(24, 54, 11, 3, '#2b3240');
    oval(29, 41, 12, 4, ink);
    oval(29, 40, 11, 3, '#f5ebd6');
    rect(23, 39, 12, 1, '#ffffff');
    // Two espresso cups & a flaky croissant on the marble table
    rect(23, 37, 3, 3, '#fff8eb');
    rect(33, 37, 3, 3, '#fff8eb');
    rect(27, 38, 4, 2, '#d98c38');
    // Brass umbrella pole
    rect(28, 18, 3, 22, '#7a5934');
    rect(29, 18, 1, 22, '#e3be74');
    // Striped burgundy & cream Parisian parasol dome
    poly([[3, 23], [14, 11], [29, 6], [44, 11], [55, 23]], '#a82834', ink);
    poly([[12, 22], [19, 12], [29, 8], [32, 22]], '#fff3d6');
    poly([[38, 22], [35, 11], [42, 12], [48, 22]], '#fff3d6');
    line(14, 22, 29, 8, '#6e1922');
    line(44, 22, 29, 8, '#6e1922');
    oval(29, 6, 3, 2, '#ffd670');
  });

  // Ornate dark-green cast-iron Parisian streetlamp (reverbere) with glowing warm lantern.
  const parisLamp = prop(30, 64, [12, 8], g => {
    const { rect, frame, poly, oval, shadow, ink } = g;
    shadow(15, 61, 11, 3);
    // Fluted Art Nouveau cast-iron pedestal base
    frame(9, 50, 12, 11, '#1f4739');
    rect(11, 52, 3, 8, '#3f8578');
    frame(12, 22, 6, 30, '#1f4739');
    rect(13, 24, 2, 26, '#3f8578');
    // Scrolled iron cross-collar
    rect(8, 24, 14, 3, '#1f4739');
    rect(9, 25, 12, 1, '#65b3a3');
    // Hexagonal glowing warm-amber glass lantern
    poly([[8, 10], [22, 10], [19, 23], [11, 23]], '#ffd670', ink);
    rect(11, 12, 8, 9, '#fff5d6');
    rect(14, 11, 2, 11, '#1f4739');
    // Pointed Belle Epoque lantern crown & finial
    poly([[6, 10], [15, 3], [24, 10]], '#1f4739', ink);
    rect(11, 7, 8, 2, '#3f8578');
    oval(15, 2, 2, 2, '#ffd670');
  });

  // Trimmed Parisian boulevard horse-chestnut / plane tree in a cast-iron grate.
  const chestnutTree = prop(88, 114, [18, 10], g => {
    const { rect, oval, line, cluster, shadow, p, ink } = g;
    shadow(44, 109, 30, 5);
    // Circular Parisian cast-iron tree grate at base
    oval(44, 109, 15, 5, '#2b3240');
    oval(44, 109, 12, 3, '#4a586e');
    oval(44, 109, 7, 2, '#3b2e26');
    // Sculpted pale-bark plane tree trunk & boughs
    rect(40, 52, 9, 57, ink);
    rect(41, 53, 7, 55, '#6b5e54');
    rect(42, 54, 2, 53, '#a89b8c');
    rect(45, 72, 2, 12, '#4a403a');
    line(44, 62, 22, 42, ink, 3);
    line(44, 60, 66, 40, ink, 3);
    line(44, 54, 44, 32, ink, 3);
    // Sunlit golden-hour trimmed canopy clusters
    cluster(24, 44, 20, p.leaves, 17);
    cluster(64, 43, 20, p.leaves, 31);
    cluster(44, 28, 24, p.leaves, 47);
    cluster(44, 50, 19, p.leaves, 61);
  });

  // Iconic dark-green cast-iron Parisian Fontaine Wallace drinking fountain with caryatids.
  const wallaceFountain = prop(34, 66, [16, 10], g => {
    const { rect, frame, poly, oval, shadow, ink } = g;
    shadow(17, 63, 13, 3);
    // Stepped octagonal green cast-iron base pedestal
    frame(7, 52, 20, 11, '#1f4739');
    rect(9, 54, 16, 7, '#2b5e4c');
    rect(11, 55, 4, 5, '#4c8f7f');
    frame(10, 44, 14, 10, '#1f4739');
    rect(12, 46, 10, 6, '#356e5c');
    // Four slender caryatid pillars framing the fresh water stream
    rect(10, 22, 3, 22, ink);
    rect(11, 23, 2, 20, '#3f8578');
    rect(21, 22, 3, 22, ink);
    rect(21, 23, 2, 20, '#2b5e4c');
    rect(15, 23, 4, 21, '#19382e');
    // Sparkling thin stream of Parisian drinking water in center
    rect(16, 26, 2, 16, '#96d4f0');
    rect(16, 28, 1, 12, '#e6f7ff');
    // Ornate scalloped dome canopy & spire finial
    poly([[6, 23], [11, 14], [23, 14], [28, 23]], '#1f4739', ink);
    rect(9, 20, 16, 3, '#3f8578');
    oval(17, 13, 7, 5, ink);
    oval(17, 13, 6, 4, '#2b5e4c');
    oval(15, 11, 3, 2, '#65b3a3');
    rect(16, 4, 2, 7, '#1f4739');
    rect(15, 6, 4, 2, '#ffd670');
  });

  PC.WorldLayout.defineProps(PC.Worlds.paris, {
    ...furniture(),
    bistro,
    patisserie,
    bouquiniste,
    metro,
    morrisColumn,
    cafeTable,
    parisLamp,
    chestnutTree,
    wallaceFountain
  });
})(window);
