/* Overlooking the port from a promenade with a small eastern beach.
   0–173    Windmill ridge | cathedral & castle | distant twin islets
   173–374  Dalt Vila walls & gate | La Marina | Botafoc breakwater
   374–515  Old town cafes | ferry channel and jetty | turquoise shallows
   515–719  Arcades | compass terrace | beach club and parasols */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const { zone, story, guests } = PC.WorldLayout;
  const palette = {
    outline: '#253954', lampGlow: '#ffecaf', light: '#fff9de', shade: '#627892',
    stone: '#cb9565', stucco: '#fff5dc', roof: '#d2694a', copper: '#248887',
    paving: '#e9c698', tile: '#f1d5ab', grout: '#d4ae83', glass: '#214770',
    leaves: ['#163f4c', '#206154', '#348257', '#7cad4e', '#d2dd5f'],
    flowers: ['#60234d', '#a12961', '#de3971', '#f87288', '#ffc8ac']
  };
  const walkableZones = [
    zone('cafe', 'La Marina', 14, 560, 268, 145),
    zone('west', 'Port market', 282, 514, 192, 191),
    zone('port', 'Ferry promenade', 474, 517, 413, 188),
    zone('beach', 'The little cove', 887, 558, 380, 147),
    zone('jetty', 'Wooden jetty', 629, 441, 57, 84)
  ];
  const config = {
    width: 1280, height: 720, zoomLevels: [1], defaultZoneName: 'Port of Ibiza',
    palette, spawn: { x: 648, y: 615, dir: 'down' },
    perspective: { minY: 440, maxY: 702, minScale: 0.76, maxScale: 1.13 },
    extraSkins: [
      { hair: '#a7553d', hairHi: '#dc8a59', skin: '#eaa37a', shirt: '#1ab8ab', shirtHi: '#96e3c4',
        shirtShade: '#217b8d', accent: '#fffbe0', pack: '#996043', pants: '#f1d7b2', boots: '#674451', hat: '#ffd462' },
      { hair: '#49384b', hairHi: '#855543', skin: '#be805a', shirt: '#fff6e7', shirtHi: '#ffffff',
        shirtShade: '#a9cbcf', accent: '#e6636c', pack: '#e39a63', pants: '#34669a', boots: '#423749', hat: null }
    ],
    walkableZones, colliders: [], foregroundProps: [],
    regions: [
      { tag: 'building', polygon: [[0, 160], [374, 82], [718, 333], [718, 374], [0, 419]] },
      { tag: 'building', rect: [0, 374, 265, 184] },
      { tag: 'water', polygon: [[0, 417], [712, 343], [712, 174], [1280, 174], [1280, 545], [880, 503], [0, 503]] },
      ...walkableZones.map(z => ({ tag: 'plaza', polygon: z.polygon }))
    ],
    placements: [
      ['blue', 99, 594], ['coral', 205, 594], ['westPalm', 287, 561], ['tickets', 398, 560],
      ['bench', 522, 549], ['lamp', 579, 545], ['lamp', 730, 545], ['planter', 798, 547],
      ['palm', 878, 564], ['music', 977, 593], ['sun', 1120, 590], ['coral', 1195, 616],
      ['planter', 36, 689], ['bench', 138, 683], ['lamp', 219, 689], ['planter', 287, 689],
      ['palm', 430, 711], ['bench', 540, 683], ['planter', 752, 694], ['westPalm', 838, 718],
      ['sun', 1002, 689], ['palm', 1251, 707]
    ],
    landmarks: [
      story('cafe', 'La Marina', 136, 615,
        'Behind the blue shutters, cups clink against saucers. The cafe has put its last few tables in the shade.',
        'The lanes of the old port twist along the foot of the city walls. Look up for the pink bougainvillea.'),
      story('mills', 'The windmills', 68, 653,
        'Before the hotels, the hills around town held mills. The long sails turned in the same wind that filled the harbor.',
        'Follow the ridge west of the cathedral to see a rotor turn against the sky.'),
      story('walls', 'Dalt Vila', 286, 589,
        'The upper town climbs in layers. The broad angled walls are easiest to trace from the far side of the water.',
        'The shadows on the bastions change direction at each corner. Look for the little sentry boxes above them.'),
      story('gate', 'Portal de ses Taules', 365, 586,
        'The main gate cuts a dark arch into the lower wall. The route into the old town begins on a sloping bridge.',
        'Beyond the gateway, a courtyard gives way to narrow streets and stone stairs.'),
      story('cathedral', 'Cathedral of Santa Maria', 489, 579,
        'Above the houses, the square bell tower of Santa Maria catches the light before the streets do.',
        'Sailors can pick it out long before the doors and windows of the lower town come into view.'),
      story('castle', 'The Almudaina', 572, 573,
        'The castle and the Almudaina share the crest of the hill with the cathedral.',
        'Count the small towers along the skyline. The warm stone stands out against the whitewashed houses.'),
      story('jetty', 'Formentera crossing', 657, 456,
        'A hand on a mooring line, a step across the gap, then the deck lifts under your feet.',
        'The ferries from Ibiza cross the strait to La Savina, the port of neighboring Formentera.'),
      story('port', 'Compass terrace', 665, 670,
        'The compass on the paving points out across the harbor. A line of masts marks the far quay.',
        'Watch the small boats. The wakes spread out and break the reflections into short strips of white.'),
      story('beacon', 'Botafoc lighthouse', 802, 577,
        'The lantern on the rocky breakwater marks the entrance to the port.',
        'A crew is bringing down a sail. From this distance the cloth looks no larger than a folded letter.'),
      story('music', 'Seafront sound booth', 969, 619,
        'Someone has carried two speaker stacks down to the sand. The first record turns while the beach is still bright.',
        'The meters jump with the bass. A few people leave their towels to dance.'),
      story('islets', 'Es Vedra and Es Vedranell', 1098, 627,
        'These rocky silhouettes belong off the southwest coast. Here they share the horizon with Ibiza Town.',
        'The larger island rises sharply from the sea. The smaller one looks like a low dragon lying beside it.'),
      story('cove', 'The little cove', 1175, 674,
        'Beyond the last row of umbrellas the sand slopes into clear water. Look for the white edge of each small wave.',
        'A folded towel and two empty chairs mark the spot where a family left for a swim.')
    ],
    npcSpawns: guests({
      cafes: [[25, 582], [62, 602], [106, 612], [192, 608], [225, 602], [156, 576, 'photographer'],
        [184, 642, null, [[49, 639]]], [213, 629, null, [[327, 637]]], [246, 659], [140, 663], [311, 591]],
      tickets: [[332, 552, 'photographer'], [370, 579], [390, 579, null, null, 'up'], [401, 592], [447, 601],
        [474, 582, null, [[551, 589]]], [332, 657, null, [[396, 648]]], [462, 625, null, [[560, 647]]],
        [501, 567], [561, 545], [472, 534, null, [[509, 521]]]],
      dock: [[642, 457, 'photographer'], [666, 475, null, [[666, 543]]], [642, 493, null, [[643, 550]]],
        [616, 564, null, [[720, 575]]], [688, 541], [757, 552, 'photographer'], [794, 572],
        [715, 607, 'busker'], [689, 613], [728, 635], [517, 616, null, [[617, 632]]],
        [574, 684, null, [[693, 668]]], [782, 649, null, [[834, 581]]], [813, 603], [718, 661]],
      beach: [[907, 597], [935, 610], [966, 609, 'busker'], [992, 621], [1014, 611], [1035, 634],
        [1074, 601, null, [[1175, 613]]], [1104, 619], [1166, 600], [1240, 637, 'photographer'],
        [927, 667, null, [[803, 668]]], [969, 647, null, [[1150, 649]]], [1047, 671],
        [1119, 680, null, [[1198, 680]]], [1151, 665], [1208, 651]]
    }, [10, 4, 9, 3, 6, 9, 2, 7, 10, 8, 1]),
    birds: [0, 1, 2, 3].map(i => ({ x: 618 + 23 * i, y: 87 - 7 * (i % 3), speed: 15, amp: 4, phase: i })),
    effects: {
      outline: palette.outline,
      plane: { x: 956, y: 34, speed: 36, dir: -1, tailCol: '#ce504a', stripeCol: '#edaa4d' },
      crowdStreams: [
        { minX: 45, maxX: 700, baseY: 361, spreadY: 5, count: 36, scale: 'small', layer: 'behind' }
      ],
      watercraft: [
        { type: 'sailboat', x: 976, minX: 875, maxX: 1300, y: 207, speed: 7, dir: -1 },
        { type: 'yacht', x: 901, minX: 870, maxX: 1300, y: 227, speed: 13 },
        { type: 'windsurf', x: 965, minX: 816, maxX: 1072, y: 275, speed: 10 },
        { type: 'jetSki', x: 876, minX: 774, maxX: 1290, y: 365, speed: 34 },
        { type: 'kayak', x: 929, minX: 761, maxX: 1290, y: 450, speed: 10, dir: -1 },
        { type: 'paddleboard', x: 1135, minX: 950, maxX: 1290, y: 475, speed: 6 }
      ],
      beacons: [{ x: 1190, y: 226, speed: 1.7, phase: 0.2, coreSize: 3, glowSize: 9 }]
    }
  };
  PC.registerWorld('ibiza', { config, theme: { '--ui-accent': '#61d6ce' } });
})(window);
