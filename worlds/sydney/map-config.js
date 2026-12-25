/* Sydney — Sweeping Diagonal Mrs Macquarie's Point & Royal Botanic Peninsula
   overlooking Open Sydney Harbour, Sydney Harbour Bridge, Luna Park,
   Sydney Opera House on Bennelong Point, CBD Glass Skyline & Sydney Tower Eye. */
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
    leaves: ['#1d3b2d', '#2b5740', '#447a4f', '#72a158', '#b8c468'],
    flowers: ['#9e2436', '#d63e47', '#f07c4a', '#f5c75d', '#ffe899']
  };

  // Connected stepped rectangles hugging the diagonal curved headland & coastline
  const walkableZones = [
    zone('botanic', "Mrs Macquarie's Point & Botanic Lawn", 16, 456, 360, 250),
    zone('coastal', 'Farm Cove Coastal Bend', 360, 494, 300, 212),
    zone('promenade', 'Harbourside Sandstone Promenade', 645, 532, 315, 174),
    zone('quay', 'Bennelong & Quay Terrace', 945, 576, 318, 130)
  ];


  const config = {
    width: 1280,
    height: 720,
    zoomLevels: [1, 1.5, 2, 3],
    defaultZoomIndex: 0,
    defaultZoneName: "Mrs Macquarie's Point, Sydney",
    palette,
    spawn: { x: 490, y: 616, dir: 'down' },
    perspective: { minY: 454, maxY: 706, minScale: 0.76, maxScale: 1.12 },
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
      { tag: 'building', rect: [910, 38, 370, 390] },
      {
        tag: 'water',
        polygon: [
          [0, 224], [1280, 200], [1280, 566],
          [960, 519], [660, 479], [376, 446], [0, 414]
        ]
      },
      ...walkableZones.map(z => ({ tag: 'plaza', polygon: z.polygon }))
    ],
    placements: [
      // Left Royal Botanic Garden Headland Lawn (organic coastal parkland)
      ['figTree', 52, 526],
      ['waratahBed', 132, 480],
      ['bench', 216, 484],
      ['sandstoneLamp', 284, 482],
      ['figTree', 186, 594],
      ['waratahBed', 68, 668],
      ['bench', 158, 686],
      ['sandstoneLamp', 278, 676],

      // Center-Left Coastal Turn & Harbour Fish & Chips Kiosk
      ['fishChips', 355, 585],
      ['cafeUmbrella', 444, 590],
      ['figTree', 418, 520],
      ['sandstoneLamp', 526, 518],
      ['pierPost', 598, 522],
      ['bench', 464, 686],
      ['waratahBed', 576, 688],

      // Center-Right Sunlit Harbourside Sandstone Promenade
      ['ferrySign', 678, 560],
      ['surfRack', 758, 560],
      ['cafeUmbrella', 798, 636],
      ['sandstoneLamp', 846, 564],
      ['pierPost', 916, 566],
      ['bench', 706, 686],
      ['sandstoneLamp', 884, 688],

      // Lower-Right Quay Terrace & Coffee/Gelato Kiosk
      ['coffeeGelato', 975, 628],
      ['cafeUmbrella', 1076, 638],
      ['surfRack', 1146, 608],
      ['ferrySign', 1222, 608],
      ['sandstoneLamp', 1044, 688],
      ['bench', 1152, 688],
      ['figTree', 1266, 711]
    ],
    landmarks: [
      story('mrs_macquaries_chair', "Mrs Macquarie's Chair", 86, 492,
        'Hand-carved into a Hawkesbury sandstone ledge by convicts in 1810, this coastal bench was Elizabeth Macquarie\'s favorite vantage for watching ships enter Port Jackson.',
        'From the tip of the Botanic peninsula, the sweeping diagonal panorama frames the Harbour Bridge, Opera House sails, and Pacific Heads in a single breath.'),
      story('luna_park', 'Luna Park & Milsons Point', 132, 558,
        'Across the sunlit northern channel beneath the steel bridge approach, the giant smiling face of Luna Park greets ferries gliding past Milsons Point.',
        'Opened in 1935 beside Lavender Bay, its Art Deco towers and rotating harbourside Ferris wheel have delighted Sydney families for generations.'),
      story('botanic_lawn', 'Royal Botanic Garden Lawn', 238, 636,
        'Rolling emerald lawns shaded by gnarled Moreton Bay figs sweep down to the sandstone seawall, dotted with picnic blankets and crimson Australian waratahs.',
        'Established in 1816 around Farm Cove, the waterfront gardens blend native eucalypts with breezy harbourside footpaths and cheeky cockatoos.'),
      story('harbour_bridge', 'Sydney Harbour Bridge', 324, 508,
        'Affectionately nicknamed the Coathanger, the 503-meter single-span steel arch leaps boldly across Port Jackson from North Sydney to Dawes Point.',
        'Double-decker Waratah trains, harbor cyclists, and bridge climbers high along the upper arch share dazzling views of the sapphire bay below.'),
      story('fish_chips_turn', 'Harbour Fish & Chips Kiosk', 368, 622,
        'Crisp beer-battered barramundi and hot sea-salted chips wrapped in butcher paper are served right where the Botanic lawn curves onto the coastal walk.',
        'Keep a cheerful eye on the bold harbour seagulls circling overhead—they know the exact rustle of an unguarded parcel of hot chips.'),
      story('bridge_pylon', 'Harbour Bridge Pylon Lookout', 476, 540,
        'Twin 89-meter Moruya granite pylons anchor both ends of the steel arch, standing guard above Dawes Point and the historic lanes of The Rocks.',
        'Two hundred stone steps inside the south-east pylon climb to an open gallery with sweeping views across Bennelong Point and the eastern suburbs.'),
      story('farm_cove', 'Farm Cove Coastal Bend', 572, 566,
        'Warm Hawkesbury sandstone blocks trace the natural curve of Farm Cove as emerald-and-gold ferries trace silver foam wakes across the open bay.',
        'Joggers, sketch artists, and harbour strollers follow this sunlit seawall all the way from Mrs Macquarie\'s Point to the Opera House steps.'),
      story('opera_house', 'Sydney Opera House', 718, 588,
        'Jutting proudly into the open harbour on Bennelong Point, Jorn Utzon\'s billowing concrete shells shimmer with over a million glazed Swedish ceramic tiles.',
        'Surrounded on three sides by sparkling blue water, the sails catch the warm apricot-gold afternoon sun above the Concert Hall and Opera Theatre.'),
      story('bennelong_point', 'Bennelong Point Peninsula', 862, 626,
        'Broad pink-granite terraces wrap around Bennelong Point, named after Woollarawarre Bennelong, a senior Eora man who lived on this headland in the 1790s.',
        'Yachts tack close past the seawall while twilight cruises steer toward the Pacific Heads beneath glowing cathedral-like glass atriums.'),
      story('coffee_gelato', 'Aussie Flat White & Gelato', 974, 662,
        'Velvety Sydney flat whites poured with silky microfoam pair with chilled mango, macadamia, and passionfruit gelato on the sunlit harbour terrace.',
        'Beside the coastal surfboard racks, locals pause after an ocean swim to watch the late-afternoon sun gild the harbour waves.'),
      story('sydney_tower', 'CBD Skyline & Sydney Tower Eye', 1106, 610,
        'Soaring 309 meters above the glass towers of Circular Quay and Barangaroo, the faceted golden turret of Sydney Tower Eye gleams like a coastal beacon.',
        'On clear Pacific afternoons, its 360-degree observation deck takes in Bondi\'s golden surf line, Botany Bay, and the distant Blue Mountains.'),
      story('circular_quay', 'Circular Quay Ferry Wharves', 1206, 646,
        'Across the eastern cove beneath Customs House, emerald-green and gold Sydney Ferries berth at Circular Quay for Manly, Taronga Zoo, and Watsons Bay.',
        'Commuters insist the thirty-minute Manly ferry crossing past the Opera House and Sydney Heads is the finest public transit ride in the world.')
    ],
    npcSpawns: guests({
      botanic: [
        [34, 480],
        [72, 564, 'photographer'],
        [106, 514, null, [[192, 514]]],
        [124, 624],
        [146, 562, 'busker'],
        [184, 526],
        [218, 562, null, [[284, 562]]],
        [244, 608],
        [268, 518, 'photographer'],
        [296, 594],
        [320, 648, null, [[224, 656]]],
        [214, 682],
        [114, 664],
        [44, 610, null, [[122, 610]]],
        [342, 476, 'photographer']
      ],
      coastal: [
        [374, 536, null, [[452, 536]]],
        [384, 654],
        [414, 624, 'photographer'],
        [442, 548],
        [462, 640, null, [[548, 640]]],
        [488, 574],
        [516, 604, 'busker'],
        [534, 552],
        [558, 624, null, [[636, 624]]],
        [574, 588],
        [606, 556, 'photographer'],
        [624, 652],
        [520, 664, null, [[414, 664]]],
        [636, 602],
        [398, 692]
      ],
      promenade: [
        [662, 594, null, [[742, 594]]],
        [676, 648],
        [704, 564, 'photographer'],
        [726, 622],
        [752, 656, null, [[838, 656]]],
        [784, 588],
        [818, 584, 'busker'],
        [846, 614],
        [868, 648, null, [[936, 648]]],
        [892, 592, 'photographer'],
        [916, 622],
        [760, 688, null, [[842, 688]]],
        [664, 682],
        [934, 678]
      ],
      quay: [
        [958, 590, null, [[1046, 590]]],
        [988, 672],
        [1018, 648, 'photographer'],
        [1044, 608],
        [1074, 668, null, [[1148, 668]]],
        [1106, 628],
        [1128, 654, 'busker'],
        [1168, 636, null, [[1228, 636]]],
        [1188, 602, 'photographer'],
        [1202, 672],
        [1238, 648],
        [1028, 622]
      ],
      strollers: [
        [88, 596, null, [[156, 596]]],
        [264, 540, null, [[344, 540]]],
        [458, 660, null, [[564, 660]]],
        [610, 636, null, [[712, 636]]],
        [788, 676, null, [[862, 676]]],
        [1086, 594, null, [[1126, 594]]]
      ]
    }, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]),
    birds: [0, 1, 2, 3, 4].map(i => ({
      x: 240 + i * 74,
      y: 66 + (i % 3) * 18,
      speed: 14 + (i % 3) * 2,
      amp: 4,
      phase: i * 1.15
    })),
    effects: {
      outline: palette.outline,
      plane: { x: 880, y: 32, speed: 30, dir: -1, tailCol: '#d42a2a', stripeCol: '#f4ecdc' },
      beacons: [
        { x: 1086, y: 38, speed: 2.0, phase: 0.0, coreSize: 3, glowSize: 9 },
        { x: 1086, y: 92, speed: 2.0, phase: 1.3, coreSize: 2, glowSize: 7 },
        { x: 290, y: 56, speed: 1.6, phase: 0.5, coreSize: 2, glowSize: 7 }
      ],
      flickerLights: [
        { x: 355, y: 540, color: '#ffd373', size: 5, speed: 2.8, phase: 0.8 },
        { x: 975, y: 584, color: '#7be3d2', size: 5, speed: 2.2, phase: 1.9 },
        { x: 678, y: 526, color: '#ffe594', size: 4, speed: 2.5, phase: 0.3 }
      ]
    }
  };

  config.foreshore=[[1041,590],[1041,508],[1082,451],[1082,422],[969,400],[845,375],[715,375],[621,375]];
  config.botanic=[[155,563],[159,505],[278,515],[285,568],[319,604],[414,610],[518,625],[614,611],[678,611]];
  PC.Craft.route(config,'Bennelong promenade',config.foreshore,30,12);

  config.landmarks.push(
    story('steps','Forecourt steps',715,375,
      'A trail of amber lights runs along the foot of the concert hall.',
      'The tiles on the sails reflect both the sun and the changing sea.',27),
    story('landing','Ferry landing',1082,440,
      'Walk along the wooden pontoon as the ferries tie up at Circular Quay.',
      'The green hulls sit low in the water behind a bright white wake.',25)
  );
  PC.registerWorld('sydney', {
    config,
    theme: { '--ui-accent': '#3fa9c4' }
  });
})(window);
