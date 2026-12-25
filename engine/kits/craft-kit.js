// Cached pixel scenery. Paths and walkable zones share a centreline.
(function(PC){
  'use strict';
  const R=Math.round;
  function shade(hex,delta){
    const n=parseInt(hex.slice(1),16);
    const chan=s=>Math.min(255,Math.max(0,((n>>s)&255)+R(delta)));
    return '#'+((1<<24)+(chan(16)<<16)+(chan(8)<<8)+chan(0)).toString(16).slice(1);
  }
  function rect(c,x,y,w,h,col){
    c.fillStyle=col;c.fillRect(R(x),R(y),R(w),R(h));
  }
  function line(c,x,y,X,Y,col,w=1){
    const n=Math.max(1,Math.abs(R(X-x)),Math.abs(R(Y-y)));
    for(let k=0;k<=n;k++)rect(c,x+(X-x)*k/n,y+(Y-y)*k/n,w,w,col);
  }
  function oval(c,x,y,a,b,col){
    for(let j=-R(b);j<=R(b);j++){
      const q=R(a*Math.sqrt(Math.max(0,1-j*j/(b*b))));
      rect(c,x-q,y+j,q*2+1,1,col);
    }
  }
  function rng(n){
    return ()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296);
  }
  const finishes={stone:'#bba794',sand:'#d49f63',brick:'#b56c55',wood:'#a57450',snow:'#cad9e5',slate:'#717388',steps:'#b29c86'};
  function path(c,pts,width,style='stone'){
    const base=finishes[style]||finishes.stone,rand=rng(517);
    const rows=new Map();
    // Rasterise the footprint once, then bond the pavement across joins.
    for(let i=1;i<pts.length;i++){
      const [x,y]=pts[i-1],[X,Y]=pts[i],len=Math.hypot(X-x,Y-y)||1;
      const ux=(X-x)/len,uy=(Y-y)/len;
      for(let j=Math.floor(Math.min(y,Y)-width/2);j<=Math.max(y,Y)+width/2;j++){
        let row=rows.get(j);
        if(!row){row=new Set();rows.set(j,row);}
        for(let p=Math.floor(Math.min(x,X)-width/2);p<=Math.max(x,X)+width/2;p++){
          const t=(p-x)*ux+(j-y)*uy;
          if(t<0&&i>1){
            if((p-x)**2+(j-y)**2>width*width/4)continue;
          }else if(t< -2||t>len+2||Math.abs((p-x)*uy-(j-y)*ux)>width/2)continue;
          row.add(p);
        }
      }
    }
    const bevel=shade(base,-56),rim=shade(base,36),grain=shade(base,-18);
    for(const [j,row] of rows){
      for(const x of row){
        const edge=!row.has(x-1)||!row.has(x+1);
        const mod=(j%6+6)%6;
        const joint=(x+(Math.floor(j/6)%2)*9)%18===0;
        let col=base;
        if(style==='steps'||style==='wood')col=mod===0?bevel:mod===1?rim:mod>=5?grain:base;
        else if(style!=='snow'&&style!=='sand')col=mod===0||joint?grain:mod===1?shade(base,10):base;
        if(rand()<.065)col=rand()<.46?rim:grain;
        if(edge)col=bevel;
        else if(!row.has(x-2)||!row.has(x+2))col=rim;
        rect(c,x,j,1,1,col);
      }
    }
  }
  function route(cfg,name,pts,width,count=0){
    const key='walk-'+cfg.walkableZones.length;
    for(let i=1;i<pts.length;i++){
      const [x,y]=pts[i-1],[X,Y]=pts[i],len=Math.hypot(X-x,Y-y)||1;
      const a=(X-x)/len,b=(Y-y)/len,r=width/2;
      const p=(s,t)=>[x+a*s-b*t,y+b*s+a*t];
      cfg.walkableZones.push({name,id:key+'-'+i,polygon:[p(-3,-r),p(-3,r),p(len+3,r),p(len+3,-r)]});
    }
    for(let k=0;k<count;k++){
      const lane=Math.min(2,width*.21),offset=(k%2?1:-1)*lane;
      const w=pts.map(([x,y],i)=>{
        const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)];
        const dx=b[0]-a[0],dy=b[1]-a[1],s=offset/(Math.hypot(dx,dy)||1);
        return {x:R(x-dy*s),y:R(y+dx*s)};
      });
      w.push(...w.slice(1,-1).reverse());
      const shift=Math.floor(k*w.length/count);
      w.push(...w.splice(0,shift));
      const f=.14+.67*((k*.61803399)%1);
      cfg.npcSpawns.push({id:key+'-walker-'+k,x:R(w[0].x*(1-f)+w[1].x*f),y:R(w[0].y*(1-f)+w[1].y*f),
        waypoints:w.slice(1).concat(w[0]),speed:16+(k*7)%13,pauseTime:.6+(k%4)*.35,dir:'down',skin:(k*3+1)%9});
    }
  }
  function tree(c,x,y,h,style='green'){
    const rand=rng((x*231+y*313)|0),ink='#392c37';
    const base=({green:'#5e8846',pink:'#e9899e',gold:'#cd802e',pine:'#336157'})[style]||'#5a8747';
    oval(c,x+2,y,h*.24,h*.048,'#301d3a65');
    const r=Math.max(1,R(h/30));
    rect(c,x-r,y-h*.75,r*2+1,h*.75,ink);
    rect(c,x-r+1,y-h*.7,r,h*.69,'#966047');
    for(const s of [-1,1])line(c,x,y-h*.3,x+s*h*.21,y-h*.59,ink,2);
    if(style==='pine'){
      for(let k=0;k<5;k++){
        const tip=y-h*(.46+k*.135),a=R(h*(.26-.028*k)),height=R(h*.25);
        for(let j=0;j<height;j++){
          const d=R(a*j/height);
          rect(c,x-d,tip+j,d*2+1,1,shade(base,-26+rand()*17));
          rect(c,x-d+1,tip+j,d*1.22,1,shade(base,rand()*24));
          if(j>height*.7&&rand()<.5)rect(c,x-d+1,tip+j,d*.62,1,'#c9dce4');
        }
      }
      return;
    }
    for(const [u,v,s] of [[0,.55,.25],[.22,.63,.18],[-.22,.61,.19],[.09,.78,.22],[-.11,.79,.21],[0,.89,.15]]){
      const a=h*s,b=a*.76,X=x+h*u,Y=y-h*v;
      oval(c,X,Y,a+1,b+1,ink);
      for(let j=-R(b);j<=R(b);j++){
        const z=R(a*Math.sqrt(Math.max(0,1-j*j/(b*b))));
        rect(c,X-z,Y+j,z*2+1,1,shade(base,j>b*.39?-36:j>0?-18:j<-b*.55?32:3));
      }
      for(let k=0;k<a*2;k++){
        const dx=rand()*1.74-.87,dy=(rand()*1.7-.85)*Math.sqrt(1-dx*dx);
        rect(c,X+dx*a,Y+dy*b,1+rand()*2,1+rand(),shade(base,rand()*47-22-dy*43-dx*22));
      }
    }
  }
  function lamp(c,x,y,h=36){
    const dark='#33283a';
    rect(c,x-1,y-h+6,3,h-6,dark);rect(c,x-3,y-4,7,5,dark);
    rect(c,x,y-h+7,1,h-11,'#ba946c');
    rect(c,x-4,y-h,9,11,dark);rect(c,x-3,y-h+1,7,8,'#ffa44d');
    rect(c,x-2,y-h+1,5,6,'#fff6bc');rect(c,x-5,y-h,11,2,dark);rect(c,x-2,y-h-3,5,3,dark);
  }
  function awning(c,x,y,width,color){
    rect(c,x-1,y-1,width+2,16,'#462632');
    for(let j=0;j<width;j+=6){
      const base=(j%12===0)?color:'#fff2d3',w=Math.min(6,width-j);
      rect(c,x+j,y,w,10,base);rect(c,x+j,y+10,w,4,shade(base,-32));rect(c,x+j,y+1,w,1,shade(base,24));
    }
  }
  // Cached ochre / limestone courses. Only touch the light, warm masonry
  // inside a building envelope. Deep window recesses cast a stepped shadow.
  function masonry(c,x,y,w,h,course=7){
    const frame=c.getImageData(x,y,w,h),p=frame.data,rand=rng(x*9877+y);
    let k,light;
    const shadow=d=>light-p[k-d]-p[k-d+1]-p[k-d+2]>196;
    for(let j=h-2;j>4;j--){
      for(let i=w-2;i>=3;i--){
        k=4*(j*w+i);
        const red=p[k],green=p[k+1],blue=p[k+2];
        if(red<137||blue>green+3||green>red+3||red-blue>115||green<102)continue;
        light=red+green+blue;
        const joint=j%course===0||(i+Math.floor(j/course)%2*11)%23===0;
        const grain=rand(),cold=shadow(w*4)||shadow(4)?26:shadow(8*w+4)?15:shadow(16*w+8)?6:0;
        const value=(joint?-10:j%course===1?6:0)+(grain<.05?-12:grain>.94?10:0);
        p[k]+=value-cold;p[k+1]+=value-cold;p[k+2]+=value-cold*.6;
      }
    }
    c.putImageData(frame,x,y);
  }
  PC.Craft={masonry,path,route,tree,lamp,awning,shade,rect,line,oval,rng};
})(window.PixelCity);
