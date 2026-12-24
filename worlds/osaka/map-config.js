/* Dotonbori from above Ebisu Bridge at blue hour. The same survey line
   drives the banks, reflections, pedestrian paths and the cruise route. */
(function(PC){
 'use strict';
 const {zone,story,guests}=PC.WorldLayout;
 const nodes=[[0,312],[260,375],[500,345],[905,255],[1110,235],[1280,270]];
 function bank(x){
   for(let i=1;i<nodes.length;i++){
     const a=nodes[i-1],b=nodes[i];
     if(x<=b[0])return Math.round(a[1]+(x-a[0])*(b[1]-a[1])/(b[0]-a[0]));
   }
   return 270;
 }
 function strip(from,to,top,bottom){
   const xs=[from,...nodes.map(p=>p[0]).filter(x=>x>from&&x<to),to];
   return xs.map(x=>[x,bank(x)+top]).concat(xs.reverse().map(x=>[x,bank(x)+bottom]));
 }
 const path=(id,name,polygon)=>({id,name,polygon});
 const bridge=[[514,303],[660,269],[718,366],[826,441],[672,492],[602,390]];
 const road=[[584,720],[665,678],[751,661],[875,626],[1020,609],[1190,630],[1280,624]];
 const walkableZones=[
   path('ebisu','Ebisu Bridge',bridge),
   path('lantern','Soemoncho Lane',strip(8,457,-58,-17)),
   path('north','Shinsaibashi Steps',strip(448,823,-59,-16)),
   path('wheel','Ebisu Tower Landing',strip(815,1276,-56,-16)),
   zone('station','Viaduct Alley',281,203,53,144),
   zone('gallery','Shinsaibashi Arcade',563,196,68,110),
   path('templeLanding','Stone Lantern Walk',strip(9,380,129,169)),
   path('cruise','Tombori Cruise Wharf',strip(370,683,128,168)),
   path('south','Minami Plaza',strip(655,912,128,185)),
   path('riverside','Tombori River Walk',strip(904,1274,130,174)),
   zone('steps','Hozenji Steps',163,471,51,163),
   zone('court','Hozenji Courtyard',16,607,216,89),
   zone('bazaar','Doguyasuji Kitchen Street',207,617,443,56),
   zone('stage','Namba Theatre Lane',363,521,60,108),
   path('east','Ebisubashi-suji',[[617,493],[773,411],[815,445],[808,582],[854,597],[826,622],[676,660],[620,652]]),
   zone('backstreet','Ukiyo Koji',1081,393,51,179),
   path('grill','Kani Terrace',[[791,555],[1068,552],[1093,536],[1268,544],[1268,605],[1129,595],[1027,577],[839,608],[788,597]])
 ];
 const stops=[
   [78,296,'Osaka Castle','Look between the green tiled roofs and the rail line.','The pale stone ramparts climb in terraces to the keep.'],
   [305,223,'Loop Line','The overhead train crosses the old lanes.','Follow the orange stripe as it vanishes behind the rooftops.'],
   [421,313,'Umeda Sky Building','Twin towers frame a disk of sunset.','The circular observatory hangs between the towers.'],
   [598,216,'Shinsaibashi','Glass ribs arch over the covered arcade.','Rain taps on the roof above the evening crowd.'],
   [739,247,'Octopus lantern','An enormous octopus hangs above the hot plates.','Each round pan has an iron mold for turning balls of batter.'],
   [916,219,'Tsutenkaku','Look up past the rooftops to the lattice tower.','The lights climb the steel frame to the observation deck.'],
   [1158,208,'Ebisu Tower','Little cabins travel up a narrow wheel.','From the top the bridge looks like a silver ribbon.'],
   [657,383,'Ebisu Bridge','Stand at the bend to see both reaches of the canal.','A low cruise boat disappears under the bridge before emerging downstream.'],
   [102,629,'Hozenji','Worshippers pour water on the stone figure.','A coat of green moss covers the carving.'],
   [276,648,'Takoyaki cart','Watch the steam above the griddle.','The cook uses a pick to turn the octopus dumplings.'],
   [389,554,'Dotonbori theatre district','Theatres once drew people to this canal in droves.','The banners beside the entrance announce tonight’s performance.'],
   [398,513,'Tombori cruise','The boarding dock juts out over the water.','Look for the yellow launch and its string of reflected lanterns.'],
   [685,529,'Minami taiko','Drummers in short happi coats face the canal.','Watch their sticks as the lanterns start to flicker.'],
   [919,576,'Kani restaurant','A huge mechanical crab guards the restaurant.','The claws rock above the door one after the other.'],
   [1106,467,'Ukiyo Koji','Two rows of lanterns lead into a narrow back alley.','Small wooden counters open just as the signs light up.'],
   [1219,571,'Fugu lantern','Look for the round pufferfish above the grill.','Painted markings turn a paper lantern into a fish.']
 ].map(([x,y,n,a,b],i)=>story('osaka'+i,n,x,y,a,b,35));
 const crowds={};
 // Each loop follows the local grade, with intermittent stops at doors.
 function route(id,pts,num,step=7){
   const rows=crowds[id]=[];
   for(let i=0;i<num;i++){
     const offset=((i%3)-1)*step;
     const line=pts.map(([x,y])=>[x+Math.round(offset*(id==='bridge'?-1.2:.47)),y+offset]);
     if(i%2)line.reverse();
     const j=i%(line.length-1),k=(i+.5)/num,a=line[j],b=line[j+1];
     const x=Math.round(a[0]*(1-k)+b[0]*k),y=Math.round(a[1]*(1-k)+b[1]*k);
     const course=line.slice(j+1).concat(line.slice(0,-1).reverse(),line.slice(1,j+1));
     rows.push([x,y,i===2?'umbrella':null,course]);
   }
 }
 route('bridge',[[610,280],[646,346],[704,415],[734,460],[756,497]],11,12);
 route('station',[[298,230],[310,332],[384,319],[516,302]],5);
 route('temple',[[76,650],[172,647],[180,506],[272,527]],6);
 route('shopping',[[605,221],[587,289],[643,273],[752,252],[871,224]],8);
 route('lanterns',[[23,283],[127,310],[213,331],[309,338]],5);
 route('east',[[883,222],[1046,207],[1156,209],[1249,228]],5);
 route('wharf',[[207,510],[270,527],[380,507],[503,492],[663,454]],6);
 route('theatre',[[388,525],[399,637],[487,642],[571,655]],5);
 route('cooks',[[165,664],[294,647],[370,647]],4);
 route('namba',[[650,638],[686,591],[668,531],[696,504],[792,472]],6);
 route('night',[[768,437],[922,409],[1039,394],[1164,396],[1244,411]],7);
 route('dining',[[862,580],[971,569],[1106,565],[1103,464],[1107,399]],7,5);
 route('grill',[[1115,554],[1195,562],[1250,560]],3,4);
 crowds.listeners=[[721,564,'busker'],[736,571,null,null,'up'],[765,573,null,null,'up'],[757,568,null,null,'up'],[747,580,null,null,'up'],[1188,594,null,null,'left'],[1202,591,null,null,'left'],[1074,580,null,null,'right'],[694,407,'photographer'],[355,505,'photographer'],[55,636,null,null,'up'],[1169,213,'photographer'],[322,634,null,null,'up']];
 const placements=[
   ['noodles',1154,624],['crates',1082,612],['crates',214,593],
   ['taiko',746,551],['bicycle',536,670],['bicycle',23,262],
   ['yatai',271,619],['machine',349,617],['machine',568,300],
   ['planter',140,694],['planter',467,673],['planter',975,593],
   ['lamp',610,408],['lamp',710,351],['lamp',665,499],['lamp',812,453],
   ['lantern',121,632],['lantern',30,680],['lantern',1072,592],['lantern',1137,540],
   ['bench',93,674],['bench',650,590],['trees',810,540],
   ['planter',1231,595],['lamp',231,365],['lamp',465,338],['lamp',895,243],
   ['trees',270,292],['planter',1125,184],['trees',52,267],['trees',20,596],['planter',110,608],['trees',595,667],['trees',1262,557],
   ['board',437,625],['board',855,558],['board',1040,555],
 ];
 const fronts=[["temple",-5,604,176,148],["playhouse",425,616,191,185],["crab",821,550,258,178],["fugu",1134,536,162,121],["sake",216,752,310,92],["taxiway",854,745,441,47]];
 for(const [id,x,y,w] of fronts)placements.push([id,x+Math.floor(w/2),y]);
 PC.registerWorld('osaka',{config:{
   width:1280,height:720,defaultZoneName:'Minami',zoomLevels:[1,1.5,2,3],defaultZoomIndex:0,
   palette:{outline:'#141127',light:'#fff1cc',lampGlow:'#ffeb89',stucco:'#d29499',stone:'#b38b9a',shade:'#483357',
     leaves:['#17182f','#203448','#225957','#3b8160','#97a843']},
   spawn:{x:649,y:376,dir:'down'},
   perspective:{minY:190,maxY:680,minScale:.74,maxScale:1.08},
   fronts,bank,nodes,bridge,road,strip,regionMaskMode:'compiled',walkableZones,
   regions:[{tag:'road',polygon:road.map(([x,y])=>[x,y]).concat(road.slice().reverse().map(([x,y])=>[x,y+70]))},{tag:'water',polygon:strip(0,1280,0,120)},...walkableZones.map(w=>({tag:'plaza',polygon:w.polygon}))],
   placements,colliders:[],foregroundProps:[],landmarks:stops,npcSpawns:guests(crowds,[4,0,7,3,6,1,8,2,5]),
   effects:{beacons:[{x:926,y:10,coreSize:2,glowSize:6,speed:2.5,phase:1}]}
 }});
})(window.PixelCity);
