/* Waterfront masonry, garden planting and district-scale circulation.
 * All painting here happens once per backdrop. */
(function (PC) {
  'use strict';
  const hash=PC.MathUtils.hash2D;
  const round=Math.round;

  function detail(g) {
    const {rect,frame,line,poly,oval,sign,ink,p,ctx,shadow}=g;
    function pavement(edge,colors,step=9,drop=0) {
      const [border,base,lit,cast]=colors;
      const top=new Int16Array(1281);
      let left=1280,right=0;
      for(let i=1;i<edge.length;i++) {
        const [a,b]=edge[i-1],[c,d]=edge[i];
        left=Math.min(left,a);right=Math.max(right,c);
        for(let x=a;x<=c;x++) top[x]=round(b+(d-b)*(x-a)/(c-a));
      }
      for(let x=left;x<right;x++){
        const y=top[x];
        rect(x,y,1,(drop||720)-y,base);
      }
      for(let y=0;y<720;y+=step) {
        for(let x=left+1+(y/step%2)*step;x<right-step*2;x+=step*2) {
          if (y<Math.max(top[x],top[x+step*2])||(drop&&y>drop-step)) continue;
          const k=hash(x,y);
          rect(x,y,step*2,step,border);
          rect(x+1,y+1,step*2-1,step-1,k<.22?cast:base);
          rect(x+1,y+1,step*2-1,1,lit);
          if(k>.7)rect(x+3,y+step-2,step-3,1,border);
        }
      }
      for(let i=1;i<edge.length;i++) {
        const [x,y]=edge[i-1],[a,b]=edge[i];
        for(let j=0;j<8;j++)line(x,y+j,a,b+j,[ink,lit,lit,base,cast,cast,ink,border][j]);
      }
    }
    function fence(x,y,u,v,n,high=14,light=p.light,trim=p.shade) {
      const dx=(u-x)/n,dy=(v-y)/n;
      for(let i=0;i<=n;i++){
        const a=x+round(i*dx),b=y+round(i*dy);
        frame(a-3,b-high-4,7,high+5,trim);rect(a-2,b-high-1,1,high-1,light);
        frame(a-4,b-high-5,9,4,light);
        if(i===n) break;
        for(let j=1;j<6;j++) rect(a+round(dx*j/6),b+round(dy*j/6)-high+2,1,high-2,ink);
        line(a+3,b-high,a+dx-3,b-high+dy,ink,3);
        line(a+4,b-high,a+dx-3,b-high+dy,light);
        line(a+2,b-3,a+dx,b+dy-3,ink);
      }
    }
    function steps(x,y,w,n,offset=0,face=p.paving,lit=p.light,shade=p.shade){
      for(let i=0;i<n;i++){
        const a=x+round(i*offset),b=y+i*5;
        rect(a,b,w,5,shade);rect(a,b,w,1,lit);rect(a,b+1,w,2,face);
        for(let k=a;k<a+w;k+=20)rect(k,b,1,3,shade);
        for(const k of [a-4,a+w-2])frame(k,b,7,6,lit);
      }
      for(const k of [x-1,x+w]) {
        line(k,y-10,k+n*offset,y+n*5-10,ink,3);
        line(k,y-11,k+n*offset,y+n*5-11,lit);
        for(let i=0;i<n;i+=3)rect(k+round(i*offset),y+i*5-9,2,10,ink);
      }
    }
    function bloom(x,y,w,hue=p.flowers) {
      shadow(x+w/2,y,w/2+4,4);
      frame(x,y-9,w,10,p.stone);rect(x+1,y-4,w-1,2,p.shade);
      frame(x-2,y-12,w+4,5,p.stucco);
      for(let a=0;a<w;a+=6) g.cluster(x+a+3,y-13,5+round(4*hash(a,y)),p.leaves,a+y);
      for(let a=0;a<w;a+=3){
        const u=round(hash(a,y)*9);
        rect(x+a,y-12-u,3,3,hue[1+u%3]);rect(x+a,y-13-u,2,1,hue[4]);
      }
    }
    function bricks(x,y,w,h,lit,dark,seed=0){
      for(let r=0;r<h-3;r+=4){
        for(let k=r%8?1:5;k<w-8;k+=8){
          const q=hash(x+k+seed,y+r);
          if(q<.18) rect(x+k,y+r,7,3,dark);
          if(q>.6) rect(x+k,y+r,7,1,lit);
        }
      }
    }
    function bunting(x,y,u,v,n,drop,colors,lamp=false){
      let a=x,b=y;
      for(let i=1;i<=n+1;i++){
        const f=i/(n+1),ax=round(x+(u-x)*f),by=round(y+(v-y)*f+4*drop*f*(1-f));
        line(a,b,ax,by,ink);
        if(i<=n){
          const col=colors[i%colors.length];
          if(lamp){
            rect(ax-1,by,2,17,ink);oval(ax,by+8,5,7,ink);oval(ax,by+8,4,6,col);
            rect(ax-2,by+4,2,6,p.light);rect(ax,by+15,1,4,p.lampGlow);
          }else poly([[ax-4,by],[ax+5,by+1],[ax+1,by+11]],col,ink);
        }
        a=ax;b=by;
      }
    }
    return {pavement,fence,steps,bloom,bricks,bunting};
  }
  PC.QuayKit={detail};
})(window.PixelCity);
