// Roaming residents use the existing, transparent NPC idle artwork.
globalThis.VaultarisCrowd = (() => {
  const art=['Deckhand','HarborKeeper','DeckTrainer','StoneMerchant','WanderingArtificer',
    ...Array.from({length:15},(_,i)=>'Resident'+String(i+1).padStart(2,'0'))];
  const framesFor=name=>Array.from({length:12},(_,i)=>
    'assets/'+(name.startsWith('Resident')?'ResidentIdle/':'vaultaris-npc/')+
    name+'_'+String(i+1).padStart(2,'0')+'.png');
  const loading=new WeakMap();
  const portraitIndices=new Map();
  const portraitFrames=new Map();
  function showPortrait(scene,animation,x=0,y=0,size=100){
    let sprite=scene.__residentPortrait;
    if(!animation||!portraitFrames.has(animation)){
      if(sprite)sprite.visible=false;
      return;
    }
    if(!sprite){
      sprite=new PIXI.Sprite(PIXI.Texture.EMPTY);
      sprite.zIndex=20000;
      scene.getLayer('UI').getRendererObject().addChild(sprite);
      scene.__residentPortrait=sprite;
    }
    const file=portraitFrames.get(animation);
    const im=scene.getGame().getImageManager();
    // NPC spawning waits for these resources. Use the very same texture as
    // the idle animation, avoiding a separate URL or placeholder sprite.
    const tex=im.getPIXITexture(file);
    sprite.visible=!!tex?.valid&&tex!==im.getInvalidPIXITexture();
    if(!sprite.visible)return;
    sprite.texture=tex;
    if(tex.valid&&tex.width&&tex.height){
      const scale=Math.min(size/tex.width,size/tex.height);
      sprite.scale.set(scale);
      sprite.position.set(x+(size-tex.width*scale)/2,y+(size-tex.height*scale)/2);
    }
  }
  function ensure(game,name) {
    let states=loading.get(game);
    if(!states){states=new Map();loading.set(game,states);}
    if(!states.has(name)) {
      const state={first:false,all:false};states.set(name,state);
      const frames=framesFor(name),im=game.getImageManager();
      im.loadResource(frames[0]).then(()=>{
        state.first=true;
        return Promise.all(frames.slice(1).map(f=>im.loadResource(f)));
      }).then(()=>{state.all=true;}).catch(()=>{states.delete(name);});
    }
    return !!states.get(name)?.first;
  }
  function ready(game,name){return !!loading.get(game)?.get(name)?.all;}
  // GDevelop constructs sprite animation frames before on-demand images finish
  // loading. Those frames retain the invalid texture. Render residents from
  // the image manager's live textures instead of displaying that cached frame.
  function renderTokens(scene,tokens){
    const im=scene.getGame().getImageManager();
    const sprites=scene.__residentSprites ||= new Map();
    const alive=new Set();
    for(const token of tokens){
      const npc=forMap(scene.getVariables().get('AdvLoadedMapId').getAsString()).find(n=>n.id===token.__npcId);
      if(!npc)continue;
      const id=token.getUniqueId();alive.add(id);
      token.setOpacity(0);
      let entry=sprites.get(id);
      const files=framesFor(npc.animation);
      const first=im.getPIXITexture(files[0]);
      if(!first?.valid||first===im.getInvalidPIXITexture()){
        if(entry)entry.sprite.visible=false;
        continue;
      }
      if(!entry){
        const sprite=new PIXI.Sprite(first);
        scene.getLayer(token.getLayer()).getRendererObject().addChild(sprite);
        entry={sprite,start:performance.now()};sprites.set(id,entry);
      }
      const index=ready(scene.getGame(),npc.animation)?Math.floor((performance.now()-entry.start)/120)%files.length:0;
      const frame=im.getPIXITexture(files[index]);
      entry.sprite.texture=frame?.valid&&frame!==im.getInvalidPIXITexture()?frame:first;
      entry.sprite.visible=true;
      entry.sprite.position.set(token.getX(),token.getY());
      entry.sprite.width=token.getWidth();entry.sprite.height=token.getHeight();
      entry.sprite.zIndex=token.getZOrder();
    }
    for(const [id,entry] of sprites)if(!alive.has(id)){
      entry.sprite.destroy();sprites.delete(id);
    }
  }
  function install(data) {
    const adventure=data.layouts.find(l=>l.name==='Adventure');
    // The exported NpcPortrait instance contains the GDevelop placeholder.
    // Portraits are rendered from the token's idle texture instead.
    adventure.instances=adventure.instances.filter(i=>i.name!=='NpcPortrait');
    const targets=adventure.objects.filter(o=>['NpcToken','NpcPortrait'].includes(o.name));
    const resources=new Set(data.resources.resources.map(r=>r.name));
    for(const type of art) {
      const name=type+'_Idle';
      const frames=framesFor(name);
      portraitFrames.set(name,frames[0]);
      for(const file of frames) {
        if(!resources.has(file)) {
          data.resources.resources.push({name:file,file,kind:'image',smoothed:false,userAdded:true,metadata:''});
          resources.add(file);
        }
        // Load only the residents actually present on this map.
      }
      for(const obj of targets) {
        if(obj.animations.some(a=>a.name===name)) continue;
        obj.animations.push({name,useMultipleDirections:false,directions:[{
          looping:true,timeBetweenFrames:0.12,
          sprites:frames.map(image=>({image,points:[],originPoint:{name:'origine',x:0,y:0},
            centerPoint:{automatic:true,name:'centre',x:0,y:0}}))
        }]});
        if(obj.name==='NpcToken'&&!obj.animations.some(a=>a.name===name+'_Still'))
          obj.animations.push({name:name+'_Still',useMultipleDirections:false,directions:[{
            looping:false,timeBetweenFrames:.12,sprites:[{image:frames[0],points:[],
              originPoint:{name:'origine',x:0,y:0},centerPoint:{automatic:true,name:'centre',x:0,y:0}}]
          }]});
      }
      const portrait=targets.find(o=>o.name==='NpcPortrait');
      if(portrait) {
        const portraitName=name+'_Portrait';
        let index=portrait.animations.findIndex(a=>a.name===portraitName);
        if(index<0) {
          index=portrait.animations.length;
          portrait.animations.push({name:portraitName,useMultipleDirections:false,directions:[{
            looping:false,timeBetweenFrames:0.12,
            sprites:[{image:frames[0],points:[],originPoint:{name:'origine',x:0,y:0},
              centerPoint:{automatic:true,name:'centre',x:0,y:0}}]
          }]});
        }
        portraitIndices.set(name,index);
      }
    }
  }
  const land=[
    ['Trail Wanderer',0,'I packed for a heroic journey. Somehow I brought six spoons and no food.'],
    ['Retired Adventurer',2,'I retired yesterday. Then I got lost on the way home.'],
    ['Hopeful Cartographer',4,'My map is wonderfully accurate everywhere I have already been.'],
    ['Stone Trader',3,'A stone with a story costs extra. Most of mine are excellent listeners.'],
    ['Quiet Pilgrim',1,'Everyone asks the island for something. I thought I might try listening.'],
    ['Unlucky Scout',0,'The safe path had a sign. I would like to speak to whoever wrote it.'],
    ['Patient Fighter',2,'I practice my stance every morning. The mud practices its grip.'],
    ['Odd Tinkerer',4,'I fixed my compass. It now points confidently toward my other broken compass.'],
    ['Wandering Scholar',1,'The books disagree about the island. I came to ask the island.'],
    ['Weary Traveler',3,'I was looking for a fresh start. I found very fresh blisters.'],
    ['Fledgling Seeker',2,'I thought courage would arrive with the boots. The boots arrived alone.'],
    ['Lantern Keeper',1,'A light helps you see the road. It also helps the road see you.'],
    ['Moss Collector',3,'I collect harmless moss. This one has not signed the agreement.'],
    ['Lost Courier',0,'The letter says urgent. I have been lost long enough for it to become historical.'],
    ['Wary Devotee',1,'I followed a sign from the gods. In hindsight, it was a very ordinary sign.']
  ];
  const deck=[
    ['Deckhand',0,'The first time I saw the decks I thought we had reached safety. I was counting the exits before we docked.'],
    ['Harbor Watcher',1,'When I reached the deck I counted the lifeboats. Then I counted the people. I preferred the first number.'],
    ['New Recruit',2,'I thought I would feel brave when I stepped aboard. Apparently bravery has a later boarding time.'],
    ['Departing Sailor',0,'I came down here to leave. Now I am waiting for a ship that agrees with me.'],
    ['Stone Peddler',3,'I thought the deck would be good for business. Everyone wants a lucky stone until they see the price.'],
    ['Deck Mechanic',4,'The boards creak in a pattern. I would be happier if they had chosen a quieter pattern.'],
    ['Zealous Witness',1,'I saw the fleet turn away. Some call it fear. I call it a very convincing reason to pray.'],
    ['Nervous Archer',2,'I rehearsed my heroic speech on the way up. The sea was an excellent audience.'],
    ['Salt-Soaked Drifter',0,'I reached the deck and promised myself I would stay. That was before the second bell.'],
    ['Ledger Reader',1,'The ledger calls the missing a tidy little number. I remember their untidy, wonderful faces.'],
    ['Restless Artificer',4,'I checked every bolt before boarding. I wish I could check the sea for loose ones.'],
    ['Returning Trader',3,'I came looking for fortune on these decks. Fortune appears to have taken the earlier boat.'],
    ['Tired Lookout',2,'I wanted to see the horizon from the deck. I did. It seemed to be coming toward us.'],
    ['Deckside Pilgrim',1,'I thought reaching the decks would settle my doubts. Now my doubts have excellent sea legs.'],
    ['Rope Tender',4,'I arrived with a neat coil of rope and a plan to go home. Someone has borrowed the rope.']
  ];
  function hash(s) { let h=2166136261;for(const c of s) h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0; }
  function random(seed) { return () => { seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296; }; }
  const cache=new Map();
  function remark(npc,visit) {
    const pool=globalThis.VaultarisLocalRemarks?.[npc.mapId];
    if(!pool?.length||!npc.roaming||visit===0)return null;
    return pool[(hash(npc.id)+visit-1)%pool.length];
  }
  function forMap(mapId) {
    if(/^waterdeck_(2[1-9]|30)$/.test(mapId))return [];
    if(cache.has(mapId)) return cache.get(mapId);
    const fixed=VaultarisStory.npcs.filter(n=>n.mapId===mapId);
    const rng=random(hash(mapId)), total=7+Math.floor(rng()*8);
    const local=globalThis.VaultarisResidentDialogue?.[mapId];
    const fallback=(mapId==='level_11_tutorial'||/^waterdeck_/.test(mapId))?deck:land;
    const pool=local?local.map(([name,line])=>[name,0,line]):fallback;
    const order=pool.map((_,i)=>i);
    for(let i=order.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[order[i],order[j]]=[order[j],order[i]];}
    if(mapId==='map_8e_01'&&local){
      const i=order.indexOf(0);[order[0],order[i]]=[order[i],order[0]];
    }
    const list=fixed.slice();
    for(let i=0;list.length<total;i++) {
      const index=order[i%order.length], [name,kind,line]=pool[index];
      if(list.some(n=>n.name===name))continue;
      const artIndex=local?(i+(mapId==='map_8e_01'?6:0))%15:index;
      list.push({id:mapId+'_resident_'+i,name,animation:'Resident'+String(artIndex+1).padStart(2,'0')+'_Idle',mapId,
        radius:1.6,roaming:true,repeat:[line]});
    }
    cache.set(mapId,list);return list;
  }
  function cells(w,h,mapId) {
    const rng=random(hash(mapId+'|cells')), a=[];
    for(let y=1;y<h-1;y++) for(let x=1;x<w-1;x++) a.push([x,y]);
    for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
    return a;
  }
  function tick(scene, tokens, safe, tile, paused) {
    const dt=Math.min(.05,Math.max(0,scene.getElapsedTime()/1000));
    const occupied=new Set();
    for(const o of tokens) {
      const m=o.__crowdMove;
      if(m) {occupied.add(m.x+','+m.y);if(m.to) occupied.add(m.to[0]+','+m.to[1]);}
      else occupied.add(Math.round(o.getX()/tile)+','+Math.round(o.getY()/tile));
    }
    for(const o of tokens) {
      if(!o.__npcRoaming) continue;
      let m=o.__crowdMove;
      if(!m) {
        const x=Math.round(o.getX()/tile),y=Math.round(o.getY()/tile);
        m=o.__crowdMove={x,y,wait:1+((hash(o.__npcId)%300)/100),rng:random(hash(o.__npcId))};
      }
      if(paused) continue;
      if(m.to) {
        m.progress=Math.min(1,m.progress+dt/1.1);
        o.setPosition((m.x+(m.to[0]-m.x)*m.progress)*tile,(m.y+(m.to[1]-m.y)*m.progress)*tile);
        if(m.progress===1) {
          occupied.delete(m.x+','+m.y);
          [m.x,m.y]=m.to;m.to=null;m.wait=1.5+m.rng()*4;
        }
        continue;
      }
      m.wait-=dt;if(m.wait>0) continue;
      m.wait=1+m.rng()*2;
      const dirs=[[1,0],[-1,0],[0,1],[0,-1]], start=Math.floor(m.rng()*4);
      for(let k=0;k<4;k++){
        const [dx,dy]=dirs[(start+k)%4],x=m.x+dx,y=m.y+dy,key=x+','+y;
        if(!occupied.has(key)&&safe(x,y)){
          m.to=[x,y];m.progress=0;occupied.add(key);break;
        }
      }
    }
  }
  return {install,ensure,ready,forMap,remark,cells,tick,renderTokens,showPortrait,portraitIndex:name=>portraitIndices.get(name)};
})();
