/* Paris Grand Axial Vista at golden-hour sunset: looking straight down the
   manicured Champ de Mars parterre gardens and cobbled Champs-Elysees boulevard
   toward a colossal centered Eiffel Tower, flanked by Montmartre & Sacre-Coeur,
   Arc de Triomphe, stepped Haussmann facades, Palais du Louvre & Glass Pyramid,
   and Notre-Dame Cathedral.
   0-220    Golden-hour rose-amber sunset sky | Montmartre & Sacre-Coeur | Invalides dome
   150-424  Arc de Triomphe | Stepped Haussmann facades | Colossal Eiffel Tower | Louvre | Notre-Dame
   424-496  Cobbled Champs-Elysees boulevard | Crosswalks | Live sightseeing buses & classic cars
   496-720  Champ de Mars Parterre Gardens | Reflecting Fountain | Cafe Terraces | Trocadero Esplanade */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const { zone, story, guests } = PC.WorldLayout;

  const palette = {
    outline: '#1c1724',
    lampGlow: '#ffd670',
    light: '#fff3d6',
    shade: '#4a586e',
    stone: '#e8dcc6',
    stucco: '#f5ebd6',
    roof: '#4a586e',
    copper: '#3f8578',
    paving: '#bfb4a2',
    tile: '#dcd2c0',
    grout: '#7d7369',
    glass: '#252638',
    leaves: ['#253d2c', '#3c613f', '#608c4f', '#9cb55c', '#e6c56c'],
    flowers: ['#2d4a35', '#4c754d', '#d94c5b', '#f2a2a8', '#ffd670']
  };

  // Connected walkways wrapping cleanly around the two parterre lawns
  // (x=175..445 & 835..1105, y=542..614) and the reflecting fountain (x=548..732, y=518..568).
  const walkableZones = [
    zone('champs_north', 'Champs-Elysees Promenade', 16, 498, 1248, 18),
    zone('upper_left_walk', 'Avenue des Champs-Elysees', 16, 498, 528, 42),
    zone('upper_right_walk', 'Tuileries Boulevard Walk', 736, 498, 528, 42),
    zone('left_terrace', 'Cafe de Flore Terrace', 16, 500, 154, 210),
    zone('right_terrace', 'Galerie & Patisserie Terrace', 1110, 500, 154, 210),
    zone('west_garden_lane', 'Champ de Mars West Allee', 450, 500, 94, 210),
    zone('east_garden_lane', 'Champ de Mars East Allee', 736, 500, 94, 210),
    zone('center_axis', 'Champ de Mars Grand Axis', 450, 572, 380, 138),
    zone('trocadero_esplanade', 'Trocadero Sandstone Esplanade', 16, 618, 1248, 92)
  ];

  const config = {
    width: 1280,
    height: 720,
    zoomLevels: [1, 1.5, 2, 3],
    defaultZoomIndex: 0,
    defaultZoneName: 'Champ de Mars, Paris',
    palette,
    spawn: { x: 640, y: 650, dir: 'down' },
    perspective: { minY: 496, maxY: 708, minScale: 0.78, maxScale: 1.12 },
    extraSkins: [
      // Montmartre beret artist (crimson beret, charcoal smock, golden scarf)
      {
        hair: '#241c1a', hairHi: '#4a3832', skin: '#f2ccb0',
        shirt: '#32384a', shirtHi: '#4f5770', shirtShade: '#1f2330',
        accent: '#d9534f', pack: '#8c5e3c', pants: '#262936', boots: '#1c1724', hat: '#a82834'
      },
      // Parisian trench-coat stroller (camel gabardine coat, burgundy scarf)
      {
        hair: '#4a3324', hairHi: '#73513a', skin: '#edd0b6',
        shirt: '#c9a679', shirtHi: '#e3c498', shirtShade: '#94744e',
        accent: '#8f2938', pack: '#593b2a', pants: '#363b4a', boots: '#2b1e19', hat: null
      },
      // Breton mariniere stroller (cream & navy striped top, navy beret)
      {
        hair: '#1f1b24', hairHi: '#3d3547', skin: '#f0c7a8',
        shirt: '#ece4d4', shirtHi: '#fff8eb', shirtShade: '#b8b0a2',
        accent: '#233659', pack: '#c4864b', pants: '#233659', boots: '#4a2e25', hat: '#233659'
      }
    ],
    walkableZones,
    colliders: [],
    foregroundProps: [],
    regions: [
      { tag: 'building', rect: [0, 145, 1280, 280] },
      { tag: 'road', rect: [0, 424, 1280, 72] },
      { tag: 'water', rect: [548, 518, 184, 50] },
      { tag: 'garden', rect: [175, 542, 270, 72] },
      { tag: 'garden', rect: [835, 542, 270, 72] },
      ...walkableZones.map(z => ({ tag: 'plaza', polygon: z.polygon }))
    ],
    placements: [
      // Outer boulevard framing plane trees & lamps
      ['chestnutTree', 34, 528],
      ['parisLamp', 154, 526],

      ['parisLamp', 462, 524],
      ['parisLamp', 818, 524],
      ['bouquiniste', 1002, 536],
      ['parisLamp', 1126, 526],
      ['morrisColumn', 1132, 536],
      ['chestnutTree', 1246, 528],
      // Left & right cafe terraces + central garden allees
      ['metro', 84, 568],
      ['wallaceFountain', 476, 560],
      ['wallaceFountain', 804, 560],
      ['cafeTable', 1182, 576],
      ['parisLamp', 516, 600],
      ['bench', 578, 598],
      ['bench', 702, 598],
      ['parisLamp', 764, 600],
      ['cafeTable', 64, 626],
      ['morrisColumn', 150, 620],
      ['bouquiniste', 1216, 628],
      // South parterre & Trocadero sandstone esplanade
      ['bench', 272, 636],
      ['bench', 1008, 636],
      ['bistro', 78, 698],
      ['cafeTable', 356, 700],
      ['parisLamp', 462, 696],
      ['bench', 560, 700],
      ['bench', 720, 700],
      ['parisLamp', 818, 696],
      ['chestnutTree', 924, 700],
      ['cafeTable', 1062, 694],
      ['patisserie', 1202, 698]
    ],
    landmarks: [
      story('cafe_de_flore', 'Cafe de Flore & Haussmann Facades', 92, 514,
        'Stepped cream-limestone Haussmann facades with slate Mansard roofs and crimson striped awnings frame the western Champs-Elysees.',
        'At golden hour, warm brass sconces glow beneath wrought-iron balconies as espresso and laughter drift across the terrace.'),
      story('arc_de_triomphe', 'Arc de Triomphe & Etoile Avenue', 198, 512,
        'Rising at the crown of the converging western avenue, the monumental Arc de Triomphe honors France\'s historic victories since 1836.',
        'Twelve grand boulevards radiate from Place Charles de Gaulle while the Eternal Flame burns steadily beneath its coffered vault.'),
      story('sacre_coeur', 'Montmartre & Sacre-Coeur Basilica', 358, 514,
        'High atop the northern hill of Montmartre, the pearly travertine domes of Sacre-Coeur glow against the rose-amber Parisian sunset.',
        'Just below its winding stairs, the crimson sails of the Moulin Rouge still watch over the storied hillside quarter of painters.'),
      story('metro_guimard', 'Guimard Art Nouveau Metro', 88, 592,
        'Designed by Hector Guimard for the 1900 Exposition Universelle, sinuous verdigris cast-iron stems hold glowing amber lily-bud globes.',
        'Each botanical arch marks a stairway down beneath the Haussmann boulevards into the historic Paris Metro network.'),
      story('bistro_kiosk', 'Parisian Bistro & Creperie', 146, 678,
        'Savory buckwheat galettes, buttered sugar crepes, and steaming cafe au lait drift from beneath this crimson-striped terrace bistro.',
        'Parisians pause here between evening strolls along the Trocadero esplanade as streetlamps flicker to life.'),
      story('parterre_gardens', 'Champ de Mars Parterre Gardens', 310, 654,
        'Clipped emerald boxwood hedges, manicured lawns, and ribbons of crimson tulips and blush roses trace formal French garden geometry.',
        'Pale gravel walkways frame the parterres, drawing every gaze straight toward the monumental iron silhouette of the Eiffel Tower.'),
      story('eiffel_tower', 'La Tour Eiffel & Reflecting Basin', 640, 400,
        'Soaring 330 meters directly along the grand axial vista, Gustave Eiffel\'s 1889 wrought-iron masterpiece anchors all of Paris.',
        'The first two viewing decks stand 57 and 115 meters above the ground. Look through the iron arch toward the boats on the Seine.'),
      story('champs_boulevard', 'Avenue des Champs-Elysees', 551, 466,
        'Granite paves cobblestones and crisp white crosswalks carry vintage red sightseeing buses, classic taxis, and Citroens across the grand axis.',
        'Clipped Parisian plane trees and ornate cast-iron reverbre streetlamps line the lively multi-lane avenue in golden twilight.'),
      story('wallace_fountain', 'Fontaine Wallace & East Allee', 774, 566,
        'Cast in dark bottle-green iron since 1872, four sculpted caryatids support a domed canopy offering cool fresh drinking water to passersby.',
        'Standing beside the east Champ de Mars allee, it remains one of Paris\'s most beloved pieces of Belle Epoque street architecture.'),
      story('louvre_pyramid', 'Palais du Louvre & Glass Pyramid', 912, 514,
        'Framed by the Renaissance limestone pavilions of the royal Louvre Palace, I. M. Pei\'s glass-and-steel pyramid shimmers in Cour Napoleon.',
        'As sunset deepens, warm amber gallery light glows from within its diamond facets beside the turquoise courtyard pools.'),
      story('notre_dame', 'Cathedrale Notre-Dame de Paris', 1166, 516,
        'Twin flat-topped Gothic bell towers, flying buttresses, and a soaring central fleche spire rise majestically along the eastern avenue.',
        'Between its carved limestone portals and Gallery of Kings, the stained-glass Rose Window glows like a jewel box at dusk.'),
      story('patisserie_kiosk', 'Artisan Patisserie & Bouquinistes', 1128, 668,
        'Golden croissants, crisp country baguettes, and pastel macarons gleam inside the verdigris patisserie beside dark-green bouquiniste bookstalls.',
        'Vintage posters, antique prints, and Colonne Morris theatre bills bring timeless Parisian street culture to the eastern terrace.')
    ],
    npcSpawns: guests({
      champs_walk: [
        [68, 508, null, [[132, 508]]],
        [176, 508, 'photographer'],
        [226, 508, null, [[340, 508]]],
        [386, 508],
        [428, 508, null, [[518, 508]]],
        [566, 507, 'photographer'],
        [612, 507, null, [[676, 507]]],
        [710, 507],
        [764, 508, null, [[862, 508]]],
        [892, 508, 'photographer'],
        [944, 508, null, [[1046, 508]]],
        [1086, 508],
        [1160, 508, null, [[1222, 508]]],
        [274, 514, null, [[389, 514]]],
        [841, 525, null, [[922, 525]]]
      ],
      left_terrace: [
        [28, 558, null, [[28, 636]]],
        [134, 552, null, [[134, 594]]],
        [46, 594],
        [114, 592, 'busker'],
        [28, 654],
        [106, 636, null, [[106, 666]]],
        [152, 650, null, [[210, 650]]]
      ],
      garden_lanes: [
        [516, 528, null, [[516, 578]]],
        [496, 556],
        [530, 566, 'photographer'],
        [478, 586, null, [[478, 644]]],
        [514, 622],
        [752, 528, null, [[752, 578]]],
        [780, 544],
        [754, 564, 'photographer'],
        [802, 592, null, [[802, 646]]],
        [768, 624]
      ],
      center_axis: [
        [618, 584],
        [662, 584, 'photographer'],
        [550, 616, null, [[616, 616]]],
        [666, 616, null, [[732, 616]]],
        [588, 638],
        [688, 638, 'busker'],
        [526, 656, null, [[610, 656]]],
        [670, 656, null, [[756, 656]]],
        [604, 676],
        [640, 682, 'photographer'],
        [676, 676]
      ],
      right_terrace: [
        [1138, 562, null, [[1138, 636]]],
        [1234, 568],
        [1174, 604, 'busker'],
        [1132, 654],
        [1234, 656],
        [1156, 642, null, [[1156, 668]]]
      ],
      trocadero_esplanade: [
        [192, 634, null, [[238, 634]]],
        [232, 664, null, [[326, 664]]],
        [314, 636],
        [384, 644, null, [[446, 644]]],
        [406, 678],
        [264, 688, null, [[330, 688]]],
        [496, 684],
        [784, 684],
        [846, 644, null, [[924, 644]]],
        [882, 676],
        [952, 664, null, [[1036, 664]]],
        [960, 636],
        [1054, 646, null, [[1118, 646]]],
        [198, 678, 'photographer']
      ]
    }, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]),
    birds: [0, 1, 2, 3, 4].map(i => ({
      x: 220 + i * 74,
      y: 62 + (i % 3) * 16,
      speed: 11 + (i % 3) * 2,
      amp: 4,
      phase: i * 1.3
    })),
    effects: {
      outline: palette.outline,
      crowdStreams: [
        { minX: 20, maxX: 432, baseY: 428, spreadY: 2, count: 16, scale: 'small', layer: 'behind' },
        { minX: 848, maxX: 1260, baseY: 428, spreadY: 2, count: 16, scale: 'small', layer: 'behind' }
      ],
      beacons: [
        { x: 640, y: 18, speed: 1.9, phase: 0.3, coreSize: 2, glowSize: 9 },
        { x: 1162, y: 124, speed: 1.3, phase: 1.2, coreSize: 2, glowSize: 6 }
      ],
      flickerLights: [
        { x: 154, y: 474, color: '#ffd670', size: 4, speed: 2.2, phase: 0.2 },
        { x: 462, y: 472, color: '#ffd670', size: 4, speed: 2.1, phase: 0.8 },
        { x: 818, y: 472, color: '#ffd670', size: 4, speed: 2.4, phase: 1.9 },
        { x: 1126, y: 474, color: '#ffd670', size: 4, speed: 2.0, phase: 2.6 },
        { x: 516, y: 548, color: '#ffd670', size: 4, speed: 2.3, phase: 1.1 },
        { x: 764, y: 548, color: '#ffd670', size: 4, speed: 2.5, phase: 0.5 },
        { x: 70, y: 506, color: '#ffae52', size: 4, speed: 2.8, phase: 0.4 },
        { x: 98, y: 506, color: '#ffae52', size: 4, speed: 2.8, phase: 1.8 },
        { x: 78, y: 652, color: '#ffbe66', size: 5, speed: 2.5, phase: 1.3 },
        { x: 1202, y: 652, color: '#ffe08a', size: 5, speed: 2.4, phase: 2.1 }
      ]
    }
  };



  // Two levels above the traffic cutting, and a path through the autumn orchard.
  PC.Craft.route(config,'Passerelle',[[501,516],[569,443],[638,400]],34,5);
  PC.Craft.route(config,'Cour Eiffel',[[638,400],[693,424],[749,466],[777,512]],26,3);
  PC.Craft.route(config,'Jardin des Peintres',[[140,538],[239,561],[348,601],[442,653]],32,7);
  PC.Craft.route(config,'Ascent',[[616,408],[641,386],[667,391]],16,3);


  PC.registerWorld('paris', {
    config,
    // Half-width of the outside chord, shared by the trusses and twinkle lights.
    // The crown and the three landings sit 390, 327, 136 and 67 px above the feet.
    eiffelRadius(y) {
      if (y < 272) return 5 + 3 * (y-80)/192 + 18 * Math.pow((y-80)/192, 2.65);
      if (y < 341) return 26 + (y-272) * (0.24 + 0.00072 * (y-272));
      return 46 + (y-341) * (0.38 + 0.00173 * (y-341));
    },
    theme: { '--ui-accent': '#ffd670' }
  });
})(window);
