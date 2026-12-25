/* ==========================================================================
   World Pack: Kilimanjaro, Tanzania — map-config.js
   Track C — Grand Nature / Atmospheric Vista (1280x720):
   - Snow-Capped Kibo Massif, Golden Acacia Savanna & Watering Hole
   - Compiled RegionMask, grounded safari overlook & trail props (zero stalls)
   - 8 authentic two-page Kilimanjaro & Amboseli ecology lore landmarks
   - 18 sparse, evocative living NPCs (4 authentic East African extraSkins)
   - Strict separation between walkable deck/trail (y>=560 deck, y>=622 trail)
     and hero savanna wildlife actors (elephant y=568, giraffes y=476/488)
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const { story } = PC.WorldLayout;

  const palette = {
    outline: '#1e1918',
    lampGlow: '#f2bd63',
    light: '#fff0cf',
    shade: '#4a3d42',
    stone: '#8a786d',
    stoneHi: '#ccb396',
    stoneShade: '#4a3f45',
    wood: '#7d5839',
    woodHi: '#bf8e5b',
    woodDark: '#452d1e',
    brass: '#d9a441',
    brassHi: '#ffe79c',
    brassDark: '#6e4819',
    canvas: '#a89a6e',
    canvasHi: '#c9b885',
    canvasDark: '#6e6243',
    grass: '#b8964e',
    grassHi: '#e0be6f',
    paving: '#967652',
    tile: '#b08f66',
    grout: '#5c4632',
    leaves: ['#364024', '#4d5c30', '#697a3e', '#8fa354', '#b8c474'],
    flowers: ['#a85d32', '#cf7c3e', '#e6a34c', '#f5cb73', '#fff0c2']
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
      speed: route ? (typeof o.speed === 'number' ? o.speed : 14) : 0,
      pauseTime: typeof o.pauseTime === 'number' ? o.pauseTime : 2.2,
      waypoints
    };
  }

  // Two overlapping flood-connected walkable zones matching Pass 3 pixel-for-pixel
  const walkableZones = [
    {
      id: 'safari_deck',
      name: 'Kibo Timber Overlook Deck, Tanzania',
      polygon: [[105, 560], [455, 560], [455, 686], [105, 686]]
    },
    {
      id: 'watering_hole_trail',
      name: 'Amboseli Watering Hole Trail, Tanzania',
      polygon: [[410, 622], [1120, 622], [1120, 694], [410, 694]]
    }
  ];

  const config = {
    width: 1280,
    height: 720,
    regionMaskMode: 'compiled',
    zoomLevels: [1, 1.5, 2, 3],
    defaultZoomIndex: 0,
    defaultZoneName: 'Kibo Timber Overlook Deck, Tanzania',
    palette,
    spawn: { x: 260, y: 618, dir: 'right' },
    perspective: { minY: 560, maxY: 694, minScale: 0.80, maxScale: 1.08 },

    // 4 Kilimanjaro-authentic extra skins (indices 9..12; valid skin range 0..12)
    extraSkins: [
      { // 9: Tanzanian National Park Ranger (olive/khaki tunic & wide-brim campaign hat)
        hair: '#1f1612', hairHi: '#382922', skin: '#7d5034',
        shirt: '#5a633d', shirtHi: '#788253', shirtShade: '#3b4227',
        accent: '#d9a441', pack: '#4a3d29', pants: '#4d4632', boots: '#211912', hat: '#8f7d52'
      },
      { // 10: Wildlife Photographer (sand safari vest & wide sunhat)
        hair: '#2e2018', hairHi: '#4d372a', skin: '#d9ab84',
        shirt: '#c4ab7e', shirtHi: '#e0cb9f', shirtShade: '#8c7752',
        accent: '#4a3f35', pack: '#2c2927', pants: '#524b40', boots: '#2b2019', hat: '#d6be8f'
      },
      { // 11: Savanna Field Botanist (sage field jacket & terracotta neck scarf)
        hair: '#211714', hairHi: '#3d2c26', skin: '#996240',
        shirt: '#697d63', shirtHi: '#889e80', shirtShade: '#455441',
        accent: '#cf7446', pack: '#6e5038', pants: '#4d4338', boots: '#261b14', hat: null
      },
      { // 12: Kilimanjaro Trekker (terracotta fleece, pack & slate knit cap)
        hair: '#291f1a', hairHi: '#47362e', skin: '#e8bc96',
        shirt: '#b85339', shirtHi: '#d66e51', shirtShade: '#803421',
        accent: '#e8c47d', pack: '#3a4a52', pants: '#3b3c42', boots: '#241a15', hat: '#3e5459'
      }
    ],

    walkableZones,

    // Prop collision footprints are appended automatically by WorldLayout.defineProps
    colliders: [],

    foregroundProps: [],

    regions: [
      { tag: 'water', rect: [530, 492, 556, 124] },
      ...walkableZones.map(z => ({ tag: 'plaza', polygon: z.polygon }))
    ],

    // 5 sparse, grounded safari overlook & footpath props (zero urban stalls)
    placements: [
      ['spottingScope', 192, 580],
      ['timberBench', 146, 656],
      ['elevationPost', 372, 676],
      ['fieldPack', 540, 682],
      ['trailCairn', 1086, 646]
    ],

    // 8 authentic two-page Kilimanjaro & Amboseli lore landmarks (all >= 66px from spawn)
    landmarks: [
      story('kibo_glacier_vista', 'Uhuru Peak & Kibo Glaciers', 198, 594,
        'Rising 5,895 meters above sea level as the world\'s tallest free-standing mountain, dormant stratovolcano Kibo crowns the horizon with the Furtwangler and Rebmann ice fields glowing pale rose in dawn sun.',
        'Though Kilimanjaro lies just three degrees south of the equator, high-altitude katabatic winds preserve these shrinking remnants of Pleistocene ice, feeding subterranean springs far below on the savanna.',
        34),
      story('mawenzi_volcanic_spire', 'Mawenzi Eastern Volcanic Spire', 368, 588,
        'East across the barren alpine saddle from broad Kibo rises jagged Mawenzi at 5,149 meters—the older, deeply eroded twin cone whose fractured basalt needles catch golden morning sidelight.',
        'Geologists trace three volcanic cones along this rift crest: ancient Shira to the west, serrated Mawenzi to the east, and soaring Kibo between them, sculpted across more than two million years of eruptions.',
        34),
      story('kibo_elevation_post', 'KIBO 5895M Safari Overlook Post', 372, 674,
        'Weathered acacia timber marks this elevated viewing deck where early-morning travelers gather with brass scopes and field journals before the mid-morning thermal clouds wrap Kibo\'s snowcap.',
        'From dry thornbush plains at 800 meters up through montane cloud forest, heather moorland, and scree desert to arctic summit ice, Kilimanjaro crosses five distinct ecological climate zones.',
        34),
      story('umbrella_acacia_grove', 'Umbrella Thorn Acacia Grove', 488, 650,
        'Flat-topped Vachellia tortilis acacias spread wide wind-sculpted canopies across the golden plains, casting pools of cool indigo shade that shelter grazing herds throughout the bright East African midday.',
        'Their deep taproots reach moisture locked in volcanic ash beneath the dry crust, while paired hooked thorns and curved seed pods sustain browsing giraffes and migrating birds year-round.',
        36),
      story('watering_hole_mirror', 'Amboseli Snowmelt Spring', 650, 646,
        'Fed silently underground by meltwater percolating down from Kilimanjaro\'s porous lava slopes, this clear spring basin acts as a sky-colored mirror reflecting the snowcap and drifting savanna cranes.',
        'During the dry season from June through October, emerald sedge rims around these perennial springs draw elephant families, zebra herds, and crowned cranes from miles of sun-baked dust plains.',
        36),
      story('savanna_bull_elephant', 'African Savanna Bull Elephant', 758, 658,
        'Wading ankle-deep along the calm rim, a lone bull Loxodonta africana fans broad scalloped ears lined with cooling blood vessels before drawing spring water into his muscular trunk to arc overhead.',
        'The Amboseli-Kilimanjaro ecosystem protects some of East Africa\'s oldest matriarchal herds and long-tusked bulls, whose seasonal dust baths coat slate hides in the region\'s warm ochre soil.',
        36),
      story('masai_giraffe_herd', 'Browsing Masai Giraffes', 946, 648,
        'Standing cleanly on dry golden turf northeast of the basin, tall Masai giraffes display irregular leaf-shaped chestnut patches unique to each individual as they strip tender shoots high in the acacias.',
        'With prehensile dark tongues nearly half a meter long, they deftly wrap between sharp thorns—while elevated viewpoints let them scan the open plains for predators far beyond the grass.',
        36),
      story('kopje_botany_trail', 'Granite Kopje & Red-Earth Track', 1048, 672,
        'Weathered volcanic and granite outcrops poke through iron-rich red savanna earth where stacked ranger trail cairns quietly guide botanists, trackers, and dawn photographers along the basin shoulder.',
        'Lichens cling in pale sage discs across warm western stone faces, while tough red oat grass ripples with the morning breeze sweeping steadily down from Kibo\'s snow-cooled flanks.',
        36)
    ],

    // 18 sparse, evocative living NPCs (13 stationary + 5 slow clear patrol loops)
    npcSpawns: [
      // Kibo Timber Overlook Deck (6 stationary + 3 gentle movers, clear of posts/rails/props)
      actor('deck_scope_viewer', 12, 192, 600, 'up'),
      actor('deck_kibo_photo', 10, 252, 592, 'right', { traits: ['photographer'] }),
      actor('deck_ranger_brief', 9, 316, 612, 'right'),
      actor('deck_guest_brief', 3, 346, 612, 'left'),
      actor('deck_bench_friend', 2, 192, 656, 'left'),
      actor('deck_sign_reader', 7, 320, 674, 'right'),
      actor('deck_walker_north', 4, 284, 592, 'right', { route: [[384, 592]], speed: 13, pauseTime: 2.2 }),
      actor('deck_walker_mid', 1, 180, 634, 'right', { route: [[312, 634]], speed: 14, pauseTime: 2.1 }),
      actor('deck_step_hiker', 11, 424, 650, 'right', { route: [[496, 650]], speed: 13, pauseTime: 2.4 }),

      // Amboseli Watering Hole Trail (7 stationary + 2 gentle movers, 3/4 natural angles)
      actor('trail_acacia_botanist', 11, 526, 640, 'right'),
      actor('trail_pack_owner', 12, 570, 676, 'left'),
      actor('trail_mirror_photo', 10, 648, 636, 'right', { traits: ['photographer'] }),
      actor('trail_elephant_watch_a', 5, 748, 636, 'up'),
      actor('trail_elephant_watch_b', 8, 776, 638, 'left'),
      actor('trail_giraffe_viewer', 1, 944, 638, 'right', { traits: ['photographer'] }),
      actor('trail_east_ranger', 9, 1048, 642, 'right'),
      actor('trail_stroller_west', 3, 592, 668, 'right', { route: [[792, 668]], speed: 14, pauseTime: 2.3 }),
      actor('trail_stroller_east', 4, 858, 668, 'right', { route: [[1056, 668]], speed: 15, pauseTime: 2.5 })
    ],

    // Declarative Zero-GC effects (flickerLights explicitly empty — zero rectangular halos)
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

  PC.registerWorld('kilimanjaro', {
    id: 'kilimanjaro',
    name: 'Kilimanjaro',
    country: 'Tanzania',
    title: 'Snow-Capped Kibo Massif, Golden Acacia Savanna & Watering Hole',
    config,
    theme: { '--ui-accent': '#e6b05c' }
  });
})(window);

(function(PC){
  'use strict';
  const world=PC.Worlds['kilimanjaro'], cfg=world.config;
  const {path,route,rect:r,oval:o,line:l,shade,lamp,tree,awning,rng}=PC.Craft;
  cfg.trail=[[435,620],[472,585],[459,539],[356,502],[321,475],[366,452],[479,444],[566,458],[620,452]];
  route(cfg,'Acacia Field Station',cfg.trail,20,7);
  cfg.camp=[[355,502],[296,539],[234,535],[125,543],[153,583]];
  route(cfg,'Canvas camp',cfg.camp,22,3);
  cfg.landmarks.push({id:'field_hide',name:'Wildlife survey hide',x:488,y:445,radius:32,pages:['The hide looks across the grass rather than down onto a trail. Keep inside the low rail.','Watch the birds lift from the reeds as the herd approaches the water.']});
  Object.assign(cfg.landmarks.find(a=>a.id==='umbrella_acacia_grove'),{x:340,y:490});

})(window.PixelCity);
