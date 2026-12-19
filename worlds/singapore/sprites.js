/* Bespoke Singapore foreground props built with StreetKit. */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const { prop, furniture } = PC.StreetKit;

  // Lau Pa Sat / Marina Bay SATAY charcoal hawker stall with glowing hood & skewers.
  const satayStall = prop(116, 86, [96, 20], g => {
    const { rect, frame, block, awning, sign, shadow, p } = g;
    shadow(58, 81, 55, 4);
    block(7, 26, 92, 54, '#27364d', '#162030', '#5a7294', 10);
    // Warm glowing charcoal grill bay & overhead copper hood
    frame(14, 34, 78, 27, '#101624');
    rect(16, 36, 74, 23, '#ffcf78');
    rect(16, 36, 74, 6, '#e07a38');
    // Sizzling charcoal pit & satay skewers on left
    frame(20, 48, 34, 9, '#1a2233');
    rect(22, 52, 30, 3, '#e84338');
    rect(24, 53, 26, 1, '#ffbe55');
    for (let sx = 23; sx <= 48; sx += 5) {
      rect(sx, 46, 3, 5, '#b85c28');
      rect(sx + 1, 44, 1, 2, '#f5d9a6');
    }
    // Ketupat woven rice cakes & peanut sauce bowl on right
    frame(58, 48, 12, 9, '#2aa69c');
    rect(60, 50, 8, 5, '#7de0a8');
    rect(62, 51, 4, 3, '#eef2f5');
    frame(73, 50, 12, 7, '#8c4424');
    rect(75, 51, 8, 3, '#d98a42');
    // Glowing hawker menu board
    rect(60, 38, 26, 8, '#101624');
    rect(62, 40, 14, 2, '#ffe594');
    rect(78, 40, 6, 2, '#3de0c8');
    rect(62, 43, 18, 1, '#ff85c9');
    // Brushed steel serving counter & warm terracotta hawker base
    frame(6, 59, 94, 5, '#c9d3de');
    rect(7, 60, 92, 2, p.light);
    rect(10, 65, 86, 13, '#b83c54');
    for (let x = 14; x < 92; x += 12) {
      rect(x, 67, 8, 9, '#d9526c');
    }
    awning(6, 19, 98, 13, '#c93855');
    sign(54, 2, 'SATAY', '#101624', '#ffe594', 2);
    sign(54, 65, 'HAWKER', '#101624', '#3de0c8', 1);
  });

  // Chilli Crab & Kaya Toast Kopitiam stall with Peranakan turquoise tiles.
  const chiliCrab = prop(108, 84, [88, 20], g => {
    const { rect, frame, block, awning, sign, shadow, oval, p } = g;
    shadow(54, 79, 51, 4);
    block(7, 25, 84, 53, '#eef2f5', '#4b637d', p.light, 9);
    // Chilli crab showcase window (left)
    frame(13, 34, 36, 26, '#101624');
    rect(15, 36, 32, 22, '#ffdf9e');
    rect(15, 36, 32, 5, '#f09459');
    // Glossy red chilli crab platter & golden mantou buns
    oval(27, 50, 9, 4, '#d93829');
    rect(21, 48, 12, 2, '#ff6d4d');
    rect(18, 46, 3, 3, '#d93829');
    rect(33, 46, 3, 3, '#d93829');
    rect(38, 49, 6, 5, '#f5c75d');
    rect(39, 48, 4, 2, '#fff7e0');
    // Kopitiam brass coffee-sock & kaya toast counter (right)
    frame(53, 34, 32, 26, '#101624');
    rect(55, 36, 28, 22, '#7ce0d6');
    frame(58, 43, 10, 12, '#d99a3b');
    rect(60, 45, 6, 4, '#ffe594');
    rect(68, 47, 4, 2, '#101624');
    rect(72, 49, 8, 6, '#f4f7fb');
    rect(73, 50, 6, 2, '#5c3720');
    rect(73, 45, 7, 3, '#c98a4a');
    // Peranakan turquoise & magenta ceramic tile wainscoting
    frame(12, 62, 74, 13, '#2aa69c');
    for (let x = 16; x < 82; x += 10) {
      rect(x, 64, 6, 9, '#49cfc4');
      rect(x + 2, 67, 2, 3, '#e856a8');
    }
    awning(6, 18, 90, 12, '#2aa69c');
    sign(49, 2, 'CRAB', '#c93855', '#ffe594', 2);
    sign(49, 63, 'KOPI', '#101624', '#3de0c8', 1);
  });

  // Sculpted white Merlion Cub photo monument & waterfront crest plaque.
  const merlionMini = prop(44, 68, [24, 12], g => {
    const { rect, frame, poly, oval, sign, shadow, ink } = g;
    shadow(22, 64, 18, 4);
    // Tiered granite & turquoise-mosaic plinth
    frame(6, 52, 32, 12, '#7e8fa3');
    rect(8, 53, 28, 2, '#eef2f5');
    rect(8, 56, 28, 4, '#2aa69c');
    rect(10, 57, 24, 2, '#3de0c8');
    // Sculpted white Merlion Cub silhouette facing right
    poly([[14, 52], [11, 38], [15, 22], [27, 22], [32, 30], [29, 44], [32, 52]], '#eef2f5', ink);
    // Lion head & mane
    oval(22, 22, 9, 9, ink);
    oval(22, 22, 8, 8, '#eef2f5');
    rect(15, 17, 6, 9, '#c9d3de');
    rect(24, 19, 3, 2, '#101624');
    rect(26, 23, 5, 3, '#3de0c8');
    // Curved fish scales detail
    rect(17, 36, 8, 2, '#b8c7d9');
    rect(19, 41, 8, 2, '#b8c7d9');
    rect(17, 46, 9, 2, '#b8c7d9');
    // Delicate cyan water-mist glint at mouth
    rect(32, 24, 3, 2, '#8ef7eb');
    rect(35, 27, 2, 2, '#eef2f5');
    sign(22, 53, 'MERLION', '#101624', '#3de0c8', 1);
  });

  // Futuristic flared miniature Supertree bioluminescent garden lamp post.
  const supertreeLamp = prop(36, 68, [12, 8], g => {
    const { rect, frame, poly, line, shadow, ink } = g;
    shadow(18, 64, 12, 3);
    // Dark granite base & steel trellis trunk
    frame(12, 56, 12, 8, '#2b3c57');
    rect(13, 57, 10, 2, '#7e8fa3');
    frame(15, 18, 6, 39, '#23324a');
    // Orchid-magenta vertical climbing vine accents
    rect(16, 24, 4, 3, '#297558');
    rect(17, 30, 3, 3, '#e856a8');
    rect(16, 38, 4, 3, '#297558');
    rect(17, 45, 3, 3, '#3de0c8');
    // Flared Supertree canopy dish glowing cyan & orchid-magenta
    poly([[4, 10], [32, 10], [23, 21], [13, 21]], '#2b3c57', ink);
    rect(6, 11, 24, 3, '#e856a8');
    rect(8, 14, 20, 3, '#3de0c8');
    rect(11, 17, 14, 2, '#aefcf2');
    // Delicate vertical light ribs
    line(8, 10, 14, 20, '#ff85c9', 1);
    line(18, 10, 18, 20, '#eef2f5', 1);
    line(28, 10, 22, 20, '#ff85c9', 1);
  });

  // Spreading tropical Singapore Rain Tree (Samanea saman) with umbrella emerald canopy.
  const raintree = prop(98, 118, [20, 10], g => {
    const { rect, line, cluster, shadow, p, ink } = g;
    shadow(49, 113, 38, 5);
    // Dark textured trunk & wide forked umbrella boughs
    rect(44, 56, 10, 57, ink);
    rect(45, 57, 8, 55, '#4c413a');
    rect(46, 58, 3, 53, '#75665c');
    line(48, 66, 20, 44, ink, 3);
    line(50, 66, 78, 44, ink, 3);
    line(49, 60, 49, 36, ink, 3);
    // Wide, layered umbrella rain-tree emerald canopy
    cluster(22, 42, 22, p.leaves, 17);
    cluster(76, 42, 22, p.leaves, 31);
    cluster(49, 28, 28, p.leaves, 47);
    cluster(49, 44, 24, p.leaves, 61);
  });

  // Tropical fanned Traveller's Palm & Vanda Miss Joaquim orchid planter.
  const palmCluster = prop(58, 62, [32, 12], g => {
    const { rect, block, line, cluster, shadow, p, ink } = g;
    shadow(29, 58, 22, 4);
    // Sleek Marina Bay concrete planter with cyan trim
    block(11, 44, 34, 14, '#7e8fa3', '#3d4c63', '#c9d3de', 5);
    rect(13, 49, 30, 2, '#3de0c8');
    // Iconic symmetrical fanned Traveller's Palm fronds
    const tips = [[8, 20], [14, 10], [22, 5], [29, 3], [36, 5], [44, 10], [50, 20]];
    for (let i = 0; i < tips.length; i++) {
      const [tx, ty] = tips[i];
      line(29, 42, tx, ty, ink, 3);
      line(29, 41, tx, ty, i % 2 ? '#297558' : '#44a377', 2);
      rect(tx - 2, ty - 1, 4, 3, '#7dd49e');
    }
    // Radiant orchid-magenta blossoms tucked at the palm base
    cluster(20, 40, 7, p.flowers, 9);
    cluster(38, 40, 7, p.flowers, 21);
    cluster(29, 38, 6, p.flowers, 33);
  });

  // Round Singapore hawker dining table with red/teal plastic stools & dishes.
  const hawkerTable = prop(68, 48, [42, 14], g => {
    const { rect, frame, oval, shadow, ink } = g;
    shadow(34, 44, 28, 4);
    // Left teal & right crimson molded plastic hawker stools
    frame(6, 30, 11, 14, '#2aa69c');
    rect(7, 31, 9, 2, '#5ce6d8');
    frame(51, 30, 11, 14, '#d94560');
    rect(52, 31, 9, 2, '#ff7d96');
    // Pedestal & crisp round hawker tabletop
    rect(32, 26, 4, 18, '#2b3c57');
    rect(26, 42, 16, 3, ink);
    oval(34, 24, 20, 7, ink);
    oval(34, 23, 18, 6, '#eef2f5');
    // Satay platter, chilli crab bowl & cold lime / teh tarik mugs
    rect(23, 20, 8, 4, '#d96b38');
    rect(25, 19, 4, 2, '#ffe594');
    oval(37, 22, 5, 3, '#e04238');
    rect(43, 19, 3, 4, '#3de0c8');
    rect(29, 25, 3, 3, '#f5c75d');
  });

  // Sleek modern green-and-white Singapore MRT Bayfront station totem sign.
  const mrtSign = prop(36, 70, [14, 8], g => {
    const { rect, frame, sign, shadow } = g;
    shadow(18, 66, 14, 3);
    // Slate granite plinth & stainless twin posts
    frame(8, 58, 20, 8, '#7e8fa3');
    rect(9, 59, 18, 2, '#eef2f5');
    rect(11, 18, 3, 41, '#2b3c57');
    rect(22, 18, 3, 41, '#2b3c57');
    // Illuminated Bayfront MRT line directory panel
    frame(4, 18, 28, 34, '#101624');
    // Iconic Singapore MRT emerald-green header & amber Circle Line bar
    rect(6, 20, 24, 5, '#1f9e5e');
    rect(8, 21, 20, 2, '#eef2f5');
    rect(6, 26, 24, 3, '#f5a82e');
    rect(6, 30, 24, 3, '#2d7be0');
    // Glowing station schematic map lines
    rect(6, 34, 24, 16, '#182438');
    rect(9, 37, 18, 2, '#3de0c8');
    rect(9, 42, 14, 2, '#e856a8');
    rect(9, 46, 16, 2, '#ffe594');
    sign(18, 4, 'MRT', '#1f9e5e', '#eef2f5', 1);
    sign(18, 50, 'BAY', '#101624', '#3de0c8', 1);
  });

  PC.WorldLayout.defineProps(PC.Worlds.singapore, {
    ...furniture(),
    satayStall,
    chiliCrab,
    merlionMini,
    supertreeLamp,
    raintree,
    palmCluster,
    hawkerTable,
    mrtSign
  });
})(window);
