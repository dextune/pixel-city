/* ==========================================================================
   World Pack: Santorini, Greece — map-config.js
   Track A — Dense Stepped Cliffside Urban (1280x720):
   - Oia marble cliffside lane, caldera sunset belvedere & Cycladic taverna terrace
   - Compiled RegionMask, grounded colliders, 11 bespoke Aegean props placed
     via WorldLayout.defineProps (bistro sets, brass telescopes, planters,
     CALDERA menu signpost & whitewashed Cycladic lantern bollard cluster)
   - 11 authentic two-page lore landmarks, 45 mixed stationary & strolling NPCs
   - Clear Aegean sailboat sea lane (x=80..430, y=435) and Cycladic pack donkey
     lane (x=1120..1225, y=642..662)
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const { story } = PC.WorldLayout;

  const palette = {
    outline: '#1e1c30',
    lampGlow: '#ffd478',
    light: '#fff2dc',
    shade: '#6e769c',
    stone: '#cfd4e3',
    stucco: '#f5efe6',
    roof: '#1f5cb8',
    cobalt: '#1c52a3',
    cobaltHi: '#3d82de',
    cobaltDark: '#12336e',
    copper: '#c48f45',
    terracotta: '#c46848',
    terracottaHi: '#e38c66',
    terracottaDark: '#853f2c',
    paving: '#e8e2d8',
    tile: '#f2ece2',
    grout: '#969bb8',
    glass: '#212c4d',
    leaves: ['#2e4a36', '#466948', '#628a5e', '#86ab7c', '#afc9a1'],
    olive: ['#3d523a', '#587050', '#78916b', '#9eb38f', '#c2d1b2'],
    flowers: ['#8a1e54', '#c22d72', '#e34b8c', '#f77eb2', '#ffd1e6'],
    agave: ['#2c5259', '#3f7078', '#5a9196', '#87bab8', '#b8deda']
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
      speed: route ? (typeof o.speed === 'number' ? o.speed : 23) : 0,
      pauseTime: typeof o.pauseTime === 'number' ? o.pauseTime : 1.2,
      waypoints
    };
  }

  // Three overlapping flood-connected walkable marble terrace zones matching Pass 3 geometry
  const walkableZones = [
    {
      id: 'oia_marble_walk',
      name: 'Oia Marble Promenade, Santorini',
      polygon: [[635, 466], [1240, 466], [1240, 566], [542, 566], [588, 512]]
    },
    {
      id: 'caldera_belvedere',
      name: 'Caldera Sunset Belvedere, Oia',
      polygon: [[545, 558], [860, 558], [840, 686], [492, 686], [516, 622], [534, 578]]
    },
    {
      id: 'taverna_terrace',
      name: 'Cliffside Taverna Terrace, Oia',
      polygon: [[830, 540], [1240, 540], [1240, 686], [820, 686]]
    }
  ];

  const config = {
    width: 1280,
    height: 720,
    regionMaskMode: 'compiled',
    zoomLevels: [1, 1.5, 2, 3],
    defaultZoomIndex: 0,
    defaultZoneName: 'Oia Marble Promenade, Santorini',
    palette,
    spawn: { x: 740, y: 588, dir: 'left' },
    perspective: { minY: 466, maxY: 686, minScale: 0.78, maxScale: 1.08 },

    // 4 Santorini-authentic extra skins (indices 9..12; total valid skin range 0..12)
    extraSkins: [
      { // 9: White linen Mediterranean traveler (cream tunic, cobalt scarf, raffia tote)
        hair: '#3a2a1e', hairHi: '#614634', skin: '#f0c7a2',
        shirt: '#f0ebe1', shirtHi: '#fffaf0', shirtShade: '#b8c0d6',
        accent: '#2362bd', pack: '#c49656', pants: '#8a7e72', boots: '#5c3f2e', hat: '#ede0c2'
      },
      { // 10: Aegean sailor (navy/white maritime jersey, red neckerchief, white duck pants)
        hair: '#241c1a', hairHi: '#423633', skin: '#e3b08a',
        shirt: '#234a8a', shirtHi: '#eef3fc', shirtShade: '#152e59',
        accent: '#cc3b42', pack: '#354969', pants: '#dce3f0', boots: '#1f2436', hat: '#f2f5fa'
      },
      { // 11: Aproned Cycladic taverna waiter (crisp white shirt, deep cobalt apron/pants)
        hair: '#1f1a1c', hairHi: '#3d3338', skin: '#e8b68e',
        shirt: '#f2eee6', shirtHi: '#ffffff', shirtShade: '#c2c7d9',
        accent: '#e6b450', pack: null, pants: '#1c3e78', boots: '#211d29', hat: null
      },
      { // 12: Sunset photographer in wide straw sunhat (coral top, denim, camera strap)
        hair: '#4f3322', hairHi: '#784e35', skin: '#f2c9a6',
        shirt: '#d15e52', shirtHi: '#eb7f73', shirtShade: '#963b33',
        accent: '#faf0dc', pack: '#2d2838', pants: '#58729c', boots: '#473026', hat: '#e8c474'
      }
    ],

    walkableZones,

    // Prop collision footprints are appended automatically by WorldLayout.defineProps
    colliders: [],

    foregroundProps: [],

    regions: [
      { tag: 'water', rect: [0, 360, 520, 360] },
      { tag: 'building', rect: [560, 120, 720, 346] },
      ...walkableZones.map(z => ({ tag: 'plaza', polygon: z.polygon }))
    ],

    // 12 grounded Cycladic props (bistro sets, telescopes, planters, signpost, bollard & bouzouki case)
    placements: [
      // 4 blue-and-white Aegean bistro sets staggered across taverna_terrace
      ['bistroSetA', 1028, 578],
      ['bistroSetB', 1088, 594],
      ['bistroSetA', 1148, 576],
      ['bistroSetB', 1196, 604],
      // 2 whitewashed brass viewing telescopes along the western caldera parapet
      ['viewingTelescope', 562, 608],
      ['viewingTelescope', 528, 660],
      // 3 terracotta planters anchored on terrace margins (clear of bridges & donkey lane)
      ['bougainvilleaPlanter', 676, 488],
      ['olivePlanter', 968, 488],
      ['agavePlanter', 712, 678],
      // Greek taverna menu + CALDERA signpost, Cycladic lantern bollard anchored at Taverna east pier,
      // and open velvet bouzouki case beside the sunset musician
      ['menuSignpost', 986, 556],
      ['lanternBollard', 898, 488],
      ['bouzoukiCase', 664, 648]
    ],

    // 11 authentic two-page Santorini lore landmarks (all >= 104px from spawn 740,588)
    landmarks: [
      story('sunset_belvedere', 'Oia Castle Sunset Belvedere', 580, 636,
        'Built atop the ruins of the medieval Venetian fortress of Agios Nikolaos, Oia\'s western marble ledge draws travelers each evening as dusk paints the Aegean amber and violet.',
        'When the sun slips behind the caldera horizon, cheers ripple softly across the cliffside terraces while brass lanterns flicker awake along every curved stone parapet.',
        38),
      story('cycladic_windmill', 'Cycladic Stone Windmill', 624, 335,
        'Whitewashed cylindrical windmills once crowned Santorini\'s breezy cliff ridges, turning twelve wooden spars rigged with triangular canvas sails in the brisk Meltemi summer winds.',
        'Thick volcanic rubble walls kept grain cool inside the round tower, turning local barley into crisp twice-baked rusks carried aboard trading ships across the Cyclades.',
        38),
      story('twin_blue_domes', 'Twin Cobalt Blue Domes', 855, 482,
        'Rising beside narrow stepped alleys stand the gleaming cobalt domes of Panagia Platsani and Agios Nikolaos, crowned by crisp lime-white cross finials.',
        'Their vivid mineral blue mirrors the deep Aegean sea while reflecting the fierce midday Mediterranean sun, keeping the vaulted chapels quiet and cool beneath the limewash.',
        38),
      story('bell_kampanario', 'Three-Bell Kampanario', 918, 482,
        'This triple-arched Cycladic belfry frames cast-bronze church bells against the golden sunset sky, ringing softly on saints\' feast days and Sunday vespers.',
        'Local masons layered curved volcanic pumice mortar to form each delicate arch, letting salt winds pass safely through without straining the slim whitewashed piers.',
        38),
      story('nea_kameni_vista', 'Nea Kameni Caldera Vista', 548, 598,
        'Directly across the sapphire bay lie the dark lava domes of Nea Kameni and Palea Kameni, young volcanic islets forged by quiet eruptions inside Santorini\'s sunken caldera.',
        'The immense Minoan eruption around 1600 BCE carved this steep crescent of layered red, ochre, and charcoal cliffs, burying Bronze Age Akrotiri in insulating volcanic ash.',
        34),
      story('aegean_sailboat', 'Aegean Sailboat Channel', 638, 668,
        'Traditional wooden kaiki boats and white lateen-sailed yachts glide smoothly through the deep caldera basin, tracing pale ribbons of foam across the mirror-bright water.',
        'Because the submerged volcanic rim plunges hundreds of meters below the surface, vessels navigate sheltered deep-blue channels from Ammoudi Bay toward Thirassia.',
        38),
      story('kafenio_terrace', 'Cliffside Kafenio Terrace', 1055, 552,
        'Beneath the scent of sea salt and grilled lemon, blue-and-white bistro tables invite leisurely glasses of crisp volcanic Assyrtiko wine, fava puree, and sun-dried tomato fritters.',
        'Early mornings bring slow-brewed Greek coffee in tiny hammered copper briki pots; by sunset, clinking glasses mingle with gentle acoustic notes drifting down the marble lane.',
        38),
      story('bakery_alley', 'Koulouri & Melitinia Bakery', 740, 484,
        'Along the sun-warmed northern wall, a wood-fired Cycladic oven turns out sesame-crusted koulouri rings and sweet Easter melitinia tarts folded with soft mizithra cheese and mastic.',
        'Centuries-old cave houses carved directly into volcanic tuff insulate the stone ovens naturally, staying pleasantly cool during August afternoons and cozy through winter gales.',
        38),
      story('atlantis_books', 'Cliffside Bookshop & Gallery', 1005, 484,
        'Tucked beneath a limewashed vault in the heart of Oia, weathered wooden shelves overflow with rare Mediterranean editions, sea charts, and Cycladic sculpture sketches.',
        'Artists and writers have long drawn inspiration from the steep alleyways where magenta bougainvillea spills over hand-troweled walls brightened with fresh spring limewash.',
        38),
      story('bougainvillea_pergola', 'Bougainvillea Pergola Lane', 1155, 492,
        'Sun-bleached timber trellises arch gently above the eastern marble promenade, draped in cascading magenta bougainvillea blossoms that glow scarlet in late-afternoon sun.',
        'Hardy Mediterranean vines thrive with little summer rainfall, casting cool dappled lattice shadows onto smooth rounded stones polished by generations of island footsteps.',
        38),
      story('cycladic_donkey', 'Pack Donkeys of Oia', 1168, 668,
        'For centuries, sturdy gray-coated Cycladic pack donkeys carried baskets of limewash, flour, grapes, and timber up steep volcanic stairways linking Ammoudi harbor to Oia\'s ridge.',
        'Dressed in woven crimson-and-cobalt saddle blankets with gentle brass bells, these sure-footed island companions remain an enduring emblem of cliffside heritage.',
        38)
    ],

    // 45 living NPCs arranged in authentic social vignettes (29 stationary + 16 strollers):
    // Kafenio pair, Taverna archway guests & host, Bakery queue, Pergola couple,
    // Western caldera sunset watchers, Bouzouki musician circle & Bistro patio diners
    npcSpawns: [
      // KAFENIO doorway vignette (x=666 in Pass 2) — flanking bougainvilleaPlanter
      actor('kafenio_guest_1', 9, 644, 488, 'up'),
      actor('kafenio_guest_2', 3, 700, 489, 'left'),

      // TAVERNA glowing archway vignette (x=818 in Pass 2) + host beside lanternBollard (898,488)
      actor('taverna_arch_guest_1', 2, 796, 489, 'up'),
      actor('taverna_arch_guest_2', 8, 838, 488, 'left'),
      actor('taverna_host', 11, 936, 489, 'left'),

      // BAKERY warm queue vignette (x=1048 in Pass 2)
      actor('bakery_patron_1', 1, 1016, 487, 'up'),
      actor('bakery_patron_2', 9, 1038, 489, 'up'),
      actor('bakery_patron_3', 7, 1062, 487, 'left'),

      // Bougainvillea Pergola couple (east arbor)
      actor('pergola_admirer', 9, 1162, 489, 'up'),
      actor('pergola_photo', 12, 1182, 486, 'up', { traits: ['photographer'] }),

      // Western Caldera Sunset Belvedere vignettes (couples, telescope pairs & photographers)
      actor('sunset_couple_nw_a', 9, 556, 574, 'left'),
      actor('sunset_couple_nw_b', 5, 574, 578, 'left'),
      actor('tele_viewer_north', 7, 584, 606, 'left'),
      actor('tele_friend_north', 4, 602, 614, 'left'),
      actor('tele_viewer_south', 10, 550, 658, 'left'),
      actor('sunset_photo_caldera', 12, 566, 636, 'left', { traits: ['photographer'] }),
      actor('sunset_couple_sw_a', 8, 588, 666, 'left'),
      actor('sunset_couple_sw_b', 3, 608, 670, 'left'),

      // Bouzouki busker & small listening circle (facing down toward viewer beside bouzoukiCase)
      actor('bouzouki_busker', 2, 686, 646, 'down', { traits: ['busker'] }),
      actor('busker_listener_1', 6, 658, 622, 'down'),
      actor('busker_listener_2', 1, 714, 632, 'left', { traits: ['photographer'] }),
      actor('sailboat_watcher', 9, 646, 672, 'left'),

      // Taverna Bistro patio diners, attending waiter & Cycladic donkey handler
      actor('diner_t1_south', 9, 1028, 598, 'up'),
      actor('waiter_t2', 11, 1060, 596, 'right'),
      actor('diner_t2_south', 5, 1088, 616, 'up'),
      actor('diner_t3_west', 4, 1116, 574, 'right'),
      actor('diner_t3_south', 2, 1148, 594, 'up'),
      actor('diner_t4_north', 8, 1196, 578, 'down'),
      actor('donkey_handler', 3, 1102, 654, 'right'),

      // Upper Oia cliff-lane promenade stream (6 distinct non-crossing routes)
      actor('walk_shop_west', 4, 606, 504, 'right', { route: [[766, 504]], speed: 22, pauseTime: 1.3 }),
      actor('walk_shop_mid', 10, 796, 506, 'right', { route: [[966, 506]], speed: 25, pauseTime: 1.1 }),
      actor('walk_shop_east', 7, 998, 504, 'right', { route: [[1218, 504]], speed: 23, pauseTime: 1.4 }),
      actor('walk_lane_west', 1, 770, 524, 'left', { route: [[594, 524]], speed: 24, pauseTime: 1.2 }),
      actor('walk_lane_mid', 9, 968, 526, 'left', { route: [[802, 526]], speed: 21, pauseTime: 1.5 }),
      actor('walk_lane_east', 11, 1202, 524, 'left', { route: [[1024, 524]], speed: 26, pauseTime: 1.0 }),

      // Lower scenic caldera & taverna promenade flow (10 routes, leaving sunlit center open)
      actor('walk_caldera_entry', 10, 584, 548, 'right', { route: [[686, 548]], speed: 23, pauseTime: 1.5 }),
      actor('walk_tav_entry', 3, 1036, 546, 'right', { route: [[1220, 546]], speed: 22, pauseTime: 1.6 }),
      actor('walk_prom_mid_w', 12, 628, 578, 'right', { route: [[718, 578]], speed: 20, pauseTime: 1.6 }),
      actor('walk_prom_diag_e', 8, 810, 566, 'right', { route: [[908, 566]], speed: 24, pauseTime: 1.2 }),
      actor('walk_tav_west_n', 9, 866, 594, 'right', { route: [[978, 594]], speed: 23, pauseTime: 1.3 }),
      actor('walk_caldera_cross', 5, 748, 616, 'right', { route: [[838, 616]], speed: 21, pauseTime: 1.4 }),
      actor('walk_belv_south_e', 7, 740, 650, 'right', { route: [[804, 650]], speed: 20, pauseTime: 1.7 }),
      actor('walk_belv_far_s', 4, 748, 672, 'right', { route: [[818, 672]], speed: 19, pauseTime: 1.5 }),
      actor('walk_tav_mid_loop', 6, 854, 636, 'right', { route: [[1060, 636]], speed: 25, pauseTime: 1.2 }),
      actor('walk_tav_south', 12, 852, 668, 'right', { route: [[1070, 668]], speed: 23, pauseTime: 1.5 })
    ],

    // Declarative Zero-GC effects (flickerLights cleared so effects.js renders soft dithered glows)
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



  PC.Craft.route(config,'Windmill steps',[[611,508],[531,492],[513,472],[574,410],[544,389],[573,356],[625,335]],18,6);
  PC.Craft.route(config,'Belfry steps',[[935,488],[936,439]],12,1);


  PC.registerWorld('santorini', {
    config,
    theme: { '--ui-accent': '#4da3ff' }
  });
})(window);
