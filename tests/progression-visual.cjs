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
      for(const [k,n] of Object.entries({HeroLevel:8,HeroXP:46,XPNext:3,StatusPoints:0,StatusParry:10,StatusLevelRecorded:8,InsightEXP:46,InsightLevel:2,InsightPoints:0,InsightSkillPoints:0}))v.get(k).setNumber(n);
      g.getSceneStack().replace('InsightStatus',true);return true})()`);
    let ok=false;for(let i=0;i<120;i++){await sleep(500);try{ok=await evaluate("(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene();return !!s.getObjects('BtnHoneParry')[0]&&__vaultarisGame.getVariables().get('HeroLevel').getAsNumber()===9})()");}catch{}if(ok)break;}
    if(!ok)throw Error('Status scene unavailable');
    const result=await evaluate(`(()=>{const g=__vaultarisGame,v=g.getVariables(),s=g.getSceneStack().getCurrentScene(),ui=s.getLayer('UI'),o=s.getObjects('BtnHoneParry')[0],c=document.querySelector('canvas').getBoundingClientRect();
      const read=k=>v.get(k).getAsNumber();
      return {scene:s.getName(),level:read('HeroLevel'),xp:read('HeroXP'),next:read('XPNext'),points:read('StatusPoints'),parry:read('StatusParry'),ins:read('InsightLevel'),insxp:read('InsightEXP'),ip:read('InsightPoints'),
      click:{x:c.left+(o.getX()+o.getWidth()/2)*c.width/ui.getCameraWidth(0),y:c.top+(o.getY()+o.getHeight()/2)*c.height/ui.getCameraHeight(0)}};
    })()`);
    console.log('Normalized',result);
    if(result.level!==9||result.xp!==4||result.next!==59||result.points!==1||result.ins!==5||result.insxp!==1||result.ip!==3)throw Error('Normalization failed');
    const click=async p=>{await send('Input.dispatchMouseEvent',{type:'mouseMoved',...p});await send('Input.dispatchMouseEvent',{type:'mousePressed',button:'left',clickCount:1,...p});await sleep(200);await send('Input.dispatchMouseEvent',{type:'mouseReleased',button:'left',clickCount:1,...p});await sleep(250);};
    await click(result.click);
    const staged=await evaluate("(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene();return s.__vaStatusState||s.__vaStatus||null})()");
    const confirm=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),o=s.getObjects('BtnHoneConfirm')[0],ui=s.getLayer('UI'),c=document.querySelector('canvas').getBoundingClientRect();return {x:c.left+(o.getX()+o.getWidth()/2)*c.width/ui.getCameraWidth(0),y:c.top+(o.getY()+o.getHeight()/2)*c.height/ui.getCameraHeight(0)};})()`);
    await click(confirm);
    const final=await evaluate("(()=>{const v=__vaultarisGame.getVariables();return {parry:v.get('StatusParry').getAsNumber(),points:v.get('StatusPoints').getAsNumber()}})()");
    console.log('After click and confirm',final);
    if(final.parry!==11||final.points!==0)throw Error('Uncapped parry allocation failed');
    if(errors.length)throw Error(errors.join('\n'));
  }catch(e){console.error(e.message);process.exitCode=1;}finally{if(socket)socket.close();browser.kill();server.close();}
})();
