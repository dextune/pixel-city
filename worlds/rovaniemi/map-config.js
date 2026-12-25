/* ==========================================================================
   World Pack: Rovaniemi, Finland — map-config.js
   Santa Claus Village & Arctic Circle Aurora Night:
   - 5 seamlessly connected snowy districts framing the Aurora Frozen Pond
   - 35 bespoke Lapland festive props with generous spacing
   - 14 authentic two-page landmark stories across the village
   - 72 varied winter NPCs (elves, Sámi visitors, Arctic explorers, strollers)
   - Shared world._directorState for Santa's Sleigh & Arctic Fox
   Opt-in dependencies: street, shader, actor, director, particle.
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const { zone, story, guests } = PC.WorldLayout;

  const palette = {
    outline: '#141b2c',
    lampGlow: '#ffd87a',
    light: '#f7fbff',
    shade: '#2b3d59',
    stone: '#8ca0ba',
    stucco: '#dce8f5',
    roof: '#472c20',
    copper: '#b82830',
    paving: '#697e9c',
    tile: '#9cb2cf',
    grout: '#3c4c66',
    glass: '#182438',
    leaves: ['#14332b', '#1f4f40', '#2b6b56', '#7a9ea3', '#dce8f5'],
    flowers: ['#b82830', '#ffd45e', '#7ae8ff', '#f7fbff', '#266b4c']
  };

  // Pre-build Frozen Pond polygon (cx=1026, cy=574, rx=114, ry=44)
  const pondPolygon = [];
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2;
    pondPolygon.push([
      Math.round(1026 + Math.cos(a) * 114),
      Math.round(574 + Math.sin(a) * 44)
    ]);
  }

  // 5 seamlessly overlapping walkable districts keeping the Frozen Pond strictly clear
  const walkableZones = [
    zone('elf_market_west', 'Elf Gift & Glögi Market', 20, 446, 380, 260),
    zone('arctic_circle_square', 'Arctic Circle & Santa Square', 386, 434, 512, 272),
    zone('kota_north_walk', 'Sámi Kota & Husky Overlook', 884, 448, 366, 74),
    zone('husky_east_walk', 'Reindeer Paddock Boardwalk', 1152, 510, 102, 196),
    zone('pond_south_walk', 'Aurora Pond South Promenade', 884, 632, 282, 74)
  ];

  const config = {
    // Phase 2 pilot: compile pixel-center RegionMask for spatial queries.
    regionMaskMode: 'compiled',
    width: 1280,
    height: 720,
    zoomLevels: [1, 1.5, 2, 3],
    defaultZoomIndex: 0,
    defaultZoneName: 'Santa Claus Village, Rovaniemi',
    palette,
    spawn: { x: 562, y: 632, dir: 'up' },
    perspective: { minY: 434, maxY: 708, minScale: 0.78, maxScale: 1.12 },
    // 4 custom winter/Christmas skins for elves, Sámi locals & Arctic explorers
    extraSkins: [
      {
        // Santa's Red-Velvet Elf
        hair: '#5c3c24', hairHi: '#8a5d38', skin: '#f5d2b8',
        shirt: '#b8242c', shirtHi: '#de3c44', shirtShade: '#7d151b',
        accent: '#ffd45e', pack: '#1f5e46', pants: '#1a4a38', boots: '#2e1e18', hat: '#1f5e46'
      },
      {
        // Sámi Gákti Traditional Tunic
        hair: '#222433', hairHi: '#424761', skin: '#f0ccb0',
        shirt: '#1d3c78', shirtHi: '#3159a8', shirtShade: '#11244d',
        accent: '#d93636', pack: '#8c5f3b', pants: '#1e283b', boots: '#5c3a24', hat: '#1d3c78'
      },
      {
        // Arctic Explorer Parka
        hair: '#9c7848', hairHi: '#cca66e', skin: '#f5d8c4',
        shirt: '#2e88a6', shirtHi: '#56b4d4', shirtShade: '#1b596e',
        accent: '#edf5fc', pack: '#47566b', pants: '#232d40', boots: '#2b2420', hat: '#edf5fc'
      },
      {
        // Golden Winter Traveler
        hair: '#3d281c', hairHi: '#6b4734', skin: '#ecc2a4',
        shirt: '#7a2232', shirtHi: '#a63348', shirtShade: '#4f141f',
        accent: '#e8b848', pack: '#5c4028', pants: '#2b3245', boots: '#261b17', hat: '#e8b848'
      }
    ],
    walkableZones,
    colliders: [],
    foregroundProps: [],
    regions: [
      { tag: 'building', rect: [0, 320, 1280, 118] },
      { tag: 'water', polygon: pondPolygon },
      ...walkableZones.map(z => ({ tag: 'plaza', polygon: z.polygon }))
    ],
    // 43 bespoke festive Lapland props across all 5 zones (boulevard y=670..704 kept 100% clear)
    placements: [
      // Zone 1: Elf Gift & Glögi Market
      ['tykkySpruce', 54, 492],
      ['arcticPostbox', 172, 474],
      ['santaLamp', 268, 478],
      ['miniSprucePlanter', 306, 486],
      ['glogiStall', 116, 558],
      ['toyShopStall', 238, 558],
      ['postiBooth', 352, 558],
      ['snowLantern', 62, 608],
      ['glogiTable', 194, 632],
      ['peltBench', 144, 650],
      ['firepit', 294, 654],
      ['santaLamp', 216, 652],
      ['festiveSpruce', 46, 656],
      ['giftPile', 356, 652],

      // Zone 2: Arctic Circle & Santa Square
      ['snowman', 404, 616],
      ['worldSignpost', 448, 524],
      ['miniSprucePlanter', 518, 454],
      ['santaLamp', 560, 472],
      ['santaLamp', 718, 472],
      ['miniSprucePlanter', 748, 454],
      ['festiveSpruce', 856, 492],
      ['iceReindeer', 514, 560],
      ['christmasTree', 632, 588],
      ['giftPile', 694, 592],
      ['laplandCraftStall', 782, 578],
      ['glogiTable', 842, 624],
      ['giftPile', 742, 650],
      ['peltBench', 456, 652],
      ['sleighBusStop', 540, 656],
      ['snowLantern', 866, 646],
      ['snowman', 892, 650],

      // Zone 3: Sámi Kota & Husky Overlook
      ['miniSprucePlanter', 918, 464],
      ['snowLantern', 946, 512],
      ['santaLamp', 1046, 474],
      ['snowLantern', 1156, 510],
      ['tykkySpruce', 1236, 492],

      // Zone 4: Reindeer Paddock Boardwalk & Skate Rental
      ['skateHut', 1216, 566],
      ['peltBench', 1172, 628],
      ['santaLamp', 1236, 646],

      // Zone 5: Aurora Pond South Promenade
      ['snowLantern', 956, 648],
      ['sleighBusStop', 1088, 656],
      ['snowLantern', 1096, 648],
      ['peltBench', 1026, 654]
    ],
    // 14 authentic two-page landmark stories across Rovaniemi & Santa Claus Village
    landmarks: [
      story('santa_post_office', 'Santa Claus Main Post Office', 172, 498,
        'Every year Santa\'s cheerful postal elves receive over half a million letters from nearly 200 countries at this Arctic Circle post office.',
        'Drop your postcard into the iconic red box to receive the world-famous official Arctic Circle postmark.'),
      story('elf_toy_workshop', 'Elf Toy Workshop', 238, 584,
        'Inside this emerald-trimmed Lapland log workshop, skilled elves paint wooden trains, stitch wool mittens, and wrap gifts year-round.',
        'Listen closely on quiet polar nights for tiny hammers tapping out Christmas surprises beneath the snowy eaves.'),
      story('glogi_market', 'Glögi & Gingerbread Market', 116, 584,
        'Warm up with steaming spiced Finnish berry glögi studded with almonds and raisins beside trays of crisp piparkakku gingerbread.',
        'Gather around the crackling birch-log firepit to thaw cold fingers while snow drifts gently over the red awning.'),
      story('roosevelt_cottage', 'Roosevelt Cottage (1950)', 352, 584,
        'Built in a single week for Eleanor Roosevelt\'s historic 1950 visit, this humble log cabin sparked the growth of Santa Claus Village.',
        'It still stands proudly along the Arctic Circle, welcoming travelers from every continent just steps from the Posti booth.'),
      story('arctic_circle_line', 'Arctic Circle 66°32\'35" N', 448, 550,
        'You are standing on the legendary latitude line marking the southern limit of the polar night and the midnight sun.',
        'Check the multi-arrow distance signpost pointing across oceans toward Helsinki, Tokyo, London, and the North Pole.'),
      story('glowing_ice_reindeer', 'Glowing Ice Reindeer', 514, 584,
        'Carved from crystal-clear Lapland river ice, this luminous reindeer sculpture captures the pale cyan shimmer of polar twilight.',
        'Reindeer have roamed Finnish Lapland for millennia, outnumbering human residents in the snowy northern fells.'),
      story('christmas_tree', 'Giant Rovaniemi Christmas Tree', 632, 622,
        'Towering above the heart of Santa Square, this snow-laden Lapland spruce glows with golden garlands, crimson baubles, and a bright star.',
        'Travelers snap holiday memories beside its piled gifts and the ornate red-and-gold photo sleigh waiting nearby.'),
      story('santa_claus_office', 'Santa Claus Office', 632, 466,
        'Beneath its iconic steep conical roof rises the official chamber where Santa greets guests from around the world every single day of the year.',
        'A giant wooden pendulum inside regulates time so Christmas Eve lasts just long enough for every chimney on Earth.'),
      story('lapland_craft', 'Arctic Ice Bar & Lapland Crafts', 782, 602,
        'Admire hand-carved birchwood kuksa drinking cups, woven Sámi textiles, and frosty goblets served inside the shimmering Arctic Ice Bar.',
        'Traditional Lapland craftwork celebrates warmth, resilience, and deep respect for the subarctic forest.'),
      story('glass_igloo_village', 'Glass Igloo Village', 840, 464,
        'Heated geodesic glass domes let sleepers gaze straight up at swirling emerald aurora curtains from the comfort of cozy fur blankets.',
        'Clear winter skies above Rovaniemi average roughly 150 aurora nights every single year.'),
      story('sami_kota', 'Sámi Kota Hearth', 980, 482,
        'Inspired by the traditional conical tents of the indigenous Sámi people, the timber kota centers around a warm open hearth.',
        'Sit on reindeer pelts inside to hear stories of the northern fells, jojk songs, and winter herding routes.'),
      story('husky_park', 'Husky Park & Sled Dogs', 1188, 540,
        'Eager Siberian and Alaskan huskies thrive in crisp subzero temperatures, ready to sprint across frozen taiga trails.',
        'Listen to their excited chorus before harnesses click tight and runners hiss across fresh powder snow.'),
      story('aurora_pond', 'Aurora Reflection Pond', 1026, 658,
        'Framed by glowing Finnish lumilyhty snowball lanterns, this frozen pond mirrors emerald and violet ribbons dancing across the sky.',
        'Look up as Santa\'s articulated sleigh and Rudolph soar past the shimmering northern horizon.'),
      story('ounasvaara_aurora', 'Ounasvaara Ski Jump & Aurora', 1192, 652,
        'Across the snowy horizon rises Ounasvaara Hill, Rovaniemi\'s famed winter sports peak overlooking the Kemijoki and Ounasjoki rivers.',
        'When solar winds brush Earth\'s upper atmosphere, northern lights ripple like glowing silk curtains above the pines.')
    ],
    // 72 lively MOVING winter NPCs (0 static statues!) strictly inside walkableZones,
    // clear of all colliders, and strictly north of the Sleigh-Bus boulevard (y <= 660)
    npcSpawns: guests({
      elf_market: [
        [92, 636, null, [[146, 636]]],
        [138, 608, null, [[210, 608]]],
        [172, 618, null, [[172, 584]]],
        [206, 612, null, [[296, 612]]],
        [316, 604, 'photographer', [[364, 604]]],
        [86, 614, null, [[192, 614]]],
        [154, 604, null, [[192, 594]]],
        [278, 602, null, [[340, 602]]],
        [374, 608, null, [[374, 632]]],
        [96, 588, null, [[162, 588]]],
        [136, 594, null, [[188, 594]]],
        [182, 590, 'photographer', [[242, 590]]],
        [226, 592, null, [[284, 592]]],
        [262, 588, null, [[322, 588]]],
        [312, 592, null, [[368, 592]]],
        [356, 590, null, [[356, 618]]],
        [102, 634, null, [[168, 634]]],
        [248, 626, null, [[248, 594]]],
        [248, 646, null, [[248, 620]]],
        [334, 644, null, [[334, 608]]],
        [96, 656, null, [[96, 612]]],
        [186, 656, null, [[186, 642]]],
        [254, 658, null, [[254, 634]]],
        [318, 656, null, [[334, 628]]]
      ],
      square_north: [
        [408, 498, null, [[474, 498]]],
        [486, 504, null, [[538, 504]]],
        [496, 520, 'photographer', [[548, 520]]],
        [592, 464, null, [[654, 464]]],
        [632, 468, 'photographer', [[684, 468]]],
        [676, 466, null, [[616, 466]]],
        [746, 476, null, [[824, 476]]],
        [798, 498, null, [[742, 498]]],
        [422, 502, null, [[478, 502]]],
        [506, 512, null, [[562, 512]]],
        [604, 468, null, [[696, 468]]],
        [726, 540, null, [[726, 506]]]
      ],
      square_center: [
        [418, 558, 'photographer', [[476, 558]]],
        [472, 562, null, [[428, 562]]],
        [548, 552, null, [[548, 594]]],
        [578, 582, null, [[578, 548]]],
        [720, 560, 'photographer', [[720, 600]]],
        [716, 588, null, [[716, 546]]],
        [768, 602, null, [[814, 602]]],
        [818, 602, null, [[764, 602]]],
        [860, 582, null, [[860, 610]]],
        [424, 622, null, [[524, 622]]],
        [528, 636, null, [[586, 636]]],
        [604, 642, null, [[662, 642]]],
        [658, 636, 'photographer', [[602, 636]]],
        [696, 636, null, [[720, 636]]],
        [792, 636, null, [[818, 636]]],
        [508, 658, null, [[488, 624]]],
        [406, 654, null, [[406, 626]]],
        [762, 656, null, [[814, 656]]]
      ],
      kota_north: [
        [940, 476, null, [[1016, 476]]],
        [966, 488, 'photographer', [[1028, 488]]],
        [1018, 484, null, [[962, 484]]],
        [1078, 476, null, [[1174, 476]]],
        [1138, 486, null, [[1084, 486]]],
        [1184, 502, null, [[1142, 486]]]
      ],
      husky_east: [
        [1174, 536, null, [[1174, 580]]],
        [1216, 594, 'photographer', [[1216, 626]]],
        [1174, 586, null, [[1174, 610]]],
        [1202, 656, null, [[1162, 656]]],
        [1182, 646, null, [[1204, 646]]],
        [1202, 622, null, [[1202, 654]]]
      ],
      pond_south: [
        [918, 658, null, [[998, 658]]],
        [978, 648, 'photographer', [[1000, 648]]],
        [1054, 654, null, [[1072, 654]]],
        [1112, 638, null, [[1144, 638]]],
        [1132, 658, null, [[1112, 658]]],
        [912, 644, null, [[942, 644]]]
      ]
    }, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]),
    effects: {
      outline: palette.outline,
      beacons: [
        { x: 632, y: 478, speed: 1.5, phase: 0.2, coreSize: 2, glowSize: 7 },
        { x: 514, y: 516, speed: 1.7, phase: 1.1, coreSize: 2, glowSize: 6 }
      ],
      flickerLights: [
        { x: 75, y: 527, color: '#ffd87a', size: 3, speed: 2.5, phase: 0.3 },
        { x: 238, y: 534, color: '#ffd87a', size: 3, speed: 2.3, phase: 0.9 },
        { x: 352, y: 536, color: '#ffd87a', size: 3, speed: 2.1, phase: 1.4 },
        { x: 294, y: 632, color: '#ff8a3d', size: 7, speed: 4.3, phase: 0.5 },
        { x: 62, y: 595, color: '#ffca6b', size: 4, speed: 3.1, phase: 0.7 },
        { x: 268, y: 422, color: '#ffd87a', size: 4, speed: 2.2, phase: 1.1 },
        { x: 216, y: 596, color: '#ffd87a', size: 4, speed: 2.0, phase: 1.8 },
        { x: 560, y: 416, color: '#ffd87a', size: 4, speed: 2.3, phase: 0.4 },
        { x: 718, y: 416, color: '#ffd87a', size: 4, speed: 2.4, phase: 2.0 },
        { x: 782, y: 532, color: '#ffca6b', size: 5, speed: 2.6, phase: 1.5 },
        { x: 866, y: 633, color: '#ffca6b', size: 4, speed: 3.2, phase: 2.2 },
        { x: 946, y: 499, color: '#ffca6b', size: 4, speed: 3.0, phase: 0.8 },
        { x: 1046, y: 418, color: '#ffd87a', size: 4, speed: 2.2, phase: 1.2 },
        { x: 1156, y: 497, color: '#ffca6b', size: 4, speed: 3.3, phase: 2.6 },
        { x: 956, y: 635, color: '#ffca6b', size: 4, speed: 2.9, phase: 1.0 },
        { x: 1096, y: 635, color: '#ffca6b', size: 4, speed: 3.1, phase: 2.4 },
        { x: 1236, y: 590, color: '#ffd87a', size: 4, speed: 2.3, phase: 0.6 },
        { x: 1216, y: 534, color: '#ffd87a', size: 4, speed: 2.5, phase: 1.3 },
        { x: 540, y: 616, color: '#ffd87a', size: 3, speed: 2.2, phase: 0.9 },
        { x: 1088, y: 616, color: '#ffd87a', size: 3, speed: 2.4, phase: 2.1 },
        { x: 194, y: 608, color: '#ffbe55', size: 3, speed: 3.4, phase: 0.4 },
        { x: 842, y: 600, color: '#ffbe55', size: 3, speed: 3.6, phase: 1.7 }
      ]
    }
  };

  PC.registerWorld('rovaniemi', {
    config,
    theme: { '--ui-accent': '#6ef2c4' }
  });
})(window);

(function(PC){
  'use strict';
  const world=PC.Worlds['rovaniemi'], cfg=world.config;
  const {path,route,rect:r,oval:o,line:l,shade,lamp,tree,awning,rng}=PC.Craft;
  cfg.ski=[[458,465],[459,402],[459,367],[428,338],[370,324],[328,340],[296,356]];
  route(cfg,'Aurora trail',cfg.ski,19,5);
  Object.assign(cfg.landmarks.find(a=>a.id==='glass_igloo_village'),{x:304,y:353});
  Object.assign(cfg.landmarks.find(a=>a.id==='ounasvaara_aurora'),{x:414,y:334});
  const mail=[[194,492],[252,497],[376,495],[422,534],[434,589],[538,609],[547,633]];
  route(cfg,'Posti delivery run',mail,14,2);

})(window.PixelCity);
