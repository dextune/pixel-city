/* Paris at golden-hour sunset, looking across the River Seine toward
   Montmartre & Sacre-Coeur, Arc de Triomphe, Eiffel Tower, Palais du Louvre
   & Glass Pyramid, Haussmann facades, Notre-Dame Cathedral and Pont Alexandre III.
   0-185    Golden-hour sky bands | Montmartre & Sacre-Coeur | Eiffel Tower spire
   185-356  Arc de Triomphe | Eiffel Tower & Champ de Mars | Louvre | Haussmann | Notre-Dame
   356-494  River Seine | Pont Alexandre III | Pont Neuf | Limestone quay wall
   504-719  Left Bank cobblestone promenade | Cafe de Flore | Bistro & Patisserie | Quai Pier */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const { zone, story, guests } = PC.WorldLayout;

  const palette = {
    outline: '#1c1724',
    lampGlow: '#ffd670',
    light: '#fff3d6',
    shade: '#4a586e',
    stone: '#e8dcc6',
    stucco: '#f5ebd6',
    roof: '#4a586e',
    copper: '#3f8578',
    paving: '#9d958c',
    tile: '#c4bab0',
    grout: '#645d59',
    glass: '#252638',
    leaves: ['#253d2c', '#3c613f', '#608c4f', '#9cb55c', '#e6c56c'],
    flowers: ['#2d4a35', '#4c754d', '#d95b66', '#f2b89b', '#ffd670']
  };

  const walkableZones = [
    zone('champs_left', "Quai d'Orsay & Cafe Terrace", 14, 536, 426, 170),
    zone('seine_quay', 'Quai de la Seine Promenade', 432, 524, 434, 182),
    zone('seine_pier', 'Seine Viewing Quai Pier', 584, 456, 92, 76),
    zone('latin_quarter', 'Saint-Michel & Notre-Dame Quai', 858, 534, 408, 172)
  ];

  const config = {
    width: 1280,
    height: 720,
    zoomLevels: [1],
    defaultZoomIndex: 0,
    defaultZoneName: 'Quai de la Seine, Paris',
    palette,
    spawn: { x: 630, y: 612, dir: 'down' },
    perspective: { minY: 454, maxY: 704, minScale: 0.76, maxScale: 1.12 },
    extraSkins: [
      // Montmartre beret artist (crimson beret, charcoal smock, golden scarf)
      {
        hair: '#241c1a', hairHi: '#4a3832', skin: '#f2ccb0',
        shirt: '#32384a', shirtHi: '#4f5770', shirtShade: '#1f2330',
        accent: '#d9534f', pack: '#8c5e3c', pants: '#262936', boots: '#1c1724', hat: '#a82834'
      },
      // Parisian trench-coat stroller (camel gabardine coat, burgundy scarf)
      {
        hair: '#4a3324', hairHi: '#73513a', skin: '#edd0b6',
        shirt: '#c9a679', shirtHi: '#e3c498', shirtShade: '#94744e',
        accent: '#8f2938', pack: '#593b2a', pants: '#363b4a', boots: '#2b1e19', hat: null
      },
      // Left Bank mariniere stroller (cream & navy Breton top, navy beret)
      {
        hair: '#1f1b24', hairHi: '#3d3547', skin: '#f0c7a8',
        shirt: '#ece4d4', shirtHi: '#fff8eb', shirtShade: '#b8b0a2',
        accent: '#233659', pack: '#c4864b', pants: '#233659', boots: '#4a2e25', hat: '#233659'
      }
    ],
    walkableZones,
    colliders: [],
    foregroundProps: [],
    regions: [
      { tag: 'building', rect: [0, 110, 1280, 246] },
      { tag: 'water', rect: [0, 356, 1280, 148] },
      ...walkableZones.map(z => ({ tag: 'plaza', polygon: z.polygon }))
    ],
    placements: [
      ['chestnutTree', 56, 562],
      ['parisLamp', 132, 556],
      ['cafeTable', 206, 586],
      ['bouquiniste', 294, 556],
      ['chestnutTree', 388, 562],
      ['parisLamp', 548, 548],
      ['parisLamp', 712, 548],
      ['bistro', 498, 608],
      ['patisserie', 772, 608],
      ['bouquiniste', 852, 556],
      ['chestnutTree', 922, 562],
      ['metro', 1016, 576],
      ['bouquiniste', 1118, 556],
      ['morrisColumn', 1196, 580],
      ['parisLamp', 1248, 558],
      ['parisLamp', 46, 692],
      ['cafeTable', 132, 688],
      ['morrisColumn', 246, 692],
      ['cafeTable', 348, 688],
      ['parisLamp', 446, 692],
      ['bench', 536, 692],
      ['bench', 630, 694],
      ['bench', 734, 692],
      ['parisLamp', 848, 692],
      ['bench', 954, 692],
      ['cafeTable', 1086, 688],
      ['chestnutTree', 1236, 700]
    ],
    landmarks: [
      story('left_bank_cafe', 'Cafe de Flore & Left Bank Brasserie', 74, 622,
        'Beneath crimson striped awnings and warm brass sconces, poets, philosophers, and travelers linger over espresso on the Left Bank.',
        'At golden hour, marble cafe tables spill onto the cobblestones as clinking glasses mingle with accordion melodies.'),
      story('arc_de_triomphe', 'Arc de Triomphe & Champs-Elysees', 154, 634,
        'Commissioned in 1806 at the western crown of the Champs-Elysees, the monumental limestone arch honors France\'s historic victories.',
        'Twelve grand avenues radiate from Place Charles de Gaulle while the Eternal Flame burns steadily beneath its vaulted ceiling.'),
      story('sacre_coeur', 'Montmartre & Sacre-Coeur Basilica', 232, 616,
        'High atop the northern hill of Montmartre, the travertine domes of Sacre-Coeur glow pearly white against the amber sunset sky.',
        'Just below its winding stairs, the crimson sails of the Moulin Rouge still mark the historic bohemian quarter of Parisian painters.'),
      story('eiffel_tower', 'La Tour Eiffel (Eiffel Tower)', 308, 626,
        'Rising 330 meters in intricate wrought-iron latticework, Gustave Eiffel\'s 1889 centerpiece transforms the golden-hour skyline.',
        'As twilight deepens, thousands of golden sparkles ripple up its four sweeping legs while its summit beacon sweeps across Paris.'),
      story('pont_alexandre', 'Pont Alexandre III', 392, 624,
        'Spanning the Seine in a single graceful Belle Epoque arch, Pont Alexandre III is crowned by four tall pylons bearing gilded Pegasus statues.',
        'Its bronze Art Nouveau candelabra lamps cast honey-gold reflections across passing river cruise boats every evening.'),
      story('bistro_stall', 'Left Bank Bistro & Creperie', 498, 636,
        'Warm buckwheat galettes, buttered sugar crepes, and steaming cafe au lait drift from beneath this crimson-striped riverbank bistro.',
        'Locals stop by between strolls along Quai Voltaire to watch the sunset paint the Right Bank limestone in honey and rose.'),
      story('louvre_pyramid', 'Palais du Louvre & Glass Pyramid', 568, 566,
        'Framed by the Renaissance limestone wings of the royal Louvre Palace, I. M. Pei\'s glass-and-steel pyramid shimmers in Cour Napoleon.',
        'Home to centuries of world masterpieces, its geometric facets mirror the apricot clouds and glowing palace colonnades at dusk.'),
      story('seine_pier', 'Quai de la Seine Viewing Pier', 630, 484,
        'Step out onto the cut-limestone quai landing above the deep indigo current as Bateaux-Mouches glide smoothly beneath the stone arches.',
        'From this central vantage point, the Eiffel Tower, Louvre Pyramid, and twin towers of Notre-Dame align in one sweeping panorama.'),
      story('patisserie_stall', 'Artisan Boulangerie & Patisserie', 772, 636,
        'Rows of flaky golden croissants, crusty country baguettes, and pastel pistachio and rose macarons gleam behind the Belle Epoque counter.',
        'The scent of caramelized butter and vanilla bean drifts across the cobblestones as evening lanterns flicker to life.'),
      story('bouquinistes', 'Les Bouquinistes de la Seine', 882, 612,
        'Iconic dark-green metal bookstalls line more than three kilometers of the Seine\'s stone parapets, forming the world\'s largest open-air library.',
        'Inside their propped lids wait rare first editions, vintage cinema posters, and hand-tinted engravings of old Paris.'),
      story('metro_guimard', 'Guimard Art Nouveau Metro', 1016, 618,
        'Designed by Hector Guimard for the 1900 Exposition Universelle, twisting verdigris cast-iron stems hold glowing amber lily-bud globes.',
        'Each sinuous botanical arch invites pedestrians down beneath the Haussmann boulevards into the historic Paris Metro.'),
      story('notre_dame', 'Cathedrale Notre-Dame de Paris', 1166, 628,
        'Rising from Ile de la Cite since 1163, Notre-Dame\'s twin Gothic towers, soaring fleche spire, and flying buttresses anchor the eastern horizon.',
        'Behind its lacy stone facade, the great stained-glass Rose Window glows like a jewel box above the historic arches of Pont Neuf.')
    ],
    npcSpawns: guests({
      champs_left: [
        [36, 612],
        [92, 646, 'photographer'],
        [124, 608],
        [168, 634, null, [[256, 634]]],
        [192, 662],
        [236, 614],
        [278, 608, null, [[334, 608]]],
        [312, 648, 'busker'],
        [346, 622],
        [394, 598, null, [[436, 598]]],
        [412, 654],
        [152, 588],
        [254, 586],
        [68, 652, null, [[102, 652]]]
      ],
      seine_quay: [
        [474, 638, null, [[556, 652]]],
        [488, 572, 'photographer'],
        [534, 566],
        [568, 564, null, [[692, 564]]],
        [604, 496, 'photographer'],
        [654, 488, null, [[654, 548]]],
        [610, 528, null, [[610, 586]]],
        [636, 588],
        [666, 624, 'busker'],
        [684, 596],
        [702, 648, null, [[786, 648]]],
        [734, 566],
        [798, 572, 'photographer'],
        [828, 622],
        [854, 648, null, [[762, 662]]],
        [508, 664]
      ],
      latin_quarter: [
        [894, 622, null, [[978, 622]]],
        [914, 656],
        [944, 598, 'photographer'],
        [976, 652],
        [1024, 632],
        [1048, 640, null, [[1134, 640]]],
        [1076, 608],
        [1116, 622, 'busker'],
        [1144, 658, null, [[1036, 658]]],
        [1184, 628],
        [1218, 616, 'photographer'],
        [1238, 648],
        [1202, 668],
        [936, 638, null, [[874, 638]]],
        [1010, 670]
      ],
      strollers: [
        [164, 620, null, [[288, 620]]],
        [330, 660, null, [[422, 660]]],
        [466, 624, null, [[466, 664]]],
        [670, 660, null, [[586, 660]]],
        [746, 668, null, [[828, 668]]],
        [882, 586, null, [[954, 586]]],
        [1052, 616, null, [[1142, 616]]],
        [1138, 678, null, [[1204, 678]]],
        [56, 654, null, [[102, 654]]],
        [278, 666, null, [[196, 666]]],
        [580, 634, null, [[680, 634]]],
        [980, 604, null, [[1064, 604]]]
      ]
    }, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]),
    birds: [0, 1, 2, 3, 4].map(i => ({
      x: 190 + i * 52,
      y: 66 + (i % 3) * 16,
      speed: 11 + (i % 3) * 2,
      amp: 4,
      phase: i * 1.2
    })),
    effects: {
      outline: palette.outline,
      crowdStreams: [
        { minX: 184, maxX: 624, baseY: 382, spreadY: 3, count: 22, scale: 'small', layer: 'behind' },
        { minX: 882, maxX: 1256, baseY: 374, spreadY: 3, count: 18, scale: 'small', layer: 'behind' }
      ],
      watercraft: [
        { type: 'kayak', x: 180, minX: 30, maxX: 540, y: 430, speed: 6, dir: 1 },
        { type: 'kayak', x: 960, minX: 710, maxX: 1240, y: 422, speed: 5, dir: -1 }
      ],
      beacons: [
        { x: 294, y: 24, speed: 1.8, phase: 0.4, coreSize: 2, glowSize: 9 },
        { x: 1112, y: 102, speed: 1.3, phase: 1.1, coreSize: 2, glowSize: 6 }
      ],
      flickerLights: [
        { x: 132, y: 504, color: '#ffd670', size: 4, speed: 2.2, phase: 0.2 },
        { x: 498, y: 562, color: '#ffbe66', size: 5, speed: 2.6, phase: 1.4 },
        { x: 548, y: 496, color: '#ffd670', size: 4, speed: 2.1, phase: 0.8 },
        { x: 712, y: 496, color: '#ffd670', size: 4, speed: 2.4, phase: 2.0 },
        { x: 772, y: 562, color: '#ffe08a', size: 5, speed: 2.5, phase: 1.1 },
        { x: 1002, y: 514, color: '#ffae52', size: 4, speed: 2.8, phase: 0.5 },
        { x: 1030, y: 514, color: '#ffae52', size: 4, speed: 2.8, phase: 1.9 },
        { x: 1248, y: 506, color: '#ffd670', size: 4, speed: 2.0, phase: 2.6 }
      ]
    }
  };

  PC.registerWorld('paris', {
    config,
    theme: { '--ui-accent': '#ffd670' }
  });
})(window);
