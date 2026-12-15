/* Rio de Janeiro at tropical Carioca sunset & Carnival twilight, looking across
   Copacabana Beach and Guanabara Bay toward Corcovado (Christ the Redeemer),
   Santa Teresa, Arcos da Lapa, Copacabana Palace, and Sugarloaf Mountain.
   0-195    Tropical sunset sky | Christ the Redeemer on Corcovado | Sugarloaf & Bondinho wire
   195-355  Tijuca rainforest | Santa Teresa & Selaron | Arcos da Lapa | Copacabana skyline
   355-505  Guanabara Bay & Atlantic surf | Golden Copacabana beach | Umbrellas & footvolley
   505-719  Copacabana wave calcadao | Lapa Samba Plaza | Arpoador Pier | Ipanema Sunset Deck */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const { zone, story, guests } = PC.WorldLayout;

  const palette = {
    outline: '#1a1d2b',
    lampGlow: '#ffe07a',
    light: '#fff6dc',
    shade: '#455373',
    stone: '#dfd1b8',
    stucco: '#f5e8d0',
    roof: '#cc5b3e',
    copper: '#1e9c89',
    paving: '#ebe4d5',
    tile: '#f7f2e8',
    grout: '#8c857a',
    glass: '#24344d',
    leaves: ['#184231', '#226344', '#378756', '#64ab5c', '#a8c962'],
    flowers: ['#c92a58', '#eb5367', '#f58c42', '#ffd24c', '#fff29c']
  };

  const walkableZones = [
    zone('lapa', 'Lapa Samba Plaza', 14, 536, 420, 170),
    zone('copacabana', 'Copacabana Wave Promenade', 430, 524, 470, 182),
    zone('pier', 'Arpoador Beach Pier', 588, 456, 84, 76),
    zone('ipanema', 'Ipanema Sunset Deck', 896, 534, 370, 172)
  ];

  const config = {
    width: 1280,
    height: 720,
    zoomLevels: [1],
    defaultZoomIndex: 0,
    defaultZoneName: 'Copacabana Wave Promenade, Rio de Janeiro',
    palette,
    spawn: { x: 630, y: 616, dir: 'down' },
    perspective: { minY: 454, maxY: 704, minScale: 0.76, maxScale: 1.12 },
    extraSkins: [
      {
        hair: '#241a18', hairHi: '#4f3832', skin: '#c98863',
        shirt: '#f2c84b', shirtHi: '#ffe88a', shirtShade: '#c79628',
        accent: '#1f8f4e', pack: '#25528a', pants: '#f5efe1', boots: '#5c3c28', hat: '#f5e8d0'
      },
      {
        hair: '#1a161c', hairHi: '#3d3345', skin: '#996043',
        shirt: '#eb5367', shirtHi: '#ff8a98', shirtShade: '#b32d43',
        accent: '#ffe07a', pack: '#1e9c89', pants: '#27466e', boots: '#23202a', hat: null
      },
      {
        hair: '#4a2e1d', hairHi: '#7d5236', skin: '#dba17d',
        shirt: '#1e9c89', shirtHi: '#4bc7b4', shirtShade: '#136b5e',
        accent: '#ffd24c', pack: '#cc5b3e', pants: '#e6d8be', boots: '#45352b', hat: '#ffd24c'
      }
    ],
    walkableZones,
    colliders: [],
    foregroundProps: [],
    regions: [
      { tag: 'building', rect: [0, 150, 1280, 208] },
      { tag: 'water', rect: [0, 356, 1280, 82] },
      ...walkableZones.map(z => ({ tag: 'plaza', polygon: z.polygon }))
    ],
    placements: [
      ['palmTree', 52, 560],
      ['sambaBooth', 158, 606],
      ['rioLamp', 222, 554],
      ['palmTree', 270, 558],
      ['surfRack', 352, 564],
      ['palmTree', 428, 554],
      ['rioLamp', 554, 546],
      ['rioLamp', 706, 546],
      ['acaiKiosk', 526, 616],
      ['sambaBar', 768, 614],
      ['planter', 854, 554],
      ['palmTree', 892, 554],
      ['surfRack', 978, 566],
      ['umbrellaSet', 1020, 618],
      ['palmTree', 1044, 558],
      ['rioLamp', 1106, 554],
      ['umbrellaSet', 1158, 606],
      ['palmTree', 1234, 562],
      ['planter', 46, 692],
      ['bench', 124, 690],
      ['rioLamp', 248, 690],
      ['planter', 384, 692],
      ['bench', 488, 690],
      ['bench', 630, 692],
      ['rioLamp', 824, 690],
      ['bench', 964, 690],
      ['planter', 1142, 692],
      ['palmTree', 1240, 702]
    ],
    landmarks: [
      story('santa_teresa', 'Santa Teresa & Selaron Steps', 92, 626,
        'Pastel colonial mansions climb the emerald Tijuca hillside above Lapa, linked by winding cobblestone lanes.',
        'Tucked into the slope, the Escadaria Selaron gleams with thousands of vivid hand-laid ceramic tiles from around the world.'),
      story('samba_plaza', 'Lapa Samba Stage', 208, 642,
        'Under strings of green and gold Carnival bunting, surdo drums and pandeiros set the sunset pulse of Lapa.',
        'Every evening, neighbors and travelers gather here as spontaneous samba circles spill across the mosaic square.'),
      story('corcovado', 'Christ the Redeemer (Corcovado)', 292, 604,
        'Crowning the 710-meter granite peak of Corcovado, Cristo Redentor opens its Art Deco arms above the whole bay.',
        'Clad in pale soapstone, the 30-meter statue catches the last mango-gold glow of the Carioca twilight.'),
      story('arcos_lapa', 'Arcos da Lapa Aqueduct', 386, 626,
        'Forty-two whitewashed colonial arches rise in two gleaming tiers, originally built in 1750 to carry fresh water into Rio.',
        'Today, the cheerful yellow Santa Teresa Bondinho tram rattles across its crown high above the samba district.'),
      story('calcadao', 'Copacabana Wave Calcadao', 474, 594,
        'Black basalt and white Portuguese limestone flow beneath your feet in the iconic rolling-wave promenade of Copacabana.',
        'Laid stone by stone by master pavers, the undulating mosaic mirrors the rhythm of the Atlantic surf just meters away.'),
      story('acai_kiosk', 'Acai & Fresh Coconut Kiosk', 562, 648,
        'Chilled Amazonian acai bowls topped with granola and banana pair with ice-cold green coconuts cracked fresh to order.',
        'Beach kiosks along Avenida Atlantica keep Cariocas refreshed from dawn surf sessions well into the warm night.'),
      story('arpoador_pier', 'Arpoador Beach Pier', 630, 482,
        'Walk out onto the timber pier as turquoise Atlantic swells break in foaming white ribbons across the golden sand.',
        'At sunset, crowds along Arpoador and Copacabana famously break into applause as the sun sinks into the horizon.'),
      story('copacabana_palace', 'Copacabana Beachfront', 722, 582,
        'Sun-bleached Art Deco facades and grand arched balconies line the curving four-kilometer crescent of Copacabana.',
        'From golden-age jazz evenings to New Year fireworks, this shoreline has been Rio\'s dazzling stage for a century.'),
      story('samba_bar', 'Caipirinha & Bossa Nova Bar', 816, 646,
        'Fresh muddled lime, cane spirit, and crushed ice clink behind the striped counter while soft acoustic guitar floats on the breeze.',
        'Born along Rio\'s southern beaches in the late 1950s, bossa nova still lingers in every seaside corner at dusk.'),
      story('guanabara', 'Guanabara Bay & Footvolley', 936, 604,
        'White sails drift across the emerald waters of Guanabara Bay while players leap over beach nets in acrobatic footvolley matches.',
        'Invented right here on Copacabana sand in 1965, futevolei blends football skill with beach volleyball flair.'),
      story('bondinho', 'Sugarloaf Bondinho Cable Car', 1064, 626,
        'Glass-walled Bondinho cabins glide smoothly along steel cables from Morro da Urca up to the 396-meter dome of Pao de Acucar.',
        'Opened in 1912, the cableway offers sweeping views from Corcovado and Copacabana to the mouth of Guanabara Bay.'),
      story('ipanema_deck', 'Ipanema Sunset Deck', 1184, 644,
        'Beneath swaying coastal palms, the western deck glows in flamingo-coral twilight as tropical fireworks bloom over the water.',
        'Between golden sand, granite peaks, and samba rhythms, Rio earns its timeless name: Cidade Maravilhosa.')
    ],
    npcSpawns: guests({
      lapa: [
        [38, 616],
        [76, 648, 'photographer'],
        [114, 652],
        [164, 636, null, [[264, 636]]],
        [204, 666],
        [248, 594],
        [282, 616, null, [[340, 616]]],
        [314, 654, 'busker'],
        [346, 634],
        [388, 586, null, [[444, 586]]],
        [412, 656],
        [102, 592],
        [218, 578]
      ],
      copacabana: [
        [462, 636, null, [[542, 654]]],
        [496, 578, 'photographer'],
        [530, 568],
        [566, 564, null, [[692, 564]]],
        [608, 496, 'photographer'],
        [652, 488, null, [[652, 548]]],
        [612, 530, null, [[612, 586]]],
        [636, 584],
        [664, 620, 'busker'],
        [684, 592],
        [702, 648, null, [[788, 648]]],
        [734, 564],
        [802, 576, 'photographer'],
        [836, 622],
        [862, 648, null, [[776, 664]]],
        [516, 668]
      ],
      ipanema: [
        [912, 626, null, [[982, 626]]],
        [922, 658],
        [944, 592, 'photographer'],
        [978, 652],
        [1030, 640],
        [1052, 642, null, [[1128, 642]]],
        [1078, 594],
        [1112, 608, 'busker'],
        [1146, 660, null, [[1048, 668]]],
        [1188, 632],
        [1218, 614, 'photographer'],
        [1238, 652],
        [1202, 672],
        [938, 638, null, [[876, 638]]],
        [1012, 672]
      ],
      joggers: [
        [168, 620, null, [[288, 620]]],
        [330, 668, null, [[428, 668]]],
        [464, 612, null, [[464, 664]]],
        [670, 664, null, [[586, 664]]],
        [746, 672, null, [[862, 672]]],
        [882, 580, null, [[948, 580]]],
        [1074, 602, null, [[1126, 602]]],
        [1144, 670, null, [[1212, 670]]],
        [58, 658, null, [[132, 658]]],
        [278, 672, null, [[196, 672]]]
      ]
    }, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]),
    birds: [0, 1, 2, 3, 4].map(i => ({
      x: 170 + i * 44,
      y: 66 + (i % 3) * 15,
      speed: 15 + (i % 3) * 2,
      amp: 4,
      phase: i * 1.15
    })),
    effects: {
      outline: palette.outline,
      plane: { x: 240, y: 38, speed: 26, dir: 1, tailCol: '#1f8f4e', stripeCol: '#f2c84b' },
      crowdStreams: [
        { minX: 460, maxX: 1180, baseY: 486, spreadY: 5, count: 24, scale: 'small', layer: 'behind' },
        { minX: 18, maxX: 310, baseY: 348, spreadY: 3, count: 16, scale: 'small', layer: 'behind' }
      ],
      watercraft: [
        { type: 'sailboat', x: 210, minX: 40, maxX: 540, y: 382, speed: 8, dir: 1 },
        { type: 'sailboat', x: 860, minX: 620, maxX: 1210, y: 376, speed: 7, dir: -1 },
        { type: 'kayak', x: 520, minX: 280, maxX: 740, y: 402, speed: 9, dir: 1 },
        { type: 'paddleboard', x: 1020, minX: 780, maxX: 1220, y: 406, speed: 6, dir: -1 }
      ],
      beacons: [
        { x: 280, y: 82, speed: 1.5, phase: 0.0, coreSize: 2, glowSize: 7 },
        { x: 1162, y: 74, speed: 2.2, phase: 1.1, coreSize: 2, glowSize: 7 },
        { x: 966, y: 142, speed: 1.9, phase: 2.0, coreSize: 2, glowSize: 6 }
      ],
      flickerLights: [
        { x: 158, y: 554, color: '#ffe07a', size: 5, speed: 2.8, phase: 0.4 },
        { x: 526, y: 570, color: '#ffd24c', size: 5, speed: 3.0, phase: 1.2 },
        { x: 768, y: 568, color: '#6ef0c8', size: 5, speed: 2.4, phase: 2.1 }
      ]
    }
  };

  PC.registerWorld('rio', {
    config,
    theme: { '--ui-accent': '#f7b83e' }
  });
})(window);
