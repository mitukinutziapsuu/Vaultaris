/* Keep the shared scene lean and load the current map's enemy frames first. */
globalThis.VaultarisStreaming=(()=>{
  const byScene=new Map(), essential=new Map(), loaded=new WeakMap();
  const norm=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]/g,'');
  const aliases=new Map(Object.entries({
    goblin:'enemy_goblin',wanderinggoblin:'enemy_goblin',bird:'enemy_bird',
    ambushbird:'enemy_bird',bear:'enemy_bear',territorialbear:'enemy_bear',
    warden:'warden',w:'warden',majorwarden:'major_warden',mw:'major_warden',
    brambleback:'enemy_brambleback',sporeling:'enemy_sporeling',spore:'spore',
    trapper:'trapper',sovereign:'sovereign'
  }));
  const canonical=id=>{
    if(/^boss_map_8e_0[1-7]$/.test(id))return 'warden';
    if(/^boss_map_8e_0[89]$/.test(id))return 'trapper';
    if(id==='boss_map_8e_10')return 'sovereign';
    return id;
  };
  function install(){
    const data=gdjs.projectData;
    const defs=data.variables.find(v=>v.name==='EnemyDefinitions')?.children||[];
    for(const d of defs){
      const id=d.children?.find(v=>v.name==='Id')?.value;
      if(!id)continue;
      aliases.set(norm(id),canonical(id));
      aliases.set(norm(id.replace(/^(enemy_|boss_)/,'')),canonical(id));
    }
    for(const [a,id] of Object.entries({chandelier:'enemy_chandelier',chandeliereel:'enemy_chandelier',
      verdict:'enemy_verdict',wanderingverdict:'enemy_verdict',usher:'enemy_usher',hollowusher:'enemy_usher',
      soggyoracle:'enemy_soggyoracle',husk:'enemy_husk',mireledger:'enemy_mireledger',
      hushmoth:'enemy_hushmoth',gallowskite:'enemy_gallowskite',grudgedoor:'enemy_grudgedoor',
      bristlebox:'enemy_bristlebox'}))aliases.set(a,id);
    const objectIds={EnemyGoblin:'enemy_goblin',EnemyBird:'enemy_bird',EnemyBear:'enemy_bear',
      EnemyBrambleback:'enemy_brambleback',EnemySporeling:'enemy_sporeling',
      EnemyTrapper:'trapper',EnemySovereign:'sovereign',EnemyMireledger:'enemy_mireledger',
      EnemyHushmoth:'enemy_hushmoth',EnemyGallowskite:'enemy_gallowskite',
      EnemyGrudgedoor:'enemy_grudgedoor',EnemyBristlebox:'enemy_bristlebox',
      EnemySoggyoracle:'enemy_soggyoracle',EnemyChandelier:'enemy_chandelier',
      EnemyVerdict:'enemy_verdict',EnemyUsher:'enemy_usher',EnemyHusk:'enemy_husk'};
    function animId(name){
      const prefix=name.split(/[_ ]/)[0],direct=aliases.get(norm(prefix));
      return direct||objectIds[prefix]||null;
    }
    const frames=o=>(o.animations||[]).flatMap(a=>(a.directions||[]).flatMap(d=>(d.sprites||[]).map(s=>s.image)));
    for(const layout of data.layouts.filter(l=>['Adventure','Battle'].includes(l.name))){
      const groups=new Map(), critical=new Map(), candidates=new Set(), keep=new Set();
      for(const o of layout.objects){
        const special=layout.name==='Adventure'
          ? /^Enemy/.test(o.name)&&!['EnemyAttackIndicator','EnemyMoveIndicator'].includes(o.name)||/^RevealEnemy/.test(o.name)
          : ['EnemyToken','PresEnemy'].includes(o.name);
        if(!special){for(const f of frames(o))keep.add(f);continue;}
        for(const a of o.animations||[]){
          let id=objectIds[o.name]||animId(a.name);
          if(o.name==='EnemyBear'){
            if(/^MW_/i.test(a.name))id='major_warden';
            else if(/^W_/i.test(a.name))id='warden';
          }
          const fs=(a.directions||[]).flatMap(d=>(d.sprites||[]).map(s=>s.image));
          if(!id){for(const f of fs)keep.add(f);continue;}
          id=canonical(id);
          if(!groups.has(id))groups.set(id,new Set());
          const needsOriginal=layout.name==='Battle'||/^RevealEnemy/.test(o.name)||!VaultarisWorldArt.idFor(id);
          if(needsOriginal&&!critical.has(id))critical.set(id,new Set());
          for(const f of fs){groups.get(id).add(f);candidates.add(f);if(needsOriginal)critical.get(id).add(f);}
        }
      }
      const removed=new Set([...candidates].filter(f=>!keep.has(f)));
      layout.usedResources=layout.usedResources.filter(r=>!removed.has(r.name));
      layout.resourcesPreloading='on-demand';
      byScene.set(layout.name,groups);
      essential.set(layout.name,critical);
    }
  }
  function mapIds(game,mapId){
    const v=game.getVariables(),ids=new Set(),p=v.get('EnemyPlacements');
    const seaFloor=Number((mapId.match(/^waterdeck_(\d+)$/)||[])[1]);
    if(seaFloor>=21&&seaFloor<=30){
      for(let i=0;i<16;i++)ids.add(VaultarisSeaArc.pick(seaFloor,i));
      for(const id of VaultarisSeaArc.majors(seaFloor))ids.add(id);
    }
    for(let i=0;i<p.getChildrenCount();i++){
      const d=p.getChildAt(i);
      if(d.getChild('MapId').getAsString()===mapId)ids.add(canonical(d.getChild('EnemyId').getAsString()));
    }
    const maps=v.get('AdventureTestMaps');
    for(let i=0;i<maps.getChildrenCount();i++){
      const m=maps.getChildAt(i);
      if(m.getChild('MapId').getAsString()===mapId&&m.hasChild('BossId'))ids.add(canonical(m.getChild('BossId').getAsString()));
    }
    if(ids.has('enemy_sporeling'))ids.add('spore');
    ids.delete('');return [...ids];
  }
  function names(scene,ids,critical=false){
    const out=new Set(),groups=(critical?essential:byScene).get(scene);
    for(const id of ids)for(const name of groups?.get(canonical(id))||[])out.add(name);
    return [...out];
  }
  async function pool(items,fn,limit=6){
    let next=0;await Promise.all(Array.from({length:Math.min(limit,items.length)},async()=>{
      while(next<items.length){const item=items[next++];try{await fn(item);}catch{}}
    }));
  }
  function state(game){let s=loaded.get(game);if(!s){s={done:new Set(),pending:new Map(),epoch:0};loaded.set(game,s);}return s;}
  function load(game,name){
    const s=state(game);if(s.done.has(name))return Promise.resolve();
    if(!s.pending.has(name)){
      const p=game.getImageManager().loadResource(name).then(()=>s.done.add(name)).finally(()=>s.pending.delete(name));
      s.pending.set(name,p);
    }
    return s.pending.get(name);
  }
  function needed(game,target){
    const v=game.getVariables();
    if(target==='Battle'){
      const id=canonical(v.get('SnapEnemyId').getAsString());
      // Custom battle art is rendered from its atlas. Native animations are
      // needed only for enemies without a custom atlas.
      return VaultarisWorldArt.idFor(id)?[]:names('Battle',[id]);
    }
    if(target==='Adventure')return names('Adventure',mapIds(game,v.get('AdvMapId').getAsString()),true);
    return [];
  }
  function artPaths(ids,rows){
    const paths=[];
    for(const id of ids){
      const art=VaultarisWorldArt.idFor(canonical(id));
      if(art?.startsWith('sea_')&&VaultarisOceanCreaturesArt.designs[art.slice(4)])continue;
      if(art==='warden'){
        const modes=['Idle','Run_Side','Attack','Combat_Ready'];
        const counts={Idle:8,Run_Side:12,Attack:12,Combat_Ready:11,Run_Front:12,Run_Back:12};
        if(rows?.includes(1))modes.push('Run_Front','Run_Back');
        for(const mode of modes)for(let i=0;i<8;i++)
          paths.push('assets/WardenOriginal/'+mode+'_'+String(Math.floor(i*counts[mode]/8)).padStart(2,'0')+'.png');
      }else if(art)paths.push(globalThis.VaultarisSeaAnimationManifest?.[art]?.file||'assets/EnemyBehaviorArt/'+art+'.png');
    }
    return [...new Set(paths)];
  }
  function artNeeded(game,target){
    const v=game.getVariables(),ids=target==='Battle'?[v.get('SnapEnemyId').getAsString()]:
      target==='Adventure'?mapIds(game,v.get('AdvMapId').getAsString()):[];
    const floor=Number((v.get('AdvMapId').getAsString().match(/^waterdeck_(\d+)$/)||[])[1]);
    return [...new Set([...artPaths(ids,target==='Battle'?[0,1,2,3]:[0,1,3]),
      ...(target==='Battle'?seaMotionPaths(ids):[]),
      ...(target==='Adventure'&&floor>=22&&floor<=30?['assets/SeaFooting/tentacle.png']:[]),
      ...(target==='Adventure'?ids.flatMap(id=>VaultarisEncounterReveal.paths(id)):[])])];
  }
  function seaMotionPaths(ids){
    const paths=[];
    for(const id of ids){
      const art=VaultarisWorldArt.idFor(canonical(id));
      if(!globalThis.VaultarisSeaApprovedIds?.has(art))continue;
      paths.push('assets/SeaDirections/'+art+'.png','assets/SeaAttacks/'+art+'.png','assets/SeaHits/'+art+'.png','assets/SeaDeaths/'+art+'.png','assets/SeaDeflects/'+art+'.png','assets/SeaWindups/'+art+'.png','assets/SeaRecoveries/'+art+'.png','assets/SeaSpecials/'+art+'.png');
      paths.push(...VaultarisSeaEmergence.paths(art));
    }
    return [...paths,...VaultarisSeaProps.paths(ids.map(id=>VaultarisWorldArt.idFor(canonical(id))||''))];
  }
  function loadArt(game,path){
    const s=state(game);if(s.done.has(path))return Promise.resolve();
    if(!s.pending.has(path)){
      const p=new Promise((resolve,reject)=>{
        const t=PIXI.Texture.from(path),b=t.baseTexture;
        if(t.valid){resolve();return;}
        b.once('loaded',resolve);b.once('error',reject);
      }).then(()=>s.done.add(path)).finally(()=>s.pending.delete(path));
      s.pending.set(path,p);
    }
    return s.pending.get(path);
  }
  function ready(game,target){return [...needed(game,target),...artNeeded(game,target)].every(n=>state(game).done.has(n));}
  async function prepare(game,target,progress=()=>{}){
    const legacy=needed(game,target),art=artNeeded(game,target);
    const list=[...art.map(p=>[true,p]),...legacy.map(p=>[false,p])];let n=0;
    await pool(list,async ([isArt,name])=>{await (isArt?loadArt(game,name):load(game,name));progress(++n/Math.max(1,list.length));},8);
  }
  function background(game){
    const s=state(game),v=game.getVariables(),map=v.get('AdvMapId').getAsString();
    if(s.map===map)return;s.map=map;const epoch=++s.epoch;
    const order=v.get('LevelMapOrder'),maps=[];
    for(let i=0;i<order.getChildrenCount();i++)maps.push(order.getChildAt(i).getAsString());
    const idx=maps.indexOf(map),near=maps.map((m,i)=>({m,i,d:idx<0?i:Math.abs(i-idx)}))
      .filter(x=>x.m!==map).sort((a,b)=>a.d-b.d || b.i-a.i);
    const ids=mapIds(game,map);
    const nativeBattle=ids=>names('Battle',ids.filter(id=>!VaultarisWorldArt.idFor(id)));
    const mapsToLoad=[ids,...near.map(x=>mapIds(game,x.m))];
    const battleJobs=list=>[
      ...artPaths(list).map(p=>[true,p]),
      ...seaMotionPaths(list).map(p=>[true,p]),
      ...list.flatMap(id=>VaultarisEncounterReveal.paths(id)).map(p=>[true,p]),
      ...nativeBattle(list).map(p=>[false,p])];
    const mapJobs=list=>names('Adventure',list,true).map(p=>[false,p]);
    const run=async()=>{
      const runQueue=queue=>pool(queue,async ([art,name])=>{
        if(s.epoch!==epoch)return;
        await (art?loadArt(game,name):load(game,name));
      },3);
      // Warm the shared battle scene as well as the current enemies' art.
      // This only loads resources and never changes the active scene.
      if(s.epoch!==epoch)return;
      try{game.prioritizeLoadingOfScene('Battle');}catch{}
      await runQueue(battleJobs(ids));
      // Favor the next level, then progressively more distant levels.
      for(const list of mapsToLoad){
        if(s.epoch!==epoch)return;
        if(list!==ids)await runQueue(battleJobs(list));
        await runQueue(mapJobs(list));
        await new Promise(resolve=>setTimeout(resolve,30));
      }
    };
    if(typeof requestIdleCallback==='function')requestIdleCallback(()=>run(),{timeout:2000});
    else setTimeout(run,500);
  }
  return {install,prepare,ready,background,mapIds,names};
})();
