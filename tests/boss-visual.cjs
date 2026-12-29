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
    await evaluate("(()=>{const g=__vaultarisGame;g.getVariables().get('TutorialEnabled').setBoolean(false);g.getVariables().get('SnapEnemyId').setString('boss_bellbackwarden');g.getVariables().get('EncounterActive').setBoolean(true);g.getVariables().get('BattleBoardCols').setNumber(9);g.getVariables().get('BattleBoardRows').setNumber(9);g.getSceneStack().replace('Battle',true);return true})()");
    let readyBoss=false;
    for(let i=0;i<90;i++){await sleep(1000);try{readyBoss=await evaluate("(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene();return s.getName()==='Battle'&&s.getObjects('EnemyToken').length>0})()");}catch{}if(readyBoss)break;}
    if(!readyBoss)throw Error('Boss scene failed');
    const result=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),v=s.getVariables(),f=s.getObjects('EnemyToken')[0],h=s.getObjects('HeroToken')[0];const ids=Object.keys(VaultarisBosses.kits),out=[];for(const id of ids){const k=VaultarisBosses.get('boss_'+id);out.push([id,k.names.length,VaultarisBosses.view('boss_'+id,[VaultarisBosses.key('boss_'+id,4)]).behaviors.length]);}f.getVariables().get('CombatId').setString('boss_bellbackwarden');v.get('EnemyActionCommitted').setBoolean(false);VaultarisBosses.plan(s,f,h,'boss_bellbackwarden','Bellback Warden');return {out,state:v.get('BattleState').getAsString(),hp:v.get('Boss6HP').getAsNumber(),marks:v.get('CommittedEnemyAffectedCells').toJSObject()};})()`);
    console.log('Boss plan',JSON.stringify(result));if(result.out.length!==10||result.hp!==4||!result.marks.length)throw Error('Boss plan failed');
    await evaluate("(()=>{const prev=VaultarisBossEffects.battle;VaultarisBossEffects.battle=s=>{const f=s.getObjects('EnemyToken')[0],v=s.getVariables();if(f){f.getVariables().get('CombatId').setString('boss_bellbackwarden');v.get('BattleState').setString('PresAttack');v.get('PresPhase').setString('strike');v.get('Boss6Index').setNumber(0);v.get('Boss6HP').setNumber(4);s.getGame().getVariables().get('SelectedHeroId').setString('hero_bully');v.get('CommittedAttackId').setString('unarmed');v.get('ResolvedWeaponId').setString('unarmed');}prev(s);};return true})()");
    await sleep(5000);
    console.log("Art diagnostics",await evaluate("(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),f=s.getObjects('EnemyToken')[0],sp=[...(s.__bossSprites||new Map()).values()][0];return {foe:f&&[f.getX(),f.getY(),f.getWidth(),f.getOpacity()],sprite:sp&&[sp.x,sp.y,sp.width,sp.height,sp.alpha,sp.visible,sp.texture.valid],strip:!!VaultarisAnimatedArt.strip('BossAttacks','bellbackwarden',0)}})()"));
    const shot=await send('Page.captureScreenshot',{format:'png'});fs.writeFileSync(path.join(root,'tests','boss-preview.png'),Buffer.from(shot.data,'base64'));
    console.log('Exceptions',errors);if(errors.length)process.exitCode=1;
  }catch(e){console.error(e.message);process.exitCode=1;}finally{if(socket)socket.close();browser.kill();server.close();}
})();
