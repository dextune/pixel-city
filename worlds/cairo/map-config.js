/* Cairo at desert sunset, looking across the Nile River toward
   the Great Pyramids of Giza & Great Sphinx, Cairo Tower on Gezira Island,
   the Citadel of Saladin & Mosque of Muhammad Ali, Qasr El Nil Bridge,
   El Fishawi Café and the Khan el-Khalili Bazaar Promenade.
   0-185    Desert sunset sky bands | Low amber sun | Sahara dunes | Cairo Tower spire
   185-356  Great Pyramids & Sphinx | Cairo Tower & Gezira | Citadel & Alabaster Mosque
   356-504  Nile River & Feluccas | Qasr El Nil Bridge & Lions | Sandstone Corniche quay
   504-719  Nile Corniche & Khan el-Khalili Promenade | El Fishawi Café | Felucca Pier */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const { zone, story, guests } = PC.WorldLayout;

  const palette = {
    outline: '#1f1410',
    lampGlow: '#ffd275',
    light: '#fff0cf',
    shade: '#5e4030',
    stone: '#dfc08e',
    stucco: '#f2dbb1',
    roof: '#94563b',
    copper: '#c94932',
    paving: '#c7a273',
    tile: '#e3c496',
    grout: '#7a5a3e',
    glass: '#241d29',
    leaves: ['#1c3b28', '#2c5938', '#447d4a', '#6aa35d', '#98c977'],
    flowers: ['#2c5938', '#447d4a', '#cf3a4f', '#f06277', '#ffbe55']
  };

  const walkableZones = [
    zone('giza_terrace', 'Giza & El Fishawi Terrace', 14, 536, 426, 170),
    zone('nile_corniche', 'Nile Corniche Promenade', 432, 524, 434, 182),
    zone('felucca_pier', 'Nile Felucca Landing Pier', 584, 456, 92, 76),
    zone('khan_bazaar', 'Khan el-Khalili Bazaar Walk', 858, 534, 408, 172)
  ];

  const config = {
    width: 1280,
    height: 720,
    zoomLevels: [1],
    defaultZoomIndex: 0,
    defaultZoneName: 'Nile Corniche Promenade, Cairo',
    palette,
    spawn: { x: 630, y: 612, dir: 'down' },
    perspective: { minY: 454, maxY: 704, minScale: 0.76, maxScale: 1.12 },
    extraSkins: [
      // White galabeya with crimson sash
      {
        hair: '#1f1612', hairHi: '#423027', skin: '#d9a47c',
        shirt: '#f2e8d5', shirtHi: '#fffaf0', shirtShade: '#c9bba3',
        accent: '#c93832', pack: '#8c5a38', pants: '#e3d7c1', boots: '#5c3b28', hat: '#f2e8d5'
      },
      // Indigo-and-gold kaftan
      {
        hair: '#1c1512', hairHi: '#3d2e26', skin: '#c99067',
        shirt: '#274373', shirtHi: '#3e63a1', shirtShade: '#192b4d',
        accent: '#f0b849', pack: '#b83b32', pants: '#1f355c', boots: '#3d281c', hat: '#274373'
      },
      // Desert explorer linen shirt with sun hat
      {
        hair: '#4a3322', hairHi: '#6e4d35', skin: '#e8bc96',
        shirt: '#d6be92', shirtHi: '#edd8b2', shirtShade: '#a38b62',
        accent: '#287a78', pack: '#6e472b', pants: '#735a42', boots: '#3b291d', hat: '#cfa974'
      }
    ],
    walkableZones,
    colliders: [],
    foregroundProps: [],
    regions: [
      { tag: 'building', rect: [0, 120, 1280, 236] },
      { tag: 'water', rect: [0, 356, 1280, 146] },
      ...walkableZones.map(z => ({ tag: 'plaza', polygon: z.polygon }))
    ],
    placements: [
      ['datePalm', 62, 562],
      ['brassLamp', 152, 558],
      ['teaTable', 216, 586],
      ['papyrusStand', 302, 568],
      ['datePalm', 386, 562],
      ['brassLamp', 548, 548],
      ['brassLamp', 712, 548],
      ['spiceStall', 504, 606],
      ['koshariStall', 770, 606],
      ['brassLamp', 848, 556],
      ['datePalm', 912, 562],
      ['obelisk', 1004, 578],
      ['carpetRack', 1106, 584],
      ['papyrusStand', 1198, 586],
      ['brassLamp', 1248, 558],
      ['brassLamp', 46, 694],
      ['carpetRack', 128, 692],
      ['teaTable', 244, 694],
      ['papyrusStand', 348, 694],
      ['brassLamp', 446, 694],
      ['bench', 540, 694],
      ['bench', 630, 696],
      ['brassLamp', 734, 694],
      ['bench', 846, 694],
      ['teaTable', 962, 694],
      ['carpetRack', 1094, 692],
      ['datePalm', 1236, 702]
    ],
    landmarks: [
      story('great_pyramids', 'Great Pyramids of Giza', 70, 626,
        'Across the western sands rise the timeless tombs of Khufu, Khafre, and Menkaure, glowing burnt gold in the low Sahara sunset.',
        'For over 4,500 years these limestone giants have stood watch above the Nile valley, Khafre still crowned with its original smooth casing.'),
      story('el_fishawi_cafe', 'El Fishawi Mirror Café', 162, 636,
        'Behind carved wooden mashrabiya screens and tall gilded mirrors, Cairo\'s legendary ahwa has poured spiced mint tea since 1773.',
        'Poets, merchants, and travelers linger beneath hanging brass lanterns as the scent of cardamom coffee drifts onto the flagstones.'),
      story('great_sphinx', 'Great Sphinx of Giza', 268, 624,
        'Carved directly from the limestone bedrock of the Giza plateau, the Great Sphinx gazes serenely eastward toward the rising sun.',
        'Its leonine paws and royal nemes headdress remain one of ancient Egypt\'s most enduring emblems of strength and wisdom.'),
      story('qasr_el_nil_bridge', 'Qasr El Nil Bridge & Lions', 386, 632,
        'Flanked by four monumental bronze lions sculpted in Paris, Qasr El Nil Bridge links downtown Cairo with leafy Gezira Island.',
        'At sunset, evening strollers lean along the ironwork balustrade while white-and-black taxis stream over the glowing Nile.'),
      story('spice_bazaar', 'Khan el-Khalili Spice & Lanterns', 504, 638,
        'Pyramids of vivid crimson paprika, golden turmeric, saffron threads, and dried hibiscus perfume the air beneath striped bazaar awnings.',
        'Overhead, pierced brass fanous lanterns cast intricate geometric stars across the warm sandstone promenade.'),
      story('cairo_tower', 'Cairo Tower (Borg El-Qahira)', 574, 566,
        'Soaring 187 meters above Gezira Island, the iconic latticework concrete cylinder evokes the woven stems of a blooming Nile lotus.',
        'Completed in 1961, its circular crown offers a sweeping 360-degree panorama from the Mokattam cliffs to the Giza pyramids.'),
      story('felucca_pier', 'Nile Felucca Landing Pier', 630, 482,
        'Weathered cedar planks jut out over the turquoise current where traditional wooden feluccas furl their tall lateen sails.',
        'Step to the pier\'s edge to watch golden sunset light ripple across the water as Nile breezes cool the dusk air.'),
      story('nile_river', 'The Eternal Nile River', 690, 566,
        'Flowing northward from the heart of Africa to the Mediterranean, the Nile has sustained Egyptian civilization for millennia.',
        'At twilight, its surface mirrors blazing desert apricot skies, shimmering felucca sails, and the warm amber glow of the Corniche.'),
      story('koshari_kiosk', 'Cairo Koshari & Mint Tea Kiosk', 770, 638,
        'Steaming copper pots ladle out Egypt\'s beloved national comfort dish: layered rice, lentils, macaroni, chickpeas, crispy onions, and spiced tomato sauce.',
        'Pair a hearty bowl with a freshly steeped glass of sweet shai bil na\'naa mint tea as bazaar lanterns brighten overhead.'),
      story('citadel_mosque', 'Citadel of Saladin & Alabaster Mosque', 892, 620,
        'Crowning the limestone heights of Mokattam Hill, the medieval Citadel walls frame the cascading domes of the Mosque of Muhammad Ali.',
        'Its twin needle-slender Ottoman minarets and alabaster-clad facade gleam like lanterns high above historic Islamic Cairo.'),
      story('granite_obelisk', 'Rose-Granite Mini-Obelisk', 1004, 622,
        'Hewn from warm Aswan rose granite and banded with gilded hieroglyphs, this commemorative obelisk echoes the sun shafts of ancient Heliopolis.',
        'Its tapered pyramidion tip catches the final rays of desert dusk, honoring five millennia of Egyptian stonecraft.'),
      story('khan_el_khalili', 'Khan el-Khalili Artisan Bazaar', 1156, 634,
        'Established as a Mamluk caravanserai in 1382, Cairo\'s grand souq brims with handwoven crimson carpets, painted papyrus scrolls, and hammered brassware.',
        'Every doorway reveals master artisans shaping copper trays, weaving geometric wool rugs, and welcoming visitors to bargain over tea.')
    ],
    npcSpawns: guests({
      giza_terrace: [
        [36, 616],
        [92, 646, 'photographer'],
        [124, 608],
        [168, 638, null, [[256, 638]]],
        [192, 662],
        [236, 616],
        [278, 612, null, [[336, 612]]],
        [312, 650, 'busker'],
        [350, 624],
        [396, 594, null, [[444, 594]]],
        [414, 656],
        [114, 586],
        [258, 582]
      ],
      nile_corniche: [
        [478, 638, null, [[556, 654]]],
        [488, 570, 'photographer'],
        [534, 566],
        [568, 564, null, [[690, 564]]],
        [604, 496, 'photographer'],
        [654, 488, null, [[654, 548]]],
        [610, 528, null, [[610, 586]]],
        [636, 588],
        [666, 624, 'busker'],
        [684, 596],
        [702, 648, null, [[786, 648]]],
        [736, 566],
        [798, 570, 'photographer'],
        [828, 624],
        [854, 648, null, [[762, 660]]],
        [508, 664]
      ],
      khan_bazaar: [
        [894, 624, null, [[978, 624]]],
        [914, 656],
        [946, 596, 'photographer'],
        [978, 652],
        [1024, 632],
        [1048, 640, null, [[1134, 640]]],
        [1076, 610],
        [1116, 622, 'busker'],
        [1144, 656, null, [[1036, 656]]],
        [1184, 630],
        [1218, 618, 'photographer'],
        [1238, 650],
        [1202, 668],
        [936, 638, null, [[874, 638]]],
        [1014, 668]
      ],
      strollers: [
        [164, 622, null, [[288, 622]]],
        [330, 660, null, [[422, 660]]],
        [466, 624, null, [[466, 662]]],
        [670, 662, null, [[586, 662]]],
        [746, 666, null, [[812, 666]]],
        [882, 588, null, [[956, 588]]],
        [1048, 616, null, [[1132, 616]]],
        [1138, 674, null, [[1204, 674]]],
        [56, 654, null, [[118, 654]]],
        [278, 666, null, [[196, 666]]],
        [580, 628, null, [[680, 628]]]
      ]
    }, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]),
    birds: [0, 1, 2, 3, 4, 5].map(i => ({
      x: 130 + i * 52,
      y: 66 + (i % 3) * 16,
      speed: 13 + (i % 3) * 2,
      amp: 4,
      phase: i * 1.15
    })),
    effects: {
      outline: palette.outline,
      crowdStreams: [
        { minX: 162, maxX: 626, baseY: 374, spreadY: 2, count: 22, scale: 'small', layer: 'behind' },
        { minX: 736, maxX: 1244, baseY: 350, spreadY: 3, count: 20, scale: 'small', layer: 'behind' }
      ],
      watercraft: [
        { type: 'kayak', x: 310, minX: 50, maxX: 550, y: 468, speed: 5, dir: 1 },
        { type: 'kayak', x: 960, minX: 720, maxX: 1220, y: 416, speed: 6, dir: -1 }
      ],
      beacons: [
        { x: 584, y: 54, speed: 1.8, phase: 0.3, coreSize: 2, glowSize: 8 },
        { x: 974, y: 86, speed: 1.4, phase: 1.1, coreSize: 2, glowSize: 7 },
        { x: 1150, y: 86, speed: 1.4, phase: 2.0, coreSize: 2, glowSize: 7 }
      ],
      flickerLights: [
        { x: 152, y: 516, color: '#ffd275', size: 4, speed: 2.3, phase: 0.2 },
        { x: 216, y: 556, color: '#ffbe55', size: 3, speed: 2.8, phase: 0.9 },
        { x: 504, y: 558, color: '#ffd275', size: 5, speed: 2.5, phase: 1.5 },
        { x: 548, y: 506, color: '#ffd275', size: 4, speed: 2.1, phase: 0.6 },
        { x: 712, y: 506, color: '#ffd275', size: 4, speed: 2.4, phase: 2.0 },
        { x: 770, y: 558, color: '#ffae52', size: 5, speed: 2.9, phase: 1.2 },
        { x: 848, y: 514, color: '#ffd275', size: 4, speed: 2.2, phase: 2.6 },
        { x: 1248, y: 516, color: '#ffd275', size: 4, speed: 2.0, phase: 0.4 }
      ]
    }
  };

  PC.registerWorld('cairo', {
    config,
    theme: { '--ui-accent': '#f0b254' }
  });
})(window);
