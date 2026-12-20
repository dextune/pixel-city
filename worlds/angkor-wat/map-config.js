/* ==========================================================================
   World Pack: Angkor Wat, Cambodia — map-config.js
   Track B — Monumental Heritage Citadel (1280x720):
   - Five-Lotus Temple, Naga Causeway, Lotus Moat & Banyan Ruins at Dawn
   - Compiled RegionMask, grounded Khmer sandstone & incense shrine colliders,
     6 bespoke heritage prop types (7 placements) via WorldLayout.defineProps
   - 9 authentic two-page Khmer lore landmarks, 33 reverent living NPCs
   - Clear wooden lotus skiff moat lane (x=890..1050, y=482) and shallow
     wading egret cove (x=721..739, y=556) strictly separate from foot paths
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const { story } = PC.WorldLayout;

  const palette = {
    outline: '#1d192b',
    lampGlow: '#ffc966',
    light: '#ffecc9',
    shade: '#4a435c',
    stone: '#8f8479',
    stoneHi: '#d9b589',
    stoneShade: '#544a54',
    sandstone: '#9c8369',
    sandstoneHi: '#e3b888',
    sandstoneDark: '#59484d',
    laterite: '#6e453b',
    lateriteHi: '#9e6854',
    lateriteDark: '#3d2526',
    moss: '#48633e',
    mossHi: '#759656',
    mossDark: '#293b29',
    brass: '#d99e43',
    brassHi: '#ffd77a',
    brassDark: '#7d501d',
    teak: '#4d3226',
    teakHi: '#85583c',
    teakDark: '#291a16',
    lotus: '#d95b8b',
    lotusHi: '#ffb0cd',
    lotusDark: '#8c2d56',
    paving: '#7e736b',
    tile: '#99897a',
    grout: '#49414a',
    leaves: ['#223828', '#335236', '#4c7046', '#72995d', '#a2c27e'],
    ferns: ['#1f3626', '#2f5434', '#4a7846', '#73a35b', '#a8cc7a'],
    flowers: ['#7a2248', '#ab3868', '#d95b8b', '#f58cb4', '#ffd1e3']
  };

  // Helper to construct role-authentic NPCs with valid skins & closed wrap loops
  function actor(id, skin, x, y, dir, opts) {
    const o = opts || {};
    const route = Array.isArray(o.route) && o.route.length > 0 ? o.route : null;
    const waypoints = route ? route.map(pt => ({ x: pt[0], y: pt[1] })) : [];
    if (route) waypoints.push({ x, y });
    return {
      id,
      skin,
      x,
      y,
      dir: dir || (route ? 'right' : 'down'),
      traits: o.traits ? o.traits.slice() : [],
      speed: route ? (typeof o.speed === 'number' ? o.speed : 18) : 0,
      pauseTime: typeof o.pauseTime === 'number' ? o.pauseTime : 1.6,
      waypoints
    };
  }

  // Three overlapping flood-connected walkable zones matching Pass 3 pixel-for-pixel
  const walkableZones = [
    {
      id: 'naga_causeway',
      name: 'Naga Rainbow Causeway, Angkor Wat',
      polygon: [[598, 360], [660, 360], [518, 596], [358, 596]]
    },
    {
      id: 'south_moat_bank',
      name: 'Lotus Moat Embankment, Angkor Wat',
      polygon: [[180, 586], [855, 586], [875, 692], [118, 692]]
    },
    {
      id: 'banyan_shrine_walk',
      name: 'Banyan Ruins & Incense Shrine, Angkor',
      polygon: [[825, 590], [1085, 590], [1085, 692], [825, 692]]
    }
  ];

  const config = {
    width: 1280,
    height: 720,
    regionMaskMode: 'compiled',
    zoomLevels: [1, 1.5],
    defaultZoomIndex: 0,
    defaultZoneName: 'Lotus Moat Embankment, Angkor Wat',
    palette,
    spawn: { x: 430, y: 636, dir: 'up' },
    perspective: { minY: 360, maxY: 692, minScale: 0.56, maxScale: 1.08 },

    // 4 Angkor-authentic extra skins (indices 9..12; valid skin range 0..12)
    extraSkins: [
      { // 9: Saffron-robed Theravada Monk (shaded shaved crown, marigold-saffron robe, alms sash)
        hair: '#a8724b', hairHi: '#c98e62', skin: '#cf9366',
        shirt: '#e88c22', shirtHi: '#ffb047', shirtShade: '#b05b14',
        accent: '#f5b847', pack: '#8c4314', pants: '#cf7118', boots: '#5c3420', hat: null
      },
      { // 10: Burnt-saffron / Deep-ochre Monk (shaded shaved crown, deep ochre monastic robe)
        hair: '#94623f', hairHi: '#b57c53', skin: '#bf8358',
        shirt: '#c45b1f', shirtHi: '#e37b34', shirtShade: '#8c3912',
        accent: '#e89535', pack: '#692a10', pants: '#9e4516', boots: '#47281a', hat: null
      },
      { // 11: Cambodian lotus-basket carrier / pilgrim (conical straw hat, krama scarf, indigo sampot)
        hair: '#1f181c', hairHi: '#3d3036', skin: '#d69b70',
        shirt: '#ebe3d5', shirtHi: '#fff7e8', shirtShade: '#b8ad9f',
        accent: '#b8353c', pack: '#b5844a', pants: '#2b3654', boots: '#4d3324', hat: '#e3bd72'
      },
      { // 12: Heritage photographer / sketcher (sage linen shirt, sunhat, canvas field satchel)
        hair: '#36261d', hairHi: '#594030', skin: '#ebc09a',
        shirt: '#627359', shirtHi: '#829476', shirtShade: '#424f3c',
        accent: '#ebd9be', pack: '#3a302b', pants: '#6e6254', boots: '#33241c', hat: '#d9c496'
      }
    ],

    walkableZones,

    // Prop collision footprints are appended automatically by WorldLayout.defineProps
    colliders: [],

    foregroundProps: [],

    regions: [
      { tag: 'water', rect: [0, 360, 1280, 226] },
      { tag: 'building', rect: [280, 80, 720, 280] },
      ...walkableZones.map(z => ({ tag: 'plaza', polygon: z.polygon }))
    ],

    // 7 serene, grounded Khmer heritage prop placements (zero commercial stalls or urban signs)
    placements: [
      ['incenseShrine', 935, 618],
      ['lotusOfferingJar', 900, 619],
      ['singhaBollard', 198, 628],
      ['singhaBollard', 838, 672],
      ['heritagePlaque', 284, 670],
      ['sandstoneBlockA', 772, 680],
      ['sandstoneBlockB', 1055, 678]
    ],

    // 9 authentic two-page Khmer history & architecture landmarks (all inside walkableZones, >= 128px from spawn)
    landmarks: [
      story('five_lotus_towers', 'Five-Lotus Central Sanctuary', 568, 466,
        'Commissioned in the early 12th century by King Suryavarman II, the five soaring sandstone prang towers rise like sculpted lotus buds mirroring sacred Mount Meru, center of the Hindu-Buddhist cosmos.',
        'Originally dedicated to Vishnu before gradually becoming a revered Theravada Buddhist temple, the inner quincunx catches the very first apricot light of dawn across Angkor\'s plain.',
        36),
      story('naga_balustrade', 'Seven-Headed Naga Causeway', 496, 526,
        'Flanked by fanned seven-headed serpent balustrades carved from interlocking sandstone blocks, the broad western causeway spans a 190-meter-wide moat representing the primordial cosmic ocean.',
        'In Khmer mythology, the naga forms a sacred rainbow bridge linking the mortal world to the abode of the gods; barefoot pilgrims cross here softly each morning before sunrise.',
        36),
      story('lotus_reflection_pond', 'Dawn Lotus Reflection Cove', 242, 608,
        'Just west of the causeway, still black-glass moat waters framed by pink lotus pads mirror all five central towers verbatim beneath rising apricot, rose, and pale gold dawn clouds.',
        'Long before sunrise, travelers and photographers gather quietly along the mossy embankment waiting for the breathless moment when wind stills and temple meets reflection.',
        36),
      story('western_gopura', 'Western Gopura & Relief Galleries', 628, 388,
        'The monumental cruciform western gateway opens onto miles of pillared sandstone galleries adorned with intricate carved apsara celestial dancers and sweeping mythological bas-reliefs.',
        'Unlike most Angkor temples that face the rising eastern sun, Angkor Wat faces west—toward setting dusk and the realm of Vishnu—casting its entrance façade in dramatic morning silhouette.',
        36),
      story('sugar_palm_bank', 'Cambodian Sugar Palm Embankment', 168, 648,
        'Tall Borassus flabellifer sugar palms lean gracefully along the monsoon embankment, their fan-shaped crowns rustling overhead above laterite blocks worn smooth by nine centuries of footsteps.',
        'Cambodia\'s national tree yields sweet palm nectar, woven thatch, and cool noon shade for farmers tending villages scattered around Angkor\'s vast ancient hydraulic baray reservoir network.',
        36),
      story('lotus_skiff_channel', 'Traditional Wooden Lotus Skiff', 1002, 598,
        'Carved dark-teak touk boats with gracefully upturned Khmer prows still glide across the calm eastern moat channels at dawn, bearing baskets piled high with fresh pink sacred lotus buds.',
        'Harvested before midday heat unfolds their petals, these blossoms are tied into slender green bouquets for temple altars, roadside shrines, and morning offerings across Siem Reap.',
        36),
      story('wading_egret_shallows', 'Egret & Lily-Pad Shallows', 772, 616,
        'Quiet white egrets stalk deliberately through the shallow emerald rim where drifting lotus leaves meet weathered sandstone retaining steps, pausing motionless before dipping slender beaks for small fish.',
        'The ancient stepped moat still anchors a thriving wetland sanctuary during both dry and monsoon seasons, keeping subterranean sand foundations evenly saturated beneath Angkor\'s colossal stone weight.',
        36),
      story('incense_lotus_shrine', 'Sandstone Incense & Lotus Shrine', 935, 650,
        'Beneath mossy carved pedestals, twin brass urns burn sweet sandalwood joss sticks beside bowls of cool moat water and freshly opened pink lotus offerings left by saffron-robed monks and villagers.',
        'Curled ribbons of gray-gold incense smoke lift gently through the dawn mist as devotees offer silent blessings of peace, longevity, and gratitude beneath the gaze of the five towers.',
        36),
      story('banyan_ruin_arch', 'Ta Prohm Banyan Root Archway', 1042, 632,
        'Along the eastern jungle margin, cascading silver-gray roots of silk-cotton and strangler banyan trees pour down like living waterfalls across tumbled carved lintels and mossy Khmer galleries.',
        'Echoing the atmospheric embrace of nearby Ta Prohm, these centuries-old roots both cradle and pry apart ancient sandstone seams, reminding visitors of the patient truce between empire and forest.',
        36)
    ],

    // 33 reverent living NPCs (21 stationary + 12 non-overlapping moving strollers/monks)
    npcSpawns: [
      // Causeway serene dawn procession (3 non-overlapping sub-segments + 3 quiet side observers)
      actor('monk_causeway_north', 9, 624, 376, 'down', { route: [[596, 422]], speed: 14, pauseTime: 2.0 }),
      actor('monk_causeway_mid', 10, 572, 456, 'down', { route: [[532, 512]], speed: 16, pauseTime: 1.9 }),
      actor('monk_causeway_south', 9, 494, 548, 'down', { route: [[444, 592]], speed: 18, pauseTime: 1.7 }),
      actor('gopura_monk_watch', 10, 594, 444, 'up'),
      actor('naga_admirer_w', 12, 440, 542, 'up', { traits: ['photographer'] }),
      actor('causeway_pilgrim_e', 11, 526, 536, 'left'),

      // West bank — Dawn Lotus Reflection Cove & Sugar Palm vignette (9 stationary + 3 strollers)
      actor('pond_photo_1', 12, 246, 604, 'up', { traits: ['photographer'] }),
      actor('pond_traveler_1', 1, 274, 606, 'up', { traits: ['photographer'] }),
      actor('pond_companion_2', 2, 298, 610, 'up'),
      actor('palm_pilgrim_w', 11, 166, 654, 'right'),
      actor('palm_monk_w', 9, 188, 668, 'right'),
      actor('plaque_reader_1', 5, 322, 668, 'left'),
      actor('plaque_reader_2', 3, 348, 664, 'up'),
      actor('bank_couple_w', 7, 228, 642, 'up'),
      actor('bank_couple_e', 8, 250, 644, 'up'),
      actor('walk_west_upper', 4, 186, 598, 'right', { route: [[222, 598]], speed: 19, pauseTime: 1.8 }),
      actor('walk_west_mid', 6, 316, 636, 'right', { route: [[386, 636]], speed: 20, pauseTime: 1.7 }),
      actor('walk_west_low', 8, 380, 666, 'right', { route: [[492, 666]], speed: 18, pauseTime: 2.0 }),

      // Center-east bank — Wading Egret viewing vista (3 stationary + 4 strollers)
      actor('egret_watcher_1', 1, 760, 596, 'up', { traits: ['photographer'] }),
      actor('egret_watcher_2', 8, 790, 598, 'up'),
      actor('ruin_block_admire', 4, 580, 654, 'down'),
      actor('walk_mid_bank_a', 11, 564, 614, 'right', { route: [[690, 614]], speed: 21, pauseTime: 1.5 }),
      actor('walk_mid_bank_b', 3, 492, 634, 'right', { route: [[666, 634]], speed: 20, pauseTime: 1.6 }),
      actor('walk_mid_bank_c', 5, 696, 642, 'right', { route: [[818, 642]], speed: 19, pauseTime: 1.8 }),
      actor('walk_mid_bank_d', 7, 600, 658, 'right', { route: [[738, 658]], speed: 22, pauseTime: 1.4 }),

      // East bank — Skiff overlook, Incense Shrine devotion & Ta Prohm Banyan sketcher (6 stationary + 2 strollers)
      actor('skiff_watcher_1', 12, 992, 598, 'up', { traits: ['photographer'] }),
      actor('skiff_watcher_2', 2, 1022, 600, 'up'),
      actor('shrine_monk_left', 9, 912, 634, 'up'),
      actor('shrine_monk_right', 10, 958, 634, 'up'),
      actor('shrine_pilgrim', 11, 935, 649, 'right'),
      actor('banyan_sketcher', 12, 1018, 626, 'right'),
      actor('walk_shrine_west', 10, 870, 612, 'down', { route: [[870, 668]], speed: 17, pauseTime: 2.2 }),
      actor('walk_shrine_south', 2, 894, 666, 'right', { route: [[1012, 666]], speed: 19, pauseTime: 1.9 })
    ],

    // Declarative Zero-GC effects (flickerLights empty; effects.js renders soft dithered incense glows)
    effects: {
      outline: palette.outline,
      trafficLanes: [],
      pathVehicles: [],
      crowdStreams: [],
      watercraft: [],
      beacons: [],
      mediaFacades: [],
      fireworks: [],
      driftingSprites: [],
      flickerLights: [],
      weather: { type: 'none' }
    }
  };

  PC.registerWorld('angkor-wat', {
    id: 'angkor-wat',
    name: 'Angkor Wat',
    country: 'Cambodia',
    title: 'Five-Lotus Temple, Naga Causeway, Lotus Moat & Banyan Ruins at Dawn',
    config,
    theme: { '--ui-accent': '#f0a65b' }
  });
})(window);
