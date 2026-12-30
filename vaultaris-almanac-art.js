globalThis.VaultarisAlmanacArt = (() => {
  const p=gdjs.projectData, resources=p.resources.resources;
  const defs=p.variables.find(v=>v.name==='EnemyDefinitions').children, framesById={};
  for(const d of defs){
    const q=Object.fromEntries(d.children.map(c=>[c.name,c.value]));
    if(!q.KitTrigger)continue;
    const id=q.Id||q.EnemyId, key=id.replace(/^(enemy_|boss_)/,'').toLowerCase();
    const files=resources.filter(r=>r.name.toLowerCase().includes('_'+key+'_idle_frame_'));
    const numbered=new Map();
    for(const r of files.sort((a,b)=>Number(!a.name.includes('Level_'))-Number(!b.name.includes('Level_')))){
      const m=r.name.match(/_Idle_frame_(\d+)\.png$/i); if(m&&!numbered.has(+m[1]))numbered.set(+m[1],r.name);
    }
    let frames=[...numbered].sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
    if(!frames.length){const single=resources.find(r=>r.name.toLowerCase()===key+'_idle.png');if(single)frames=[single.name];}
    if(frames.length)framesById[id]=frames;
  }
  const loaded=new WeakMap();
  function hide(scene){if(scene.__vaAlmanacPortrait)scene.__vaAlmanacPortrait.visible=false;}
  function draw(scene,id,x,y,w,h){
    let textures;
    const art=globalThis.VaultarisWorldArt?.idFor(id);
    if(art&&globalThis.VaultarisSeaApprovedIds?.has(art)){
      textures=VaultarisSeaApprovedArt.strip(art,0);
      if(!textures)return false;
    }else{
      const files=framesById[id];if(!files)return false;
      const game=scene.getGame(), manager=game.getImageManager();
      let cache=loaded.get(game);if(!cache){cache=new Map();loaded.set(game,cache);}
      if(!cache.has(id)){
        cache.set(id,false);
        Promise.all(files.map(f=>manager.loadResource(f))).then(()=>cache.set(id,true)).catch(()=>cache.delete(id));
      }
      if(!cache.get(id))return false;
      textures=files.map(f=>manager.getPIXITexture(f));
      if(textures.some(t=>t===manager.getInvalidPIXITexture()||!t.valid))return false;
    }
    let sprite=scene.__vaAlmanacPortrait;
    if(!sprite){sprite=new PIXI.Sprite(textures[0]);scene.getLayer('UI').getRendererObject().addChild(sprite);scene.__vaAlmanacPortrait=sprite;}
    const frame=Math.floor(performance.now()/120)%textures.length;
    sprite.texture=textures[frame];sprite.visible=true;sprite.zIndex=1000;
    if(sprite.parent) sprite.parent.setChildIndex(sprite,sprite.parent.children.length-1);
    const tw=sprite.texture.width,th=sprite.texture.height,scale=Math.min(w/tw,h/th);
    sprite.scale.set(scale);sprite.position.set(x+(w-tw*scale)/2,y+(h-th*scale)/2);
    return true;
  }
  return {has:id=>!!framesById[id]||!!globalThis.VaultarisSeaApprovedIds?.has(globalThis.VaultarisWorldArt?.idFor(id)),draw,hide,framesById};
})();
