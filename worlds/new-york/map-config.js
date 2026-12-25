/* East River to autumn in Central Park by way of the brownstones, pier and Bow Bridge. */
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

  const walkableZones = [
    zone('district0', 'Bodega', 19, 559, 427, 57),
    zone('district1', 'Pier', 373, 441, 36, 89),
    {id: 'district2', name: 'Ferry stop', polygon: [[355, 496], [406, 491], [582, 531], [742, 531], [835, 506], [874, 561], [877, 608], [391, 606], [355, 575]]},
    {id: 'district3', name: 'Promenade', polygon: [[422, 561], [848, 575], [857, 644], [659, 678], [493, 617], [422, 617]]},
    {id: 'district4', name: 'Park lane', polygon: [[762, 648], [861, 570], [928, 579], [934, 625], [766, 682]]},
    {id: 'district5', name: 'Ramble', polygon: [[834, 562], [958, 501], [1169, 501], [1261, 546], [1261, 605], [1176, 604], [1147, 538], [961, 538], [878, 610]]},
    {id: 'district6', name: 'Bow Bridge', polygon: [[891, 585], [1023, 554], [1153, 585], [1240, 568], [1240, 623], [1134, 611], [1033, 586], [901, 619]]}
  ];

  const config = {
    width: 1280,
    height: 720,
    zoomLevels: [1, 1.5, 2, 3],
    defaultZoomIndex: 0,
    defaultZoneName: 'Brooklyn Heights Promenade',
    palette,
    spawn: { x: 590, y: 598, dir: 'up' },
    perspective: { minY: 308, maxY: 704, minScale: 0.76, maxScale: 1.13 },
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
    regions: walkableZones.map(z => ({ tag: 'plaza', polygon: z.polygon })),
    placements: [
      ['hotdogCart', 168, 588],
      ['fireHydrant', 71, 611],
      ['lamp', 241, 563],
      ['taxiStop', 347, 600],
      ['subwayEntrance', 492, 564],
      ['lamp', 591, 528],
      ['newsstand', 718, 650],
      ['fireHydrant', 555, 621],
      ['lamp', 760, 534],
      ['bench', 673, 550],
      ['autumnTree', 844, 566],
      ['coffeeCart', 1228, 584],
      ['autumnTree', 1188, 515],
      ['autumnTree', 939, 504],
      ['lamp', 1093, 513],
      ['bench', 1039, 511],
      ['autumnTree', 876, 678]
    ],
    landmarks: [
      story('one-wtc', 'One World Trade Center', 98, 577,
        'Across the harbor, One World Trade Center rises in chamfered facets of blue glass, catching the late afternoon light.',
        'At 1,776 feet to the tip of its broadcast spire, it anchors Lower Manhattan beside the older stone towers of Wall Street.'),
      story('bodega', 'Corner Bodega & Hot Dog Cart', 201, 592,
        'Steam curls from the stainless hot dog cart under its blue-and-yellow umbrella while the corner deli neon hums awake.',
        'Grab a salted pretzel or a bacon-egg-and-cheese on a roll—this corner has fed Brooklyn commuters since dawn.'),
      story('liberty', 'Statue of Liberty', 370, 520,
        'Out on Liberty Island, Lady Liberty stands in weathered verdigris copper, holding her golden torch steady over the bay.',
        'Ferries trace white arcs around her star-shaped stone pedestal as gulls wheel through the harbor breeze.'),
      story('subway', 'NYC Subway Entrance', 492, 592,
        'Twin green globe lamps mark the cast-iron stairs descending to the express platform below the brownstone avenue.',
        'A low metallic rumble vibrates underfoot as a Manhattan-bound train pulls in behind the tile mosaic signs.'),
      story('flatiron', 'Flatiron Building', 562, 544,
        'At the meeting of Broadway and Fifth Avenue, the narrow triangular limestone wedge of the Flatiron slices cleanly into view.',
        'Built in 1902, its Beaux-Arts cornice and rusticated bays still make it the most unmistakable prow in Midtown South.'),
      story('empire-state', 'Empire State Building', 618, 569,
        'Stepped limestone setbacks climb toward the Art Deco mooring mast and glowing spire of the Empire State Building.',
        'As Manhattanhenge gold deepens along the avenues, its upper tiers ignite first against the indigo evening sky.'),
      story('ferry', 'Staten Island Ferry & East River Pier', 395, 455,
        'Timber planks creak gently underfoot as the unmistakable bright-orange Staten Island Ferry glides across New York Harbor.',
        'From the end of the pier, harbor breezes carry salt spray, horn blasts, and the unbroken sweep of the Manhattan skyline.'),
      story('promenade', 'Brooklyn Heights Promenade', 651, 619,
        'From the bluestone compass terrace of Brooklyn Heights, every era of New York architecture lines up across the East River.',
        'Joggers, sketchers, and evening strollers lean along the iron rail to watch the city lights reflect in the tide.'),
      story('brooklyn-bridge', 'Brooklyn Bridge', 765, 561,
        'Twin neo-Gothic granite towers anchor the Brooklyn Bridge, their diagonal steel cables weaving a geometric web above the water.',
        'Yellow cabs stream along the lower deck while pedestrians cross the wooden boardwalk high above the river.'),
      story('chrysler', 'Chrysler Building', 826, 535,
        'East of Midtown, the Chrysler Building crowns the horizon with seven terraced stainless-steel sunburst arches.',
        'Its triangular windows and needle spire flash silver whenever the low autumn sun clips the upper skyline.'),
      story('times-square', 'Times Square Neon Canyon', 934, 551,
        'Stacked LED billboards and glowing Broadway marquees turn Midtown West into a canyon of shifting magenta, cyan, and gold.',
        'Even from across the river, the theater district pulses like a living switchboard before the evening curtain rises.'),
      story('central-park', 'Central Park Autumn Terrace', 1035, 571,
        'Carved sandstone balustrades frame a pocket of fiery red and amber maples inspired by Bow Bridge and Bethesda Terrace.',
        'Crisp autumn leaves drift onto the flagstones as the park trades the roar of Fifth Avenue for rustling canopy shade.')
    ],
    // 54 NPCs across 4 districts with unobstructed spawn points and walking routes
    npcSpawns: guests({
      visitors: [
        [1214,547,null,null,'left'],
        [794,667,null,[[758,547],[850,603]]],
        [846,607,null,[[866,639],[938,595]]],
        [370,595,null,[[386,487],[438,567]]],
        [1150,595,null,[[1042,567],[1190,603]]],
        [1130,507,null,[[1186,575],[1162,535]]],
        [758,619,'photographer',null,'up'],
        [482,515,null,[[614,563]]],
        [1234,603,null,[[1046,579],[1082,591]]],
        [282,587,null,[[334,611],[190,611]]],
        [1002,523,null,[[1166,531],[1058,519]]],
        [658,671,null,[[530,531],[614,543]]],
        [42,611,null,null,'up'],
        [398,559,null,[[362,579],[454,507]]],
        [594,643,null,[[774,571],[650,607]]],
        [910,587,null,[[830,647],[730,611]]],
        [714,595,null,[[798,623],[790,531]]],
        [974,591,null,[[774,651],[834,631]]],
        [718,659,'photographer',null,'left'],
        [430,595,null,[[426,559],[390,527]]],
        [634,535,null,[[558,599],[670,627]]],
        [862,643,null,[[746,571],[782,663]]],
        [1074,531,null,[[1162,507]]],
        [1158,547,null,[[1198,595]]],
        [706,559,null,null,'up'],
        [378,487,null,[[434,523],[370,587]]],
        [538,615,null,[[414,591],[318,575]]],
        [322,567,null,[[250,611],[394,563]]],
        [430,507,null,[[386,583],[406,551]]],
        [554,575,null,[[590,555],[734,587]]],
        [878,547,'photographer',null,'up'],
        [26,579,null,[[66,591],[130,563]]],
        [798,599,null,[[818,531],[798,639]]],
        [442,539,null,[[290,583],[254,603]]],
        [190,563,null,[[318,587]]],
        [1090,583,null,[[1182,603],[1218,607]]],
        [950,511,null,null,'left'],
        [866,575,null,[[826,599],[698,615]]],
        [150,611,null,[[30,583],[78,587]]],
        [662,591,null,[[850,611],[750,599]]],
        [238,571,null,[[306,595],[270,591]]],
        [814,631,null,[[850,603],[782,671]]],
        [814,575,'photographer',null,'up'],
        [922,623,null,[[774,599],[798,663]]],
        [1118,531,null,[[1154,507]]],
        [634,643,null,[[734,587],[538,563]]],
        [238,607,null,[[326,567],[382,567]]],
        [322,607,null,[[226,579]]],
        [522,527,null,null,'up'],
        [778,531,null,[[814,619],[802,583]]],
        [450,575,null,[[362,515],[414,555]]],
        [1190,595,null,[[1170,551]]],
        [86,607,null,[[114,567]]],
        [658,559,null,[[658,659],[590,559]]],
        [758,587,'photographer',null,'left'],
        [402,611,null,[[394,511],[438,607]]],
        [1190,567,null,[[1186,531]]],
        [406,531,null,[[410,567],[362,511]]],
        [882,619,null,[[866,575],[702,567]]],
        [706,619,null,[[558,587],[594,635]]],
        [126,567,null,null,'up'],
        [738,535,null,[[854,611],[690,599]]]
      ]
    }, [10,4,9,2,5,6,8,1,10,3,7,9]),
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
        { minX: 347, maxX: 1265, baseY: 394, spreadY: 3, count: 40, scale: 'small', layer: 'behind' }
      ],
      watercraft: [
        { type: 'sailboat', x: 356, minX: 335, maxX: 540, y: 358, speed: 7, dir: 1 },
        { type: 'yacht', x: 862, minX: 760, maxX: 1210, y: 360, speed: 12, dir: -1 },
        { type: 'kayak', x: 492, minX: 451, maxX: 682, y: 468, speed: 9, dir: 1 },
        { type: 'sailboat', x: 839, minX: 791, maxX: 866, y: 456, speed: 8, dir: -1 }
      ],
      beacons: [
        { x: 138, y: 20, speed: 2.2, phase: 0.0, coreSize: 3, glowSize: 9 },
        { x: 596, y: 14, speed: 1.9, phase: 1.1, coreSize: 3, glowSize: 10 },
        { x: 726, y: 38, speed: 2.5, phase: 2.2, coreSize: 2, glowSize: 7 }
      ],
      flickerLights: [
        { x: 84, y: 512, w: 32, h: 18, col: '#ffd98a', baseAlpha: 0.16, amp: 0.06, speed: 3.1, phase: 0.4 },
        { x: 176, y: 512, w: 34, h: 18, col: '#ffd98a', baseAlpha: 0.15, amp: 0.05, speed: 2.8, phase: 1.5 },
        { x: 474, y: 515, w: 12, h: 12, col: '#69f0a4', baseAlpha: 0.24, amp: 0.08, speed: 3.6, phase: 0.8 },
        { x: 510, y: 515, w: 12, h: 12, col: '#69f0a4', baseAlpha: 0.24, amp: 0.08, speed: 3.6, phase: 1.9 }
      ]
    }
  };

  PC.registerWorld('new-york', {
    config,
    theme: { '--ui-accent': '#f5c42e' }
  });
})(window);
