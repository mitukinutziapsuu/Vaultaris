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
    if(process.env.VA_MENU_PORTRAIT) await send('Emulation.setDeviceMetricsOverride',{width:847,height:827,deviceScaleFactor:1,mobile:false});
    await send('Page.navigate',{url:'http://127.0.0.1:'+port+'/?test=1'});
    let ready=false;
    for(let n=0;n<240;n++){
      try{ready=await evaluate('!!(window.__vaultarisGame && window.__vaultarisGame.getSceneStack().getCurrentScene())');}catch{}
      if(ready)break;
      await sleep(1000);
    }
    if(!ready)throw Error('Game did not start; exceptions '+errors.slice(0,4).join('\n'));
    console.log('Initial scene',await evaluate('window.__vaultarisGame.getSceneStack().getCurrentScene().getName()'));
    const go=async name=>{await evaluate("__vaultarisGame.getSceneStack().replace('"+name+"',true);true");for(let i=0;i<90;i++){await sleep(1000);try{if(await evaluate("__vaultarisGame.getSceneStack().getCurrentScene()?.getName()===\x27"+name+"\x27"))break;}catch{}}await sleep(700);};
    const shot=async name=>{if(!process.env.VA_MENU_CAPTURE)return;const p=await send('Page.captureScreenshot',{format:'png'});fs.writeFileSync(path.join(process.env.VA_MENU_CAPTURE,name+'.png'),Buffer.from(p.data,'base64'));};

    await go('MainMenu');
    await evaluate(`gdjs.evtTools.runtimeScene.replaceScene(__vaultarisGame.getSceneStack().getCurrentScene(),'CharacterSelect',false);true`);
    await sleep(100);
    if(!await evaluate("!!document.querySelector('#va-loading')"))throw Error('Loading overlay missing');
    await shot('loading-transition');
    for(let i=0;i<90;i++){await sleep(100);if(await evaluate("__vaultarisGame.getSceneStack().getCurrentScene()?.getName()==='CharacterSelect' && !document.querySelector('#va-loading')"))break;}
    if(!await evaluate("__vaultarisGame.getSceneStack().getCurrentScene()?.getName()==='CharacterSelect'"))throw Error('Transition did not finish');
    await evaluate("__vaultarisGame.getVariables().get('TutorialEnabled').setBoolean(false);true");
    await go('Battle');
    const check=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),e=s.getObjects('EnemyToken')[0]||s.createObject('EnemyToken');
      e.hide(false);const tile=s.getObjects('Tile')[0];e.setPosition(tile?tile.getX():1000,tile?tile.getY():500);const v=s.getVariables();v.get('EnemyParry').setNumber(2);v.get('EnemyParCharge').setNumber(1);
      VaultarisEnemyParry.update(s);const off=!s.__enemyParryMarker?.visible;
      v.get('EnemyParCharge').setNumber(2);VaultarisEnemyParry.update(s);
      return [off,!!s.__enemyParryMarker?.visible];})()`);
    if(!check[0]||!check[1])throw Error('Parry marker '+JSON.stringify(check));
    await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene();window.__parryTest=setInterval(()=>{const v=s.getVariables();v.get('EnemyParry').setNumber(2);v.get('EnemyParCharge').setNumber(2);VaultarisEnemyParry.update(s);},16);return true;})()`);
    await sleep(250);await shot('enemy-parry-ready');
    await evaluate("clearInterval(window.__parryTest);true");
    console.log('Loading transition and Parry marker passed',errors);
  } finally {socket?.close();browser.kill();server.close();}
})();
