/* London at crisp blue-hour twilight: Westminster & Piccadilly Street Crossroads
   meeting an upper-right diagonal River Thames bend.
   0-185    Royal blue-hour twilight sky | Crescent moon & stars | Big Ben & Shard spires | Heathrow jet
   185-415  Palace of Westminster & Big Ben | St. Paul's Dome & Whitehall / West End | Upper-Right Thames Bend, London Eye & Tower Bridge
   412-492  Sweeping London Red-Bus Avenue | Zebra Crossing & LOOK RIGHT | Live Double-Decker Buses & Black Cabs
   492-719  Trafalgar Square Fountain & Bronze Lions | Tube Roundel & Red Phone Boxes | Right-Side Victorian Crown Pub & Soho Arcade */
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
    paving: '#747c8e',
    tile: '#949cad',
    grout: '#434b5c',
    glass: '#1f324d',
    leaves: ['#172924', '#244238', '#38614e', '#5d8259', '#b59a5c'],
    flowers: ['#a62632', '#c9342b', '#e07a52', '#e8ba58', '#fff0b3']
  };

  // Connected asymmetric walkable rectangles wrapping cleanly around the sunken
  // Trafalgar Fountain (190..430, 525..620) and avoiding the Right Pub (1010..1280, 496..622).
  const walkableZones = [
    zone('whitehall_sidewalk', 'Whitehall & Parliament Street Walk', 16, 496, 988, 28),
    zone('westminster_square', 'Westminster & Parliament Square', 16, 518, 170, 190),
    zone('trafalgar_plaza', 'Trafalgar Square & Tube Plaza', 436, 496, 568, 212),
    zone('soho_boulevard', 'Trafalgar & Soho Pub Boulevard', 16, 626, 1248, 82)
  ];

  const config = {
    width: 1280,
    height: 720,
    zoomLevels: [1, 1.5, 2, 3],
    defaultZoomIndex: 0,
    defaultZoneName: 'Westminster & Trafalgar Square, London',
    palette,
    spawn: { x: 640, y: 652, dir: 'down' },
    perspective: { minY: 492, maxY: 708, minScale: 0.78, maxScale: 1.12 },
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
      { // 11: Cozy tartan-scarf Soho & West End stroller
        hair: '#8a482c', hairHi: '#bd6c46', skin: '#f5ccb0',
        shirt: '#254a42', shirtHi: '#396e62', shirtShade: '#18302b',
        accent: '#c9342b', pack: '#6e4c36', pants: '#2c3547', boots: '#211917', hat: '#8f2c27'
      }
    ],
    walkableZones,
    colliders: [],
    foregroundProps: [],
    regions: [
      { tag: 'building', rect: [0, 120, 688, 294] },
      { tag: 'water', polygon: [[674, 268], [1280, 296], [1280, 430], [674, 368]] },
      { tag: 'road', polygon: [[0, 412], [1280, 436], [1280, 490], [0, 466]] },
      ...walkableZones.map(z => ({ tag: 'plaza', polygon: z.polygon }))
    ],
    placements: [
      // Far-left Westminster square & tucked Fish & Chips stall
      ['planeTree', 38, 550],
      ['fishChips', 96, 598],
      ['postBox', 162, 548],
      // North sidewalk lamps flanking Trafalgar fountain & zebra crossing
      ['londonLamp', 222, 504],
      ['londonLamp', 398, 504],
      ['londonLamp', 636, 506],
      ['londonLamp', 796, 506],
      ['londonLamp', 936, 506],
      // Central Trafalgar Plaza: K6 Phone Box, Royal Mail, Tube Roundel & parked Black Cab
      ['planeTree', 452, 616],
      ['phoneBox', 480, 548],
      ['postBox', 512, 548],
      ['roundel', 550, 544],
      ['blackCab', 718, 550],
      // Right-center garden Tea Pavilion, K6 Phone Box & plane tree
      ['teaStall', 864, 596],
      ['planeTree', 954, 616],
      ['phoneBox', 974, 548],
      // Right-side Victorian Crown Pub & Soho Arcade sidewalk café umbrellas
      ['cafeTable', 1054, 648],
      ['cafeTable', 1142, 648],
      // Foreground boulevard seating, planters & Victorian globe lamps
      ['planter', 56, 696],
      ['bench', 152, 694],
      ['londonLamp', 226, 696],
      ['bench', 310, 694],
      ['planter', 402, 696],
      ['londonLamp', 476, 696],
      ['bench', 562, 694],
      ['londonLamp', 734, 696],
      ['bench', 834, 694],
      ['planter', 936, 696],
      ['londonLamp', 1018, 696],
      ['bench', 1110, 694],
      ['londonLamp', 1196, 696],
      ['planeTree', 1246, 702]
    ],
    landmarks: [
      story('westminster_palace', 'Palace of Westminster & Victoria Tower', 64, 514,
        'Charles Barry and Augustus Pugin\'s neo-Gothic masterpiece rises above Parliament Street, crowned by Victoria Tower\'s fluttering Union Jack.',
        'Warm floodlit Portland limestone pinnacles and pointed lancet arches glow vividly against the crisp blue-hour twilight sky.'),
      story('big_ben', 'Big Ben & Elizabeth Tower', 148, 514,
        'Soaring 96 meters above Westminster, the four luminous opal-glass clockfaces of Elizabeth Tower anchor London\'s evening crossroads.',
        'Nicknamed Big Ben after the 13.7-tonne Great Bell inside, the Ayrton Light atop its slate spire shines whenever Parliament sits after dusk.'),
      story('fish_chips_stall', 'Westminster Fish & Chips', 96, 614,
        'Tucked on the cobblestone corner of Parliament Square, crisp battered cod and thick-cut chips doused in malt vinegar perfume the evening air.',
        'Beneath the royal-blue striped awning, piping-hot steak pies and mushy peas draw commuters and late-night theatregoers alike.'),
      story('trafalgar_fountain', 'Trafalgar Square Fountain & Bronze Lions', 310, 638,
        'Turquoise uplights illuminate Sir Edwin Lutyens\'s tiered Baroque fountain as parabolic water jets cascade into the carved Portland granite basin.',
        'Crouching bronze lions guard each stone plinth, keeping watch over London\'s grandest public gathering square.'),
      story('whitehall_west_end', 'St. Paul\'s Dome & West End Theatres', 462, 514,
        'Beyond Whitehall\'s classical Corinthian portico, Sir Christopher Wren\'s monumental Baroque dome of St. Paul\'s Cathedral crowns the twilight horizon.',
        'Along the streetfront, glowing Piccadilly and West End theatre marquees beckon evening crowds toward curtain rise.'),
      story('red_phone_box', 'K6 Red Telephone Box & Royal Mail', 496, 566,
        'Designed by Sir Giles Gilbert Scott in 1935 for King George V\'s Silver Jubilee, the crimson cast-iron K6 kiosk remains an unmistakable London icon.',
        'Beside it stands a matching cylindrical Royal Mail pillar box, painted the same bright pillar-box red since Victorian times.'),
      story('tube_roundel', 'London Underground Tube Entrance', 550, 566,
        'The bold crimson ring and royal-blue bar of the Underground Roundel have guided Londoners down to the Tube since 1908.',
        'Below the flagstones run eleven lines of the world\'s oldest subterranean railway, humming quietly beneath Westminster and Piccadilly.'),
      story('piccadilly_bus_avenue', 'Red Double-Deckers & Zebra Crossing', 606, 514,
        'Crimson Routemaster double-decker buses and glossy black Hackney cabs glide in both directions past crisp white zig-zag zebra stripes and Belisha beacons.',
        'Look down at the asphalt warning painted for visitors: LOOK RIGHT before stepping out onto bustling Whitehall Avenue.'),
      story('london_eye', 'The London Eye & Upper Thames Bend', 780, 398,
        'Where Whitehall opens onto a diagonal bend of the River Thames, the 135-meter cantilevered London Eye turns gracefully with sixteen glowing glass capsules.',
        'Sleek Thames Clipper catamarans carve silver wakes below while riders take in twilight views across Westminster and the City.'),
      story('tea_kiosk', 'British Tea & Scones Pavilion', 864, 616,
        'Fragrant Earl Grey steeped in gleaming brass teapots pairs with warm buttermilk scones, clotted cream, and ruby strawberry jam.',
        'Set beside the square\'s plane trees, the burgundy-striped pavilion offers a warm refuge from the brisk evening breeze.'),
      story('tower_bridge_shard', 'Tower Bridge, The Shard & The Gherkin', 1024, 419,
        'Receding along the diagonal River Thames vista, The Shard\'s 310-meter glass pyramid and The Gherkin\'s diamond lattice gleam beside historic stone.',
        'Spanning the channel ahead, Tower Bridge\'s twin neo-Gothic granite towers and powder-blue suspension chains carry evening traffic across the tide.'),
      story('victorian_pub', 'The Crown Victorian Pub & Soho Arcade', 1102, 666,
        'On the eastern Soho corner, warm amber light spills through etched leaded-glass windows of The Crown Pub onto dark-green mahogany paneling.',
        'Under striped sidewalk café umbrellas, locals raise golden cask-ale pints beside the glowing shopfronts of Soho Arcade.')
    ],
    npcSpawns: guests({
      westminster: [
        [28, 514, 'umbrella'],
        [98, 514, 'photographer'],
        [182, 514, null, [[284, 514]]],
        [330, 514, 'photographer'],
        [362, 516, 'umbrella'],
        [82, 548, null, [[132, 548]]],
        [124, 564, 'umbrella'],
        [30, 588],
        [168, 584, null, [[168, 636]]],
        [52, 618, 'photographer'],
        [136, 620],
        [44, 658, null, [[168, 658]]],
        [104, 672, 'umbrella'],
        [176, 644, 'busker']
      ],
      whitehall: [
        [446, 514, 'umbrella'],
        [512, 514, null, [[592, 514]]],
        [572, 516, 'photographer'],
        [670, 572, null, [[754, 572]]],
        [720, 564, 'umbrella'],
        [828, 514, 'photographer'],
        [866, 516, null, [[916, 516]]],
        [972, 514, 'umbrella'],
        [588, 544, 'photographer'],
        [626, 558, null, [[626, 616]]],
        [654, 574, 'umbrella'],
        [794, 544, null, [[894, 544]]],
        [926, 548],
        [932, 572, 'photographer']
      ],
      trafalgar: [
        [232, 646, 'photographer'],
        [274, 642, null, [[368, 642]]],
        [348, 662, 'umbrella'],
        [418, 648, 'busker'],
        [478, 584, null, [[566, 584]]],
        [516, 608, 'umbrella'],
        [548, 638, null, [[626, 638]]],
        [602, 594, 'busker'],
        [668, 612, 'photographer'],
        [702, 582, null, [[792, 582]]],
        [744, 624, 'umbrella'],
        [784, 648, null, [[876, 648]]],
        [820, 616],
        [902, 622, 'photographer'],
        [488, 664, null, [[598, 664]]],
        [668, 668, null, [[764, 668]]],
        [868, 666, null, [[968, 666]]]
      ],
      soho: [
        [996, 638, 'umbrella'],
        [1020, 662, null, [[1112, 662]]],
        [1098, 642, 'photographer'],
        [1138, 668, 'busker'],
        [1184, 646, 'umbrella'],
        [1218, 642],
        [1236, 662, 'photographer'],
        [1156, 672, null, [[1224, 672]]],
        [1054, 674, 'umbrella'],
        [974, 664, null, [[1046, 664]]],
        [204, 666, null, [[318, 666]]],
        [374, 668, null, [[452, 668]]],
        [608, 674, 'umbrella']
      ]
    }, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]),
    birds: [0, 1, 2, 3, 4, 5].map(i => ({
      x: 190 + i * 54,
      y: 66 + (i % 3) * 18,
      speed: 14 + (i % 3) * 2,
      amp: 4,
      phase: i * 1.1
    })),
    effects: {
      outline: palette.outline,
      plane: { x: 980, y: 30, speed: 28, dir: -1, tailCol: '#c9342b', stripeCol: '#244b8f' },
      crowdStreams: [
        { minX: 46, maxX: 650, baseY: 410, spreadY: 2, count: 22, scale: 'small', layer: 'behind' },
        { minX: 1084, maxX: 1160, baseY: 238, spreadY: 1, count: 8, scale: 'mini', layer: 'behind' }
      ],
      watercraft: [
        { type: 'sailboat', x: 840, minX: 740, maxX: 1020, y: 326, speed: 6, dir: 1 },
        { type: 'kayak', x: 1120, minX: 980, maxX: 1240, y: 382, speed: 5, dir: -1 }
      ],
      beacons: [
        { x: 928, y: 42, speed: 1.8, phase: 0.0, coreSize: 3, glowSize: 10 },
        { x: 166, y: 42, speed: 1.5, phase: 0.9, coreSize: 3, glowSize: 9 },
        { x: 1063, y: 170, speed: 2.1, phase: 1.4, coreSize: 2, glowSize: 7 },
        { x: 1183, y: 170, speed: 2.1, phase: 2.4, coreSize: 2, glowSize: 7 }
      ],
      flickerLights: [
        { x: 96, y: 554, color: '#ffd885', size: 5, speed: 2.6, phase: 0.3 },
        { x: 222, y: 452, color: '#ffe39c', size: 5, speed: 2.0, phase: 0.8 },
        { x: 398, y: 452, color: '#ffe39c', size: 5, speed: 2.0, phase: 1.4 },
        { x: 480, y: 504, color: '#ffd885', size: 4, speed: 2.4, phase: 1.9 },
        { x: 636, y: 454, color: '#ffe39c', size: 5, speed: 2.1, phase: 2.3 },
        { x: 796, y: 454, color: '#ffe39c', size: 5, speed: 2.1, phase: 0.5 },
        { x: 864, y: 552, color: '#ffcf7d', size: 5, speed: 2.7, phase: 1.1 },
        { x: 936, y: 454, color: '#ffe39c', size: 5, speed: 2.0, phase: 2.8 },
        { x: 1054, y: 616, color: '#ffd885', size: 4, speed: 2.5, phase: 0.9 },
        { x: 1142, y: 616, color: '#ffd885', size: 4, speed: 2.3, phase: 2.1 }
      ]
    }
  };



  PC.Craft.route(config,'Embankment Crossing',[[865,508],[865,465],[865,404]],30,3);
  PC.Craft.route(config,'Queens Walk',[[708,391],[799,400],[865,404],[960,414],[1030,419]],19,7);


  PC.registerWorld('london', {
    config,
    theme: { '--ui-accent': '#d9483b' }
  });
})(window);
