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
    await go('CharacterSelect');
    const states=await evaluate(`(async()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),m=__vaultarisGame.getImageManager();
      const names=['Long','Square','Tab'].flatMap(sh=>['Normal','Hover','Pressed','Disabled','Selected'].map(st=>'assets/Buttons_batch2/Button_'+sh+'_'+st+'.png'));
      await Promise.all(names.map(n=>m.loadResource(n)));return names.map(n=>[n,m.getPIXITexture(n).valid && m.getPIXITexture(n)!==m.getInvalidPIXITexture()]);})()`);
    if(states.length!==15||states.some(x=>!x[1]))throw Error('Invalid button state '+JSON.stringify(states));
    await shot('vaultaris-characters');
    await go('SkillManager');
    await shot('vaultaris-skills');
    const click=async (x,y)=>{const p=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),p=s.getLayer('UI').convertInverseCoords(${x},${y}),b=document.querySelector('canvas').getBoundingClientRect();return {x:b.left+p[0]*b.width/__vaultarisGame.getGameResolutionWidth(),y:b.top+p[1]*b.height/__vaultarisGame.getGameResolutionHeight()};})()`);
      await send('Input.dispatchMouseEvent',{type:'mouseMoved',...p});await send('Input.dispatchMouseEvent',{type:'mousePressed',button:'left',clickCount:1,...p});await sleep(90);await send('Input.dispatchMouseEvent',{type:'mouseReleased',button:'left',clickCount:1,...p});await sleep(300);};
    async function dragSkill(a,b,shotName) {
  const point=async (x,y)=>evaluate('(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),p=s.getLayer("UI").convertInverseCoords('+x+','+y+'),r=document.querySelector("canvas").getBoundingClientRect();return {x:r.left+p[0]*r.width/__vaultarisGame.getGameResolutionWidth(),y:r.top+p[1]*r.height/__vaultarisGame.getGameResolutionHeight()};})()');
  const p=await point(...a), q=await point(...b);
  await send('Input.dispatchMouseEvent',{type:'mouseMoved',...p});
  await send('Input.dispatchMouseEvent',{type:'mousePressed',button:'left',clickCount:1,...p});
  for(let i=1;i<=8;i++){await send('Input.dispatchMouseEvent',{type:'mouseMoved',button:'left',buttons:1,x:p.x+(q.x-p.x)*i/8,y:p.y+(q.y-p.y)*i/8});await sleep(60);}
  if(shotName) await shot(shotName);
  await send('Input.dispatchMouseEvent',{type:'mouseReleased',button:'left',clickCount:1,...q});await sleep(350);
}
    const bounds=await evaluate(`(()=>{const u=__vaultarisGame.getSceneStack().getCurrentScene().getLayer('UI');return {w:u.getCameraWidth(),h:u.getCameraHeight(),l:u.getCameraX()-u.getCameraWidth()/2,t:u.getCameraY()-u.getCameraHeight()/2};})()`);
    const M=Math.max(12,Math.floor((bounds.w-Math.min(bounds.w,1800))/2));
    const hdr=bounds.h<800?48:56;
    const clickTarget=async target=>{
      const p=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),
        o=[...s.getObjects('long_button'),...s.getObjects('short_button')].find(o=>!o.isHidden()&&o.getVariables().get('Target').getAsString()===${JSON.stringify(target)});
        return o && [o.getX()+o.getWidth()/2,o.getY()+o.getHeight()/2];})()`);
      if(!p) throw Error('Missing visible target '+target);
      await click(...p);
    };
    const move=async (x,y)=>{
      const p=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),p=s.getLayer('UI').convertInverseCoords(${x},${y}),b=document.querySelector('canvas').getBoundingClientRect();return {x:b.left+p[0]*b.width/__vaultarisGame.getGameResolutionWidth(),y:b.top+p[1]*b.height/__vaultarisGame.getGameResolutionHeight()};})()`);
      await send('Input.dispatchMouseEvent',{type:'mouseMoved',...p});await sleep(350);
    };
    const heroChecks=[];
    for(const [hero,weapon,attack] of [
      ['hero_bully','unarmed','Jab'],
      ['hero_hobbyist','stone','Silicon Crystal Accelaration'],
      ['hero_grimoire_reader','grimoire','Book Slap']
    ]) {
      await evaluate(`__vaultarisGame.getVariables().get('SelectedHeroId').setString(${JSON.stringify(hero)});true`);
      await sleep(500);
      const state=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),v=__vaultarisGame.getVariables(),
        text=n=>s.getObjects(n)[0].getBehavior('Text').getText();
        return [v.get('EquippedWeaponId').getAsString(),text('SlotAttack'),text('BtnAttackMgr')];})()`);
      if(state[0]!==weapon || state[1]!==attack || state[2].toLowerCase()!==weapon) throw Error('Hero attack mismatch '+JSON.stringify(state));
      heroChecks.push(state);
      await shot('vaultaris-'+hero);
      const mini=await evaluate(`(()=>{const o=__vaultarisGame.getSceneStack().getCurrentScene().getObjects('BtnAttackMgr')[0];return [o.getX()+o.getWrappingWidth()/2,o.getY()+8];})()`);
      await move(...mini);
      const hoverName=await evaluate("__vaultarisGame.getSceneStack().getCurrentScene().getObjects('DetailName')[0].getBehavior('Text').getText()");
      if(hoverName.toLowerCase()!==weapon) throw Error('Weapon hover failed '+hero+': '+hoverName);
    }
    await evaluate("__vaultarisGame.getVariables().get('SelectedHeroId').setString('hero_bully');true");
    await move(M+5,bounds.h-10);
    await sleep(500);
    console.log('Hero attack slots',JSON.stringify(heroChecks));
    await clickTarget('Inventory');
    await shot('vaultaris-inventory');
    await clickTarget('Buy');
    await sleep(1000);
    await shot('vaultaris-combine');
    const combineMode=await evaluate("__vaultarisGame.getSceneStack().getCurrentScene().getVariables().get('SmPanelMode').getAsString()");
    if(combineMode!=='fusion2') throw Error('Combine did not open: '+combineMode);
    const sourcePos=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),o=s.getObjects('CardText1').find(x=>!x.isHidden() && x.getBehavior('Text').getText().includes('[Attack]')) ||
      Array.from({length:12},(_,i)=>s.getObjects('CardText'+(i+1))[0]).find(x=>x&&!x.isHidden()&&x.getBehavior('Text').getText().includes('[Attack]'));
      return o && [o.getX()+o.getWrappingWidth()/2,o.getY()+12];})()`);
    if(!sourcePos) throw Error('No visible combine source');
    const destination=await evaluate('(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),r=s.__fus.slotLayout.find(x=>x.turn===2&&x.col===0);return [r.x+r.w/2,r.y+r.h/2];})()');
    await dragSkill(sourcePos,destination,"fusion-drag-preview");
    if(!await evaluate("__vaultarisGame.getSceneStack().getCurrentScene().getVariables().get('SmFusionA').getAsString()")) throw Error('Combine source did not select');
    await shot('vaultaris-combine-selected');
    await clickTarget('Back');
    await sleep(500);
    if(await evaluate("__vaultarisGame.getSceneStack().getCurrentScene().getVariables().get('SmPanelMode').getAsString()")!=='inventory') throw Error('Combine Back failed');
    const itemPos=await evaluate(`(()=>{const o=__vaultarisGame.getSceneStack().getCurrentScene().getObjects('CardText1')[0];return [o.getX()+25,o.getY()+20];})()`);
    await click(...itemPos);
    const selectedItem=await evaluate("__vaultarisGame.getSceneStack().getCurrentScene().getVariables().get('SmInvSel').getAsString()");
    if(!selectedItem) throw Error('Inventory item click did not select a skill');
    await shot('vaultaris-inventory-selected');
    if(process.env.VA_MENU_ONLY) return;
    await go('SkillManager');
    await click(M+75,32);
    const sceneName=await evaluate('__vaultarisGame.getSceneStack().getCurrentScene().getName()');
    if(sceneName!=='CharacterMenu') throw Error('Skill Manager Back did not return on first click');
    console.log('Button states loaded',states.length,'Skill Manager Back result',sceneName);
    await go('Battle');
    await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),v=s.getVariables();v.get('TutLessonId').setString('battle_grid');v.get('TutActive').setBoolean(true);v.get('TutModalOpen').setBoolean(true);v.get('TutWaitingAction').setBoolean(false);return true;})()`);
    await sleep(500);await shot('vaultaris-grid-focus');
    const aligned=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),svg=s.__vaTutorialFocus,
      r=svg?.querySelector('g rect'), tiles=s.getObjects('Tile').filter(o=>!o.isHidden()).map(o=>o.getRendererObject().getBounds());
      if(!r || !tiles.length) return false;
      return Math.abs(Number(r.getAttribute('x'))+2-Math.min(...tiles.map(b=>b.x)))<8 &&
        Math.abs(Number(r.getAttribute('y'))+2-Math.min(...tiles.map(b=>b.y)))<8;})()`);
    if(!aligned) throw Error('Tutorial grid highlight is offset');
    console.log('Focus coordinates',await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),v=s.getVariables(),b=s.getLayer(''),u=s.getLayer('UI'),
      x=v.get('OriginX').getAsNumber(),y=v.get('OriginY').getAsNumber(),ts=v.get('TileSize').getAsNumber(),
      p=b.convertInverseCoords(x,y,0,[]),q=u.convertCoords(p[0],p[1],0,[]);
      return {origin:[x,y],ts,cols:v.get('BoardCols').getAsNumber(),baseCamera:[b.getCameraX(),b.getCameraY(),b.getCameraWidth(),b.getCameraHeight()],
      uiCamera:[u.getCameraX(),u.getCameraY(),u.getCameraWidth(),u.getCameraHeight()],screen:p,ui:q,
      firstTile:s.getObjects('Tile')[0] && [s.getObjects('Tile')[0].getX(),s.getObjects('Tile')[0].getY()],
      scene:s.getName(),lesson:v.get('TutLessonId').getAsString(),
      tileBounds:s.getObjects('Tile').map(o=>{const b=o.getRendererObject().getBounds();return [b.x,b.y,b.width,b.height,o.isHidden()]}),
      graphics:s.__vaTutorialFocus?.innerHTML};})()`));
    await evaluate(`(()=>{const v=__vaultarisGame.getSceneStack().getCurrentScene().getVariables();v.get('TutLessonId').setString('battle_action');return true;})()`);
    await sleep(500);await shot('vaultaris-action-focus');
    const actionAligned=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),
      r=s.__vaTutorialFocus?.querySelector('g rect'), b=s.__vaActionPanels?.[0]?.getRendererObject().getBounds();
      return !!r && !!b && Math.abs(Number(r.getAttribute('x'))+2-b.x)<8 &&
        Math.abs(Number(r.getAttribute('y'))+2-b.y)<8;})()`);
    if(!actionAligned) throw Error('Tutorial action highlight is offset');
    for (const [lesson, target] of [
      ['battle_buff', "s.__vaActionPanels?.[3]"],
      ['battle_confidence', "s.getObjects('EnergyText')[0]"],
      ['battle_commit', "[...s.getObjects('long_button'),...s.getObjects('short_button')].find(o=>o.getVariables().get('Target').getAsString()==='BtnConfirmMove' && !o.isHidden())"]
    ]) {
      await evaluate(`(()=>{const v=__vaultarisGame.getSceneStack().getCurrentScene().getVariables();v.get('TutLessonId').setString('${lesson}');return true;})()`);
      const checkExpression=`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),
        r=s.__vaTutorialFocus?.querySelector('g rect'),o=${target},b=o?.getRendererObject()?.getBounds();
        return !!r && !!b && Math.abs(Number(r.getAttribute('x'))+2-b.x)<8 &&
          Math.abs(Number(r.getAttribute('y'))+2-b.y)<8;})()`;
      let check=false;
      for(let attempt=0;attempt<40 && !check;attempt++) {
        await sleep(125);
        check=await evaluate(checkExpression);
      }
      if(!check) {
        console.log('Focus diagnostic',await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),v=s.getVariables(),o=${target},b=o?.getRendererObject()?.getBounds();return {lesson:v.get('TutLessonId').getAsString(),modal:v.get('TutModalOpen').getAsBoolean(),bounds:b && [b.x,b.y,b.width,b.height],svg:s.__vaTutorialFocus?.innerHTML,hidden:o?.isHidden()};})()`));
        throw Error(lesson+' tutorial highlight is offset or missing');
      }
    }
    console.log('Tutorial focus drawn',await evaluate('!!__vaultarisGame.getSceneStack().getCurrentScene().__vaTutorialFocus'),'exceptions',errors);
  } finally {socket?.close();browser.kill();server.close();}
})();
