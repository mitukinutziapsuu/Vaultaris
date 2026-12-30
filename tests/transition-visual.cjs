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
    await evaluate("(()=>{const g=__vaultarisGame;g.getVariables().get('TutorialEnabled').setBoolean(false);g.getSceneStack().replace('LevelsList',true);return true})()");
    let readyList=false;
    for(let i=0;i<120;i++){await sleep(500);try{readyList=await evaluate("__vaultarisGame.getSceneStack().getCurrentScene().getName()==='LevelsList'");}catch{}if(readyList)break;}
    if(!readyList)throw Error('Level list unavailable');
    await evaluate(`(()=>{const g=__vaultarisGame,v=g.getVariables(),s=g.getSceneStack().getCurrentScene(),order=v.get('LevelMapOrder');
      v.get('AdvMapId').setString(order.getChildAt(9).getAsString());v.get('CurrentLevelId').setString('level_10');
      s.requestChange(gdjs.SceneChangeRequest.REPLACE_SCENE,'Adventure');return true;})()`);
    let native=0,custom=0,entered=false;
    for(let i=0;i<240;i++){await sleep(250);const t=await evaluate(`(()=>{const g=__vaultarisGame,s=g.getSceneStack().getCurrentScene();
      return {name:s?.getName(),native:!!g._displayedLoadingScreen,custom:!!document.querySelector('#va-loading'),trees:s?.getName()==='Adventure'?s.getObjects('TreeTile').map(o=>o.getAnimationFrame()):[]};})()`);
      if(i%40===0)console.log('Transition progress',i,t,await evaluate(`(()=>{const g=__vaultarisGame;return {paused:g._paused,percent:document.querySelector('#va-loading .percent')?.textContent,map:g.getVariables().get('AdvMapId').getAsString(),ready:VaultarisStreaming.ready(g,'Adventure')};})()`));
      native+=+t.native;custom+=+t.custom;if(t.name==='Adventure'&&!t.custom&&t.trees.length){
        const counts=[0,0,0,0];for(const n of t.trees)counts[n]=(counts[n]||0)+1;
        console.log('Transition', {native,custom,trees:counts,weights:await evaluate('VaultarisTrees.weights(10)')});entered=true;break;
      }
    }
    if(!entered||native||!custom)throw Error('Transition failed '+JSON.stringify({entered,native,custom}));
    if(errors.length)throw Error(errors.join('\n'));
  }catch(e){console.error(e.message);process.exitCode=1;}finally{if(socket)socket.close();browser.kill();server.close();}
})();
