/* Rio de Janeiro — Sweeping S-Curve Copacabana Crescent Bay, Santa Teresa Hillside,
   Corcovado (Christ the Redeemer), Arcos da Lapa Aqueduct, Escadaria Selaron,
   and Twin-Peak Sugarloaf Mountain under a radiant golden-afternoon tropical sky. */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const { zone, story, guests } = PC.WorldLayout;

  const palette = {
    outline: '#192233',
    lampGlow: '#ffe484',
    light: '#fff8e0',
    shade: '#465878',
    stone: '#e6d7bd',
    stucco: '#f7ebd4',
    roof: '#cf5d3e',
    copper: '#1ca392',
    paving: '#efe7d8',
    tile: '#faf5eb',
    grout: '#8f867a',
    glass: '#213a54',
    leaves: ['#14402e', '#1f6b44', '#348f56', '#61b35b', '#a8d463'],
    flowers: ['#cf2b5c', '#eb5367', '#f58c42', '#ffd44d', '#fff49e']
  };

  // Three stepped connected walkable rectangles hugging the Lapa terrace & curving Copacabana promenade
  const walkableZones = [
    zone('lapa', 'Lapa & Selaron Terrace', 16, 528, 424, 178),
    zone('copacabana', 'Copacabana Wave Promenade', 430, 552, 400, 154),
    zone('beachwalk', 'Copacabana Palm & Volleyball Walk', 820, 578, 444, 128)
  ];


  const config = {
    width: 1280,
    height: 720,
    zoomLevels: [1, 1.5, 2, 3],
    defaultZoomIndex: 0,
    defaultZoneName: 'Copacabana Wave Promenade, Rio de Janeiro',
    palette,
    spawn: { x: 580, y: 638, dir: 'down' },
    perspective: { minY: 520, maxY: 706, minScale: 0.80, maxScale: 1.12 },
    extraSkins: [
      {
        hair: '#241a18', hairHi: '#4f3832', skin: '#c98863',
        shirt: '#f4c842', shirtHi: '#ffea8a', shirtShade: '#c79628',
        accent: '#1c944f', pack: '#225494', pants: '#f7f1e3', boots: '#5c3c28', hat: '#f7ebd4'
      },
      {
        hair: '#1a161c', hairHi: '#3d3345', skin: '#996043',
        shirt: '#eb5367', shirtHi: '#ff8f9d', shirtShade: '#b32d43',
        accent: '#ffe27a', pack: '#1ca392', pants: '#244770', boots: '#23202a', hat: null
      },
      {
        hair: '#4a2e1d', hairHi: '#7d5236', skin: '#dba17d',
        shirt: '#1ca392', shirtHi: '#4fd1bf', shirtShade: '#136e62',
        accent: '#ffd44d', pack: '#cf5d3e', pants: '#e8dabf', boots: '#45352b', hat: '#ffd44d'
      }
    ],
    walkableZones,
    colliders: [],
    foregroundProps: [],
    regions: [
      { tag: 'building', rect: [0, 180, 480, 340] },
      { tag: 'water', rect: [470, 264, 810, 236] },
      ...walkableZones.map(z => ({ tag: 'plaza', polygon: z.polygon }))
    ],
    // Asymmetric diagonal placements following Lapa terrace & curving Copacabana seawall
    placements: [
      ['palmTree', 42, 686],
      ['sambaBooth', 194, 578],
      ['drumCircle', 252, 636],
      ['rioLamp', 318, 552],
      ['palmTree', 368, 556],
      ['planter', 102, 696],
      ['bench', 354, 694],

      ['acaiKiosk', 504, 594],
      ['palmTree', 616, 574],
      ['rioLamp', 674, 572],
      ['sambaBar', 746, 610],
      ['bench', 494, 694],
      ['planter', 642, 696],
      ['rioLamp', 778, 694],

      ['palmTree', 862, 598],
      ['surfRack', 936, 608],
      ['umbrellaSet', 1026, 622],
      ['palmTree', 1094, 604],
      ['rioLamp', 1144, 600],
      ['umbrellaSet', 1200, 632],
      ['bench', 904, 694],
      ['planter', 1072, 696],
      ['palmTree', 1246, 696]
    ],
    landmarks: [
      story('selaron_steps', 'Escadaria Selaron', 84, 566,
        'Over two thousand hand-laid ceramic tiles in Brazilian yellow, emerald, cobalt, and crimson climb the left slope into Santa Teresa.',
        'Artist Jorge Selaron spent decades turning these neighborhood steps into a living mosaic tribute to Rio de Janeiro.'),
      story('santa_teresa', 'Santa Teresa Hillside', 116, 638,
        'Coral, saffron, and turquoise colonial houses tumble diagonally down the lush Tijuca cliffs above Lapa.',
        'Winding cobblestone lanes, artist ateliers, and swaying palms give this hilltop neighborhood its bohemian soul.'),
      story('lapa_samba', 'Lapa Samba Drum Circle', 248, 664,
        'Surdo bass drums, repiniques, and pandeiros pulse across the warm cobblestones beneath green-and-gold Carnival bunting.',
        'As afternoon turns golden, locals and travelers gather around the circle for spontaneous roda de samba sessions.'),
      story('corcovado', 'Christ the Redeemer (Corcovado)', 306, 588,
        'High atop the emerald granite spire of Corcovado, Cristo Redentor spreads its Art Deco arms across the tropical sky.',
        'Clad in pale soapstone, the 30-meter statue watches over Tijuca rainforest, Lapa, and the entire sweeping Atlantic bay.'),
      story('arcos_lapa', 'Arcos da Lapa & Bondinho Tram', 404, 616,
        'Gleaming whitewashed Roman arches bridge the hillside valley, built in 1750 to carry mountain spring water into colonial Rio.',
        'Today the cheerful yellow Santa Teresa Bondinho tram clatters across its crown with panoramic views toward the bay.'),
      story('acai_kiosk', 'Acai & Fresh Coconut Kiosk', 506, 626,
        'Chilled Amazonian acai bowls topped with banana and granola sit beside ice-cold green coconuts cracked fresh to order.',
        'Along the curving Copacabana waterfront, beach kiosks fuel Cariocas between morning surf and sunset samba.'),
      story('calcadao', 'Burle Marx Wave Calcadao', 604, 612,
        'Black basalt and white Portuguese limestone sweep beneath your feet in the iconic rolling-wave mosaic of Copacabana.',
        'Reimagined by landscape master Roberto Burle Marx, the undulating stone ribbons echo the curling Atlantic surf below.'),
      story('copacabana_bay', 'Copacabana Crescent Beach', 680, 654,
        'A four-kilometer arc of sunlit golden sand curves between emerald headlands as turquoise Atlantic swells break diagonally ashore.',
        'Striped umbrellas, bright beach cangas, and salty ocean breeze turn the entire crescent into Rio\'s favorite living room.'),
      story('samba_bar', 'Caipirinha & Bossa Nova Bar', 748, 640,
        'Fresh muddled lime, cane spirit, and crushed ice clink behind the green-and-gold counter while soft guitar floats on the breeze.',
        'Born in Rio\'s southern beach neighborhoods in the late 1950s, bossa nova still lingers along every sun-warmed corner.'),
      story('footvolley', 'Copacabana Footvolley & Surf', 932, 640,
        'Colorfully striped surfboards lean beside the sand where players leap over beach nets in acrobatic futevolei matches.',
        'Invented right here on Copacabana beach in 1965, footvolley blends Brazilian football artistry with coastal athletics.'),
      story('sugarloaf', 'Sugarloaf & Bondinho Cable Car', 1068, 652,
        'Glass-walled Bondinho cabins glide smoothly along steel cables between Morro da Urca and the sheer granite dome of Pao de Acucar.',
        'Opened in 1912, the twin-peak monolith guards the entrance to Guanabara Bay in blazing mango-gold afternoon light.'),
      story('atlantic_overlook', 'Atlantic Palm & Hang-Glider Point', 1188, 668,
        'Beneath swaying coastal coconut palms, colorful hang-gliders soar down from Corcovado while catamarans skim the turquoise swells.',
        'Where emerald jungle cliffs, golden sand, and samba rhythms meet, Rio lives up to its name: Cidade Maravilhosa.')
    ],
    npcSpawns: guests({
      lapa: [
        [44, 578],
        [72, 614, 'photographer'],
        [108, 594, null, [[168, 594]]],
        [136, 662],
        [176, 614, 'busker'],
        [208, 604],
        [224, 668],
        [268, 598, null, [[340, 598]]],
        [284, 666],
        [308, 626, 'photographer'],
        [338, 652, null, [[418, 652]]],
        [364, 586],
        [394, 636],
        [414, 578, null, [[414, 646]]],
        [68, 666],
        [174, 682, null, [[288, 682]]]
      ],
      copacabana: [
        [456, 634, null, [[548, 634]]],
        [478, 660],
        [528, 666, 'photographer'],
        [554, 608],
        [576, 596, null, [[656, 596]]],
        [594, 668, 'busker'],
        [626, 632],
        [648, 604],
        [670, 624, null, [[670, 668]]],
        [692, 672],
        [716, 642, 'photographer'],
        [744, 666, null, [[824, 666]]],
        [776, 646],
        [802, 598],
        [812, 634, null, [[862, 634]]],
        [564, 676]
      ],
      beachwalk: [
        [846, 622],
        [868, 658, 'photographer'],
        [892, 626, null, [[978, 626]]],
        [914, 660],
        [952, 666, 'busker'],
        [976, 644],
        [996, 662, null, [[1084, 662]]],
        [1024, 648],
        [1066, 624, 'photographer'],
        [1106, 636, null, [[1158, 636]]],
        [1128, 664],
        [1156, 624],
        [1172, 668],
        [1208, 658, 'photographer'],
        [1224, 678],
        [1112, 682, null, [[1204, 682]]]
      ],
      strollers: [
        [92, 652, null, [[192, 652]]],
        [298, 672, null, [[398, 672]]],
        [434, 608, null, [[434, 676]]],
        [454, 656, null, [[566, 656]]],
        [616, 652, null, [[708, 652]]],
        [724, 674, null, [[842, 674]]],
        [838, 646, null, [[942, 646]]],
        [968, 674, null, [[1038, 674]]],
        [1086, 646, null, [[1162, 646]]],
        [878, 614, null, [[878, 664]]]
      ]
    }, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]),
    birds: [0, 1, 2, 3, 4].map(i => ({
      x: 420 + i * 74,
      y: 44 + (i % 3) * 14,
      speed: 14 + (i % 3) * 2,
      amp: 4,
      phase: i * 1.15
    })),
    effects: {
      outline: palette.outline,
      beacons: [
        { x: 210, y: 102, speed: 1.5, phase: 0.0, coreSize: 2, glowSize: 7 },
        { x: 1156, y: 108, speed: 2.1, phase: 1.1, coreSize: 2, glowSize: 7 },
        { x: 955, y: 174, speed: 1.8, phase: 2.0, coreSize: 2, glowSize: 6 }
      ],
      flickerLights: [
        { x: 194, y: 526, color: '#ffe484', size: 5, speed: 2.8, phase: 0.4 },
        { x: 504, y: 548, color: '#ffd44d', size: 5, speed: 3.0, phase: 1.2 },
        { x: 746, y: 564, color: '#5ee8cf', size: 5, speed: 2.4, phase: 2.1 }
      ]
    }
  };

  const hillside = [[66,564],[86,480],[109,453],[170,437],[211,400],[224,373]];
  const beach = [[580,573],[571,534],[611,491],[708,513],[808,523],[910,537],[986,548],[982,591]];
  config.hillside = hillside;
  config.beach = beach;
  PC.Craft.route(config,'Selaron ascent',hillside,32,5);
  PC.Craft.route(config,'Posto Six sand track',beach,24,8);
  config.landmarks.push(
    story('ceramic','Tile studio',176,431,
      'Polished shards reflect the sun along the curved flight of stairs.',
      'Visitors brought painted tiles from their homes to the streets of Lapa.',25),
    story('beach_match','Beach match',975,544,
      'At the signal, a yellow ball cuts back and forth above the net.',
      'The teams rely on their feet, chest and head to keep the rally alive.',25)
  );
  PC.registerWorld('rio', {
    config,
    theme: { '--ui-accent': '#f4b938' }
  });
})(window);
