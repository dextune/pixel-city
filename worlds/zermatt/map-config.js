/* ==========================================================================
   World Pack: Zermatt, Switzerland — map-config.js
   Seoul-benchmark flagship alpine panorama:
   - Matterhorn Alpenglow, Hornli Hut, Kulmhotel Twin-Dome Observatory
   - Grand Hotel Mont Cervin, St. Mauritius Church, Hinterdorf Boutiques
   - Gornergrat Bahnhof & 5-Arch Viaduct framing Ski Piste, Ice Rink & Waterfall
   - Right Cliff Refuge, Rothorn Chairlift & Leaping/Sentinel Alpine Ibex
   - Dedicated Foreground e-BUS & Horse-Drawn Carriage Street Lane
   Opt-in dependencies: street, shader, actor, director, particle.
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const { zone, story, guests } = PC.WorldLayout;

  const palette = {
    outline: '#161b2e',
    lampGlow: '#ffd87a',
    light: '#fff5e0',
    shade: '#3b435e',
    stone: '#c9cfd9',
    stucco: '#e8edf2',
    roof: '#5c4034',
    copper: '#c9342b',
    paving: '#788096',
    tile: '#9aa4ba',
    grout: '#474f66',
    glass: '#1f283d',
    leaves: ['#1b332d', '#284a40', '#396352', '#6e8c82', '#dce8f5'],
    flowers: ['#8c2b26', '#c9342b', '#e8c26b', '#fff5e0', '#b83d35']
  };

  // 4 seamlessly overlapping walkable districts above the dedicated e-BUS lane (y=676..716)
  const walkableZones = [
    zone('station_terrace', 'Gornergrat Bahnhof Terrace', 220, 504, 240, 52),
    zone('chalet_lane', 'Hinterdorf & Market Plaza', 18, 536, 360, 138),
    zone('village_square', 'Bahnhofstrasse Apres-Ski Square', 368, 550, 340, 124),
    zone('viaduct_overlook', 'Gorner Gorge Timber Boardwalk', 696, 560, 174, 114)
  ];

  const config = {
    width: 1280,
    height: 720,
    zoomLevels: [1, 1.5, 2, 3],
    defaultZoomIndex: 0,
    defaultZoneName: 'Bahnhofstrasse, Zermatt',
    palette,
    spawn: { x: 460, y: 618, dir: 'down' },
    perspective: { minY: 504, maxY: 674, minScale: 0.78, maxScale: 1.10 },
    extraSkins: [
      {
        hair: '#2a222b', hairHi: '#524454', skin: '#f2ccb0',
        shirt: '#c9342b', shirtHi: '#e85a4f', shirtShade: '#8c1e18',
        accent: '#fff5e0', pack: '#2d3b54', pants: '#252c40', boots: '#3d2a22', hat: '#c9342b'
      },
      {
        hair: '#5c3f28', hairHi: '#8a6242', skin: '#ecc2a4',
        shirt: '#2f6e54', shirtHi: '#4e9676', shirtShade: '#1d4736',
        accent: '#f0b849', pack: '#6e4a32', pants: '#353d52', boots: '#2b201a', hat: '#40544a'
      },
      {
        hair: '#b88c4a', hairHi: '#deb670', skin: '#f4d2b8',
        shirt: '#2c426b', shirtHi: '#48669c', shirtShade: '#1b2945',
        accent: '#e86852', pack: '#7a4f30', pants: '#2a3040', boots: '#1f1b1a', hat: '#f2eadc'
      }
    ],
    walkableZones,
    colliders: [],
    foregroundProps: [],
    regions: [
      { tag: 'building', rect: [0, 324, 452, 180] },
      { tag: 'building', rect: [856, 300, 424, 420] },
      { tag: 'road', rect: [0, 676, 872, 42] },
      ...walkableZones.map(z => ({ tag: 'plaza', polygon: z.polygon }))
    ],
    // 29 richly placed bespoke Swiss props carefully spaced away from spawn, landmarks & NPC lanes
    placements: [
      // station_terrace
      ['swissPost', 238, 530],
      ['alpineLamp', 432, 532],
      // chalet_lane & Market Plaza
      ['snowPine', 18, 586],
      ['fondueStall', 112, 608],
      ['chocoKiosk', 202, 588],
      ['alpineFountain', 182, 628],
      ['winterTree', 278, 604],
      ['snowman', 86, 648],
      ['alpineLamp', 186, 654],
      ['bench', 124, 660],
      ['woodSled', 238, 656],
      ['busShelter', 320, 666],
      ['snowPine', 36, 666],
      // village_square & Apres-Ski Patio
      ['apresTable', 410, 588],
      ['apresTable', 462, 588],
      ['firePit', 406, 624],
      ['gluhweinStall', 548, 600],
      ['racletteStall', 648, 594],
      ['alpineLamp', 476, 654],
      ['skiRack', 506, 648],
      ['bench', 610, 658],
      ['woodSled', 666, 658],
      ['alpineLamp', 688, 654],
      // viaduct_overlook Timber Boardwalk
      ['alpineLamp', 708, 594],
      ['telescope', 784, 580],
      ['photoArch', 830, 612],
      ['skiRack', 718, 654],
      ['bench', 762, 656],
      ['alpineLamp', 842, 656]
    ],
    // 12 reachable two-page stories across every district & live attraction
    landmarks: [
      story('matterhorn_peak', 'Matterhorn & Hornli Hut (4,478 m)', 460, 560,
        'Carved by glaciers into a four-sided pyramid, the Matterhorn towers above Zermatt while Hornli Hut glows along its ridge.',
        'Watch the twilight sky for Air Zermatt rescue helicopters patrolling crevasses, ski slopes, and mountaineering huts.'),
      story('alpenglow_vista', 'Matterhorn Alpenglow', 548, 566,
        'Watch the mountain face as valley mist parts: high-altitude sunset light turns snow and granite a luminous rose-gold.',
        'Known locally as Alpengluhen, this fleeting glow sweeps strictly across the East Face before crisp twilight settles.'),
      story('gornergrat_railway', 'Gornergrat Railway & Observatory', 330, 524,
        'Climbing since 1898, Europe\'s highest open-air cogwheel train winds up to the twin-dome Kulmhotel Observatory at 3,100 m.',
        'Its crimson Swiss carriages bite into a central steel rack rail beneath the iconic red-and-white SBB Mondaine station clock.'),
      story('gorge_viaduct', 'Viaduct & Vispa Glacial Waterfall', 1000, 637,
        'Five soaring stone arches span the glacier-carved ravine where the turquoise Vispa waterfall drops beneath a stone footbridge.',
        'Peer through the brass panoramic telescope on the weathered larch boardwalk to inspect the rushing cascade and signal-lit tunnels.'),
      story('alpine_ibex_crag', 'Alpine Ibex Leap Crag', 1225, 505,
        'Look east across the deep chasm: a wild Alpine ibex coils on the snow ledge and leaps cleanly toward the sentinel high pinnacle.',
        'Curved meter-long ridged horns and split rubbery hooves let the steinbock grip near-vertical granite faces effortlessly.'),
      story('glacier_cable_car', 'Klein Matterhorn & Rothorn Lifts', 292, 540,
        'High above the valley pines, the crimson aerial cable car glides toward the Hornli flank while the Rothorn chairlift carries skiers east.',
        'Colorful paragliders ride alpine thermals alongside circling mountain choughs beneath the twilight peaks.'),
      story('grand_hotel_cervin', 'Grand Hotel Mont Cervin', 68, 564,
        'Hosting alpine explorers since 1851, Zermatt\'s grand mansard-roofed hotel anchors the upper village above Hinterdorf boutiques.',
        'Below its gilded clock dormer, snow-trimmed shopfronts glow with Swiss chocolate, watches, and ski rental gear.'),
      story('st_mauritius_church', 'St. Mauritius & Winter Tree', 278, 626,
        'Rising behind the sparkling village Christmas tree and stone fountain, the Gothic spire of St. Mauritius chimes over snowy roofs.',
        'The plaza compass inlay marks Zermatt\'s historic winter market hub where mountain guides and travelers gather.'),
      story('fondue_stube', 'Walliser Fondue & Chocolat', 112, 636,
        'Bubbling caquelons of melted Gruyere and Vacherin cheese perfume the cold evening air with garlic, nutmeg, and white wine.',
        'Right next door, the Swiss Chocolat kiosk serves golden alpine truffles beside a grinning village snowman.'),
      story('gluhwein_kiosk', 'Gluhwein, Cocoa & Raclette', 548, 628,
        'Steaming copper kettles ladle spiced mulled wine beside melted Valais raclette cheese scraped hot over rustic bread.',
        'Mountaineers warm their hands around the crackling iron fire pit and snow-umbrella patio tables after the last ski run.'),
      story('piste_and_ice_rink', 'Valley Ski Piste & Ice Rink', 636, 566,
        'Look straight through the stone viaduct arches: skiers carve S-turns around slalom gates while figure skaters loop the frozen rink.',
        'Golden winter larches and glowing fairy-light posts frame Zermatt\'s beloved valley winter playground.'),
      story('ebus_street', 'Car-Free e-BUS & Horse Carriage', 320, 642,
        'Zermatt bans private combustion cars to keep the Matterhorn air crystal clear. Wait at the shelter for the quiet red electric e-BUS.',
        'Traditional green-and-gold horse-drawn sleigh carriages jingle past across the white zebra crosswalks every evening.')
    ],
    // 64 varied winter NPCs across station, market, e-BUS stop, patio, boardwalk & strollers
    npcSpawns: guests({
      station: [
        [292, 520, 'photographer'],
        [338, 524, null, [[406, 524]]],
        [378, 518],
        [418, 522, 'photographer'],
        [266, 540]
      ],
      chalets: [
        [48, 608],
        [82, 630, null, [[146, 630]]],
        [162, 564, 'photographer'],
        [204, 616],
        [238, 632, 'photographer'],
        [254, 574],
        [308, 576, null, [[358, 576]]],
        [326, 612],
        [152, 644],
        [84, 562],
        [226, 558, null, [[318, 558]]],
        [356, 638],
        [296, 626],
        [192, 640]
      ],
      bus_queue: [
        [282, 644],
        [304, 644],
        [322, 644],
        [342, 644],
        [362, 644],
        [158, 658]
      ],
      square: [
        [384, 574],
        [436, 604, 'photographer'],
        [496, 574, null, [[542, 574]]],
        [446, 628, 'busker'],
        [462, 628, null, [[548, 628]]],
        [512, 624],
        [576, 624],
        [604, 614, null, [[648, 614]]],
        [626, 638, 'photographer'],
        [584, 654],
        [682, 604],
        [390, 648],
        [490, 614],
        [558, 654],
        [642, 642],
        [524, 566]
      ],
      overlook: [
        [722, 614, 'photographer'],
        [746, 632, null, [[796, 632]]],
        [776, 598],
        [798, 644, 'photographer'],
        [752, 640],
        [826, 628],
        [844, 642],
        [714, 574, null, [[762, 574]]],
        [796, 588]
      ],
      strollers: [
        [224, 550, null, [[340, 550]]],
        [264, 640, null, [[360, 640]]],
        [374, 620, null, [[374, 654]]],
        [492, 660, null, [[566, 660]]],
        [596, 636, null, [[664, 636]]],
        [718, 640, null, [[794, 640]]],
        [102, 644, null, [[156, 644]]],
        [390, 560, null, [[488, 560]]],
        [518, 560, null, [[620, 560]]],
        [636, 566, null, [[688, 566]]]
      ]
    }, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]),
    effects: {
      outline: palette.outline,
      crowdStreams: [
        { minX: 242, maxX: 432, baseY: 494, spreadY: 1, count: 12, scale: 'small', layer: 'behind' },
        { minX: 586, maxX: 774, baseY: 486, spreadY: 2, count: 8, scale: 'small', layer: 'behind' }
      ],
      beacons: [
        { x: 150, y: 266, speed: 1.4, phase: 0.2, coreSize: 2, glowSize: 7 },
        { x: 610, y: 170, speed: 1.6, phase: 1.1, coreSize: 2, glowSize: 7 },
        { x: 1100, y: 229, speed: 1.8, phase: 0.6, coreSize: 2, glowSize: 6 },
        { x: 1172, y: 229, speed: 1.8, phase: 1.9, coreSize: 2, glowSize: 6 }
      ],
      flickerLights: [
        { x: 112, y: 564, color: '#ffcb6b', size: 5, speed: 2.6, phase: 0.3 },
        { x: 202, y: 548, color: '#ffd87a', size: 4, speed: 2.2, phase: 0.8 },
        { x: 186, y: 606, color: '#ffd87a', size: 4, speed: 2.1, phase: 1.0 },
        { x: 406, y: 608, color: '#ff8a47', size: 6, speed: 4.1, phase: 0.6 },
        { x: 432, y: 484, color: '#ffd87a', size: 4, speed: 2.2, phase: 1.8 },
        { x: 548, y: 556, color: '#ffae54', size: 5, speed: 2.8, phase: 2.3 },
        { x: 648, y: 552, color: '#ffd275', size: 5, speed: 2.5, phase: 1.5 },
        { x: 688, y: 606, color: '#ffd87a', size: 4, speed: 2.0, phase: 0.9 },
        { x: 708, y: 546, color: '#ffd87a', size: 4, speed: 2.4, phase: 1.4 },
        { x: 842, y: 608, color: '#ffd87a', size: 4, speed: 2.3, phase: 2.9 }
      ]
    }
  };



  PC.Craft.route(config,'Bahnhof stairs',[[365,609],[356,567],[334,534],[344,515]],20,4);
  PC.Craft.route(config,'Gorge suspension bridge',[[856,626],[980,640],[1120,616],[1160,602]],22,6);
  PC.Craft.route(config,'Steinbock trail',[[1160,602],[1220,578],[1254,538],[1227,503]],20,3);


  PC.registerWorld('zermatt', {
    config,
    theme: { '--ui-accent': '#f5a38e' }
  });
})(window);
