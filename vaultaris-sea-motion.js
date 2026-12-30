// Render articulated sea sprites from their transparent source frames.
// Each profile controls a different part of the creature's silhouette.
globalThis.VaultarisSeaMotion=(()=>{
  const profiles={
    coralhermit:'shell',ribboneel:'wave',glassjelly:'bell',sawtoothreeffish:'dart',
    fancoralwalker:'fan',armoredshrimp:'coil',anchorsnail:'shell',lanternangler:'lure',
    seaweedmimic:'fan',spikedurchin:'pulse',flyingfish:'fin',spongegolem:'heavy',
    blueringsquid:'coil',sandray:'fin',ventcrab:'scuttle',shellbeetle:'shell',
    seahorseduelist:'dart',pearloysterbeast:'shell',ghostoctopus:'wave',wrecklantern:'lure',
    reefmanta:'fin',coralstag:'fan',barnacleball:'roll',seasnake:'wave',
    tideturtle:'shell',saltcrystalgolem:'heavy',lionfish:'fan',abyssshark:'dart',
    combjelly:'bell',giantclam:'shell',octopus:'wave',cathedral:'fan',admiral:'heavy',
    bellhermit:'bell',diver:'heavy',voltqueen:'pulse',leviathan:'roll',
    goldangler:'lure',abysswhale:'fin',octopusfinal:'wave'
  };
  const cache=new Map(), sources=new Map();
  function strip(id,row,skill=''){
    if(!id.startsWith('sea_'))return null;
    const reviewed=globalThis.VaultarisSeaApprovedArt?.strip(id,row);
    if(reviewed)return reviewed;
    const original=globalThis.VaultarisOceanCreaturesArt?.strip(id,row,skill);
    if(original)return original;
    const baked=globalThis.VaultarisSeaAnimationManifest?.[id];
    if(baked){
      const atlasKey='atlas/'+id;
      if(!sources.has(atlasKey))sources.set(atlasKey,PIXI.Texture.from(baked.file));
      const atlas=sources.get(atlasKey);if(!atlas.valid)return null;
      const line=row===0?0:row===3?2:row===1?(baked.actions[skill]===6?6:1):(baked.actions[skill]??4);
      const key=atlasKey+'/'+line;
      if(!cache.has(key))cache.set(key,Array.from({length:8},(_,i)=>
        new PIXI.Texture(atlas.baseTexture,new PIXI.Rectangle(i*128,line*128,128,128))));
      return cache.get(key);
    }
    const name=id.slice(4),profile=profiles[name]||'wave',key=id+'/'+row+'/'+skill;
    if(cache.has(key))return cache.get(key);
    if(!sources.has(id))sources.set(id,PIXI.Texture.from('assets/EnemyBehaviorArt/'+id+'.png'));
    const atlas=sources.get(id),source=atlas.baseTexture?.resource?.source;
    if(!atlas.valid||!source)return null;
    const seed=[...name+skill].reduce((n,c)=>((n*31+c.charCodeAt(0))>>>0),7);
    const phase=(seed%628)/100, intensity=.72+(seed%9)/30;
    const arc=(seed%5)-2, recoil=(seed%3)+1;
    const tx=[];
    for(let frame=0;frame<8;frame++){
      const canvas=document.createElement('canvas');canvas.width=canvas.height=128;
      const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=false;
      const t=frame/8*Math.PI*2,attack=row===2?Math.sin(frame/7*Math.PI):row===3?frame/7:0;
      const amp=(row===0?2:row===1?5:row===2?8:4)*intensity;
      for(let y=0;y<128;y++){
        const u=1-y/128,flex=Math.sin(t+phase-u*3);
        let dx=0,stretch=0,dy=0;
        if(profile==='wave')dx=amp*Math.sin(t+phase-u*8)*u;
        if(profile==='fin')stretch=amp*flex*u*.9;
        if(profile==='fan'){stretch=amp*flex*u;dx=amp*.25*flex*u;}
        if(profile==='bell'){stretch=amp*flex*.8;dy=amp*.35*flex;}
        if(profile==='shell'){dx=amp*.28*flex*u;stretch=-attack*3*u;}
        if(profile==='heavy'){dx=amp*.45*flex*u+attack*3*u;dy=amp*.2*flex;}
        if(profile==='scuttle'){dx=amp*Math.sin(t*2+u*4)*u;}
        if(profile==='coil'){dx=amp*Math.sin(t+u*6)*u;stretch=attack*3*u;}
        if(profile==='dart'){dx=amp*.4*flex*u+attack*6*u;}
        if(profile==='lure'){dx=amp*Math.sin(t+u*5)*u;stretch=amp*.3*flex;}
        if(profile==='pulse'){stretch=amp*.65*flex*u;}
        if(profile==='roll'){dx=amp*Math.sin(t+u*3)*u;stretch=amp*.25*flex;}
        if(row===2||row===3){
          dx+=attack*arc*2*u*Math.sin(u*Math.PI);
          stretch+=attack*recoil*u*u;
        }
        const w=Math.round(128+stretch*2),xx=Math.round(dx-stretch);
        const yy=Math.round(y+dy*u-(row===1?Math.max(0,Math.sin(t))*2*u:0));
        ctx.drawImage(source,frame*128,row*128+y,128,1,xx,yy,w,1);
      }
      tx.push(PIXI.Texture.from(canvas));
    }
    cache.set(key,tx);
    return tx;
  }
  return {strip,profiles,clear(){cache.clear();sources.clear();}};
})();
