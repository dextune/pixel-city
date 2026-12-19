/* Singapore at electric tropical neon twilight, looking across Marina Bay toward
   Raffles Place CBD, Esplanade ("Durian") Theaters, Marina Bay Sands & SkyPark,
   ArtScience Museum lotus, Gardens by the Bay Supertree Grove, Helix Bridge and
   the Singapore Flyer.
   0-185    Tropical twilight sky | CBD skyline | Marina Bay Sands SkyPark | Flyer wheel
   185-356  Esplanade domes | Marina Bay Sands | ArtScience Lotus | Supertrees & Helix
   356-494  Marina Bay neon reflections | Bumboats | Merlion Pier & granite seawall
   494-719  Peranakan Shophouse | Merlion Park & Hawker Boardwalk | Bayfront Walk */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const { zone, story, guests } = PC.WorldLayout;

  const palette = {
    outline: '#101624',
    lampGlow: '#3de0c8',
    light: '#f4f7fb',
    shade: '#2b3c57',
    stone: '#c9d3de',
    stucco: '#eef2f5',
    roof: '#e856a8',
    copper: '#2aa69c',
    paving: '#7e8fa3',
    tile: '#9fb0c4',
    grout: '#3d4c63',
    glass: '#1a334d',
    leaves: ['#102e26', '#1b4f3d', '#297558', '#44a377', '#7dd49e'],
    flowers: ['#992466', '#c93888', '#e856a8', '#ff85c9', '#ffd1eb']
  };

  const walkableZones = [
    zone('peranakan_walk', 'Peranakan Shophouse Walk', 14, 536, 426, 170),
    zone('merlion_esplanade', 'Merlion Park Esplanade', 432, 524, 434, 182),
    zone('merlion_pier', 'Merlion Viewing Pier', 584, 456, 92, 76),
    zone('bayfront_walk', 'Marina Bayfront Boardwalk', 858, 534, 408, 172)
  ];

  const config = {
    width: 1280,
    height: 720,
    zoomLevels: [1],
    defaultZoomIndex: 0,
    defaultZoneName: 'Marina Bay, Singapore',
    palette,
    spawn: { x: 630, y: 612, dir: 'down' },
    perspective: { minY: 454, maxY: 704, minScale: 0.76, maxScale: 1.12 },
    extraSkins: [
      {
        // Vibrant Peranakan kebaya floral top & turquoise trim
        hair: '#1a1824', hairHi: '#3d3952', skin: '#e0ac84',
        shirt: '#d94a94', shirtHi: '#ff7abf', shirtShade: '#962862',
        accent: '#3de0c8', pack: '#f5c75d', pants: '#233852', boots: '#1a2230', hat: null
      },
      {
        // Breezy tropical resort shirt & light island sunhat
        hair: '#242029', hairHi: '#4a4354', skin: '#cf966e',
        shirt: '#2ca89e', shirtHi: '#5cd6cc', shirtShade: '#1a6e68',
        accent: '#ffe594', pack: '#d96b4a', pants: '#d9c5a0', boots: '#3d3026', hat: '#f2e4c9'
      },
      {
        // Sleek Marina Bay evening jacket with luminous gold accent
        hair: '#141722', hairHi: '#363d54', skin: '#e8b994',
        shirt: '#263a59', shirtHi: '#45618a', shirtShade: '#152236',
        accent: '#f7c95c', pack: '#2a9c92', pants: '#192233', boots: '#101624', hat: null
      }
    ],
    walkableZones,
    colliders: [],
    foregroundProps: [],
    regions: [
      { tag: 'building', rect: [0, 90, 1280, 266] },
      { tag: 'water', rect: [0, 356, 1280, 146] },
      ...walkableZones.map(z => ({ tag: 'plaza', polygon: z.polygon }))
    ],
    placements: [
      ['raintree', 196, 558],
      ['hawkerTable', 102, 598],
      ['supertreeLamp', 260, 556],
      ['mrtSign', 348, 556],
      ['raintree', 420, 560],
      ['merlionMini', 462, 550],
      ['supertreeLamp', 554, 548],
      ['supertreeLamp', 706, 548],
      ['satayStall', 524, 610],
      ['chiliCrab', 762, 610],
      ['palmCluster', 836, 554],
      ['raintree', 906, 560],
      ['supertreeLamp', 1002, 556],
      ['hawkerTable', 1018, 612],
      ['mrtSign', 1094, 558],
      ['hawkerTable', 1176, 598],
      ['supertreeLamp', 1236, 560],
      ['palmCluster', 52, 694],
      ['bench', 148, 692],
      ['supertreeLamp', 250, 692],
      ['mrtSign', 348, 692],
      ['planter', 452, 694],
      ['bench', 536, 692],
      ['bench', 724, 692],
      ['supertreeLamp', 822, 692],
      ['palmCluster', 920, 694],
      ['bench', 1054, 692],
      ['raintree', 1236, 700]
    ],
    landmarks: [
      story('peranakan_kopitiam', 'Peranakan Shophouse & Kopitiam', 94, 628,
        'Pastel turquoise shutters and hand-painted ceramic tiles frame a breezy five-foot-way kopitiam steeped in Straits Chinese heritage.',
        'Order a steaming mug of kopi-o kosong with charcoal-grilled kaya toast and soft-boiled eggs as twilight settles over the bay.'),
      story('esplanade_theaters', 'Esplanade — Theatres on the Bay', 216, 634,
        'Affectionately nicknamed the Durian by locals, twin aluminum-spiked glass domes shimmer along the northern curve of Marina Bay.',
        'Over seven thousand triangular sunshades shield a world-class concert hall and theatre hosting symphonies, jazz, and free waterfront sets.'),
      story('raffles_skyline', 'Raffles Place CBD Skyline', 304, 612,
        'Towering glass spires rise above the historic mouth of the Singapore River, where wooden bumboats once unloaded spices and rubber.',
        'At dusk, thousands of warm amber and cyan windows illuminate the financial district and ripple across the dark bay below.'),
      story('marina_bay_sands', 'Marina Bay Sands & SkyPark', 396, 620,
        'Three sweeping curved hotel towers support a gravity-defying 340-meter ship-shaped SkyPark crowning the heart of Marina Bay.',
        'Two hundred meters in the sky, its cantilevered infinity pool looks straight out across the tropical twilight skyline and Straits of Singapore.'),
      story('merlion_statue', 'The Merlion Statue', 504, 574,
        'Half-lion and half-fish, Singapore\'s mythic guardian honours both Singapura—the Lion City—and its ancient roots as a fishing village.',
        'Carved in gleaming white architectural concrete, the Merlion gazes east across Marina Bay as a constant sparkling arc pours from its mouth.'),
      story('satay_hawker', 'Lau Pa Sat & Bayfront Satay', 598, 640,
        'Fragrant smoke drifts from open charcoal grills as hawkers fan sizzling skewers of spiced chicken, beef, and mutton satay.',
        'Served alongside compressed ketupat rice cakes, crisp cucumber, and rich roasted peanut sauce, it is Singapore\'s ultimate twilight feast.'),
      story('merlion_pier', 'Merlion Viewing Pier', 630, 488,
        'Stepping onto the cantilevered waterfront pier brings the cool bay breeze and an unobstructed 180-degree panorama of the glowing skyline.',
        'Traditional lantern-lit bumboats glide past the granite seawall while laser beams from the Spectra light show sweep the evening sky.'),
      story('artscience_museum', 'ArtScience Museum', 722, 572,
        'Floating on a tranquil lily pond, ten sculpted white concrete petals unfold into the iconic lotus-inspired silhouette of the ArtScience Museum.',
        'Each asymmetrical finger channels tropical daylight down into interactive galleries blending digital art, science, and design.'),
      story('chili_crab_stall', 'Chilli Crab & Kaya Toast Stall', 836, 636,
        'Wok-tossed mud crab bathed in glossy sweet-and-savory tomato-chilli gravy pairs with golden fried mantou buns made for dipping.',
        'Cool down with a frosty glass of calamansi lime juice or pulled teh tarik poured high in foaming arcs at the neighbouring counter.'),
      story('helix_bridge', 'The Helix Bridge', 948, 624,
        'Inspired by the double-helix geometry of DNA, interlocking stainless-steel spirals wrap a breezy pedestrian tube over Marina Channel.',
        'After sunset, cyan and electric-violet ribbons trace the twisting canopy, guiding strollers between the Bayfront Promenade and Marina Centre.'),
      story('supertree_grove', 'Gardens by the Bay Supertrees', 1078, 626,
        'Towering up to fifty meters tall, these futuristic vertical gardens wrap steel canopies in over 160,000 tropical ferns, bromeliads, and orchids.',
        'As night blooms, bioluminescent orchid-magenta and teal lights pulse along the OCBC Skyway in a dazzling Garden Rhapsody symphony.'),
      story('singapore_flyer', 'Singapore Flyer', 1184, 646,
        'Standing 165 meters above Marina Bay, Asia\'s giant observation wheel lifts twenty-eight air-conditioned glass capsules smoothly into the night sky.',
        'From the summit, visitors can spot the glowing spires of the city-state, ships anchored in the strait, and distant islands on the horizon.')
    ],
    npcSpawns: guests({
      peranakan: [
        [36, 616],
        [78, 644, 'photographer'],
        [124, 656],
        [168, 628, null, [[268, 628]]],
        [192, 666],
        [232, 594],
        [274, 608, null, [[326, 608]]],
        [318, 654, 'busker'],
        [342, 626],
        [388, 588, null, [[448, 588]]],
        [418, 656],
        [156, 596],
        [210, 582],
        [46, 568, null, [[146, 568]]]
      ],
      esplanade: [
        [466, 634, null, [[566, 652]]],
        [482, 578, 'photographer'],
        [534, 572],
        [572, 566, null, [[688, 566]]],
        [606, 496, 'photographer'],
        [654, 488, null, [[654, 548]]],
        [610, 526, null, [[610, 584]]],
        [636, 584],
        [664, 620, 'busker'],
        [682, 592],
        [698, 646, null, [[784, 646]]],
        [734, 566],
        [798, 574, 'photographer'],
        [828, 616],
        [852, 648, null, [[758, 660]]],
        [504, 666],
        [630, 664]
      ],
      bayfront: [
        [898, 626, null, [[978, 626]]],
        [916, 656],
        [942, 594, 'photographer'],
        [976, 652],
        [1036, 634],
        [1054, 642, null, [[1132, 642]]],
        [1078, 594],
        [1116, 604, 'busker'],
        [1142, 662, null, [[1036, 668]]],
        [1186, 632],
        [1218, 616, 'photographer'],
        [1238, 650],
        [1202, 672],
        [936, 638, null, [[874, 638]]],
        [1008, 672],
        [1136, 574, null, [[1210, 574]]]
      ],
      strollers: [
        [164, 614, null, [[288, 614]]],
        [330, 666, null, [[428, 666]]],
        [458, 612, null, [[458, 660]]],
        [670, 662, null, [[586, 662]]],
        [746, 670, null, [[858, 670]]],
        [882, 580, null, [[956, 580]]],
        [1066, 596, null, [[1134, 596]]],
        [1126, 682, null, [[1202, 682]]],
        [56, 656, null, [[126, 656]]],
        [282, 672, null, [[196, 672]]],
        [584, 636, null, [[676, 636]]],
        [878, 606, null, [[964, 606]]]
      ]
    }, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]),
    birds: [0, 1, 2, 3, 4, 5].map(i => ({
      x: 140 + i * 48,
      y: 66 + (i % 3) * 18,
      speed: 14 + (i % 3) * 2,
      amp: 4,
      phase: i * 1.1
    })),
    effects: {
      outline: palette.outline,
      plane: { x: 920, y: 30, speed: 32, dir: -1, tailCol: '#f5b83d', stripeCol: '#1f4178' },
      crowdStreams: [
        { minX: 332, maxX: 644, baseY: 353, spreadY: 1, count: 20, scale: 'small', layer: 'behind' },
        { minX: 842, maxX: 1058, baseY: 353, spreadY: 1, count: 16, scale: 'small', layer: 'behind' }
      ],
      watercraft: [
        { type: 'kayak', x: 190, minX: 36, maxX: 520, y: 468, speed: 7, dir: 1 },
        { type: 'kayak', x: 1080, minX: 740, maxX: 1236, y: 468, speed: 6, dir: -1 },
        { type: 'sailboat', x: 930, minX: 720, maxX: 1230, y: 406, speed: 8, dir: -1 }
      ],
      beacons: [
        { x: 112, y: 74, speed: 2.0, phase: 0.0, coreSize: 3, glowSize: 9 },
        { x: 324, y: 112, speed: 1.8, phase: 0.7, coreSize: 2, glowSize: 8 },
        { x: 646, y: 112, speed: 1.8, phase: 1.4, coreSize: 2, glowSize: 8 },
        { x: 978, y: 118, speed: 2.2, phase: 2.0, coreSize: 3, glowSize: 9 }
      ],
      flickerLights: [
        { x: 524, y: 564, color: '#ffae4a', size: 5, speed: 3.4, phase: 0.5 },
        { x: 762, y: 564, color: '#ff6e9c', size: 5, speed: 2.6, phase: 1.3 },
        { x: 260, y: 496, color: '#3de0c8', size: 4, speed: 2.2, phase: 0.2 },
        { x: 554, y: 488, color: '#e856a8', size: 4, speed: 2.4, phase: 1.7 },
        { x: 706, y: 488, color: '#3de0c8', size: 4, speed: 2.4, phase: 2.4 },
        { x: 1002, y: 496, color: '#e856a8', size: 4, speed: 2.1, phase: 0.9 }
      ]
    }
  };

  PC.registerWorld('singapore', {
    config,
    theme: { '--ui-accent': '#3de0c8' }
  });
})(window);
