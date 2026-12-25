/* Singapore Gardens by the Bay Supertree Park & Elevated Skywalk Amphitheater
   at electric tropical twilight, framed by Cloud Forest & Flower Dome conservatories,
   Raffles Place CBD skyline, Marina Bay Sands & SkyPark, ArtScience Museum lotus,
   giant rotating Singapore Flyer, and a diagonal crescent Marina Bay cove with
   the spouting Merlion statue.
   0-185    Electric tropical twilight sky | Spectra lasers | MBS SkyPark | Flyer wheel
   185-495  Conservatories | 3 Colossal Supertrees & OCBC Skyway | Right Crescent Cove & Merlion
   492-719  Botanical boardwalks winding around 2 Lotus & Koi ponds | Hawker lawns & Bayfront terrace */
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

  // Connected botanical park boardwalks winding around the two glowing lotus & koi ponds
  const walkableZones = [
    zone('upper_garden_walk', 'Supertree Grove Upper Walk', 16, 492, 824, 42),
    zone('left_hawker_lawn', 'Satay by the Bay Lawn', 16, 528, 156, 180),
    zone('central_supertree_walk', 'Supertree Amphitheater Boardwalk', 402, 528, 228, 180),
    zone('merlion_cove_terrace', 'Merlion Cove & Flyer Terrace', 850, 516, 414, 192),
    zone('lower_botanical_promenade', 'Gardens Botanical Promenade', 16, 612, 1248, 96)
  ];


  const config = {
    width: 1280,
    height: 720,
    zoomLevels: [1, 1.5, 2, 3],
    defaultZoomIndex: 0,
    defaultZoneName: 'Gardens by the Bay, Singapore',
    palette,
    spawn: { x: 516, y: 642, dir: 'down' },
    perspective: { minY: 488, maxY: 708, minScale: 0.78, maxScale: 1.12 },
    extraSkins: [
      {
        // Vibrant Peranakan kebaya floral top & turquoise trim
        hair: '#1a1824', hairHi: '#3d3952', skin: '#e0ac84',
        shirt: '#d94a94', shirtHi: '#ff7abf', shirtShade: '#962862',
        accent: '#3de0c8', pack: '#f5c75d', pants: '#233852', boots: '#1a2230', hat: null
      },
      {
        // Breezy tropical botanical resort shirt & island sunhat
        hair: '#242029', hairHi: '#4a4354', skin: '#cf966e',
        shirt: '#2ca89e', shirtHi: '#5cd6cc', shirtShade: '#1a6e68',
        accent: '#ffe594', pack: '#d96b4a', pants: '#d9c5a0', boots: '#3d3026', hat: '#f2e4c9'
      },
      {
        // Sleek Gardens twilight evening jacket with luminous gold accent
        hair: '#141722', hairHi: '#363d54', skin: '#e8b994',
        shirt: '#263a59', shirtHi: '#45618a', shirtShade: '#152236',
        accent: '#f7c95c', pack: '#2a9c92', pants: '#192233', boots: '#101624', hat: null
      }
    ],
    walkableZones,
    colliders: [],
    foregroundProps: [],
    regions: [
      { tag: 'building', rect: [0, 75, 1280, 315] },
      { tag: 'water', rect: [835, 380, 445, 130] },
      { tag: 'water', rect: [640, 536, 200, 62] },
      ...walkableZones.map(z => ({ tag: 'plaza', polygon: z.polygon }))
    ],
    placements: [
      // Upper Supertree Garden Walk accents
      ['supertreeLamp', 302, 502],
      ['supertreeLamp', 548, 502],
      ['mrtSign', 798, 504],
      // Left Satay by the Bay Hawker Lawn
      ['raintree', 42, 542],
      ['hawkerTable', 102, 548],
      ['supertreeLamp', 162, 540],
      ['satayStall', 104, 648],
      ['palmCluster', 44, 696],
      ['bench', 148, 696],
      // Central Supertree Amphitheater Boardwalk
      ['palmCluster', 426, 558],
      ['supertreeLamp', 606, 554],
      ['bench', 454, 696],
      ['planter', 562, 696],
      // Lower Botanical Promenade flanking the two Lotus & Koi Ponds
      ['mrtSign', 228, 694],
      ['supertreeLamp', 231, 625],
      ['bench', 332, 696],
      ['supertreeLamp', 738, 626],
      ['bench', 694, 696],
      ['palmCluster', 816, 696],
      // Right Merlion Cove & Singapore Flyer Terrace
      ['supertreeLamp', 884, 534],
      ['bench', 954, 540],
      ['palmCluster', 1020, 542],
      ['chiliCrab', 1090, 612],
      ['hawkerTable', 984, 636],
      ['hawkerTable', 1196, 594],
      ['supertreeLamp', 1234, 546],
      ['planter', 930, 696],
      ['bench', 1096, 696],
      ['raintree', 1236, 696]
    ],
    landmarks: [
      story('cloud_forest', 'Cloud Forest Conservatory', 96, 514,
        'Beneath a towering ribbed glass biodome, a mist-veiled indoor mountain drops one of the world\'s tallest indoor waterfalls through cool tropical cloud jungle.',
        'Elevated treetop walkways wind through rare orchids, pitcher plants, and tree ferns thriving in perpetual highland mist.'),
      story('flower_dome', 'Flower Dome & Raffles Skyline', 268, 514,
        'Spanning over a hectare without a single interior column, the glass shell of the Flower Dome shelters ancient olive groves, baobabs, and seasonal floral displays.',
        'Beyond its luminous steel-and-glass ribs, the neon towers of Raffles Place rise above the historic financial heart of Singapore.'),
      story('satay_hawker', 'Satay by the Bay Hawker Lawn', 104, 668,
        'Fragrant charcoal smoke curls beneath tropical rain trees as hawkers fan sizzling skewers of spiced chicken, beef, and mutton satay.',
        'Paired with woven ketupat rice cakes, crisp cucumber, and rich roasted peanut sauce, it is Gardens by the Bay\'s beloved twilight supper.'),
      story('orchid_steps', 'Orchid Garden Walk', 333, 641,
        'The orchid beds curve up towards the conservatories.',
        'Follow the amber rails up to the illuminated Supertrees.'),
      story('ocbc_skyway', 'OCBC Skyway Suspended Walk', 456, 516,
        'Suspended twenty-two meters above the garden floor, the curved OCBC Skyway links the giant vertical canopies in an airy 128-meter aerial stroll.',
        'From up among the bioluminescent trellis ribs, visitors look straight across the emerald park canopy toward Marina Bay Sands.'),
      story('supertree_grove', 'Supertree Grove Amphitheater', 516, 586,
        'Towering up to fifty meters straight out of the lush park floor, these futuristic vertical gardens wrap steel canopies in over 160,000 ferns, bromeliads, and orchids.',
        'Every evening, Garden Rhapsody transforms the grove into a pulsing symphony of orchid-magenta and electric-cyan light waves.'),
      story('marina_bay_sands', 'Marina Bay Sands & SkyPark', 668, 516,
        'Three sweeping curved hotel towers rise grandly behind the Supertrees, supporting a cantilevered 340-meter ship-shaped SkyPark deck.',
        'At night, rooftop palms silhouette against the twilight sky while Spectra laser beams fan high above the infinity pool.'),
      story('garden_koi_lagoon', 'Kingfisher Koi Lagoon', 740, 654,
        'Framed by mossy granite boulders and Traveller\'s Palms, this tranquil twilight lagoon mirrors the orchid-magenta glow of the eastern Supertree.',
        'Its cool breezes and gentle ripples link the lush botanical amphitheater to the crescent cove of Marina Bay just beyond.'),
      story('artscience_museum', 'ArtScience Museum Lotus', 886, 578,
        'Across the northern curve of the bayfront cove, ten sculpted white concrete petals unfold into the iconic open-lotus silhouette of the ArtScience Museum.',
        'Each asymmetrical petal channels tropical daylight into interactive galleries celebrating digital art, science, and design.'),
      story('merlion_cove', 'Merlion Promontory & Cove', 972, 566,
        'Standing watch on a curved granite promontory jutting into Marina Bay\'s crescent cove, Singapore\'s mythic half-lion, half-fish guardian spouts a constant sparkling arc.',
        'Traditional wooden bumboats strung with red-and-gold lanterns glide past the splash ripples beneath the neon skyline.'),
      story('chili_crab_terrace', 'Bayfront Chilli Crab & Kopi', 1090, 636,
        'Wok-tossed mud crab glazed in sweet-and-savory tomato-chilli gravy arrives piping hot alongside golden fried mantou buns made for dipping.',
        'Next door, a Peranakan kopitiam counter pulls foaming teh tarik and crisp charcoal-grilled kaya toast for the evening breeze.'),
      story('singapore_flyer', 'Singapore Flyer Observation Wheel', 1204, 548,
        'Rising 165 meters over the eastern bayfront, Asia\'s giant observation wheel lifts glowing glass capsules smoothly through the twilight sky.',
        'From its summit, the entire island-city unfolds—from glowing Supertree canopies below to ships anchored across the Singapore Strait.')
    ],
    npcSpawns: guests({
      upperWalk: [
        [44, 516],
        [72, 518, 'photographer'],
        [124, 514, null, [[244, 514]]],
        [182, 522],
        [242, 506],
        [326, 518, null, [[428, 518]]],
        [374, 510, 'photographer'],
        [488, 516, null, [[588, 516]]],
        [526, 524],
        [626, 514, null, [[742, 514]]],
        [698, 522, 'photographer'],
        [766, 516],
        [824, 514]
      ],
      hawkerLawn: [
        [34, 594],
        [68, 600, null, [[144, 600]]],
        [136, 580],
        [38, 640],
        [76, 668, 'photographer'],
        [146, 664],
        [118, 682, null, [[204, 682]]],
        [46, 672],
        [160, 566]
      ],
      supertreeCenter: [
        [418, 596],
        [458, 566, 'photographer'],
        [484, 544, null, [[576, 544]]],
        [516, 564],
        [548, 588, 'busker'],
        [584, 578, null, [[444, 578]]],
        [434, 624, null, [[572, 624]]],
        [492, 662],
        [538, 666, 'photographer'],
        [604, 608],
        [470, 610],
        [592, 650, null, [[664, 650]]]
      ],
      lowerPromenade: [
        [206, 646, null, [[348, 646]]],
        [246, 662],
        [314, 636, 'photographer'],
        [376, 654],
        [398, 674, null, [[264, 674]]],
        [614, 672, null, [[764, 672]]],
        [656, 644],
        [706, 656, 'busker'],
        [778, 644, null, [[864, 644]]],
        [838, 668]
      ],
      merlionTerrace: [
        [876, 558],
        [914, 560, 'photographer'],
        [944, 586, null, [[1024, 586]]],
        [996, 568],
        [1048, 554, null, [[1174, 554]]],
        [1112, 544, 'photographer'],
        [1168, 542],
        [1024, 652, null, [[1142, 652]]],
        [1066, 674],
        [1146, 634, 'busker'],
        [1182, 660, null, [[1024, 660]]],
        [1220, 636],
        [1246, 594],
        [904, 638, null, [[904, 568]]],
        [956, 668]
      ]
    }, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]),
    birds: [0, 1, 2, 3, 4, 5].map(i => ({
      x: 130 + i * 54,
      y: 58 + (i % 3) * 18,
      speed: 14 + (i % 3) * 2,
      amp: 4,
      phase: i * 1.15
    })),
    effects: {
      outline: palette.outline,
      plane: { x: 960, y: 28, speed: 30, dir: -1, tailCol: '#f5b83d', stripeCol: '#1f4178' },
      crowdStreams: [
        { minX: 896, maxX: 1034, baseY: 382, spreadY: 1, count: 12, scale: 'small', layer: 'behind' }
      ],
      watercraft: [
        { type: 'kayak', x: 1120, minX: 1020, maxX: 1252, y: 406, speed: 6, dir: -1 }
      ],
      beacons: [
        { x: 58, y: 58, speed: 2.0, phase: 0.0, coreSize: 3, glowSize: 9 },
        { x: 415, y: 156, speed: 1.9, phase: 0.7, coreSize: 3, glowSize: 10 },
        { x: 652, y: 104, speed: 1.7, phase: 1.4, coreSize: 3, glowSize: 9 },
        { x: 1140, y: 139, speed: 2.2, phase: 2.1, coreSize: 3, glowSize: 9 }
      ],
      flickerLights: [
        { x: 104, y: 602, color: '#ffae4a', size: 5, speed: 3.4, phase: 0.5 },
        { x: 1090, y: 566, color: '#ff6e9c', size: 5, speed: 2.6, phase: 1.3 },
        { x: 162, y: 480, color: '#3de0c8', size: 4, speed: 2.2, phase: 0.2 },
        { x: 302, y: 442, color: '#e856a8', size: 4, speed: 2.4, phase: 1.0 },
        { x: 548, y: 442, color: '#3de0c8', size: 4, speed: 2.4, phase: 1.8 },
        { x: 606, y: 494, color: '#e856a8', size: 4, speed: 2.1, phase: 2.5 },
        { x: 268, y: 566, color: '#3de0c8', size: 4, speed: 2.3, phase: 0.9 },
        { x: 738, y: 566, color: '#e856a8', size: 4, speed: 2.3, phase: 1.7 },
        { x: 884, y: 474, color: '#3de0c8', size: 4, speed: 2.0, phase: 2.2 },
        { x: 1234, y: 486, color: '#e856a8', size: 4, speed: 2.1, phase: 0.4 }
      ]
    }
  };

  config.orchids=[[333,647],[324,611],[267,577],[236,536],[235,478],[280,434],[330,397],[324,362],[269,335],[190,298]];
  config.skyway=[[190,298],[246,309],[302,312],[358,303],[415,286],[481,302],[548,310],[614,306],[680,294]];
  config.bayLink=[[680,294],[757,321],[794,357],[786,402],[745,446],[740,509]];
  PC.Craft.route(config,'Orchid canopy approach',config.orchids,21,9);
  PC.Craft.route(config,'Suspended walkway',config.skyway,13,8);
  PC.Craft.route(config,'Waterfront steps',config.bayLink,22,6);
  PC.Craft.route(config,'Cove connector',[[813,523],[871,523]],16);
  config.landmarks.push(
    story('canopy','Canopy light show',414,286,
      'The illuminated rail sends a wave of colour down to the water.',
      'Look between the trunks for its echo in the orchid garden.',25),
    story('lookout','Cloud Forest balcony',330,397,
      'A turn of the stairs opens a view into the cloud forest.',
      'Orchid roots cling to the trees beneath the glass.',26)
  );
  PC.registerWorld('singapore', {
    config,
    theme: { '--ui-accent': '#3de0c8' }
  });
})(window);
