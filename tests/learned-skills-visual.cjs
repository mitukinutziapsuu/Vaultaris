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
    await evaluate(`(()=>{const g=__vaultarisGame,v=g.getVariables();
      v.get('TutorialEnabled').setBoolean(false);v.get('SelectedHeroId').setString('hero_bully');
      v.get('EquippedSkill1Id').setString('skill_shin_kick');v.get('EquippedSkill2Id').setString('skill_sucker_punch');
      g.getSceneStack().replace('SkillManager',true);return true})()`);
    let ok=false;
    for(let i=0;i<120;i++){await sleep(500);try{ok=await evaluate("(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene();return s.getName()==='SkillManager'&&!!s.__vaSmInitialized&&!!__vaultarisGame.__vi})()");}catch{}if(ok)break;}
    if(!ok)throw Error('Skill Manager unavailable');
    await evaluate(`(()=>{const g=__vaultarisGame;g.__vi.learn('hero_bully','skill_curl_up');
      const s=g.getSceneStack().getCurrentScene(),v=s.getVariables();
      v.get('SmPanelMode').setString('browser');v.get('SmScrollY').setNumber(0);return true})()`);
    await sleep(1000);
    const result=await evaluate(`(()=>{const g=__vaultarisGame,s=g.getSceneStack().getCurrentScene(),v=s.getVariables();
      const cards=[];for(let i=1;i<=8;i++){const o=s.getObjects('CardText'+i)[0];if(o&&!o.isHidden())cards.push({text:o.getBehavior('Text').getText(),opacity:o.getOpacity()});}
      return {learned:g.__vi.learnedOf('hero_bully'),cards,mode:v.get('SmPanelMode').getAsString()};
    })()`);
    console.log(JSON.stringify(result,null,2));
    if(!result.cards.some(c=>c.text.includes('Curl Up Like a Baby')&&c.opacity===255))throw Error('Learned cross-hero skill missing');
    if(!result.cards.some(c=>c.text.includes('Equipped')&&c.opacity===51))throw Error('Equipped opacity incorrect');
    if(process.env.VA_CAPTURE){const shot=await send('Page.captureScreenshot',{format:'png'});fs.writeFileSync(process.env.VA_CAPTURE,Buffer.from(shot.data,'base64'));}
    if(errors.length)throw Error(errors.join('\n'));
  }catch(e){console.error(e.message);process.exitCode=1;}finally{if(socket)socket.close();browser.kill();server.close();}
})();