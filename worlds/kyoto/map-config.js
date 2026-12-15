/* Kyoto at sakura twilight, looking across the Kamo River toward
   Arashiyama Bamboo Grove, Kinkaku-ji, Kiyomizu-dera, Yasaka Pagoda,
   Gion machiya roofs, Noryo-Yuka decks and Fushimi Inari Shrine.
   0-185    Sakura-dusk sky bands | Higashiyama mountains | Kinkaku-ji | Yasaka Pagoda spire
   185-355  Arashiyama Bamboo | Kiyomizu-dera stage | Yasaka Pagoda & Ninenzaka | Fushimi Inari
   355-505  Keihan riverside line | Kamo River | Sanjo Bridge | Turtle stepping stones | Noryo-Yuka
   505-719  Gion Hanamikoji & Kamo Riverbank Promenade | Matcha & Ramen stalls | Viewing Pier */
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
    paving: '#9e938a',
    tile: '#bfb5ab',
    grout: '#665d58',
    glass: '#282336',
    leaves: ['#5c2c42', '#9c4e6b', '#d9849f', '#f2b8c6', '#ffe3ec'],
    flowers: ['#3c5438', '#567847', '#c94432', '#f2b8c6', '#ffd87d']
  };

  const walkableZones = [
    zone('arashiyama', 'Gion West & Bamboo Walk', 14, 534, 426, 172),
    zone('kamo', 'Kamo Riverbank Promenade', 432, 524, 434, 182),
    zone('pier', 'Kamo River Viewing Pier', 584, 456, 92, 76),
    zone('hanamikoji', 'Hanamikoji & Inari Approach', 858, 534, 408, 172)
  ];

  const config = {
    width: 1280,
    height: 720,
    zoomLevels: [1],
    defaultZoomIndex: 0,
    defaultZoneName: 'Kamo Riverbank Promenade, Kyoto',
    palette,
    spawn: { x: 630, y: 612, dir: 'down' },
    perspective: { minY: 454, maxY: 704, minScale: 0.76, maxScale: 1.12 },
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
      ['sakura', 58, 562],
      ['toro', 142, 558],
      ['wagasa', 214, 588],
      ['maikoPost', 290, 558],
      ['sakura', 384, 562],
      ['toro', 548, 548],
      ['toro', 712, 548],
      ['matcha', 504, 608],
      ['ramen', 770, 608],
      ['maikoPost', 846, 556],
      ['sakura', 910, 562],
      ['torii', 1004, 578],
      ['wagasa', 1104, 594],
      ['rickshaw', 1196, 596],
      ['toro', 1248, 560],
      ['toro', 46, 692],
      ['rickshaw', 124, 686],
      ['maikoPost', 242, 690],
      ['wagasa', 348, 688],
      ['toro', 446, 692],
      ['bench', 540, 690],
      ['bench', 630, 692],
      ['maikoPost', 734, 690],
      ['toro', 852, 692],
      ['bench', 958, 690],
      ['wagasa', 1094, 690],
      ['sakura', 1236, 702]
    ],
    landmarks: [
      story('arashiyama', 'Arashiyama Bamboo Grove', 64, 626,
        'Towering jade bamboo stalks sway in the twilight breeze along Kyoto\'s western foothills, whispering like rushing water.',
        'At dusk, paper lanterns guide evening strollers from the quiet Sagano groves down toward the riverbank.'),
      story('kinkakuji', 'Kinkaku-ji (Golden Pavilion)', 158, 636,
        'Across the northwest hills, the three-story Zen pavilion gleams in pure gold leaf beneath a bronze phoenix.',
        'Built as Shogun Ashikaga Yoshimitsu\'s retirement villa in 1397, its reflection shimmers across Mirror Pond.'),
      story('kiyomizu', 'Kiyomizu-dera Wooden Stage', 272, 624,
        'Supported by 139 interlocking zelkova pillars without a single nail, Kiyomizu-dera\'s grand wooden stage overhangs the hillside.',
        'Surrounded by cherry blossoms in spring and crimson maples in autumn, its terrace gazes across all of Kyoto.'),
      story('ninenzaka', 'Ninenzaka & Sannenzaka Slope', 382, 632,
        'Stone-flagged steps wind past cedar machiya townhouses, incense shops, and glowing paper lanterns on the Higashiyama slope.',
        'Preserved wooden eaves and slate tiles echo the timeless rhythm of old imperial Kyoto.'),
      story('matcha_teahouse', 'Gion Matcha & Dango Teahouse', 504, 640,
        'Stone-ground Uji matcha is whisked into velvety emerald foam alongside skewers of warm pink, white, and mugwort hanami dango.',
        'Benches draped in scarlet cloth invite travelers to pause beneath blooming weeping cherry branches.'),
      story('yasaka_pagoda', 'Yasaka Pagoda (Hokan-ji)', 574, 566,
        'Rising 46 meters into the rose-gold dusk, the five-story Yasaka Pagoda crowns the Higashiyama skyline with sweeping tiled eaves.',
        'Rebuilt in 1440, its graceful silhouette remains the most unmistakable landmark of old Kyoto.'),
      story('kamo_pier', 'Kamo River Viewing Pier', 630, 482,
        'Step out onto the cedar pier above the Kamo River as warm paper lanterns and twilight clouds ripple across the current.',
        'From here, wooden Sanjo Bridge, Yasaka Pagoda, and the distant Higashiyama ridges align in a single panorama.'),
      story('kamo_stepping_stones', 'Kamo River Turtle Stepping Stones', 690, 566,
        'Carved granite turtles and plovers form beloved tobi-ishi stepping stones across the shallow waters of the Kamo River.',
        'Locals, students, and visitors hop from stone to stone while herons wade quietly along the gravel bars.'),
      story('ramen_yatai', 'Gion Lantern Ramen & Izakaya', 770, 642,
        'Beneath glowing crimson chochin lanterns, rich Kyoto soy-broth ramen and charcoal-grilled yakitori steam into the cool dusk air.',
        'The clink of ceramic cups and warm laughter drift from behind indigo noren curtains late into the evening.'),
      story('noryo_yuka', 'Noryo-Yuka Riverside Dining Decks', 886, 616,
        'Elevated timber platforms known as kawayuka extend over the eastern bank of the Kamo River along Pontocho and Kiyamachi.',
        'Since the Edo period, diners have gathered on these lantern-lit decks to savor Kyoto cuisine above the cool river breeze.'),
      story('hanamikoji', 'Hanamikoji Machiya Lane', 1004, 626,
        'Slender latticework facades, curved bamboo inuyarai fences, and red lanterns line Gion\'s most storied ochaya teahouse street.',
        'At twilight, wooden geta sandals tap softly across the flagstones as evening lanterns flicker to life.'),
      story('fushimi_inari', 'Fushimi Inari & Senbon Torii', 1162, 636,
        'Thousands of vermilion torii gates form luminous tunnels winding up the forested slopes of Mount Inari.',
        'Dedicated to the Shinto deity of rice and prosperity, stone kitsune foxes stand guard beside every sanctuary shrine.')
    ],
    npcSpawns: guests({
      arashiyama: [
        [36, 612],
        [90, 646, 'photographer'],
        [124, 606],
        [168, 636, null, [[256, 636]]],
        [192, 664],
        [236, 614],
        [278, 608, null, [[334, 608]]],
        [312, 650, 'busker'],
        [346, 622],
        [394, 594, null, [[444, 594]]],
        [414, 656],
        [152, 588],
        [254, 582]
      ],
      kamo: [
        [476, 638, null, [[556, 654]]],
        [488, 574, 'photographer'],
        [534, 566],
        [566, 564, null, [[692, 564]]],
        [604, 496, 'photographer'],
        [654, 488, null, [[654, 548]]],
        [610, 528, null, [[610, 586]]],
        [636, 588],
        [666, 624, 'busker'],
        [684, 596],
        [702, 648, null, [[786, 648]]],
        [734, 566],
        [798, 574, 'photographer'],
        [828, 622],
        [854, 648, null, [[762, 662]]],
        [508, 666]
      ],
      hanamikoji: [
        [894, 624, null, [[978, 624]]],
        [914, 656],
        [944, 596, 'photographer'],
        [976, 652],
        [1024, 632],
        [1048, 640, null, [[1134, 640]]],
        [1076, 608],
        [1116, 622, 'busker'],
        [1144, 660, null, [[1036, 660]]],
        [1184, 630],
        [1218, 618, 'photographer'],
        [1238, 650],
        [1202, 670],
        [936, 638, null, [[874, 638]]],
        [1010, 672]
      ],
      strollers: [
        [164, 620, null, [[288, 620]]],
        [330, 662, null, [[422, 662]]],
        [466, 620, null, [[466, 664]]],
        [670, 662, null, [[586, 662]]],
        [746, 670, null, [[834, 670]]],
        [882, 586, null, [[954, 586]]],
        [1048, 616, null, [[1132, 616]]],
        [1138, 680, null, [[1206, 680]]],
        [56, 654, null, [[118, 654]]],
        [278, 668, null, [[196, 668]]]
      ]
    }, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]),
    birds: [0, 1, 2, 3, 4].map(i => ({
      x: 160 + i * 44,
      y: 72 + (i % 3) * 15,
      speed: 12 + (i % 3) * 2,
      amp: 4,
      phase: i * 1.25
    })),
    effects: {
      outline: palette.outline,
      weather: { type: 'petals', count: 44, speedY: 16, speedX: -12 },
      crowdStreams: [
        { minX: 196, maxX: 604, baseY: 382, spreadY: 3, count: 22, scale: 'small', layer: 'behind' },
        { minX: 856, maxX: 1244, baseY: 370, spreadY: 4, count: 20, scale: 'small', layer: 'behind' }
      ],
      watercraft: [
        { type: 'kayak', x: 240, minX: 40, maxX: 550, y: 432, speed: 6, dir: 1 }
      ],
      beacons: [
        { x: 168, y: 170, speed: 1.4, phase: 0.2, coreSize: 2, glowSize: 7 },
        { x: 536, y: 58, speed: 1.9, phase: 0.9, coreSize: 2, glowSize: 8 }
      ],
      flickerLights: [
        { x: 142, y: 526, color: '#ffd87d', size: 4, speed: 2.2, phase: 0.3 },
        { x: 290, y: 514, color: '#ffcf70', size: 4, speed: 2.7, phase: 1.0 },
        { x: 504, y: 562, color: '#ffd87d', size: 5, speed: 2.4, phase: 1.6 },
        { x: 548, y: 516, color: '#ffd87d', size: 4, speed: 2.1, phase: 0.7 },
        { x: 712, y: 516, color: '#ffd87d', size: 4, speed: 2.5, phase: 2.1 },
        { x: 770, y: 562, color: '#ff8a6b', size: 5, speed: 3.0, phase: 1.3 },
        { x: 846, y: 512, color: '#ffcf70', size: 4, speed: 2.3, phase: 2.8 },
        { x: 1248, y: 528, color: '#ffd87d', size: 4, speed: 2.0, phase: 0.5 }
      ]
    }
  };

  PC.registerWorld('kyoto', {
    config,
    theme: { '--ui-accent': '#f2b8c6' }
  });
})(window);
