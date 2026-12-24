/* The walk mesh and the painted terraces share the same survey points.
   The upper trail forks at the launch field. Lower streets meet again at the fountain. */
(function(PC){
'use strict';
const {guests,story}=PC.WorldLayout;
const zones=[];
function ground(id,name,polygon,kind='court'){
 zones.push({id,name,polygon,kind});
}
function stair(id,name,x,y,u,v,w){
 ground(id,name,[[x-w,y],[x+w,y],[u+w,v],[u-w,v]],'steps');
}
ground('launch','Dawn launch field',[[334,373],[390,350],[502,352],[554,377],[536,412],[440,429],[342,408]],'grass');
stair('westSteps','Inn steps',361,398,263,501,23);
stair('eastSteps','Rose Pass',504,402,585,501,22);
ground('inn','Cave inn terrace',[[30,495],[139,465],[248,480],[310,491],[317,537],[183,586],[61,557]]);
ground('arch','The vaulted lane',[[293,504],[378,485],[472,507],[526,486],[546,533],[472,551],[380,524],[299,549]],'lane');
ground('square','Spring square',[[486,488],[563,469],[657,481],[707,506],[689,559],[610,586],[506,554],[466,526]]);
ground('cloister','Mosque courtyard',[[653,478],[720,438],[844,434],[908,450],[930,496],[834,519],[764,486],[686,524]]);
ground('pottery','Potters’ court',[[907,458],[973,436],[1067,450],[1083,494],[1038,525],[949,520],[908,494]]);
stair('potSteps','Stonecutters’ steps',1032,505,1123,577,26);
ground('overlook','Sunset ledge',[[1031,576],[1132,552],[1232,549],[1262,594],[1200,632],[1083,628],[1025,604]]);
ground('vine','Vineyard walk',[[678,541],[748,523],[844,546],[962,574],[1060,578],[1050,604],[941,603],[836,577],[748,560],[673,583]],'lane');
stair('pressSteps','Old wine press steps',588,562,499,629,23);
ground('weaver','Carpet weavers',[[364,610],[447,594],[527,613],[583,637],[516,665],[367,654],[323,631]]);
stair('innSteps','Kilim stairs',208,565,340,637,21);
ground('garden','Apricot gardens',[[587,565],[677,542],[718,586],[689,616],[585,652],[555,626]],'garden');
ground('stable','East ridge stables',[[1113,432],[1154,417],[1247,416],[1264,440],[1251,462],[1206,470],[1136,460]],'garden');
stair('stableSteps','Riders’ path',1136,449,1063,489,16);
const guides=[
 ['horses','Valley trail rides',1183,450,'The guide has brought feed for two trail horses.','From the stable the trail climbs above the village before it descends into the valley.'],
 ['castle','Uçhisar skyline',75,514,'The flag marks the summit of the old rock fortress.','Look for the holes in the cliff. Some rooms connect through passages cut into the tuff.'],
 ['tea','Breakfast on the roof',159,540,'The glasses are still empty. Shall I pour the tea?','Steam rises above the double kettle. Hold the glass by its rim.'],
 ['inn','The cave inn',227,500,'Rooms cut into the hillside stay cool on hot days.','Here a stone porch links the older rock rooms to a newer terrace.'],
 ['burn','Balloon pilot',429,392,'Give the burner a short blast. Watch the basket and the shadow below it.','As the air inside warms, the envelope rises. The breeze carries it down the valley.'],
 ['wind','Launch crew',514,384,'The stripe on the windsock points downwind.','The chase crew follows the balloon by road to collect the basket after landing.'],
 ['saddle','Rock passage',383,507,'On this narrow saddle the wind comes from both sides.','The upper path goes to the launch field. The lower one leads back to the kilims.'],
 ['spring','The village fountain',575,548,'Turn the tap to fill the stone basin.','The little ripples spread all the way to the carved rim.'],
 ['doves','Pigeon houses',637,502,'Scatter a handful of grain and watch the flock above the fountain.','Farmers collected droppings from the lofts to fertilize gardens.'],
 ['mosque','Village mosque',780,461,'A balcony circles the slender minaret.','The copper-green dome is visible from the paths on both sides of the village.'],
 ['clay','Avanos red clay',974,484,'The potter draws up the walls of a jug as the wheel spins.','A narrow lip lets the water pour in a single stream.'],
 ['spires','Fairy chimneys',1060,504,'The darker cap protects the softer rock below.','See how wide the base becomes where two neighboring cones meet.'],
 ['glass','Glass charms',1198,590,'The blue glass beads are called nazar boncuğu.','Watch the strings of beads catch the first sunlight.'],
 ['press','Grape press',786,550,'Turn the wooden press below the trail.','The screw drives a wooden disc into the grapes. The juice runs into a waiting pail.'],
 ['vineyard','Grape harvest',858,566,'The vines grow in short, sheltered rows below the path.','Some grapes are boiled down to make a thick syrup called pekmez.'],
 ['fruit','Apricot terraces',645,596,'Look for the halves of apricots drying on trays.','The low walls keep the soil from washing downhill.'],
 ['rug','Kilim workshop',421,637,'A weaver passes colored yarn between the warp threads.','The diamonds on the rug repeat the shape of a diamond within a diamond.']
];
const crowd=guests({
 crew:[[378,383,null,[[404,405],[473,399],[496,374],[452,374]]],[489,368,'photographer',null,'left'],[366,396,null,[[314,448],[270,495],[222,520],[273,494],[360,407]]],[504,398,null,[[544,451],[593,507],[550,458]]],[415,377,null,null,'up']],
 inn:[[68,516,'photographer',null,'up'],[110,534,null,null,'right'],[221,532,null,[[270,523],[325,527],[375,508],[470,527],[514,524],[471,527],[379,502],[329,524],[300,522],[284,530]]],[96,491,null,[[151,495],[214,497],[239,512],[213,557],[181,566],[89,543],[88,498]]],[277,541,null,[[267,532],[221,534],[209,565],[282,606],[342,635],[282,606],[209,565],[224,532],[272,534]]],[173,541,null,null,'up']],
 spring:[[505,514,null,[[548,540],[601,562],[666,534],[648,501],[586,497],[554,494]]],[528,537,'photographer',null,'right'],[672,511,null,[[666,502],[669,481],[735,471],[827,481],[910,476],[976,488],[905,473],[822,475],[736,468],[711,481],[719,485],[717,504],[713,505]]],[647,492,'photographer',null,'up'],[626,550,null,[[587,567],[498,632],[456,643],[504,624],[584,571]]],[716,472,null,null,'up'],[783,462,null,[[815,492],[855,475],[895,469],[850,456],[755,459]]],[884,465,'photographer',null,'left']],
 craft:[[946,487,null,[[981,499],[1031,481],[985,481]]],[989,480,null,null,'up'],[1026,499,null,[[1115,573],[1160,597],[1109,574]]],[1204,605,'photographer',null,'up'],[1063,592,null,[[956,588],[843,564],[748,542],[691,558],[746,543],[844,562],[954,589]]],[1134,600,null,[[1090,602],[1167,578],[1175,613]]]],
 locals:[[130,545,null,null,'up'],[187,545,null,null,'up'],[77,498,null,[[90,547],[162,569],[216,556],[218,499],[94,487]]],[353,389,null,null,'right'],[473,378,null,null,'left'],[528,405,null,null,'left'],[960,506,null,[[1026,488],[986,480],[924,473],[965,505]]],[772,548,null,[[841,563],[768,541],[708,552]]],[594,589,'photographer',null,'right'],[662,594,null,null,'down'],[680,579,null,null,'right'],[1102,586,null,[[1149,600],[1188,598],[1237,585],[1185,605]]],[788,469,null,null,'right'],[466,651,null,null,'up'],[1023,476,null,null,'left']],
 riders:[[1104,464,null,[[1141,449],[1210,457],[1146,447],[1060,487]]],[1153,446,null,null,'up'],[1222,457,null,null,'up'],[1182,455,'photographer',null,'up']],
 lower:[[393,644,null,null,'up'],[525,641,null,[[572,634],[651,604],[684,572],[645,608],[572,632]]],[445,621,null,[[479,640],[389,643],[359,631],[394,638],[445,640]]],[640,606,'photographer',null,'up'],[348,634,null,null,'right'],[742,543,null,[[840,560],[935,582],[839,561]]]]
},[2,5,6,8,0,3,7,4,1]);
const palette={outline:'#392338',lampGlow:'#ffcd64',light:'#fff1bf',shade:'#795060',stone:'#dd9e6a',stucco:'#efbd8d',
 leaves:['#302d3c','#344438','#63703d','#8b9b46','#d2bc53'],flowers:['#3b3742','#717138','#cb4935','#fd7760','#ffbc57']};
PC.registerWorld('goreme',{config:{
 width:1280,height:720,zoomLevels:[1,1.5,2,3],defaultZoomIndex:0,defaultZoneName:'Göreme',palette,
 spawn:{x:547,y:507,dir:'down'},perspective:{minY:348,maxY:670,minScale:.74,maxScale:1.05},
 walkableZones:zones,regions:zones.map(z=>({tag:'plaza',polygon:z.polygon})),colliders:[],foregroundProps:[],
 placements:[['nazar',1206,581],['tea',153,529],['marker',310,533],['marker',522,396],
  ['planter',62,543],['planter',246,552],['planter',692,501],['planter',866,495],['planter',1054,472],
  ['lamp',324,516],['lamp',487,539],['lamp',665,559],['lamp',920,498],['lamp',1076,615],
  ['bench',1124,622],['bench',804,506],['well',595,537],['pots',953,468],['loom',405,628],['baskets',704,593]],
 landmarks:guides.map(v=>story(...v,32)),npcSpawns:crowd,effects:{}
}});
})(window.PixelCity);
