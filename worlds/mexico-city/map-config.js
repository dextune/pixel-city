/* A sunset view assembled from Reforma, Alameda Central and the Zocalo.
   0–186   Reforma skyline | Torre Latinoamericana | volcanic ridge
   186–437 Revolution & Alameda | Bellas Artes | cathedral, palace & ruins
   437–487 buses and taxis | pedestrian crossings | historic center
   487–719 flower market & Metro | flag plaza | food stalls and musicians */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const { zone, story, guests } = PC.WorldLayout;
  const palette = {
    outline: '#392538', lampGlow: '#ffe3a2', light: '#ffe4ad', shade: '#80506a',
    stone: '#dfa178', stucco: '#ffcd8e', roof: '#b24a40', copper: '#569792',
    paving: '#dfad8b', tile: '#e9ba91', grout: '#c68e78', glass: '#493550',
    leaves: ['#29283a', '#26444a', '#39625b', '#71834f', '#acb960'],
    flowers: ['#44264a', '#633673', '#9953a5', '#d57dc4', '#ffb3da']
  };
  const walkableZones = [
    zone('alameda', 'Alameda market', 12, 490, 260, 218),
    zone('metro', 'Metro entrance', 272, 490, 186, 218),
    zone('zocalo', 'Plaza de la Constitucion', 458, 490, 509, 218),
    zone('portales', 'The arcades', 967, 490, 301, 218)
  ];
  const config = {
    width: 1280, height: 720, zoomLevels: [1, 1.5, 2, 3], defaultZoneName: 'Zocalo',
    palette, spawn: { x: 648, y: 615, dir: 'down' },
    perspective: { minY: 490, maxY: 710, minScale: 0.84, maxScale: 1.14 },
    extraSkins: [
      { hair: '#432631', hairHi: '#864934', skin: '#cf895f', shirt: '#c93759', shirtHi: '#ff8864',
        shirtShade: '#852746', accent: '#fff3b0', pack: '#784235', pants: '#3f374c', boots: '#573240', hat: '#eac473' },
      { hair: '#311e27', hairHi: '#563043', skin: '#cb8456', shirt: '#187c76', shirtHi: '#6cc491',
        shirtShade: '#314a55', accent: '#fed45e', pack: '#c25a3e', pants: '#743442', boots: '#47253b', hat: null }
    ],
    walkableZones, colliders: [], foregroundProps: [],
    regions: [
      { tag: 'building', rect: [0, 184, 285, 245] },
      { tag: 'building', rect: [292, 232, 261, 185] },
      { tag: 'building', rect: [570, 168, 349, 254] },
      { tag: 'building', rect: [924, 277, 356, 142] },
      { tag: 'road', rect: [0, 437, 1280, 50] },
      ...walkableZones.map(z => ({ tag: 'plaza', polygon: z.polygon }))
    ],
    placements: [
      ['jacaranda', 34, 560], ['flowers', 116, 545], ['alamedaEntrance', 203, 545], ['lamp', 262, 516],
      ['metro', 361, 542], ['lamp', 459, 516], ['bench', 511, 529], ['planter', 562, 529],
      ['flag', 882, 555], ['planter', 789, 529], ['lamp', 962, 516],
      ['tacos', 1040, 540], ['sweets', 1129, 540], ['jacaranda', 1240, 556],
      ['planter', 70, 643], ['bench', 131, 634], ['lamp', 214, 657], ['jacaranda', 309, 713],
      ['planter', 414, 688], ['bench', 496, 691], ['lamp', 547, 701],
      ['lamp', 766, 701], ['bench', 821, 691], ['jacaranda', 948, 716],
      ['lamp', 1100, 690], ['bench', 1185, 656], ['planter', 1241, 657]
    ],
    landmarks: [
      story('angel', 'Angel of Independence', 63, 579,
        'Look west for the gold wings over Reforma. The avenue slips between towers of glass.',
        'In the flower market, the brass players are warming up. Their first notes carry across the square.'),
      story('revolution', 'Monument to the Revolution', 196, 570,
        'Four enormous arches carry a copper dome. They started out as part of a planned legislative palace.',
        'At sunset the crown picks up the last orange light. Find it between the trees and the skyscrapers.'),
      story('metro', 'Metro Zocalo', 355, 567,
        'Orange marks the way underground. Each station has its own little picture as well as a name.',
        'A flower seller ties up the last bundle of the day. It has a long ride home.'),
      story('art', 'Palacio de Bellas Artes', 414, 424,
        'The tiled dome shifts from the color of a lemon to burnt orange at the rim.',
        'Inside, a huge glass curtain shows the two volcanoes on the horizon. Can you find both peaks here?'),
      story('tower', 'Torre Latinoamericana', 582, 504,
        'The narrow antenna rises above a staircase of glass. From the observation deck the city fills the valley.',
        'Watch the red light at the very top. It blinks long after the office windows go dark.'),
      story('cathedral', 'Metropolitan Cathedral', 727, 424,
        'Two bell towers frame the facade on the north side of the square. The dome sits farther back.',
        'The last visitors linger on the steps as the shadows reach across the stone.'),
      story('plaza', 'The Zocalo', 662, 667,
        'The formal name is Plaza de la Constitucion. A pedestal once stood here and gave the square its nickname.',
        'Follow the bands of stone to the center. This evening a circle has opened up for the dancers.'),
      story('flag', 'The flagpole', 883, 580,
        'The wind catches the flag high above the plaza. The eagle in the middle perches on a prickly pear.',
        'The green edge stays close to the mast while the red edge curls in the wind.'),
      story('palace', 'National Palace', 1051, 424,
        'A long red facade lines the east side of the Zocalo. Look for the balcony over the main entrance.',
        'The courtyards behind those windows hold murals by Diego Rivera.'),
      story('temple', 'Templo Mayor', 1188, 399,
        'Beyond the stalls are the exposed steps of the sacred precinct of Tenochtitlan.',
        'Successive temples were built over earlier ones. The stepped layers tell the story in stone.'),
      story('music', 'Plaza musicians', 1050, 667,
        'A violin sets the pitch. A deep note from the guitarron turns the conversations into a hush.',
        'Stay for the end of the song. Someone by the taco stand already has a request.'),
      story('park', 'Alameda Central', 270, 644,
        'Purple jacaranda blossoms have settled on the paths. From here the canopy looks almost like a cloud.',
        'The park takes its name from the poplars once planted along its paths.')
    ],
    npcSpawns: guests({
      market: [[82, 552, null, null, 'up'], [124, 564], [174, 556], [211, 557, null, null, 'up'],
        [248, 544, 'photographer'], [64, 612, null, [[216, 610]]], [135, 601], [147, 598, 'umbrella'],
        [199, 592, null, [[31, 597]]], [226, 621, null, [[294, 596]]], [97, 669, null, [[245, 680]]]],
      commute: [[311, 542], [337, 555], [319, 566], [305, 574], [289, 582], [410, 552, null, [[568, 579]]],
        [351, 603, null, [[489, 596], [501, 615]]], [447, 509, 'photographer'], [511, 544], [556, 561],
        [283, 617, null, [[355, 634]]], [362, 664, 'umbrella'], [407, 638, null, [[566, 661]]]],
      plaza: [[603, 501, 'photographer'], [635, 525, null, [[745, 536]]], [677, 518], [726, 511],
        [744, 551, null, [[593, 570]]], [804, 549], [853, 566], [904, 568, 'photographer'],
        [913, 501, null, [[816, 510]]], [569, 627, null, [[731, 644]]], [729, 588, null, [[858, 616]]],
        [588, 602, 'busker'], [690, 588], [772, 628], [857, 647, null, [[695, 658]]], [748, 680]],
      evening: [[984, 531], [1019, 554], [1041, 554, null, null, 'up'], [1105, 556], [1136, 559],
        [1199, 548, 'photographer'], [1246, 585, null, [[1076, 597]]], [979, 590, null, [[1151, 588]]],
        [1217, 626], [1162, 610], [992, 667, 'photographer'], [1061, 677], [1024, 673], [1076, 674],
        [900, 673, null, [[993, 665]]], [1137, 690, null, [[1241, 693]]]]
    }, [9, 4, 10, 2, 6, 9, 1, 5, 10, 8, 7]),
    birds: [0, 1, 2, 3, 4].map(i => ({ x: 514 + i * 21, y: 60 + (i % 3) * 7, speed: 17 + i, amp: 5, phase: i })),
    effects: {
      outline: palette.outline,
      pathVehicles: [
        { points: [[-50, 452], [1330, 452]], style: 'bus', reverse: true, color: '#c22e48',
          roofHighlight: '#ffad73', lowerShade: '#76223d', badgeLetter: 'R', count: 3 },
        { points: [[-50, 452], [1330, 452]], style: 'taxi', reverse: true, colors: ['#f27c9f', '#efbd75', '#599895'],
          count: 3 },
        { points: [[-50, 473], [1330, 473]], style: 'taxi', count: 6,
          colors: ['#e25785', '#ebdfca', '#5eb6b0', '#ee9140', '#d54d63'] }
      ],
      crowdStreams: [{ minX: 0, maxX: 1280, baseY: 425, spreadY: 6, count: 54, layer: 'behind', scale: 'medium' }],
      beacons: [{ x: 345, y: 22, speed: 3.4, phase: 1 }],
      plane: { x: 838, y: 26, speed: 32, dir: 1, tailCol: '#ad4754', stripeCol: '#493550' }
    }
  };


  PC.Craft.route(config,'Cruce del Zocalo',[[646,503],[646,424]],31);
  PC.Craft.route(config,'Paseo de la Catedral',[[338,424],[530,424],[646,424],[727,424],[845,424]],13,9);
  PC.Craft.route(config,'Templo Mayor',[[845,424],[1032,424],[1146,424],[1192,395]],14,4);
  PC.Craft.route(config,'Alameda Central',[[337,554],[246,600],[120,667],[49,689]],25,4);

  // The two streams stop at opposite kerbs. The crossing signal uses the same clock.
  for(const lane of config.effects.pathVehicles){
    lane.stopWindow=[.45,.55];
    lane.stopAt=lane.reverse ? .454 : .462;
    lane.duration=48;
    lane.phaseOffset=(lane.reverse&&lane.style==='taxi'?1/6:0)+.05;
  }


  PC.registerWorld('mexico-city', { config, theme: { '--ui-accent': '#ffbb63' } });
})(window);
