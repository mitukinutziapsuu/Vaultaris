const http = require('http'), fs = require('fs'), path = require('path'), os = require('os');
const {spawn} = require('child_process');
const root = path.resolve(__dirname,'..');
const captures=fs.mkdtempSync(path.join(os.tmpdir(),'vaultaris-locomotion-'));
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

    const ids=['bellbackwarden','belltitan','blacktidecaptain','brinemaster','bully','departuretidemill','grimoirereader','hobbyist','keelbreaker','ledgermatron','pearlsovereign','reefwarden','stormkeel'];
    const directions=await evaluate("[-1,0,1].flatMap(x=>[-1,0,1].map(y=>[x,y,VaultarisAnimatedArt.direction(x,y)]))");
    console.log('Directions',JSON.stringify(directions));
    await evaluate(`(()=>{for(const id of ${JSON.stringify(ids)})for(let row=0;row<4;row++)VaultarisAnimatedArt.strip('Locomotion',id,row);return true})()`);
    let loaded=false;
    for(let i=0;i<90;i++){
      await sleep(1000);
      loaded=await evaluate(`${JSON.stringify(ids)}.every(id=>[0,1,2,3].every(row=>!!VaultarisAnimatedArt.strip('Locomotion',id,row)))`);
      if(loaded)break;
    }
    if(!loaded)throw Error('Locomotion strips failed to load');
    await evaluate(`(()=>{const prev=VaultarisBossEffects.battle;window.__motionTest={mode:'idle',start:performance.now()};VaultarisBossEffects.battle=s=>{
      const t=window.__motionTest,v=s.getVariables(),f=s.getObjects('EnemyToken')[0],h=s.getObjects('HeroToken')[0];
      if(f&&h){
        f.getVariables().get('CombatId').setString('boss_bellbackwarden');
        s.getGame().getVariables().get('SelectedHeroId').setString('hero_bully');
        v.get('BattleState').setString('Plan');
        const d=({idle:[0,0],front:[0,1],back:[0,-1],side:[1,0],left:[-1,0]})[t.mode];
        const tiles=s.getObjects('Tile'),xs=tiles.map(o=>o.getX()),ys=tiles.map(o=>o.getY());
        const tw=tiles[0].getWidth(),cx=(Math.min(...xs)+Math.max(...xs)+tw)/2,cy=(Math.min(...ys)+Math.max(...ys)+tw)/2;
        const k=Math.min(1,(performance.now()-t.start)/2000)*tw*.2;
        h.setPosition(cx-tw-h.getWidth()/2+d[0]*k,cy-h.getHeight()/2+d[1]*k);
        f.setPosition(cx+tw-f.getWidth()/2+d[0]*k,cy-f.getHeight()/2+d[1]*k);
      }
      prev(s);
    };return true})()`);
    for(const mode of ['idle','front','back','side','left']){
      await evaluate(`window.__motionTest={mode:'${mode}',start:performance.now()};true`);
      await sleep(300);
      const state=await evaluate("(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),h=s.__heroMotionArt,b=[...s.__bossSprites.values()][0];return {hero:!!h?.visible,boss:!!b?.visible,heroFlip:h?.scale.x<0,bossFlip:b?.scale.x<0,heroTexture:h?.texture?.baseTexture?.resource?.url,bossTexture:b?.texture?.baseTexture?.resource?.url}})()");
      console.log(mode,JSON.stringify(state));
      if(!state.hero||!state.boss)throw Error('Missing visible art '+mode);
      const row={idle:0,front:1,back:2,side:3,left:3}[mode];
      for(const url of [state.heroTexture,state.bossTexture]){
        const n=Number(url?.match(/frame-(\d+)\.png$/)?.[1]);
        if(!(n>=row*8&&n<row*8+8))throw Error('Wrong animation row '+mode+' '+url);
      }
      if(state.heroFlip!==(mode==='left')||state.bossFlip!==(mode==='left'))throw Error('Wrong flip '+mode);
      const shot=await send('Page.captureScreenshot',{format:'png'});
      fs.writeFileSync(path.join(captures,'locomotion-'+mode+'.png'),Buffer.from(shot.data,'base64'));
    }
    console.log('All 52 strips loaded. Captures',captures,'Exceptions',errors);if(errors.length)process.exitCode=1;
  }catch(e){console.error(e.message);process.exitCode=1;}finally{if(socket)socket.close();browser.kill();server.close();}
})();
