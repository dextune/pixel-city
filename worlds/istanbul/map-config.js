/* Istanbul elevated Galata Tower hillside panorama overlooking cascading
   Karakoy/Beyoglu terracotta rooftops, the nostalgic red Istiklal tramway,
   the upper-right diagonal Golden Horn & Galata Bridge, Hagia Sophia, the
   Blue Mosque, and the Grand Bazaar archway forecourt at golden-rose sunset.
   0-175    Golden-rose Ottoman sunset sky | Crescent moon | Galata spire & minarets
   130-445  Hagia Sophia & Blue Mosque | Diagonal Golden Horn | Cascading rooftops
   452-516  Cobblestone Istiklal Avenue tramway | Galata Tower base | Grand Bazaar arch
   518-719  Galata Cobblestone Plaza | Carpet Pavilion | Tea/Tavla Terrace | Bazaar Forecourt */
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
    paving: '#c7b398',
    tile: '#dfd0b8',
    grout: '#827164',
    glass: '#283044',
    leaves: ['#1e362b', '#2c4f3b', '#3f6b49', '#6e8c4c', '#b89e52'],
    flowers: ['#7a222b', '#c23b34', '#e06443', '#f2a54a', '#ffe082']
  };

  const walkableZones = [
    zone('galata_plaza', 'Galata Tower Cobblestone Plaza', 16, 518, 966, 188),
    zone('bazaar_forecourt', 'Grand Bazaar Archway Forecourt', 970, 600, 294, 106)
  ];


  const config = {
    width: 1280,
    height: 720,
    zoomLevels: [1, 1.5, 2, 3],
    defaultZoomIndex: 0,
    defaultZoneName: 'Galata Tower Cobblestone Plaza, Istanbul',
    palette,
    spawn: { x: 540, y: 636, dir: 'down' },
    perspective: { minY: 518, maxY: 706, minScale: 0.80, maxScale: 1.12 },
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
      { tag: 'landmark', rect: [18, 58, 160, 457] },
      { tag: 'building', rect: [165, 260, 465, 195] },
      { tag: 'building', rect: [520, 125, 750, 195] },
      { tag: 'water', polygon: [[455, 326], [980, 298], [1280, 290], [1280, 428], [760, 412], [585, 386]] },
      { tag: 'road', rect: [0, 452, 994, 64] },
      { tag: 'building', rect: [990, 420, 290, 175] },
      ...walkableZones.map(z => ({ tag: 'plaza', polygon: z.polygon }))
    ],
    placements: [
      ['cypress', 42, 548],
      ['cesme', 112, 560],
      ['cypress', 172, 538],
      ['bosphorusLamp', 212, 542],
      ['bazaar', 250, 612],
      ['catSteps', 114, 624],
      ['simitCart', 436, 562],
      ['bosphorusLamp', 500, 540],
      ['tramStop', 576, 548],
      ['cypress', 646, 538],
      ['bosphorusLamp', 734, 542],
      ['cypressPlanter', 810, 544],
      ['cayStand', 855, 624],
      ['cypress', 940, 544],
      ['bosphorusLamp', 964, 564],
      ['teaTable', 384, 656],
      ['teaTable', 708, 654],
      ['nazarRack', 1034, 632],
      ['teaTable', 1152, 658],
      ['cypressPlanter', 1234, 634],
      ['planter', 54, 694],
      ['bosphorusLamp', 146, 692],
      ['bench', 268, 694],
      ['planter', 482, 694],
      ['bosphorusLamp', 584, 694],
      ['bench', 814, 694],
      ['cypressPlanter', 924, 694],
      ['bosphorusLamp', 1066, 694],
      ['catSteps', 1214, 694]
    ],
    landmarks: [
      story('galata_tower', 'Galata Tower (Galata Kulesi)', 76, 588,
        'Raised in 1348 by Genoese merchants, this colossal cylindrical limestone tower anchors the steep Beyoglu ridge.',
        'From its corbelled circular observation balcony beneath the conical slate spire, all of Europe and Asia unfold below.'),
      story('ottoman_cesme', 'Galata Stone Fountain (Cesme)', 156, 586,
        'Carved limestone and turquoise Iznik floral tilework frame a cool brass spout at the foot of Galata Hill.',
        'For centuries, charitable neighborhood fountains refreshed hillside travelers, tram conductors, and street cats alike.'),
      story('carpet_pavilion', 'Anatolian Kilim & Mosaic Lantern Pavilion', 252, 638,
        'Hand-woven Anatolian kilims in crimson, saffron, and teal hang beneath glowing constellations of stained-glass lanterns.',
        'Each diamond motif carries centuries-old nomadic blessings of abundance, safe journeys, and warm hospitality.'),
      story('beyoglu_rooftops', 'Karakoy & Beyoglu Cumba Rooftops', 344, 558,
        'Stepped Ottoman townhouses with overhanging wooden cumba bay windows cascade down the slope toward the Golden Horn.',
        'Dark Mediterranean cypresses rise between weathered terracotta roofs as twilight lights flicker on across the hill.'),
      story('simit_cart', 'Istiklal Simit & Chestnut Cart', 438, 594,
        'Crisp sesame-crusted simit rings stack inside the gilded red glass cabinet of a classic Beyoglu street cart.',
        'Paired with roasted chestnuts and a hot glass of tea, simit is the unmistakable taste of an Istanbul sunset.'),
      story('istiklal_tram', 'Nostalgic Red Istiklal Caddesi Tram', 576, 578,
        'Clanging its brass bell along stone-set rails, Istanbul\'s crimson vintage tram glides between Taksim and Tunel.',
        'Overhead sparks dance along the catenary wire as riders lean out to wave at musicians and pedestrians along the terrace.'),
      story('golden_horn_bridge', 'Golden Horn & Diagonal Galata Bridge', 686, 558,
        'Below the hillside, the sparkling Golden Horn meets the Bosphorus while anglers cast lines along the Galata Bridge.',
        'Classic white-and-yellow Sehir Hatlari vapur ferries steam gracefully between European and Anatolian shores.'),
      story('hagia_sophia', 'Hagia Sophia (Ayasofya)', 604, 622,
        'Across the Golden Horn, Hagia Sophia\'s monumental terracotta-rose dome floats above forty glowing clerestory windows.',
        'Completed in 537 AD and framed by four Ottoman minarets, it has watched over Istanbul\'s skyline for fifteen centuries.'),
      story('blue_mosque', 'Blue Mosque (Sultanahmet Camii)', 764, 586,
        'Cascading blue-gray lead domes and six slender minarets soar into the golden-rose sunset over the Historic Peninsula.',
        'At dusk, glowing mahya light strands illuminate the sky between its central minarets above twenty thousand blue Iznik tiles.'),
      story('cay_baklava', 'Turkish Tea, Baklava & Tavla Terrace', 855, 650,
        'A steaming brass semaver pours ruby Black Sea tea beside trays of honeyed pistachio baklava and clacking backgammon boards.',
        'Friends linger over Turkish coffee and tavla matches as the evening breeze drifts up from the Golden Horn.'),
      story('nazar_charms', 'Nazar Evil-Eye Charms & Street Cats', 1034, 662,
        'Cobalt-blue glass Nazar boncugu charms catch the sunset light outside the bazaar, warding off bad luck for travelers.',
        'Curled on the warm stone steps below, well-fed Istanbul street cats nap peacefully as beloved guardians of the quarter.'),
      story('grand_bazaar', 'Grand Bazaar (Kapalicarsi) Portal', 1136, 616,
        'Beneath banded Ottoman limestone-and-brick arches and turquoise tilework, glowing mosaic lamps beckon into the Grand Bazaar.',
        'Founded in 1461, its labyrinth of sixty vaulted streets still hums with goldsmiths, spice merchants, and carpet weavers.')
    ],
    npcSpawns: guests({
      galata_west: [
        [36, 594],
        [62, 636, 'photographer'],
        [84, 658],
        [152, 620, null, [[152, 664]]],
        [182, 574, null, [[320, 574]]],
        [184, 646],
        [214, 660, 'busker'],
        [284, 654],
        [324, 608, null, [[324, 666]]],
        [346, 586],
        [136, 540],
        [258, 558, 'photographer'],
        [90, 678, null, [[192, 678]]],
        [308, 634]
      ],
      istiklal_terrace: [
        [372, 540, null, [[372, 596]]],
        [398, 604, 'photographer'],
        [478, 578, null, [[542, 578]]],
        [516, 606],
        [538, 556, 'photographer'],
        [612, 566, null, [[698, 566]]],
        [624, 596],
        [658, 626, 'busker'],
        [692, 592],
        [726, 572, null, [[786, 572]]],
        [758, 614],
        [784, 588, 'photographer'],
        [882, 564, null, [[882, 594]]],
        [914, 586]
      ],
      plaza_center: [
        [446, 624, null, [[518, 624]]],
        [462, 658],
        [520, 668, null, [[644, 668]]],
        [566, 616],
        [594, 648, 'photographer'],
        [634, 660],
        [746, 636],
        [768, 668, null, [[868, 668]]],
        [802, 644],
        [896, 652],
        [932, 620, null, [[932, 664]]],
        [960, 638, null, [[1006, 638]]],
        [432, 668],
        [338, 676]
      ],
      bazaar_forecourt: [
        [988, 666, null, [[1046, 666]]],
        [1002, 618, 'photographer'],
        [1078, 618, null, [[1174, 618]]],
        [1086, 654],
        [1112, 636, 'busker'],
        [1116, 680, null, [[1182, 680]]],
        [1164, 626],
        [1198, 654, 'photographer'],
        [1218, 666],
        [1246, 660],
        [1066, 668],
        [996, 682],
        [1188, 632]
      ],
      strollers: [
        [204, 636, null, [[316, 636]]],
        [438, 608, null, [[512, 608]]],
        [616, 612, null, [[736, 612]]],
        [764, 654, null, [[874, 654]]],
        [978, 650, null, [[1084, 650]]]
      ]
    }, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]),
    birds: [0, 1, 2, 3, 4, 5].map(i => ({
      x: 210 + i * 136,
      y: 54 + (i % 3) * 18,
      speed: 14 + (i % 3) * 3,
      amp: 5,
      phase: i * 1.1
    })),
    effects: {
      outline: palette.outline,
      crowdStreams: [
        { minX: 168, maxX: 966, baseY: 462, spreadY: 3, count: 16, scale: 'small', layer: 'behind' }
      ],
      beacons: [
        { x: 97, y: 44, speed: 1.8, phase: 0.0, coreSize: 3, glowSize: 9 },
        { x: 675, y: 142, speed: 1.5, phase: 0.7, coreSize: 2, glowSize: 7 },
        { x: 1048, y: 140, speed: 1.6, phase: 1.4, coreSize: 2, glowSize: 7 }
      ],
      flickerLights: [
        { x: 250, y: 566, color: '#ffd77a', size: 5, speed: 2.8, phase: 0.2 },
        { x: 436, y: 534, color: '#ffbd59', size: 4, speed: 2.3, phase: 0.9 },
        { x: 576, y: 522, color: '#ffe082', size: 4, speed: 2.6, phase: 1.5 },
        { x: 855, y: 580, color: '#70e0d4', size: 5, speed: 3.0, phase: 2.1 },
        { x: 1034, y: 598, color: '#ffd77a', size: 4, speed: 2.4, phase: 2.7 },
        { x: 1136, y: 514, color: '#ffcf75', size: 6, speed: 2.9, phase: 0.5 }
      ]
    }
  };

  config.ascent=[[535,539],[535,457],[514,441],[436,435],[397,415],[339,415],[296,392],[258,392],[235,371],[180,371]];
  config.crossing=[[535,456],[566,399],[643,371],[734,344],[835,313]];
  PC.Craft.route(config,'Cumba steps',config.ascent,21,7);
  PC.Craft.route(config,'Galata crossing',config.crossing,16,6);
  config.landmarks.push(
    story('fish','Galata anglers',734,344,
      'Lines cast from the rail trace silver arcs over the estuary.',
      'The fish merchants have set out their grills under the bridge.',27),
    story('balcony','Galata balconies',181,371,
      'The enclosed balconies project over the stairs like a wooden canopy.',
      'From here the evening tram sounds like a bell in a music box.',26)
  );
  PC.registerWorld('istanbul', {
    config,
    theme: { '--ui-accent': '#f0a854' }
  });
})(window);
