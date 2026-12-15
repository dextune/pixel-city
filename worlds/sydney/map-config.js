/* Sydney at golden-afternoon sunlit harbour, looking across Sydney Harbour toward
   Luna Park, Sydney Harbour Bridge, Sydney Opera House on Bennelong Point,
   Circular Quay, Customs House, Sydney Tower Eye and the Royal Botanic Garden.
   0-185    Sunlit afternoon sky | Harbour Bridge arch | Sydney Tower Eye & CBD skyline
   185-355  Luna Park | Harbour Bridge pylons & deck | Sydney Opera House | Customs House
   355-505  Sparkling Sydney Harbour | Ferries & sailboats | Bennelong seawall & wharves
   505-719  The Rocks Market | Circular Quay Promenade & Wharf | Royal Botanic Garden Walk */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const { zone, story, guests } = PC.WorldLayout;

  const palette = {
    outline: '#162333',
    lampGlow: '#ffe594',
    light: '#fff7e0',
    shade: '#4a607a',
    stone: '#d9be98',
    stucco: '#f4ecdc',
    roof: '#c4583c',
    copper: '#2e8c83',
    paving: '#cbbba0',
    tile: '#e3d6be',
    grout: '#948671',
    glass: '#233b56',
    leaves: ['#1e3b2f', '#2f5944', '#4a7a52', '#7da05c', '#c8c46a'],
    flowers: ['#b83b4a', '#e05c47', '#f0944d', '#f5c75d', '#ffe899']
  };

  const walkableZones = [
    zone('rocks', 'The Rocks Market Terrace', 14, 540, 436, 166),
    zone('quay', 'Circular Quay Promenade', 450, 526, 426, 180),
    zone('wharf', 'Circular Quay Ferry Wharf', 588, 456, 84, 78),
    zone('botanic', 'Royal Botanic Garden Walk', 876, 536, 390, 170)
  ];

  const config = {
    width: 1280,
    height: 720,
    zoomLevels: [1],
    defaultZoomIndex: 0,
    defaultZoneName: 'Circular Quay, Sydney',
    palette,
    spawn: { x: 632, y: 616, dir: 'down' },
    perspective: { minY: 454, maxY: 704, minScale: 0.76, maxScale: 1.12 },
    extraSkins: [
      {
        hair: '#6b472c', hairHi: '#a8784a', skin: '#e8b48e',
        shirt: '#2a7b8c', shirtHi: '#4da8b8', shirtShade: '#1a505c',
        accent: '#f5c75d', pack: '#c4583c', pants: '#d9c39e', boots: '#3d3028', hat: '#f4ecdc'
      },
      {
        hair: '#24222b', hairHi: '#4b4759', skin: '#d99f79',
        shirt: '#f2e8d5', shirtHi: '#ffffff', shirtShade: '#bfb29d',
        accent: '#2e8c83', pack: '#2b4766', pants: '#273a54', boots: '#1c2430', hat: '#2a7b8c'
      },
      {
        hair: '#b87f3d', hairHi: '#e0ad63', skin: '#f0c09c',
        shirt: '#d96348', shirtHi: '#f0896e', shirtShade: '#9c3d2a',
        accent: '#ffe594', pack: '#355c47', pants: '#34475e', boots: '#2b2420', hat: null
      }
    ],
    walkableZones,
    colliders: [],
    foregroundProps: [],
    regions: [
      { tag: 'building', rect: [0, 120, 1280, 236] },
      { tag: 'water', rect: [0, 356, 1280, 152] },
      ...walkableZones.map(z => ({ tag: 'plaza', polygon: z.polygon }))
    ],
    placements: [
      ['figTree', 194, 560],
      ['cafeUmbrella', 102, 596],
      ['sandstoneLamp', 248, 558],
      ['pierPost', 292, 564],
      ['ferrySign', 356, 560],
      ['figTree', 426, 564],
      ['sandstoneLamp', 554, 548],
      ['sandstoneLamp', 706, 548],
      ['fishChips', 536, 616],
      ['coffeeGelato', 762, 614],
      ['planter', 844, 554],
      ['figTree', 908, 564],
      ['cafeUmbrella', 1018, 614],
      ['pierPost', 1098, 568],
      ['cafeUmbrella', 1182, 594],
      ['sandstoneLamp', 1244, 564],
      ['planter', 48, 692],
      ['bench', 142, 688],
      ['sandstoneLamp', 246, 690],
      ['ferrySign', 356, 688],
      ['planter', 456, 692],
      ['bench', 536, 688],
      ['bench', 632, 692],
      ['sandstoneLamp', 812, 690],
      ['bench', 958, 688],
      ['figTree', 1236, 704]
    ],
    landmarks: [
      story('luna_park', 'Luna Park Sydney', 96, 622,
        'Across the sparkling northern shore, the giant smiling face of Luna Park welcomes ferries and carnival-goers beneath Milsons Point.',
        'Opened in 1935 beside the Harbour Bridge, its Art Deco towers and Ferris wheel still light up Lavender Bay every afternoon.'),
      story('the_rocks', 'The Rocks Market', 218, 636,
        'Honey-toned Hawkesbury sandstone terraces line Sydney\'s oldest harbourside quarter, where weekend stalls sell local crafts and bush honey.',
        'Narrow cobblestone laneways wind past historic pubs and heritage bond stores carved straight into the bedrock.'),
      story('harbour_bridge', 'Sydney Harbour Bridge', 306, 616,
        'Affectionately nicknamed the Coathanger, the single-span steel arch leaps 503 meters across Port Jackson from Dawes Point to North Sydney.',
        'Double-decker trains, cyclists, and climbers high on the upper steel chord share panoramic views of the blue harbour below.'),
      story('bridge_pylon', 'Harbour Bridge Pylon Lookout', 396, 622,
        'Twin monumental Moruya granite pylons frame the steel arch, standing 89 meters tall above the waterfront wharves.',
        'Two hundred stone steps inside the south-east pylon lead to an open-air gallery overlooking both the bridge deck and Opera House.'),
      story('circular_quay', 'Circular Quay Promenade', 474, 596,
        'Salt breezes drift across Sydney\'s grand maritime front porch as commuter ferries berth just steps from bustling harbourfront cafes.',
        'Street musicians and didgeridoo players fill the sunlit promenade while sailboats tack past Bennelong Point.'),
      story('fish_chips', 'Harbour Fish & Chips & Flat White', 612, 646,
        'Crisp beer-battered barramundi and hot chips wrapped in butcher paper pair with velvety Aussie flat whites and chilled gelato.',
        'Keep a cheerful eye on the bold harbour seagulls perched on the sandstone bollards—they never miss a stray chip.'),
      story('ferry_wharf', 'Circular Quay Ferry Wharf', 630, 480,
        'Emerald-green and gold Sydney Ferries glide out of Wharves 3 and 4, bound for Manly\'s ocean surf, Taronga Zoo, and Watsons Bay.',
        'Locals swear the thirty-minute Manly crossing past the Heads is the most scenic public transit commute on Earth.'),
      story('opera_house', 'Sydney Opera House', 718, 578,
        'Jorn Utzon\'s soaring concrete shells, clad in over one million glazed Swedish ceramic tiles, catch the warm apricot-gold afternoon sun.',
        'Beneath the billowing sails on Bennelong Point, concert halls and theatres host symphonies, opera, and contemporary performances year-round.'),
      story('bennelong', 'Bennelong Point Seawall', 878, 598,
        'Broad pink-granite steps sweep around the tip of Bennelong Point, where waves slap rhythmically against the harbour seawall.',
        'At golden hour, the Opera House concourse glows amber while yachts and twilight cruises trace silver wakes toward the Pacific.'),
      story('customs_house', 'Customs House & Quay Skyline', 992, 636,
        'The sandstone colonnade of 1845 Customs House anchors Circular Quay beneath the shimmering glass towers of Barangaroo and the CBD.',
        'Inside its sunlit atrium, a vast under-floor scale model of Sydney lets visitors walk right over the city\'s streets and bays.'),
      story('sydney_tower', 'Sydney Tower Eye', 1094, 620,
        'Rising 309 meters above the central skyline, the faceted golden turret of Sydney Tower Eye gleams like a lighthouse in the late sun.',
        'On clear afternoons, its 360-degree observation deck reveals everything from Bondi\'s surf line to the distant Blue Mountains.'),
      story('botanic_garden', 'Royal Botanic Garden Walk', 1178, 650,
        'Shaded by sprawling Moreton Bay figs and fragrant eucalypts, the harbourside path curves past crimson waratahs into Farm Cove.',
        'Established in 1816, the waterfront gardens offer tranquil lawns and one of the finest postcard vistas of the Opera House and Bridge.')
    ],
    npcSpawns: guests({
      rocks: [
        [36, 618],
        [82, 636, 'photographer'],
        [114, 656],
        [168, 636, null, [[268, 636]]],
        [192, 666],
        [232, 596],
        [274, 608, null, [[328, 608]]],
        [318, 652, 'busker'],
        [342, 626],
        [388, 588, null, [[448, 588]]],
        [418, 656],
        [154, 596],
        [204, 582]
      ],
      quay: [
        [478, 634, null, [[560, 654]]],
        [498, 584, 'photographer'],
        [534, 572],
        [566, 566, null, [[692, 566]]],
        [608, 496, 'photographer'],
        [652, 488, null, [[652, 548]]],
        [612, 530, null, [[612, 586]]],
        [636, 586],
        [664, 620, 'busker'],
        [682, 592],
        [702, 646, null, [[784, 646]]],
        [734, 564],
        [798, 574, 'photographer'],
        [828, 618],
        [854, 646, null, [[760, 662]]],
        [512, 668]
      ],
      botanic: [
        [898, 626, null, [[978, 626]]],
        [916, 656],
        [942, 594, 'photographer'],
        [976, 652],
        [1024, 632],
        [1046, 640, null, [[1132, 640]]],
        [1078, 596],
        [1116, 604, 'busker'],
        [1142, 662, null, [[1036, 668]]],
        [1186, 632],
        [1218, 614, 'photographer'],
        [1238, 650],
        [1202, 672],
        [936, 636, null, [[874, 636]]],
        [1008, 674]
      ],
      strollers: [
        [164, 616, null, [[288, 616]]],
        [330, 666, null, [[428, 666]]],
        [470, 612, null, [[470, 664]]],
        [670, 664, null, [[586, 664]]],
        [746, 672, null, [[862, 672]]],
        [882, 578, null, [[954, 578]]],
        [1072, 604, null, [[1136, 604]]],
        [1132, 682, null, [[1204, 682]]],
        [56, 656, null, [[124, 656]]],
        [278, 672, null, [[196, 672]]]
      ]
    }, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]),
    birds: [0, 1, 2, 3, 4, 5].map(i => ({
      x: 160 + i * 44,
      y: 72 + (i % 3) * 16,
      speed: 15 + (i % 3) * 2,
      amp: 4,
      phase: i * 1.05
    })),
    effects: {
      outline: palette.outline,
      plane: { x: 860, y: 34, speed: 30, dir: -1, tailCol: '#d42a2a', stripeCol: '#f4ecdc' },
      crowdStreams: [
        { minX: 622, maxX: 944, baseY: 346, spreadY: 3, count: 22, scale: 'small', layer: 'behind' },
        { minX: 966, maxX: 1244, baseY: 348, spreadY: 3, count: 16, scale: 'small', layer: 'behind' }
      ],
      watercraft: [
        { type: 'sailboat', x: 240, minX: 30, maxX: 550, y: 406, speed: 9, dir: 1 },
        { type: 'sailboat', x: 860, minX: 700, maxX: 1230, y: 414, speed: 8, dir: -1 },
        { type: 'kayak', x: 1120, minX: 740, maxX: 1240, y: 468, speed: 7, dir: -1 },
        { type: 'paddleboard', x: 140, minX: 35, maxX: 480, y: 468, speed: 6, dir: 1 }
      ],
      beacons: [
        { x: 1084, y: 20, speed: 2.0, phase: 0.0, coreSize: 3, glowSize: 9 },
        { x: 1084, y: 82, speed: 2.0, phase: 1.3, coreSize: 2, glowSize: 7 },
        { x: 368, y: 68, speed: 1.6, phase: 0.5, coreSize: 2, glowSize: 7 }
      ],
      flickerLights: [
        { x: 356, y: 506, color: '#ffe594', size: 4, speed: 2.4, phase: 0.4 },
        { x: 536, y: 572, color: '#ffd373', size: 5, speed: 3.0, phase: 1.2 },
        { x: 762, y: 572, color: '#7be3d2', size: 5, speed: 2.2, phase: 2.1 }
      ]
    }
  };

  PC.registerWorld('sydney', {
    config,
    theme: { '--ui-accent': '#45b8c9' }
  });
})(window);
