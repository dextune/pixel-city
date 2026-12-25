/* Kyoto at sakura twilight — iconic stepped Higashiyama Ninenzaka pagoda street
   climbing straight toward the 5-story Yasaka Pagoda, framed by dark-cedar Gion
   machiya townhouses, Arashiyama Bamboo Grove, Kinkaku-ji, Kiyomizu-dera stage,
   a lower-left Zen koi garden with arched drum bridge, and Mount Inari's winding
   Fushimi Inari Senbon Torii tunnel on the eastern hillside.
   0-195    Sakura-dusk sky bands | Higashiyama ridges | Kinkaku-ji | Yasaka Pagoda spire
   135-565  Arashiyama Bamboo | Kiyomizu-dera | Yasaka Pagoda & Ninenzaka steps | Fushimi Inari
   435-575  Stepped Gion & Higashiyama machiya facades | Zen Koi Stream & Drum Bridge
   458-719  Winding Ninenzaka granite steps, lantern terrace & Gion/Inari flagstone street */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const { zone, story, guests } = PC.WorldLayout;

  const palette = {
    outline: '#1d1826',
    lampGlow: '#ffd87d',
    light: '#fff2d6',
    shade: '#4a415c',
    stone: '#c9bfb2',
    stucco: '#ece2d4',
    roof: '#485469',
    copper: '#c94432',
    paving: '#968d86',
    tile: '#b8afa6',
    grout: '#59514e',
    glass: '#282336',
    leaves: ['#5c2c42', '#9c4e6b', '#d9849f', '#f2b8c6', '#ffe3ec'],
    flowers: ['#3c5438', '#567847', '#c94432', '#f2b8c6', '#ffd87d']
  };

  const walkableZones = [
    zone('pagoda_steps', 'Ninenzaka Pagoda Steps', 526, 458, 212, 72),
    zone('ninenzaka', 'Ninenzaka Lantern Terrace', 290, 524, 670, 96),
    zone('gion_street', 'Gion Machiya & Inari Lane', 18, 576, 1244, 132)
  ];

  // Lanes beneath the bell tower and through the shrine's east gate.
  const pilgrimSteps = [[632, 465], [632, 379]];
  const inariSteps = [[900, 568], [900, 514], [889, 455], [876, 385]];

  const config = {
    width: 1280,
    height: 720,
    zoomLevels: [1, 1.5, 2, 3],
    defaultZoomIndex: 0,
    defaultZoneName: 'Ninenzaka & Higashiyama, Kyoto',
    palette,
    spawn: { x: 632, y: 632, dir: 'down' },
    perspective: { minY: 458, maxY: 706, minScale: 0.74, maxScale: 1.12 },
    extraSkins: [
      // Vermilion & sakura kimono
      {
        hair: '#1e1926', hairHi: '#423952', skin: '#f2cfb8',
        shirt: '#c94432', shirtHi: '#e66c5a', shirtShade: '#8c281c',
        accent: '#ffd87d', pack: '#f2b8c6', pants: '#9e2e24', boots: '#ece2d4', hat: null
      },
      // Indigo yukata with gold obi
      {
        hair: '#241e2e', hairHi: '#4a415c', skin: '#e8c2a8',
        shirt: '#2d3f6b', shirtHi: '#4b649e', shirtShade: '#1c2847',
        accent: '#e8b948', pack: '#d9849f', pants: '#233257', boots: '#5c3c2e', hat: null
      },
      // Matcha green kimono with blush obi
      {
        hair: '#1c1824', hairHi: '#3d344a', skin: '#f0cbb3',
        shirt: '#4f7d46', shirtHi: '#73a668', shirtShade: '#31522b',
        accent: '#f2b8c6', pack: '#ffd87d', pants: '#3b6134', boots: '#ece2d4', hat: null
      },
      // Plum & wisteria evening kimono
      {
        hair: '#1a1524', hairHi: '#3c3252', skin: '#f2d2be',
        shirt: '#693c78', shirtHi: '#945ca6', shirtShade: '#43244f',
        accent: '#ffd87d', pack: '#ffe3ec', pants: '#4f2c5c', boots: '#ece2d4', hat: null
      }
    ],
    walkableZones, inariSteps,
    colliders: [],
    foregroundProps: [],
    regions: [
      { tag: 'building', rect: [0, 155, 520, 415] },
      { tag: 'building', rect: [555, 52, 155, 305] },
      { tag: 'building', rect: [740, 175, 540, 395] },
      { tag: 'water', rect: [142, 514, 146, 54] },
      ...walkableZones.map(z => ({ tag: 'plaza', polygon: z.polygon }))
    ],
    placements: [
      // Left machiya lane, Zen garden edge & bamboo entrance
      ['sakura', 68, 608],
      ['maikoPost', 116, 594],
      ['matcha', 180, 622],
      ['wagasa', 286, 616],
      ['toro', 358, 544],
      ['sakura', 452, 548],
      // Stepped Ninenzaka pagoda stairs & terrace lanterns
      ['maikoPost', 538, 494],
      ['maikoPost', 726, 494],
      ['toro', 516, 542],
      ['toro', 748, 542],
      // Right Fushimi Inari torii approach & Higashiyama tea terrace
      ['wagasa', 794, 586],
      ['kitsune', 834, 548],
      ['torii', 897, 542],
      ['kitsune', 934, 548],
      ['ramen', 1040, 616],
      ['maikoPost', 1132, 598],
      ['sakura', 1212, 608],
      // Lower foreground street organic framing
      ['toro', 52, 688],
      ['wagasa', 132, 692],
      ['rickshaw', 344, 682],
      ['maikoPost', 454, 694],
      ['bench', 544, 696],
      ['toro', 728, 694],
      ['bench', 864, 694],
      ['wagasa', 1116, 688],
      ['sakura', 1234, 698]
    ],
    landmarks: [
      story('arashiyama', 'Arashiyama Bamboo Grove', 62, 646,
        'Towering emerald bamboo stalks sway along Kyoto\'s western edge, rustling softly in the cool evening breeze.',
        'At dusk, warm lantern light filters through the jade grove toward the historic machiya lanes below.'),
      story('kinkakuji', 'Kinkaku-ji (Golden Pavilion)', 118, 648,
        'High on the misty northwest slope, the three-story Zen pavilion gleams in pure gold leaf beneath a bronze phoenix.',
        'Built in 1397 as Shogun Ashikaga Yoshimitsu\'s villa, its golden silhouette shines above Mirror Pond at twilight.'),
      story('matcha_teahouse', 'Gion Matcha & Dango Teahouse', 180, 644,
        'Stone-ground Uji matcha is whisked into velvety emerald foam beside skewers of pink, white, and mugwort hanami dango.',
        'Tucked against dark-cedar Gion machiya lattices, the teahouse welcomes travelers pausing along the flagstones.'),
      story('zen_koi_bridge', 'Zen Koi Stream & Drum Bridge', 242, 594,
        'An arched vermilion taiko-bashi drum bridge curves across a mossy garden cove where orange and calico koi glide quietly.',
        'Fed by a stone mountain rill beneath the bamboo grove, the miniature Zen pond reflects the twilight lantern glow.'),
      story('kiyomizu', 'Kiyomizu-dera Wooden Stage', 362, 578,
        'Supported by 139 interlocking zelkova timber pillars built without a single nail, Kiyomizu-dera\'s grand stage overhangs the cliff.',
        'Framed by crimson autumn maples and pink cherry blossoms, the wooden veranda looks out over all of Higashiyama.'),
      story('ninenzaka_slope', 'Ninenzaka Stone-Flagged Steps', 492, 578,
        'Weathered granite steps and stone drainage gutters wind uphill between dark-cedar machiya townhouses and hanging paper lanterns.',
        'Preserved wooden eaves and slate kawara tiles echo the timeless cadence of old imperial Kyoto.'),
      story('yasaka_pagoda', 'Yasaka Pagoda (Hokan-ji)', 632, 488,
        'Rising 46 meters into the sakura-rose twilight, the five-story Yasaka Pagoda crowns the crest of the Ninenzaka stone steps.',
        'Rebuilt in 1440, its upturned tiled eaves and golden bronze sorin spire form Kyoto\'s most iconic axial view.'),
      story('gion_machiya', 'Gion Cedar Machiya & Rickshaw Lane', 416, 650,
        'Slender wooden koshi lattices, curved bamboo inuyarai fences, and lacquered rickshaws line the storied ochaya quarter.',
        'At twilight, wooden geta sandals tap softly along the flagstones as golden light spills from shoji screens.'),
      story('higashiyama_tea', 'Higashiyama Wagasa Tea Terrace', 768, 616,
        'Beneath vermilion oiled-paper wagasa parasols and scarlet-draped benches, visitors sip roasted hojicha tea in the dusk air.',
        'From this quiet terrace, the lantern-lit pagoda steps and Mount Inari\'s red shrine gates meet in a single view.'),
      story('senbon_torii', 'Fushimi Inari & Senbon Torii', 884, 566,
        'Guarded by carved stone kitsune foxes in crimson bibs, a vermilion torii gate opens onto Mount Inari\'s winding Senbon Torii tunnel.',
        'Thousands of lacquered gates zig-zag up the cedar hillside toward sacred sanctuaries dedicated to prosperity and harvest.'),
      story('ramen_yatai', 'Gion Lantern Ramen Yatai', 1040, 642,
        'Beneath swaying crimson chochin lanterns, aromatic Kyoto soy-broth ramen and charcoal yakitori steam into the cool night air.',
        'Warm laughter and the clink of ceramic cups drift out from behind bright vermilion noren curtains.'),
      story('inari_machiya', 'Eastern Higashiyama Teahouse Row', 1174, 644,
        'Stepped slate roofs, warm shoji balconies, and weeping shidarezakura branches frame the eastern entrance to the shrine lane.',
        'Evening pilgrims linger under glowing eaves before ascending the lantern-lit trails of Mount Inari.')
    ],
    npcSpawns: guests({
      pagoda_steps: [
        [572, 474, 'photographer'],
        [612, 472, null, [[664, 472]]],
        [692, 476],
        [564, 502, null, [[564, 548]]],
        [632, 504],
        [698, 502, null, [[698, 550]]],
        [600, 518, null, [[668, 518]]],
        [654, 488, 'photographer']
      ],
      ninenzaka: [
        [314, 542, 'photographer'],
        [334, 566, null, [[428, 566]]],
        [394, 544],
        [420, 588, 'busker'],
        [480, 558, null, [[568, 558]]],
        [542, 586],
        [588, 546, null, [[680, 546]]],
        [626, 574, 'photographer'],
        [676, 586, null, [[744, 586]]],
        [714, 554],
        [784, 550, null, [[808, 550]]],
        [858, 568, 'photographer'],
        [912, 566],
        [946, 586, null, [[862, 586]]]
      ],
      gion_west: [
        [34, 632],
        [46, 662, null, [[96, 662]]],
        [88, 628, 'photographer'],
        [106, 658],
        [146, 646, null, [[242, 646]]],
        [176, 672, null, [[264, 672]]],
        [204, 696],
        [246, 626, 'photographer'],
        [264, 658, null, [[264, 692]]],
        [308, 642],
        [338, 630, null, [[424, 630]]],
        [386, 672, 'busker'],
        [414, 688, null, [[382, 688]]],
        [466, 616, null, [[466, 668]]]
      ],
      gion_center: [
        [504, 640, null, [[586, 640]]],
        [520, 612],
        [566, 664, null, [[648, 664]]],
        [604, 608, 'photographer'],
        [662, 616],
        [684, 644, null, [[764, 644]]],
        [642, 688, null, [[594, 688]]],
        [706, 672],
        [756, 626, null, [[838, 626]]],
        [784, 676, null, [[754, 676]]],
        [818, 654, 'busker'],
        [540, 656]
      ],
      inari_east: [
        [854, 610, null, [[946, 610]]],
        [898, 646],
        [926, 674, null, [[1024, 674]]],
        [964, 626, 'photographer'],
        [980, 654, null, [[1076, 654]]],
        [1028, 688],
        [1078, 638, null, [[1154, 638]]],
        [1112, 616],
        [1164, 622, 'photographer'],
        [1176, 662, null, [[1236, 662]]],
        [1184, 692, null, [[1156, 692]]],
        [1236, 636]
      ]
    }, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]),
    birds: [0, 1, 2, 3, 4].map(i => ({
      x: 130 + i * 48,
      y: 66 + (i % 3) * 14,
      speed: 11 + (i % 3) * 2,
      amp: 4,
      phase: i * 1.25
    })),
    effects: {
      outline: palette.outline,
      weather: { type: 'petals', count: 36, speedY: 16, speedX: -12 },
      crowdStreams: [],
      beacons: [
        { x: 204, y: 142, speed: 1.5, phase: 0.2, coreSize: 2, glowSize: 7 },
        { x: 632, y: 52, speed: 1.9, phase: 0.9, coreSize: 2, glowSize: 8 }
      ],
      flickerLights: [
        { x: 116, y: 556, color: '#ffcf70', size: 4, speed: 2.3, phase: 0.4 },
        { x: 180, y: 576, color: '#ffd87d', size: 5, speed: 2.5, phase: 1.1 },
        { x: 358, y: 512, color: '#ffd87d', size: 4, speed: 2.1, phase: 0.8 },
        { x: 516, y: 510, color: '#ffd87d', size: 4, speed: 2.4, phase: 1.7 },
        { x: 538, y: 456, color: '#ffcf70', size: 4, speed: 2.6, phase: 0.3 },
        { x: 726, y: 456, color: '#ffcf70', size: 4, speed: 2.5, phase: 2.2 },
        { x: 748, y: 510, color: '#ffd87d', size: 4, speed: 2.2, phase: 1.4 },
        { x: 1040, y: 570, color: '#ff8a6b', size: 5, speed: 2.9, phase: 0.6 },
        { x: 1132, y: 560, color: '#ffcf70', size: 4, speed: 2.4, phase: 2.7 }
      ]
    }
  };

  PC.Craft.route(config, 'Bell tower stairs', pilgrimSteps, 106, 4);
  PC.Craft.route(config, 'Shrine steps', inariSteps, 32, 3);
  config.landmarks.push(
    story('bell', 'Hokan-ji bronze bell', 632, 376,
      'Watch the suspended wooden striker meet the lip of the bronze bell.',
      'A small flock leaves the roof as the vibration carries over Higashiyama.', 26),
    story('votive', 'Inari votive plaques', 878, 391,
      'Lanterns flicker in succession along the fox path.',
      'Pilgrims leave small wooden plaques with their wishes at the shrine.', 28)
  );
  PC.registerWorld('kyoto', {
    config,
    theme: { '--ui-accent': '#f2b8c6' }
  });
})(window);
