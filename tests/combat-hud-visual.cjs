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
    await evaluate(`(()=>{const g=__vaultarisGame,v=g.getVariables();v.get('TutorialEnabled').setBoolean(false);
      v.get('SnapEnemyId').setString('enemy_bear');v.get('EncounterActive').setBoolean(true);
      v.get('BattleBoardCols').setNumber(5);v.get('BattleBoardRows').setNumber(5);
      g.getSceneStack().replace('Battle',true);return true})()`);
    let ok=false;for(let i=0;i<120;i++){await sleep(500);try{ok=await evaluate("(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene();return s.getName()==='Battle'&&!!s.__vaCombatHud&&s.getVariables().get('BattleState').getAsString()==='PlayerPlanning'&&s.getObjects('HeroToken').length>0})()");}catch{}if(ok)break;}
    if(!ok)throw Error('Battle planning unavailable');
    const clickObject=async name=>{
      const p=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),o=s.getObjects(${JSON.stringify(name)})[0],ui=s.getLayer('UI'),c=document.querySelector('canvas').getBoundingClientRect();
        return {x:c.left+(o.getX()+o.getWidth()/2-ui.getCameraX()+ui.getCameraWidth()/2)*c.width/ui.getCameraWidth(),y:c.top+(o.getY()+o.getHeight()/2-ui.getCameraY()+ui.getCameraHeight()/2)*c.height/ui.getCameraHeight()};})()`);
      await send('Input.dispatchMouseEvent',{type:'mouseMoved',...p});
      await send('Input.dispatchMouseEvent',{type:'mousePressed',button:'left',clickCount:1,...p});await sleep(120);
      await send('Input.dispatchMouseEvent',{type:'mouseReleased',button:'left',clickCount:1,...p});await sleep(250);
    };
    for(let i=0;i<2;i++){
      await clickObject('BtnSettingsCombat');
      const open=await evaluate("(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene();return s.getVariables().get('CombatSettingsOpen').getAsBoolean()})()");
      if(!open)throw Error('Settings did not open');
      await clickObject('BtnCombatSettingsClose');
      const closed=await evaluate("(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene();return !s.getVariables().get('CombatSettingsOpen').getAsBoolean()&&s.getObjects('BtnCombatSettingsClose').every(o=>o.isHidden())&&s.getObjects('long_button').filter(o=>o.getVariables().get('Target').getAsString()==='BtnCombatSettingsClose').every(o=>o.isHidden())})()");
      if(!closed)throw Error('Floating settings close button');
    }
    await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),v=s.getVariables();
      s.getObjects('HeroToken')[0].getVariables().get('Energy').setNumber(0);
      v.get('PlayerParCharge').setNumber(5);v.get('EnemyParry').setNumber(5);
      v.get('CompiledSPD').setNumber(9);v.get('EnemySpeed').setNumber(4);v.get('EnemySpdMod').setNumber(0);return true})()`);
    await sleep(500);
    const state=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),h=s.__vaCombatHud,ui=s.getLayer('UI'),c=document.querySelector('canvas').getBoundingClientRect();
      const x=h.labels[4].x,y=h.labels[4].y,left=ui.getCameraX()-ui.getCameraWidth()/2,top=ui.getCameraY()-ui.getCameraHeight()/2;
      return {labels:h.labels.map(t=>({text:t.text,visible:t.visible})),click:{x:c.left+(x-left)*c.width/ui.getCameraWidth(),y:c.top+(y-top)*c.height/ui.getCameraHeight()},state:s.getVariables().get('BattleState').getAsString()};
    })()`);
    console.log(state);
    if(!state.labels[0].text.includes('5/5')||!state.labels[1].text.includes('1/4')||state.labels[2].text!=='x2')throw Error('Meter remainder or bank incorrect');
    if(process.env.VA_METER_CAPTURE){const shot=await send('Page.captureScreenshot',{format:'png'});fs.writeFileSync(process.env.VA_METER_CAPTURE,Buffer.from(shot.data,'base64'));}
    if(!state.labels[4].visible||state.state!=='PlayerPlanning')throw Error('Surrender not available');
    if(process.env.VA_CAPTURE){const shot=await send('Page.captureScreenshot',{format:'png'});fs.writeFileSync(process.env.VA_CAPTURE,Buffer.from(shot.data,'base64'));}
    const p=state.click;
    await send('Input.dispatchMouseEvent',{type:'mouseMoved',...p});
    await send('Input.dispatchMouseEvent',{type:'mousePressed',button:'left',clickCount:1,...p});await sleep(150);
    await send('Input.dispatchMouseEvent',{type:'mouseReleased',button:'left',clickCount:1,...p});await sleep(300);
    const dialog=async i=>evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),h=s.__vaCombatHud,u=s.getLayer('UI'),c=document.querySelector('canvas').getBoundingClientRect(),t=h.labels[${i}];
      return {open:h.confirm,line:h.prompt.text,state:s.getVariables().get('BattleState').getAsString(),x:c.left+(t.x-u.getCameraX()+u.getCameraWidth()/2)*c.width/u.getCameraWidth(),y:c.top+(t.y-u.getCameraY()+u.getCameraHeight()/2)*c.height/u.getCameraHeight()};})()`);
    const clickPoint=async p=>{
      await send('Input.dispatchMouseEvent',{type:'mouseMoved',...p});
      await send('Input.dispatchMouseEvent',{type:'mousePressed',button:'left',clickCount:1,...p});await sleep(150);
      await send('Input.dispatchMouseEvent',{type:'mouseReleased',button:'left',clickCount:1,...p});await sleep(300);
    };
    const no=await dialog(6);
    if(!no.open||!no.line||no.state==='PlayerDefeated')throw Error('Confirmation missing');
    if(process.env.VA_CAPTURE){const shot=await send('Page.captureScreenshot',{format:'png'});fs.writeFileSync(process.env.VA_CAPTURE,Buffer.from(shot.data,'base64'));}
    await clickPoint({x:no.x,y:no.y});
    const resumed=await dialog(4);
    if(resumed.open||resumed.state!=='PlayerPlanning')throw Error('Cancel failed');
    await clickPoint({x:resumed.x,y:resumed.y});
    const yes=await dialog(5);
    if(!yes.open)throw Error('Confirmation did not reopen');
    await clickPoint({x:yes.x,y:yes.y});
    const result=await evaluate("(()=>{const g=__vaultarisGame,s=g.getSceneStack().getCurrentScene();return {state:s.getVariables().get('BattleState').getAsString(),result:g.getVariables().get('EncounterResult').getAsString()}})()");
    console.log('Surrender',result);if(result.result!=='defeat')throw Error('Surrender failed');
    const desperate=await evaluate(`(()=>{
      const s=__vaultarisGame.getSceneStack().getCurrentScene(),v=s.getVariables(),
        h=s.getObjects('HeroToken')[0].getVariables(),f=s.getObjects('EnemyToken')[0].getVariables();
      v.get('Hz_InputLocked').setBoolean(false);v.get('ActionCommitted').setBoolean(false);
      v.get('WeaponAttackRange').setNumber(1);v.get('WeaponRequiresLOS').setBoolean(false);
      h.get('GX').setNumber(1);h.get('GY').setNumber(1);h.get('Energy').setNumber(0);
      h.get('ChargeActive').setBoolean(false);f.get('GX').setNumber(2);f.get('GY').setNumber(2);
      v.get('BattleState').setString('PlayerPlanning');s.__vaDesperateGo=true;
      gdjs.BattleCode.userFunc0x57b0bb8(s);
      const near=v.get('PlayerActionType').getAsString();
      v.get('BattleState').setString('PlayerPlanning');v.get('ActionCommitted').setBoolean(false);
      f.get('GX').setNumber(4);f.get('GY').setNumber(4);s.__vaDesperateGo=true;
      gdjs.BattleCode.userFunc0x57b0bb8(s);
      return {near,far:v.get('PlayerActionType').getAsString()};
    })()`);
    console.log('Desperate priority',desperate);
    if(desperate.near!=='Attack'||desperate.far!=='Move')throw Error('Desperate priority failed');
    if(errors.length)throw Error(errors.join('\n'));
  }catch(e){console.error(e.message);process.exitCode=1;}finally{if(socket)socket.close();browser.kill();server.close();}
})();
