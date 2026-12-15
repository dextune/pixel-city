/* Istanbul at Anatolian crimson-gold sunset, looking across the Bosphorus and
   Golden Horn toward the Blue Mosque, Hagia Sophia, Topkapi Palace, Maiden's
   Tower, Galata Bridge, Galata Tower, and the distant Bosphorus Bridge.
   0-185    Anatolian crimson-gold sunset sky | Crescent moon | Minarets & Galata spire
   185-355  Blue Mosque | Hagia Sophia | Topkapi Palace | Karakoy & Galata Tower
   355-505  Bosphorus & Golden Horn | Maiden's Tower | Galata Bridge | Vapur ferries
   505-719  Spice Bazaar | Eminonu Promenade | Galata Ferry Pier | Karakoy Tea Terrace */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const { zone, story, guests } = PC.WorldLayout;

  const palette = {
    outline: '#1e1924',
    lampGlow: '#ffd77a',
    light: '#fff3d1',
    shade: '#5a4a5e',
    stone: '#dfc8a4',
    stucco: '#f2e2c4',
    roof: '#c23b34',
    copper: '#3a7d7b',
    paving: '#cbb99e',
    tile: '#e0d1b8',
    grout: '#8d7c6b',
    glass: '#283044',
    leaves: ['#1e362b', '#2c4f3b', '#3f6b49', '#6e8c4c', '#b89e52'],
    flowers: ['#7a222b', '#c23b34', '#e06443', '#f2a54a', '#ffe082']
  };

  const walkableZones = [
    zone('bazaar', 'Spice Bazaar Courtyard', 16, 540, 424, 166),
    zone('eminonu', 'Eminonu Waterfront Promenade', 440, 526, 436, 180),
    zone('pier', 'Galata Ferry Pier', 582, 456, 84, 78),
    zone('karakoy', 'Karakoy Tea Terrace', 876, 536, 388, 170)
  ];

  const config = {
    width: 1280,
    height: 720,
    zoomLevels: [1],
    defaultZoomIndex: 0,
    defaultZoneName: 'Eminonu Waterfront Promenade, Istanbul',
    palette,
    spawn: { x: 624, y: 618, dir: 'down' },
    perspective: { minY: 454, maxY: 704, minScale: 0.76, maxScale: 1.12 },
    extraSkins: [
      {
        hair: '#241c24', hairHi: '#4a3a4a', skin: '#e0a984',
        shirt: '#c23b34', shirtHi: '#e05d52', shirtShade: '#872522',
        accent: '#f2c85b', pack: '#593d32', pants: '#2c3244', boots: '#1e1924', hat: '#c23b34'
      },
      {
        hair: '#3a2822', hairHi: '#6e4d3f', skin: '#d19874',
        shirt: '#2a6f73', shirtHi: '#48999e', shirtShade: '#1b4a4d',
        accent: '#ffd77a', pack: '#6e4c36', pants: '#3b3342', boots: '#241e29', hat: null
      },
      {
        hair: '#1e1924', hairHi: '#42394d', skin: '#ebba98',
        shirt: '#d98c3f', shirtHi: '#f2b56b', shirtShade: '#9c5c24',
        accent: '#3a7d7b', pack: '#4f3a36', pants: '#293040', boots: '#1e1924', hat: '#f2e2c4'
      }
    ],
    walkableZones,
    colliders: [],
    foregroundProps: [],
    regions: [
      { tag: 'building', rect: [0, 120, 1280, 235] },
      { tag: 'water', rect: [0, 355, 1280, 150] },
      ...walkableZones.map(z => ({ tag: 'plaza', polygon: z.polygon }))
    ],
    placements: [
      ['cypress', 194, 558],
      ['bazaar', 102, 594],
      ['bosphorusLamp', 238, 556],
      ['simitCart', 302, 566],
      ['cesme', 384, 562],
      ['cypress', 432, 558],
      ['bosphorusLamp', 548, 546],
      ['bosphorusLamp', 702, 546],
      ['cayStand', 524, 616],
      ['bazaar', 762, 616],
      ['planter', 846, 554],
      ['cypress', 898, 562],
      ['tramStop', 944, 564],
      ['teaTable', 1014, 614],
      ['bosphorusLamp', 1094, 562],
      ['teaTable', 1178, 594],
      ['cypress', 1244, 564],
      ['planter', 46, 692],
      ['bench', 142, 688],
      ['bosphorusLamp', 246, 690],
      ['teaTable', 352, 684],
      ['planter', 454, 692],
      ['bench', 536, 688],
      ['bench', 632, 692],
      ['bosphorusLamp', 812, 690],
      ['bench', 958, 688],
      ['planter', 1104, 692],
      ['cypress', 1238, 704]
    ],
    landmarks: [
      story('blue_mosque', 'Blue Mosque (Sultanahmet Camii)', 92, 636,
        'Cascading lead-gray domes and six slender minarets rise into the Anatolian crimson sunset above the Historic Peninsula.',
        'Inside, more than twenty thousand hand-painted blue Iznik tiles give Sultanahmet Mosque its enduring nickname.'),
      story('spice_bazaar', 'Spice Bazaar (Misir Carsisi)', 208, 634,
        'Warm stone arches spill out the fragrance of saffron, sumac, rose petals, and freshly roasted Turkish coffee.',
        'Built in 1664 as part of the Yeni Camii complex, the L-shaped covered market still hums with merchants at dusk.'),
      story('simit_cart', 'Simit & Chestnut Cart', 304, 614,
        'Crisp sesame-crusted simit rings stack behind the gilded crimson glass of an Eminonu street cart.',
        'Paired with roasted chestnuts and a tulip glass of hot tea, simit is the quintessential taste of an Istanbul evening.'),
      story('hagia_sophia', 'Hagia Sophia (Ayasofya)', 392, 622,
        'Its monumental ochre dome floats above forty glowing clerestory windows, framed by four sturdy Ottoman minarets.',
        'Raised in 537 AD under Emperor Justinian, the great sanctuary has watched over the Golden Horn for nearly fifteen centuries.'),
      story('ottoman_cesme', 'Ottoman Stone Fountain (Cesme)', 468, 594,
        'Carved limestone and turquoise Iznik tilework frame a cool brass spout at this historic neighborhood cesme.',
        'For centuries, charitable Ottoman fountains offered fresh spring water to ferry passengers, porters, and stray cats alike.'),
      story('cay_baklava', 'Cay & Pistachio Baklava Stand', 598, 646,
        'A steaming brass semaver pours ruby-red Black Sea tea into slender waisted glasses beside trays of honeyed Gaziantep baklava.',
        'Around Eminonu, clinking tea spoons provide the gentle evening soundtrack to conversations overlooking the strait.'),
      story('ferry_pier', 'Galata Ferry Pier (Vapur Iskele)', 624, 480,
        'Step onto the timber ferry jetty where white-and-yellow Vapur steamers depart between Europe and Asia.',
        'As each ferry sounds its brass horn, flocks of Bosphorus seagulls wheel overhead hoping for tossed pieces of simit.'),
      story('topkapi', 'Topkapi Palace & Seraglio Point', 706, 578,
        'Dark Mediterranean cypresses crown the terraced headland where Ottoman sultans ruled for four hundred years.',
        'From the Tower of Justice to the marble kiosks, Topkapi commands the meeting point of the Golden Horn and Sea of Marmara.'),
      story('maidens_tower', 'Maiden\'s Tower (Kiz Kulesi)', 872, 596,
        'On a tiny rocky islet in the middle of the Bosphorus, the whitewashed Kiz Kulesi lights its golden lantern at dusk.',
        'Once a Byzantine watchtower and Ottoman lighthouse, it stands as one of Istanbul\'s most romantic silhouettes.'),
      story('galata_bridge', 'Galata Bridge & Fishermen', 974, 636,
        'Rows of local anglers cast their lines from the upper deck of Galata Bridge while fish restaurants glow warmly below.',
        'Across the double-deck span, the nostalgic red tram rings its bell as it connects Karakoy and the old peninsula.'),
      story('galata_tower', 'Galata Tower & Beyoglu Hills', 1094, 622,
        'Topped by its steep conical lead roof, the medieval Genoese stone tower rises high above the terraced rooftops of Karakoy.',
        'Built in 1348 as the Tower of Christ, its circular balcony offers a sweeping panorama of both continents.'),
      story('karakoy_terrace', 'Karakoy Tea Terrace & Street Cats', 1174, 650,
        'Low woven stools and hammered brass tables gather friends along the Karakoy quay as twilight settles over the water.',
        'Well-fed Istanbul street cats nap peacefully on the warm stone balustrade, beloved guardians of every waterfront corner.')
    ],
    npcSpawns: guests({
      bazaar: [
        [38, 620],
        [76, 642, 'photographer'],
        [118, 658],
        [164, 636, null, [[264, 636]]],
        [196, 666],
        [236, 594],
        [278, 608, null, [[344, 608]]],
        [314, 648, 'busker'],
        [346, 628],
        [388, 596, null, [[444, 596]]],
        [416, 656],
        [162, 592],
        [214, 580]
      ],
      eminonu: [
        [476, 636, null, [[562, 654]]],
        [496, 582, 'photographer'],
        [534, 570],
        [566, 564, null, [[688, 564]]],
        [604, 496, 'photographer'],
        [648, 488, null, [[648, 548]]],
        [608, 530, null, [[608, 586]]],
        [636, 586],
        [664, 620, 'busker'],
        [682, 590],
        [702, 646, null, [[784, 646]]],
        [734, 562],
        [798, 574, 'photographer'],
        [828, 618],
        [854, 646, null, [[762, 662]]],
        [510, 666]
      ],
      karakoy: [
        [898, 624, null, [[978, 624]]],
        [918, 654],
        [942, 598, 'photographer'],
        [976, 650],
        [1024, 644],
        [1048, 638, null, [[1134, 638]]],
        [1078, 594],
        [1116, 604, 'busker'],
        [1142, 660, null, [[1038, 666]]],
        [1186, 632],
        [1218, 614, 'photographer'],
        [1238, 648],
        [1202, 672],
        [936, 636, null, [[876, 636]]],
        [1008, 672]
      ],
      strollers: [
        [164, 616, null, [[288, 616]]],
        [330, 660, null, [[428, 660]]],
        [468, 612, null, [[468, 664]]],
        [670, 664, null, [[586, 664]]],
        [746, 672, null, [[862, 672]]],
        [884, 586, null, [[958, 586]]],
        [1072, 604, null, [[1136, 604]]],
        [1132, 678, null, [[1204, 678]]],
        [56, 656, null, [[124, 656]]],
        [274, 668, null, [[196, 668]]]
      ]
    }, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]),
    birds: [0, 1, 2, 3, 4, 5].map(i => ({
      x: 160 + i * 44,
      y: 74 + (i % 3) * 16,
      speed: 13 + (i % 3) * 2,
      amp: 5,
      phase: i * 1.05
    })),
    effects: {
      outline: palette.outline,
      crowdStreams: [
        { minX: 30, maxX: 430, baseY: 356, spreadY: 4, count: 22, scale: 'small', layer: 'behind' },
        { minX: 866, maxX: 1254, baseY: 374, spreadY: 2, count: 20, scale: 'small', layer: 'behind' }
      ],
      watercraft: [
        { type: 'kayak', x: 210, minX: 36, maxX: 540, y: 424, speed: 8, dir: 1 },
        { type: 'sailboat', x: 420, minX: 84, maxX: 650, y: 396, speed: 7, dir: -1 },
        { type: 'kayak', x: 740, minX: 690, maxX: 1080, y: 468, speed: 6, dir: 1 }
      ],
      beacons: [
        { x: 1072, y: 112, speed: 1.8, phase: 0.0, coreSize: 3, glowSize: 9 },
        { x: 172, y: 124, speed: 1.5, phase: 0.8, coreSize: 2, glowSize: 7 },
        { x: 446, y: 130, speed: 1.5, phase: 1.6, coreSize: 2, glowSize: 7 },
        { x: 804, y: 368, speed: 2.2, phase: 0.4, coreSize: 2, glowSize: 7 }
      ],
      flickerLights: [
        { x: 102, y: 556, color: '#ffd77a', size: 5, speed: 2.8, phase: 0.2 },
        { x: 302, y: 540, color: '#ffbd59', size: 4, speed: 2.4, phase: 0.9 },
        { x: 524, y: 576, color: '#ffe082', size: 5, speed: 3.1, phase: 1.5 },
        { x: 762, y: 576, color: '#70e0d4', size: 5, speed: 2.6, phase: 2.2 },
        { x: 1014, y: 598, color: '#ffd77a', size: 4, speed: 2.1, phase: 2.9 }
      ]
    }
  };

  PC.registerWorld('istanbul', {
    config,
    theme: { '--ui-accent': '#f0a854' }
  });
})(window);
