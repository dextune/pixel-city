/* Shanghai twilight panorama: The Bund (Waitan) promenade looking across the
   Huangpu River toward Oriental Pearl Tower and the Lujiazui skyline.
   0–195    Stepped twilight sunset sky | Lujiazui megatalls & Oriental Pearl
   195–315  Pudong financial district | Peace Hotel, Customs House & Waibaidu Bridge
   315–498  Huangpu River neon reflections | Cruise pier | Yu Garden pavilion
   498–719  Bund granite boardwalk | Art Deco Magnolia plaza | Sightseeing Tramway */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const { zone, story, guests } = PC.WorldLayout;

  const palette = {
    outline: '#13182b',
    lampGlow: '#ffe08a',
    light: '#fff4d2',
    shade: '#4c5778',
    stone: '#c9ad85',
    stucco: '#e3c89d',
    roof: '#b8302c',
    copper: '#288f7a',
    paving: '#d6ba90',
    tile: '#e3c89d',
    grout: '#a48966',
    glass: '#1c3b68',
    cyan: '#42e8f5',
    pink: '#ff4d94',
    gold: '#f2c14e',
    leaves: ['#132d3b', '#1b4752', '#296b64', '#4d966c', '#98c474'],
    flowers: ['#6e1828', '#b8302c', '#e64949', '#ff857a', '#f2c14e']
  };

  // Connected walkable boardwalk, Yu Garden courtyard, and Huangpu Cruise Pier.
  // Ends cleanly at y = 688 above the dedicated lower Bund Sightseeing Tramway (y = 694..719).
  const walkableZones = [
    zone('yugarden', 'Yu Garden Courtyard', 16, 558, 228, 130),
    zone('nanjing', 'Nanjing Road Edge', 238, 514, 216, 174),
    zone('bund', 'The Bund Waitan', 448, 514, 466, 174),
    zone('eastbund', 'East Bund & Tramway', 908, 518, 356, 170),
    zone('pier', 'Huangpu Cruise Pier', 618, 444, 68, 80)
  ];

  const config = {
    width: 1280,
    height: 720,
    zoomLevels: [1],
    defaultZoomIndex: 0,
    defaultZoneName: 'The Bund, Shanghai',
    palette,
    spawn: { x: 652, y: 604, dir: 'up' },
    perspective: { minY: 444, maxY: 688, minScale: 0.76, maxScale: 1.12 },
    extraSkins: [
      {
        hair: '#1a1b2e', hairHi: '#3c4066', skin: '#f0c4a0',
        shirt: '#b8302c', shirtHi: '#e85a50', shirtShade: '#7a1c20',
        accent: '#f2c14e', pack: '#2a2238', pants: '#1c243b', boots: '#13182b', hat: null
      },
      {
        hair: '#242336', hairHi: '#5a5078', skin: '#e8ba96',
        shirt: '#20385e', shirtHi: '#42e8f5', shirtShade: '#131f3b',
        accent: '#ff4d94', pack: '#4c5778', pants: '#27314f', boots: '#181e33', hat: '#e3c89d'
      }
    ],
    walkableZones,
    colliders: [],
    foregroundProps: [],
    regions: [
      { tag: 'building', rect: [0, 145, 520, 215] },
      { tag: 'building', rect: [530, 14, 750, 298] },
      { tag: 'building', rect: [0, 368, 225, 185] },
      { tag: 'water', rect: [225, 312, 1055, 188] },
      ...walkableZones.map(z => ({ tag: 'plaza', polygon: z.polygon }))
    ],
    placements: [
      ['redLanternTree', 26, 608],
      ['stoneLion', 132, 578],
      ['redLanternTree', 228, 566],
      ['bundLamp', 318, 540],
      ['bundLamp', 436, 540],
      ['telescope', 526, 536],
      ['bundLamp', 566, 540],
      ['bundLamp', 738, 540],
      ['telescope', 782, 536],
      ['bundLamp', 854, 540],
      ['redLanternTree', 918, 566],
      ['telescope', 966, 538],
      ['bundLamp', 1014, 542],
      ['bundLamp', 1094, 542],
      ['teaStall', 1172, 588],
      ['redLanternTree', 1244, 596],
      ['neonKiosk', 318, 616],
      ['planter', 56, 680],
      ['stoneLion', 186, 678],
      ['planter', 284, 680],
      ['bench', 372, 676],
      ['bench', 520, 676],
      ['planter', 602, 680],
      ['planter', 704, 680],
      ['bench', 786, 676],
      ['bench', 954, 676],
      ['planter', 1044, 680],
      ['bundLamp', 1126, 680]
    ],
    landmarks: [
      story('yugarden', 'Yu Garden & Nine-Turn Bridge', 86, 628,
        'Upturned eaves and vermilion lanterns glow above the quiet western courtyard of Yu Garden.',
        'Cross the zigzag Nine-Turn Bridge stone rail and catch the scent of roasted oolong tea drifting from the pavilion.'),
      story('nanjing', 'Nanjing Road Neon Archway', 206, 606,
        'Vertical neon banners blaze in magenta, gold, and cyan where East Nanjing Road meets the riverfront.',
        'Generations of Shanghai shoppers have strolled beneath these glowing signs from twilight well past midnight.'),
      story('customs', 'Customs House Clock Tower', 282, 564,
        'The four-faced clock tower of the 1927 Customs House shines in warm amber above its Doric granite colonnade.',
        'At the top of every hour, its deep brass chimes still roll across the Huangpu River toward Pudong.'),
      story('peace', 'Peace Hotel (Fairmont)', 378, 564,
        'Crowned by its unmistakable emerald-green pyramidal copper roof, the Peace Hotel anchors the historic Bund skyline.',
        'Inside its Art Deco halls, the Old Jazz Band has played swing standards since the golden age of 1930s Shanghai.'),
      story('waibaidu', 'Waibaidu Bridge', 486, 558,
        'Two riveted steel camelback trusses span Suzhou Creek where the old concessions met the northern Bund.',
        'Lit in cool cyan at blue hour, Waibaidu Bridge has stood as a beloved film backdrop for over a century.'),
      story('pier', 'Huangpu River Cruise Pier', 652, 464,
        'Illuminated dragon-prow excursion boats glide past the timber bollards, trailing ribbons of pink and gold across the tide.',
        'Step to the edge of the pier to feel the cool river breeze and watch both banks light up at once.'),
      story('bund', 'The Bund Promenade (Waitan)', 652, 632,
        'Granite flagstones and bronze Art Deco globes stretch along the Waitan embankment, framing a century of architecture.',
        'Behind you stands neo-classical Puxi; directly ahead rises the futuristic glass forest of Lujiazui.'),
      story('pearl', 'Oriental Pearl Tower', 746, 562,
        'Twin magenta spheres suspended on tripod legs make the Oriental Pearl Tower Shanghai’s most recognizable silhouette.',
        'From the upper space capsule, the Huangpu bends like a glowing ribbon beneath the city’s twilight haze.'),
      story('jinmao', 'Jin Mao Tower', 842, 564,
        'Stepped setbacks echo a traditional Chinese pagoda reimagined in gleaming Art Deco steel and champagne glass.',
        'Its proportions follow the auspicious number eight, rising eighty-eight stories above the Lujiazui financial core.'),
      story('swfc', 'Shanghai World Financial Center', 944, 566,
        'A sleek tapered prism slices into the indigo sky, crowned by its illuminated trapezoidal sky-bridge aperture.',
        'Locals affectionately call it the Bottle Opener; its glass skywalk looks straight down onto the river below.'),
      story('tower', 'Shanghai Tower', 1048, 568,
        'Twisting gently as it climbs 632 meters, Shanghai Tower spirals above every neighboring peak in Lujiazui.',
        'Its double-skin glass curtain wall shimmers with cyan and violet LED bands that dance across the river reflections.'),
      story('teahouse', 'Xiaolongbao Teahouse & Tram Stop', 1172, 624,
        'Bamboo steamers hiss beneath red paper lanterns while the retro Bund sightseeing tram bell rings along the curb.',
        'Grab a basket of piping-hot soup dumplings and jasmine tea before hopping aboard the evening riverfront line.')
    ],
    npcSpawns: guests({
      yugarden: [
        [52, 622], [86, 656], [116, 616, 'photographer'], [152, 642],
        [98, 586, null, [[168, 586]]], [132, 658, null, [[232, 656]]],
        [182, 624], [218, 642], [244, 594]
      ],
      westbund: [
        [264, 554, 'photographer'], [296, 578], [344, 558], [398, 574],
        [432, 562, null, [[504, 562]]], [268, 644, null, [[348, 648]]],
        [378, 618], [412, 640], [448, 608], [472, 650, null, [[568, 650]]],
        [334, 586], [462, 582], [492, 622]
      ],
      centralbund: [
        [636, 468, 'photographer'], [668, 480, null, [[668, 536]]],
        [638, 498, null, [[638, 542]]], [544, 566], [588, 576, 'photographer'],
        [616, 558], [688, 556], [718, 582], [764, 568], [812, 578],
        [564, 624, null, [[636, 624]]], [676, 624, null, [[752, 624]]],
        [604, 654], [654, 658, 'busker'], [724, 652], [838, 622, null, [[896, 622]]],
        [868, 586], [798, 648]
      ],
      eastbund: [
        [924, 582], [964, 572, 'photographer'], [1006, 586], [1044, 592],
        [1086, 582], [1124, 618], [1166, 642], [1208, 636],
        [934, 644, null, [[1018, 644]]], [1058, 650, null, [[1142, 650]]],
        [1188, 658], [1234, 648, 'photographer'], [1016, 618], [1114, 640]
      ]
    }, [10, 4, 9, 2, 11, 6, 8, 1, 10, 3, 7, 11]),
    birds: [0, 1, 2, 3].map(i => ({
      x: 340 + 26 * i, y: 74 - 6 * (i % 3), speed: 14, amp: 3, phase: i * 1.1
    })),
    effects: {
      outline: palette.outline,
      plane: { x: 980, y: 34, speed: 30, dir: -1, tailCol: '#ff4d94', stripeCol: '#42e8f5' },
      crowdStreams: [
        { minX: 540, maxX: 1250, baseY: 308, spreadY: 3, count: 28, scale: 'small', layer: 'behind' }
      ],
      watercraft: [
        { type: 'yacht', x: 760, minX: 520, maxX: 1270, y: 336, speed: 11, dir: 1 },
        { type: 'yacht', x: 1090, minX: 520, maxX: 1270, y: 352, speed: 9, dir: -1 }
      ],
      beacons: [
        { x: 672, y: 24, speed: 2.2, phase: 0.0, coreSize: 4, glowSize: 12 },
        { x: 1044, y: 14, speed: 1.8, phase: 1.1, coreSize: 4, glowSize: 10 },
        { x: 933, y: 40, speed: 2.5, phase: 2.0, coreSize: 3, glowSize: 9 },
        { x: 835, y: 64, speed: 2.0, phase: 0.6, coreSize: 3, glowSize: 9 },
        { x: 168, y: 146, speed: 1.6, phase: 1.7, coreSize: 3, glowSize: 8 }
      ],
      mediaFacades: [
        { cx: 760, topY: 168, baseY: 294, topHalfW: 16, bottomHalfW: 18, bandStep: 7, bandH: 3, speed: 5.5, waveSpeed: 38, mainAlpha: 0.38, hiAlpha: 0.72 },
        { cx: 1046, topY: 54, baseY: 292, topHalfW: 12, bottomHalfW: 26, bandStep: 9, bandH: 3, speed: 4.2, waveSpeed: 46, mainAlpha: 0.30, hiAlpha: 0.64 }
      ],
      flickerLights: [
        { x: 26, y: 556, w: 18, h: 16, col: '#ff5252', baseAlpha: 0.24, amp: 0.10, speed: 3.1, phase: 0.2 },
        { x: 228, y: 514, w: 18, h: 16, col: '#ff5252', baseAlpha: 0.24, amp: 0.10, speed: 3.3, phase: 1.4 },
        { x: 318, y: 486, w: 22, h: 18, col: '#ffe08a', baseAlpha: 0.22, amp: 0.08, speed: 2.6, phase: 0.5 },
        { x: 566, y: 486, w: 22, h: 18, col: '#ffe08a', baseAlpha: 0.22, amp: 0.08, speed: 2.8, phase: 1.2 },
        { x: 738, y: 486, w: 22, h: 18, col: '#ffe08a', baseAlpha: 0.22, amp: 0.08, speed: 2.5, phase: 2.1 },
        { x: 1014, y: 488, w: 22, h: 18, col: '#ffe08a', baseAlpha: 0.22, amp: 0.08, speed: 2.9, phase: 0.9 },
        { x: 1172, y: 548, w: 26, h: 18, col: '#ff664d', baseAlpha: 0.26, amp: 0.10, speed: 3.5, phase: 1.8 }
      ]
    }
  };

  PC.registerWorld('shanghai', {
    config,
    theme: { '--ui-accent': '#42e8f5' }
  });
})(window);
