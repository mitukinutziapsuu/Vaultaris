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
      v.get('AdvMapId').setString('level_11_tutorial');v.get('CurrentLevelId').setString('level_11');
      g.getSceneStack().replace('Adventure',true);return true})()`);
    let ok=false;for(let i=0;i<120;i++){await sleep(500);try{ok=await evaluate("(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene();return s.getName()==='Adventure'&&s.getObjects('Adventurer').length>0})()");}catch{}if(ok)break;}
    if(!ok)throw Error('Adventure unavailable');
    const clickObject=async name=>{
      const p=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),o=s.getObjects(${JSON.stringify(name)})[0],ui=s.getLayer('UI'),c=document.querySelector('canvas').getBoundingClientRect();
        return {x:c.left+(o.getX()+o.getWidth()/2-ui.getCameraX()+ui.getCameraWidth()/2)*c.width/ui.getCameraWidth(),y:c.top+(o.getY()+o.getHeight()/2-ui.getCameraY()+ui.getCameraHeight()/2)*c.height/ui.getCameraHeight()};})()`);
      await send('Input.dispatchMouseEvent',{type:'mouseMoved',...p});
      await send('Input.dispatchMouseEvent',{type:'mousePressed',button:'left',clickCount:1,...p});await sleep(150);
      await send('Input.dispatchMouseEvent',{type:'mouseReleased',button:'left',clickCount:1,...p});await sleep(300);
    };
    for(let i=0;i<2;i++){
      console.log('Adventure button',await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),o=s.getObjects('BtnSettingsAdventure')[0],u=s.getLayer('UI');return {x:o.getX(),y:o.getY(),w:o.getWidth(),h:o.getHeight(),hidden:o.isHidden(),layer:o.getLayer(),ui:[u.getCameraX(),u.getCameraY(),u.getCameraWidth(),u.getCameraHeight()],open:s.getVariables().get('AdvSettingsOpen').getAsBoolean()}})()`));
      await clickObject('BtnSettingsAdventure');
      if(process.env.VA_CAPTURE){const shot=await send('Page.captureScreenshot',{format:'png'});fs.writeFileSync(process.env.VA_CAPTURE,Buffer.from(shot.data,'base64'));}
      if(!await evaluate("(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene();return s.getVariables().get('AdvSettingsOpen').getAsBoolean()})()")){
        console.log('Input diagnostic',await evaluate("__vaultarisGame.getSceneStack().getCurrentScene().__advSettingsDebug"));
        throw Error('Adventure settings did not open');
      }
      await clickObject('BtnAdvSettingsClose');
      if(!await evaluate("(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene();return !s.getVariables().get('AdvSettingsOpen').getAsBoolean()&&s.getObjects('BtnAdvSettingsClose').every(o=>o.isHidden())&&s.getObjects('long_button').filter(o=>o.getVariables().get('Target').getAsString()==='BtnAdvSettingsClose').every(o=>o.isHidden())})()"))throw Error('Adventure close button remains');
    }
    console.log('Adventure settings: two cycles passed');
    if(errors.length)throw Error(errors.join('\n'));
  }catch(e){console.error(e.message);process.exitCode=1;}finally{if(socket)socket.close();browser.kill();server.close();}
})();
