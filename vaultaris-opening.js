/* First-visit name entry and illustrated prologue. */
globalThis.VaultarisOpening=(()=>{
  const file='DarkTacticalSave',saveKey='dark_tactical_save_1',slotsKey='vaultaris_character_slots_1';
  const pages=[
    ['scene-0.webp','A quiet life','{player} has gradually lost a sense of purpose. They have food, shelter, and enough freedom to live comfortably. Still, the days feel increasingly empty.'],
    ['scene-1.webp','A search for excitement','Over the years, they become a desperate chaos seeker. They pick fights with strangers, hoping that something unusual might make life feel meaningful again. Every fight eventually ends.'],
    ['scene-2.webp','Passing interests','They pursue random hobbies and spend hours experimenting with increasingly obscure interests. Each new fascination fades, leaving another unfinished project behind.'],
    ['scene-3.webp','Forbidden pages','They turn to forbidden grimoires, attempting spells to conjure food, change their circumstances, and discover something worth living for. Every secret leads to another disappointment.'],
    ['scene-0.webp','At a loss','Excitement, conflict, knowledge, and endless distractions have given them no reason to look forward to tomorrow. Eventually, they stop believing they can find an answer on their own.']
  ];
  let record=null,overlay=null,page=-1,installed=false,pendingNew=false,initializing=false,choice='',slotLeaving=false,previewOnly=false;
  const slotId=()=>globalThis.crypto?.randomUUID?.()||Date.now()+'-'+Math.random().toString(36).slice(2);
  const fresh=()=>({name:'Young Woman',complete:false,slot:slotId()});
  function readSave(scene,key=saveKey){
    const storage=gdjs.evtTools.storage;
    try{
      storage.loadJSONFileFromStorage(file);
      if(!storage.elementExistsInJSONFile(file,key))return null;
      const holder=new gdjs.Variable();storage.readStringFromJSONFile(file,key,scene,holder);
      return JSON.parse(holder.getAsString());
    }catch{return null;}finally{storage.unloadJSONFile(file);}
  }
  function install(){
    if(installed)return;installed=true;
    const storage=gdjs.evtTools.storage,write=storage.writeStringInJSONFile;
    storage.writeStringInJSONFile=function(f,k,raw,...rest){
      if(f===file&&k===saveKey&&record?.complete){
        try{
          const data=JSON.parse(raw);
          data.PlayerName=record.name;data.OpeningStorySeen=true;data.CharacterSlotId=record.slot;raw=JSON.stringify(data);
        }catch{}
      }
      return write.call(this,f,k,raw,...rest);
    };
  }
  function hydrate(scene){
    if(record)return;
    const saved=readSave(scene);
    record=saved&&saved.OpeningStorySeen===true&&typeof saved.PlayerName==='string'&&saved.PlayerName.trim()
      ?{name:saved.PlayerName.trim().slice(0,32),complete:true,slot:saved.CharacterSlotId||slotId()}
      :{...fresh(),slot:saved?.CharacterSlotId||slotId()};
  }
  function restore(data){
    if(!record&&data?.OpeningStorySeen===true&&typeof data.PlayerName==='string'&&data.PlayerName.trim())
      record={name:data.PlayerName.trim().slice(0,32),complete:true,slot:data.CharacterSlotId||slotId()};
  }
  function writeKey(key,data){
    const storage=gdjs.evtTools.storage;
    try{storage.loadJSONFileFromStorage(file);storage.writeStringInJSONFile(file,key,JSON.stringify(data));}
    finally{storage.unloadJSONFile(file);}
  }
  const inventoryKeys=['AcquiredWeapons','VaultarisSkillSeedVersion','VaultarisFlailingTestGrant','SkillStones',
    'SkillCopies','HeroLearnedSkills','HeroSkillMastery','HeroEquippedBuffs','HeroStoredCopies','FusionRecipes',
    'Specializations','PendingReveal','NpcProgress','SkillStoneWeights','SalvageRate','SkillStonePrice'];
  function resetInventory(game){
    const vars=game.getVariables(),defs=gdjs.projectData.variables;
    const value=d=>d.type==='array'?(d.children||[]).map(value):
      d.type==='structure'?Object.fromEntries((d.children||[]).map(c=>[c.name,value(c)])):d.value;
    for(const key of [...inventoryKeys,'EnemyVictoryCounts','TutorialProgress','DiscoveredBehaviors','AlmanacUnlocked']){
      const def=defs.find(d=>d.name===key);
      if(def)vars.get(key).fromJSObject(value(def));
    }
  }
  function saveInventory(game){
    const vars=game.getVariables(),inv={Version:1};
    for(const key of [...inventoryKeys,'OwnedSkills','EquippedSkill1Id','EquippedSkill2Id','SelectedHeroId',
      'InsightPoints','InsightSkillPoints'])inv[key]=vars.get(key).toJSObject();
    writeKey('dark_tactical_inventory_1',inv);
  }
  function archived(scene){const rows=readSave(scene,slotsKey);return Array.isArray(rows)?rows:[];}
  function snapshot(scene){
    const data=readSave(scene);if(!data)return null;
    data.CharacterSlotId ||= slotId();
    return {data,inventory:readSave(scene,'dark_tactical_inventory_1')};
  }
  function archiveActive(scene){
    const current=snapshot(scene);if(!current)return;
    const rows=archived(scene);
    const id=readSave(scene)?.CharacterSlotId;
    if(id)current.data.CharacterSlotId=id;
    const i=rows.findIndex(r=>r.data.CharacterSlotId===current.data.CharacterSlotId);
    if(i<0)rows.push(current);else rows[i]=current;
    writeKey(slotsKey,rows);
  }
  function selectSlot(scene,id){
    const rows=archived(scene),selected=rows.find(r=>r.data.CharacterSlotId===id);
    if(!selected)return;
    archiveActive(scene);
    writeKey(slotsKey,archived(scene).filter(r=>r.data.CharacterSlotId!==id));
    record=null;restore(selected.data);
    writeKey(saveKey,selected.data);
    resetInventory(scene.getGame());
    writeKey('dark_tactical_inventory_1',selected.inventory||{});
    gdjs.BootCode.userFunc0x30954d8(scene);
    return record?.complete?'CharacterMenu':'MainMenu';
  }
  function persist(scene){
    const data=readSave(scene);
    if(!data)return;
    const storage=gdjs.evtTools.storage;
    try{
      storage.loadJSONFileFromStorage(file);
      storage.writeStringInJSONFile(file,saveKey,JSON.stringify(data));
    }finally{storage.unloadJSONFile(file);}
  }
  function newPlayer(scene){
    if(initializing)return;
    if(scene)archiveActive(scene);
    record=fresh();pendingNew=true;page=-1;choice='';
  }
  function sync(game){game.getVariables().get('PlayerName').setString(record.name);}
  function hasUnlockedLevelTwo(game){
    const levels=game.getVariables().get('LevelProgression');
    for(let i=0;i<levels.getChildrenCount();i++){
      const row=levels.getChildAt(i);
      if(row.hasChild('LevelId')&&row.getChild('LevelId').getAsString()==='level_2')
        return row.hasChild('IsUnlocked')&&row.getChild('IsUnlocked').getAsBoolean();
    }
    return false;
  }
  function finish(scene){
    const game=scene.getGame();
    const returnToMenu=hasUnlockedLevelTwo(game);
    record.complete=true;pendingNew=false;sync(game);
    overlay?.remove();overlay=null;page=-1;
    if(returnToMenu){persist(scene);return;}
    const v=game.getVariables(),levels=v.get('LevelProgression');
    v.get('CurrentLevelId').setString('level_1');
    v.get('AdvMapId').setString(v.get('LevelMapOrder').getChild('0').getAsString());
    v.get('EncounterActive').setBoolean(false);
    v.get('EncounterResult').setString('');
    for(let i=0;i<levels.getChildrenCount();i++){
      const row=levels.getChildAt(i);
      if(row.hasChild('LevelId')&&row.getChild('LevelId').getAsString()==='level_1'){
        row.getChild('HasBeenStarted').setBoolean(true);break;
      }
    }
    // Use the same save and map initialization as Continue Adventure.
    scene.getVariables().get('SelectedLevelId').setString('level_1');
    gdjs.LevelsListCode.userFunc0x328e308(scene);
    gdjs.evtTools.runtimeScene.replaceScene(scene,'Adventure',false);
  }
  function confirmHero(game){
    if(!choice)return;
    const scene=game.getSceneStack().getCurrentScene();
    archiveActive(scene);
    resetInventory(game);
    scene.getVariables().get('PendingHeroId').setString(choice);
    initializing=true;
    try{gdjs.HeroSelectCode.userFunc0x5af7780(scene);}finally{initializing=false;}
    saveInventory(game);
    finish(scene);
  }
  function style(){
    if(document.getElementById('va-opening-style'))return;
    const css=document.createElement('style');css.id='va-opening-style';
    css.textContent=`
      #va-opening{position:fixed;inset:0;z-index:99999;display:grid;place-items:center;
        background:#080f14;color:#f5e5c3;font-family:VaultarisPixel,Georgia,serif}
      #va-opening *{box-sizing:border-box}
      #va-opening .va-card{width:min(960px,94vw);max-height:94vh;overflow:auto;
        background:#12282d;border:2px solid #947544;box-shadow:0 12px 60px #0009;
        animation:va-frame-in .25s ease-out}
      @keyframes va-frame-in{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:translateY(0)}}
      #va-opening .va-art{display:block;width:100%;max-height:53vh;object-fit:contain;background:#0a171b;image-rendering:pixelated}
      #va-opening .va-content{padding:clamp(16px,3vw,32px)}
      #va-opening .va-kicker{color:#d3ad68;font-size:clamp(13px,2vw,18px);letter-spacing:.06em}
      #va-opening h1{font-size:clamp(25px,4vw,44px);color:#f2d49a;margin:8px 0 14px}
      #va-opening p,#va-opening label{font-size:clamp(17px,2.5vw,25px);line-height:1.4;margin:0 0 16px}
      #va-opening input{width:100%;background:#0b1d22;border:2px solid #947544;color:#fff0d0;
        font:inherit;font-size:24px;padding:12px;margin:8px 0 18px;border-radius:3px}
      #va-opening .va-actions{display:flex;gap:12px;align-items:center;justify-content:flex-end;flex-wrap:wrap}
      #va-opening button{cursor:pointer;font:inherit;font-size:clamp(17px,2vw,22px);color:#f5e5c3;
        padding:10px 22px;background:#203d43;border:1px solid #ae8750;border-radius:4px}
      #va-opening button:hover,#va-opening button:focus-visible{background:#31545a;outline:2px solid #e7c484}
      #va-opening .va-secondary{background:transparent;color:#d4bc92}
      #va-opening .va-name{max-width:600px}
      #va-opening .va-story{position:relative;width:100%;height:100%;max-height:none;
        overflow:hidden;border:0;background:#0a171b}
      #va-opening .va-story .va-art{position:absolute;inset:0;width:100%;height:100%;
        max-height:none;object-fit:cover}
      #va-opening .va-story:after{content:"";position:absolute;inset:0;pointer-events:none;
        background:linear-gradient(0deg,#071318 0%,#071318ed 13%,#07131894 35%,transparent 68%)}
      #va-opening .va-story .va-content{position:absolute;z-index:1;left:0;bottom:0;
        width:min(850px,100%);padding:clamp(18px,4vw,60px);text-align:left}
      #va-opening .va-story .va-actions{justify-content:flex-start}
      #va-opening .va-story p{font-size:clamp(18px,2.3vw,28px);text-shadow:0 2px 3px #000}
      #va-opening .va-story h1{font-size:clamp(26px,3.5vw,44px);margin:5px 0 10px}
      #va-opening .va-choice{max-width:1050px;width:94vw;padding:clamp(12px,2.5vh,28px)}
      #va-opening .va-heroes{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(6px,2vw,22px);margin:clamp(8px,2vh,18px) 0}
      #va-opening .va-hero{min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:space-between;
        gap:4px;padding:clamp(6px,1.5vh,14px);background:linear-gradient(#35434b55,#15282e99),url('assets/OpeningStory/stone.webp') center/cover;
        border:4px ridge #8a7961;border-radius:2px;box-shadow:inset 0 0 0 2px #243136}
      #va-opening .va-hero img{width:min(100%,22vh,150px);aspect-ratio:1;object-fit:contain;image-rendering:pixelated}
      #va-opening .va-hero[aria-pressed="true"]{border-color:#e4bc70;outline:2px solid #e4bc70;background-color:#3d5158}
      #va-opening .va-description{min-height:3em;white-space:pre-line}
      #va-opening button:disabled{opacity:.4;cursor:not-allowed}
      @media(max-height:480px){#va-opening .va-story .va-content{padding:12px 20px}
        #va-opening .va-story p{font-size:16px;line-height:1.2;margin-bottom:8px}}
      @media(prefers-reduced-motion:reduce){#va-opening .va-card{animation:none}}
    `;
    document.head.appendChild(css);
  }
  function render(game){
    const choosing=page===pages.length;
    const card=document.createElement('section');card.className='va-card'+(choosing?' va-choice':page<0?' va-name':' va-story');
    card.setAttribute('role','dialog');card.setAttribute('aria-modal','true');
    overlay.replaceChildren(card);
    if(page>=0&&!choosing){
      const img=document.createElement('img');img.className='va-art';
      img.src='assets/OpeningStory/'+pages[page][0];img.alt='Illustration of the young woman’s search for purpose';
      card.appendChild(img);
    }
    const content=document.createElement('div');content.className='va-content';card.appendChild(content);
    const kicker=document.createElement('div');kicker.className='va-kicker';content.appendChild(kicker);
    const title=document.createElement('h1');content.appendChild(title);
    const actions=document.createElement('div');actions.className='va-actions';
    const button=(label,fn,secondary=false)=>{
      const b=document.createElement('button');b.type='button';b.textContent=label;
      if(secondary)b.className='va-secondary';b.onclick=fn;actions.appendChild(b);return b;
    };
    if(choosing){
      kicker.textContent='Vaultaris';title.textContent='Character Select';
      const heroes=[
        ['hero_bully','Bully','An impulsive fighter who meets danger head-on. Bully starts unarmed.','Good at parrying and deflecting attacks.'],
        ['hero_hobbyist','Hobbyist','A precision-minded tinkerer who starts with a stone. Basic attacks gain one tile of range with any weapon.','Has good eye and precision.'],
        ['hero_grimoire_reader','Grimoire Reader','A reader of forbidden books who starts with a grimoire. Registering enemies grants Insight EXP for discoveries and first registration.','Insightful.']
      ];
      const grid=document.createElement('div');grid.className='va-heroes';content.appendChild(grid);
      const desc=document.createElement('p');desc.className='va-description';
      const describe=h=>h[2]+'\n'+h[3];
      desc.textContent=choice?describe(heroes.find(h=>h[0]===choice)):'Select a character to read their description.';
      const panels=[];
      for(const hero of heroes){
        const [id,name]=hero;
        const b=document.createElement('button');b.type='button';b.className='va-hero';
        b.setAttribute('aria-pressed',String(choice===id));
        const folder={hero_bully:'bully',hero_hobbyist:'hobbyist',hero_grimoire_reader:'grimoirereader'}[id];
        const img=document.createElement('img');img.alt='';img.src='assets/Locomotion/'+folder+'/frame-00.png';
        const label=document.createElement('span');label.textContent=name;b.append(img,label);grid.appendChild(b);panels.push(b);
        b.onclick=()=>{choice=id;desc.textContent=describe(hero);
          panels.forEach(p=>p.setAttribute('aria-pressed',String(p===b)));confirm.disabled=false;};
      }
      content.appendChild(desc);
      const confirm=button('Confirm. Warning: This takes a character slot. Choose wisely',()=>{
        if(previewOnly){
          desc.textContent='Preview only. No character slot was used.';
          return;
        }
        confirmHero(game);
      });
      confirm.disabled=!choice;
      button('Back',()=>{if(previewOnly){location.href='./';return;}page=pages.length-1;render(game);},true);
      content.appendChild(actions);return;
    }
    if(page<0){
      kicker.textContent='Vaultaris';title.textContent='Name your character';
      const label=document.createElement('label');label.htmlFor='va-player-name';label.textContent='What should we call you?';content.appendChild(label);
      const input=document.createElement('input');input.id='va-player-name';input.maxLength=32;input.value=record.name;
      input.autocomplete='off';content.appendChild(input);
      const next=()=>{const name=input.value.trim();if(!name){input.focus();return;}
        record.name=name;sync(game);page=0;render(game);};
      input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();next();}});
      button('Continue',next);content.appendChild(actions);input.focus();input.select();return;
    }
    kicker.textContent='Prologue · '+(page+1)+' / '+pages.length+' · '+record.name;
    title.textContent=pages[page][1];
    const p=document.createElement('p');p.textContent=pages[page][2].replace('{player}',()=>record.name);content.appendChild(p);
    const next=button('Next >',()=>{
      if(page===pages.length-1&&!pendingNew&&hasUnlockedLevelTwo(game))finish(game.getSceneStack().getCurrentScene());
      else{page++;render(game);}
    });
    if(page>0)button('Back',()=>{page--;render(game);},true);
    content.appendChild(actions);next.focus();
  }
  function run(scene,step){
    hydrate(scene);
    const game=scene.getGame();sync(game);
    if(record.complete){step();return;}
    if(!overlay){
      step();style();overlay=document.createElement('div');overlay.id='va-opening';
      document.body.appendChild(overlay);
      // Keep game keyboard shortcuts from firing while the form is in use.
      overlay.addEventListener('keydown',e=>e.stopPropagation());
      overlay.addEventListener('keyup',e=>e.stopPropagation());
      render(game);
      for(const file of new Set(pages.map(p=>p[0]))){const img=new Image();img.src='assets/OpeningStory/'+file;}
      for(const folder of ['bully','hobbyist','grimoirereader']){
        const img=new Image();img.src='assets/Locomotion/'+folder+'/frame-00.png';
      }
    }
  }
  function slots(scene,step){
    if(slotLeaving?.scene===scene){
      gdjs.evtTools.runtimeScene.replaceScene(scene,slotLeaving.target,false);return;
    }
    slotLeaving=false;
    hydrate(scene);
    if(pendingNew){run(scene,()=>{});return;}
    const rows=archived(scene);
    if(!rows.length){step();return;}
    if(overlay)return;
    style();overlay=document.createElement('div');overlay.id='va-opening';document.body.appendChild(overlay);
    overlay.addEventListener('keydown',e=>e.stopPropagation());
    const card=document.createElement('section');card.className='va-card va-choice';overlay.appendChild(card);
    const title=document.createElement('h1');title.textContent='Character Select';card.appendChild(title);
    const list=document.createElement('div');list.className='va-actions';card.appendChild(list);
    const add=(label,fn)=>{const b=document.createElement('button');b.textContent=label;b.onclick=fn;list.appendChild(b);};
    const remove=()=>{overlay.remove();overlay=null;};
    add((record?.name||'Current character')+' · Current',()=>{
      slotLeaving={scene,target:'CharacterMenu'};remove();
    });
    for(const row of rows)add((row.data.PlayerName||'Saved character')+' · Lv '+(row.data.HeroLevel||1),()=>{
      remove();
      try{const target=selectSlot(scene,row.data.CharacterSlotId);if(target)slotLeaving={scene,target};}
      catch(e){slotLeaving=false;console.error(e);}
    });
    add('New character',()=>{remove();newPlayer();});
    add('Back',()=>{slotLeaving={scene,target:'MainMenu'};remove();});
  }
  function previewHeroSelect(){
    previewOnly=true;page=pages.length;choice='';style();
    overlay=document.createElement('div');overlay.id='va-opening';document.body.appendChild(overlay);
    render(null);
  }
  return {install,run,slots,newPlayer,restore,previewHeroSelect,get pendingNew(){return pendingNew;},name:()=>record?.name||'Young Woman',slot:()=>record?.slot||'default'};
})();
