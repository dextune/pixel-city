/* Follow the high quay to Museum Island or descend to the station court and the East Side Gallery. */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const { zone, story, guests } = PC.WorldLayout;

  const palette = {
    outline: '#1c202c',
    lampGlow: '#ffe38f',
    light: '#fff5d6',
    shade: '#4f5d78',
    stone: '#d6c3a5',
    stucco: '#ece0cb',
    roof: '#b55d47',
    copper: '#3e8e82',
    paving: '#c8bca8',
    tile: '#ddd2bf',
    grout: '#968c7e',
    glass: '#2b3344',
    leaves: ['#233e34', '#335c45', '#517e4d', '#8da34f', '#d8b45c'],
    flowers: ['#6f2c3f', '#a83c4b', '#d96255', '#f2a463', '#ffe08a']
  };

  const walkableZones = [
    zone('district0', 'Spree terrace', 21, 377, 472, 30),
    {id: 'district1', name: 'Pier lane', polygon: [[478, 376], [526, 378], [650, 436], [678, 443], [713, 470], [876, 539], [867, 594], [777, 570], [484, 406]]},
    zone('district2', 'Museum Island', 650, 399, 54, 68),
    {id: 'district3', name: 'Station stairs', polygon: [[230, 400], [291, 400], [267, 573], [204, 573]]},
    {id: 'district4', name: 'Beer garden steps', polygon: [[518, 403], [566, 408], [718, 574], [647, 579]]},
    zone('district5', 'Station court', 24, 560, 766, 78),
    zone('district6', 'Cycle lane', 158, 608, 462, 80),
    zone('district7', 'Bicycle stand', 14, 626, 162, 20),
    zone('district8', 'Brewery', 685, 578, 178, 112),
    zone('district9', 'Gallery', 804, 623, 450, 72)
  ];

  const config = {
    width: 1280,
    height: 720,
    zoomLevels: [1, 1.5, 2, 3],
    defaultZoomIndex: 0,
    defaultZoneName: 'Spree Promenade, Berlin',
    palette,
    spawn: { x: 328, y: 584, dir: 'up' },
    perspective: { minY: 308, maxY: 704, minScale: 0.76, maxScale: 1.12 },
    extraSkins: [
      {
        hair: '#2b262d', hairHi: '#5a4e5e', skin: '#e8b594',
        shirt: '#2a303d', shirtHi: '#4a5568', shirtShade: '#191d26',
        accent: '#e3a84f', pack: '#8c4a3a', pants: '#343b4a', boots: '#1c1f29', hat: '#b55d47'
      },
      {
        hair: '#8a5b3e', hairHi: '#c48f60', skin: '#d69d78',
        shirt: '#3b6e66', shirtHi: '#62a397', shirtShade: '#244742',
        accent: '#f2c86b', pack: '#4b4554', pants: '#2c3240', boots: '#23202a', hat: null
      }
    ],
    walkableZones,
    colliders: [],
    foregroundProps: [],
    regions: walkableZones.map(z => ({ tag: 'plaza', polygon: z.polygon })),
    placements: [
      ['lamp', 50, 392],
      ['linden', 24, 548],
      ['beerGarden', 98, 583],
      ['litfass', 304, 561],
      ['lamp', 474, 566],
      ['ampel', 191, 592],
      ['imbiss', 527, 649],
      ['spati', 727, 643],
      ['lamp', 734, 494],
      ['linden', 880, 608],
      ['ampel', 269, 648],
      ['litfass', 1169, 626],
      ['beerGarden', 920, 674],
      ['lamp', 1271, 620],
      ['linden', 1235, 696],
      ['bench', 624, 695],
      ['bench', 1102, 696],
      ['lamp', 416, 691],
      ['planter', 813, 688]
    ],
    landmarks: [
      story('siegessaule', 'Siegessaule (Victory Column)', 91, 389,
        'Golden Victoria rises above the Tiergarten canopy, catching the last copper rays of the Baltic twilight.',
        'Originally raised in 1873, Berliners affectionately call the gilded statue Goldelse.'),
      story('linden', 'Unter den Linden', 159, 568,
        'Warm amber lanterns glow beneath rows of fragrant linden trees along Berlin\'s historic royal boulevard.',
        'Cafe terraces spill onto granite flagstones where cyclists, students, and musicians linger into dusk.'),
      story('reichstag', 'Reichstag Building', 243, 391,
        'Above the neoclassical limestone facade and corner towers, Norman Foster\'s luminous glass dome glows like a lantern.',
        'Spiral walkways inside the dome let visitors gaze directly down into the Bundestag chamber below.'),
      story('ampelmann', 'Ampelmann & Stadtbahn Viaduct', 216, 586,
        'The cheerful hatted Ampelmann flashes green at the crosswalk while red-brick Stadtbahn arches carry S-Bahn trains across Mitte.',
        'Designed in 1961, the beloved pedestrian signal became an enduring emblem of everyday Berlin.'),
      story('brandenburg', 'Brandenburg Gate', 470, 393,
        'Six fluted sandstone columns frame the twilight sky, crowned by the verdigris-copper Quadriga chariot.',
        'Once a symbol of division, Brandenburger Tor now stands open as the heart of a reunited city.'),
      story('imbiss', 'Currywurst Imbiss & Spati', 525, 607,
        'Steaming sausages dusted with paprika curry meet crisp rolls at the Imbiss, right beside a neon-warm Spati kiosk.',
        'From late-night drinks to quick street bites, Spatkauf corners keep every Berlin Kiez humming after dark.'),
      story('museum_island', 'Museum Island Pier', 676, 419,
        'Step out onto the Spree pier for an unbroken view of the Bode-Museum\'s curved limestone dome at the tip of Museumsinsel.',
        'Five world-renowned museums share this river island, linked by stone bridges and quiet colonnades.'),
      story('cathedral', 'Berlin Cathedral (Berliner Dom)', 599, 436,
        'The grand Baroque central dome and twin bell towers shimmer in weathered verdigris copper beside the Spree.',
        'Its lantern cupola reflects in the dark river currents as excursion boats glide past.'),
      story('oberbaum', 'Oberbaum Bridge', 799, 527,
        'Twin red-brick Gothic towers and double-deck arches carry both pedestrians and bright yellow U-Bahn trains across the Spree.',
        'Connecting Friedrichshain and Kreuzberg, the brick arcade glows warmly in the golden-hour light.'),
      story('fernsehturm', 'Fernsehturm (Berlin TV Tower)', 1009, 652,
        'Piercing the eastern twilight at 368 meters, the faceted steel sphere flashes a sunlit cross across the skyline.',
        'From the revolving restaurant inside the globe, the entire grid of Berlin unfolds in 360 degrees.'),
      story('east_side', 'East Side Gallery', 1082, 636,
        'A 1.3-kilometer stretch of the Berlin Wall along the Spree now blooms with vivid murals from artists around the world.',
        'What once divided neighborhoods has been transformed into an open-air gallery of color and freedom.'),
      story('weltzeituhr', 'Alexanderplatz World Clock', 1193, 655,
        'At the eastern square, the cylindrical Weltzeituhr turns steadily beneath its atomic rings, showing the time in 148 cities.',
        'Generations of Berliners have met under the World Clock before heading out into the evening.')
    ],
    npcSpawns: guests({
      visitors: [
        [162,683,null,null,'left'],
        [38,639,null,[[46,603],[262,599]]],
        [742,683,null,[[858,615],[790,643]]],
        [658,559,null,[[546,619],[766,595]]],
        [350,671,null,[[362,579],[386,663]]],
        [714,483,null,[[570,451],[638,455]]],
        [754,591,'photographer',null,'up'],
        [874,667,null,[[746,575]]],
        [258,475,null,[[230,523],[282,387]]],
        [414,615,null,[[266,659],[386,675]]],
        [606,671,null,[[402,651],[470,667]]],
        [498,675,null,[[346,651],[430,639]]],
        [46,567,null,null,'up'],
        [226,531,null,[[246,403],[266,447]]],
        [118,619,null,[[174,639],[330,623]]],
        [846,591,null,[[730,523],[702,499]]],
        [658,619,null,[[622,467],[674,579]]],
        [230,647,null,[[62,611],[174,619]]],
        [626,491,'photographer',null,'left'],
        [582,579,null,[[406,639],[450,627]]],
        [398,567,null,[[294,683],[418,619]]],
        [806,643,null,[[774,567],[770,607]]],
        [338,391,null,[[266,391],[390,391]]],
        [414,663,null,[[222,543],[366,615]]],
        [938,631,null,null,'up'],
        [302,627,null,[[430,579],[314,663]]],
        [230,431,null,[[234,567],[250,391]]],
        [942,683,null,[[1054,655],[1098,663]]],
        [738,519,null,[[678,487],[818,575]]],
        [494,567,null,[[386,655]]],
        [1102,671,'photographer',null,'up'],
        [162,395,null,[[78,399]]],
        [702,651,null,[[882,671]]],
        [586,635,null,[[658,563],[750,595]]],
        [470,639,null,[[394,607],[246,615]]],
        [282,663,null,[[342,583],[178,659]]],
        [622,527,null,null,'left'],
        [58,603,null,[[274,667],[126,595]]],
        [542,427,null,[[506,387],[678,455]]],
        [666,463,null,[[710,511],[582,447]]],
        [262,563,null,[[282,603],[438,611]]],
        [410,387,null,[[582,411]]],
        [874,627,'photographer',null,'up'],
        [1042,683,null,[[938,639],[978,647]]],
        [810,567,null,[[826,619],[690,571]]],
        [174,635,null,[[178,579],[390,571]]],
        [718,615,null,[[606,495],[694,575]]],
        [218,675,null,[[150,571],[186,655]]],
        [30,395,null,null,'up'],
        [442,583,null,[[466,683],[374,599]]],
        [222,499,null,[[250,527],[250,467]]],
        [1150,643,null,[[1006,679],[966,667]]],
        [1162,687,null,[[1026,643],[1110,627]]],
        [614,607,null,[[738,575],[518,579]]],
        [370,631,'photographer',null,'left'],
        [1242,639,null,[[1154,675],[1054,651]]],
        [862,543,null,[[754,567],[786,603]]],
        [166,599,null,[[110,623],[62,619]]],
        [270,511,null,[[246,395],[254,559]]],
        [774,663,null,[[982,631]]],
        [790,611,null,null,'up'],
        [286,403,null,[[266,455],[258,499]]],
        [586,471,null,[[786,531],[638,483]]],
        [550,679,null,[[374,655],[418,671]]],
        [274,599,null,[[430,659],[210,667]]],
        [382,595,null,[[558,567],[598,579]]]
      ]
    }, [10,4,9,2,5,6,8,1,10,3,7,9]),
    birds: [0, 1, 2, 3, 4].map(i => ({
      x: 190 + i * 38,
      y: 78 + (i % 3) * 14,
      speed: 14 + (i % 3) * 2,
      amp: 4,
      phase: i * 1.1
    })),
    effects: {
      outline: palette.outline,
      beacons: [
        { x: 1018, y: 18, speed: 2.1, phase: 0.0, coreSize: 3, glowSize: 9 },
        { x: 1018, y: 66, speed: 2.1, phase: 1.4, coreSize: 2, glowSize: 7 },
        { x: 106, y: 80, speed: 1.3, phase: 0.7, coreSize: 2, glowSize: 6 }
      ]
    }
  };

  PC.registerWorld('berlin', {
    config,
    theme: { '--ui-accent': '#f0b865' }
  });
})(window);
