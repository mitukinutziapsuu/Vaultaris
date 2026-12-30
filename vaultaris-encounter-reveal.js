/* Encounter portraits use the same art as the triggering enemy. */
globalThis.VaultarisEncounterReveal=(()=>{
  const native=new Map(),norm=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]/g,'');
  function install(data){
    const layout=data.layouts.find(l=>l.name==='Adventure');
    const batch=layout.objects.find(o=>o.name==='EnemyBatch4');
    const resources=new Map(data.resources.resources.map(r=>[r.name,r.file||r.name]));
    const defs=data.variables.find(v=>v.name==='EnemyDefinitions').children;
    for(const def of defs){
      const id=def.children.find(c=>c.name==='Id')?.value;
      const sprite=def.children.find(c=>c.name==='Sprite')?.value;
      if(!['EnemyBatch4','EnemyToken'].includes(sprite)||!id)continue;
      const prefix=norm(id.replace(/^(enemy_|boss_)/,''));
      const candidates=batch.animations.filter(a=>norm(a.name.split('_')[0]).startsWith(prefix));
      const animation=candidates.find(a=>/_Combat_Ready$/i.test(a.name))||
        candidates.find(a=>/_Attack$/i.test(a.name))||
        candidates.find(a=>/_TelegraphAttack$/i.test(a.name))||
        candidates.find(a=>/_Idle$/i.test(a.name));
      const frames=animation?.directions?.[0]?.sprites?.map(s=>resources.get(s.image)||s.image)||[];
      if(frames.length)native.set(id,frames);
    }
  }
  function paths(id){
    const art=VaultarisWorldArt.idFor(id);
    if(art?.startsWith('sea_')&&VaultarisOceanCreaturesArt.designs[art.slice(4)])return [];
    return art?['assets/EnemyBehaviorArt/'+art+'.png']:(native.get(id)||[]);
  }
  function update(scene){
    const v=scene.getVariables(),active=v.get('RevealActive').getAsBoolean();
    // The generated reveal objects can retain their old animation and tween scales.
    for(const n of ['RevealPanel','RevealEnemy1','RevealEnemy2','RevealEnemy3'])
      for(const o of scene.getObjects(n))o.hide(true);
    let st=scene.__encounterReveal;
    if(!active){if(st)st.root.visible=false;return;}
    const id=scene.getGame().getVariables().get('SnapEnemyId').getAsString().toLowerCase();
    const t=v.get('RevealT').getAsNumber(),layer=scene.getLayer('UI');
    if(!st){
      const root=new PIXI.Container(),box=new PIXI.Graphics(),sprite=new PIXI.Sprite(PIXI.Texture.EMPTY);
      root.zIndex=20000;sprite.anchor.set(.5);root.addChild(box,sprite);
      layer.getRendererObject().addChild(root);st=scene.__encounterReveal={root,box,sprite,id:''};
    }
    st.root.visible=true;
    const w=layer.getCameraWidth(),h=layer.getCameraHeight(),cx=layer.getCameraX(),cy=layer.getCameraY();
    const size=Math.min(256,w*.8,h*.8),half=size/2;
    st.root.position.set(cx,cy);
    const opacity=Math.max(0,Math.min(1,t/.15,(1-t)/.15));
    st.root.alpha=opacity;
    if(st.size!==size){
      st.size=size;
      const g=st.box;g.clear();
      g.beginFill(0x112a30,.98);g.drawRoundedRect(-half,-half,size,size,5);g.endFill();
      g.lineStyle(3,0xd4a65d,1);g.drawRoundedRect(-half+2,-half+2,size-4,size-4,4);
      g.lineStyle(1,0x73928a,.8);g.drawRoundedRect(-half+8,-half+8,size-16,size-16,3);
      for(const x of [-1,1])for(const y of [-1,1]){
        g.beginFill(0xf1cb82,1);g.drawCircle(x*(half-7),y*(half-7),3);g.endFill();
      }
    }
    const art=VaultarisWorldArt.idFor(id);
    if(st.id!==id){st.id=id;st.frames=[];st.loaded=false;st.sprite.visible=false;}
    if(!st.loaded){
      st.frames=art?(VaultarisWorldArt.strip(art,3)||[]):
        (native.get(id)||[]).map(f=>PIXI.Texture.from(f));
      st.loaded=st.frames.length>0&&st.frames.every(f=>f.valid);
    }
    st.sprite.visible=st.loaded;
    if(!st.loaded)return;
    const frame=st.frames[Math.floor(Math.max(0,t)*9)%st.frames.length];
    st.sprite.texture=frame;st.sprite.position.set(0,0);
    const scale=(size-32)/Math.max(frame.width,frame.height);
    st.sprite.scale.set(scale);
  }
  return {install,paths,update};
})();
