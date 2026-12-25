/* ==========================================================================
   World Pack: Mont-Saint-Michel, France — map-config.js
   Track B — Monumental Landmark Showcase (Twilight Tidal Mirror)
   - Sweeping stone causeway approach to Porte de l'Avancée gatehouse
   - Tidal ramp descending to the ribbed mirror sandbar & en plein air overlook
   - ZERO tourist market stalls — strictly authentic Normandy coastal props
   - 5 overlapping flood-connected walkable zones, 10 two-page stories, 38 NPCs
   Opt-in dependencies: street, actor.
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const { zone, story, guests } = PC.WorldLayout;

  const palette = {
    outline: '#161424',
    lampGlow: '#ffd375',
    light: '#fff2d6',
    shade: '#2b2d47',
    stone: '#8f8b96',
    stoneHi: '#bab3b8',
    stoneDark: '#4f4a5c',
    stucco: '#d9d0c7',
    roof: '#3a4159',
    copper: '#d9a441',
    crimson: '#9e262f',
    timber: '#5c4132',
    timberHi: '#8a654b',
    sand: '#8d7d78',
    sandHi: '#c4a992',
    paving: '#696678',
    tile: '#8c8899',
    grout: '#3c394d',
    glass: '#1f2338',
    moss: '#43543d',
    leaves: ['#212e26', '#314536', '#455c44', '#667a58', '#8e9e75']
  };

  // Exact Pont-Passerelle cubic curve from backdrop-pass3.js (single source of truth)
  function causewayTopY(x) {
    let t = x / 468;
    if (t < 0) t = 0;
    else if (t > 1) t = 1;
    const ease = t * (0.28 + 1.16 * t - 0.44 * t * t);
    return Math.round(646 - 148 * ease);
  }

  function causewayBotY(x) {
    let t = x / 468;
    if (t < 0) t = 0;
    else if (t > 1) t = 1;
    return causewayTopY(x) + Math.round(46 - 4 * t);
  }

  function buildCausewayMidPolygon() {
    const pts = [];
    for (let x = 135; x <= 468; x += 22) {
      pts.push([x, causewayTopY(x) + 4]);
    }
    if (pts[pts.length - 1][0] !== 468) {
      pts.push([468, causewayTopY(468) + 4]);
    }
    for (let x = 468; x >= 135; x -= 22) {
      pts.push([x, causewayBotY(x) - 6]);
    }
    if (pts[pts.length - 1][0] !== 135) {
      pts.push([135, causewayBotY(135) - 6]);
    }
    return pts;
  }

  // 5 seamlessly overlapping walkable zones along stone causeway, gatehouse, ramp & sandbar
  const walkableZones = [
    zone('causeway_west', 'West Causeway Approach', 36, 644, 174, 40),
    {
      id: 'causeway_mid',
      name: 'Pont-Passerelle Causeway',
      polygon: buildCausewayMidPolygon()
    },
    zone('gatehouse_forecourt', "Porte de l'Avancée Forecourt", 428, 498, 144, 44),
    {
      id: 'tidal_ramp',
      name: 'Tidal Sandbar Ramp',
      polygon: [
        [248, 598],
        [368, 622],
        [358, 650],
        [238, 628]
      ]
    },
    zone('tidal_sandbar_overlook', 'Tidal Mirror Sandbar', 338, 624, 194, 36)
  ];

  // Lamp post coordinates shared between placements & flickerLights for exact globe alignment
  const LAMP_POSTS = [
    [66, 646],
    [152, 646],
    [224, 619],
    [304, 577],
    [388, 532],
    [540, 502]
  ];

  const config = {
    regionMaskMode: 'compiled',
    width: 1280,
    height: 720,
    zoomLevels: [1, 1.5, 2, 3],
    defaultZoomIndex: 0,
    defaultZoneName: 'Mont-Saint-Michel Causeway, France',
    palette,
    spawn: { x: 292, y: 604, dir: 'right' },
    perspective: { minY: 490, maxY: 695, minScale: 0.72, maxScale: 1.08 },

    // 4 custom Normandy twilight skins (indices 9..12)
    extraSkins: [
      { // 9: Trench-coat traveler
        hair: '#3a2920', hairHi: '#5e4435', skin: '#f0c9a8',
        shirt: '#b59469', shirtHi: '#d4b68c', shirtShade: '#7d6242',
        accent: '#7c2b32', pack: '#4f3829', pants: '#2f3240', boots: '#211917', hat: null
      },
      { // 10: Burgundy knit pilgrim
        hair: '#241b1e', hairHi: '#45353a', skin: '#ebc19f',
        shirt: '#7d2934', shirtHi: '#a33e4b', shirtShade: '#521820',
        accent: '#e8d6b8', pack: '#5c4632', pants: '#353442', boots: '#261e1b', hat: '#5e1e26'
      },
      { // 11: Beret painter
        hair: '#4a3526', hairHi: '#70523c', skin: '#f2ccb0',
        shirt: '#445873', shirtHi: '#627c9e', shirtShade: '#2a384d',
        accent: '#e6b85c', pack: '#6e4e34', pants: '#3b3740', boots: '#241d1a', hat: '#232433'
      },
      { // 12: Coastal maritime parka
        hair: '#694e34', hairHi: '#8f6e4d', skin: '#e8be9c',
        shirt: '#c98838', shirtHi: '#e6a853', shirtShade: '#8c5a20',
        accent: '#1f3654', pack: '#2d3f52', pants: '#283142', boots: '#1c1b21', hat: '#26384d'
      }
    ],

    walkableZones,
    colliders: [],
    foregroundProps: [],

    regions: [
      { tag: 'water', rect: [0, 470, 1280, 250] },
      { tag: 'building', rect: [490, 40, 420, 450] },
      { tag: 'marsh', rect: [840, 620, 440, 100] },
      ...walkableZones.map(z => ({ tag: 'path', polygon: z.polygon }))
    ],

    // Authentic Normandy causeway, gatehouse & coastal tidal props (ZERO tourist stalls)
    placements: [
      // Outer parapet wrought-iron causeway lanterns (clear of central carriage lane)
      ['normandyLampPost', 66, 646],
      ['normandyLampPost', 152, 646],
      ['normandyLampPost', 224, 619],
      ['normandyLampPost', 304, 577],
      ['normandyLampPost', 388, 532],
      ['normandyLampPost', 540, 502],
      // Weathered granite mooring bollards along the causeway edge
      ['stoneMooringBollard', 108, 682],
      ['stoneMooringBollard', 194, 681],
      ['stoneMooringBollard', 344, 612],
      ['stoneMooringBollard', 488, 541],
      // Crimson & gold Normandy heraldic banners flanking Porte de l'Avancée
      ['medievalBannerStandard', 446, 502],
      ['medievalBannerStandard', 558, 502],
      // Rustic wooden tidal-bore warning board at the top of the sandbar ramp
      ['tideWarningSign', 246, 631],
      // En plein air painter's easel on the tidal mirror sandbar overlook
      ['artistEasel', 462, 638],
      // Mossy granite tidal rocks gently rimming the sandbar
      ['graniteTidalRockA', 356, 658],
      ['graniteTidalRockB', 518, 656],
      ['graniteTidalRockB', 418, 659]
    ],

    // 10 authentic two-page stories distributed across all 5 flood-connected zones
    landmarks: [
      story(
        'abbey_mont_saint_michel',
        'Abbey of Mont-Saint-Michel',
        506, 514,
        'Crowning the granite islet since the 8th century, the Benedictine abbey rises in tiers of Romanesque stone and flying buttresses above the bay.',
        'At twilight, warm lantern light catches its fortified walls while centuries-old pilgrim paths converge through Porte de l\'Avancée below.'
      ),
      story(
        'archangel_michael_spire',
        'Archangel Michael Spire',
        474, 520,
        'Topping the neo-Gothic bell tower at 157 meters above sea level stands Emmanuel Frémiet\'s gilded bronze statue of Archangel Michael.',
        'Raised in 1897, the golden figure gleams in the last amber light as Atlantic gulls wheel high around the spire\'s slender lightning rod.'
      ),
      story(
        'la_merveille',
        'La Merveille',
        420, 522,
        'Built along the sheer north cliff between 1204 and 1228, the Gothic three-story monastery earns its name—The Marvel—for daring medieval engineering.',
        'Inside its soaring buttressed facade lie the quiet cloister garden, the vaulted refectory, and the monumental Knights\' Hall.'
      ),
      story(
        'grande_rue_village',
        'Grande Rue Village',
        544, 524,
        'Beyond the gatehouse archway, the cobbled Grande Rue climbs steeply past timbered Normandy houses, stone inns, and tiny hillside gardens.',
        'Since the Middle Ages, weary pilgrims have climbed these narrow steps toward the abbey sanctuary high above the shifting tides.'
      ),
      story(
        'bastion_de_lavancee',
        "Bastion de l'Avancée",
        452, 528,
        'Constructed in 1530, this outer barbican shields the island\'s single landward entrance behind heavy granite ramparts and crimson heraldic banners.',
        'Through its vaulted drawbridge arch pass every traveler, monk, and twilight sightseer entering the fortified mount.'
      ),
      story(
        'tour_du_roi',
        'Tour du Roi',
        526, 534,
        'Guarding the southeastern approach, the Round King\'s Tower commands wide views over the bay\'s shimmering mudflats and meandering tidal channels.',
        'Its thick masonry walls withstood repeated English sieges during the Hundred Years\' War without ever surrendering the abbey.'
      ),
      story(
        'pont_passerelle_causeway',
        'Pont-Passerelle Causeway',
        292, 604,
        'Arching lightly across the bay, the modern bridge-causeway lets Normandy\'s incoming tide sweep freely around the mount and keep it a true island.',
        'Historic horse-drawn Maringote carriages still evoke the century-old coastal crossings along this quiet stone approach.'
      ),
      story(
        'europes_greatest_tides',
        "Europe's Greatest Tides",
        130, 666,
        'Mont-Saint-Michel Bay experiences tidal swings up to 14 meters—among the highest in Europe—as seawater rushes in faster than a galloping horse.',
        'Watch the amber-violet horizon settle over wet sandbars: during spring tides, the entire causeway basin transforms into a glowing mirror.'
      ),
      story(
        'en_plein_air_overlook',
        'En Plein Air Tidal Overlook',
        444, 642,
        'Descending the timber ramp onto the ribbed sandbar places you face to face with the abbey\'s unbroken twilight reflection in shallow tidal pools.',
        'Painters and photographers gather here before dusk, racing the turning tide to capture gold, rose, and deep Normandy slate on canvas.'
      ),
      story(
        'presale_salt_marshes',
        'Pré-Salé Salt Marshes',
        378, 638,
        'Stretching eastward across the lower bay, tidal salt meadows nourish the famed agneaux de pré-salé—black-faced Normandy sheep grazing on sea herbs.',
        'Regular flooding by the Atlantic perfumes the marsh grasses with salt and iodine, creating one of France\'s most distinctive coastal pastures.'
      )
    ],

    // 38 scene-authentic visitors: 30 active strollers + 8 stationary/gesturing figures
    npcSpawns: guests({
      // 1 beret painter at easel + 2 photographers on tidal sandbar overlook (3 stationary)
      overlook_still: [
        [446, 638, null, null, 'right'],
        [394, 638, 'photographer', null, 'up'],
        [488, 636, 'photographer', null, 'up']
      ],
      // 5 quiet parapet lookouts gazing upward at the glowing abbey (5 stationary)
      lookouts: [
        [88, 654, null, null, 'up'],
        [182, 650, null, null, 'up'],
        [274, 594, null, null, 'up'],
        [364, 548, null, null, 'up'],
        [516, 510, null, null, 'up']
      ],
      // 30 actively strolling pilgrims, travelers & twilight sightseers (waypoints.length >= 2)
      west_strollers: [
        [54, 666, null, [[146, 666]], 'right'],
        [80, 668, null, [[184, 668]], 'right'],
        [118, 660, null, [[196, 660]], 'right'],
        [168, 664, null, [[62, 664]], 'left'],
        [140, 656, null, [[56, 656]], 'left'],
        [98, 658, null, [[190, 658]], 'right']
      ],
      causeway_strollers: [
        [164, 640, null, [[212, 622]], 'right'],
        [236, 620, null, [[304, 592]], 'right'],
        [242, 614, null, [[320, 582]], 'right'],
        [258, 608, null, [[346, 574]], 'right'],
        [282, 600, null, [[370, 564]], 'right'],
        [306, 588, null, [[394, 552]], 'right'],
        [330, 578, null, [[418, 542]], 'right'],
        [352, 570, null, [[440, 532]], 'right'],
        [376, 560, null, [[454, 526]], 'right'],
        [398, 550, null, [[312, 588]], 'left'],
        [422, 540, null, [[338, 576]], 'left'],
        [446, 530, null, [[362, 566]], 'left']
      ],
      gatehouse_strollers: [
        [446, 514, null, [[532, 514]], 'right'],
        [462, 520, null, [[554, 520]], 'right'],
        [478, 512, null, [[542, 512]], 'right'],
        [528, 518, null, [[452, 518]], 'left'],
        [548, 524, null, [[466, 524]], 'left'],
        [512, 528, null, [[444, 528]], 'left']
      ],
      ramp_sandbar_strollers: [
        [256, 612, null, [[328, 628]], 'right'],
        [274, 622, null, [[346, 638]], 'right'],
        [302, 618, null, [[356, 630]], 'right'],
        [356, 636, null, [[428, 636]], 'right'],
        [384, 644, null, [[490, 644]], 'right'],
        [498, 642, null, [[412, 642]], 'left']
      ]
    }, [11, 9, 10, 12, 0, 1, 2, 3, 5, 6, 7, 8]),

    effects: {
      outline: palette.outline,
      flickerLights: LAMP_POSTS.map(([lx, ly], idx) => ({
        x: lx,
        y: ly - 44,
        color: '#ffd06e',
        size: 5,
        speed: 1.9 + (idx % 3) * 0.35,
        phase: idx * 0.9
      }))
    }
  };

  PC.registerWorld('mont-saint-michel', {
    config,
    theme: { '--ui-accent': '#e8b664' }
  });
})(window);

(function(PC){
  'use strict';
  const world=PC.Worlds['mont-saint-michel'], cfg=world.config;
  const {path,route,rect:r,oval:o,line:l,shade,lamp,tree,awning,rng}=PC.Craft;
  cfg.rue=[[519,520],[519,445],[588,437],[639,417],[730,417],[782,397],[780,373],[717,360],[676,363]];
  cfg.rampart=[[730,417],[805,428],[883,429]];
  cfg.npcSpawns=cfg.npcSpawns.filter((n,i)=>!(n.x>187&&n.x<475&&n.y<618&&i%2));
  route(cfg,'Grande Rue',cfg.rue,19,7);
  route(cfg,'Chemin de ronde',cfg.rampart,18,3);
  for(const [id,x,y] of [['grande_rue_village',589,437],['la_merveille',775,376],['abbey_mont_saint_michel',676,363],['tour_du_roi',873,428]]){
    Object.assign(cfg.landmarks.find(a=>a.id===id),{x,y});
  }

})(window.PixelCity);
