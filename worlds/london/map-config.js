/* London at crisp blue-hour twilight, looking across the River Thames toward
   the Palace of Westminster & Big Ben, the London Eye, St. Paul's Cathedral,
   The Gherkin, The Shard, and Tower Bridge from the South Bank Promenade.
   0-185    Blue-hour twilight sky | Moon & stars | Big Ben & Shard spires | Heathrow airliner
   185-356  Westminster & Big Ben | London Eye | St. Paul's Dome | City Skyline | Tower Bridge
   356-494  River Thames dusk reflections | Thames Clippers | Stone Embankment Wall
   494-719  The Crown Pub | South Bank Promenade & Thames Pier | Red Phone Boxes & Black Cabs */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const { zone, story, guests } = PC.WorldLayout;

  const palette = {
    outline: '#141926',
    lampGlow: '#ffd885',
    light: '#fff4d6',
    shade: '#445166',
    stone: '#d9ceb8',
    stucco: '#ece4d3',
    roof: '#445166',
    crimson: '#c9342b',
    copper: '#3c7a78',
    paving: '#788091',
    tile: '#979faf',
    grout: '#474f61',
    glass: '#1f324d',
    leaves: ['#172924', '#244238', '#38614e', '#5d8259', '#b59a5c'],
    flowers: ['#a62632', '#c9342b', '#e07a52', '#e8ba58', '#fff0b3']
  };

  const walkableZones = [
    zone('westminster_walk', 'Westminster Bridge Embankment', 14, 536, 428, 170),
    zone('south_bank', 'South Bank Promenade', 432, 524, 434, 182),
    zone('thames_pier', 'Westminster Thames Pier', 584, 456, 92, 76),
    zone('tower_walk', 'Tower Bridge & Shad Thames Walk', 858, 534, 408, 172)
  ];

  const config = {
    width: 1280,
    height: 720,
    zoomLevels: [1],
    defaultZoomIndex: 0,
    defaultZoneName: 'South Bank, London',
    palette,
    spawn: { x: 630, y: 612, dir: 'down' },
    perspective: { minY: 454, maxY: 704, minScale: 0.76, maxScale: 1.12 },
    extraSkins: [
      { // 9: Classic London trench-coat commuter
        hair: '#3a2920', hairHi: '#5e4334', skin: '#f0c4a2',
        shirt: '#c4ab84', shirtHi: '#ded0b2', shirtShade: '#8c7553',
        accent: '#c9342b', pack: '#242b38', pants: '#232a38', boots: '#141926', hat: null
      },
      { // 10: Bowler-hat City gentleman
        hair: '#2a2c33', hairHi: '#4a4e59', skin: '#e8b896',
        shirt: '#263042', shirtHi: '#3d4c66', shirtShade: '#171e2b',
        accent: '#e8d9b8', pack: '#593724', pants: '#1e2636', boots: '#11151f', hat: '#1a202e'
      },
      { // 11: Cozy tartan-scarf South Bank stroller
        hair: '#8a482c', hairHi: '#bd6c46', skin: '#f5ccb0',
        shirt: '#254a42', shirtHi: '#396e62', shirtShade: '#18302b',
        accent: '#c9342b', pack: '#6e4c36', pants: '#2c3547', boots: '#211917', hat: '#8f2c27'
      }
    ],
    walkableZones,
    colliders: [],
    foregroundProps: [],
    regions: [
      { tag: 'building', rect: [0, 110, 1280, 246] },
      { tag: 'water', rect: [0, 356, 1280, 150] },
      ...walkableZones.map(z => ({ tag: 'plaza', polygon: z.polygon }))
    ],
    placements: [
      ['phoneBox', 194, 560],
      ['londonLamp', 248, 558],
      ['postBox', 284, 562],
      ['roundel', 354, 560],
      ['planeTree', 418, 562],
      ['blackCab', 92, 606],
      ['londonLamp', 554, 548],
      ['londonLamp', 706, 548],
      ['fishChips', 518, 610],
      ['teaStall', 754, 610],
      ['planter', 842, 554],
      ['planeTree', 906, 562],
      ['roundel', 972, 560],
      ['phoneBox', 1036, 562],
      ['postBox', 1100, 562],
      ['londonLamp', 1168, 560],
      ['planeTree', 1236, 564],
      ['blackCab', 1140, 616],
      ['planter', 48, 694],
      ['bench', 148, 690],
      ['londonLamp', 248, 692],
      ['bench', 356, 690],
      ['planter', 460, 694],
      ['bench', 544, 692],
      ['bench', 716, 692],
      ['londonLamp', 816, 692],
      ['bench', 954, 690],
      ['planter', 1068, 694],
      ['londonLamp', 1168, 692],
      ['planeTree', 1244, 702]
    ],
    landmarks: [
      story('victorian_pub', 'The Crown Victorian Pub', 92, 562,
        'Warm amber light spills through etched leaded-glass windows onto the damp Yorkstone paving of this riverside Victorian tavern.',
        'Inside, dark mahogany paneling and brass hand-pumps pour traditional cask ales while locals gather after the evening commute.'),
      story('big_ben', 'Big Ben & Elizabeth Tower', 170, 636,
        'Rising 96 meters above Westminster, the four glowing opal-glass clockfaces of Elizabeth Tower anchor London\'s blue-hour skyline.',
        'Though nicknamed Big Ben after the 13.7-tonne Great Bell inside, the Ayrton Light at its spire glows whenever Parliament sits after dusk.'),
      story('red_phone_box', 'K6 Red Telephone Box', 224, 578,
        'Designed by Sir Giles Gilbert Scott in 1935 for King George V\'s Silver Jubilee, the crimson cast-iron K6 kiosk is a London icon.',
        'Beside it stands a matching cylindrical Royal Mail pillar box, painted the same bright pillar-box red since Victorian times.'),
      story('westminster_palace', 'Palace of Westminster', 286, 632,
        'Charles Barry and Augustus Pugin\'s neo-Gothic masterpiece stretches nearly 300 meters along the north bank of the River Thames.',
        'Hundreds of carved Portland limestone pinnacles and golden arched windows reflect in the tide between Victoria Tower and Big Ben.'),
      story('london_eye', 'The London Eye', 382, 628,
        'Turning gracefully above Jubilee Gardens, the 135-meter cantilevered observation wheel lifts thirty-two glass capsules over the Thames.',
        'One full revolution takes thirty leisurely minutes, rewarding riders with 360-degree twilight views from Windsor Castle to Greenwich.'),
      story('fish_chips_stall', 'South Bank Fish & Chips', 518, 636,
        'Golden battered cod, thick-cut chips doused in malt vinegar, and piping-hot steak pies draw hungry strollers along the embankment.',
        'Steam curls into the crisp evening air beneath royal-blue canvas stripes while river gulls keep watch from the cast-iron railings.'),
      story('thames_pier', 'Westminster Thames Pier', 630, 480,
        'Sleek Thames Clipper catamarans skim past the timber pier, linking Westminster and the South Bank to Tower Pier and Canary Wharf.',
        'From the end of the viewing deck, the river widens into a shimmering ribbon of reflected bridge lamps and cathedral stone.'),
      story('st_pauls', 'St. Paul\'s Cathedral', 630, 650,
        'Sir Christopher Wren\'s monumental Baroque dome crowns Ludgate Hill, flanked by twin western bell towers and a gilded cross.',
        'Completed in 1710 after the Great Fire of London, its Whispering Gallery still carries quiet murmurs cleanly across the vast dome.'),
      story('tea_kiosk', 'British Tea & Scones Pavilion', 754, 636,
        'Fragrant Earl Grey steeped in brass teapots pairs with warm buttermilk scones, clotted cream, and ruby strawberry jam.',
        'The cozy burgundy-striped pavilion is a favorite South Bank refuge whenever a cool Thames breeze sweeps off the water.'),
      story('the_shard', 'The Shard & City Skyline', 896, 630,
        'Eleven thousand angled glass panels taper 310 meters into the twilight sky, making The Shard the tallest silhouette in Western Europe.',
        'Across the river, the diamond lattice of The Gherkin and flared glass of the Walkie-Talkie gleam beside centuries-old church spires.'),
      story('tube_roundel', 'London Underground Roundel', 992, 586,
        'The crimson circle and royal-blue crossbar of the Underground Roundel have guided Londoners to the Tube since 1908.',
        'Beneath the flagstones run eleven lines of the world\'s oldest subterranean railway, humming quietly under the Thames.'),
      story('tower_bridge', 'Tower Bridge & Red Double-Deckers', 1072, 654,
        'Twin neo-Gothic stone towers, powder-blue suspension chains, and twin upper walkways frame London\'s most recognizable Thames crossing.',
        'Crimson double-decker buses and gleaming black Hackney cabs stream across its bascule deck while boats slip cleanly beneath.')
    ],
    npcSpawns: guests({
      westminster: [
        [32, 574, 'umbrella'],
        [62, 558],
        [130, 566, null, [[168, 566]]],
        [152, 608, 'photographer'],
        [176, 586, null, [[262, 586]]],
        [214, 616],
        [244, 648, 'umbrella'],
        [270, 608, null, [[340, 608]]],
        [306, 586],
        [322, 652, 'busker'],
        [356, 622, 'photographer'],
        [388, 584, null, [[444, 584]]],
        [414, 654],
        [44, 646, null, [[146, 646]]],
        [188, 668, null, [[284, 668]]]
      ],
      southbank: [
        [466, 638, 'umbrella', [[548, 654]]],
        [494, 572, 'photographer'],
        [534, 568],
        [572, 562, null, [[688, 562]]],
        [606, 496, 'photographer'],
        [654, 488, null, [[654, 548]]],
        [610, 526, null, [[610, 584]]],
        [634, 582, 'umbrella'],
        [664, 618, 'busker'],
        [682, 586],
        [702, 646, null, [[786, 646]]],
        [736, 566],
        [798, 574, 'photographer'],
        [826, 618, 'umbrella'],
        [854, 646, null, [[760, 662]]],
        [508, 668],
        [594, 668, null, [[668, 668]]]
      ],
      tower: [
        [894, 612, null, [[978, 612]]],
        [914, 656, 'umbrella'],
        [942, 584, 'photographer'],
        [976, 648],
        [1018, 624],
        [1036, 642, null, [[1126, 642]]],
        [1066, 586, 'umbrella'],
        [1110, 584, 'busker'],
        [1138, 658, null, [[1034, 664]]],
        [1198, 614],
        [1218, 594, 'photographer'],
        [1236, 646, 'umbrella'],
        [1202, 670],
        [934, 636, null, [[874, 636]]],
        [1008, 672]
      ],
      strollers: [
        [204, 632, null, [[310, 632]]],
        [338, 666, null, [[428, 666]]],
        [458, 612, null, [[458, 662]]],
        [668, 664, null, [[586, 664]]],
        [746, 670, null, [[862, 670]]],
        [882, 580, null, [[952, 580]]],
        [1054, 584, null, [[1142, 584]]],
        [1126, 672, null, [[1204, 672]]],
        [52, 662, 'umbrella', [[126, 662]]],
        [278, 668, null, [[196, 668]]]
      ]
    }, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]),
    birds: [0, 1, 2, 3, 4, 5].map(i => ({
      x: 150 + i * 48,
      y: 74 + (i % 3) * 18,
      speed: 14 + (i % 3) * 2,
      amp: 4,
      phase: i * 1.1
    })),
    effects: {
      outline: palette.outline,
      plane: { x: 960, y: 32, speed: 28, dir: -1, tailCol: '#c9342b', stripeCol: '#244b8f' },
      crowdStreams: [
        { minX: 112, maxX: 244, baseY: 350, spreadY: 2, count: 14, scale: 'small', layer: 'behind' },
        { minX: 520, maxX: 682, baseY: 350, spreadY: 2, count: 16, scale: 'small', layer: 'behind' },
        { minX: 1072, maxX: 1150, baseY: 228, spreadY: 1, count: 10, scale: 'mini', layer: 'behind' }
      ],
      watercraft: [
        { type: 'sailboat', x: 250, minX: 36, maxX: 540, y: 406, speed: 8, dir: 1 },
        { type: 'sailboat', x: 880, minX: 700, maxX: 1220, y: 414, speed: 7, dir: -1 },
        { type: 'kayak', x: 1100, minX: 730, maxX: 1235, y: 466, speed: 6, dir: -1 },
        { type: 'kayak', x: 170, minX: 40, maxX: 510, y: 466, speed: 6, dir: 1 }
      ],
      beacons: [
        { x: 863, y: 38, speed: 1.8, phase: 0.0, coreSize: 3, glowSize: 10 },
        { x: 82, y: 54, speed: 1.5, phase: 0.9, coreSize: 2, glowSize: 8 },
        { x: 1051, y: 158, speed: 2.1, phase: 1.4, coreSize: 2, glowSize: 7 },
        { x: 1173, y: 158, speed: 2.1, phase: 2.4, coreSize: 2, glowSize: 7 }
      ],
      flickerLights: [
        { x: 194, y: 514, color: '#ffd885', size: 4, speed: 2.3, phase: 0.2 },
        { x: 248, y: 504, color: '#ffe39c', size: 5, speed: 2.0, phase: 0.8 },
        { x: 518, y: 566, color: '#ffd885', size: 5, speed: 2.8, phase: 1.3 },
        { x: 554, y: 494, color: '#ffe39c', size: 5, speed: 2.1, phase: 1.9 },
        { x: 706, y: 494, color: '#ffe39c', size: 5, speed: 2.1, phase: 2.5 },
        { x: 754, y: 566, color: '#ffcf7d', size: 5, speed: 2.6, phase: 0.6 },
        { x: 1036, y: 516, color: '#ffd885', size: 4, speed: 2.4, phase: 1.7 },
        { x: 1168, y: 506, color: '#ffe39c', size: 5, speed: 1.9, phase: 2.9 }
      ]
    }
  };

  PC.registerWorld('london', {
    config,
    theme: { '--ui-accent': '#d9483b' }
  });
})(window);
