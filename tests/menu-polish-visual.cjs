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
    await shot('skill-upward-preview');
    const click=async (x,y)=>{const p=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),p=s.getLayer('UI').convertInverseCoords(${x},${y}),b=document.querySelector('canvas').getBoundingClientRect();return {x:b.left+p[0]*b.width/__vaultarisGame.getGameResolutionWidth(),y:b.top+p[1]*b.height/__vaultarisGame.getGameResolutionHeight()};})()`);
      await send('Input.dispatchMouseEvent',{type:'mouseMoved',...p});await send('Input.dispatchMouseEvent',{type:'mousePressed',button:'left',clickCount:1,...p});await sleep(220);if(global.debugClick)console.log('press',await evaluate("__vaultarisGame.getSceneStack().getCurrentScene().__sm"));await send('Input.dispatchMouseEvent',{type:'mouseReleased',button:'left',clickCount:1,...p});await sleep(400);};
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

    // Equip flow uses the permanent list and requires a slot confirmation.
    await evaluate(`(()=>{const g=__vaultarisGame.getVariables();window.__oldLearned=g.get('HeroLearnedSkills').toJSObject();
      window.__oldSlots=['EquippedSkill1Id','EquippedSkill2Id'].map(k=>g.get(k).getAsString());
      __vaultarisGame.__vi.learn('hero_bully','skill_hex');return true;})()`);
    const cardPos=async name=>evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),
      o=Array.from({length:8},(_,i)=>s.getObjects('CardText'+(i+1))[0]).find(o=>o&&!o.isHidden()&&o.getBehavior('Text').getText().startsWith(${JSON.stringify(name)}));
      return o&&[o.getX()+o.getWrappingWidth()/2,o.getY()+12];})()`);
    await sleep(500);
    const hexCard=await cardPos('Hex');
    if(!hexCard)throw Error('Learned Hex card missing');
    global.debugClick=true; await click(...hexCard); global.debugClick=false;
    await shot('skill-card-click');
    console.log('Equip selection',hexCard,await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),v=s.getVariables();return [v.get('SmSelectedSkill').getAsString(),v.get('SmPanelMode').getAsString(),v.get('SmConfirm').getAsString(),s.getObjects('BtnEquip')[0].isHidden()];})()`));
    const equipText=await evaluate("__vaultarisGame.getSceneStack().getCurrentScene().getObjects('BtnEquip')[0].getBehavior('Text').getText()");
    if(equipText!=='Equip')throw Error('Equip action missing '+equipText);
    await shot('learned-skill-equip');
    await clickTarget('Equip');
    await clickTarget('SlotAttack');
    if(!await evaluate("__vaultarisGame.getSceneStack().getCurrentScene().getVariables().get('SmEquipPending').getAsString()"))throw Error('Non-slot button unlocked');
    await clickTarget('SlotSkill1');
    const confirmText=await evaluate("__vaultarisGame.getSceneStack().getCurrentScene().getObjects('InfoText')[0].getBehavior('Text').getText()");
    if(!confirmText.startsWith('Replace '))throw Error('Replace confirmation missing '+confirmText);
    await shot('skill-replace-confirm');
    await clickTarget('Cancel');
    await clickTarget('Equip');
    await clickTarget('SlotSkill2');
    await clickTarget('Confirm');
    const replaced=await evaluate("__vaultarisGame.getVariables().get('EquippedSkill2Id').getAsString()");
    if(replaced!=='skill_hex')throw Error('Skill 2 replacement failed '+replaced);
    await evaluate(`(()=>{const g=__vaultarisGame.getVariables();g.get('HeroLearnedSkills').fromJSObject(window.__oldLearned);
      ['EquippedSkill1Id','EquippedSkill2Id'].forEach((k,i)=>g.get(k).setString(window.__oldSlots[i]));return true;})()`);

    await go('LevelsList');
    const navClick=async i=>{const p=await evaluate(`(()=>{const b=__vaultarisGame.getSceneStack().getCurrentScene().__levelNav.buttons[${i}].button;return [b.getX()+b.getWidth()/2,b.getY()+b.getHeight()/2];})()`);await click(...p);};
    await navClick(12);
    if(await evaluate("__vaultarisGame.getSceneStack().getCurrentScene().__levelNav.page")!==2)throw Error('Next page failed');
    await navClick(12);
    if(await evaluate("__vaultarisGame.getSceneStack().getCurrentScene().__levelNav.page")!==3)throw Error('Third page failed');
    await navClick(11); await navClick(11);
    if(await evaluate("__vaultarisGame.getSceneStack().getCurrentScene().__levelNav.page")!==1)throw Error('Previous page failed');
    await navClick(10);
    await sleep(800);
    if(await evaluate("__vaultarisGame.getSceneStack().getCurrentScene().getName()")!=='CharacterMenu')throw Error('Levels Back failed');
    await evaluate(`(()=>{const g=__vaultarisGame.getVariables();window.__oldAlm=['AlmanacUnlocked','DiscoveredBehaviors'].map(k=>g.get(k).toJSObject());
      g.get('AlmanacUnlocked').fromJSObject(['enemy_saltfinskipper']);g.get('DiscoveredBehaviors').fromJSObject(['wd4|enemy_saltfinskipper|spot','wd4|enemy_saltfinskipper|routine']);return true;})()`);
    await go('Almanac');
    for(let i=0;i<30;i++){if(await evaluate("!!__vaultarisGame.getSceneStack().getCurrentScene().__vaAlmanacPortrait?.visible"))break;await sleep(500);}
    const almanac=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene();return [s.__vaAlmanacPortrait?.visible && VaultarisAlmanacArt.framesById.enemy_saltfinskipper.length,s.getObjects('DetailText')[0]?.getBehavior('Text').getText(),s.getObjects('MechanicsText')[0]?.getBehavior('Text').getText()];})()`);
    if(almanac[0]!==12||!almanac[1]?.includes('Lane Watch')||!almanac[2]?.includes('Wilds:'))throw Error('Almanac failed '+JSON.stringify(almanac));
    await shot('almanac-saltfin-idle');
    await evaluate(`(()=>{const g=__vaultarisGame.getVariables();['AlmanacUnlocked','DiscoveredBehaviors'].forEach((k,i)=>g.get(k).fromJSObject(window.__oldAlm[i]));return true;})()`);
    await go('Settings');
    await shot('settings-polished');
    const settingsState=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene();const b=s.__vaSettings.music;return [b.getX()+b.getWidth()/2,b.getY()+b.getHeight()/2,VaultarisAudio.enabled()];})()`);
    await click(settingsState[0],settingsState[1]);
    if(await evaluate('VaultarisAudio.enabled()')===settingsState[2]) throw Error('Music toggle failed');
    if(await evaluate("localStorage.getItem('vaultaris.music.enabled')")!=='off') throw Error('Music preference did not persist');
    await shot('settings-music-off');
    await click(settingsState[0],settingsState[1]);
    if(await evaluate('VaultarisAudio.enabled()')!==settingsState[2]) throw Error('Music restore failed');
    const settingsTarget=async target=> {
      const p=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene();
        const o=s.getObjects('long_button').find(o=>!o.isHidden()&&o.getVariables().get('Target').getAsString()===${JSON.stringify(target)});
        return o&&[o.getX()+o.getWidth()/2,o.getY()+o.getHeight()/2];})()`);
      if(!p)throw Error('Missing Settings target '+target);
      await click(...p);
    };
    await settingsTarget('BtnResetTutorial');
    await shot('settings-reset-confirm');
    await settingsTarget('TutResetCancel');
    await go('InsightStatus');
    await shot('insight-polished');
    await evaluate("__vaultarisGame.getVariables().get('StatusPoints').setNumber(1);true");
    const statusButton=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),b=s.__vaStatusPanels[0];return [b.getX()+b.getWidth()/2,b.getY()+b.getHeight()/2];})()`);
    await click(...statusButton);
    await shot('insight-staged');
    const confirm=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),b=s.__vaStatusPanels[4];return [b.getX()+b.getWidth()/2,b.getY()+b.getHeight()/2];})()`);
    await click(...confirm);
    if(await evaluate("__vaultarisGame.getVariables().get('StatusPoints').getAsNumber()")!==0) throw Error('Status confirm failed');
    await go('SkillManager');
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
    await sleep(250);
    await clickTarget('SlotAttack');
    await clickTarget('ChangeWeapon');
    const emptyWeapons=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene();return [
      s.getVariables().get('SmWeaponListOpen').getAsBoolean(),s.getObjects('CardText1')[0].getBehavior('Text').getText()];})()`);
    if(!emptyWeapons[0]||emptyWeapons[1]!=='No weapons acquired yet.')throw Error('Weapon list failed '+JSON.stringify(emptyWeapons));
    await shot('basic-attack-weapons');
    await clickTarget('ChangeWeapon');
    await clickTarget('SlotSkill1');
    await move(M+5,bounds.h-10);
    await sleep(500);
    console.log('Hero attack slots',JSON.stringify(heroChecks));
    await clickTarget('Inventory');
    await shot('vaultaris-inventory');

    const inventory=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),v=__vaultarisGame.getVariables();
      return {learned:v.get('HeroLearnedSkills').toJSObject(),stash:v.get('HeroStoredCopies').toJSObject(),
      cards:Array.from({length:12},(_,i)=>s.getObjects('CardText'+(i+1))[0]).filter(o=>o&&!o.isHidden()).map(o=>[o.getBehavior('Text').getText(),o.getX()+20,o.getY()+12])};})()`);
    console.log('Inventory state',JSON.stringify(inventory));
    const unlearned=inventory.cards.find(c=>c[0].includes('Dash'));
    if(!unlearned)throw Error('No unused Dash skill visible');
    if(inventory.cards.some(c=>c[0].includes(' copy')))throw Error('Inventory labels unused skills as copies');
    await click(unlearned[1],unlearned[2]);
    const action=await evaluate("__vaultarisGame.getSceneStack().getCurrentScene().getObjects('BtnBuy')[0].getBehavior('Text').getText()");
    if(action!=='Learn Skill') throw Error('Expected Learn Skill, got '+action);
    await shot('inventory-learn-skill');
    await clickTarget('Buy');
    await shot('inventory-learned');
    const learnedDash=await evaluate(`(()=>{const v=__vaultarisGame.__vi;return [v.isLearned('hero_hobbyist','skill_dash'),v.stashCount('hero_hobbyist','skill_dash')];})()`);
    if(JSON.stringify(learnedDash)!=='[true,0]')throw Error('Learning did not consume Dash '+JSON.stringify(learnedDash));
    await evaluate("__vaultarisGame.__vi.setCopyCount('skill_hex',1);true");
    await go('SkillManager');
    await clickTarget('Inventory');
    const hexPos=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),o=Array.from({length:12},(_,i)=>s.getObjects('CardText'+(i+1))[0]).find(o=>o&&!o.isHidden()&&o.getBehavior('Text').getText().includes('Hex'));return o&&[o.getX()+25,o.getY()+12];})()`);
    if(!hexPos)throw Error('Unused Hex not found');
    await click(...hexPos);
    await clickTarget('Buy');
    const hexState=await evaluate(`(()=>{const v=__vaultarisGame.__vi;return [v.isLearned('hero_bully','skill_hex'),v.copyCount('skill_hex')];})()`);
    if(JSON.stringify(hexState)!=='[true,0]')throw Error('Learning did not consume Hex '+JSON.stringify(hexState));
    await go('SkillManager');
    const hexEquip=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene();return Array.from({length:12},(_,i)=>s.getObjects('CardText'+(i+1))[0]).some(o=>o&&!o.isHidden()&&o.getBehavior('Text').getText().includes('Hex'));})()`);
    if(!hexEquip)throw Error('Learned Hex missing from equip list');
    await go('SkillManager');
    await clickTarget('Inventory');
    const limitPos=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),o=Array.from({length:12},(_,i)=>s.getObjects('CardText'+(i+1))[0]).find(o=>o&&!o.isHidden()&&o.getBehavior('Text').getText().includes('Flailing Punch'));return o&&[o.getX()+25,o.getY()+12];})()`);
    if(!limitPos)throw Error('No unused Flailing Punch to limit break');
    await click(...limitPos);
    await evaluate("__vaultarisGame.__vi.setMastery('hero_bully','skill_sucker_punch',20,1);true");
    await clickTarget('Buy');
    await clickTarget('Confirm');
    const broken=await evaluate(`(()=>{const v=__vaultarisGame.__vi;return [v.masteryOf('hero_bully','skill_sucker_punch').Level,v.totalCopies('hero_bully','skill_sucker_punch')];})()`);
    if(JSON.stringify(broken)!=='[2,4]')throw Error('Limit break did not consume one skill '+JSON.stringify(broken));
    await evaluate("__vaultarisGame.__vi.setStashCount('hero_bully','skill_sucker_punch',5);true");
    await clickTarget('Inventory');
    const flailingPos=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),o=Array.from({length:12},(_,i)=>s.getObjects('CardText'+(i+1))[0]).find(o=>o&&!o.isHidden()&&o.getBehavior('Text').getText().includes('Flailing Punch'));return o&&[o.getX()+25,o.getY()+12];})()`);
    await click(...flailingPos);
    await shot('inventory-limit-break');
    await evaluate("__vaultarisGame.__vi.setMastery('hero_bully','skill_sucker_punch',50,3);true");
    await sleep(300);
    const maxOpacity=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene();const b=[...s.getObjects('long_button'),...s.getObjects('short_button')].find(o=>o.getVariables().get('Target').getAsString()==='Buy');return [b.getOpacity(),s.getObjects('BtnBuy')[0].getOpacity()];})()`);
    if(maxOpacity[0]!==51||maxOpacity[1]!==51)throw Error('Maximum mastery opacity incorrect '+JSON.stringify(maxOpacity));
    await shot('inventory-max-level');
    await evaluate("__vaultarisGame.__vi.setMastery('hero_bully','skill_sucker_punch',0,1);true");
    await go('SkillManager');
    await clickTarget('Inventory');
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
    const stagger=await evaluate(`(()=>{const v=__vaultarisGame.__vi,id='skill_sucker_punch',h='hero_bully',
      t=v.scheduleFor(h,[id,id]);return {ok:t.ok,turns:t.turns?.map(x=>x.slots.map(s=>s.role)),copies:v.totalCopies(h,id)};})()`);
    if(!stagger.ok||JSON.stringify(stagger.turns)!==JSON.stringify([['start'],['release','start'],['release']])||stagger.copies<5)
      throw Error('Forced stagger schedule failed '+JSON.stringify(stagger));
    console.log('Forced stagger schedule',JSON.stringify(stagger));
    const secondDestination=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),a=s.__fus.slotArea,
      r=VaultarisFusionDrag.layout(__vaultarisGame.__vi,'hero_bully',['skill_sucker_punch','skill_sucker_punch'],a).find(x=>x.turn===3&&x.col===0);
      return [r.x+r.w/2,r.y+r.h/2];})()`);
    await dragSkill(sourcePos,secondDestination,'fusion-stagger-preview');
    const chainLength=await evaluate("__vaultarisGame.getSceneStack().getCurrentScene().__fus.chain.length");
    if(chainLength!==2)throw Error('Second forced skill did not drop');
    const longSchedule=await evaluate(`(()=>{const v=__vaultarisGame.__vi,r=v.scheduleFor('hero_bully',Array(5).fill('skill_sucker_punch'));
      return {ok:r.ok,turns:r.turns?.map(t=>t.slots.map(s=>s.role))};})()`);
    if(!longSchedule.ok||longSchedule.turns.length!==6||
      longSchedule.turns.slice(1,5).some(t=>t.join(',')!=='release,start'))throw Error('Five-skill stagger failed '+JSON.stringify(longSchedule));
    await shot('vaultaris-combine-selected');
    await clickTarget('Back');
    await sleep(500);
    if(await evaluate("__vaultarisGame.getSceneStack().getCurrentScene().getVariables().get('SmPanelMode').getAsString()")!=='inventory') throw Error('Combine Back failed');
    const itemPos=await evaluate(`(()=>{const o=__vaultarisGame.getSceneStack().getCurrentScene().getObjects('CardText1')[0];return [o.getX()+25,o.getY()+20];})()`);
    await click(...itemPos);
    const selectedItem=await evaluate("__vaultarisGame.getSceneStack().getCurrentScene().getVariables().get('SmInvSel').getAsString()");
    if(!selectedItem) throw Error('Inventory item click did not select a skill');
    await shot('vaultaris-inventory-selected');
    const recipe=await evaluate(`(()=>{const v=__vaultarisGame.__vi;return v.createFusionChain('hero_bully',Array(5).fill('skill_sucker_punch'));})()`);
    if(!recipe.ok)throw Error('Five-copy recipe failed '+JSON.stringify(recipe));
    await go('Battle');
    const combatSchedule=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),r=s.__vc.scheduleOf8(${JSON.stringify(recipe.recipeId)});
      return {ok:r?.ok,turns:r?.turns?.map(t=>t.slots.map(x=>x.role))};})()`);
    if(!combatSchedule.ok||combatSchedule.turns.length!==6||
      combatSchedule.turns.slice(1,5).some(t=>t.join(',')!=='release,start')) throw Error('Combat stagger failed '+JSON.stringify(combatSchedule));
    console.log('Five-copy combat stagger',JSON.stringify(combatSchedule));
    const commits=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),v=s.getVariables(),c=s.__vc,
      h=s.getObjects('HeroToken')[0].getVariables(),id=${JSON.stringify(recipe.recipeId)},out=[];
      for(let turn=0;turn<6;turn++){
        v.get('BattleState').setString('PlayerPlanning');v.get('ActionCommitted').setBoolean(false);
        h.get('Energy').setNumber(100);const p=c.startPlan(id);
        for(let guard=0;p.picks.length<p.required.length&&guard<20;guard++){
          const a=p.required[p.picks.length],cells=c.legalCells(id,a,c.ctx(),p);
          if(!cells.length)throw Error('No legal target on turn '+turn);
          c.onTileClick(cells[0].x,cells[0].y);
        }
        const ok=c.commit();out.push([p.turnIdx,ok,v.get('ChargeChain').getAsString()]);
      }return out;})()`);
    if(commits.some((c,i)=>c[0]!==i||!c[1])||commits[5][2])throw Error('Stagger commits failed '+JSON.stringify(commits));
    console.log('Six staggered commits passed');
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
