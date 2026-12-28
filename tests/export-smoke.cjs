const http = require('http'), fs = require('fs'), path = require('path'), os = require('os');
const {spawn} = require('child_process');
const root = path.resolve(__dirname,'..');
const mime = {'.html':'text/html','.js':'text/javascript','.json':'application/json','.png':'image/png','.ogg':'audio/ogg','.mp3':'audio/mpeg','.ttf':'font/ttf','.webp':'image/webp','.wasm':'application/wasm'};
const server = http.createServer((req,res) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(req.url,'http://localhost').pathname); } catch { res.writeHead(400).end(); return; }
  const file = path.resolve(root, '.' + (pathname === '/' ? '/index.html' : pathname));
  if (!file.startsWith(root + path.sep)) {res.writeHead(403).end(); return;}
  fs.stat(file,(err,stat) => {
    if (err || !stat.isFile()) {res.writeHead(404).end(); return;}
    res.writeHead(200,{'Content-Type':mime[path.extname(file)] || 'application/octet-stream','Cache-Control':'public,max-age=3600'});
    fs.createReadStream(file).pipe(res);
  });
});
const sleep = ms => new Promise(r=>setTimeout(r,ms));
(async()=>{
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  const port = server.address().port, debug = 19300 + Math.floor(Math.random()*1000);
  const profile = fs.mkdtempSync(path.join(os.tmpdir(),'vaultaris-chrome-'));
  const exe = process.env.VA_CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const sandbox = process.env.VA_CHROME_NO_SANDBOX === '1' ? ['--no-sandbox'] : [];
  const browser = spawn(exe,['--headless=new',...sandbox,'--disable-gpu','--no-first-run','--no-default-browser-check','--enable-unsafe-swiftshader','--use-angle=swiftshader','--remote-debugging-port='+debug,'--user-data-dir='+profile,'about:blank'],{windowsHide:true,stdio:'ignore'});
  let socket;
  try {
    let tabs;
    for(let n=0;n<100;n++){try{tabs=await (await fetch('http://127.0.0.1:'+debug+'/json/list')).json();break;}catch{await sleep(300);}}
    if(!tabs?.length) throw Error('Chrome debugger unavailable');
    socket = new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);
    await new Promise((r,j)=>{socket.onopen=r;socket.onerror=j;});
    let id=0;const pending=new Map(), errors=[];
    socket.onmessage = e=>{
      const m=JSON.parse(e.data);
      if(m.id){const p=pending.get(m.id);if(p){pending.delete(m.id);m.error?p.reject(Error(JSON.stringify(m.error))):p.resolve(m.result);}}
      if(m.method==='Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
    };
    const send=(method,params={})=>new Promise((resolve,reject)=>{let n=++id;pending.set(n,{resolve,reject});socket.send(JSON.stringify({id:n,method,params}));});
    const evaluate=async expression=>{const r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value;};
    await send('Runtime.enable');await send('Page.enable');
    await send('Page.navigate',{url:'http://127.0.0.1:'+port+'/?test=1'});
    let ready=false;
    for(let n=0;n<240;n++){
      try{ready=await evaluate('!!(window.__vaultarisGame && window.__vaultarisGame.getSceneStack().getCurrentScene())');}catch{}
      if(ready)break;
      await sleep(1000);
    }
    if(!ready)throw Error('Game did not start; exceptions '+errors.slice(0,4).join('\n'));
    console.log('Initial scene',await evaluate('window.__vaultarisGame.getSceneStack().getCurrentScene().getName()'));
    await evaluate("window.__vaultarisGame.getSceneStack().replace('Battle', true); true");
    let battle;
    for(let n=0;n<120;n++){
      await sleep(1000);
      battle=await evaluate("(()=>{let s=__vaultarisGame.getSceneStack().getCurrentScene();return s ? {name:s.getName(),panels:s.getObjects('VAActionPanel').length,ui:s.getLayer('UI').getCameraWidth(),buttons:s.getObjects('BtnMeleeBg').map(o=>[o.getX(),o.getY()])} : {name:'loading',panels:0}})()");
      if(battle.name==='Battle' && battle.panels===4)break;
      if(errors.length)break;
    }
    console.log('Battle',battle);
    if(battle?.name!=='Battle' || battle.panels!==4)process.exitCode=1;
    for(const [width,height] of [[360,640],[720,1280],[1280,720]]){
      await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:false});
      await sleep(1200);
      console.log('Viewport',width,height,await evaluate("(()=>{let s=__vaultarisGame.getSceneStack().getCurrentScene(),l=s.getLayer('UI');return {width:l.getCameraWidth(),height:l.getCameraHeight(),buttons:['BtnMeleeBg','BtnRangedBg','BtnSkillBg','BtnBuffBg'].map(n=>{let o=s.getObjects(n)[0];return o&&[o.getX(),o.getY()]})}})()"));
    }
    function combatChecks() {
      const game=window.__vaultarisGame, scene=game.getSceneStack().getCurrentScene();
      const sv=scene.getVariables(), gv=game.getVariables(), checks=[];
      const assert=(ok,label)=>{if(!ok)throw Error(label);checks.push(label);};
      for(const name of ['HeroToken','EnemyToken']){
        if(!scene.getObjects(name).length)scene.createObject(name);
        scene.getObjects(name).forEach((o,i)=>{o.getVariables().get('GX').setNumber(i ? -100 : name==='HeroToken' ? 0 : 1);o.getVariables().get('GY').setNumber(0);o.getVariables().get('Defended').setBoolean(false);});
      }
      const num=(v,n,x)=>v.get(n).setNumber(x), str=(v,n,x)=>v.get(n).setString(x);
      num(sv,'BoardCols',3);num(sv,'BoardRows',3);
      sv.get('CommittedAffectedCells').fromJSObject([]);
      sv.get('CommittedEnemyAffectedCells').fromJSObject([]);
      sv.get('SporeAttacking').setBoolean(false);
      str(sv,'CommittedAttackId','test');num(sv,'CommittedAttackTX',1);num(sv,'CommittedAttackTY',0);
      str(sv,'EnemyAttackId','test');str(sv,'ForceEnemyAttackId','');str(sv,'EnemyActionType','Attack');
      num(sv,'EnemyAttackTX',0);num(sv,'EnemyAttackTY',0);
      num(gv,'StatusParry',2);num(sv,'EnemyParry',2);
      num(sv,'PlayerAgiMod',0);num(sv,'EnemyAgiMod',0);num(sv,'EnemyDebuffAgi',0);
      const resolve=()=>gdjs.BattleCode.userFunc0x5c03c48(scene);
      for(const [p,e,priority,ph,eh] of [[3,2,'player',1,0],[2,3,'enemy',0,1],[2,2,'tie',1,1]]){
        num(gv,'StatusAgility',p);num(sv,'EnemyAgility',e);
        num(sv,'PlayerParCharge',0);num(sv,'EnemyParCharge',0);resolve();
        assert(sv.get('AgilityPriority').getAsString()===priority,'AGI '+p+'/'+e);
        assert(sv.get('ResolvedPlayerHitCount').getAsNumber()===ph && sv.get('ResolvedEnemyHitCount').getAsNumber()===eh,'Hits '+priority);
      }
      num(sv,'PlayerParCharge',2);num(sv,'EnemyParCharge',2);resolve();
      assert(sv.get('ParryDeflectedEnemy').getAsBoolean() && sv.get('ParryDeflectedPlayer').getAsBoolean(),'Both PAR deflect');
      assert(sv.get('PlayerParCharge').getAsNumber()===0 && sv.get('EnemyParCharge').getAsNumber()===0,'PAR consumed');
      const cleanup=gdjs.BattleCode.userFunc0x3844408;
      sv.get('BasicCommittedThisTurn').setBoolean(true);cleanup(scene);
      assert(sv.get('BasicCooldown').getAsBoolean(),'Basic cooldown next turn');
      cleanup(scene);assert(!sv.get('BasicCooldown').getAsBoolean(),'Basic cooldown clears');
      num(gv,'StatusSpeed',5);num(sv,'EnemySpeed',2);
      num(sv,'PlayerSpdMod',0);num(sv,'EnemySpdMod',0);num(sv,'CompiledSPD',1);
      cleanup(scene);assert(sv.get('CompiledSPD').getAsNumber()===4 && sv.get('ExtraAttacks').getAsNumber()===2,'SPD bank and remainder');
      num(gv,'StatusSpeed',1);cleanup(scene);
      assert(sv.get('CompiledSPD').getAsNumber()===4,'No SPD gain when slower');
      num(gv,'StatusParry',7);num(sv,'EnemyParry',2);num(sv,'PlayerParCharge',0);
      cleanup(scene);cleanup(scene);
      assert(sv.get('PlayerParCharge').getAsNumber()===2,'PAR accumulation capped');
      num(sv,'BoardCols',9);num(sv,'BoardRows',9);num(sv,'TileSize',120);
      VaultarisExportUi.battle(scene);
      assert(scene.getLayer('').getCameraZoom()<=1 && scene.__vaFitKey.includes('9:9:'),'Large board fit');
      return checks;
    }
    console.log('Combat checks',await evaluate('('+combatChecks.toString()+')()'));
    console.log('Exceptions',JSON.stringify(errors.slice(0,8)));
    if(errors.length)process.exitCode=1;
  } finally {socket?.close();browser.kill();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;server.close();});
