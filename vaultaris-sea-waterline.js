globalThis.VaultarisSeaWaterline=(()=>{
  const boundsCache=new WeakMap(),states=new WeakMap();
  function bounds(t){
    if(boundsCache.has(t))return boundsCache.get(t);
    const w=t.width,h=t.height,frame=t.frame,src=t.baseTexture.resource?.source;
    let b={left:0,top:0,right:w,bottom:h};
    if(src)try{
      const c=document.createElement('canvas');c.width=w;c.height=h;
      const g=c.getContext('2d',{willReadFrequently:true});
      g.drawImage(src,frame.x,frame.y,frame.width,frame.height,0,0,w,h);
      const a=g.getImageData(0,0,w,h).data;
      let l=w,r=0,top=h,bot=0;
      for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(a[(y*w+x)*4+3]>32){
        l=Math.min(l,x);r=Math.max(r,x+1);top=Math.min(top,y);bot=Math.max(bot,y+1);
      }
      if(r>l&&bot>top)b={left:l,top,right:r,bottom:bot};
    }catch(e){}
    boundsCache.set(t,b);return b;
  }
  function alignMidline(sp,bottom){
    const b=bounds(sp.texture),mid=(b.top+b.bottom)/2;
    const midX=(b.left+b.right)/2-sp.anchor.x*sp.texture.width;
    sp.y=bottom-midX*sp.scale.x*Math.sin(sp.rotation)-
      (mid-sp.anchor.y*sp.texture.height)*sp.scale.y*Math.cos(sp.rotation);
  }
  function anchor(sp,id,size,ts){
    const idle=VaultarisSeaApprovedArt.strip(id,0)?.[0];
    if(!idle)return;
    const b=bounds(idle);
    sp.y+=size*(idle.height-b.bottom)/idle.height-ts*.04;
  }
  function remove(sp){
    const s=states.get(sp);if(!s)return;
    sp.mask=null;
    for(const o of [s.upper,s.lowerMask,s.lower,s.splash]){
      if(o.parent)o.parent.removeChild(o);
      o.destroy();
    }
    states.delete(sp);
  }
  function update(sp,layer,now){
    let s=states.get(sp);
    if(!s){
      s={upper:new PIXI.Graphics(),lowerMask:new PIXI.Graphics(),
        lower:new PIXI.Sprite(sp.texture),splash:new PIXI.Sprite(PIXI.Texture.EMPTY)};
      for(const o of [s.upper,s.lowerMask,s.lower,s.splash])layer.addChild(o);
      sp.mask=s.upper;s.lower.mask=s.lowerMask;states.set(sp,s);
    }
    const t=sp.texture,b=bounds(t),w=t.width,h=t.height;
    const split=(b.top+b.bottom)/2,ax=sp.anchor.x,ay=sp.anchor.y;
    if(s.texture!==t||s.ax!==ax||s.ay!==ay){
      const x=-ax*w,y=-ay*h,mid=y+split;
      s.upper.clear().beginFill(0xffffff).drawRect(x,y,w,split).endFill();
      s.lowerMask.clear().beginFill(0xffffff).drawRect(x,mid,w,h-split).endFill();
      s.texture=t;s.ax=ax;s.ay=ay;
    }
    for(const o of [s.upper,s.lowerMask,s.lower]){
      o.position.copyFrom(sp.position);o.scale.copyFrom(sp.scale);o.rotation=sp.rotation;
      o.visible=sp.visible;
    }
    s.lower.texture=t;s.lower.anchor.set(ax,ay);s.lower.alpha=sp.alpha*.3;
    s.lower.tint=sp.tint;s.lower.zIndex=sp.zIndex+.01;
    const splash=VaultarisSeaApprovedArt.splash(Math.floor(now/120)%4);
    s.splash.visible=sp.visible&&!!splash;
    if(splash){
      s.splash.texture=splash;s.splash.anchor.set(.5,.5);
      const lx=((b.left+b.right)/2-ax*w)*sp.scale.x;
      const ly=(split-ay*h)*sp.scale.y;
      const c=Math.cos(sp.rotation),sn=Math.sin(sp.rotation);
      s.splash.position.set(sp.x+lx*c-ly*sn,sp.y+lx*sn+ly*c);
      s.splash.width=(b.right-b.left)*Math.abs(sp.scale.x);
      s.splash.height=s.splash.width*.20;
      s.splash.alpha=sp.alpha;s.splash.zIndex=sp.zIndex+.02;
    }
  }
  return {update,remove,anchor,alignMidline,bounds};
})();
