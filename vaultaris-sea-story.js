/* Sea voyage cinematics. The caller owns scene transitions and save checkpoints. */
globalThis.VaultarisSeaStory=(()=>{
  const frames={
    arrival:[
      [1,'','The fleet sees the head of the terrifying Octopus rise above the horizon.'],
      [2,'','{player} stands at the edge of the boat. Wind pulls their cape backward as the Octopus’s eyes appear in the distance.'],
      [3,'Fishermen','“Hail, God of Seas, Feeder of Vaultaris!”'],
      [4,'','The fishermen rush forward and forcefully push {player} over the rail. Their feet leave the deck.'],
      [5,'{player}','“You killed Father... You won’t kill me too!”'],
      [6,'','Exhausted, {player} loses consciousness. Their weapon drifts away as an enormous tentacle approaches.'],
      [7,'','Underwater, the Octopus gently supports {player} within its vast tentacles.']
    ],
    revelation:[
      [8,'Hollow Sovereign','“They are not the enemy.”'],
      [9,'Octopus','“I never demanded sacrifices. They feared me. I only wanted to save them.”'],
      [10,'Octopus','“The people of other islands hunted me. I brought them here to find shelter. Many died despite my efforts.”'],
      [11,'Octopus','“Your father discovered that deaths on Vaultaris strengthened the Grudge Manifest. He asked me to consume him so the island could not claim his will.”'],
      [12,'Hollow Sovereign','“I am what remained of his will. I tested your strength so you could one day fulfill his wish.”'],
      [13,'{player}','“What about Mother?”'],
      [14,'Octopus','“She knew the truth. Even in her grief, she showed me kindness. She went to Vaultaris to discover the source of its power.”'],
      [15,'Hollow Sovereign','“She still lives. But her strength is fading.”\n{player}: “Then I’m coming for her, Mother.”']
    ],
    farewell:[
      [3,'Before Vaultaris','The Octopus asks {player} to defeat it before reaching Vaultaris.'],
      [3,'The test','The Hollow Sovereign agrees. This will show whether they can face the dangers awaiting their mother.'],
      [3,'A friend','{player} refuses. The creature they once feared has become their closest companion.'],
      [3,'A friend','“You’re my friend.”'],
      [3,'The Octopus','“I know. That’s why this is so difficult.”'],
      [3,'Another way','“We could find another way.”'],
      [3,'The Octopus','Its eyes fill with tears. “When this is over, my body should fill your stomach for months. You won’t have to worry about going hungry on that terrible island.”'],
      [3,'A friend','“Don’t say that.”'],
      [3,'The Octopus','“I know, little friend. I know.”']
    ],
    shore:[
      [4,'The shore of Vaultaris','The wounded Octopus and {player} wash ashore. There is no celebration.'],
      [4,'The Octopus','“Could you stay a little longer?”'],
      [4,'A friend','“I’m here.”'],
      [4,'Beside the water','{player} stays beside their friend.'],
      [4,'The Octopus','“I’m scared. I still wanted to see you find your mother.”'],
      [4,'The Octopus','“They had families waiting for them, too. I wish I could have apologized.”'],
      [4,'The Hollow Sovereign','The Sovereign approaches. “They will finally be free.”'],
      [4,'Farewell','The grudges carried by the Octopus begin to release. {player} remains beside it.'],
      [4,'A friend','“I’m glad I got to be your friend.”'],
      [4,'Silence','The Octopus dies. The ordinary sound of the waves continues.'],
      [4,'A familiar melody','The gentle greeting music lingers for a moment, then fades into silence.'],
      [4,'Waiting','{player} waits quietly beside the creature that helped them rediscover companionship.'],
      [4,'The Hollow Sovereign','“Let us bring your mother home.”'],
      [5,'VAULTARIS','Act I: Mother, are you still hanging on?']
    ]
  };
  let active=null;
  const flagKey=()=> 'vaultaris_sea_story_'+VaultarisOpening.slot();
  const flags=()=>{try{return JSON.parse(localStorage.getItem(flagKey())||'{}');}catch{return {};}};
  function mark(key){try{localStorage.setItem(flagKey(),JSON.stringify({...flags(),[key]:true}));}catch{}}
  function adventure(scene){
    if(active)return true;
    const v=scene.getGame().getVariables(),s=scene.getVariables(),id=v.get('SnapEnemyId').getAsString();
    if(!s.get('AdvCombatActive').getAsBoolean())return false;
    const kind=id==='boss_sea_octopus'?'arrival':id==='boss_sea_octopusfinal'?'farewell':null;
    if(!kind||flags()[kind])return false;
    play(kind,VaultarisOpening.name(),()=>mark(kind),scene);return true;
  }
  function battle(scene){
    if(active)return true;
    if(scene.__seaExitToMenu){
      scene.__seaExitToMenu=false;
      gdjs.evtTools.runtimeScene.replaceScene(scene,'CharacterMenu',false);
      return true;
    }
    const v=scene.getGame().getVariables(),s=scene.getVariables();
    if(s.get('BattleState').getAsString()!=='EncounterVictory')return false;
    if(v.get('SnapEnemyId').getAsString()==='boss_sea_octopus'&&!flags().revelation){
      play('revelation',VaultarisOpening.name(),()=>mark('revelation'),scene);return true;
    }
    if(v.get('SnapEnemyId').getAsString()!=='boss_sea_octopusfinal'||flags().shore)return false;
    play('shore',VaultarisOpening.name(),()=>{
      mark('shore');VaultarisMapReturn.fresh(scene.getGame());
      scene.__seaExitToMenu=true;
    },scene);return true;
  }
  function play(kind,name,done,scene){
    if(active||!frames[kind])return false;
    const pages=frames[kind],root=document.createElement('div');
    root.id='va-sea-cinema';
    root.addEventListener('keydown',e=>e.stopPropagation());
    root.addEventListener('keyup',e=>e.stopPropagation());
    root.style.cssText='position:fixed;inset:0;z-index:2147482000;background:#081418;color:#f5e5c3;font-family:VaultarisPixel,Georgia,serif;display:flex;align-items:end;';
    const art=document.createElement('img');
    art.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:contain;image-rendering:pixelated;';
    const shade=document.createElement('div');
    shade.style.cssText='position:absolute;inset:0;background:linear-gradient(transparent 28%,#071318a8 65%,#071318);';
    const content=document.createElement('section');
    content.style.cssText='position:relative;padding:clamp(20px,4vw,60px);max-width:950px;font-size:clamp(18px,2.4vw,28px);';
    const title=document.createElement('h1'),body=document.createElement('p'),next=document.createElement('button');
    body.style.whiteSpace='pre-line';
    next.textContent='Next >';next.style.cssText='font:inherit;color:#f5e5c3;background:#203d43;border:1px solid #ae8750;padding:8px 24px;cursor:pointer;';
    const style=document.createElement('style');
    style.textContent='@keyframes vaSeaAppear{from{opacity:0}to{opacity:1}}@keyframes vaSeaTitle{0%,100%{opacity:0;transform:scale(1.04)}20%,78%{opacity:1;transform:scale(1)}}';
    content.append(title,body,next);root.append(style,art,shade,content);document.body.appendChild(root);
    let index=0;active=root;
    const music=kind==='shore'?new Audio('assets/SeaStory/farewell.wav'):null;
    const waves=kind==='shore'?new Audio('assets/SeaStory/waves.wav'):null;
    if(waves){waves.loop=true;waves.volume=.45;music.volume=.65;}
    let ducked=[],fadeId=0;
    const enabled=()=>!globalThis.VaultarisAudio||VaultarisAudio.enabled();
    const start=a=>{const p=a.play();if(p?.catch)p.catch(()=>{});};
    function duck(){
      const manager=scene?.getGame().getSoundManager();
      if(!manager||ducked.length)return;
      for(const channel of [10,11,12]){
        const sound=manager.getMusicOnChannel(channel);
        if(sound){ducked.push([sound,sound.getVolume()]);sound.setVolume(0);}
      }
    }
    function fadeMusic(){
      cancelAnimationFrame(fadeId);
      const startTime=performance.now(),volume=music.volume;
      const step=now=>{music.volume=Math.max(0,volume*(1-(now-startTime)/2200));if(music.volume>0)fadeId=requestAnimationFrame(step);else music.pause();};
      fadeId=requestAnimationFrame(step);
    }
    function audioForPage(){
      if(kind!=='shore')return;
      if(index===0&&enabled()){duck();start(waves);}
      if(index===9&&enabled())start(music);
      if(index===10)fadeMusic();
    }
    function stopAudio(){
      cancelAnimationFrame(fadeId);music?.pause();waves?.pause();
      for(const [sound,volume] of ducked)sound.setVolume(volume);
    }
    function render(){
      const [frame,label,text]=pages[index];
      const numbered=n=>String(n).padStart(2,'0');
      const file=['arrival','revelation'].includes(kind)?'voyage-'+numbered(frame):
        kind==='farewell'?'farewell-'+numbered(index+1):
        index===pages.length-1?'title-storm':'shore-'+numbered(index+1);
      art.src='assets/SeaStory/'+file+'.webp';art.alt='';
      art.style.animation='none';void art.offsetWidth;art.style.animation='vaSeaAppear .35s ease both';
      audioForPage();
      if(index+1<pages.length){
        const nextFrame=pages[index+1][0],pre=new Image();
        pre.src='assets/SeaStory/'+(['arrival','revelation'].includes(kind)?'voyage-'+numbered(nextFrame):
          kind==='farewell'?'farewell-'+numbered(index+2):index+1===pages.length-1?'title-storm':'shore-'+numbered(index+2))+'.webp';
      }
      const fill=s=>s.replace(/\{player\}/g,()=>name||'Young Woman');
      title.textContent=fill(label);title.hidden=!label;body.textContent=fill(text);
      next.textContent=index===pages.length-1?'Continue':'Next >';
      if(kind==='shore'&&index===pages.length-1){
        root.style.alignItems='center';root.style.justifyContent='center';content.style.textAlign='center';
        art.style.objectFit='cover';art.style.animation='vaSeaTitle 5s ease both';
        title.style.animation='vaSeaTitle 5s ease both';
        body.style.animation='vaSeaTitle 5s ease both';
        title.style.cssText='font-size:clamp(42px,9vw,120px);letter-spacing:.12em;color:#ffe0a1;text-shadow:0 4px 0 #392926;';
      }
    }
    next.onclick=()=>{
      if(index+1<pages.length){index++;render();return;}
      stopAudio();root.remove();active=null;done?.();
    };
    render();next.focus();return true;
  }
  function talk(scene,line){
    if(active)return;
    const root=document.createElement('div'),panel=document.createElement('section');
    root.style.cssText='position:fixed;inset:0;z-index:2147482000;background:#07131866;display:flex;align-items:end;justify-content:center;font-family:VaultarisPixel,Georgia,serif;color:#f5e5c3;';
    panel.style.cssText='margin:20px;padding:18px;background:#10282d;border:2px solid #ae8750;max-width:760px;display:flex;gap:18px;align-items:center;font-size:22px;';
    const img=document.createElement('img');img.src='assets/SeaArc/animation/pop-4.png';img.style.cssText='width:110px;image-rendering:pixelated;';
    const text=document.createElement('div'),name=document.createElement('strong'),body=document.createElement('p'),close=document.createElement('button');
    name.textContent='The Octopus';body.textContent=line;close.textContent='Close';
    close.style.cssText='font:inherit;background:#203d43;color:#f5e5c3;border:1px solid #ae8750;padding:6px 20px;cursor:pointer;';
    text.append(name,body,close);panel.append(img,text);root.append(panel);document.body.append(root);active=root;
    root.addEventListener('keydown',e=>e.stopPropagation());root.addEventListener('keyup',e=>e.stopPropagation());
    const audio=new Audio('assets/SeaStory/farewell.wav'),saved=[];
    if(!globalThis.VaultarisAudio||VaultarisAudio.enabled()){
      for(const ch of [10,11,12]){
        const snd=scene.getGame().getSoundManager().getMusicOnChannel(ch);
        if(snd){saved.push([snd,snd.getVolume()]);snd.setVolume(0);}
      }
      audio.volume=.55;audio.play().catch(()=>{});
    }
    close.onclick=()=>{audio.pause();for(const [s,v] of saved)s.setVolume(v);root.remove();active=null;};
    close.focus();
  }
  return {frames,play,talk,adventure,battle,get active(){return !!active;}};
})();
