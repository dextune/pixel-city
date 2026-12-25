(function(PC){
'use strict';
const {zone,story,guests}=PC.WorldLayout;
const lore=[
 ['johari','Johari Bazaar',110,392,'The rooftop kite flier is paying out the string.','Jewellers below work in enamel, setting colour in fine channels of gold.'],
 ['loom','Bandhani',179,420,'Thousands of knots hold the dye away from the cloth.','Untie them to see tiny stars emerge against the deep red ground.'],
 ['fort','Nahargarh lookout',283,409,'Trace the walls as they climb from ridge to ridge.','Nahargarh crowns the Aravalli hills above the old city.'],
 ['gate','Tripolia',334,444,'The royal gate marks the change in level between court and bazaar.','Watch the rickshaws swing around its outer wall.'],
 ['bays','Jharokha gallery',449,413,'Stone brackets support the windows that project from the wall.','A woman at one of these balconies could see the festival procession through the screen.'],
 ['palace','Hawa Mahal',594,417,'The dancers spin faster below the windows. Watch the lights run across the facade.','Sawai Pratap Singh commissioned the Palace of Winds in 1799.'],
 ['fountain','Lotus fountain',586,510,'The keeper opens the brass valve. The jets rise in a fan.','Low channels carry water past quartered beds of marigolds.'],
 ['screen','Jali screens',778,442,'Honeycomb openings admit moving air while screening the rooms.','Look for alternating rows of amber and shaded windows.'],
 ['lake','Man Sagar lookout',972,408,'Across the tracks the ochre Jal Mahal rises from Man Sagar.','Its corner pavilions catch the last light above the water.'],
 ['time','Jantar Mantar',1104,541,'A monumental sundial uses the shadow of its triangular wall to tell time.','The curved measuring surface is graduated like a clock.'],
 ['pottery','Jaipur blue pottery',396,658,'Cobalt vines curve around a pale glazed bowl.','A potter mixes powdered quartz and glass into the body of this local ware.'],
 ['kites','Patang stall',695,654,'Turn the reel to let the paper kite climb.','Around Makar Sankranti, the rooftops fill with children and their kites.'],
 ['spice','Spice merchant',959,652,'Coriander and cumin sit between mounds of turmeric and chilli.','The merchant weighs out spices on a little brass balance.'],
 ['chai','Kulhad tea',1173,661,'The kettle steams beside a row of unglazed clay cups.','The tea seller crushes ginger before adding milk and tea leaves.'],
 ['block','Hand printing',666,612,'Carved blocks are inked and pressed down by hand.','Each colour needs a different block. On the drying cloth, every line must align.'],
 ['lac','Lac bangles',1020,638,'The maker rolls warm lac into a narrow band.','Glass and mirror pieces are pressed into the soft surface.']
];
const path=(id,name,polygon)=>({id,name,polygon});
const walkableZones=[
 path('lane','Johari Bazaar',[[35,376],[95,374],[116,385],[214,383],[256,375],[317,395],[326,449],[251,452],[175,433],[108,410],[33,393]]),
 zone('gate','Tripolia approach',282,392,82,62),
 path('portico','Hawa Mahal steps',[[319,389],[597,412],[927,440],[919,452],[324,440]]),
 zone('west','West garden walk',310,414,60,39),
 zone('court','Lotus Court',508,423,173,104),
 zone('garden','Marigold walk',388,506,139,23),
 zone('stairW','Flower sellers steps',423,521,56,36),
 path('stairW2','Badi Chaupar',[[424,542],[477,542],[477,620],[401,620]]),
 zone('east','East garden walk',827,439,168,84),
 zone('stairE','Silver lane',737,508,89,111),
 zone('link','Balustrade',673,510,208,17),
 path('lake','Man Sagar terrace',[[929,443],[1005,380],[1250,377],[1250,412],[990,422],[984,454]]),
 path('time','Sundial walk',[[939,498],[1012,501],[1040,524],[1165,534],[1161,542],[1043,546],[939,522]]),
 zone('silver','Silver arcade',423,608,484,40),
 path('bazaars','Printing workshops',[[387,608],[540,610],[803,626],[839,696],[436,696],[378,630]]),
 path('cross','Bangle sellers',[[819,615],[935,614],[939,633],[1080,634],[1145,604],[1145,648],[1254,647],[1255,703],[862,701]]),
 zone('gems','Bangle steps',1082,606,58,86),
 path('dye','Indigo Stair',[[1100,535],[1134,535],[1126,624],[1092,624]])
];
const visitors={
gate:[[48,386,null,[[102,390],[146,403],[193,417]]],[87,395,'photographer'],[151,407,null,[[194,418],[248,408],[295,428]]],[187,397],[270,409,null,[[304,415],[318,433],[316,441],[344,431],[385,435],[410,417]]],[340,426,'photographer']],
court:[[457,413,null,[[539,431],[568,418],[629,426],[641,440]]],[525,435,null,[[527,417],[485,411],[435,420]]],[612,426,'photographer'],[553,430,null,[[614,426],[664,439],[665,480],[663,508],[635,522],[664,500],[664,440]]],[593,418],[718,440,null,[[750,434],[795,445],[851,451],[857,469],[885,475],[854,466],[849,448],[828,434],[820,434],[719,439]]],[870,480,null,[[848,503],[824,515],[773,519],[754,580],[765,614],[829,515]]],[723,441,'photographer'],[648,427,null,[[707,438],[694,441],[649,439]]],[669,479,'photographer']],
gardens:[[581,510,null,[[514,514],[471,523],[454,548],[430,598],[478,523]]],[616,508,'photographer'],[507,513,null,[[557,516],[639,509],[688,517],[738,518]]],[448,523,null,[[428,609],[519,639],[471,608]]],[787,552,null,[[785,520],[855,518],[889,498],[819,525]]],[759,578,null,[[758,602],[685,623],[601,612],[741,611],[754,590]]],[902,479,null,[[909,468],[944,457],[978,416],[1093,400],[984,419],[905,472]]],[945,511,null,[[983,499],[982,445],[986,417],[995,410],[1021,405],[981,417],[983,453],[983,500]]],[1010,405,'photographer'],[1147,392,null,[[1219,398],[1119,398],[1016,411]]],[1076,541,null,[[1109,540],[1114,573],[1110,608],[1103,642],[1103,540]]],[971,439,'photographer'],[1099,618,'photographer'],[1142,536,null,[[1108,537],[1112,574],[1100,611],[1132,537]]],[932,506,'photographer']],
lanes:[[461,655,null,[[483,619],[530,629],[596,660]]],[515,652],[477,631,null,[[431,638],[406,621],[452,555]]],[574,677,null,[[611,644],[642,625],[671,662]]],[533,666,'photographer'],[624,614,null,[[565,644],[504,632]]],[660,621,null,[[707,631],[754,607],[787,544],[739,613]]],[668,653],[781,656,null,[[785,629],[840,640],[893,644],[821,637]]],[857,675,null,[[837,643],[871,625],[913,623]]],[912,652],[939,651,null,[[997,651],[1030,668],[1078,652],[1096,618],[1082,639]]],[1114,640,null,[[1100,620],[1109,581],[1114,540]]],[1219,673,null,[[1204,651],[1153,657],[1127,630],[1144,653]]],[1107,657,'photographer'],[819,625,null,[[787,610],[778,561],[753,527]]],[1193,655],[613,659],[480,677],[444,650]]
};
const palette={outline:'#422239',stucco:'#ffe8a4',stone:'#efbd85',lampGlow:'#ffde80',light:'#fff2cd',shade:'#653047',leaves:['#203839','#315244','#54713e','#899744','#c4b952'],flowers:['#703142','#ab3549','#e34836','#fe8b24','#ffdf54']};

const placements=[['pottery',419,687],['kites',710,686],['spices',958,698],['chai',1195,699],['fruit',861,700],['marigold',534,701],
 ['lamp',374,427],['lamp',819,444],['lamp',891,527],['lamp',397,529],['lamp',738,593],['lamp',1231,419],
 ['bench',884,461],['bench',1052,395],['bench',287,444],['bench',1128,701],
 ['neem',361,624],['neem',889,592],['neem',1270,705]];
PC.registerWorld('jaipur',{config:{
 // [left, right, sill, cornice, bay count] for the facade and its live lights.
 palaceBays:[[280,920,0,85,13],[280,920,85,158,15],[280,920,158,220,15],
  [322,878,220,275,13],[365,835,275,320,11]],
 width:1280,height:720,defaultZoneName:'Hawa Mahal',zoomLevels:[1,1.5,2,3],defaultZoomIndex:0,
 palette,spawn:{x:532,y:511,dir:'right'},perspective:{minY:380,maxY:710,minScale:.84,maxScale:1.15},
 regions:walkableZones.map(z=>({tag:'plaza',polygon:z.polygon})),walkableZones,colliders:[
 {id:'water',x:524,y:449,w:128,h:50},
 {id:'planter',x:914,y:475,w:30,h:13},
 {id:'planter2',x:947,y:461,w:25,h:13},
 {id:'court',x:396,y:387,w:50,h:11},
 {id:'cypress',x:505,y:447,w:12,h:13},
 {id:'cypress2',x:835,y:456,w:8,h:13}
 ],foregroundProps:[],placements,
 landmarks:lore.map(([id,name,x,y,a,b])=>story(id,name,x,y,a,b,34)),
 npcSpawns:guests(visitors,[1,7,3,4,8,0,6,5,2]),
 effects:{outline:'#422239',flickerLights:[{x:330,y:491,color:'#ed922e',size:4,speed:3,phase:1}]}
}});
})(window.PixelCity);
