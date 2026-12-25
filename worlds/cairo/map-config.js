/* Cairo at blazing Sahara sunset: Golden Giza Plateau (Great Pyramids of
   Menkaure, Khafre & Khufu and the monumental Great Sphinx), Cairo Tower &
   upper-right Nile Oasis valley bend, Mokattam Cliff Citadel of Saladin &
   Mosque of Muhammad Ali, rolling Sahara dunes with camel caravan trail,
   and a stepped Khan el-Khalili Sandstone Bazaar Courtyard & Arched Souk Alley.
   0-220    Blazing 10-band desert sunset sky | Colossal setting sun | Stars & clouds
   95-435   Great Pyramids & Great Sphinx | Cairo Tower & Nile Bend | Citadel Cliff
   390-488  Rolling Sahara golden sand dunes | Oasis palm groves | Camel caravan trail
   470-720  Stepped Giza Overlook Terrace | Souk Courtyard & Fountain | Khan el-Khalili Gate */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const { zone, story, guests } = PC.WorldLayout;

  const palette = {
    outline: '#1f1410',
    lampGlow: '#ffd275',
    light: '#fff0cf',
    shade: '#5e4030',
    stone: '#dfc08e',
    stucco: '#f2dbb1',
    roof: '#94563b',
    copper: '#c94932',
    paving: '#c99c6b',
    tile: '#e3c090',
    grout: '#7a563a',
    glass: '#241d29',
    leaves: ['#1c3b28', '#2c5938', '#447d4a', '#6aa35d', '#98c977'],
    flowers: ['#2c5938', '#447d4a', '#cf3a4f', '#f06277', '#ffbe55']
  };

  const walkableZones = [
    zone('giza_overlook', 'Giza Plateau Overlook Terrace', 16, 500, 450, 208),
    zone('souk_courtyard', 'Khan el-Khalili Souk Courtyard', 450, 516, 515, 192),
    zone('souk_upper_walk', 'Sahara Dune Overlook Walk', 450, 486, 515, 40),
    zone('khan_alley', 'Khan el-Khalili Arched Souk Alley', 955, 604, 308, 104)
  ];


  const config = {
    width: 1280,
    height: 720,
    zoomLevels: [1, 1.5, 2, 3],
    defaultZoomIndex: 0,
    defaultZoneName: 'Khan el-Khalili Souk Courtyard, Cairo',
    palette,
    spawn: { x: 580, y: 636, dir: 'down' },
    perspective: { minY: 482, maxY: 706, minScale: 0.78, maxScale: 1.12 },
    extraSkins: [
      // White galabeya with crimson sash
      {
        hair: '#1f1612', hairHi: '#423027', skin: '#d9a47c',
        shirt: '#f2e8d5', shirtHi: '#fffaf0', shirtShade: '#c9bba3',
        accent: '#c93832', pack: '#8c5a38', pants: '#e3d7c1', boots: '#5c3b28', hat: '#f2e8d5'
      },
      // Indigo-and-gold kaftan
      {
        hair: '#1c1512', hairHi: '#3d2e26', skin: '#c99067',
        shirt: '#274373', shirtHi: '#3e63a1', shirtShade: '#192b4d',
        accent: '#f0b849', pack: '#b83b32', pants: '#1f355c', boots: '#3d281c', hat: '#274373'
      },
      // Desert explorer linen shirt with sun hat
      {
        hair: '#4a3322', hairHi: '#6e4d35', skin: '#e8bc96',
        shirt: '#d6be92', shirtHi: '#edd8b2', shirtShade: '#a38b62',
        accent: '#287a78', pack: '#6e472b', pants: '#735a42', boots: '#3b291d', hat: '#cfa974'
      }
    ],
    walkableZones,
    colliders: [],
    foregroundProps: [],
    regions: [
      { tag: 'building', rect: [0, 96, 1280, 326] },
      { tag: 'water', rect: [715, 355, 325, 65] },
      ...walkableZones.map(z => ({ tag: 'plaza', polygon: z.polygon }))
    ],
    placements: [
      // Left Sandstone Desert Overlook & Ancient Obelisk Terrace (x=16..460)
      ['datePalm', 42, 542],
      ['obelisk', 106, 558],
      ['brassLamp', 158, 524],
      ['papyrusStand', 206, 546],
      ['brassLamp', 276, 524],
      ['spiceStall', 320, 612],
      ['datePalm', 414, 536],

      // Central Asymmetrical Souk Courtyard & Octagonal Desert Fountain (x=460..965)
      ['brassLamp', 478, 514],
      ['lanternRack', 496, 582],
      ['carpetRack', 554, 534],
      ['teaTable', 618, 580],
      ['brassLamp', 642, 508],
      ['courtyardFountain', 710, 592],
      ['brassLamp', 778, 508],
      ['datePalm', 834, 518],
      ['koshariStall', 910, 612],
      ['brassLamp', 948, 518],

      // Lower Khan el-Khalili Arched Souk Alley & El Fishawi Mirror Café (x=965..1260)
      ['carpetRack', 1024, 636],
      ['papyrusStand', 1114, 636],
      ['teaTable', 1204, 638],

      // Foreground southern rim lanterns, rugs, benches & date palm
      ['brassLamp', 48, 694],
      ['carpetRack', 156, 694],
      ['bench', 268, 694],
      ['teaTable', 378, 694],
      ['brassLamp', 514, 694],
      ['bench', 642, 694],
      ['teaTable', 814, 694],
      ['brassLamp', 984, 694],
      ['brassLamp', 1158, 694],
      ['datePalm', 1244, 698]
    ],
    landmarks: [
      story('great_pyramids', 'Great Pyramids of Giza', 62, 594,
        'Soaring above the western Sahara rise the limestone tombs of Menkaure, Khafre, and Khufu, blazing burnt gold in the desert dusk.',
        'For over 4,500 years these monumental wonders have watched over Egypt, Khafre still crowned with its original smooth white casing.'),
      story('granite_obelisk', 'Aswan Rose-Granite Obelisk', 106, 580,
        'Hewn from warm Aswan rose granite and banded with gilded hieroglyphs, this desert-terrace obelisk echoes the sun shafts of Heliopolis.',
        'Its tapered pyramidion tip catches the last saffron rays sinking between the Great Pyramids across the plateau.'),
      story('papyrus_workshop', 'Papyrus Scroll & Pottery Stand', 206, 574,
        'Master artisans press Nile reed strips into golden papyrus sheets, painting ancient lotus blossoms and Eye of Horus talismans by hand.',
        'Beside the easel sit hand-thrown terracotta amphorae and turquoise-glazed jars cooled by the dry evening breeze.'),
      story('spice_bazaar', 'Khan el-Khalili Spice Bazaar', 320, 636,
        'Steep pyramids of crimson paprika, golden turmeric, saffron threads, and deep sumac perfume the terrace beneath striped bazaar awnings.',
        'Pierced brass fanous lanterns cast warm honeycomb patterns across cedar counters piled high with desert herbs and incense.'),
      story('great_sphinx', 'Monumental Great Sphinx', 392, 576,
        'Carved directly from the Giza limestone bedrock, the Great Sphinx crouches majestically in the desert basin guarding the plateau.',
        'Between its outstretched paws rests the ancient Dream Stele, bathed in sunset amber as camel caravans pass along the dune ridge.'),
      story('lantern_merchant', 'Brass Fanous Lantern Rack', 496, 612,
        'At the sandstone steps leading down into the souk courtyard, jewel-toned brass fanous lanterns sway gently in the twilight air.',
        'Craftsmen hammer thousands of tiny geometric stars into each brass housing so every candle glows like a miniature desert sky.'),
      story('sahara_caravan', 'Sahara Dune Caravan Trail', 594, 502,
        'Wind-sculpted golden dunes sweep below the courtyard parapet, dotted with emerald date-palm oasis groves in every hollow.',
        'Follow the ridgeline to spot a robed Bedouin guide leading a rhythmic camel caravan eastward before the desert chill settles in.'),
      story('courtyard_fountain', 'Octagonal Souk Courtyard Fountain', 710, 616,
        'Inlaid with hand-cut turquoise Zellige ceramics, this octagonal sandstone fountain cools the bustling heart of the bazaar courtyard.',
        'Water arcs softly from its tiered brass lotus chalice, filling the square with soothing ripples amidst lively evening chatter.'),
      story('cairo_tower', 'Cairo Tower & Nile Oasis Bend', 802, 502,
        'Rising 187 meters above a shimmering turquoise bend of the Nile valley, Cairo Tower weaves concrete into a blooming lotus lattice.',
        'Below its glowing revolving restaurant, a lone white-sailed felucca drifts quietly past emerald river palms.'),
      story('koshari_kiosk', 'Cairo Koshari & Mint Tea Kiosk', 910, 638,
        'Steaming copper cauldrons serve Egypt\'s beloved koshari: layered rice, lentils, macaroni, chickpeas, crispy onions, and spiced tomato sauce.',
        'Wash down a piping-hot bowl with freshly steeped shai bil na\'naa sweet mint tea poured high from a gleaming brass samovar.'),
      story('khan_el_khalili', 'Khan el-Khalili Grand Archway', 1062, 662,
        'Founded as a Mamluk caravanserai in 1382, Cairo\'s legendary grand souk opens beneath soaring carved-sandstone horseshoe arches.',
        'Inside the lantern-lit alley, handwoven crimson kilims, hammered copper trays, and antique brassware spill onto the terracotta flags.'),
      story('el_fishawi_citadel', 'El Fishawi Café & Saladin Citadel', 1202, 666,
        'Beneath the looming Mokattam cliffs—crowned by the medieval Saladin Citadel and alabaster Mosque of Muhammad Ali—glows El Fishawi Café.',
        'Pouring cardamom coffee and mint tea since 1773 behind carved mashrabiya bays and gilded mirrors, it is Islamic Cairo\'s timeless salon.')
    ],
    npcSpawns: guests({
      giza_overlook: [
        [34, 584, 'photographer'],
        [68, 568],
        [84, 628, null, [[192, 628]]],
        [136, 594],
        [164, 566, 'photographer'],
        [204, 614, null, [[248, 614]]],
        [236, 578],
        [256, 650, 'busker'],
        [298, 558, null, [[376, 558]]],
        [344, 644],
        [388, 618],
        [418, 574, 'photographer'],
        [436, 638, null, [[340, 656]]],
        [104, 666],
        [196, 658]
      ],
      souk_upper: [
        [474, 496, 'photographer'],
        [520, 498, null, [[616, 498]]],
        [562, 506],
        [614, 548],
        [670, 502, null, [[748, 502]]],
        [710, 526, 'photographer'],
        [764, 536],
        [808, 544],
        [866, 504, 'photographer'],
        [902, 538, null, [[838, 554]]],
        [934, 556]
      ],
      souk_courtyard: [
        [466, 632, null, [[548, 632]]],
        [482, 664],
        [530, 588, 'busker'],
        [556, 608],
        [572, 664, null, [[664, 664]]],
        [612, 628],
        [654, 618],
        [686, 646, 'photographer'],
        [734, 636, null, [[828, 636]]],
        [768, 596],
        [784, 662],
        [846, 594],
        [860, 648],
        [894, 662, null, [[946, 662]]],
        [936, 644],
        [522, 654]
      ],
      khan_alley: [
        [978, 652, null, [[1046, 652]]],
        [1004, 672],
        [1036, 668, 'photographer'],
        [1072, 652],
        [1098, 676, null, [[1184, 676]]],
        [1134, 658, 'busker'],
        [1164, 662],
        [1192, 668, 'photographer'],
        [1224, 658],
        [1246, 636]
      ],
      strollers: [
        [60, 648, null, [[220, 648]]],
        [146, 610, null, [[242, 610]]],
        [378, 636, null, [[486, 636]]],
        [548, 650, null, [[654, 650]]],
        [676, 628, null, [[782, 628]]],
        [776, 574, null, [[842, 574]]],
        [858, 666, null, [[966, 666]]],
        [1044, 662, null, [[1154, 662]]]
      ]
    }, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]),
    birds: [0, 1, 2, 3, 4, 5].map(i => ({
      x: 110 + i * 68,
      y: 54 + (i % 3) * 18,
      speed: 12 + (i % 3) * 2,
      amp: 4,
      phase: i * 1.15
    })),
    effects: {
      outline: palette.outline,
      beacons: [
        { x: 802, y: 72, speed: 1.8, phase: 0.3, coreSize: 2, glowSize: 8 },
        { x: 1030, y: 136, speed: 1.4, phase: 1.1, coreSize: 2, glowSize: 7 },
        { x: 1202, y: 136, speed: 1.4, phase: 2.0, coreSize: 2, glowSize: 7 }
      ],
      flickerLights: [
        { x: 158, y: 482, color: '#ffd275', size: 4, speed: 2.3, phase: 0.2 },
        { x: 276, y: 482, color: '#ffd275', size: 4, speed: 2.1, phase: 0.9 },
        { x: 320, y: 564, color: '#ffbe55', size: 5, speed: 2.6, phase: 1.4 },
        { x: 478, y: 472, color: '#ffd275', size: 4, speed: 2.2, phase: 0.6 },
        { x: 496, y: 534, color: '#ffae52', size: 4, speed: 2.7, phase: 1.8 },
        { x: 642, y: 466, color: '#ffd275', size: 4, speed: 2.4, phase: 2.1 },
        { x: 778, y: 466, color: '#ffd275', size: 4, speed: 2.0, phase: 0.5 },
        { x: 910, y: 564, color: '#ffae52', size: 5, speed: 2.9, phase: 1.2 },
        { x: 1054, y: 536, color: '#ffd275', size: 5, speed: 2.3, phase: 0.4 },
        { x: 1204, y: 536, color: '#ffbe55', size: 5, speed: 2.5, phase: 1.7 }
      ]
    }
  };

  config.plateau = [[332,522],[332,481],[268,448],[293,416]];
  config.escarpment = [[890,497],[890,447],[944,432],[962,408],[1038,383],[1087,380],[1087,344]];
  PC.Craft.route(config,'Limestone causeway',config.plateau,36,4);
  PC.Craft.route(config,'Mokattam switchbacks',config.escarpment,30,7);
  config.landmarks.push(
    story('plateau','Royal causeway',293,416,
      'The last rays pick out the broken columns of the valley temple.',
      'The bends in the causeway keep the sand from spilling down onto the stalls.',24),
    story('citadel','Mokattam stone gate',1087,345,
      'The night watch lights a line of lamps above the entry.',
      'From the ramparts, a boat on the Nile seems smaller than a date stone.',28)
  );
  PC.registerWorld('cairo', {
    config,
    theme: { '--ui-accent': '#f0b254' }
  });
})(window);
