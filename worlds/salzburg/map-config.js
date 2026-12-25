/* ==========================================================================
   World Pack: Salzburg, Austria — map-config.js (v2_r3 Full Structural Fix)
   Baroque Domes, Hohensalzburg Fortress, Full-Height Salzach River crossed by
   Makartsteg & Walkable Mozartsteg, Staggered 3/4 Getreidegasse, Kapitelplatz
   Sphaera/Chessboard & Mirabell Formal Broderie Gardens.
   Opt-in dependencies: street + shader.
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const { zone, story, guests } = PC.WorldLayout;

  const palette = {
    outline: '#1a202e',
    lampGlow: '#ffd87a',
    light: '#fff5e0',
    shade: '#465269',
    stone: '#dfd8c7',
    stucco: '#f0e6cf',
    roof: '#9e4334',
    copper: '#4a8c7d',
    paving: '#bfb7a4',
    tile: '#dfd8c7',
    grout: '#7a7266',
    glass: '#28334a',
    leaves: ['#254231', '#3b6b3e', '#578a4e', '#7bb068', '#f5ced8'],
    flowers: ['#d9382e', '#e04870', '#f2c94c', '#fff5d6', '#9c6eb8']
  };

  // 6 seamlessly connected walkable regions linking West-Bank Old Town across
  // walkable Mozartsteg & crosswalk directly into East-Bank Mirabell Gardens!
  const walkableZones = [
    zone('getreidegasse_lane', 'Getreidegasse Market Lane', 16, 520, 356, 188),
    zone('kapitel_plaza', 'Kapitelplatz & Domplatz', 360, 516, 184, 192),
    zone('residenz_mozart_plaza', 'Residenzplatz & Mozartplatz', 532, 486, 134, 222),
    zone('rudolfskai_south', 'Rudolfskai Riverside Terrace', 532, 642, 186, 66),
    zone('mozartsteg_bridge', 'Mozartsteg Art Nouveau Bridge', 656, 612, 326, 20),
    zone('mirabell_upper', 'Mirabell Pegasus Terrace', 974, 520, 240, 126),
    zone('mirabell_lower', 'Mirabell Broderie Walk', 994, 638, 220, 70)
  ];

  const config = {
    width: 1280,
    height: 720,
    zoomLevels: [1, 1.5, 2, 3],
    defaultZoomIndex: 0,
    defaultZoneName: 'Getreidegasse, Salzburg',
    palette,
    spawn: { x: 502, y: 636, dir: 'down' },
    perspective: { minY: 486, maxY: 708, minScale: 0.78, maxScale: 1.12 },
    extraSkins: [
      {
        hair: '#5c3f28', hairHi: '#8a6242', skin: '#f2ccb0',
        shirt: '#8f2226', shirtHi: '#c44247', shirtShade: '#5e1418',
        accent: '#f5eee4', pack: '#2b5442', pants: '#2b5442', boots: '#3d2a22', hat: '#40544a'
      },
      {
        hair: '#241e26', hairHi: '#4a3f4e', skin: '#f4d2b8',
        shirt: '#232836', shirtHi: '#3d455c', shirtShade: '#141720',
        accent: '#c9342b', pack: '#6e452c', pants: '#1a1e28', boots: '#141418', hat: '#232836'
      },
      {
        hair: '#a8844c', hairHi: '#d4ae6a', skin: '#ecc2a4',
        shirt: '#c9933b', shirtHi: '#ebba60', shirtShade: '#8c6222',
        accent: '#2b5442', pack: '#5c3c2e', pants: '#34404d', boots: '#2e2018', hat: '#3e5440'
      }
    ],
    walkableZones,
    colliders: [],
    foregroundProps: [],
    regions: [
      { tag: 'building', rect: [0, 332, 624, 182] },
      { tag: 'water', polygon: [[686, 298], [754, 298], [916, 720], [776, 720]] },
      ...walkableZones.map(z => ({ tag: 'plaza', polygon: z.polygon }))
    ],
    // 28 spaciously balanced Austrian props across West Bank & East Bank
    placements: [
      // Getreidegasse Market Row
      ['chestnutTree', 44, 594],
      ['mozartkugelStall', 108, 608],
      ['strudelCafe', 224, 608],
      ['brezelBakery', 338, 608],
      ['baroqueLamp', 166, 650],
      ['cafeTable', 118, 682],
      ['cafeTable', 246, 682],
      ['flowerCart', 348, 684],
      ['bench', 48, 694],
      // Kapitelplatz, Residenzplatz & Mozartplatz (West Bank Monumental Squares — spaciously separated!)
      ['guildSignpost', 398, 560],
      ['sphaeraOrb', 432, 626],
      ['residenzFountain', 556, 612],
      ['mozartStatue', 628, 574],
      ['musikKiosk', 546, 696],
      ['chestnutTree', 678, 698],
      ['baroqueLamp', 404, 680],
      ['bench', 456, 694],
      ['flowerCart', 580, 514],
      ['baroqueLamp', 626, 676],
      ['bench', 636, 700],
      // East-Bank Mirabell Formal Broderie Gardens (100% unobstructed balustrade & Do-Re-Mi stairs!)
      ['pegasusFountain', 1104, 618],
      ['cypressTopiary', 978, 530],
      ['cypressTopiary', 1206, 530],
      ['cypressTopiary', 984, 618],
      ['cypressTopiary', 1206, 618],
      ['baroqueLamp', 1034, 640],
      ['baroqueLamp', 1174, 640],
      ['bench', 1104, 698]
    ],
    // 12 reachable two-page landmarks celebrating authentic Salzburg history & music
    landmarks: [
      story('hohensalzburg', 'Hohensalzburg Fortress', 145, 185,
        'Built in 1077 atop Festungsberg limestone cliffs, Hohensalzburg is one of Europe\'s largest fully preserved medieval castles.',
        'Its whitewashed curtain walls, Hoher Stock keep, and red-white-red Austrian banner command every sightline across the city.'),
      story('festungsbahn', 'Festungsbahn Cliff Funicular', 207, 235,
        'Operating since 1892, Austria\'s oldest funicular railway climbs steeply up the arched stone viaduct straight into the fortress portal.',
        'Watch the crimson-and-cream carriage emerge from the lower bastion tunnel above the terracotta gables of the Old Town.'),
      story('salzburg_cathedral', 'Salzburg Cathedral (Dom)', 492, 520,
        'Rebuilt in luminous Untersberg marble after 1614, the Baroque Dom crowns the skyline with twin copper-green onion domes.',
        'Young Wolfgang Amadeus Mozart was baptized inside this cathedral and later served here as court organist.'),
      story('glockenspiel', 'Glockenspiel Carillon Tower', 626, 518,
        'Thirty-five bronze bells ring across Residenzplatz three times daily, chiming melodies by Mozart and Michael Haydn.',
        'Golden musical notes drift above its sunlit ochre clock tower overlooking the green domes of central Salzburg.'),
      story('mozart_birthplace', 'Mozart\'s Birthplace (Getreidegasse 9)', 124, 534,
        'On January 27, 1756, Wolfgang Amadeus Mozart was born inside this unmistakable sunshine-yellow townhouse on Getreidegasse.',
        'Today its upper floors preserve his childhood violin, clavichord, and family letters behind blooming geranium window boxes.'),
      story('guild_signs', 'Getreidegasse Wrought-Iron Guild Signs', 274, 532,
        'Strict historic preservation rules keep every shopfront along Getreidegasse framed by hand-forged black-and-gold guild signs.',
        'Wander beneath the arched Durchhaus passages to spot breweries, strudel ovens, violin makers, and historic cafes.'),
      story('sphaera_chess', 'Sphaera Sphere & Giant Chess', 488, 594,
        'Kapitelplatz contrasts serene Baroque stone with modern play: a monumental golden sphere on an open iron frame topped by a white-shirted figure.',
        'Just up-plaza, oversized outdoor chess pieces draw locals and visitors together every sunny afternoon.'),
      story('residenz_mozart', 'Residenzbrunnen & Mozart Statue', 596, 586,
        'Carved in 1661 from local marble, Residenzbrunnen is central Europe\'s largest Baroque fountain featuring rearing water-spouting sea-horses.',
        'Beside Mozartplatz stands Mozart\'s bronze monument playing violin right at the approach to Mozartsteg bridge.'),
      story('mozartkugel_cafe', 'Mozartkugel & Kaffeehaus', 184, 636,
        'Original Salzburg Mozartkugeln wrap pistachio marzipan, nougat, and dark chocolate inside gleaming blue-silver foil.',
        'Pair one with flaky Apfelstrudel, warm Austrian Brezeln, and a frothy Viennese Melange beneath striped café parasols.'),
      story('mozartsteg_makartsteg', 'Mozartsteg & Makartsteg Bridges', 796, 612,
        'Cross the emerald glacial Salzach River over the Art Nouveau Mozartsteg footbridge while colorful love-locks glitter on Makartsteg upstream.',
        'White Amadeus river launches glide cleanly beneath Makartsteg while distant Obus trolleybuses cross Staatsbruecke at the riverbend.'),
      story('mirabell_palace', 'Mirabell Palace & Do-Re-Mi Steps', 1103, 451,
        'Prince-Archbishop Wolf Dietrich built Mirabell Palace in 1606 overlooking the river and Maria Plain hillside pilgrimage basilica.',
        'Its white marble garden stairs align directly along the palace grand axis, flanked by marble unicorns made famous in The Sound of Music.'),
      story('pegasus_gardens', 'Pegasus Fountain & Broderie Gardens', 1104, 650,
        'Perspective Baroque broderie parterres weave emerald turf, crimson tulips, and gold marigolds beside the arched Rose Laubengang colonnade.',
        'At center, the rearing bronze winged Pegasus leaps through alpine spring jets while Fiaker carriages trot down Schwarzstrasse.')
    ],
    // 60 carefully spaced Salzburg NPCs (zero lamp-pole splits, zero roof/statue/cart clipping!)
    npcSpawns: guests({
      getreidegasse: [
        [72, 534, null, [[146, 534]]],
        [182, 530, 'photographer'],
        [244, 532, null, [[304, 532]]],
        [356, 534],
        [38, 642],
        [92, 640, null, [[146, 640]]],
        [204, 640, 'photographer'],
        [288, 644],
        [306, 686, null, [[284, 686]]],
        [182, 688],
        [392, 640],
        [86, 696],
        [72, 618],
        [288, 624]
      ],
      plaza: [
        [426, 526, 'photographer'],
        [542, 494, null, [[562, 494]]],
        [626, 500, 'photographer'],
        [594, 552],
        [488, 578, 'busker'],
        [516, 576],
        [462, 580],
        [478, 646, null, [[512, 646]]],
        [604, 612],
        [654, 608, 'photographer'],
        [398, 616],
        [454, 666],
        [492, 668],
        [612, 646],
        [656, 648],
        [502, 700]
      ],
      bridges: [
        [734, 620, 'photographer'],
        [768, 624, null, [[836, 624]]],
        [856, 620],
        [882, 624, 'photographer'],
        [748, 628],
        [812, 616, null, [[868, 616]]],
        [682, 620],
        [604, 672],
        [502, 684],
        [600, 700]
      ],
      mirabell: [
        [998, 614, null, [[1018, 614]]],
        [1146, 614, null, [[1160, 614]]],
        [1072, 546, 'photographer'],
        [1136, 546],
        [1070, 652],
        [1138, 652, 'photographer'],
        [1006, 648],
        [1198, 646],
        [988, 644],
        [1082, 666]
      ],
      strollers: [
        [204, 526, null, [[296, 526]]],
        [434, 524, null, [[456, 524]]],
        [546, 534, null, [[592, 534]]],
        [726, 622, null, [[874, 622]]],
        [1002, 648, null, [[1062, 648]]],
        [1144, 648, null, [[1196, 648]]],
        [192, 654, null, [[274, 654]]],
        [446, 652, null, [[498, 652]]],
        [614, 634, null, [[664, 634]]],
        [1074, 656, null, [[1134, 656]]]
      ]
    }, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]),
    effects: {
      outline: palette.outline,
      beacons: [
        { x: 154, y: 34, speed: 1.5, phase: 0.2, coreSize: 2, glowSize: 6 },
        { x: 506, y: 150, speed: 1.8, phase: 1.1, coreSize: 2, glowSize: 6 }
      ],
      flickerLights: [
        { x: 108, y: 562, color: '#ffcf70', size: 5, speed: 2.5, phase: 0.3 },
        { x: 224, y: 562, color: '#ffd87a', size: 5, speed: 2.2, phase: 0.9 },
        { x: 338, y: 564, color: '#ffbe66', size: 5, speed: 2.6, phase: 2.1 },
        { x: 166, y: 602, color: '#ffd87a', size: 4, speed: 2.1, phase: 1.4 },
        { x: 404, y: 632, color: '#ffd87a', size: 4, speed: 2.0, phase: 0.5 },
        { x: 626, y: 628, color: '#ffd87a', size: 4, speed: 2.4, phase: 1.8 },
        { x: 546, y: 654, color: '#ffd87a', size: 4, speed: 2.3, phase: 1.2 },
        { x: 1034, y: 592, color: '#ffd87a', size: 4, speed: 2.0, phase: 1.9 },
        { x: 1174, y: 592, color: '#ffd87a', size: 4, speed: 2.2, phase: 2.7 }
      ]
    }
  };



  PC.Craft.route(config,'Festungsberg path',[[51,538],[29,470],[51,395],[32,324],[102,278],[208,238],[198,201],[144,184]],24,9);
  PC.Craft.route(config,'Palace steps',[[1103,535],[1103,451],[1056,451]],28,3);


  PC.registerWorld('salzburg', {
    config,
    theme: { '--ui-accent': '#68ad9a' }
  });
})(window);
