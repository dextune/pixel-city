/* Bespoke London foreground props built with StreetKit. */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const { prop, furniture } = PC.StreetKit;

  // Traditional Westminster Fish & Chips stall with royal-blue striped awning & warm fryer glow.
  const fishChips = prop(116, 84, [96, 20], g => {
    const { rect, frame, block, awning, sign, shadow, p } = g;
    shadow(58, 79, 55, 4);
    block(7, 25, 92, 53, '#ece4d3', '#525f75', p.light, 10);
    // Warm lit serving window & golden fryer counter
    frame(14, 34, 78, 25, '#1f324d');
    rect(16, 36, 74, 21, '#ffd985');
    rect(16, 36, 74, 6, '#d98f45');
    // Battered cod & chips trays behind glass warmer
    frame(20, 46, 26, 11, '#445166');
    rect(22, 48, 22, 5, '#e09a38');
    rect(24, 47, 18, 2, '#ffe899');
    // Malt vinegar & tomato ketchup bottles + mushy peas pot
    rect(51, 47, 4, 9, '#5e3b24');
    rect(52, 45, 2, 2, '#fff4d6');
    rect(58, 47, 4, 9, '#c9342b');
    rect(59, 45, 2, 2, '#fff4d6');
    rect(65, 50, 6, 6, '#4a7d52');
    rect(66, 49, 4, 2, '#8ac47c');
    // Slate menu chalkboard
    rect(75, 39, 13, 14, '#141926');
    rect(77, 41, 9, 2, '#ffd885');
    rect(77, 45, 7, 2, '#9ec4eb');
    rect(77, 49, 8, 1, '#fff4d6');
    // Polished timber serving counter
    frame(6, 57, 94, 6, '#7a5236');
    rect(7, 58, 92, 2, '#b5835a');
    // Royal-blue Victorian tongue-and-groove lower paneling
    rect(10, 64, 86, 12, '#1f4482');
    for (let x = 14; x < 92; x += 10) rect(x, 65, 6, 10, '#2c5ca6');
    awning(6, 19, 98, 13, '#1f4482');
    sign(54, 2, 'CHIPS', '#1f4482', '#ffd885', 2);
    sign(54, 64, 'PIE', '#c9342b', '#fff4d6', 1);
  });

  // British Tea & Scones pavilion kiosk with cream/burgundy awning & tiered cake stand.
  const teaStall = prop(106, 82, [86, 20], g => {
    const { rect, frame, block, oval, awning, sign, shadow, p } = g;
    shadow(53, 77, 50, 4);
    block(7, 24, 82, 52, '#e3d8c3', '#5a6375', p.light, 9);
    // Cozy warm tearoom window
    frame(13, 34, 70, 26, '#141926');
    rect(15, 36, 66, 22, '#ffdf96');
    rect(15, 36, 66, 5, '#c9884a');
    // Gleaming brass teapot & china teacups (left)
    oval(27, 51, 6, 5, '#d9a43b');
    rect(25, 45, 4, 2, '#ffe899');
    rect(33, 49, 3, 2, '#d9a43b');
    rect(38, 52, 4, 4, '#fff4d6');
    rect(44, 52, 4, 4, '#fff4d6');
    // Three-tier British afternoon cake & scones stand (right)
    rect(63, 40, 2, 16, '#8a6d3b');
    rect(56, 54, 16, 2, '#fff4d6');
    rect(58, 48, 12, 2, '#fff4d6');
    rect(60, 42, 8, 2, '#fff4d6');
    // Scones with clotted cream & strawberry jam
    rect(58, 51, 4, 3, '#d99e57');
    rect(66, 51, 4, 3, '#d99e57');
    rect(60, 45, 3, 3, '#c9342b');
    rect(65, 45, 3, 3, '#fff4d6');
    rect(62, 39, 4, 3, '#f29ea6');
    // Burgundy & brass lower counter
    frame(12, 62, 72, 12, '#7d2230');
    for (let x = 16; x < 80; x += 12) {
      frame(x, 64, 8, 8, '#9c2d3d', '#d9a43b');
    }
    awning(6, 18, 88, 12, '#8c2332', '#f7eedc');
    sign(49, 2, 'TEA', '#7d2230', '#ffd885', 2);
    sign(49, 62, 'SCONES', '#1f324d', '#fff4d6', 1);
  });

  // Iconic crimson K6 British Red Telephone Box with domed roof, crown transom & grid windows.
  const phoneBox = prop(34, 68, [24, 12], g => {
    const { rect, frame, oval, shadow, ink } = g;
    shadow(17, 64, 14, 4);
    // Black cast-iron base plinth
    frame(5, 58, 24, 7, '#1d2433');
    // Crimson K6 body frame
    frame(6, 14, 22, 45, '#c9342b');
    rect(7, 15, 2, 43, '#e8584d');
    rect(25, 15, 2, 43, '#8f1f19');
    // Iconic domed cast-iron roof & gold crown emblem
    oval(17, 14, 12, 7, ink);
    oval(17, 14, 11, 6, '#c9342b');
    oval(15, 12, 6, 3, '#e8584d');
    rect(15, 11, 4, 3, '#ffd885');
    // Illuminated white TELEPHONE transom bar
    frame(7, 16, 20, 5, '#fff4d6');
    rect(9, 18, 16, 1, '#141926');
    // Warm lit 3x5 Georgian window grid
    frame(9, 23, 16, 31, '#ffe091');
    rect(10, 24, 14, 29, '#ffd373');
    // Subtle dark silhouette of interior telephone
    rect(14, 36, 6, 9, '#445166');
    rect(15, 37, 4, 2, '#fff4d6');
    // Crisp crimson window mullions (3 cols x 5 rows)
    for (let x = 14; x <= 19; x += 5) rect(x, 23, 1, 31, '#c9342b');
    for (let y = 29; y <= 47; y += 6) rect(9, y, 16, 1, '#c9342b');
    // Chrome handle
    rect(23, 39, 1, 5, '#d9e3f0');
  });

  // Classic London Underground Roundel station entrance post.
  const roundel = prop(38, 72, [14, 8], g => {
    const { rect, frame, oval, sign, shadow, ink } = g;
    shadow(19, 68, 13, 3);
    // Cast-iron station post & Portland stone curb plinth
    frame(12, 60, 14, 8, '#d9ceb8');
    rect(13, 61, 12, 2, '#fff4d6');
    frame(17, 24, 5, 37, '#1d273b');
    rect(18, 25, 1, 35, '#596b85');
    // Illuminated Underground line status board
    frame(8, 34, 22, 22, '#141926');
    rect(10, 36, 18, 18, '#1e2c42');
    rect(11, 38, 16, 2, '#c9342b'); // Central
    rect(11, 42, 16, 2, '#2c6eb5'); // Piccadilly
    rect(11, 46, 16, 2, '#ffd885'); // Circle
    rect(11, 50, 16, 2, '#4a8c5c'); // District
    // Iconic London Underground Roundel (crimson ring + royal-blue bar)
    oval(19, 14, 12, 12, ink);
    oval(19, 14, 11, 11, '#c9342b');
    oval(19, 14, 7, 7, '#fff4d6');
    frame(4, 10, 30, 8, '#1c448f');
    rect(6, 13, 26, 2, '#fff4d6');
    sign(19, 51, 'TUBE', '#1c448f', '#fff4d6', 1);
  });

  // Classic crimson cylindrical Royal Mail Pillar Post Box with domed cap.
  const postBox = prop(24, 48, [14, 10], g => {
    const { rect, frame, oval, shadow, ink } = g;
    shadow(12, 44, 10, 3);
    // Black cast-iron fluted skirt
    frame(5, 36, 14, 9, '#1a202e');
    rect(6, 37, 2, 7, '#445166');
    // Crimson pillar body
    frame(6, 13, 12, 24, '#c9342b');
    rect(7, 14, 3, 22, '#e8584d');
    rect(15, 14, 2, 22, '#8f1f19');
    // Domed Victorian cap with rim collar
    oval(12, 11, 8, 5, ink);
    oval(12, 11, 7, 4, '#c9342b');
    oval(10, 9, 3, 2, '#e8584d');
    rect(5, 12, 14, 2, ink);
    // Letter posting aperture & gold ER royal cypher
    rect(8, 17, 8, 2, ink);
    rect(9, 22, 6, 5, '#ffd885');
    rect(10, 23, 4, 3, '#c9342b');
    rect(11, 24, 2, 1, '#ffd885');
    // White collection plate
    rect(9, 29, 6, 4, '#fff4d6');
    rect(10, 30, 4, 1, '#141926');
  });

  // Parked iconic shiny black London Hackney Carriage cab with glowing amber TAXI roof light.
  const blackCab = prop(96, 52, [84, 20], g => {
    const { rect, frame, oval, poly, shadow, ink } = g;
    shadow(48, 47, 44, 5);
    // Lower glossy black chassis & chrome bumpers
    frame(6, 26, 84, 17, '#1b2230');
    rect(8, 27, 80, 3, '#4e5d78');
    rect(8, 38, 80, 3, '#101520');
    rect(4, 36, 6, 4, '#cfd9e6');
    rect(86, 36, 6, 4, '#cfd9e6');
    // Classic rounded tall Hackney passenger cabin
    poly([[20, 26], [28, 12], [70, 12], [78, 26]], '#1b2230', ink);
    rect(28, 13, 42, 2, '#5a6b8a');
    // Glowing amber TAXI roof light on front brow
    frame(24, 7, 14, 6, '#ffd885');
    rect(26, 9, 10, 2, '#fff9db');
    // Warm blue-hour backlit passenger & driver cabin windows
    frame(26, 15, 16, 10, '#7395b8');
    rect(28, 16, 12, 8, '#ffe099');
    rect(28, 16, 4, 8, '#9ec4eb');
    frame(45, 15, 22, 10, '#7395b8');
    rect(47, 16, 18, 8, '#ffcf7d');
    rect(58, 16, 7, 8, '#445166');
    // Classic front radiator grille & round headlights (left side)
    frame(7, 28, 8, 10, '#8d9cb3');
    for (let y = 29; y <= 36; y += 2) rect(8, y, 6, 1, '#2d374a');
    oval(9, 29, 3, 3, '#fff4d6');
    // Rear crimson tail-light (right side)
    rect(86, 28, 3, 6, '#e04238');
    // Chrome side trim & door handles
    rect(18, 32, 64, 1, '#9fb0c9');
    rect(42, 28, 4, 1, '#d9e3f0');
    rect(56, 28, 4, 1, '#d9e3f0');
    // Twin round wheels with silver hubcaps
    for (const wx of [24, 72]) {
      oval(wx, 42, 9, 7, ink);
      oval(wx, 42, 7, 5, '#2b3445');
      oval(wx, 42, 4, 3, '#c4d0e0');
      rect(wx - 1, 41, 2, 2, '#445166');
    }
  });

  // Ornate Victorian cast-iron Westminster globe lamp with warm amber glow.
  const londonLamp = prop(28, 64, [10, 6], g => {
    const { rect, frame, oval, shadow, ink } = g;
    shadow(14, 61, 10, 2);
    // Carved Portland granite base & cast-iron pedestal
    frame(8, 52, 13, 9, '#b8ae9c');
    rect(9, 53, 11, 2, '#ece4d3');
    frame(10, 44, 9, 9, '#1e283b');
    rect(11, 45, 2, 7, '#4d5f7d');
    // Fluted dark-iron column & decorative cross-bar
    frame(12, 19, 5, 26, '#1e283b');
    rect(13, 21, 1, 22, '#5a6e8c');
    rect(8, 22, 13, 2, ink);
    rect(9, 21, 11, 1, '#d9a43b');
    // Glowing Victorian frosted amber globe lantern & crown finial
    oval(14, 11, 8, 8, ink);
    oval(14, 11, 7, 7, '#ffd885');
    oval(13, 10, 4, 4, '#fff7db');
    rect(10, 17, 9, 2, '#1e283b');
    rect(12, 2, 5, 2, '#d9a43b');
    rect(14, 0, 1, 3, '#ffd885');
  });

  // Soho Victorian pub sidewalk umbrella table with warm lantern & ale pints.
  const cafeTable = prop(52, 58, [34, 12], g => {
    const { rect, frame, oval, poly, shadow, ink } = g;
    shadow(26, 54, 21, 4);
    // Twin wrought-iron bistro chairs flanking table
    for (const cx of [7, 37]) {
      rect(cx, 38, 2, 16, ink);
      rect(cx + 6, 44, 2, 10, ink);
      rect(cx, 44, 8, 2, '#2a3447');
      rect(cx + 1, 39, 1, 5, '#5b6c87');
    }
    // Cast-iron table pedestal & brass umbrella shaft
    rect(25, 20, 2, 33, ink);
    rect(26, 21, 1, 20, '#d9a43b');
    rect(20, 52, 12, 3, ink);
    // Round dark-mahogany tabletop with brass rim
    oval(26, 42, 13, 5, ink);
    oval(26, 42, 12, 4, '#6b3a24');
    oval(26, 41, 10, 3, '#8f5032');
    // Glowing table candle & two golden ale pint glasses
    rect(25, 36, 2, 4, '#fff4d6');
    rect(25, 34, 2, 2, '#ffd885');
    rect(18, 37, 3, 4, '#e09a38');
    rect(18, 36, 3, 1, '#fff4d6');
    rect(31, 37, 3, 4, '#e09a38');
    rect(31, 36, 3, 1, '#fff4d6');
    // Striped racing-green & cream Soho café umbrella canopy
    poly([[3, 21], [26, 7], [49, 21]], '#193b2e', ink);
    poly([[12, 21], [26, 7], [38, 21]], '#f0e6d2', ink);
    poly([[20, 21], [26, 7], [32, 21]], '#7d2230', ink);
    rect(3, 21, 46, 3, ink);
    for (let sx = 4; sx < 46; sx += 8) {
      rect(sx, 21, 4, 2, '#193b2e');
      rect(sx + 4, 21, 4, 2, '#f0e6d2');
    }
    // Gold umbrella finial
    rect(25, 4, 2, 4, '#ffd885');
  });

  // London plane tree with mottled bark & deep-green/amber dusk foliage.
  const planeTree = prop(88, 116, [18, 10], g => {
    const { rect, line, cluster, shadow, p, ink } = g;
    shadow(45, 111, 32, 5);
    // Mottled London plane tree trunk & spreading boughs
    rect(39, 54, 10, 57, ink);
    rect(40, 55, 8, 55, '#665f55');
    rect(41, 56, 3, 53, '#aba291');
    rect(42, 72, 4, 7, '#877f71');
    rect(41, 90, 5, 6, '#c7bda8');
    line(43, 66, 22, 46, ink, 3);
    line(45, 66, 65, 44, ink, 3);
    // Layered twilight plane-tree crown catching warm lamp & dusk light
    cluster(24, 44, 22, p.leaves, 19);
    cluster(63, 43, 22, p.leaves, 37);
    cluster(44, 31, 26, p.leaves, 53);
    cluster(44, 49, 20, p.leaves, 71);
  });

  PC.WorldLayout.defineProps(PC.Worlds.london, {
    ...furniture(),
    fishChips,
    teaStall,
    phoneBox,
    roundel,
    postBox,
    blackCab,
    londonLamp,
    cafeTable,
    planeTree
  });
})(window);
