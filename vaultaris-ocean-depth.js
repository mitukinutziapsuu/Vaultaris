/* Adventure-only depth sorting and silhouette occlusion for ocean scenery. */
globalThis.VaultarisOceanDepth=(()=>{
  const alphaCache=new WeakMap();
  function pixels(t){
    if(alphaCache.has(t))return alphaCache.get(t);
    const src=t.baseTexture?.resource?.source,f=t.frame;
    if(!src||!f)return null;
    try{
      const c=document.createElement('canvas');c.width=t.width;c.height=t.height;
      const g=c.getContext('2d',{willReadFrequently:true});
      g.drawImage(src,f.x,f.y,f.width,f.height,0,0,c.width,c.height);
      const data=g.getImageData(0,0,c.width,c.height).data;
      const result={data,w:c.width,h:c.height};alphaCache.set(t,result);return result;
    }catch{return null;}
  }
  function rect(sp){
    const w=sp.texture.width*sp.scale.x,h=sp.texture.height*sp.scale.y;
    const x=sp.x-(sp.anchor?.x||0)*w,y=sp.y-(sp.anchor?.y||0)*h;
    return {l:Math.min(x,x+w),r:Math.max(x,x+w),t:Math.min(y,y+h),b:Math.max(y,y+h),x,y,w,h};
  }
  function opaque(sp,r,x,y){
    const p=pixels(sp.texture);
    if(!p)return true;
    const ix=Math.floor((x-r.x)/r.w*p.w),iy=Math.floor((y-r.y)/r.h*p.h);
    return ix>=0&&iy>=0&&ix<p.w&&iy<p.h&&p.data[(iy*p.w+ix)*4+3]>48;
  }
  function covers(sp,hero,heroArt,ts){
    if(!sp.visible||!sp.texture?.valid||!hero)return false;
    const a=rect(sp),art=heroArt?.visible&&heroArt.texture?.valid?heroArt:null;
    const b=art?rect(art):{l:hero.getX(),t:hero.getY(),r:hero.getX()+hero.getWidth(),b:hero.getY()+hero.getHeight()};
    const l=Math.max(a.l,b.l),r=Math.min(a.r,b.r),t=Math.max(a.t,b.t),bt=Math.min(a.b,b.b);
    if(l>=r||t>=bt||!a.w||!a.h)return false;
    const step=Math.max(2,ts/32);
    for(let y=t+step/2;y<bt;y+=step)for(let x=l+step/2;x<r;x+=step)
      if(opaque(sp,a,x,y)&&(!art||opaque(art,b,x,y)))return true;
    return false;
  }
  function update(sp,depthY,hero,heroArt,playerY,ts){
    const front=depthY>=playerY-.001,z=hero?.getZOrder()??5;
    sp.zIndex=z+(front ? .25 : -.75)+Math.max(-.15,Math.min(.15,(depthY-playerY)*.003));
    sp.alpha=front&&covers(sp,hero,heroArt,ts) ? .5 : 1;
  }
  return {update,covers};
})();

