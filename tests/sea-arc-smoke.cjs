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
  await send('Runtime.enable');await send('Page.enable');await send('Page.navigate',{url:'http://127.0.0.1:'+port+'/?test=1'});
  await wait('!!window.__vaultarisGame && !!__vaultarisGame.getSceneStack().getCurrentScene()');
  await wait("!!document.querySelector('#va-player-name')");
  await ev(`(()=>{document.querySelector('#va-player-name').value='Sea Tester';document.querySelector('#va-opening button').click();
    for(let i=0;i<5;i++)document.querySelector('#va-opening button').click();
    document.querySelector('#va-opening .va-hero').click();
    [...document.querySelectorAll('#va-opening button')].find(b=>b.textContent.startsWith('Confirm')).click();return true;})()`);
  await wait("__vaultarisGame.getSceneStack().getCurrentScene().getName()==='Adventure'");
  await ev(`(()=>{const g=__vaultarisGame,v=g.getVariables(),p=v.get('LevelProgression');
    v.get('TutorialEnabled').setBoolean(false);
    const current=g.getSceneStack().getCurrentScene();current.__learning=null;
    for(let i=0;i<p.getChildrenCount();i++)p.getChildAt(i).getChild('IsUnlocked').setBoolean(true);
    v.get('CurrentLevelId').setString('level_21');v.get('AdvMapId').setString('waterdeck_21');
    VaultarisMapReturn.fresh(g);g.getSceneStack().replace('Adventure');return true;})()`);
  await wait("__vaultarisGame.getSceneStack().getCurrentScene()?.getVariables().get('AdvMapLoaded').getAsBoolean() && __vaultarisGame.getSceneStack().getCurrentScene().getVariables().get('AdvLoadedMapId').getAsString()==='waterdeck_21' && !document.querySelector('#va-loading')");
  await wait("!!__vaultarisGame.getSceneStack().getCurrentScene().__seaScenery?.grid");
  await sleep(2000);
  console.log('Sea map',await ev(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),v=s.getVariables();return {name:s.getName(),props:s.__seaScenery.sprites.length,enemies:s.getObjects('EnemyBatch4').length,info:v.get('AdvEnemyInfo').getAsString().slice(0,300),levels:__vaultarisGame.getVariables().get('LevelProgression').getChildrenCount()};})()`));
  await ev(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),v=s.getVariables(),g=__vaultarisGame.getVariables();
    g.get('SnapEnemyId').setString('boss_sea_octopus');v.get('AdvCombatActive').setBoolean(true);return true;})()`);
  await wait("!!document.querySelector('#va-sea-cinema')");
  await ev(`(()=>{for(let i=0;i<7;i++)document.querySelector('#va-sea-cinema button').click();return true;})()`);
  await wait("!document.querySelector('#va-sea-cinema')");
  console.log('Arrival cinematic passed');
  await ev(`(()=>{const g=__vaultarisGame,v=g.getVariables();v.get('CurrentLevelId').setString('level_30');v.get('AdvMapId').setString('waterdeck_30');
    VaultarisMapReturn.fresh(g);v.get('SnapEnemyId').setString('boss_sea_octopusfinal');
    v.get('SnapMapId').setString('waterdeck_30');v.get('EncounterActive').setBoolean(true);
    VaultarisStreaming.ready=()=>true;
    g.getSceneStack().replace('Battle');return true;})()`);
  await wait("__vaultarisGame.getSceneStack().getCurrentScene().getName()==='Battle' && __vaultarisGame.getSceneStack().getCurrentScene().getObjects('EnemyToken').length>0");
  await wait("__vaultarisGame.getSceneStack().getCurrentScene()?.getObjects('EnemyToken')[0]?.getVariables().get('CombatId').getAsString() === 'boss_sea_octopusfinal' && !!__vaultarisGame.getSceneStack().getCurrentScene().__initialEnemyCentered");
  console.log('Battle',await ev(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),e=s.getObjects('EnemyToken')[0],v=e.getVariables();return {id:v.get('CombatId').getAsString(),gx:v.get('GX').getAsNumber(),gy:v.get('GY').getAsNumber(),centered:s.__initialEnemyCentered};})()`));
  await wait("VaultarisSeaMotion.strip('sea_octopusfinal',2,'Parting Tide')?.length===8");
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
        scene.getVariables().get('BattleState').setString('EncounterVictory');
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
  console.log('Exceptions',errors.slice(-8));
  if(errors.length)throw Error('Browser exceptions: '+errors.slice(-3).join('\n'));
 }finally{ws?.close();chrome.kill();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
