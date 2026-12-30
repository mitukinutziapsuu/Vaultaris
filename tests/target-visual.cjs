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
    console.log('Map preparation',await evaluate(`(async()=>{
      const g=__vaultarisGame,v=g.getVariables(),old=v.get('AdvMapId').getAsString();
      const order=v.get('LevelMapOrder'),map=order.getChildAt(0).getAsString(),start=performance.now();
      v.get('AdvMapId').setString(map);
      await VaultarisStreaming.prepare(g,'Adventure');
      const result={map,ids:VaultarisStreaming.mapIds(g,map),ms:Math.round(performance.now()-start),
        ready:VaultarisStreaming.ready(g,'Adventure')};v.get('AdvMapId').setString(old);return result;
    })()`));
    await evaluate(`(()=>{const g=__vaultarisGame,v=g.getVariables();v.get('TutorialEnabled').setBoolean(false);
      v.get('SelectedHeroId').setString('hero_hobbyist');v.get('EquippedWeaponId').setString('stone');
      v.get('SnapEnemyId').setString('enemy_bear');v.get('EncounterActive').setBoolean(true);
      v.get('BattleBoardCols').setNumber(3);v.get('BattleBoardRows').setNumber(3);
      g.getSceneStack().replace('Battle',true);return true;})()`);
    let ok=false;
    for(let i=0;i<100;i++){await sleep(500);try{ok=await evaluate("(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene();return s.getName()==='Battle'&&!!s.__vc&&s.getObjects('HeroToken').length>0})()");}catch{}if(ok)break;}
    if(!ok)throw Error('Battle not ready');
    await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),v=s.getVariables(),h=s.getObjects('HeroToken')[0].getVariables();
      h.get('GX').setNumber(0);h.get('GY').setNumber(0);s.__vc.resetPlan();
      v.get('ResolvedWeaponId').setString('stone');v.get('WeaponAttackType').setString('Ranged');
      v.get('BattleState').setString('PlayerPlanning');v.get('AttackSelected').setString('weapon');
      for(const k of ['ActionCommitted','CombatSettingsOpen','BossPopOpen','TutModalOpen','BasicCooldown','HasAttackProposal','InputConsumed','PressLatched'])v.get(k).setBoolean(false);
      return true;})()`);
    await sleep(1000);
    console.log('Target diagnostics',await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),v=s.getVariables(),c=s.__vc.ctx();
      return {hero:[c.hx,c.hy],board:[c.cols,c.rows],range:v.get('WeaponAttackRange').getAsNumber(),base:VaultarisHeroRules.range(__vaultarisGame.getVariables(),'stone'),legal:VaultarisHeroRules.legalBasic(c,1,1,2,false),state:v.get('BattleState').getAsString(),sel:v.get('AttackSelected').getAsString()};})()`));
    const shot=await send('Page.captureScreenshot',{format:'png'});fs.writeFileSync(path.join(root,'tests','target-preview.png'),Buffer.from(shot.data,'base64'));
    for(const [x,y] of [[1,0],[0,1],[1,1],[2,0],[0,2],[2,1],[1,2],[2,2]]) {
    await evaluate("(()=>{const v=__vaultarisGame.getSceneStack().getCurrentScene().getVariables();v.get('HasAttackProposal').setBoolean(false);v.get('HasValidSelection').setBoolean(false);return true})()");
    const pt=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),v=s.getVariables(),ts=v.get('TileSize').getAsNumber(),l=s.getLayer('');
      const p=l.convertInverseCoords(v.get('OriginX').getAsNumber()+(${x}+.5)*ts,v.get('OriginY').getAsNumber()+(${y}+.5)*ts),b=document.querySelector('canvas').getBoundingClientRect();
      return {x:b.left+p[0]*b.width/__vaultarisGame.getGameResolutionWidth(),y:b.top+p[1]*b.height/__vaultarisGame.getGameResolutionHeight()};})()`);
    await send('Input.dispatchMouseEvent',{type:'mouseMoved',...pt});
    await send('Input.dispatchMouseEvent',{type:'mousePressed',button:'left',clickCount:1,...pt});await sleep(120);
    await send('Input.dispatchMouseEvent',{type:'mouseReleased',button:'left',clickCount:1,...pt});await sleep(400);
    const result=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),v=s.getVariables();return {proposal:v.get('HasAttackProposal').getAsBoolean(),target:[v.get('AttackTargetX').getAsNumber(),v.get('AttackTargetY').getAsNumber()],click:[v.get('ClickGX').getAsNumber(),v.get('ClickGY').getAsNumber()],info:s.getObjects('BattleInfoText')[0]?.getBehavior('Text').getText()};})()`);
    console.log('Pointer target',x,y,result);
    if(!result.proposal||result.target[0]!==x||result.target[1]!==y)throw Error('Target rejected');
    }
    if(errors.length)throw Error(errors.join('\n'));
  }catch(e){console.error(e.message);process.exitCode=1;}finally{if(socket)socket.close();browser.kill();server.close();}
})();
