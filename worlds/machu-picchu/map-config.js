/* ==========================================================================
   World Pack: Machu Picchu, Peru — map-config.js (v2 Postcard Redesign)
   Iconic sunlit postcard view inspired by the classic Huayna Picchu vista:
   - 6 overlapping connected walkableZones (West Terrace Rim, Sacred Plaza
     Courtyard, Main Meadow Walk, East Citadel Terrace, Overlook Steps,
     Panoramic Overlook Trail)
   - 29 bespoke archaeological & cloud-forest nature props ONLY (zero stalls!)
   - 14 authentic two-page Machu Picchu landmark stories
   - 60 actively moving NPCs (0 static statues!) with 4 custom Peruvian skins
   Opt-in dependencies: street, actor.
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const { zone, story, guests } = PC.WorldLayout;

  const palette = {
    outline: '#1d1a16',
    lampGlow: '#ffd470',
    light: '#fff6e0',
    shade: '#463f38',
    stone: '#9e9588',
    stucco: '#e5dac4',
    roof: '#8c6b45',
    copper: '#b85a32',
    paving: '#c9b898',
    tile: '#b8ab96',
    grout: '#524b42',
    glass: '#3b6d7c',
    leaves: ['#1b3d24', '#2c6132', '#46873b', '#6cb044', '#98cf58'],
    flowers: ['#d4383b', '#f0a830', '#e66c32', '#f7e69c', '#c4458a']
  };

  // 6 overlapping connected walkableZones (tightened inward so zero NPCs clip walls/lips):
  //   west_terrace_rim         x: 350..516, y: 388..456
  //   sacred_plaza_courtyard   x: 502..896, y: 440..504  (overlaps west 14x16, east 11x64)
  //   main_meadow_walk         x: 910..1130, y: 390..448 (overlaps east 220x14; strictly clear of x=685..900 walls!)
  //   east_citadel_terrace     x: 885..1240, y: 434..522 (overlaps courtyard 11x64, meadow 220x14, steps 110x10)
  //   overlook_steps           x: 915..1025, y: 512..556 (overlaps east 110x10, trail 110x10)
  //   panoramic_overlook_trail x: 535..1220, y: 546..586 (overlaps steps 110x10)
  const walkableZones = [
    zone('west_terrace_rim', 'West Agricultural Terrace Rim', 350, 388, 166, 68),
    zone('sacred_plaza_courtyard', 'Sacred Plaza Courtyard', 502, 440, 394, 64),
    zone('main_meadow_walk', 'Main Meadow Border Walk', 910, 390, 220, 58),
    zone('east_citadel_terrace', 'East Citadel Terrace', 885, 434, 355, 88),
    zone('overlook_steps', 'Inca Overlook Stone Steps', 915, 512, 110, 44),
    zone('panoramic_overlook_trail', 'Panoramic Overlook Trail', 535, 546, 685, 40)
  ];

  // Bright emerald Main Plaza lawn polygon where the articulated llamas graze
  const mainMeadowLawnPolygon = [
    [688, 326], [1124, 326], [1132, 386], [682, 386]
  ];

  const config = {
    regionMaskMode: 'compiled',
    width: 1280,
    height: 720,
    zoomLevels: [1, 1.5, 2, 3],
    defaultZoomIndex: 0,
    defaultZoneName: 'Machu Picchu Citadel, Peru',
    palette,
    spawn: { x: 645, y: 468, dir: 'up' },
    perspective: { minY: 360, maxY: 600, minScale: 0.68, maxScale: 1.04 },

    // 4 custom Peruvian / Andean trekker / archaeologist skins (indices 9..12)
    extraSkins: [
      {
        // Skin 9: Traditional Quechua woman in crimson embroidered lliclla & montera hat
        hair: '#1c1716', hairHi: '#382f2d', skin: '#d9a47c',
        shirt: '#b82534', shirtHi: '#e03e4d', shirtShade: '#7a1520',
        accent: '#f2c14e', pack: '#246b73', pants: '#2c2238', boots: '#3d281c', hat: '#b82534'
      },
      {
        // Skin 10: Andean guide in woven geometric poncho & chullo earflap cap
        hair: '#221c19', hairHi: '#423732', skin: '#d49d74',
        shirt: '#8f3026', shirtHi: '#c44b3b', shirtShade: '#591c15',
        accent: '#329688', pack: '#754e2e', pants: '#36322f', boots: '#4a3120', hat: '#d98f2b'
      },
      {
        // Skin 11: Mountain trekker in teal-terracotta windbreaker & hiking backpack
        hair: '#4f3524', hairHi: '#7d563c', skin: '#ebbfa0',
        shirt: '#c45b33', shirtHi: '#e37b52', shirtShade: '#87381b',
        accent: '#f0cf73', pack: '#2f5e4a', pants: '#3b4248', boots: '#422c1e', hat: '#2f5e4a'
      },
      {
        // Skin 12: Archaeologist in khaki sun hat, field vest & leather satchel
        hair: '#5c422c', hairHi: '#8a6646', skin: '#e6b898',
        shirt: '#b59d6e', shirtHi: '#d4be8e', shirtShade: '#7d6a46',
        accent: '#7a4526', pack: '#693c22', pants: '#524b3d', boots: '#3b291d', hat: '#c9b382'
      }
    ],

    walkableZones,
    colliders: [],
    foregroundProps: [],

    regions: [
      { tag: 'mountain', rect: [0, 0, 1280, 326] },
      { tag: 'lawn', polygon: mainMeadowLawnPolygon },
      ...walkableZones.map(z => ({ tag: 'plaza', polygon: z.polygon }))
    ],

    // 22 bespoke archaeological & cloud-forest nature props (ZERO market stalls, ZERO cyan fountains, ZERO fence stakes!)
    // South temple enclosure walls sit strictly below y = 507 so courtyard walkers
    // Y-sort naturally behind them and overlook_steps (x = 915..1025) stays clear.
    placements: [
      // Iconic Front-Right Ruined South Temple Enclosure Walls (doorway gap x = 817..865)
      ['southRuinWallA', 765, 518],
      ['southRuinWallB', 888, 518],

      // Sacred Plaza Courtyard (502..896, 440..504)
      ['ashlarRuinBlock', 524, 452],
      ['ceremonialAltar', 608, 456],
      ['carvedDryBasin', 748, 454],
      ['ashlarRuinBlock', 874, 454],

      // West Agricultural Terrace Rim (350..516, 388..456)
      ['cloudForestTree', 356, 404],
      ['graniteSlabA', 392, 448],
      ['ashlarRuinBlock', 462, 402],

      // Main Meadow Border Walk (685..1130, 390..448)
      ['graniteSlabB', 1106, 406],

      // East Citadel Terrace (885..1240, 434..522)
      ['ashlarRuinBlock', 948, 452],
      ['carvedDryBasin', 1044, 456],
      ['ceremonialAltar', 1152, 464],
      ['cloudForestTree', 1222, 458],
      ['ashlarRuinBlock', 1084, 516],
      ['graniteSlabC', 1196, 514],

      // Panoramic Overlook Trail (535..1220, 546..586) — 1 subtle trail marker only
      ['ashlarRuinBlock', 598, 558],
      ['graniteSlabA', 562, 586],
      ['vistaSign', 666, 582],
      ['graniteSlabB', 792, 584],
      ['graniteSlabC', 1146, 584],
      ['cloudForestTree', 1218, 576]
    ],

    // 14 authentic two-page Machu Picchu landmark stories across all 6 connected zones
    landmarks: [
      story('west_agricultural_terraces', 'Western Andenes Terraces', 416, 422,
        'Stepped dry-stone agricultural terraces cling dramatically to the granite ridge, turning sheer cloud-forest slopes into sunlit emerald fields.',
        'Engineers packed each terrace with layered gravel, sand, and rich topsoil so torrential Andean rains drain cleanly without eroding a wall.'),
      story('guardians_watch_ledge', 'Guardian\'s Watch Ledge', 476, 438,
        'From this high rim between the western terraces and the Sacred Plaza, sentries once watched approaching trail messengers and valley mists.',
        'The sweeping elevation drop behind these mossy parapets plunges straight toward the roaring Urubamba River far below.'),
      story('sacred_plaza_courtyard', 'Sacred Plaza Courtyard', 645, 480,
        'Sun-drenched pale granite gravel fills the heart of the Sacred Plaza, the citadel\'s open-air ceremonial courtyard ringed by weathered temple walls.',
        'Travelers from around the world gather here in small knots, sharing hushed wonder beneath the towering green spire of Huayna Picchu.'),
      story('carved_ceremonial_altar', 'Carved Ceremonial Altar', 608, 474,
        'Resting near the north center of the courtyard, this weathered monolithic granite block served as a sacred altar for solstice offerings.',
        'Its flat upper bevel still catches the crisp morning light exactly as it did when Inca priests honored Inti, the Sun god.'),
      story('south_enclosure_wall', 'South Enclosure Ruin Wall', 765, 492,
        'These ragged, mortarless ashlar stone walls enclose the southern side of the courtyard with a narrow ruined doorway framing the descent.',
        'Even without a roof or plaster, the precision-fitted granite blocks have weathered more than five centuries of Andean earthquakes.'),
      story('principal_temple_ruins', 'Principal Temple Ruins', 548, 466,
        'Along the western side of the plaza stands the towering stonework of the Principal Temple, notable for its monumental three-wall symmetry.',
        'Subtle settling in the bedrock has tilted one corner gently outward, revealing the immense weight of its tightly interlocking stones.'),
      story('three_windows_wall', 'Temple of the Three Windows', 838, 472,
        'Opening directly toward the rising sun, three monumental trapezoidal windows are carved from colossal fitted granite blocks.',
        'Scholars connect the trio of portals to the mythic cave of Pacaritambo and the three realms of Inca cosmology: sky, earth, and underworld.'),
      story('main_plaza_meadow', 'Main Plaza Emerald Lawn', 942, 410,
        'Stretching north of the ruined enclosure lies the sweeping emerald turf of the Main Plaza, separating the sacred and urban sectors.',
        'Kept clipped by wandering llamas, the sunlit meadow mirrors the vivid green peaks towering behind the ancient citadel.'),
      story('llama_grazing_lawn', 'Llama Grazing Meadow', 1036, 412,
        'White and cinnamon Andean llamas wander calmly across the sunlit grass border, completely unbothered by passing hikers and camera clicks.',
        'For centuries llamas have been the sure-footed companions of the high Andes, carrying salt, grain, and woven textiles across mountain passes.'),
      story('east_citadel_enclosure', 'Eastern Citadel Enclosure', 996, 480,
        'Across the Main Plaza sit the tightly planned stone residences, workshops, and ceremonial courtyards of the citadel\'s urban sector.',
        'Low stone dividing walls and carved granite water basins show how seamlessly Inca builders blended daily life with mountain topography.'),
      story('upper_eastern_gables', 'Eastern Gables & Storehouses', 1142, 488,
        'Peaked granite gable walls rise along the far eastern flank, once lashed with golden ichhu grass thatch roofs that shaded cool interiors.',
        'Ventilated upper stone ledges allowed maize, chuño, and dried herbs to cure cleanly in the crisp 2,430-meter mountain breeze.'),
      story('inca_overlook_steps', 'Inca Overlook Stone Steps', 970, 534,
        'Worn granite slabs descend gently from the eastern ruins down toward the panoramic ridge trail behind the foreground boulders.',
        'Notice the subtle irregularities in each hand-dressed step — carved to match the natural bedrock contour beneath.'),
      story('boulder_ridge_overlook', 'Boulder Ridge Overlook', 694, 564,
        'Jagged mossy granite boulders frame this natural lookout trail, capturing the exact postcard angle over the ruined courtyard and terraces.',
        'Early risers arrive here as drifting cloud-forest wisps peel back to illuminate Huayna Picchu in crisp midday cerulean light.'),
      story('huayna_picchu_vista', 'Huayna Picchu Vista', 1088, 564,
        'Dominating the horizon rises Huayna Picchu — "Young Peak" — climbing nearly 300 meters straight above the sunlit citadel ruins.',
        'High above its steep green saddle, majestic Andean condors ride rising canyon thermals on ten-foot black-and-white wings.')
    ],

    // 60 actively MOVING NPCs (0 static statues!) strictly inside clear corridors:
    //   26 in sacred_plaza_courtyard (x=520..872, y=468..498 — clear of walls/corners)
    //    8 in west_terrace_rim
    //    8 in main_meadow_walk (clear of retaining lip at y=415..430!)
    //    8 in east_citadel_terrace
    //   10 in panoramic_overlook_trail
    npcSpawns: guests({
      sacred_plaza_courtyard: [
        [524, 470, 'photographer', [[576, 470]]],
        [530, 480, null, [[592, 480]]],
        [536, 490, null, [[608, 490]]],
        [542, 496, 'photographer', [[618, 496]]],
        [562, 472, null, [[636, 472]]],
        [574, 482, null, [[654, 482]]],
        [586, 492, 'photographer', [[668, 492]]],
        [598, 470, null, [[678, 470]]],
        [612, 482, null, [[696, 482]]],
        [626, 494, null, [[712, 494]]],
        [640, 468, 'photographer', [[720, 468]]],
        [652, 478, null, [[734, 478]]],
        [664, 488, null, [[748, 488]]],
        [676, 496, null, [[762, 496]]],
        [692, 470, 'photographer', [[776, 470]]],
        [704, 480, null, [[788, 480]]],
        [718, 492, null, [[804, 492]]],
        [734, 468, null, [[812, 468]]],
        [750, 478, 'photographer', [[828, 478]]],
        [764, 488, null, [[842, 488]]],
        [778, 496, null, [[856, 496]]],
        [792, 472, null, [[864, 472]]],
        [804, 482, 'photographer', [[872, 482]]],
        [818, 492, null, [[870, 492]]],
        [836, 470, null, [[766, 470]]],
        [854, 484, null, [[776, 484]]]
      ],
      west_terrace_rim: [
        [384, 418, 'photographer', [[462, 418]]],
        [394, 428, null, [[474, 428]]],
        [422, 416, null, [[492, 416]]],
        [428, 434, 'photographer', [[496, 434]]],
        [434, 444, null, [[498, 444]]],
        [452, 422, null, [[392, 422]]],
        [466, 436, null, [[498, 436]]],
        [460, 446, 'photographer', [[500, 446]]]
      ],
      main_meadow_walk: [
        [924, 396, 'photographer', [[996, 396]]],
        [938, 404, null, [[1016, 404]]],
        [960, 398, null, [[1036, 398]]],
        [982, 406, 'photographer', [[1056, 406]]],
        [1004, 396, null, [[1074, 396]]],
        [1022, 404, null, [[1082, 404]]],
        [1044, 398, 'photographer', [[1084, 398]]],
        [1018, 408, null, [[944, 408]]]
      ],
      east_citadel_terrace: [
        [918, 474, null, [[1006, 474]]],
        [934, 486, 'photographer', [[1032, 486]]],
        [968, 496, null, [[1056, 496]]],
        [1002, 478, null, [[1102, 478]]],
        [1044, 490, 'photographer', [[1142, 490]]],
        [1078, 476, null, [[1174, 476]]],
        [1112, 488, null, [[1186, 488]]],
        [968, 478, null, [[968, 536]]]
      ],
      panoramic_overlook_trail: [
        [636, 562, 'photographer', [[714, 562]]],
        [656, 566, null, [[748, 566]]],
        [698, 560, null, [[796, 560]]],
        [736, 566, 'photographer', [[836, 566]]],
        [784, 560, null, [[884, 560]]],
        [832, 564, null, [[936, 564]]],
        [888, 562, 'photographer', [[988, 562]]],
        [942, 566, null, [[1036, 566]]],
        [996, 560, null, [[1088, 560]]],
        [1036, 564, 'photographer', [[1104, 564]]]
      ]
    }, [9, 10, 11, 12, 0, 9, 1, 10, 2, 11, 3, 12, 4, 5, 6, 7, 8]),

    effects: {
      outline: palette.outline,
      beacons: [],
      flickerLights: []
    }
  };

  PC.registerWorld('machu-picchu', {
    config,
    theme: { '--ui-accent': '#5cb85c' }
  });
})(window);

(function(PC){
  'use strict';
  const world=PC.Worlds['machu-picchu'], cfg=world.config;
  const {path,route,rect:r,oval:o,line:l,shade,lamp,tree,awning,rng}=PC.Craft;
  cfg.highTrail=[[384,420],[289,415],[255,368],[306,356],[396,344],[419,316],[504,309],[487,279],[421,272],[386,241],[430,232]];
  cfg.lowTrail=[[564,569],[450,564],[407,543],[291,536],[251,496],[311,484],[344,448],[362,435]];
  cfg.npcSpawns=cfg.npcSpawns.filter((n,i)=>n.y<440||i%3!==0);
  route(cfg,'Upper Andenes',cfg.highTrail,18,9);
  route(cfg,'Lower Andenes',cfg.lowTrail,21,6);
  Object.assign(cfg.landmarks.find(a=>a.id==='guardians_watch_ledge'),{x:430,y:232});
  Object.assign(cfg.landmarks.find(a=>a.id==='west_agricultural_terraces'),{x:309,y:357});
  cfg.landmarks.push({id:'canal',name:'Terrace irrigation channel',x:311,y:484,radius:24,pages:['A narrow stone runnel leads water down the face of the terrace.','Look along the steps. Each fall feeds the planting bed below it.']});

})(window.PixelCity);
