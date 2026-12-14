/* Berlin at golden-hour Baltic twilight, looking across the Spree toward
   Siegessaule, Reichstag, Brandenburg Gate, Berliner Dom, Museum Island,
   Oberbaum Bridge, Fernsehturm and Alexanderplatz.
   0-190    Twilight sky bands | Fernsehturm spire | Siegessaule & Reichstag dome
   190-360  Brandenburg Gate | Berliner Dom | Museum Island | Alexanderplatz
   360-505  Stadtbahn S-Bahn viaduct | Spree River | Oberbaum Bridge | East Side Gallery
   505-719  Unter den Linden | Spree promenade & pier | Currywurst Imbiss & Spati */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const { zone, story, guests } = PC.WorldLayout;

  const palette = {
    outline: '#1c202c',
    lampGlow: '#ffe38f',
    light: '#fff5d6',
    shade: '#4f5d78',
    stone: '#d6c3a5',
    stucco: '#ece0cb',
    roof: '#b55d47',
    copper: '#3e8e82',
    paving: '#c8bca8',
    tile: '#ddd2bf',
    grout: '#968c7e',
    glass: '#2b3344',
    leaves: ['#233e34', '#335c45', '#517e4d', '#8da34f', '#d8b45c'],
    flowers: ['#6f2c3f', '#a83c4b', '#d96255', '#f2a463', '#ffe08a']
  };

  const walkableZones = [
    zone('linden', 'Unter den Linden', 14, 540, 436, 166),
    zone('spree', 'Spree Promenade', 450, 526, 426, 180),
    zone('pier', 'Museum Island Pier', 588, 456, 84, 78),
    zone('eastside', 'East Side Promenade', 876, 536, 390, 170)
  ];

  const config = {
    width: 1280,
    height: 720,
    zoomLevels: [1],
    defaultZoomIndex: 0,
    defaultZoneName: 'Spree Promenade, Berlin',
    palette,
    spawn: { x: 632, y: 616, dir: 'down' },
    perspective: { minY: 454, maxY: 704, minScale: 0.76, maxScale: 1.12 },
    extraSkins: [
      {
        hair: '#2b262d', hairHi: '#5a4e5e', skin: '#e8b594',
        shirt: '#2a303d', shirtHi: '#4a5568', shirtShade: '#191d26',
        accent: '#e3a84f', pack: '#8c4a3a', pants: '#343b4a', boots: '#1c1f29', hat: '#b55d47'
      },
      {
        hair: '#8a5b3e', hairHi: '#c48f60', skin: '#d69d78',
        shirt: '#3b6e66', shirtHi: '#62a397', shirtShade: '#244742',
        accent: '#f2c86b', pack: '#4b4554', pants: '#2c3240', boots: '#23202a', hat: null
      }
    ],
    walkableZones,
    colliders: [],
    foregroundProps: [],
    regions: [
      { tag: 'building', rect: [0, 130, 1280, 230] },
      { tag: 'water', rect: [0, 360, 1280, 152] },
      ...walkableZones.map(z => ({ tag: 'plaza', polygon: z.polygon }))
    ],
    placements: [
      ['linden', 198, 560],
      ['beerGarden', 102, 594],
      ['lamp', 248, 558],
      ['litfass', 292, 564],
      ['ampel', 356, 560],
      ['linden', 426, 564],
      ['lamp', 554, 548],
      ['lamp', 706, 548],
      ['imbiss', 536, 616],
      ['spati', 762, 614],
      ['planter', 844, 554],
      ['linden', 908, 564],
      ['beerGarden', 1018, 614],
      ['litfass', 1098, 568],
      ['beerGarden', 1182, 592],
      ['lamp', 1244, 564],
      ['planter', 48, 692],
      ['bench', 142, 688],
      ['lamp', 246, 690],
      ['ampel', 356, 688],
      ['planter', 456, 692],
      ['bench', 536, 688],
      ['bench', 632, 692],
      ['lamp', 812, 690],
      ['bench', 958, 688],
      ['linden', 1236, 704]
    ],
    landmarks: [
      story('siegessaule', 'Siegessaule (Victory Column)', 96, 622,
        'Golden Victoria rises above the Tiergarten canopy, catching the last copper rays of the Baltic twilight.',
        'Originally raised in 1873, Berliners affectionately call the gilded statue Goldelse.'),
      story('linden', 'Unter den Linden', 218, 636,
        'Warm amber lanterns glow beneath rows of fragrant linden trees along Berlin\'s historic royal boulevard.',
        'Cafe terraces spill onto granite flagstones where cyclists, students, and musicians linger into dusk.'),
      story('reichstag', 'Reichstag Building', 306, 616,
        'Above the neoclassical limestone facade and corner towers, Norman Foster\'s luminous glass dome glows like a lantern.',
        'Spiral walkways inside the dome let visitors gaze directly down into the Bundestag chamber below.'),
      story('ampelmann', 'Ampelmann & Stadtbahn Viaduct', 396, 622,
        'The cheerful hatted Ampelmann flashes green at the crosswalk while red-brick Stadtbahn arches carry S-Bahn trains across Mitte.',
        'Designed in 1961, the beloved pedestrian signal became an enduring emblem of everyday Berlin.'),
      story('brandenburg', 'Brandenburg Gate', 474, 596,
        'Six fluted sandstone columns frame the twilight sky, crowned by the verdigris-copper Quadriga chariot.',
        'Once a symbol of division, Brandenburger Tor now stands open as the heart of a reunited city.'),
      story('imbiss', 'Currywurst Imbiss & Spati', 612, 646,
        'Steaming sausages dusted with paprika curry meet crisp rolls at the Imbiss, right beside a neon-warm Spati kiosk.',
        'From late-night drinks to quick street bites, Spatkauf corners keep every Berlin Kiez humming after dark.'),
      story('museum_island', 'Museum Island Pier', 630, 480,
        'Step out onto the Spree pier for an unbroken view of the Bode-Museum\'s curved limestone dome at the tip of Museumsinsel.',
        'Five world-renowned museums share this river island, linked by stone bridges and quiet colonnades.'),
      story('cathedral', 'Berlin Cathedral (Berliner Dom)', 718, 578,
        'The grand Baroque central dome and twin bell towers shimmer in weathered verdigris copper beside the Spree.',
        'Its lantern cupola reflects in the dark river currents as excursion boats glide past.'),
      story('oberbaum', 'Oberbaum Bridge', 878, 598,
        'Twin red-brick Gothic towers and double-deck arches carry both pedestrians and bright yellow U-Bahn trains across the Spree.',
        'Connecting Friedrichshain and Kreuzberg, the brick arcade glows warmly in the golden-hour light.'),
      story('fernsehturm', 'Fernsehturm (Berlin TV Tower)', 992, 636,
        'Piercing the eastern twilight at 368 meters, the faceted steel sphere flashes a sunlit cross across the skyline.',
        'From the revolving restaurant inside the globe, the entire grid of Berlin unfolds in 360 degrees.'),
      story('east_side', 'East Side Gallery', 1094, 620,
        'A 1.3-kilometer stretch of the Berlin Wall along the Spree now blooms with vivid murals from artists around the world.',
        'What once divided neighborhoods has been transformed into an open-air gallery of color and freedom.'),
      story('weltzeituhr', 'Alexanderplatz World Clock', 1178, 650,
        'At the eastern square, the cylindrical Weltzeituhr turns steadily beneath its atomic rings, showing the time in 148 cities.',
        'Generations of Berliners have met under the World Clock before heading out into the evening.')
    ],
    npcSpawns: guests({
      linden: [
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
      spree: [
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
      eastside: [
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
    }, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]),
    birds: [0, 1, 2, 3, 4].map(i => ({
      x: 190 + i * 38,
      y: 78 + (i % 3) * 14,
      speed: 14 + (i % 3) * 2,
      amp: 4,
      phase: i * 1.1
    })),
    effects: {
      outline: palette.outline,
      plane: { x: 820, y: 36, speed: 28, dir: -1, tailCol: '#d99a2b', stripeCol: '#c43b3b' },
      crowdStreams: [
        { minX: 40, maxX: 540, baseY: 356, spreadY: 4, count: 24, scale: 'small', layer: 'behind' },
        { minX: 830, maxX: 1240, baseY: 416, spreadY: 3, count: 18, scale: 'small', layer: 'behind' }
      ],
      watercraft: [
        { type: 'kayak', x: 180, minX: 30, maxX: 540, y: 428, speed: 9, dir: 1 },
        { type: 'paddleboard', x: 740, minX: 690, maxX: 1120, y: 468, speed: 6, dir: -1 },
        { type: 'sailboat', x: 430, minX: 90, maxX: 640, y: 404, speed: 8, dir: 1 }
      ],
      beacons: [
        { x: 1018, y: 18, speed: 2.1, phase: 0.0, coreSize: 3, glowSize: 9 },
        { x: 1018, y: 66, speed: 2.1, phase: 1.4, coreSize: 2, glowSize: 7 },
        { x: 106, y: 80, speed: 1.3, phase: 0.7, coreSize: 2, glowSize: 6 }
      ],
      flickerLights: [
        { x: 356, y: 506, color: '#ffe38f', size: 4, speed: 2.5, phase: 0.3 },
        { x: 536, y: 572, color: '#ffcf6b', size: 5, speed: 3.1, phase: 1.1 },
        { x: 762, y: 572, color: '#7be3d2', size: 5, speed: 2.2, phase: 2.0 }
      ]
    }
  };

  PC.registerWorld('berlin', {
    config,
    theme: { '--ui-accent': '#f0b865' }
  });
})(window);
