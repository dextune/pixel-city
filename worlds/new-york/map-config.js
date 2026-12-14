/* New York City panorama from Brooklyn Heights Promenade & Central Park Autumn Terrace.
   0–225    Manhattanhenge golden sky | One WTC, Empire State & Chrysler spires
   225–395  Lower Manhattan, Statue of Liberty, Flatiron, Times Square & Central Park
   395–515  Brooklyn Bridge & yellow cabs | East River, Staten Island Ferry & pier
   515–719  Corner Bodega, NYC Subway, Hot Dog Cart, Promenade & Autumn Terrace */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const { zone, story, guests } = PC.WorldLayout;

  const palette = {
    outline: '#1b2130',
    lampGlow: '#ffe89c',
    light: '#fff6de',
    shade: '#4c5e78',
    stone: '#dfd4c3',
    stucco: '#efe6d5',
    roof: '#9e4b3c',
    copper: '#459e84',
    paving: '#c9bfb0',
    tile: '#dbd2c3',
    grout: '#968e82',
    glass: '#28557d',
    taxi: '#f5c42e',
    leaves: ['#234f33', '#3a7a4a', '#c94a38', '#e68a2e', '#f2c94c'],
    flowers: ['#7a221d', '#c94a38', '#e68a2e', '#f2c94c', '#ffe382']
  };

  // Connected walkable zones (overlapping by 6–8px at seams for 2px flood-fill connectivity)
  const walkableZones = [
    zone('bodega', 'Corner Bodega & Brownstones', 16, 558, 266, 148),
    zone('subway', 'DUMBO Promenade West', 274, 520, 212, 186),
    zone('promenade', 'Brooklyn Heights Promenade', 478, 520, 446, 186),
    zone('pier', 'East River Ferry Pier', 614, 452, 68, 76),
    zone('park', 'Central Park Autumn Terrace', 916, 538, 348, 168)
  ];

  const config = {
    width: 1280,
    height: 720,
    zoomLevels: [1],
    defaultZoomIndex: 0,
    defaultZoneName: 'Brooklyn Heights Promenade',
    palette,
    spawn: { x: 644, y: 618, dir: 'down' },
    perspective: { minY: 452, maxY: 704, minScale: 0.76, maxScale: 1.13 },
    extraSkins: [
      // NYC autumn trench-coat commuter
      {
        hair: '#3b2824', hairHi: '#6b493f', skin: '#e6b18a',
        shirt: '#c99c68', shirtHi: '#e8c494', shirtShade: '#8c6642',
        accent: '#b83834', pack: '#2a3447', pants: '#273042', boots: '#3d2822', hat: null
      },
      // NYC street-style beanie & varsity jacket
      {
        hair: '#1f2330', hairHi: '#424a63', skin: '#a66b49',
        shirt: '#264c82', shirtHi: '#4f7db8', shirtShade: '#193257',
        accent: '#f5c42e', pack: '#9e4b3c', pants: '#363f52', boots: '#1b2130', hat: '#c94a38'
      }
    ],
    walkableZones,
    colliders: [],
    foregroundProps: [],
    regions: [
      { tag: 'building', rect: [0, 382, 260, 176] },
      { tag: 'building', polygon: [[0, 110], [248, 110], [248, 340], [0, 340]] },
      { tag: 'building', polygon: [[415, 70], [965, 70], [965, 345], [415, 345]] },
      { tag: 'water', polygon: [[0, 328], [1280, 328], [1280, 505], [0, 505]] },
      ...walkableZones.map(z => ({ tag: 'plaza', polygon: z.polygon }))
    ],
    // 24 foreground props cleanly spaced away from spawn, landmarks, and NPC routes
    placements: [
      ['hotdogCart', 228, 594],
      ['fireHydrant', 42, 578],
      ['bench', 124, 686],
      ['lamp', 268, 548],
      ['subwayEntrance', 362, 588],
      ['newsstand', 462, 684],
      ['taxiStop', 288, 682],
      ['bench', 536, 548],
      ['lamp', 588, 542],
      ['lamp', 706, 542],
      ['planter', 776, 546],
      ['bench', 858, 548],
      ['fireHydrant', 506, 688],
      ['bench', 574, 690],
      ['lamp', 724, 690],
      ['planter', 804, 688],
      ['coffeeCart', 892, 678],
      ['autumnTree', 956, 576],
      ['lamp', 1028, 566],
      ['bench', 1084, 574],
      ['autumnTree', 1172, 578],
      ['planter', 1018, 690],
      ['autumnTree', 1234, 692],
      ['bench', 1118, 690]
    ],
    // Exactly 12 iconic NYC landmarks, all 100% reachable from spawn
    landmarks: [
      story('one-wtc', 'One World Trade Center', 112, 608,
        'Across the harbor, One World Trade Center rises in chamfered facets of blue glass, catching the late afternoon light.',
        'At 1,776 feet to the tip of its broadcast spire, it anchors Lower Manhattan beside the older stone towers of Wall Street.'),
      story('bodega', 'Corner Bodega & Hot Dog Cart', 196, 634,
        'Steam curls from the stainless hot dog cart under its blue-and-yellow umbrella while the corner deli neon hums awake.',
        'Grab a salted pretzel or a bacon-egg-and-cheese on a roll—this corner has fed Brooklyn commuters since dawn.'),
      story('liberty', 'Statue of Liberty', 312, 562,
        'Out on Liberty Island, Lady Liberty stands in weathered verdigris copper, holding her golden torch steady over the bay.',
        'Ferries trace white arcs around her star-shaped stone pedestal as gulls wheel through the harbor breeze.'),
      story('subway', 'NYC Subway Entrance', 396, 616,
        'Twin green globe lamps mark the cast-iron stairs descending to the express platform below the brownstone avenue.',
        'A low metallic rumble vibrates underfoot as a Manhattan-bound train pulls in behind the tile mosaic signs.'),
      story('flatiron', 'Flatiron Building', 486, 568,
        'At the meeting of Broadway and Fifth Avenue, the narrow triangular limestone wedge of the Flatiron slices cleanly into view.',
        'Built in 1902, its Beaux-Arts cornice and rusticated bays still make it the most unmistakable prow in Midtown South.'),
      story('empire-state', 'Empire State Building', 566, 562,
        'Stepped limestone setbacks climb toward the Art Deco mooring mast and glowing spire of the Empire State Building.',
        'As Manhattanhenge gold deepens along the avenues, its upper tiers ignite first against the indigo evening sky.'),
      story('ferry', 'Staten Island Ferry & East River Pier', 648, 468,
        'Timber planks creak gently underfoot as the unmistakable bright-orange Staten Island Ferry glides across New York Harbor.',
        'From the end of the pier, harbor breezes carry salt spray, horn blasts, and the unbroken sweep of the Manhattan skyline.'),
      story('promenade', 'Brooklyn Heights Promenade', 644, 668,
        'From the bluestone compass terrace of Brooklyn Heights, every era of New York architecture lines up across the East River.',
        'Joggers, sketchers, and evening strollers lean along the iron rail to watch the city lights reflect in the tide.'),
      story('brooklyn-bridge', 'Brooklyn Bridge', 738, 566,
        'Twin neo-Gothic granite towers anchor the Brooklyn Bridge, their diagonal steel cables weaving a geometric web above the water.',
        'Yellow cabs stream along the lower deck while pedestrians cross the wooden boardwalk high above the river.'),
      story('chrysler', 'Chrysler Building', 828, 566,
        'East of Midtown, the Chrysler Building crowns the horizon with seven terraced stainless-steel sunburst arches.',
        'Its triangular windows and needle spire flash silver whenever the low autumn sun clips the upper skyline.'),
      story('times-square', 'Times Square Neon Canyon', 966, 614,
        'Stacked LED billboards and glowing Broadway marquees turn Midtown West into a canyon of shifting magenta, cyan, and gold.',
        'Even from across the river, the theater district pulses like a living switchboard before the evening curtain rises.'),
      story('central-park', 'Central Park Autumn Terrace', 1138, 632,
        'Carved sandstone balustrades frame a pocket of fiery red and amber maples inspired by Bow Bridge and Bethesda Terrace.',
        'Crisp autumn leaves drift onto the flagstones as the park trades the roar of Fifth Avenue for rustling canopy shade.')
    ],
    // 54 NPCs across 4 districts with unobstructed spawn points and walking routes
    npcSpawns: guests({
      bodega: [
        [36, 614], [74, 594, 'photographer'], [104, 626], [146, 598], [164, 644, null, [[78, 644]]],
        [192, 608], [218, 650, null, [[268, 650]]], [254, 622], [86, 672], [176, 676],
        [244, 678], [58, 650]
      ],
      subway: [
        [296, 558, 'photographer'], [326, 598], [308, 628, null, [[398, 636]]], [354, 652],
        [414, 566, null, [[478, 566]]], [424, 610], [450, 594], [430, 646, null, [[368, 652]]],
        [342, 684], [412, 680], [472, 624, null, [[544, 624]]], [316, 540]
      ],
      promenade: [
        [516, 578], [548, 600, null, [[620, 600]]], [584, 574, 'photographer'], [612, 634],
        [632, 474, 'photographer'], [664, 488, null, [[664, 548]]], [634, 502, null, [[634, 556]]],
        [682, 578, null, [[758, 578]]], [718, 618, 'busker'], [748, 636], [786, 588],
        [820, 614, null, [[894, 614]]], [854, 584, 'photographer'], [534, 654, null, [[622, 654]]],
        [684, 656, null, [[770, 656]]], [816, 652], [892, 572], [656, 590]
      ],
      park: [
        [942, 614], [978, 634, 'busker'], [1008, 600, null, [[1096, 600]]], [1038, 640],
        [1074, 620], [1112, 602, null, [[1196, 602]]], [1152, 644, 'photographer'], [1190, 622],
        [1232, 604], [964, 668, null, [[1064, 668]]], [1082, 664], [1174, 668, null, [[1212, 668]]]
      ]
    }, [10, 4, 9, 3, 6, 11, 2, 7, 10, 8, 1, 11]),
    birds: [0, 1, 2, 3, 4].map(i => ({
      x: 340 + 36 * i,
      y: 78 + (i % 3) * 11,
      speed: 14 + (i % 2) * 3,
      amp: 4,
      phase: i * 1.1
    })),
    effects: {
      outline: palette.outline,
      plane: { x: 1020, y: 30, speed: 34, dir: -1, tailCol: '#264c82', stripeCol: '#f5c42e' },
      crowdStreams: [
        { minX: 250, maxX: 1265, baseY: 394, spreadY: 3, count: 40, scale: 'small', layer: 'behind' }
      ],
      watercraft: [
        { type: 'sailboat', x: 356, minX: 255, maxX: 540, y: 358, speed: 7, dir: 1 },
        { type: 'yacht', x: 862, minX: 760, maxX: 1210, y: 360, speed: 12, dir: -1 },
        { type: 'kayak', x: 492, minX: 330, maxX: 602, y: 468, speed: 9, dir: 1 },
        { type: 'sailboat', x: 1030, minX: 820, maxX: 1265, y: 462, speed: 8, dir: -1 }
      ],
      beacons: [
        { x: 138, y: 20, speed: 2.2, phase: 0.0, coreSize: 3, glowSize: 9 },
        { x: 596, y: 14, speed: 1.9, phase: 1.1, coreSize: 3, glowSize: 10 },
        { x: 726, y: 38, speed: 2.5, phase: 2.2, coreSize: 2, glowSize: 7 }
      ],
      flickerLights: [
        { x: 84, y: 512, w: 32, h: 18, col: '#ffd98a', baseAlpha: 0.16, amp: 0.06, speed: 3.1, phase: 0.4 },
        { x: 176, y: 512, w: 34, h: 18, col: '#ffd98a', baseAlpha: 0.15, amp: 0.05, speed: 2.8, phase: 1.5 },
        { x: 344, y: 540, w: 12, h: 12, col: '#69f0a4', baseAlpha: 0.24, amp: 0.08, speed: 3.6, phase: 0.8 },
        { x: 380, y: 540, w: 12, h: 12, col: '#69f0a4', baseAlpha: 0.24, amp: 0.08, speed: 3.6, phase: 1.9 }
      ]
    }
  };

  PC.registerWorld('new-york', {
    config,
    theme: { '--ui-accent': '#f5c42e' }
  });
})(window);
