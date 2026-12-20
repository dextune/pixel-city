/* ==========================================================================
   World Pack: Petra, Jordan — map-config.js
   Track B — Monumental Landmark (1280x720):
   - Al-Khazneh Treasury forecourt, Siq canyon threshold & Bedouin tea alcove
   - Compiled RegionMask, grounded colliders, 15 bespoke Nabataean & Bedouin
     props placed via WorldLayout.defineProps (no stalls, clear camel lane)
   - 9 authentic two-page lore landmarks, 30 mixed stationary & strolling NPCs
   - Declarative flickerLights locked to clay luminaria, portal torch & hearth
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const { zone, story } = PC.WorldLayout;

  const palette = {
    outline: '#1d1413',
    lampGlow: '#ffcf73',
    light: '#fff0d4',
    shade: '#59332d',
    stone: '#c9886e',
    stucco: '#e8b596',
    roof: '#8f4c3d',
    copper: '#b87a42',
    paving: '#c99c7c',
    tile: '#dbaf8c',
    grout: '#7a5142',
    glass: '#291a19',
    leaves: ['#2e4736', '#436345', '#5d8052', '#7da068', '#a3bf82'],
    flowers: ['#8f2d34', '#c94c38', '#e89566', '#f7d99c', '#a64d57']
  };

  // Helper to construct role-authentic NPCs with guaranteed valid skin & clean wrap loops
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
      speed: route ? (typeof o.speed === 'number' ? o.speed : 24) : 0,
      pauseTime: typeof o.pauseTime === 'number' ? o.pauseTime : 1.1,
      waypoints
    };
  }

  // Three overlapping flood-connected walkable zones framing the Treasury forecourt
  const walkableZones = [
    zone('treasury_forecourt', 'Al-Khazneh Forecourt, Petra', 278, 524, 714, 134),
    {
      id: 'siq_entry_floor',
      name: 'Siq Canyon Threshold',
      polygon: [[340, 646], [930, 646], [912, 712], [358, 712]]
    },
    zone('bedouin_ledge', 'Bedouin Tea Alcove', 955, 558, 107, 72)
  ];

  const config = {
    width: 1280,
    height: 720,
    regionMaskMode: 'compiled',
    zoomLevels: [1, 1.5],
    defaultZoomIndex: 0,
    defaultZoneName: 'Al-Khazneh Forecourt, Petra',
    palette,
    spawn: { x: 460, y: 618, dir: 'up' },
    perspective: { minY: 516, maxY: 690, minScale: 0.72, maxScale: 1.06 },

    // 4 Petra-authentic extra skins (indices 9..12; total valid skin range 0..12)
    extraSkins: [
      { // 9: Bedouin guide (crisp crimson-white keffiyeh/shemagh, sunlit indigo robe)
        hair: '#241a17', hairHi: '#45342e', skin: '#d49d74',
        shirt: '#395182', shirtHi: '#5b78b3', shirtShade: '#253559',
        accent: '#faf5ea', pack: '#b53d44', pants: '#2c3d63', boots: '#543527', hat: '#e04248'
      },
      { // 10: Desert archaeologist (khaki hat & field vest)
        hair: '#4f3624', hairHi: '#78543a', skin: '#e6b896',
        shirt: '#b89f6e', shirtHi: '#d4be8e', shirtShade: '#826d48',
        accent: '#7a482a', pack: '#694028', pants: '#5c503d', boots: '#3d2a1c', hat: '#c9b380'
      },
      { // 11: Traveler (sand jacket, woven headscarf)
        hair: '#2b1e17', hairHi: '#4a3529', skin: '#dda680',
        shirt: '#c9a67d', shirtHi: '#e3c5a0', shirtShade: '#947450',
        accent: '#3e6e75', pack: '#6e452e', pants: '#453b34', boots: '#2e2018', hat: '#ede3d2'
      },
      { // 12: Photographer (olive parka, brass camera strap)
        hair: '#38271c', hairHi: '#5e4332', skin: '#f0c7a4',
        shirt: '#54663c', shirtHi: '#728752', shirtShade: '#364226',
        accent: '#d9a441', pack: '#332c26', pants: '#3b3f45', boots: '#241c16', hat: '#464f38'
      }
    ],

    walkableZones,

    // Grounded static obstacles (prop footprints are appended by WorldLayout.defineProps)
    colliders: [
      { id: 'hearth_fire_col', label: 'Bedouin Hearth Firepit', x: 972, y: 584, w: 28, h: 20 },
      { id: 'water_channel_col', label: 'Nabataean Water Channel', x: 200, y: 524, w: 66, h: 190 },
      { id: 'left_scree_col', label: 'West Canyon Scree', x: 0, y: 640, w: 200, h: 80 },
      { id: 'right_scree_col', label: 'East Canyon Scree', x: 1070, y: 640, w: 210, h: 80 },
      { id: 'resting_camel_boulder_col', label: 'Resting Camel Footprint', x: 296, y: 580, w: 48, h: 16 },
      { id: 'luminaria_col_1', label: 'Clay Luminaria SW', x: 383, y: 633, w: 10, h: 6 },
      { id: 'luminaria_col_2', label: 'Clay Luminaria Center-West', x: 499, y: 643, w: 10, h: 6 },
      { id: 'luminaria_col_3', label: 'Clay Luminaria Center-East', x: 767, y: 643, w: 10, h: 6 },
      { id: 'luminaria_col_4', label: 'Clay Luminaria SE', x: 887, y: 633, w: 10, h: 6 }
    ],

    foregroundProps: [],

    regions: [
      { tag: 'building', rect: [390, 118, 500, 406] },
      { tag: 'water', rect: [200, 524, 66, 190] },
      { tag: 'cliff', rect: [0, 640, 200, 80] },
      { tag: 'cliff', rect: [1070, 640, 210, 80] },
      ...walkableZones.map(z => ({ tag: 'plaza', polygon: z.polygon }))
    ],

    // Bespoke heritage props only (zero stalls/kiosks; camel lane y=564..592, x=382..894 is clear)
    placements: [
      // Upper flanks & stair braziers (cleanly above/outside walking camel lane y=578)
      ['amphoraCluster', 304, 536],
      ['nabataeanAltar', 342, 528],
      ['sandstoneBrazier', 556, 520],
      ['sandstoneBrazier', 724, 520],
      ['nabataeanAltar', 938, 528],
      ['amphoraCluster', 968, 538],
      // Single authentic wooden shaddad camel saddle near resting camel
      ['bedouinSaddle', 284, 622],
      // East trail cairn above camel turn & lower west amphora cluster
      ['siqCairn', 934, 558],
      ['amphoraCluster', 330, 652],
      // Siq canyon threshold markers
      ['siqCairn', 376, 696],
      ['trailSignpost', 432, 686],
      ['siqCairn', 846, 686]
    ],

    // 9 authentic two-page Petra lore stories (every center > 89px away from spawn 460,618)
    landmarks: [
      story('treasury_portal', 'Al-Khazneh Inner Portal', 640, 534,
        'Carved top-down from a single living cliff face during the 1st century CE, Al-Khazneh served as the grand mausoleum of Nabataean king Aretas IV.',
        'Its colossal rose-red doorway draws a cool shadow deep into the rock chamber where a glowing portal torch warms the threshold at dusk.',
        42),
      story('tholos_urn', 'The Broken Tholos Urn', 640, 578,
        'Crowning the circular tholos pavilion high above the courtyard stands a giant sandstone urn that local legends claimed concealed a pharaoh\'s treasure.',
        'Centuries of rifle shots scarred the rim before archaeologists proved the urn is solid carved sandstone, meant to honor the king\'s apotheosis.',
        36),
      story('corinthian_colonnade', 'Lower Corinthian Colonnade', 492, 534,
        'Six towering Hellenistic-style columns frame the lower portico, their Nabataean capitals sculpted with layered acanthus leaves and winged motifs.',
        'Even after two millennia of desert wind and flash floods, crisp chisel marks still catch the slanting golden beam entering from the Siq.',
        38),
      story('broken_pediments', 'East Wing Broken Pediments', 786, 534,
        'Flanking the central rotunda rise sweeping split pediments carved in relief with winged Victories, sandstone rosettes, and weathered guardian figures.',
        'Nabataean master masons fused Alexandria\'s classical grace with desert rock-cut permanence, leaving zero mortar joints across the entire monument.',
        38),
      story('nabataean_water_channel', 'Nabataean Water Channel', 306, 616,
        'Chiseled neatly along the lower sandstone cliff runs Petra\'s ancient gravity-fed aqueduct and clay piping, diverting flash floods away from the gorge.',
        'Clever cisterns and check dams allowed a bustling caravan capital of thirty thousand people to flourish right in the arid Jordanian mountains.',
        38),
      story('siq_gorge_exit', 'Siq Canyon Threshold', 640, 682,
        'For more than a kilometer the narrow Siq winds between towering striated cliffs before parting suddenly to reveal Al-Khazneh framed in glowing stone.',
        'Weathered trail cairns and carved rock niches once welcomed frankincense and myrrh caravans emerging from the cool shaded fissure.',
        42),
      story('bedouin_tea_hearth', 'Bedouin Sage-Tea Hearth', 958, 608,
        'In the warm alcove beside the eastern rock wall, Bedouin hosts steep sweet black tea with wild desert sage and cardamom over glowing acacia coals.',
        'Families of the Bdoul tribe have guided visitors through Petra\'s canyon trails for generations, sharing songs, wool weaving, and desert hospitality.',
        38),
      story('rose_sandstone_strata', 'Rose-Red Sandstone Strata', 372, 538,
        'Swirling ribbons of rose, apricot, plum, and ochre run across the canyon walls where iron oxide stained ancient mineral deposits over millions of years.',
        'As afternoon sun rotates above the gorge rim, the stone shifts palette continuously from pale honey peach to deep burning terracotta.',
        36),
      story('caravan_rest_stone', 'Caravan Halt & Rest Stone', 874, 622,
        'Traders traveling between Gaza, Damascus, and Arabia paused in this sheltered forecourt to unload silk, spices, bitumen, and aromatic incense.',
        'Worn sandstone blocks beside the eastern cairn still mark the sandy lane where dromedary camels kneel calmly beneath crimson woven saddles.',
        38)
    ],

    // 30 authentic Petra figures: purposeful stationary hosts/observers + active strollers
    // All moving NPC segments stay strictly south of y=608, clear of camel lane & luminaria colliders
    npcSpawns: [
      // Bedouin tea alcove hosts & guests clear of rug, fringe, cushions, tray & firepit
      actor('bedouin_tea_host', 9, 914, 602, 'right'),
      actor('bedouin_storyteller', 9, 960, 634, 'up'),
      actor('alcove_guest_1', 11, 1018, 562, 'down'),
      actor('alcove_guest_2', 10, 924, 578, 'right'),

      // Camel guides & caravan watchers (4)
      actor('camel_guide_west', 9, 362, 608, 'up'),
      actor('camel_guide_east', 9, 892, 608, 'left'),
      actor('camel_handler_stroller', 9, 398, 608, 'right', { route: [[492, 608]], speed: 22, pauseTime: 1.4 }),
      actor('caravan_watcher', 11, 868, 614, 'up', { traits: ['photographer'] }),

      // Archaeologists & photographers admiring the facade (6 stationary)
      actor('arch_west', 10, 384, 618, 'up'),
      actor('arch_water_channel', 10, 354, 628, 'left'),
      actor('arch_east', 10, 802, 616, 'up'),
      actor('photo_treasury_center', 12, 640, 612, 'up', { traits: ['photographer'] }),
      actor('photo_urn_left', 1, 512, 610, 'up', { traits: ['photographer'] }),
      actor('photo_right_wing', 12, 754, 614, 'up', { traits: ['photographer'] }),

      // Active forecourt & Siq threshold strollers (12) — >=16px clear of stationary NPCs, luminaria, rug & camel lane
      actor('stroller_north_1', 11, 408, 646, 'right', { route: [[484, 646]], speed: 24, pauseTime: 1.2 }),
      actor('stroller_north_2', 3, 660, 608, 'right', { route: [[734, 608]], speed: 23, pauseTime: 1.3 }),
      actor('stroller_north_3', 2, 620, 608, 'left', { route: [[532, 608]], speed: 25, pauseTime: 1.0 }),
      actor('stroller_mid_1', 4, 454, 668, 'right', { route: [[604, 668]], speed: 27, pauseTime: 0.9 }),
      actor('stroller_mid_2', 7, 824, 666, 'left', { route: [[668, 666]], speed: 26, pauseTime: 1.0 }),
      actor('stroller_mid_3', 11, 560, 632, 'right', { route: [[726, 632]], speed: 22, pauseTime: 1.3 }),
      actor('stroller_mid_4', 5, 796, 644, 'right', { route: [[866, 644]], speed: 21, pauseTime: 1.5 }),
      actor('stroller_mid_5', 8, 914, 638, 'right', { route: [[940, 638]], speed: 20, pauseTime: 1.4 }),
      actor('stroller_siq_1', 4, 456, 682, 'right', { route: [[614, 682], [614, 692], [456, 692]], speed: 27, pauseTime: 0.8 }),
      actor('stroller_siq_2', 12, 808, 680, 'left', { route: [[668, 680], [668, 692], [808, 692]], speed: 24, pauseTime: 0.9 }),
      actor('stroller_siq_3', 2, 542, 706, 'right', { route: [[744, 706]], speed: 25, pauseTime: 1.1 }),
      actor('stroller_siq_4', 11, 644, 648, 'down', { route: [[644, 684]], speed: 23, pauseTime: 1.6 }),

      // Siq hikers & evening luminaria visitors (4 stationary)
      actor('hiker_siq_west', 4, 406, 664, 'up', { traits: ['photographer'] }),
      actor('hiker_siq_east', 3, 866, 660, 'up'),
      actor('traveler_lantern_west', 7, 504, 628, 'down'),
      actor('traveler_lantern_east', 5, 772, 628, 'up')
    ],

    // Declarative Zero-GC effects (flickerLights cleared so effects.js handles dithered glows)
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

  PC.registerWorld('petra', {
    config,
    theme: { '--ui-accent': '#e89566' }
  });
})(window);
