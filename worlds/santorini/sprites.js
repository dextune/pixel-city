/* ==========================================================================
   World Pack: Santorini, Greece — sprites.js
   - 8 bespoke Cycladic & Aegean props via StreetKit + WorldLayout.defineProps:
     bistroSetA, bistroSetB, viewingTelescope, bougainvilleaPlanter,
     olivePlanter, agavePlanter, menuSignpost, lanternBollard
   - world.createEntities powered by PixelCity.ActorKit:
     1) aegean_sailboat: Crisp 76x80 traditional white-sailed Aegean sailboat
        gliding smoothly across the sapphire caldera (x=80..430, y=435),
        publishing live boatX/boatY/boatDir/boatBob on PC.SantoriniState
     2) cycladic_donkey: Articulated 46x38 gray Cycladic pack donkey with
        woven crimson-cobalt saddle blanket & pannier baskets walking cleanly
        along x=1135..1212, y=652 (strictly clear of NPC lanes)
   Note: Tiny crescent Aegean gulls are drawn directly in effects.js without
   4-neighbor outlines so distant birds remain crisp 1-2px silhouettes.
   All per-frame rendering is strictly Zero-GC using integer PixelRaster.
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const world = PC.Worlds.santorini;
  const { prop } = PC.StreetKit;
  const { createArticulatedEntity } = PC.ActorKit;

  // Shared live state read by effects.js for boat wake, bow spray & lantern light pool (Zero-GC)
  const bollardPlacement = (world.config.placements || []).find(entry => entry[0] === 'lanternBollard');
  const defaultBollardX = bollardPlacement ? bollardPlacement[1] : 898;
  const defaultBollardY = bollardPlacement ? bollardPlacement[2] : 482;
  const santoriniState = PC.SantoriniState = PC.SantoriniState || {
    boatX: 292.3,
    boatY: 435,
    boatDir: 1,
    boatBob: 0,
    donkeyX: 1135,
    donkeyY: 652,
    donkeyDir: 1,
    bollardPos: { x: defaultBollardX, y: defaultBollardY }
  };
  santoriniState.bollardPos = { x: defaultBollardX, y: defaultBollardY };

  // --- 1. Bespoke Santorini Cycladic & Aegean Props ---
  // Warm sunset light enters from LEFT; cool Aegean lavender shadow falls RIGHT.

  // Bistro Set A: wrought-iron cobalt chairs + round white-linen cafe table with carafe & meze
  const bistroSetA = prop(48, 36, [36, 12], g => {
    const { rect, poly, oval, line, shadow, ink } = g;
    shadow(24, 31, 19, 4);

    // Left cobalt wrought-iron chair (warm sunset rim on left)
    line(5, 29, 6, 12, '#1e4e99', 2);
    line(11, 29, 10, 22, '#163b75', 2);
    rect(4, 10, 6, 3, '#3d82de');
    rect(4, 10, 6, 1, '#a8cdfa');
    rect(4, 14, 5, 2, '#1e4e99');
    rect(4, 17, 5, 1, '#163b75');
    // Chair seat cushion
    rect(4, 21, 9, 3, ink);
    rect(5, 21, 7, 2, '#f5efe6');
    rect(5, 21, 4, 1, '#fff5e3');
    rect(5, 23, 7, 1, '#b8c0d9');
    line(4, 24, 4, 30, ink, 1);
    line(11, 24, 11, 30, ink, 1);

    // Right cobalt wrought-iron chair (cool lavender-blue shadow)
    line(41, 29, 40, 12, '#153870', 2);
    line(35, 29, 36, 22, '#102a54', 2);
    rect(37, 10, 6, 3, '#2864b8');
    rect(37, 14, 5, 2, '#153870');
    rect(38, 17, 5, 1, '#102a54');
    // Chair seat cushion
    rect(34, 21, 9, 3, ink);
    rect(35, 21, 7, 2, '#cfd6eb');
    rect(35, 23, 7, 1, '#8c96b8');
    line(36, 24, 36, 30, ink, 1);
    line(42, 24, 42, 30, ink, 1);

    // Central dark wrought-iron tripod pedestal
    line(23, 21, 23, 30, ink, 2);
    line(23, 28, 16, 31, ink, 2);
    line(23, 28, 30, 31, ink, 2);
    rect(23, 22, 1, 6, '#39456b');

    // Draped white-linen tabletop with cobalt Aegean runner edge
    poly([[12, 22], [14, 17], [34, 17], [36, 22]], '#dce2f2', ink);
    rect(13, 18, 9, 4, '#fff7eb');
    rect(27, 18, 7, 4, '#9da6c4');
    rect(13, 21, 22, 2, '#1e52a3');
    rect(14, 22, 9, 1, '#3d82de');
    // Round tabletop rim
    oval(24, 17, 11, 4, ink);
    oval(24, 17, 10, 3, '#f7f2e8');
    oval(21, 16, 5, 2, '#fff9ed');
    rect(26, 16, 6, 2, '#c8d0e6');
    // Cobalt runner stripe across center
    rect(17, 16, 14, 1, '#2669c7');

    // Greek meze plate, blue-glazed water carafe & amber sunset wine glass
    oval(20, 16, 3, 1, '#d9e0f0');
    rect(19, 15, 2, 1, '#cf7a52');
    rect(26, 11, 3, 5, ink);
    rect(27, 12, 1, 4, '#3d82de');
    rect(27, 10, 2, 2, '#a8cdfa');
    rect(23, 13, 2, 3, '#e89d58');
    rect(23, 12, 2, 1, '#fff2c9');
  });

  // Bistro Set B: Cycladic slatted whitewash/cobalt chairs + round cobalt mosaic table & tealight
  const bistroSetB = prop(48, 36, [36, 12], g => {
    const { rect, oval, line, shadow, ink } = g;
    shadow(24, 31, 19, 4);

    // Left whitewashed & cobalt wood slatted chair
    line(6, 30, 6, 11, ink, 2);
    line(12, 30, 12, 22, ink, 2);
    rect(5, 10, 6, 3, '#fff0d9');
    rect(5, 14, 5, 2, '#f2e8d8');
    rect(5, 17, 5, 2, '#2a6bc7');
    rect(5, 21, 9, 3, ink);
    rect(6, 21, 7, 2, '#2362bd');
    rect(6, 21, 4, 1, '#4c90eb');
    line(5, 24, 5, 30, '#e3d8c6', 1);
    line(12, 24, 12, 30, '#9fa8c4', 1);

    // Right whitewashed & cobalt wood slatted chair
    line(41, 30, 41, 11, ink, 2);
    line(35, 30, 35, 22, ink, 2);
    rect(37, 10, 6, 3, '#cad2e8');
    rect(37, 14, 5, 2, '#a4aec9');
    rect(37, 17, 5, 2, '#1c4d99');
    rect(34, 21, 9, 3, ink);
    rect(35, 21, 7, 2, '#19458a');
    line(35, 24, 35, 30, '#8d96b5', 1);
    line(42, 24, 42, 30, '#727b9c', 1);

    // Pedestal base
    line(24, 20, 24, 30, ink, 2);
    line(24, 28, 17, 31, ink, 2);
    line(24, 28, 31, 31, ink, 2);
    rect(23, 21, 1, 7, '#cfd4e3');

    // Cobalt painted round table with crisp white diamond edge
    oval(24, 18, 11, 4, ink);
    oval(24, 18, 10, 3, '#184285');
    oval(24, 17, 11, 4, ink);
    oval(24, 17, 10, 3, '#2362bd');
    oval(21, 16, 5, 2, '#4f93f0');
    // White mosaic rim dots
    rect(15, 17, 1, 1, '#f5efe6');
    rect(19, 19, 1, 1, '#f5efe6');
    rect(24, 19, 1, 1, '#f5efe6');
    rect(29, 19, 1, 1, '#f5efe6');
    rect(32, 17, 1, 1, '#dce3f2');

    // Twin Greek coffee cups, copper briki pot & glowing sunset tealight
    rect(17, 14, 2, 2, '#fff8eb');
    rect(20, 14, 2, 2, '#e3e8f5');
    rect(27, 12, 3, 4, ink);
    rect(28, 13, 1, 3, '#d9984c');
    line(30, 14, 33, 12, '#694022', 1);
    rect(23, 14, 2, 2, '#ffbc4a');
    rect(23, 13, 1, 1, '#fff6cc');
  });

  // Whitewashed Cycladic stepped stone pedestal + brass panoramic caldera viewing telescope
  const viewingTelescope = prop(26, 38, [14, 8], g => {
    const { rect, poly, oval, line, shadow, ink } = g;
    shadow(13, 34, 10, 3);

    // Stepped whitewashed stone plinth (warm sunset left, cool lavender right)
    oval(13, 33, 8, 3, ink);
    oval(13, 32, 7, 2, '#b0b8d4');
    rect(7, 30, 5, 3, '#fff0d6');
    poly([[8, 31], [9, 17], [17, 17], [18, 31]], '#e8e4de', ink);
    rect(9, 18, 3, 12, '#fff5e3');
    rect(14, 18, 3, 12, '#9fa8c4');
    // Cobalt trim band near collar
    rect(8, 28, 10, 2, '#1f5cb8');
    rect(8, 28, 4, 1, '#4f93f0');
    // Top cast collar & coin box
    rect(8, 15, 10, 3, ink);
    rect(9, 16, 8, 1, '#cad2e8');
    rect(15, 18, 4, 5, ink);
    rect(16, 19, 2, 3, '#4e5b7d');
    rect(16, 20, 1, 1, '#f0be52');

    // Pivoting yoke & brushed brass panoramic barrel angled left toward sunset horizon
    rect(11, 11, 4, 5, ink);
    rect(12, 12, 2, 3, '#80694c');
    // Telescope body pointing left-up
    poly([[2, 10], [2, 5], [16, 7], [22, 9], [22, 13], [15, 12]], '#946e38', ink);
    // Warm sunlit golden brass upper tube highlight
    line(3, 6, 16, 8, '#f7d88b', 1);
    line(3, 7, 15, 9, '#d6a54f', 1);
    line(3, 10, 15, 11, '#5e4220', 1);
    // Wide flared front lens hood (left end) facing Nea Kameni
    rect(1, 5, 3, 6, ink);
    rect(2, 6, 1, 4, '#6aa6e8');
    rect(2, 6, 1, 1, '#fff5d9');
    // Dual eyepiece ring (right end)
    rect(21, 9, 3, 4, ink);
    rect(22, 10, 1, 2, '#ffd88a');
  });

  // Tall fluted terracotta amphora planter cascading vibrant magenta bougainvillea
  const bougainvilleaPlanter = prop(34, 44, [22, 10], g => {
    const { rect, poly, oval, shadow, ink, cluster, p } = g;
    shadow(17, 39, 13, 3);

    // Fluted Aegean terracotta pot with whitewashed upper collar
    poly([[9, 39], [7, 23], [27, 23], [25, 39]], p.terracotta, ink);
    rect(8, 24, 6, 14, p.terracottaHi);
    rect(21, 24, 4, 14, p.terracottaDark);
    // Limewash band & cobalt wave line
    rect(8, 28, 18, 4, '#ebe5db');
    rect(8, 28, 7, 4, '#fff7eb');
    rect(19, 28, 7, 4, '#b8c0d9');
    rect(8, 30, 18, 1, '#1f5cb8');
    // Rolled rim
    oval(17, 23, 11, 3, ink);
    oval(17, 22, 10, 2, '#d9845f');
    rect(8, 21, 6, 1, '#f2a880');

    // Deep Mediterranean foliage canopy base
    cluster(17, 15, 11, p.leaves, 14);
    cluster(12, 18, 7, p.leaves, 29);
    cluster(23, 19, 6, p.leaves, 41);

    // Rich cascading magenta-fuchsia bougainvillea blossom sprays
    cluster(16, 11, 8, p.flowers, 7);
    cluster(10, 17, 6, p.flowers, 19);
    cluster(24, 16, 5, p.flowers, 33);
    // Trailing blossoms draping over the left sunset rim & right pot shoulder
    rect(6, 22, 3, 3, '#c22d72');
    rect(5, 24, 2, 2, '#f77eb2');
    rect(7, 26, 2, 2, '#e34b8c');
    rect(25, 21, 3, 3, '#8a1e54');
    rect(26, 23, 2, 2, '#c22d72');
    // Sunset rim sparkle petals on top-left
    rect(11, 7, 2, 2, '#ffd1e6');
    rect(14, 5, 2, 1, '#ffd1e6');
  });

  // Ribbed terracotta garden pot holding a gnarled dwarf Mediterranean olive tree
  const olivePlanter = prop(34, 48, [22, 10], g => {
    const { rect, poly, oval, line, shadow, ink, cluster, p } = g;
    shadow(17, 43, 13, 3);

    // Broad ribbed terracotta pot with twin handles
    poly([[9, 43], [7, 29], [27, 29], [25, 43]], '#bd6846', ink);
    rect(8, 30, 5, 12, '#e39068');
    rect(21, 30, 4, 12, '#7d3b29');
    line(6, 32, 6, 36, '#7d3b29', 2);
    line(28, 32, 28, 36, '#5e291d', 2);
    oval(17, 29, 11, 3, ink);
    oval(17, 28, 10, 2, '#d47f59');
    oval(17, 28, 8, 1, '#47342b');

    // Gnarled pale-gray-brown olive trunk & bifurcating limbs
    line(17, 28, 15, 20, '#4f4139', 3);
    line(16, 28, 14, 21, '#8c7d72', 1);
    line(15, 21, 11, 15, '#594b42', 2);
    line(16, 21, 22, 16, '#4f4139', 2);

    // Layered silvery-green olive foliage puffs
    cluster(11, 13, 8, p.olive, 5);
    cluster(22, 14, 8, p.olive, 18);
    cluster(16, 9, 9, p.olive, 31);
    // Tiny dark purple-green olives tucked into crown
    rect(12, 14, 1, 2, '#2d2438');
    rect(19, 11, 1, 2, '#2d2438');
    rect(23, 15, 1, 2, '#2d2438');
    rect(15, 7, 2, 1, '#d8e3c8');
  });

  // Low Cycladic clay basin with cobalt wave band & sculptural blue-green agave rosette
  const agavePlanter = prop(34, 30, [22, 9], g => {
    const { rect, poly, oval, line, shadow, ink, p } = g;
    shadow(17, 26, 14, 3);

    // Low wide rounded bowl with cobalt Aegean stripe
    poly([[8, 25], [6, 17], [28, 17], [26, 25]], '#d6835c', ink);
    rect(7, 18, 6, 6, '#f0a680');
    rect(21, 18, 5, 6, '#87442f');
    rect(7, 21, 20, 2, '#1f5cb8');
    rect(7, 21, 7, 1, '#4f93f0');
    oval(17, 17, 11, 3, ink);
    oval(17, 17, 10, 2, '#5c4133');

    // Architectural spiky agave blades fanning outward
    const blades = [
      [[16, 18], [5, 11], [13, 14]],
      [[18, 18], [29, 11], [21, 14]],
      [[15, 17], [8, 5], [14, 11]],
      [[19, 17], [26, 5], [20, 11]],
      [[15, 17], [13, 2], [18, 11]],
      [[18, 17], [21, 3], [16, 11]],
      [[14, 18], [4, 16], [12, 16]],
      [[20, 18], [30, 16], [22, 16]]
    ];
    for (let i = 0; i < blades.length; i++) {
      const b = blades[i];
      const fill = i % 2 === 0 ? p.agave[2] : p.agave[1];
      poly(b, fill, ink);
    }
    // Crisp sunlit inner spear & ivory edge spines
    poly([[15, 17], [17, 2], [19, 17]], p.agave[3], ink);
    line(16, 14, 17, 3, p.agave[4], 1);
    line(15, 14, 8, 6, p.agave[3], 1);
    line(19, 14, 25, 6, '#2c5259', 1);
    rect(16, 2, 2, 1, '#e8f5f0');
  });

  // Cedar & cobalt Greek taverna menu A-frame + widened left-pointing CALDERA arrow signpost
  const menuSignpost = prop(64, 48, [20, 9], g => {
    const { ctx, rect, poly, line, shadow, ink } = g;
    shadow(32, 44, 16, 3);

    // Upright weathered cedar signpost rising behind menu board
    poly([[30, 43], [30, 6], [34, 6], [34, 43]], '#6e4933', ink);
    rect(31, 7, 1, 35, '#a87552');
    rect(29, 4, 6, 3, ink);
    rect(30, 5, 4, 1, '#c9966e');

    // Wide left-pointing whitewashed CALDERA arrow plaque (>= 4px inner padding both sides)
    poly([[2, 13], [8, 7], [61, 7], [61, 19], [8, 19]], '#f2ede4', ink);
    rect(9, 8, 51, 1, '#fffaf0');
    rect(9, 17, 51, 1, '#b8c0d9');
    rect(58, 9, 2, 8, '#1f5cb8');
    if (PC.PixelFont) {
      PC.PixelFont.drawText(ctx, 'CALDERA', 33, 10, { color: '#1b3f7a', scale: 1, charGap: 1, align: 'center' });
    }

    // Wide wooden A-frame Greek menu chalkboard (>= 2px dark slate padding on all 4 sides)
    line(18, 43, 21, 25, '#593726', 2);
    line(46, 43, 43, 25, '#472c1f', 2);
    poly([[14, 41], [17, 22], [47, 22], [50, 41]], '#1f5cb8', ink);
    rect(18, 24, 28, 15, '#242938');
    rect(19, 25, 26, 13, '#2d3447');
    if (PC.PixelFont) {
      PC.PixelFont.drawText(ctx, 'MENU', 32, 27, { color: '#fff2dc', scale: 1, charGap: 1, align: 'center' });
    }
    // Crisp chalk menu line accents below MENU
    rect(22, 34, 16, 1, '#cfd6eb');
    rect(39, 34, 2, 1, '#ffd478');
    rect(22, 36, 13, 1, '#b8c0d9');
    rect(37, 36, 5, 1, '#ffd478');
    // Grounding base feet
    rect(14, 41, 5, 2, '#593726');
    rect(45, 41, 5, 2, '#472c1f');
  });

  // Compact open velvet bouzouki instrument case resting beside the sunset musician
  const bouzoukiCase = prop(22, 16, [14, 6], g => {
    const { rect, poly, oval, shadow, ink } = g;
    shadow(11, 13, 9, 2);
    // Open angled rear lid lined with deep Aegean burgundy velvet
    poly([[3, 9], [4, 2], [17, 2], [18, 9]], '#452822', ink);
    rect(5, 3, 11, 5, '#7a2538');
    rect(5, 3, 5, 1, '#a63850');
    // Dark leather lower shell with brass corner clasps & few gleaming coins
    poly([[2, 13], [3, 8], [19, 8], [20, 13]], '#38221e', ink);
    rect(4, 9, 14, 3, '#611b2c');
    oval(8, 10, 3, 1, '#d99e52');
    rect(11, 10, 5, 1, '#c98842');
    rect(6, 10, 1, 1, '#ffe896');
    rect(9, 11, 1, 1, '#ffe896');
    rect(14, 10, 1, 1, '#fff5cc');
    rect(10, 12, 2, 1, '#e8b854');
  });

  // Sculptural twin whitewashed Cycladic stone lantern bollards with warm amber panes
  const lanternBollard = prop(38, 42, [20, 9], g => {
    const { rect, poly, oval, shadow, ink } = g;
    shadow(19, 38, 16, 4);

    // Low shared limewashed connecting plinth with cobalt stripe
    poly([[5, 37], [7, 32], [31, 32], [33, 37]], '#e8e2d8', ink);
    rect(7, 35, 24, 2, '#1f5cb8');
    rect(7, 35, 9, 1, '#4f93f0');
    rect(21, 33, 9, 2, '#b0b8d4');

    // Taller left domed Cycladic lantern bollard
    poly([[8, 33], [9, 12], [21, 12], [22, 33]], '#f5efe6', ink);
    rect(9, 13, 4, 19, '#fff7eb');
    rect(17, 13, 4, 19, '#9ea8c4');
    // Cobalt base band
    rect(9, 29, 12, 2, '#2362bd');
    // Smooth Cycladic dome cap
    oval(15, 12, 7, 5, ink);
    oval(15, 12, 6, 4, '#f5efe6');
    oval(13, 10, 3, 2, '#fff9ed');
    rect(18, 11, 3, 3, '#b8c0d9');
    // Arched lantern glass niche glowing warmly against twilight
    oval(15, 20, 4, 4, '#7d4d2a');
    rect(12, 19, 6, 6, '#7d4d2a');
    rect(13, 18, 4, 6, '#ffbd4a');
    rect(14, 19, 2, 4, '#ffe694');
    rect(14, 20, 1, 2, '#fff8d4');
    rect(12, 22, 6, 1, '#472c1a');

    // Shorter right companion stepped stone bollard with small warm slit
    poly([[23, 33], [24, 20], [31, 20], [32, 33]], '#dce2f2', ink);
    rect(24, 21, 2, 11, '#f2eee6');
    rect(28, 21, 3, 11, '#8c96b8');
    oval(27, 20, 4, 3, ink);
    oval(27, 20, 3, 2, '#e3e8f5');
    rect(26, 24, 3, 4, '#6e4226');
    rect(27, 25, 1, 2, '#ffcf66');
    rect(24, 30, 7, 1, '#1c52a3');
  });

  PC.WorldLayout.defineProps(world, {
    bistroSetA,
    bistroSetB,
    viewingTelescope,
    bougainvilleaPlanter,
    olivePlanter,
    agavePlanter,
    menuSignpost,
    lanternBollard,
    bouzoukiCase
  });

  // --- 2. Articulated Hero Entities via PixelCity.ActorKit (Strict Zero-GC) ---

  // Hoisted constant palettes (zero allocations inside update/render loops)
  const HULL_LIGHT = '#f2ede4';
  const HULL_SUN = '#fff3db';
  const HULL_SHADE = '#a8b3cf';
  const HULL_STRIPE = '#1d54a6';
  const HULL_TRIM = '#b87644';
  const WOOD_MAST = '#6b4730';
  const WOOD_MAST_HI = '#9e704c';
  const RIG_LINE = '#3c4566';

  const SAIL_WHITE = '#edf2fb';
  const SAIL_SUN = '#ffe9c4';
  const SAIL_SUN_HOT = '#fff7e6';
  const SAIL_SHADE = '#b0bed9';
  const SAIL_SEAM = '#cfd8eb';
  const PENNANT_COL = '#2362bd';
  const LANTERN_CORE = '#fff5c2';
  const LANTERN_GLOW = '#ffbe4a';

  const DONKEY_COAT = '#9a949e';
  const DONKEY_LIT = '#cfc5cf';
  const DONKEY_LIT_DUSK = '#e3bfa6';
  const DONKEY_SHADE = '#655f70';
  const DONKEY_MUZZLE = '#dfd7d4';
  const DONKEY_HOOF = '#2b2533';
  const DONKEY_EYE = '#1d1826';
  const SADDLE_RED = '#b52e45';
  const SADDLE_BLUE = '#1f58a8';
  const SADDLE_CREAM = '#f2e8d5';
  const SADDLE_GOLD = '#f0be52';
  const BASKET_WOOD = '#a37544';
  const BASKET_HI = '#cf9f63';
  const BASKET_DARK = '#664324';
  const FLOWER_BRIGHT = '#e34b8c';
  const FLOWER_DARK = '#991f58';

  // Read optional director dusk factor cleanly without assuming fixed schema
  function readDuskFactor() {
    const ds = world._directorState;
    if (!ds) return 0;
    if (typeof ds.dusk === 'number') return ds.dusk;
    if (typeof ds.sunset === 'number') return ds.sunset;
    if (typeof ds.sunbeam === 'number') return 1 - Math.max(0, Math.min(1, ds.sunbeam));
    return 0;
  }

  // Integer scanline triangle helper for crisp anti-alias-free billowing sails
  function fillSailTri(sctx, x0, y0, x1, y1, x2, y2, color) {
    sctx.fillStyle = color;
    const minY = Math.min(y0, y1, y2);
    const maxY = Math.max(y0, y1, y2);
    for (let y = minY; y <= maxY; y++) {
      let left = 9999;
      let right = -9999;
      if ((y0 <= y && y1 >= y) || (y1 <= y && y0 >= y)) {
        const t = y1 === y0 ? 0 : (y - y0) / (y1 - y0);
        const ix = Math.round(x0 + (x1 - x0) * t);
        if (ix < left) left = ix;
        if (ix > right) right = ix;
      }
      if ((y1 <= y && y2 >= y) || (y2 <= y && y1 >= y)) {
        const t = y2 === y1 ? 0 : (y - y1) / (y2 - y1);
        const ix = Math.round(x1 + (x2 - x1) * t);
        if (ix < left) left = ix;
        if (ix > right) right = ix;
      }
      if ((y2 <= y && y0 >= y) || (y0 <= y && y2 >= y)) {
        const t = y0 === y2 ? 0 : (y - y2) / (y0 - y2);
        const ix = Math.round(x2 + (x0 - x2) * t);
        if (ix < left) left = ix;
        if (ix > right) right = ix;
      }
      if (left <= right) {
        sctx.fillRect(left, y, right - left + 1, 1);
      }
    }
  }

  // Crisp traditional Aegean sailboat on 76x80 outline surface (waterline at y=68)
  function drawAegeanSailboat(sctx, ent, R) {
    const st = ent.state;
    const dir = st.dir >= 0 ? 1 : -1;
    const belly = Math.round(Math.sin(st.time * 1.9) * 1.2);
    const flagWave = Math.round(Math.sin(st.time * 6.4) * 1.4);
    const dusk = readDuskFactor();
    const sailSunEdge = dusk > 0.3 ? SAIL_SUN : SAIL_SUN_HOT;

    sctx.save();
    sctx.translate(38, 66);
    sctx.scale(dir, 1);

    // Tall wooden mast, spreaders & boom
    R.drawTaperedCapsule(sctx, -1, -3, -1, -56, 1.4, 0.9, WOOD_MAST);
    sctx.fillStyle = WOOD_MAST_HI;
    sctx.fillRect(-2, -52, 1, 48);
    // Horizontal boom carrying mainsail foot
    R.drawLine1px(sctx, -2, -13, -24, -14, WOOD_MAST);

    // Shroud rigging lines (crisp 1px)
    R.drawLine1px(sctx, -1, -55, 25, -9, RIG_LINE);
    R.drawLine1px(sctx, -1, -55, -24, -9, RIG_LINE);

    // Billowing triangular Marconi mainsail (sunset left edge, cool leeward right)
    fillSailTri(sctx, -3, -53, -3, -15, -25 - belly, -16, SAIL_WHITE);
    // Warm sunlit leading luff strip
    fillSailTri(sctx, -3, -53, -3, -15, -9, -16, sailSunEdge);
    // Cool lavender-blue trailing fold belly
    fillSailTri(sctx, -12, -41, -18 - belly, -16, -25 - belly, -16, SAIL_SHADE);
    // Crisp horizontal reef seam stitches
    sctx.fillStyle = SAIL_SEAM;
    sctx.fillRect(-13, -36, 9, 1);
    sctx.fillRect(-17, -28, 13, 1);
    sctx.fillRect(-21, -20, 17, 1);

    // Forward triangular jib sail catching Aegean sunset glow
    fillSailTri(sctx, 1, -48, 22 + belly, -11, 2, -14, sailSunEdge);
    fillSailTri(sctx, 1, -48, 9, -14, 2, -14, SAIL_WHITE);
    fillSailTri(sctx, 12, -31, 22 + belly, -11, 14, -13, SAIL_SHADE);

    // Fluttering cobalt Aegean masthead pennant
    sctx.fillStyle = PENNANT_COL;
    sctx.fillRect(-2, -59, 2, 2);
    sctx.fillRect(-5, -59 + (flagWave > 0 ? 1 : 0), 3, 2);
    sctx.fillRect(-8, -58 + flagWave, 3, 1);

    // Curved whitewashed wooden hull & cobalt blue waterline stripe
    R.drawTaperedCapsule(sctx, -20, -4, 18, -5, 4.4, 4.2, HULL_LIGHT);
    // Swept bow rising right & clean transom left
    fillSailTri(sctx, 14, -10, 29, -11, 19, 0, HULL_LIGHT);
    fillSailTri(sctx, -26, -9, -17, -9, -22, 0, HULL_SHADE);
    // Sunlit gunwale top sheer rail
    R.drawLine1px(sctx, -25, -9, 28, -11, HULL_TRIM);
    R.drawLine1px(sctx, -24, -8, 26, -10, HULL_SUN);
    // Iconic deep cobalt waterline stripe hugging sea surface
    sctx.fillStyle = HULL_STRIPE;
    sctx.fillRect(-21, -3, 41, 2);
    sctx.fillRect(-19, -1, 36, 1);
    // Shaded lower keel band
    sctx.fillStyle = HULL_SHADE;
    sctx.fillRect(-19, -5, 34, 2);

    // Compact cabin coachroof, dark porthole & coiled line
    sctx.fillStyle = HULL_LIGHT;
    sctx.fillRect(-10, -13, 14, 4);
    sctx.fillStyle = HULL_SUN;
    sctx.fillRect(-10, -13, 10, 1);
    sctx.fillStyle = HULL_STRIPE;
    sctx.fillRect(-7, -11, 3, 2);
    sctx.fillRect(-1, -11, 3, 2);
    // Warm sunset deck/stern lantern dot (brighter at dusk)
    sctx.fillStyle = dusk > 0.25 ? LANTERN_CORE : LANTERN_GLOW;
    sctx.fillRect(-23, -11, 2, 2);
    sctx.fillStyle = LANTERN_GLOW;
    sctx.fillRect(26, -13, 1, 2);

    sctx.restore();
  }

  // Crisp articulated Cycladic pack donkey on 46x38 outline surface (hooves plant at y=34)
  function drawCycladicDonkey(sctx, ent, R) {
    const st = ent.state;
    const dir = st.dir >= 0 ? 1 : -1;
    const moveEnv = st.moveEnv;
    const ph = st.phase;
    const dusk = readDuskFactor();
    const lit = dusk > 0.35 ? DONKEY_LIT_DUSK : DONKEY_LIT;

    // Natural diagonal quadruped gait: FL+RR swing opposite FR+RL
    const swingA = Math.sin(ph) * moveEnv;
    const swingB = -swingA;
    const liftA = Math.max(0, Math.cos(ph)) * moveEnv;
    const liftB = Math.max(0, -Math.cos(ph)) * moveEnv;
    const bob = Math.round(Math.abs(Math.sin(ph)) * 0.9 * moveEnv);
    const headBob = Math.round(
      Math.sin(ph * 2 + 0.5) * 0.8 * moveEnv +
      Math.sin(st.time * 1.9) * 1.2 * (1 - moveEnv)
    );
    const earBob = Math.round(Math.sin(st.time * 3.1) * 0.7);
    const tailSway = Math.round(Math.sin(st.time * 3.6) * 1.5);

    sctx.save();
    sctx.translate(23, 23 - bob);
    sctx.scale(dir, 1);

    // Far legs (cool slate shade behind body)
    const rFarX = Math.round(-7 + swingB * 4);
    const rFarY = 10 - Math.round(liftB * 2);
    R.drawTaperedCapsule(sctx, -7, 0, rFarX, rFarY, 2.0, 1.2, DONKEY_SHADE);
    sctx.fillStyle = DONKEY_HOOF;
    sctx.fillRect(rFarX - 1, rFarY, 2, 2);

    const fFarX = Math.round(7 + swingA * 4);
    const fFarY = 10 - Math.round(liftA * 2);
    R.drawTaperedCapsule(sctx, 6, 0, fFarX, fFarY, 1.9, 1.1, DONKEY_SHADE);
    sctx.fillStyle = DONKEY_HOOF;
    sctx.fillRect(fFarX - 1, fFarY, 2, 2);

    // Swishing tufted tail
    R.drawLine1px(sctx, -10, -4, -14 + tailSway, 2, DONKEY_SHADE);
    sctx.fillStyle = DONKEY_HOOF;
    sctx.fillRect(-15 + tailSway, 2, 2, 2);

    // Compact sturdy donkey barrel torso & dark dorsal cross-stripe
    R.drawTaperedCapsule(sctx, -8, -3, 7, -4, 4.6, 4.4, DONKEY_COAT);
    R.drawTaperedCapsule(sctx, -7, -6, 6, -7, 2.2, 2.0, lit);
    R.drawTaperedCapsule(sctx, -7, -1, 6, -1, 2.6, 2.4, DONKEY_SHADE);

    // Traditional woven crimson-cobalt-cream Cycladic saddle blanket
    R.fillEllipse(sctx, -1, -6, 6, 4, SADDLE_RED);
    sctx.fillStyle = SADDLE_BLUE;
    sctx.fillRect(-6, -7, 11, 2);
    sctx.fillStyle = SADDLE_CREAM;
    sctx.fillRect(-6, -4, 11, 1);
    sctx.fillStyle = SADDLE_GOLD;
    sctx.fillRect(-5, -2, 1, 1);
    sctx.fillRect(-1, -2, 1, 1);
    sctx.fillRect(3, -2, 1, 1);

    // Woven wooden pannier side basket filled with tiny bougainvillea bouquet & lemons
    sctx.fillStyle = BASKET_DARK;
    sctx.fillRect(-6, -6, 8, 6);
    sctx.fillStyle = BASKET_WOOD;
    sctx.fillRect(-5, -5, 6, 4);
    sctx.fillStyle = BASKET_HI;
    sctx.fillRect(-5, -5, 6, 1);
    sctx.fillRect(-4, -3, 1, 2);
    sctx.fillRect(-1, -3, 1, 2);
    // Vibrant bougainvillea & leaf tuft peeking over basket rim
    sctx.fillStyle = '#466948';
    sctx.fillRect(-5, -8, 6, 3);
    sctx.fillStyle = FLOWER_BRIGHT;
    sctx.fillRect(-4, -9, 3, 2);
    sctx.fillStyle = FLOWER_DARK;
    sctx.fillRect(-1, -8, 2, 2);
    sctx.fillStyle = '#ffd45e';
    sctx.fillRect(-5, -7, 2, 1);

    // Near legs (lit coat with crisp dark hooves planted at baseline y=11)
    const rNearX = Math.round(-6 + swingA * 4);
    const rNearY = 10 - Math.round(liftA * 2);
    R.drawTaperedCapsule(sctx, -5, 0, rNearX, rNearY, 2.1, 1.2, DONKEY_COAT);
    R.drawLine1px(sctx, -5, 1, rNearX, rNearY - 1, lit);
    sctx.fillStyle = DONKEY_HOOF;
    sctx.fillRect(rNearX - 1, rNearY, 3, 2);

    const fNearX = Math.round(8 + swingB * 4);
    const fNearY = 10 - Math.round(liftB * 2);
    R.drawTaperedCapsule(sctx, 7, 0, fNearX, fNearY, 2.0, 1.2, DONKEY_COAT);
    R.drawLine1px(sctx, 7, 1, fNearX, fNearY - 1, lit);
    sctx.fillStyle = DONKEY_HOOF;
    sctx.fillRect(fNearX - 1, fNearY, 3, 2);

    // Sturdy angled neck & iconic long upright Cycladic donkey ears
    const hx = 13;
    const hy = -10 + headBob;
    R.drawTaperedCapsule(sctx, 6, -5, hx, hy, 3.0, 2.3, DONKEY_COAT);
    R.drawLine1px(sctx, 7, -7, hx, hy - 2, lit);
    // Long upright ears tipped charcoal-brown
    R.drawTaperedCapsule(sctx, hx - 1, hy - 2, hx - 3 + earBob, hy - 9, 1.3, 0.7, DONKEY_SHADE);
    R.drawTaperedCapsule(sctx, hx + 1, hy - 2, hx + 1 - earBob, hy - 9, 1.4, 0.8, DONKEY_COAT);
    sctx.fillStyle = DONKEY_HOOF;
    sctx.fillRect(hx - 3 + earBob, hy - 9, 1, 2);
    sctx.fillRect(hx + 1 - earBob, hy - 9, 1, 2);

    // Sculpted head, pale ivory muzzle, calm eye, crimson halter & tiny brass bell
    R.fillEllipse(sctx, hx + 2, hy, 3, 2, DONKEY_COAT);
    R.drawTaperedCapsule(sctx, hx + 2, hy, hx + 6, hy + 2, 1.9, 1.4, DONKEY_MUZZLE);
    sctx.fillStyle = DONKEY_HOOF;
    sctx.fillRect(hx + 6, hy + 2, 1, 1);
    sctx.fillStyle = DONKEY_EYE;
    sctx.fillRect(hx + 2, hy - 1, 1, 1);
    sctx.fillStyle = SADDLE_RED;
    sctx.fillRect(hx + 3, hy, 1, 3);
    sctx.fillRect(hx + 1, hy + 2, 4, 1);
    sctx.fillStyle = SADDLE_GOLD;
    sctx.fillRect(hx + 2, hy + 3, 2, 2);

    sctx.restore();
  }

  world.createEntities = function () {
    // Reset shared live state cleanly on world enter / switch
    const bp = (world.config.placements || []).find(entry => entry[0] === 'lanternBollard');
    santoriniState.bollardPos.x = bp ? bp[1] : 898;
    santoriniState.bollardPos.y = bp ? bp[2] : 482;
    santoriniState.boatX = 292.3;
    santoriniState.boatY = 435;
    santoriniState.boatDir = 1;
    santoriniState.boatBob = 0;
    santoriniState.donkeyX = 1135;
    santoriniState.donkeyY = 652;
    santoriniState.donkeyDir = 1;

    const boatState = { x: 292.3, y: 435, dir: 1, bob: 0, time: 0 };
    const donkeyState = { x: 1135, y: 652, dir: 1, phase: 0, moveEnv: 1, time: 0 };

    // 1. Aegean Sailboat gliding across deep sapphire caldera sea beside sun path (x=95..415, y=435)
    const sailboat = createArticulatedEntity({
      id: 'aegean_sailboat',
      x: boatState.x,
      y: boatState.y,
      z: 0,
      yBaseOffset: 0,
      manualYBase: true,
      state: boatState,
      surfaceWidth: 76,
      surfaceHeight: 80,
      offsetX: -38,
      offsetY: -68,
      outlineRgb: [22, 30, 56],
      update(ent, _dt, elapsed) {
        const loopSec = 68.0;
        const legSec = 30.0;
        const pauseSec = 4.0;
        // Phase-shift by 18.5s so t=0..6s glides across rich deep sapphire water (x=292..356)
        const shift = (elapsed + 18.5) % loopSec;
        boatState.time = elapsed;

        if (shift < legSec) {
          boatState.x = 95 + (shift / legSec) * 320;
          boatState.dir = 1;
        } else if (shift < legSec + pauseSec) {
          boatState.x = 415;
          boatState.dir = 1;
        } else if (shift < legSec * 2 + pauseSec) {
          boatState.x = 415 - ((shift - legSec - pauseSec) / legSec) * 320;
          boatState.dir = -1;
        } else {
          boatState.x = 95;
          boatState.dir = -1;
        }

        const bob = Math.round(Math.sin(elapsed * 2.1) * 1.4);
        boatState.bob = bob;
        boatState.y = 435 + bob;
        ent.x = boatState.x;
        ent.y = boatState.y;
        ent.yBase = 435;

        // Publish exact live sailboat position for effects.js wake foam & bow spray
        santoriniState.boatX = boatState.x;
        santoriniState.boatY = boatState.y;
        santoriniState.boatDir = boatState.dir;
        santoriniState.boatBob = bob;
      },
      renderShadow(ctx, ent, R) {
        const cx = Math.round(ent.x);
        const dir = ent.state.dir >= 0 ? 1 : -1;
        const t = ent.state.time;
        // Dark keel contact ripple anchoring hull directly into deep water
        ctx.globalAlpha = 0.42;
        R.fillEllipse(ctx, cx, 435, 25, 2, '#0d1d42');
        // Broken horizontal rippled hull & sail reflection tapering y=437..457
        ctx.globalAlpha = 0.30;
        for (let r = 0; r < 10; r++) {
          const ry = 437 + r * 2;
          const sway = Math.round(Math.sin(t * 2.4 + r * 0.95) * (1 + r * 0.16));
          if (r === 0) {
            ctx.fillStyle = '#14397a';
            ctx.fillRect(cx - 21 + sway, ry, 42, 1);
          } else if (r <= 2) {
            ctx.fillStyle = '#2d5394';
            ctx.fillRect(cx - 19 + sway, ry, 38, 1);
            ctx.fillStyle = '#9bb0d4';
            ctx.fillRect(cx - 11 + sway, ry + 1, 22, 1);
          } else {
            const halfW = Math.max(2, 14 - r);
            ctx.fillStyle = r % 2 === 0 ? '#cad8ed' : '#f2c89b';
            ctx.fillRect(cx - dir * 5 - Math.floor(halfW * 0.6) + sway, ry, halfW, 1);
            ctx.fillStyle = '#9fb6db';
            ctx.fillRect(cx + dir * 4 - Math.floor(halfW * 0.4) - sway, ry, Math.max(2, halfW - 4), 1);
          }
        }
        ctx.globalAlpha = 1;
      },
      renderOnSurface(sctx, ent, R) {
        drawAegeanSailboat(sctx, ent, R);
      }
    });

    // 2. Cycladic Pack Donkey trotting back-and-forth strictly inside x=1135..1212, y=652
    const donkey = createArticulatedEntity({
      id: 'cycladic_donkey',
      x: donkeyState.x,
      y: donkeyState.y,
      z: 0,
      yBaseOffset: 1,
      manualYBase: true,
      state: donkeyState,
      surfaceWidth: 46,
      surfaceHeight: 38,
      offsetX: -23,
      offsetY: -34,
      outlineRgb: [30, 28, 48],
      update(ent, _dt, elapsed) {
        const loopSec = 24.0;
        const legSec = 9.2;
        const pauseSec = 2.8;
        const t = elapsed % loopSec;
        donkeyState.time = elapsed;

        if (t < legSec) {
          const u = t / legSec;
          donkeyState.x = 1135 + u * 77;
          donkeyState.dir = 1;
          donkeyState.moveEnv = u < 0.08 ? u / 0.08 : (u > 0.92 ? (1 - u) / 0.08 : 1);
          donkeyState.phase = t * 5.2;
        } else if (t < legSec + pauseSec) {
          donkeyState.x = 1212;
          donkeyState.dir = 1;
          donkeyState.moveEnv = 0;
        } else if (t < legSec * 2 + pauseSec) {
          const lt = t - legSec - pauseSec;
          const u = lt / legSec;
          donkeyState.x = 1212 - u * 77;
          donkeyState.dir = -1;
          donkeyState.moveEnv = u < 0.08 ? u / 0.08 : (u > 0.92 ? (1 - u) / 0.08 : 1);
          donkeyState.phase = lt * 5.2;
        } else {
          donkeyState.x = 1135;
          donkeyState.dir = -1;
          donkeyState.moveEnv = 0;
        }

        ent.x = donkeyState.x;
        ent.y = 652;
        ent.yBase = 653;

        santoriniState.donkeyX = donkeyState.x;
        santoriniState.donkeyY = 652;
        santoriniState.donkeyDir = donkeyState.dir;
      },
      renderShadow(ctx, ent, R) {
        ctx.globalAlpha = 0.28;
        R.fillEllipse(ctx, ent.x, ent.y + 1, 13, 3, '#1e1c30');
        ctx.globalAlpha = 1;
      },
      renderOnSurface(sctx, ent, R) {
        drawCycladicDonkey(sctx, ent, R);
      }
    });

    return [sailboat, donkey];
  };
})(window);
