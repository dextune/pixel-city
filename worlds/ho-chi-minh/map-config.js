/* Ho Chi Minh City (Saigon) — Golden-hour sunset across District 1, Saigon River & Landmark 81.
   0–250    Tropical sunset sky | Landmark 81 | Bitexco | Notre-Dame spires | Ba Son pylon
   250–365  Central Post Office | Opera House | City Hall | Cafe Apartments | Ba Son Bridge
   365–498  Ben Thanh Market | Bui Vien Alley | Saigon River & Bach Dang Pier | Riverside Blvd
   498–719  Ben Thanh Plaza | Street Food Row | Nguyen Hue Walking Street | Bach Dang Wharf */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const { zone, story, guests } = PC.WorldLayout;

  const palette = {
    outline: '#1f1c2b',
    lampGlow: '#ffe066',
    light: '#fff6d6',
    shade: '#5b566e',
    stone: '#c79b6b',
    stucco: '#f0c975',
    roof: '#c4513d',
    copper: '#256d75',
    paving: '#dfc194',
    tile: '#edd3a8',
    grout: '#be996e',
    glass: '#23466b',
    leaves: ['#19473a', '#266945', '#4ca356', '#7bc460', '#9cd66b'],
    flowers: ['#8f2338', '#cf3848', '#ff5a5f', '#ff9466', '#ffe066']
  };

  const walkableZones = [
    zone('market', 'Ben Thanh Plaza', 14, 514, 266, 192),
    zone('alley', 'Bui Vien & Street Food Row', 280, 514, 240, 192),
    zone('promenade', 'Nguyen Hue Walking Street', 520, 514, 340, 192),
    zone('wharf', 'Bach Dang Wharf', 860, 514, 406, 192),
    zone('pier', 'Bach Dang Waterbus Pier', 906, 436, 62, 86)
  ];

  const config = {
    width: 1280,
    height: 720,
    zoomLevels: [1],
    defaultZoomIndex: 0,
    defaultZoneName: 'Nguyen Hue Walking Street',
    palette,
    spawn: { x: 640, y: 645, dir: 'down' },
    perspective: { minY: 436, maxY: 706, minScale: 0.76, maxScale: 1.13 },
    extraSkins: [
      // Traditional Ao Dai with conical Non La hat
      {
        hair: '#221c2a', hairHi: '#4a3d54', skin: '#e8b08a',
        shirt: '#fff7e6', shirtHi: '#ffffff', shirtShade: '#d8ccb4',
        accent: '#ff5a5f', pack: '#b87a48', pants: '#256d75', boots: '#3a2b36', hat: '#f3d98b'
      },
      // Saigon street-style tropical saffron & coral
      {
        hair: '#1e1b26', hairHi: '#433b52', skin: '#d89b72',
        shirt: '#f08a4b', shirtHi: '#ffd085', shirtShade: '#b85334',
        accent: '#ffe066', pack: '#355c7d', pants: '#2d3a54', boots: '#282334', hat: null
      }
    ],
    walkableZones,
    colliders: [],
    foregroundProps: [],
    regions: [
      { tag: 'building', rect: [0, 90, 520, 408] },
      { tag: 'building', rect: [580, 75, 200, 290] },
      { tag: 'building', rect: [1050, 24, 230, 326] },
      { tag: 'water', rect: [520, 348, 760, 114] },
      ...walkableZones.map(z => ({ tag: 'plaza', polygon: z.polygon }))
    ],
    placements: [
      // Ben Thanh Plaza (west)
      ['scooter', 48, 542],
      ['lamp', 186, 536],
      ['tropicalPalm', 534, 546],
      ['coffeeStools', 112, 676],
      ['planter', 214, 686],
      ['scooter', 28, 688],

      // Bui Vien & Street Food Row (west-center)
      ['lanternArch', 302, 538],
      ['phoCart', 392, 558],
      ['coffeeStools', 356, 616],
      ['coffeeStools', 468, 612],
      ['lanternArch', 506, 538],
      ['scooter', 318, 686],
      ['bench', 452, 690],

      // Nguyen Hue Walking Street (center)
      ['planter', 562, 542],
      ['lotusFountain', 640, 586],
      ['lamp', 740, 540],
      ['westPalm', 836, 546],
      ['bench', 558, 688],
      ['lamp', 706, 686],
      ['planter', 790, 688],

      // Bach Dang Wharf (east)
      ['lamp', 886, 540],
      ['bench', 1004, 544],
      ['tropicalPalm', 1112, 546],
      ['coffeeStools', 1208, 558],
      ['scooter', 908, 686],
      ['bench', 1072, 688],
      ['westPalm', 1244, 698]
    ],
    landmarks: [
      story('ben-thanh', 'Ben Thanh Market', 132, 545,
        'Under the four-sided clock tower, spice stalls and fabric alleys hum from dawn. Steam rises from bowls of bun bo Hue near the south gate.',
        'Built in 1914, Ben Thanh remains Saigon\'s compass point—by sunset, the night-market tents unfold right into the plaza.'),
      story('notre-dame', 'Saigon Notre-Dame Basilica', 68, 632,
        'Twin red-brick bell towers rise above the tamarind trees, laid with kiln-fired Marseille bricks that still glow warm coral in the late sun.',
        'Every evening, locals gather on the square outside to sip iced milk coffee while the evening bells echo across District 1.'),
      story('post-office', 'Saigon Central Post Office', 215, 618,
        'Ochre stucco arches, green louvered shutters, and a grand vaulted iron roof frame the city\'s most beloved French-colonial hall.',
        'Inside beneath the giant clock, antique wooden telephone booths still stand beside counters stamping postcards to the world.'),
      story('bui-vien', 'Bui Vien Lantern Alley', 332, 556,
        'Strings of crimson and saffron lanterns crisscross the narrow tube-houses as neon signs flicker awake for the tropical night.',
        'Music spills from open-air shophouses while travelers and Saigon locals trade stories over cold drinks on the curb.'),
      story('street-food', 'Banh Mi & Pho Street Food Row', 435, 636,
        'Simmering beef broth perfumed with star anise and charred ginger drifts past a cart stacking crisp, crackling banh mi baguettes.',
        'Pull up a low blue plastic stool—the best meals in Ho Chi Minh City are always served two feet above the sidewalk.'),
      story('opera-house', 'Saigon Opera House', 478, 554,
        'White Beaux-Arts arches and sculpted stone reliefs catch the golden hour along Lam Son Square, crowned by a slate-blue mansard roof.',
        'Opened in 1900 as the Municipal Theatre, its grand steps now host evening concerts and bamboo-circus performances.'),
      story('nguyen-hue', 'Nguyen Hue Walking Street & City Hall', 602, 626,
        'The wide granite promenade stretches straight toward the ochre clock tower of City Hall, lined with palms, lotus fountains, and evening strollers.',
        'Once a bustling canal feeding the Saigon River, the boulevard transforms into an open-air living room every sunset.'),
      story('cafe-apartments', 'Cafe Apartments (42 Nguyen Hue)', 688, 556,
        'A 1960s nine-story apartment block glows like a honeycomb of independent coffee roasters, matcha bars, and indie boutiques.',
        'Each tiny balcony frames a different neon sign—take the narrow stairs or the vintage elevator to watch the boulevard below.'),
      story('bitexco', 'Bitexco Financial Tower', 785, 598,
        'Shaped like a blooming lotus bud of blue-steel glass, Bitexco\'s cantilevered helipad juts dramatically out from the 52nd floor.',
        'Its silhouette anchored modern Saigon\'s skyline in 2010, reflecting the sunset right over the curve of the river.'),
      story('bach-dang', 'Saigon River & Bach Dang Wharf', 936, 458,
        'From the timber waterbus pier, cool river breezes sweep past bobbing commuter catamarans and lantern-lit dinner cruise boats.',
        'Watch the jade current carry hyacinths downstream as the city lights double across the water.'),
      story('ba-son', 'Ba Son Bridge (Thu Thiem 2)', 1038, 572,
        'A sweeping asymmetric white pylon leans gracefully above the Saigon River, fanning steel harp cables to link District 1 with Thu Thiem.',
        'Opened in 2022, its curved silhouette frames the eastern river bend like a modern sail against the dusk.'),
      story('landmark-81', 'Landmark 81', 1178, 628,
        'Bundled glass tubes inspired by traditional bamboo stalks soar 461 meters above Vinhomes Central Park into the violet evening sky.',
        'As Vietnam\'s tallest supertall spire, its glowing crown beacon guides riverboats and evening flights across the Mekong delta.')
    ],
    npcSpawns: guests({
      market: [
        [86, 556],
        [152, 566, 'photographer'],
        [224, 568],
        [52, 592, null, [[164, 594]]],
        [182, 608],
        [244, 622, null, [[156, 628]]],
        [68, 662],
        [162, 672],
        [248, 664],
        [114, 578],
        [204, 548],
        [44, 640]
      ],
      alley: [
        [296, 566],
        [342, 574, 'photographer'],
        [448, 564],
        [490, 574],
        [312, 632, null, [[422, 632]]],
        [398, 602],
        [422, 654],
        [356, 666, 'busker'],
        [488, 646, null, [[394, 646]]],
        [298, 650],
        [462, 582],
        [368, 588]
      ],
      promenade: [
        [542, 566],
        [592, 556, 'photographer'],
        [692, 574],
        [764, 566],
        [814, 584],
        [548, 622, null, [[606, 622]]],
        [676, 634, null, [[776, 634]]],
        [616, 668, 'busker'],
        [664, 672],
        [746, 664],
        [824, 654, null, [[732, 654]]],
        [588, 656],
        [714, 604],
        [564, 594]
      ],
      wharf: [
        [924, 466, 'photographer'],
        [948, 482, null, [[948, 544]]],
        [916, 502, null, [[916, 556]]],
        [884, 572],
        [966, 568, null, [[1064, 568]]],
        [1048, 592],
        [1132, 580, 'photographer'],
        [1184, 596],
        [1236, 614],
        [964, 646, null, [[1128, 646]]],
        [1018, 622],
        [1146, 664],
        [1202, 668],
        [894, 634, null, [[982, 634]]]
      ]
    }, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]),
    birds: [0, 1, 2, 3, 4].map(i => ({
      x: 420 + 28 * i,
      y: 78 + (i % 3) * 9,
      speed: 14 + (i % 3) * 2,
      amp: 4,
      phase: i * 1.1
    })),
    effects: {
      outline: palette.outline,
      plane: { x: 1080, y: 42, speed: 32, dir: -1, tailCol: '#c4513d', stripeCol: '#ffd482' },
      crowdStreams: [
        { minX: 28, maxX: 505, baseY: 486, spreadY: 4, count: 28, scale: 'small', layer: 'behind' }
      ],
      watercraft: [
        { type: 'yacht', x: 640, minX: 540, maxX: 1265, y: 364, speed: 11, dir: 1 },
        { type: 'kayak', x: 1090, minX: 550, maxX: 1265, y: 444, speed: 9, dir: -1 }
      ],
      beacons: [
        { x: 1165, y: 20, speed: 2.2, phase: 0.0, coreSize: 3, glowSize: 10, coreCol: '#ff5a5f', glowCol: '#ff5a5f' },
        { x: 769, y: 155, speed: 2.6, phase: 1.4, coreSize: 3, glowSize: 9, coreCol: '#ffe066', glowCol: '#ff9466' },
        { x: 960, y: 126, speed: 1.9, phase: 2.3, coreSize: 3, glowSize: 8, coreCol: '#ff5a5f', glowCol: '#ff8a75' }
      ],
      flickerLights: [
        { x: 604, y: 222, w: 14, h: 12, col: '#ff9466', innerCol: '#ffe066', speed: 3.1, phase: 0.2 },
        { x: 626, y: 248, w: 14, h: 12, col: '#5ad6c4', innerCol: '#d9fff5', speed: 2.5, phase: 1.1 },
        { x: 648, y: 274, w: 14, h: 12, col: '#ff5a5f', innerCol: '#ffd0c4', speed: 3.8, phase: 2.0 },
        { x: 606, y: 300, w: 14, h: 12, col: '#ffe066', innerCol: '#fff8d4', speed: 2.9, phase: 2.9 },
        { x: 650, y: 326, w: 14, h: 12, col: '#ff8a5b', innerCol: '#ffe8a3', speed: 3.4, phase: 0.7 },
        { x: 342, y: 444, w: 16, h: 10, col: '#ff5a5f', innerCol: '#ffe066', speed: 4.2, phase: 1.5 },
        { x: 422, y: 448, w: 16, h: 10, col: '#ffe066', innerCol: '#fff6d6', speed: 3.6, phase: 2.6 }
      ]
    }
  };

  PC.registerWorld('ho-chi-minh', {
    config,
    theme: { '--ui-accent': '#ff9466' }
  });
})(window);
