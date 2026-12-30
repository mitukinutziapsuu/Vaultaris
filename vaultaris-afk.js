/* AFK arena and time-based Status EXP. Progress is shared with the normal save. */
globalThis.VaultarisAfk=(()=>{
  const normal=[
    ['enemy_goblin','enemy_sporeling','enemy_bird','enemy_bear','enemy_brambleback'],
    ...['enemy_mireledger','enemy_hushmoth','enemy_gallowskite','enemy_grudgedoor',
      'enemy_bristlebox','enemy_soggyoracle','enemy_chandelier','enemy_verdict','enemy_usher'].map(x=>
      ['enemy_goblin','enemy_sporeling','enemy_bird','enemy_bear','enemy_brambleback',x])
  ];
  const decks=[
    ['barnaclepup','driftcrab','netsnatcher'],['buoymimic','saltfinskipper'],
    ['lanternleech','mooringwraith'],['kelpstrangler','foamprowler'],
    ['powdergull','ropedancer'],['splinterback','cargomaw'],
    ['drownedherald','pearlsentinel'],['wakestalker','tempestray'],
    ['grudgesailor','blacktideoracle'],['abysscourier','fleetdevourer']
  ];
  const deckMajors=['rusthookhermit','tideledger','shellbastion','bellkeepereel',
    'brinealchemist','reefexecutioner','anchorgolem','dreadhelmsman','admiraldrowned'];
  const n=(v,k)=>Math.max(0,Number(v.get(k).getAsNumber())||0);
  const b=(v,k)=>v.get(k).getAsBoolean();
  function highest(v){
    const a=v.get('LevelProgression');let best=0;
    for(let i=0;i<a.getChildrenCount();i++){
      const r=a.getChildAt(i);
      if(r.hasChild('BossDefeated')&&r.getChild('BossDefeated').getAsBoolean()){
        const id=r.hasChild('LevelId')?r.getChild('LevelId').getAsString():'';
        best=Math.max(best,Number((id.match(/^level_(\d+)$/)||[])[1])||i+1);
      }
    }
    return Math.min(best,30);
  }
  function unlocked(v){
    const a=v.get('LevelProgression');
    for(let i=0;i<a.getChildrenCount();i++){
      const r=a.getChildAt(i);
      if(r.hasChild('LevelId')&&r.getChild('LevelId').getAsString()==='level_10')
        return r.hasChild('BossDefeated')&&r.getChild('BossDefeated').getAsBoolean();
    }
    return false;
  }
  function pool(v,floor){
    if(floor<1||floor>30)return [];
    if(floor<=10)return normal[floor-1].slice();
    if(floor<=20){
      const a=[];
      if(floor===11)a.push(...normal[9]);
      for(let f=11;f<=floor;f++)if(f===11||floor-f<=3)
        a.push(...decks[f-11].map(x=>'enemy_'+x));
      if(floor>=12)for(let f=Math.max(12,floor-3);f<=floor;f++)
        a.push('enemy_'+deckMajors[f-12]);
      return [...new Set(a)];
    }
    const a=Array.from({length:16},(_,i)=>VaultarisSeaArc.pick(floor,i));
    return [...new Set([...a,...VaultarisSeaArc.majors(floor)])];
  }
  // 10 EXP per floor per hour, equivalently floor * 10 / 60 per minute.
  function settle(v,now=Date.now()){
    if(!b(v,'AfkActive'))return 0;
    const floor=n(v,'AfkFloor'),last=n(v,'AfkStartTime');
    if(!floor||!last||now<last){v.get('AfkStartTime').setNumber(now);return 0;}
    const total=n(v,'AfkCarry')+(now-last)*floor/360000;
    const gain=Math.floor(total+1e-9);
    v.get('AfkCarry').setNumber(Math.max(0,total-gain));
    v.get('AfkStartTime').setNumber(now);
    if(gain){
      // The same Hero EXP progression used by combat awards status points
      // on level-up. StatusXP remains the AFK earnings ledger for old saves.
      VaultarisProgression.normalize(v,gain);
      v.get('StatusXP').setNumber(n(v,'StatusXP')+gain);
      v.get('AfkEarned').setNumber(n(v,'AfkEarned')+gain);
      v.get('AfkReport').setString('Floor '+floor+' · +'+n(v,'AfkEarned')+' Status EXP this session.');
    }
    return gain;
  }
  function start(v,now=Date.now()){
    if(!unlocked(v)||b(v,'AfkActive'))return false;
    v.get('AfkFloor').setNumber(highest(v));v.get('AfkStartTime').setNumber(now);
    v.get('AfkEarned').setNumber(0);v.get('AfkActive').setBoolean(true);
    v.get('AfkReport').setString('Farming started on floor '+highest(v)+'.');return true;
  }
  function stop(v,now=Date.now()){
    settle(v,now);v.get('AfkActive').setBoolean(false);v.get('AfkStartTime').setNumber(0);
  }
  function persist(v){
    const s=gdjs.evtTools.storage,file='DarkTacticalSave',key='dark_tactical_save_1';
    try{
      s.loadJSONFileFromStorage(file);
      const h=new gdjs.Variable();s.readStringFromJSONFile(file,key,null,h);
      const data=JSON.parse(h.getAsString()||'{}');
      for(const k of ['StatusXP','AfkFloor','AfkStartTime','AfkCarry','AfkEarned',
        'HeroLevel','HeroXP','StatusPoints','StatusLevelRecorded'])data[k]=n(v,k);
      data.AfkActive=b(v,'AfkActive');data.AfkReport=v.get('AfkReport').getAsString();
      s.writeStringInJSONFile(file,key,JSON.stringify(data));
    }catch(e){console.warn('AFK save failed',e);}finally{s.unloadJSONFile(file);}
  }
  function bind(game){
    const s=gdjs.evtTools.storage,write=s.writeStringInJSONFile;
    s.writeStringInJSONFile=function(file,key,raw){
      if(file==='DarkTacticalSave'&&key==='dark_tactical_save_1'){
        try{const data=JSON.parse(raw),v=game.getVariables();
          data.AfkCarry=n(v,'AfkCarry');data.AfkEarned=n(v,'AfkEarned');raw=JSON.stringify(data);
        }catch{}
      }
      return write.call(this,file,key,raw);
    };
    // Farming continues while the player is elsewhere in the menus. Wall
    // clock settlement also accounts for throttled tabs and offline time.
    setInterval(()=>{
      const v=game.getVariables();
      if(b(v,'AfkActive')&&settle(v))persist(v);
    },1000);
  }
  let panel=null;
  const images=new Map();
  const nativeFrames=new Map();
  function nativePaths(id){
    if(!nativeFrames.has(id)){
      const slug=id.replace(/^enemy_/,'').replace(/[^a-z0-9]/g,'').toLowerCase();
      let matches=gdjs.projectData.resources.resources.filter(r=>{
        const name=r.name.toLowerCase().replace(/[^a-z0-9]/g,'');
        return name.includes(slug+'idleframe')||name.includes(slug+'idle')&&/frame_\d+\.png$/i.test(r.name);
      });
      // Level-specific imports can be opaque copies of the original transparent
      // sprites. Prefer the original set and keep one resource per frame.
      const originals=matches.filter(r=>!/(?:^|\/)Level_\d+_/i.test(r.name));
      if(originals.length)matches=originals;
      const byFrame=new Map();
      for(const r of matches.sort((a,b)=>a.name.localeCompare(b.name))){
        const frame=(r.name.match(/frame_(\d+)\.png$/i)||[])[1];
        if(frame&&!byFrame.has(Number(frame)))byFrame.set(Number(frame),r.file);
      }
      const frames=[...byFrame].sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
      nativeFrames.set(id,frames);
    }
    return nativeFrames.get(id);
  }
  function nativeFrame(id,frame){
    const frames=nativePaths(id);
    return frames.length?(image(frames[frame%frames.length])||image(frames[0])):null;
  }
  function firstEnemyImage(id){
    const art=VaultarisWorldArt.idFor(id);
    if(!art)return nativePaths(id)[0];
    if(art==='warden')return 'assets/WardenOriginal/Idle_00.png';
    return globalThis.VaultarisSeaAnimationManifest?.[art]?.file||'assets/EnemyBehaviorArt/'+art+'.png';
  }
  function image(src){
    if(!src)return null;
    if(!images.has(src)){const im=new Image();im.src=src;images.set(src,im);}
    const im=images.get(src);return im.complete&&im.naturalWidth?im:null;
  }
  const files=new Map();
  function file(name){
    if(!files.size)for(const r of gdjs.projectData.resources.resources)files.set(r.name,r.file);
    return files.get(name)||name;
  }
  let scenery;
  function decor(deck){
    if(!scenery){
      const l=gdjs.projectData.layouts.find(x=>x.name==='Adventure');
      const sprite=n=>l.objects.find(o=>o.name===n)?.animations?.[0]?.directions?.[0]?.sprites?.[0]?.image;
      const wd=l.objects.find(o=>o.name==='WdProp');
      const props=(wd?.animations||[]).filter(a=>/^Props_96_/.test(a.name))
        .map(a=>a.directions[0].sprites[0].image).filter(Boolean);
      scenery={land:[sprite('TreeTile'),sprite('BushGreenCrop'),sprite('RockTile')].filter(Boolean),deck:props};
    }
    return deck?scenery.deck:scenery.land;
  }
  const heroIds={hero_bully:'bully',hero_hobbyist:'hobbyist',hero_grimoire_reader:'grimoirereader'};
  function createArena(ids,rng=Math.random){
    return {ids:ids.slice(),enemies:[],hits:[],spawn:0,swing:0,elapsed:0,kills:0,
      decorations:Array.from({length:32},()=>({x:Math.floor(rng()*15),y:Math.floor(rng()*15),v:rng()}))
        .filter(p=>Math.max(Math.abs(p.x-7),Math.abs(p.y-7))>2)};
  }
  function step(a,dt,rng=Math.random){
    dt=Math.max(0,Math.min(.1,dt));a.elapsed+=dt;a.spawn-=dt;a.swing=Math.max(0,a.swing-dt);
    if(a.spawn<=0&&a.ids.length&&a.enemies.length<16){
      const side=Math.floor(rng()*4),p=1+Math.floor(rng()*13);
      const [x,y]=side===0?[0,p]:side===1?[14,p]:side===2?[p,0]:[p,14];
      a.enemies.push({id:a.ids[Math.floor(rng()*a.ids.length)],x,y,age:0});
      a.spawn=.65+rng()*1.1;
    }
    for(const e of a.enemies){
      const dx=7-e.x,dy=7-e.y,len=Math.hypot(dx,dy);
      if(len>0){const d=Math.min(len,dt*1.75);e.x+=dx/len*d;e.y+=dy/len*d;}
      e.age+=dt;
    }
    if(a.swing===0){
      const hit=a.enemies.filter(e=>Math.max(Math.abs(e.x-7),Math.abs(e.y-7))<=1);
      if(hit.length){
        a.swing=.58;
        for(const e of hit){a.hits.push({x:e.x,y:e.y,age:0});a.kills++;}
        a.enemies=a.enemies.filter(e=>!hit.includes(e));
      }
    }
    for(const h of a.hits)h.age+=dt;
    a.hits=a.hits.filter(h=>h.age<.46);
  }
  function draw(ctx,a,floor,hero){
    const t=40,sea=floor>=21,deck=floor>=11&&!sea;
    const base=file(sea?'Water_tile.png':deck?'assets/Tiles_batch2/Terrain_96_Dock_Oak_Horizontal.png':'Grass_tile.png');
    const dirt=file('Dirt_tile2.png'),sand='assets/SeaArc/sand.png';
    ctx.imageSmoothingEnabled=false;
    for(let y=0;y<15;y++)for(let x=0;x<15;x++){
      const variation=(x*17+y*31+floor*7)%11;
      ctx.fillStyle=sea?'#265578':deck?'#785039':'#547644';ctx.fillRect(x*t,y*t,t,t);
      const im=sea?(VaultarisSeaApprovedArt.water(variation%8)||VaultarisOceanArt.water(variation%5)).baseTexture.resource.source:
        image(!deck&&variation<3?dirt:base);
      if(im)ctx.drawImage(im,x*t,y*t,t,t);
      else if(deck){ctx.fillStyle='#4c3327';ctx.fillRect(x*t,y*t,t,2);ctx.fillRect(x*t+(y%2)*19,y*t,2,t);}
      ctx.fillStyle='rgba(8,20,24,.13)';ctx.fillRect(x*t,y*t,t,1);ctx.fillRect(x*t,y*t,1,t);
    }
    for(const p of a.decorations){
      const choices=sea?null:decor(deck);
      const im=sea?((k,v)=>VaultarisSeaApprovedArt.decoration(k,v)||VaultarisOceanArt.decoration(k,v))([0,3,4,5,7,8,9,10,11][Math.floor(p.v*9)],Math.floor(p.v*4)).baseTexture.resource.source:
        image(choices.length?file(choices[Math.floor(p.v*choices.length)]):null);
      if(im)ctx.drawImage(im,p.x*t,p.y*t-12,t,t+12);
    }
    const enemy=(e)=>{
      const id=VaultarisWorldArt.idFor(e.id);
      let im,sx=0,sy=0,sw=128;
      if(!id){im=nativeFrame(e.id,Math.floor(a.elapsed*7));sw=0;}
      else if(id==='warden') {im=image('assets/WardenOriginal/Idle_00.png');sw=0;}
      else if(id.startsWith('sea_')&&VaultarisOceanCreaturesArt.designs[id.slice(4)]){
          const dir=VaultarisSeaStates.direction(7-e.x,7-e.y);
          const directional=VaultarisSeaDirections.strip(id,dir);
          const frames=directional||VaultarisSeaApprovedArt.strip(id,1)||VaultarisOceanCreaturesArt.strip(id,1);
          if(!frames)return;
          const tx=frames[directional?VaultarisSeaDirections.frame(a.elapsed*1000):Math.floor(a.elapsed*7)%8];im=tx.baseTexture.resource.source;
        sx=tx.frame.x;sy=tx.frame.y;sw=128;
      }else{
        im=image('assets/EnemyBehaviorArt/'+id+'.png');sx=Math.floor(a.elapsed*7)%8*128;
      }
      const x=e.x*t+t/2,y=e.y*t+t/2+Math.sin(e.age*10)*1.5;
      ctx.fillStyle='rgba(10,15,20,.35)';ctx.beginPath();ctx.ellipse(x,y+13,15,5,0,0,Math.PI*2);ctx.fill();
      if(im){if(sw)ctx.drawImage(im,sx,sy,128,128,x-23,y-25,46,46);
        else ctx.drawImage(im,x-23,y-25,46,46);}
      else {ctx.fillStyle='#a6c6b9';ctx.fillRect(x-9,y-13,18,23);ctx.fillStyle='#45616a';ctx.fillRect(x-13,y-5,26,13);}
    };
    a.enemies.forEach(enemy);
    const cx=7.5*t,cy=7.5*t;
    const f=a.swing>0?Math.min(7,Math.floor((.58-a.swing)/.58*8)):Math.floor(a.elapsed*6)%8;
    const attackRow=a.attackRow||0;
    const im=image(a.swing>0?'assets/HeroAttacks/'+hero+'/frame-'+String(attackRow*8+f).padStart(2,'0')+'.png':
      'assets/Locomotion/'+hero+'/frame-'+String(f).padStart(2,'0')+'.png')||
      image('assets/Locomotion/'+hero+'/frame-00.png');
    ctx.fillStyle='rgba(10,15,20,.45)';ctx.beginPath();ctx.ellipse(cx,cy+14,16,5,0,0,Math.PI*2);ctx.fill();
    if(im)ctx.drawImage(im,cx-25,cy-29,50,50);
    for(const h of a.hits){
      const p=h.age/.46,x=h.x*t+20,y=h.y*t+20;
      ctx.save();ctx.globalAlpha=1-p;ctx.strokeStyle='#d2faff';ctx.lineWidth=5*(1-p)+1;
      ctx.beginPath();ctx.arc(x,y,20,-1.5+p,1+p);ctx.stroke();ctx.restore();
    }
  }
  function close(){if(panel){panel.remove();panel=null;}}
  function render(scene){
    const v=scene.getGame().getVariables(),now=Date.now();
    if(!panel){
      panel=document.createElement('div');panel.className='va-afk';
      panel.innerHTML='<style>.va-afk{position:fixed;inset:0;z-index:100000;background:radial-gradient(ellipse at 25% 20%,#284450,#101c26 70%);color:#f6e6c3;font-family:VaultarisFantasy,Georgia,serif;overflow:auto;display:grid;place-items:center}.va-afk *{box-sizing:border-box}.va-afk .afk-shell{width:min(1100px,96vw);padding:16px;border:2px solid #a88950;background:#162a34;box-shadow:0 0 0 4px #0b1821,0 12px 45px #0008}.va-afk h1{font-size:clamp(22px,3vw,38px);color:#f2d393;margin:0 0 12px}.va-afk .afk-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(210px,.48fr);gap:18px;align-items:start}.va-afk canvas{width:100%;aspect-ratio:1;image-rendering:pixelated;border:2px solid #ab8d57;background:#152c36}.va-afk p{line-height:1.5;margin:10px 0}.va-afk .afk-stat{background:#203b46;padding:12px;border:1px solid #52626a;margin:8px 0}.va-afk button{font:inherit;color:#f6e6c3;background:#26444e;border:1px solid #b99a60;padding:10px 15px;margin:5px 5px 0 0;cursor:pointer}.va-afk button:disabled{opacity:.2;cursor:default}.va-afk .stop{background:#683a39}.va-afk small{color:#b9c9cb}@media(max-width:650px){.va-afk .afk-grid{grid-template-columns:1fr}.va-afk canvas{max-height:52vh;object-fit:contain}}</style><section class="afk-shell"><h1>AFK Farming</h1><div class="afk-grid"><canvas width="600" height="600"></canvas><aside><div class="afk-stat" data-info></div><p>Enemies approach from the edges. Your hero strikes when they enter the surrounding 3 × 3 tiles.</p><p>Only time grants Status EXP. Slashes grant no EXP or victories.</p><button data-start>Start</button><button data-stop class="stop">Stop</button><button data-back>Character Menu</button><p><small data-report></small></p></aside></div></section>';
      document.body.appendChild(panel);
      panel.querySelector('style').textContent+='\n.va-afk .afk-grid canvas{width:min(100%,76vh);max-height:76vh;justify-self:center}.va-afk .afk-shell{max-height:96vh;overflow:auto}@media(max-width:650px){.va-afk .afk-grid canvas{width:min(100%,52vh);max-height:52vh}}';
      panel.querySelector('[data-start]').onclick=()=>{if(start(v)){persist(v);scene.__afkArena=null;}};
      panel.querySelector('[data-stop]').onclick=()=>{stop(v);persist(v);scene.__afkArena=null;};
      panel.querySelector('[data-back]').onclick=()=>{settle(v);persist(v);close();scene.getGame().getSceneStack().replace('CharacterMenu',false);};
    }
    const active=b(v,'AfkActive'),floor=active?n(v,'AfkFloor'):highest(v);
    if(!scene.__afkArena||scene.__afkArena.floor!==floor){
      scene.__afkArena=createArena(pool(v,floor));scene.__afkArena.floor=floor;
      for(const id of scene.__afkArena.ids)image(firstEnemyImage(id));
    }
    const a=scene.__afkArena;
    const dt=scene.__afkLast?Math.min(.1,(performance.now()-scene.__afkLast)/1000):0;
    scene.__afkLast=performance.now();
    if(active){step(a,dt);if(settle(v,now))persist(v);}
    const hero=heroIds[v.get('SelectedHeroId').getAsString()]||'bully';
    const weapon=v.get('EquippedWeaponId').getAsString();
    a.attackRow=weapon==='grimoire'?3:['stone','hunting_bow','sling'].includes(weapon)?2:weapon==='unarmed'?1:0;
    const artKey=hero+'/'+a.attackRow;
    if(scene.__afkHeroArt!==artKey){
      scene.__afkHeroArt=artKey;
      for(let i=0;i<8;i++){
        image('assets/Locomotion/'+hero+'/frame-'+String(i).padStart(2,'0')+'.png');
        image('assets/HeroAttacks/'+hero+'/frame-'+String(a.attackRow*8+i).padStart(2,'0')+'.png');
      }
    }
    draw(panel.querySelector('canvas').getContext('2d'),a,floor,hero);
    panel.querySelector('[data-info]').textContent='Floor '+(floor||'—')+' · '+(active?'Farming':'Ready')+
      ' | '+(floor/6).toFixed(2)+' Hero EXP/min | '+n(v,'StatusXP')+' AFK EXP earned';
    panel.querySelector('[data-start]').disabled=active||!unlocked(v);
    panel.querySelector('[data-stop]').disabled=!active;
    panel.querySelector('[data-report]').textContent=v.get('AfkReport').getAsString();
  }
  function menu(scene){
    const v=scene.getGame().getVariables(),enabled=unlocked(v);
    const buttons=scene.getObjects('BtnAFK');
    for(const o of buttons)o.setOpacity(enabled?255:51);
    for(const o of scene.getObjects('long_button')){
      if(o.getVariables().getFromIndex(0).getAsString()==='BtnAFK')o.setOpacity(enabled?255:51);
    }
  }
  return {highest,unlocked,pool,settle,start,stop,persist,bind,createArena,step,render,close,menu,firstEnemyImage};
})();
