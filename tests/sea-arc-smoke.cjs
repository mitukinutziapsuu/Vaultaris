const http=require('http'),fs=require('fs'),path=require('path'),os=require('os'),{spawn}=require('child_process');
const root=path.resolve(__dirname,'..'),sleep=ms=>new Promise(r=>setTimeout(r,ms));
const server=http.createServer((req,res)=>{
 const file=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname==='/'?'/index.html':new URL(req.url,'http://localhost').pathname));
 if(!file.startsWith(root+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()){res.writeHead(404).end();return;}
 res.setHeader('Content-Type',({'.js':'text/javascript','.html':'text/html','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg'})[path.extname(file)]||'application/octet-stream');
 fs.createReadStream(file).pipe(res);
});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const port=server.address().port,debug=20000+Math.floor(Math.random()*1000),profile=fs.mkdtempSync(path.join(os.tmpdir(),'va-sea-test-'));
 const chrome=spawn(process.env.VA_CHROME||'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  ['--headless=new','--no-sandbox','--disable-gpu','--enable-unsafe-swiftshader','--use-angle=swiftshader','--no-first-run','--remote-debugging-port='+debug,'--user-data-dir='+profile,'about:blank'],{windowsHide:true,stdio:'ignore'});
 let ws;
 try{
  let tabs;
  for(let i=0;i<100&&!tabs;i++){try{tabs=await(await fetch('http://127.0.0.1:'+debug+'/json/list')).json();}catch{await sleep(300);}}
  ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);
  await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j;});
  let seq=0;const pending=new Map(),errors=[];
  ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){const p=pending.get(m.id);if(p){pending.delete(m.id);m.error?p.reject(Error(JSON.stringify(m.error))):p.resolve(m.result);}}
    if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);};
  const send=(method,params={})=>new Promise((resolve,reject)=>{const id=++seq;pending.set(id,{resolve,reject});ws.send(JSON.stringify({id,method,params}));});
  const ev=async expression=>{const r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.text+' '+r.exceptionDetails.exception?.description);return r.result.value;};
  const wait=async expr=>{for(let i=0;i<90;i++){try{const v=await ev(expr);if(v)return v;}catch{}await sleep(1000);}throw Error('Timeout '+expr+' '+errors.slice(-4).join('\n'));};
  await send('Runtime.enable');await send('Page.enable');await send('Page.navigate',{url:'http://127.0.0.1:'+port+'/?test=1'+(process.env.VA_LEVEL21_ROUTE==='1'?'&level21test=1':'')});
  await wait('!!window.__vaultarisGame && !!__vaultarisGame.getSceneStack().getCurrentScene()');
  if(process.env.VA_LEVEL21_ROUTE==='1'){
    await wait("__vaultarisGame.getSceneStack().getCurrentScene()?.getVariables().get('AdvLoadedMapId').getAsString()==='waterdeck_21' && !document.querySelector('#va-loading')");
    await ev(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene();
      __vaultarisGame.getVariables().get('SnapEnemyId').setString('boss_sea_octopus');
      s.getVariables().get('AdvCombatActive').setBoolean(true);return true;})()`);
    await wait("!!document.querySelector('#va-sea-cinema')");
    console.log('Level 21 test route and Octopus arrival passed');return;
  }
  await wait("!!document.querySelector('#va-player-name')");
  await ev(`(()=>{document.querySelector('#va-player-name').value='Sea Tester';document.querySelector('#va-opening button').click();
    for(let i=0;i<5;i++)document.querySelector('#va-opening button').click();
    document.querySelector('#va-opening .va-hero').click();
    [...document.querySelectorAll('#va-opening button')].find(b=>b.textContent.startsWith('Confirm')).click();return true;})()`);
  await wait("__vaultarisGame.getSceneStack().getCurrentScene().getName()==='Adventure'");
  await wait("__vaultarisGame.getSceneStack().getCurrentScene()?.getVariables().get('AdvMapLoaded').getAsBoolean() && !document.querySelector('#va-loading')");
  if(await ev("!!__vaultarisGame.getSceneStack().getCurrentScene().__ocean"))throw Error('Ocean renderer activated on the starting map');
  await ev(`(()=>{const g=__vaultarisGame,v=g.getVariables(),p=v.get('LevelProgression');
    v.get('TutorialEnabled').setBoolean(false);
    const current=g.getSceneStack().getCurrentScene();current.__learning=null;
    for(let i=0;i<p.getChildrenCount();i++)p.getChildAt(i).getChild('IsUnlocked').setBoolean(true);
    v.get('CurrentLevelId').setString('level_21');v.get('AdvMapId').setString('waterdeck_21');
    VaultarisMapReturn.fresh(g);g.getSceneStack().replace('Adventure');return true;})()`);
  await wait("__vaultarisGame.getSceneStack().getCurrentScene()?.getVariables().get('AdvMapLoaded').getAsBoolean() && __vaultarisGame.getSceneStack().getCurrentScene().getVariables().get('AdvLoadedMapId').getAsString()==='waterdeck_21' && !document.querySelector('#va-loading')");
  await wait("!!__vaultarisGame.getSceneStack().getCurrentScene().__ocean?.grid");
  await wait("VaultarisSeaApprovedArt.ready() && __vaultarisGame.getSceneStack().getCurrentScene().__ocean?.artReady");
  if(process.env.VA_OCTO_ONLY==='1'){
    await ev(`(()=>{const g=__vaultarisGame,v=g.getVariables();v.get('CurrentLevelId').setString('level_22');
      v.get('AdvMapId').setString('waterdeck_22');VaultarisMapReturn.fresh(g);
      g.getSceneStack().replace('Adventure');return true;})()`);
    await wait("window.__vaultarisGame.getSceneStack().getCurrentScene()?.__ocean?.map==='waterdeck_22' && !document.querySelector('#va-loading')");
    await wait("!!VaultarisSeaFriend.strip()");
    const count=await ev("window.__vaultarisGame.getSceneStack().getCurrentScene().__ocean.pops.length");
    if(count<1||count>30)throw Error('Invalid pop-up count '+count);
    await ev(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),v=s.getVariables(),
      p=s.__ocean.pops[0],ts=v.get('AdvTile').getAsNumber();
      v.get('AdvGX').setNumber(p.x);v.get('AdvGY').setNumber(p.y);v.get('AdvMoving').setBoolean(false);
      v.get('AdvToX').setNumber(p.x*ts);v.get('AdvToY').setNumber(p.y*ts);
      s.getObjects('Adventurer')[0].setPosition(p.x*ts,p.y*ts);return true;})()`);
    await wait("!!VaultarisSeaStory.active");
    if(!await ev("__vaultarisGame.getSceneStack().getCurrentScene().__ocean.pops[0].sp.visible"))throw Error('Invisible story speaker');
    await ev("(()=>{document.querySelector('body > div[style*=\"2147482000\"] button')?.click();return true;})()");
    await wait("!VaultarisSeaStory.active && __vaultarisGame.getSceneStack().getCurrentScene().__ocean.talk?.box.visible");
    const depth=await ev(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),p=s.__ocean.pops[0],
      sp=p.sp,ts=s.getVariables().get('AdvTile').getAsNumber(),
      w=sp.texture.width*sp.scale.x,h=sp.texture.height*sp.scale.y,
      cx=sp.x+(.5-sp.anchor.x)*w,cy=sp.y+(.5-sp.anchor.y)*h,
      hero={getX:()=>cx-ts*.1,getY:()=>cy-ts*.1,getWidth:()=>ts*.2,getHeight:()=>ts*.2,getZOrder:()=>5};
      VaultarisOceanDepth.update(sp,p.y,hero,null,p.y-1,ts);
      const front=sp.zIndex>5,fade=sp.alpha;
      VaultarisOceanDepth.update(sp,p.y,hero,null,p.y+2,ts);
      return {front,fade,back:sp.zIndex<5,restored:sp.alpha};})()`);
    if(!depth.front||depth.fade!==.5||!depth.back||depth.restored!==1)throw Error('Depth '+JSON.stringify(depth));
    console.log('Octopus positions, visible automatic speaker, floating Talk and depth verified');return;
  }
  const almanac=await ev(`(()=>{
    const g=__vaultarisGame,defs=g.getVariables().get('EnemyDefinitions'),counts={Normal:0,Major:0,Boss:0};
    for(let i=0;i<defs.getChildrenCount();i++){
      const d=defs.getChildAt(i),id=d.getChild('Id').getAsString();
      if(!/^(enemy|boss)_sea_/.test(id))continue;
      const rank=d.getChild('CamProfile').getAsString();
      if(!Object.hasOwn(counts,rank))throw Error('Unknown rank '+id+' '+rank);
      counts[rank]++;
      const boss=id.startsWith('boss_'),view=boss?VaultarisBosses.view(id,Array.from({length:5},(_,n)=>VaultarisBosses.key(id,n))):
        VaultarisWaterBehaviors.view(id,['spot','routine','tell','release'].map(k=>VaultarisWaterBehaviors.key(id,k)));
      if(!view.mechanics.some(m=>m.includes(' [')))throw Error('Missing tagged Almanac mechanics '+id);
      if(!VaultarisAlmanacArt.has(id))throw Error('Missing portrait '+id);
      if(VaultarisEncounters.rank(g,id)!==(rank==='Boss'?2:rank==='Major'?1:0))throw Error('Rank mismatch '+id);
    }
    return counts;
  })()`);
  if(almanac.Normal!==21||almanac.Major!==9||almanac.Boss!==10)throw Error('Almanac counts '+JSON.stringify(almanac));
  console.log('Live Almanac ranks, portraits and tags verified',almanac);
  await wait("[...VaultarisSeaApprovedIds].map(id=>['front','back','left','right'].map(d=>VaultarisSeaDirections.strip(id,d))).every(a=>a.every(s=>s?.length===6))");
  if(!await ev("[...VaultarisSeaApprovedIds].every(id=>VaultarisSeaDirections.strip(id,'back')[0].frame.y===128 && VaultarisSeaDirections.strip(id,'right')[5].frame.x===640)"))
    throw Error('Directional frame coordinates invalid');
  console.log('All 40 directional sheets loaded');
  await wait("Object.entries(VaultarisSeaAnimationManifest).map(([id,e])=>VaultarisSeaAttacks.strip(id,Object.keys(e.actions)[0])).every(s=>s?.length===8)");
  console.log('All 40 attack sheets loaded');
  await wait("Object.keys(VaultarisSeaPropCatalog).map(id=>VaultarisSeaProps.strip(id)).every(s=>s?.length===4)");
  console.log('All 40 prop sheets loaded');
  await wait("[...VaultarisSeaEmergence.ids].map(id=>VaultarisSeaEmergence.strip(id)).every(s=>s?.length===8)");
  console.log('All 11 emergence sheets loaded');
  if(process.env.VA_REVIEW_ZOOM==='1'){
    await ev(`(()=>{const g=__vaultarisGame,s=g.getSceneStack().getCurrentScene().getVariables();
      g.getVariables().get('AdventureZoom').setNumber(2);s.get('AdvZoomTgt').setNumber(2);
      s.get('AdvZoom').setNumber(2);s.get('AdvRefocusMult').setNumber(1);return true;})()`);
    await sleep(1200);
  }
  await sleep(2000);
  if(process.env.VA_OCEAN_SCREENSHOT){
    const shot=await send('Page.captureScreenshot',{format:'png'});
    fs.writeFileSync(process.env.VA_OCEAN_SCREENSHOT,Buffer.from(shot.data,'base64'));
  }
  if(process.env.VA_SCREEN_ONLY==='1')return;
  console.log('Sea map',await ev(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),v=s.getVariables();return {name:s.getName(),waterCells:s.__ocean.grid.flat().filter(x=>x==='B').length,enemies:s.getObjects('EnemyBatch4').length,spawned:v.get('AdvEnemiesSpawned').getAsBoolean(),diagnostic:v.get('EnemySpawnDiagnostic').getAsString(),walk:v.get('AdvWalk').getChildAt(42).getChildAt(35).getAsNumber(),bridges:v.get('AdvBridgeList').getChildrenCount(),info:v.get('AdvEnemyInfo').getAsString().slice(0,300),levels:__vaultarisGame.getVariables().get('LevelProgression').getChildrenCount()};})()`));
  if(await ev("__vaultarisGame.getSceneStack().getCurrentScene().getObjects('EnemyBatch4').length")<12)
    throw Error('Level 21 must contain visible sea enemies and its boss');

  async function checkBossArt(floor){
    await wait(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),
      b=s.getObjects('EnemyBatch4').find(o=>o.getVariables().get('EnemyId').getAsString().startsWith('boss_sea_'));
      if(!b)return false;const id=VaultarisWorldArt.idFor(b.getVariables().get('EnemyId').getAsString());
      return !!VaultarisSeaApprovedArt.strip(id,0);})()`);
    const art=await ev(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),
      b=s.getObjects('EnemyBatch4').find(o=>o.getVariables().get('EnemyId').getAsString().startsWith('boss_sea_'));
      VaultarisWorldArt.update(s,false);
      const sp=s.__worldArt.sprites.get(b.getUniqueId()),ts=s.getVariables().get('AdvTile').getAsNumber();
      return {visible:sp?.visible,valid:sp?.texture.valid,masked:!!sp?.mask,
        width:Math.abs(sp?.scale.x||0)*(sp?.texture.width||0)/ts};})()`);
    if(!art.visible||!art.valid||!art.masked||art.width<2)throw Error('Boss art '+floor+' '+JSON.stringify(art));
  }
  await checkBossArt(21);
  if(process.env.VA_ALL_SEA_FLOORS==='1'){

    for(let floor=22;floor<=30;floor++){
      await ev(`(()=>{const g=__vaultarisGame,v=g.getVariables();v.get('CurrentLevelId').setString('level_${floor}');
        v.get('AdvMapId').setString('waterdeck_${floor}');VaultarisMapReturn.fresh(g);g.getSceneStack().replace('Adventure');return true;})()`);
      await wait(`__vaultarisGame.getSceneStack().getCurrentScene()?.__ocean?.map==='waterdeck_${floor}' && !document.querySelector('#va-loading')`);
      await wait("__vaultarisGame.getSceneStack().getCurrentScene().__ocean.mount.texture.valid && !!VaultarisSeaFooting.texture(0,0)");
      const footing=await ev(`(()=>{
        const s=__vaultarisGame.getSceneStack().getCurrentScene(),p=VaultarisSeaFooting.pose(s),
          m=s.__ocean.mount,h=s.getObjects('Adventurer')[0];
        return {tile:p?.tile,width:m.width,height:m.height,anchor:m.anchor.y,
          bottom:m.y,expected:h.getY()+p.tile,visible:m.visible,frame:p.frame};
      })()`);
      if(!footing.visible||footing.width!==footing.tile||footing.height!==footing.tile||
        footing.anchor!==1||Math.abs(footing.bottom-footing.expected)>.01)throw Error('Invalid tentacle footing '+JSON.stringify(footing));
      if(floor===22){
        await wait("!!VaultarisSeaFriend.strip()");
        const aligned=await ev(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),
          ts=s.getVariables().get('AdvTile').getAsNumber();
          return s.__ocean.pops.every(p=>p.sp.anchor.y===122/128 &&
            Math.abs(p.sp.y-(p.y+1)*ts)<.01 && Math.abs(p.sp.x-(p.x+.5)*ts)<.01);})()`);
        if(!aligned)throw Error('Octopus waterline is not aligned to its tile');
        await wait("__vaultarisGame.getSceneStack().getCurrentScene().__heroMotionArt?.visible");
        const follows=await ev(`(()=>{
          const s=__vaultarisGame.getSceneStack().getCurrentScene(),h=s.getObjects('Adventurer')[0];
          VaultarisAnimatedArt.heroMotion(s,false);
          const p=VaultarisSeaFooting.pose(s);
          const sp=s.__heroMotionArt,heroId=({hero_bully:'bully',hero_hobbyist:'hobbyist',hero_grimoire_reader:'grimoirereader'})[
            __vaultarisGame.getVariables().get('SelectedHeroId').getAsString()];
          const padding=VaultarisSeaFooting.footPadding(sp.texture,heroId);
          return Math.abs(sp.y-(h.getY()+h.getHeight()*padding-p.tile*(p.lift-.02)))<.01;
        })()`);
        if(!follows)throw Error('Player does not follow the tentacle crest');
      }
      if(floor===22&&process.env.VA_FOOTING_SCREENSHOT){
        const shot=await send('Page.captureScreenshot',{format:'png'});
        fs.writeFileSync(process.env.VA_FOOTING_SCREENSHOT,Buffer.from(shot.data,'base64'));
      }
      const state=await ev(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),o=s.__ocean;
        const enemies=s.getObjects('EnemyBatch4'),boss=enemies.filter(e=>e.getVariables().get('EnemyId').getAsString().startsWith('boss_sea_'));
        const plan=VaultarisSeaArc.plan(Number(o.map.split('_')[1]));
        return {enemies:enemies.length,boss:boss.length,pops:o.pops.length,checkpoints:s.getObjects('Checkpoint').length,
          nativeWater:s.getObjects('WaterTile').length,expected:[plan.bx,plan.by],
          legacy:s.getObjects('WdProp').length+s.getObjects('WdTile').length,valid:o.pops.every(p=>o.grid[p.y][p.x]==='B'),
          bossAt:boss.length? [boss[0].getVariables().get('GX').getAsNumber(),boss[0].getVariables().get('GY').getAsNumber()]:[]};})()`);
      if(state.enemies<12||state.boss!==1||state.legacy!==0||state.nativeWater!==0||state.checkpoints!==7||!state.valid||state.bossAt.join(',')!==state.expected.join(',')||
        (floor===30?state.pops!==0:state.pops<1||state.pops>30))throw Error('Invalid floor '+floor+' '+JSON.stringify(state));
      await checkBossArt(floor);
      console.log('Floor',floor,state);
      if(floor===22){
        const opened=await ev(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),v=s.getVariables();
          const p=s.__ocean.pops[0];v.get('AdvGX').setNumber(p.x);v.get('AdvGY').setNumber(p.y);
          for(let i=0;i<100&&!VaultarisSeaStory.active;i++)VaultarisOceanScene.update(s);
          const ok=!!VaultarisSeaStory.active;if(ok)document.querySelector('body > div[style*="2147482000"] button')?.click();return ok;})()`);
        if(!opened)throw Error('Octopus automatic dialogue did not open');
      }
    }
    await ev(`(()=>{const g=__vaultarisGame,v=g.getVariables();v.get('CurrentLevelId').setString('level_21');
      v.get('AdvMapId').setString('waterdeck_21');VaultarisMapReturn.fresh(g);g.getSceneStack().replace('Adventure');return true;})()`);
    await wait("__vaultarisGame.getSceneStack().getCurrentScene()?.__ocean?.map==='waterdeck_21' && !document.querySelector('#va-loading')");
  }
  await ev(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),v=s.getVariables(),ts=v.get('AdvTile').getAsNumber();
    const boss=s.getObjects('EnemyBatch4').find(o=>o.getVariables().get('EnemyId').getAsString()==='boss_sea_octopus');
    if(!boss)throw Error('Missing Octopus boss');
    v.get('AdvGX').setNumber(72);v.get('AdvGY').setNumber(6);v.get('AdvMoving').setBoolean(false);
    v.get('AdvToX').setNumber(72*ts);v.get('AdvToY').setNumber(6*ts);
    s.getObjects('Adventurer')[0].setPosition(72*ts,6*ts);
    VaultarisOceanScene.update(s);return true;})()`);
  await wait("!!document.querySelector('#va-sea-cinema')");
  await ev(`(()=>{while(document.querySelector('#va-sea-cinema'))document.querySelector('#va-sea-cinema button').click();return true;})()`);
  await wait("!document.querySelector('#va-sea-cinema')");
  await wait("__vaultarisGame.getSceneStack().getCurrentScene().getName()==='Battle' && __vaultarisGame.getVariables().get('SnapEnemyId').getAsString()==='boss_sea_octopus'");
  console.log('Arrival cinematic passed');
  await wait("__vaultarisGame.getSceneStack().getCurrentScene()?.getObjects('EnemyToken')[0]?.getVariables().get('CombatId').getAsString()==='boss_sea_octopus' && !!__vaultarisGame.getSceneStack().getCurrentScene().__initialEnemyCentered");
  if(process.env.VA_OCTOPUS_LOSS==='1'){
    const outcomes=await ev(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),v=s.getVariables(),
      g=__vaultarisGame.getVariables(),c=g.get('EnemyVictoryCounts').getChild('boss_sea_octopus');
      const out=[];
      for(const count of [0,1]){
        c.setNumber(count);v.get('ResolvedPlayerHitCount').setNumber(0);v.get('ResolvedEnemyHitCount').setNumber(1);
        for(const k of ['TerrHeroLethal','TerrEnemyLethal','ParryDeflectedPlayer','MutualDraw'])v.get(k).setBoolean(false);
        gdjs.BattleCode.userFunc0x57869e0(s);
        out.push([v.get('BattleState').getAsString(),c.getAsNumber()]);
        if(count===0){
          if(!VaultarisSeaStory.battle(s)||!document.querySelector('#va-sea-cinema'))throw Error('Missing revelation after first loss');
          while(document.querySelector('#va-sea-cinema'))document.querySelector('#va-sea-cinema button').click();
        }
      }
      return out;})()`);
    if(JSON.stringify(outcomes)!==JSON.stringify([['EncounterVictory',1],['PlayerDefeated',1]]))throw Error('Loss routing '+JSON.stringify(outcomes));
    console.log('First and repeat Octopus losses passed',outcomes);return;
  }
  const progress=await ev(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),v=s.getVariables(),g=__vaultarisGame.getVariables(),p=g.get('LevelProgression');
    p.getChildAt(21).getChild('IsUnlocked').setBoolean(false);
    v.get('Boss6HP').setNumber(1);s.getObjects('EnemyToken')[0].getVariables().get('ShellHitsLeft').setNumber(0);
    const enemy=s.getObjects('EnemyToken')[0].getVariables();
    if(enemy.get('GX').getAsNumber()!==Math.floor(v.get('BoardCols').getAsNumber()/2)||
      enemy.get('GY').getAsNumber()!==Math.floor(v.get('BoardRows').getAsNumber()/2))throw Error('Boss not centered');
    const trial=VaultarisOctopusTrial.state(s);
    if(trial.shields!==4||trial.awakened)throw Error('Octopus must begin with four shields');
    for(let remaining=3;remaining>=0;remaining--){
      v.get('ResolvedPlayerHitCount').setNumber(1);v.get('ResolvedEnemyHitCount').setNumber(0);
      for(const k of ['TerrHeroLethal','TerrEnemyLethal','ParryDeflectedPlayer'])v.get(k).setBoolean(false);
      gdjs.BattleCode.userFunc0x57869e0(s);
      if(trial.shields!==remaining||trial.awakened!==(remaining<=2))throw Error('Shield transition '+remaining);
      if(v.get('BattleState').getAsString()==='EncounterVictory'||v.get('BattleState').getAsString()==='PlayerDefeated')
        throw Error('Unexpected terminal shield hit');
    }
    VaultarisOctopusTrial.sync(s);
    const mirrored=v.get('EnemyAgility').getAsNumber()===2*Math.max(.8,g.get('StatusAgility').getAsNumber()+v.get('PlayerAgiMod').getAsNumber());
    if(!mirrored)throw Error('Level 21 Octopus did not mirror live Agility');
    v.get('ResolvedPlayerHitCount').setNumber(1);v.get('ResolvedEnemyHitCount').setNumber(0);
    gdjs.BattleCode.userFunc0x57869e0(s);
    return [p.getChildAt(20).getChild('BossDefeated').getAsBoolean(),p.getChildAt(21).getChild('IsUnlocked').getAsBoolean(),v.get('BattleState').getAsString()];})()`);
  if(!progress[0]||!progress[1]||progress[2]!=='EncounterVictory')throw Error('Level 21 victory progression failed '+JSON.stringify(progress));
  await wait("!!document.querySelector('#va-sea-cinema')");
  await ev(`(()=>{while(document.querySelector('#va-sea-cinema'))document.querySelector('#va-sea-cinema button').click();return true;})()`);
  console.log('Level 21 victory, unlock and revelation passed');
  await ev(`(()=>{const g=__vaultarisGame,v=g.getVariables();v.get('CurrentLevelId').setString('level_30');v.get('AdvMapId').setString('waterdeck_30');
    VaultarisMapReturn.fresh(g);v.get('SnapEnemyId').setString('boss_sea_octopusfinal');
    v.get('SnapMapId').setString('waterdeck_30');v.get('EncounterActive').setBoolean(true);
    VaultarisStreaming.ready=()=>true;
    g.getSceneStack().replace('Battle');return true;})()`);
  await wait("__vaultarisGame.getSceneStack().getCurrentScene().getName()==='Battle' && __vaultarisGame.getSceneStack().getCurrentScene().getObjects('EnemyToken').length>0");
  await wait("__vaultarisGame.getSceneStack().getCurrentScene()?.getObjects('EnemyToken')[0]?.getVariables().get('CombatId').getAsString() === 'boss_sea_octopusfinal' && !!__vaultarisGame.getSceneStack().getCurrentScene().__initialEnemyCentered");
  console.log('Battle',await ev(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),e=s.getObjects('EnemyToken')[0],v=e.getVariables();return {id:v.get('CombatId').getAsString(),gx:v.get('GX').getAsNumber(),gy:v.get('GY').getAsNumber(),centered:s.__initialEnemyCentered};})()`));
  await wait("VaultarisSeaHitReactions.strip('sea_octopusfinal')?.length===8");
  await wait("VaultarisSeaSpecials.strip('sea_octopusfinal','Parting Tide')?.length===12");
  await wait("VaultarisSeaDeathAnimations.strip('sea_octopusfinal')?.length===12");
  const hitCheck=await ev(`(()=>{
    const s=__vaultarisGame.getSceneStack().getCurrentScene(),v=s.getVariables(),
      e=s.getObjects('EnemyToken')[0],f=e.getVariables();
    const hp=v.get('Boss6HP').getAsNumber(),shell=f.get('ShellHitsLeft').getAsNumber();
    try{
      v.get('Boss6HP').setNumber(3);f.get('ShellHitsLeft').setNumber(0);
      v.get('ResolvedPlayerHitCount').setNumber(1);v.get('ResolvedEnemyHitCount').setNumber(0);
      for(const k of ['TerrHeroLethal','TerrEnemyLethal','ParryDeflectedEnemy','ParryDeflectedPlayer'])v.get(k).setBoolean(false);
      gdjs.BattleCode.userFunc0x57869e0(s);
      VaultarisWorldArt.update(s,true);
      const sp=s.__worldArt.sprites.get(e.getUniqueId()),tx=VaultarisSeaHitReactions.strip('sea_octopusfinal');
      return v.get('Boss6HP').getAsNumber()===2&&s.__seaFeedback?.kind==='hit'&&sp.texture.baseTexture===tx[0].baseTexture;
    }finally{
      v.get('Boss6HP').setNumber(hp);f.get('ShellHitsLeft').setNumber(shell);
      v.get('ResolvedPlayerHitCount').setNumber(0);s.__seaFeedback=null;
    }
  })()`);
  if(!hitCheck)throw Error('Nonlethal boss hit reaction failed');
  const terrain=await ev(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),
      v=__vaultarisGame.getVariables(),old=v.get('CurrentLevelId').getAsString(),
      oldMap=v.get('AdvMapId').getAsString(),tiles=s.getObjects('Tile');
    const out=[];
    for(const n of [11,20,21,30]){
      v.get('CurrentLevelId').setString('level_'+n);v.get('AdvMapId').setString('waterdeck_'+n);
      VaultarisBattleTerrain.update(s);
      out.push([n,[...new Set(tiles.map(t=>t.getBehavior('Animation').getAnimationName()))]]);
    }
    v.get('CurrentLevelId').setString(old);v.get('AdvMapId').setString(oldMap);
    return out;})()`);
  if(terrain.some(([n,names])=>!names.length||names.some(a=>!a.startsWith(n<=20?'DeckCombat':'SeaCombat'))))
    throw Error('Combat terrain '+JSON.stringify(terrain));
  console.log('Combat terrain variants verified',terrain);
  console.log('Nonlethal boss hit reaction rendered');
  await wait("VaultarisSeaDeflectAnimations.strip('sea_octopusfinal')?.length===8");
  const deflectCheck=await ev(`(()=>{
    const s=__vaultarisGame.getSceneStack().getCurrentScene(),v=s.getVariables(),e=s.getObjects('EnemyToken')[0];
    const bools=['ParryDeflectedPlayer','ParryDeflectedEnemy','TerrHeroLethal','TerrEnemyLethal','ParryTriggered'];
    const old=bools.map(k=>v.get(k).getAsBoolean());
    const hits=['ResolvedPlayerHitCount','ResolvedEnemyHitCount'],counts=hits.map(k=>v.get(k).getAsNumber());
    try{
      hits.forEach(k=>v.get(k).setNumber(0));bools.forEach(k=>v.get(k).setBoolean(false));
      v.get('ParryDeflectedPlayer').setBoolean(true);
      gdjs.BattleCode.userFunc0x57869e0(s);VaultarisWorldArt.update(s,true);
      const sp=s.__worldArt.sprites.get(e.getUniqueId()),tx=VaultarisSeaDeflectAnimations.strip('sea_octopusfinal');
      const enemyParry=s.__seaFeedback?.kind==='deflect'&&sp.texture.baseTexture===tx[0].baseTexture;
      s.__seaFeedback=null;v.get('ParryDeflectedPlayer').setBoolean(false);v.get('ParryDeflectedEnemy').setBoolean(true);
      gdjs.BattleCode.userFunc0x57869e0(s);
      return enemyParry&&!s.__seaFeedback;
    }finally{
      bools.forEach((k,i)=>v.get(k).setBoolean(old[i]));hits.forEach((k,i)=>v.get(k).setNumber(counts[i]));
      s.__seaFeedback=null;
    }
  })()`);
  if(!deflectCheck)throw Error('Enemy deflect reaction routing failed');
  console.log('Enemy deflect reaction rendered; player parry does not recoil the enemy');
  await wait("VaultarisSeaWindups.strip('sea_octopusfinal','Parting Tide')?.length===8");
  const windupCheck=await ev(`(()=>{
    const s=__vaultarisGame.getSceneStack().getCurrentScene(),v=s.getVariables(),e=s.getObjects('EnemyToken')[0];
    const keys=['BattleState','PresPhase','EnemyActionType','EnemyAttackId','EnemyAttackName'];
    const old=keys.map(k=>v.get(k).getAsString());
    try{
      ['PresAttack','windup','Attack','test','Parting Tide'].forEach((x,i)=>v.get(keys[i]).setString(x));
      return ['Parting Tide','Gentle Tap','Last Current'].map((name,i)=>{
        v.get('EnemyAttackName').setString(name);VaultarisWorldArt.update(s,true);
        const sp=s.__worldArt.sprites.get(e.getUniqueId()),tx=VaultarisSeaWindups.strip('sea_octopusfinal',name);
        return sp.texture.baseTexture===tx[0].baseTexture&&sp.texture.frame.y===[0,128,256][i];
      });
    }finally{keys.forEach((k,i)=>v.get(k).setString(old[i]));}
  })()`);
  if(windupCheck.some(x=>!x))throw Error('Windup rendering failed '+JSON.stringify(windupCheck));
  console.log('Committed boss windup variants rendered');
  await wait("VaultarisSeaRecoveries.strip('sea_octopusfinal','Parting Tide')?.length===8");
  const recoveryCheck=await ev(`(()=>{
    const s=__vaultarisGame.getSceneStack().getCurrentScene(),v=s.getVariables(),e=s.getObjects('EnemyToken')[0];
    const keys=['BattleState','PresPhase','EnemyActionType','EnemyAttackId','EnemyAttackName'];
    const old=keys.map(k=>v.get(k).getAsString()),pose=s.__worldArt.poses.get(e.getUniqueId());
    try{
      pose.seaMode='attack';pose.lastSeaAttackSkill='Last Current';
      ['TurnCleanup','','Stay','',''].forEach((x,i)=>v.get(keys[i]).setString(x));
      VaultarisWorldArt.update(s,true);
      const sp=s.__worldArt.sprites.get(e.getUniqueId()),tx=VaultarisSeaRecoveries.strip('sea_octopusfinal','Last Current');
      const recovered=pose.seaMode==='recovery'&&sp.texture.baseTexture===tx[0].baseTexture&&sp.texture.frame.y===256;
      ['PresAttack','windup','Attack','test','Parting Tide'].forEach((x,i)=>v.get(keys[i]).setString(x));
      VaultarisWorldArt.update(s,true);
      return recovered&&pose.seaMode==='windup'&&pose.recoverUntil===0;
    }finally{keys.forEach((k,i)=>v.get(k).setString(old[i]));pose.recoverUntil=0;}
  })()`);
  if(!recoveryCheck)throw Error('Recovery transition failed');
  console.log('Recovery rendered and interrupted by new windup');
  await wait("VaultarisSeaMotion.strip('sea_octopusfinal',2,'Parting Tide')?.length===8");
    const strikeCheck=await ev(`(()=>{
      const s=__vaultarisGame.getSceneStack().getCurrentScene(),v=s.getVariables();
      const keys=['BattleState','PresPhase','EnemyActionType','EnemyAttackId','EnemyAttackName'];
      const old=keys.map(k=>v.get(k).getAsString());
      try{
        ['PresAttack','strike','Attack','test','Parting Tide'].forEach((x,i)=>v.get(keys[i]).setString(x));
        const token=s.getObjects('EnemyToken')[0];
        return ['Parting Tide','Gentle Tap','Last Current'].map((name,row)=>{
          v.get('EnemyAttackName').setString(name);VaultarisWorldArt.update(s,true);
          const sp=s.__worldArt.sprites.get(token.getUniqueId()),expected=
            VaultarisSeaSpecials.strip('sea_octopusfinal',name)||VaultarisSeaAttacks.strip('sea_octopusfinal',name);
          return !!expected && sp.texture.baseTexture===expected[0].baseTexture &&
            sp.texture.frame.y===(row===0?0:row*128);
        });
      }finally{keys.forEach((k,i)=>v.get(k).setString(old[i]));}
    })()`);
    if(strikeCheck.some(x=>!x))throw Error('Strike rendering failed '+JSON.stringify(strikeCheck));
    console.log('Committed boss strike sheets rendered');
    const propCheck=await ev(`(()=>{
      const s=__vaultarisGame.getSceneStack().getCurrentScene(),v=s.getVariables(),f=s.getObjects('EnemyToken')[0].getVariables();
      const keys=['BattleState','PresPhase','EnemyActionType','EnemyAttackId','EnemyAttackName'];
      const old=keys.map(k=>v.get(k).getAsString()),cells=v.get('CommittedEnemyAffectedCells').toJSObject();
      const shield=f.get('ShellHitsLeft').getAsNumber();
      try{
        f.get('ShellHitsLeft').setNumber(0);
        ['PresAttack','strike','Attack','test','Last Current'].forEach((x,i)=>v.get(keys[i]).setString(x));
        v.get('CommittedEnemyAffectedCells').fromJSObject([{X:1,Y:1}]);
        VaultarisSeaProps.update(s);
        const fx=s.__seaProps.sprites.filter(x=>x.visible).length;
        v.get('BattleState').setString('PlayerPlanning');f.get('ShellHitsLeft').setNumber(1);
        VaultarisSeaProps.update(s);
        return [fx,s.__seaProps.sprites.filter(x=>x.visible).length];
      }finally{
        keys.forEach((k,i)=>v.get(k).setString(old[i]));
        v.get('CommittedEnemyAffectedCells').fromJSObject(cells);f.get('ShellHitsLeft').setNumber(shield);
        s.__seaProps.key='';
      }
    })()`);
    if(propCheck[0]!==1||propCheck[1]!==1)throw Error('Prop rendering failed '+JSON.stringify(propCheck));
    console.log('Committed cell and live shield props rendered');
  const fieldCheck=await ev(`(()=>{
    const s=__vaultarisGame.getSceneStack().getCurrentScene(),v=s.getVariables(),
      f=s.getObjects('EnemyToken')[0].getVariables(),h=s.getObjects('HeroToken')[0].getVariables();
    const keys=['BattleState','WdLastKind','EnemyAttackName'],old=keys.map(k=>v.get(k).getAsString()),
      fid=f.get('CombatId').getAsString(),pos=[f.get('GX').getAsNumber(),f.get('GY').getAsNumber(),
        h.get('GX').getAsNumber(),h.get('GY').getAsNumber()],props=v.get('WdProps').toJSObject(),
      hits=v.get('ResolvedPlayerHitCount').getAsNumber(),used=s.__seaFieldUsed,seen=s.__seaFieldSeen;
    const tiles=s.getObjects('Tile').map(t=>{const q=t.getVariables();return [q,q.get('Blocked').getAsBoolean(),q.get('AffectedMark').getAsBoolean()];});
    try{
      f.get('CombatId').setString('enemy_sea_seaweedmimic');
      f.get('GX').setNumber(2);f.get('GY').setNumber(2);h.get('GX').setNumber(1);h.get('GY').setNumber(2);
      ['AttackResolution','release','Kelp Unfurl'].forEach((x,i)=>v.get(keys[i]).setString(x));
      v.get('ResolvedPlayerHitCount').setNumber(0);v.get('WdProps').fromJSObject([]);
      s.__seaFieldUsed=false;
      const created=VaultarisSeaFields.resolve(s);
      VaultarisSeaProps.update(s);
      return created&&(v.get('WdProps').toJSObject()||[]).length===1&&
        s.__seaProps.sprites.some(sp=>sp.visible)&&s.__seaFieldSeen==='enemy_sea_seaweedmimic';
    }finally{
      keys.forEach((k,i)=>v.get(k).setString(old[i]));f.get('CombatId').setString(fid);
      [f.get('GX'),f.get('GY'),h.get('GX'),h.get('GY')].forEach((q,i)=>q.setNumber(pos[i]));
      v.get('WdProps').fromJSObject(props);v.get('ResolvedPlayerHitCount').setNumber(hits);
      tiles.forEach(([q,b,m])=>{q.get('Blocked').setBoolean(b);q.get('AffectedMark').setBoolean(m);});
      s.__seaFieldUsed=used;s.__seaFieldSeen=seen;s.__seaProps.key='';
    }
  })()`);
  if(!fieldCheck)throw Error('Conditional field collision or rendering failed');
  console.log('Conditional field collision, discovery and rendering verified');
await wait("VaultarisSeaApprovedArt.strip('sea_octopusfinal',2)?.length===8 && VaultarisSeaApprovedArt.ready() && !!VaultarisSeaApprovedArt.water(7)");
  console.log('Sea animation frames ready');
  const checks=await ev(`(()=>{
    const s=__vaultarisGame.getSceneStack().getCurrentScene(),v=s.getVariables(),
      foe=s.getObjects('EnemyToken')[0],hero=s.getObjects('HeroToken')[0],f=foe.getVariables();
    const results=[];
    for(const style of ['octopus','cathedral','admiral','bellhermit','diver','voltqueen','leviathan','goldangler','abysswhale','octopusfinal']){
      for(let turn=0;turn<12;turn++){
        v.get('EnemyActionCommitted').setBoolean(false);
        const ok=VaultarisBosses.plan(s,foe,hero,'boss_sea_'+style,style);
        const cells=v.get('CommittedEnemyAffectedCells').toJSObject()||[];
        const cols=v.get('BoardCols').getAsNumber(),rows=v.get('BoardRows').getAsNumber();
        if(!ok||cells.some(c=>c.X<0||c.Y<0||c.X>=cols||c.Y>=rows))throw Error('Invalid '+style+' turn '+turn);
      }
      for(const k of ['Boss6Turn','Boss6Still','Boss6Retreat','Boss6Evades','Boss6Defends'])v.get(k).setNumber(0);
      for(const k of ['Boss6Pending','Boss6SecretUsed','Boss6Guarded','Boss6ForcePower','Boss6ForceVolley'])v.get(k).setBoolean(false);
      v.get('Boss6Sequence').fromJSObject([]);v.get('Boss6Locked').fromJSObject([]);
      results.push(style);
    }
    return results;
  })()`);
  console.log('Boss plans checked',checks.length);
  const pages=await ev(`(async()=>{
    const scene=__vaultarisGame.getSceneStack().getCurrentScene(),out=[];
    for(const kind of ['farewell','shore']){
      if(kind==='shore'){
        const v=scene.getVariables();v.get('Boss6HP').setNumber(1);
        scene.getObjects('EnemyToken')[0].getVariables().get('ShellHitsLeft').setNumber(0);
        v.get('ResolvedEnemyHitCount').setNumber(0);v.get('ResolvedPlayerHitCount').setNumber(1);
        for(const k of ['TerrHeroLethal','TerrEnemyLethal','ParryDeflectedPlayer'])v.get(k).setBoolean(false);
        gdjs.BattleCode.userFunc0x57869e0(scene);
        if(v.get('BattleState').getAsString()!=='EncounterVictory')throw Error('Final boss victory failed');
        const death=scene.__seaDefeat;
        if(!death?.strip||death.strip.length!==12)throw Error('Missing boss defeat sheet');
        VaultarisSeaStates.updateDefeat(scene,death.start+325);
        if(death.sprite.texture.frame.x!==6*128)throw Error('Defeat sheet did not advance');
        VaultarisSeaStory.battle(scene);
      }else VaultarisSeaStory.play(kind,'Sea Tester',()=>{},scene);
      while(document.querySelector('#va-sea-cinema')){
        const root=document.querySelector('#va-sea-cinema'),img=root.querySelector('img');
        await img.decode();out.push(img.getAttribute('src'));
        root.querySelector('button').click();
      }
      if(kind==='farewell')scene.getGame().getVariables().get('SnapEnemyId').setString('boss_sea_octopusfinal');
    }
    return out;
  })()`);
  console.log('Cinematic pages decoded',pages.length);
  await wait("__vaultarisGame.getSceneStack().getCurrentScene().getName()==='CharacterMenu'");
  console.log('Shore returned to Character Menu');
  await ev(`(()=>{
    const g=__vaultarisGame,v=g.getVariables(),ids=[
      'enemy_sea_coralhermit','enemy_sea_glassjelly','boss_sea_octopusfinal'];
    v.get('AlmanacUnlocked').fromJSObject(ids);
    v.get('DiscoveredBehaviors').fromJSObject([
      ...ids.slice(0,2).flatMap(id=>['spot','routine','tell','release'].map(k=>VaultarisWaterBehaviors.key(id,k))),
      ...Array.from({length:5},(_,i)=>VaultarisBosses.key(ids[2],i))
    ]);
    g.getSceneStack().replace('Almanac');return true;
  })()`);
  await wait("__vaultarisGame.getSceneStack().getCurrentScene()?.getName()==='Almanac'");
  for(let i=0;i<3;i++){
    await ev(`__vaultarisGame.getSceneStack().getCurrentScene().getVariables().get('AlmSelIndex').setNumber(${i})`);
    const expected=['Borrowed Shell','Glass Fringe','Parting Tide'][i];
    await wait(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene();
      const text=s.getObjects('MechanicsText')[0]?.getBehavior('Text').getText()||'';
      return text.includes(${JSON.stringify(expected)})&&text.includes('[')&&s.__vaAlmanacPortrait?.visible===true;})()`);
  }
  console.log('Live Almanac selection, tagged mechanics and portraits rendered');
  console.log('Exceptions',errors.slice(-8));
  if(errors.length)throw Error('Browser exceptions: '+errors.slice(-3).join('\n'));
 }finally{ws?.close();chrome.kill();server.closeAllConnections();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});

