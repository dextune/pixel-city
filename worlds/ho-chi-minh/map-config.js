/* District 1, from the Ben Thanh fruit sellers to the waterbus and Nguyen Hue walking street. */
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
    zone('district0', 'Ben Thanh', 20, 505, 469, 93),
    zone('district1', 'Woven baskets', 116, 565, 207, 47),
    zone('district2', 'Lantern alley', 276, 510, 238, 84),
    zone('district3', 'Nguyen Hue', 478, 529, 270, 159),
    {id: 'district4', name: 'Walking street', polygon: [[516, 487], [672, 520], [747, 565], [648, 648], [518, 562]]},
    {id: 'district5', name: 'Waterbus crossing', polygon: [[745, 423], [826, 439], [817, 558], [745, 590]]},
    {id: 'district6', name: 'Bach Dang quay', polygon: [[631, 393], [744, 418], [871, 458], [976, 508], [1261, 556], [1261, 622], [1097, 569], [961, 515], [844, 480], [679, 439]]},
    zone('district7', 'Waterbus', 1000, 460, 62, 80),
    {id: 'district8', name: 'Flower walk', polygon: [[697, 554], [766, 543], [896, 577], [1032, 634], [1112, 690], [737, 686]]},
    zone('district9', 'Food court', 426, 592, 167, 92)
  ];

  const config = {
    width: 1280,
    height: 720,
    zoomLevels: [1, 1.5, 2, 3],
    defaultZoomIndex: 0,
    defaultZoneName: 'Nguyen Hue Walking Street',
    palette,
    spawn: { x: 584, y: 585, dir: 'up' },
    perspective: { minY: 308, maxY: 704, minScale: 0.76, maxScale: 1.13 },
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
    regions: walkableZones.map(z => ({ tag: 'plaza', polygon: z.polygon })),
    placements: [
      ['scooter', 52, 524],
      ['lamp', 198, 520],
      ['lanternArch', 326, 529],
      ['phoCart', 414, 540],
      ['coffeeStools', 268, 570],
      ['coffeeStools', 379, 587],
      ['westPalm', 538, 558],
      ['tropicalPalm', 46, 696],
      ['scooter', 463, 686],
      ['lamp', 695, 548],
      ['lotusFountain', 652, 637],
      ['lamp', 584, 688],
      ['bench', 738, 682],
      ['tropicalPalm', 860, 686],
      ['planter', 796, 673],
      ['scooter', 934, 681],
      ['westPalm', 1147, 593],
      ['bench', 1222, 596],
      ['tropicalPalm', 1240, 707],
      ['scooter', 1034, 684],
      ['lamp', 418, 616]
    ],
    landmarks: [
      story('ben-thanh', 'Ben Thanh Market', 129, 523,
        'Under the four-sided clock tower, spice stalls and fabric alleys hum from dawn. Steam rises from bowls of bun bo Hue near the south gate.',
        'Built in 1914, Ben Thanh remains Saigon\'s compass point—by sunset, the night-market tents unfold right into the plaza.'),
      story('notre-dame', 'Saigon Notre-Dame Basilica', 58, 558,
        'Twin red-brick bell towers rise above the tamarind trees, laid with kiln-fired Marseille bricks that still glow warm coral in the late sun.',
        'Every evening, locals gather on the square outside to sip iced milk coffee while the evening bells echo across District 1.'),
      story('post-office', 'Saigon Central Post Office', 227, 554,
        'Ochre stucco arches, green louvered shutters, and a grand vaulted iron roof frame the city\'s most beloved French-colonial hall.',
        'Inside beneath the giant clock, antique wooden telephone booths still stand beside counters stamping postcards to the world.'),
      story('bui-vien', 'Bui Vien Lantern Alley', 319, 548,
        'Strings of crimson and saffron lanterns crisscross the narrow tube-houses as neon signs flicker awake for the tropical night.',
        'Music spills from open-air shophouses while travelers and Saigon locals trade stories over cold drinks on the curb.'),
      story('street-food', 'Banh Mi & Pho Street Food Row', 438, 575,
        'Simmering beef broth perfumed with star anise and charred ginger drifts past a cart stacking crisp, crackling banh mi baguettes.',
        'Pull up a low blue plastic stool—the best meals in Ho Chi Minh City are always served two feet above the sidewalk.'),
      story('opera-house', 'Saigon Opera House', 521, 552,
        'White Beaux-Arts arches and sculpted stone reliefs catch the golden hour along Lam Son Square, crowned by a slate-blue mansard roof.',
        'Opened in 1900 as the Municipal Theatre, its grand steps now host evening concerts and bamboo-circus performances.'),
      story('nguyen-hue', 'Nguyen Hue Walking Street & City Hall', 598, 638,
        'The wide granite promenade stretches straight toward the ochre clock tower of City Hall, lined with palms, lotus fountains, and evening strollers.',
        'Once a bustling canal feeding the Saigon River, the boulevard transforms into an open-air living room every sunset.'),
      story('cafe-apartments', 'Cafe Apartments (42 Nguyen Hue)', 676, 428,
        'A 1960s nine-story apartment block glows like a honeycomb of independent coffee roasters, matcha bars, and indie boutiques.',
        'Each tiny balcony frames a different neon sign—take the narrow stairs or the vintage elevator to watch the boulevard below.'),
      story('bitexco', 'Bitexco Financial Tower', 802, 447,
        'Shaped like a blooming lotus bud of blue-steel glass, Bitexco\'s cantilevered helipad juts dramatically out from the 52nd floor.',
        'Its silhouette anchored modern Saigon\'s skyline in 2010, reflecting the sunset right over the curve of the river.'),
      story('bach-dang', 'Saigon River & Bach Dang Wharf', 1031, 476,
        'From the timber waterbus pier, cool river breezes sweep past bobbing commuter catamarans and lantern-lit dinner cruise boats.',
        'Watch the jade current carry hyacinths downstream as the city lights double across the water.'),
      story('ba-son', 'Ba Son Bridge (Thu Thiem 2)', 911, 489,
        'A sweeping asymmetric white pylon leans gracefully above the Saigon River, fanning steel harp cables to link District 1 with Thu Thiem.',
        'Opened in 2022, its curved silhouette frames the eastern river bend like a modern sail against the dusk.'),
      story('landmark-81', 'Landmark 81', 1191, 556,
        'Bundled glass tubes inspired by traditional bamboo stalks soar 461 meters above Vinhomes Central Park into the violet evening sky.',
        'As Vietnam\'s tallest supertall spire, its glowing crown beacon guides riverboats and evening flights across the Mekong delta.')
    ],
    npcSpawns: guests({
      visitors: [
        [914,655,null,null,'left'],
        [802,575,null,[[734,607],[758,579]]],
        [434,679,null,[[454,587],[466,527]]],
        [706,683,null,[[714,539],[722,603]]],
        [1086,555,null,[[1018,507]]],
        [1086,683,null,[[1038,651]]],
        [686,563,'photographer',null,'up'],
        [906,591,null,[[1030,643],[850,631]]],
        [1246,607,'photographer',null,'up'],
        [138,595,null,[[194,571],[238,519]]],
        [778,511,null,[[678,587],[798,603]]],
        [758,631,null,[[734,555],[662,567]]],
        [826,679,null,null,'up'],
        [498,611,null,[[598,631],[538,635]]],
        [634,519,null,[[534,499],[666,591]]],
        [294,595,null,[[314,555],[350,551]]],
        [1006,639,null,[[850,579],[826,663]]],
        [546,511,null,[[614,547],[730,579]]],
        [522,675,'photographer',null,'left'],
        [462,519,null,[[550,663],[590,639]]],
        [1002,683,null,[[910,591],[866,611]]],
        [210,607,null,[[210,567],[106,547]]],
        [274,511,null,[[126,563],[214,551]]],
        [626,679,null,[[830,635],[786,651]]],
        [834,615,null,null,'up'],
        [986,519,null,[[1150,551],[1098,547]]],
        [1054,523,'photographer',null,'up'],
        [738,431,null,[[838,471],[702,419]]],
        [734,535,null,[[710,655],[802,627]]],
        [470,651,null,[[646,531],[506,595]]],
        [394,511,'photographer',null,'up'],
        [30,587,null,[[118,543],[70,563]]],
        [698,599,null,[[614,571],[726,571]]],
        [658,647,null,[[706,683]]],
        [186,579,null,[[134,527],[78,531]]],
        [26,511,'photographer',null,'up'],
        [386,555,null,null,'left'],
        [750,595,null,[[626,547],[582,591]]],
        [122,559,null,[[150,515],[174,607]]],
        [1142,575,null,[[1034,515]]],
        [758,475,null,[[770,639],[806,475]]],
        [858,467,null,[[710,423],[818,455]]],
        [610,551,'photographer',null,'up'],
        [182,515,null,[[98,579],[150,603]]],
        [654,403,null,[[838,467],[714,439]]],
        [846,647,null,[[902,627],[834,575]]],
        [1246,563,null,[[1038,531],[1166,555]]],
        [942,623,null,[[898,595],[990,683]]],
        [890,627,null,null,'up'],
        [466,551,null,[[602,587],[478,643]]],
        [630,599,null,[[566,571],[570,519]]],
        [534,583,null,[[574,643],[442,667]]],
        [482,575,null,[[506,535],[558,675]]],
        [434,619,null,[[630,587],[518,627]]],
        [798,543,'photographer',null,'left'],
        [574,667,null,[[434,547],[582,603]]],
        [550,635,null,[[446,603],[506,583]]],
        [850,571,null,[[750,627],[694,651]]],
        [818,487,null,[[682,671],[770,591]]],
        [82,515,null,[[254,535],[198,539]]],
        [562,535,null,null,'up'],
        [654,543,null,[[514,591],[622,563]]],
        [590,511,null,[[602,663],[502,543]]],
        [878,675,null,[[918,603],[858,599]]],
        [770,671,null,[[766,471],[770,539]]],
        [346,583,null,[[286,607],[122,603]]],
        [82,587,'photographer',null,'up'],
        [702,643,null,[[714,571],[774,627]]],
        [338,511,null,[[370,563]]],
        [1126,539,null,[[1198,559]]]
      ]
    }, [10,4,9,2,5,6,8,1,10,3,7,9]),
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
      watercraft: [
        { type: 'yacht', x: 899, minX: 805, maxX: 1265, y: 364, speed: 11, dir: 1 },
        { type: 'kayak', x: 1090, minX: 1088, maxX: 1265, y: 443, speed: 9, dir: -1 }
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
