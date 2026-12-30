/* Achievements are derived from existing save records and unlock automatically. */
globalThis.VaultarisAchievements=(()=>{
  const rows=[
    ['First Victory','Defeat the boss of Level 1.','boss',1],
    ['Into the Woods','Defeat the boss of Level 5.','boss',5],
    ['The Missing Family','Defeat the boss of Level 10.','boss',10],
    ['Deck Runner','Defeat the boss of Level 15.','boss',15],
    ['Beyond the Fleet','Defeat the boss of Level 20.','boss',20],
    ['Pressure Tested','Defeat the boss of Level 25.','boss',25,1],
    ['Shore of Vaultaris','Defeat the boss of Level 30.','boss',30,1],
    ['First Bloodless Ledger','Record one enemy victory.','wins',1],
    ['A Good Start','Record 5 enemy victories.','wins',5],
    ['Seasoned Fighter','Record 15 enemy victories.','wins',15],
    ['Battle Journal','Record 30 enemy victories.','wins',30],
    ['Long Campaign','Record 50 enemy victories.','wins',50],
    ['A Hundred Encounters','Record 100 enemy victories.','wins',100,1],
    ['Field Notes','Register 3 different enemies.','registered',3],
    ['Bestiary Apprentice','Register 8 different enemies.','registered',8],
    ['Bestiary Keeper','Register 15 different enemies.','registered',15],
    ['Wide Survey','Register 25 different enemies.','registered',25],
    ['Living Encyclopedia','Register 35 different enemies.','registered',35,1],
    ['A Closer Look','Discover 3 enemy behaviors.','behaviors',3],
    ['Pattern Spotter','Discover 10 enemy behaviors.','behaviors',10],
    ['Combat Scholar','Discover 25 enemy behaviors.','behaviors',25],
    ['Behavior Archivist','Discover 50 enemy behaviors.','behaviors',50,1],
    ['Hidden Patterns','Discover 100 enemy behaviors.','behaviors',100,1],
    ['Master Observer','Discover 150 enemy behaviors.','behaviors',150,1],
    ['Finding Your Feet','Reach Hero Level 3.','hero',3],
    ['Battle Hardened','Reach Hero Level 8.','hero',8],
    ['Veteran of the Road','Reach Hero Level 15.','hero',15,1],
    ['Insight Awakened','Reach Insight Level 1.','insight',1],
    ['Deep Insight','Reach Insight Level 5.','insight',5,1],
    ['The Complete Field Study','Defeat 10 floor bosses and discover 50 behaviors.','study',1,1]
  ];
  const number=(v,k)=>Math.max(0,Math.floor(v.get(k).getAsNumber())||0);
  const count=(v,k)=>v.get(k).getChildrenCount();
  function metrics(v){
    const p=v.get('LevelProgression'),w=v.get('EnemyVictoryCounts');
    let boss=0,wins=0;
    for(let i=0;i<p.getChildrenCount();i++)if(p.getChildAt(i).hasChild('BossDefeated')&&
      p.getChildAt(i).getChild('BossDefeated').getAsBoolean())boss++;
    for(let i=0;i<w.getChildrenCount();i++)wins+=Math.max(0,Math.floor(w.getChildAt(i).getAsNumber())||0);
    const behaviors=count(v,'DiscoveredBehaviors');
    return {boss,wins,registered:count(v,'AlmanacUnlocked'),behaviors,
      hero:number(v,'HeroLevel'),insight:number(v,'InsightLevel'),study:Math.min(1,boss/10,behaviors/50)};
  }
  // Each medal uses a distinct pixel emblem and a tier-specific metal setting.
  function icon(canvas,i,locked=false){
    const c=canvas.getContext('2d');canvas.width=canvas.height=40;c.imageSmoothingEnabled=false;
    const hard=!!rows[i][4],rim=hard?'#bd9bfa':'#d6ac61',light=hard?'#eee0ff':'#fff0be';
    const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h);};
    const poly=(pts,color)=>{c.fillStyle=color;c.beginPath();c.moveTo(...pts[0]);for(const p of pts.slice(1))c.lineTo(...p);c.closePath();c.fill();};
    c.clearRect(0,0,40,40);
    poly([[11,3],[29,3],[37,11],[37,28],[28,37],[12,37],[3,28],[3,12]],'#101e2a');
    poly([[12,4],[28,4],[35,12],[35,27],[27,35],[13,35],[5,27],[5,13]],rim);
    poly([[13,7],[27,7],[32,13],[32,26],[26,32],[14,32],[8,26],[8,14]],'#264452');
    const colors=['#73c7ce','#d79561','#90bd81','#b59ce2','#e6b861','#6ea0d6'];
    const ink=colors[i%colors.length];
    // Six families of five emblems, each with its own silhouette.
    const motifs=[
      ()=>{poly([[19,10],[23,13],[22,24],[18,24],[17,14]],ink);rect(14,23,12,3,light);rect(19,26,3,5,rim);},
      ()=>{poly([[11,13],[20,10],[29,13],[27,23],[20,30],[13,23]],ink);rect(18,15,4,10,light);},
      ()=>{poly([[12,22],[18,13],[28,16],[26,25],[16,28]],ink);rect(13,25,14,3,light);},
      ()=>{rect(12,13,16,15,ink);rect(14,15,12,2,light);rect(19,17,2,10,rim);},
      ()=>{poly([[10,20],[15,15],[24,15],[30,20],[24,25],[15,25]],ink);rect(18,17,5,6,light);},
      ()=>{poly([[20,10],[23,17],[30,18],[25,23],[27,29],[20,26],[13,29],[15,23],[10,18],[17,17]],ink);},
      ()=>{rect(12,13,16,3,light);rect(12,25,16,3,light);poly([[14,16],[26,16],[21,21],[26,25],[14,25],[19,21]],ink);},
      ()=>{poly([[20,10],[27,23],[20,29],[13,23]],ink);rect(19,15,3,10,light);},
      ()=>{rect(12,17,16,9,ink);rect(12,13,3,5,light);rect(19,11,3,7,light);rect(25,13,3,5,light);},
      ()=>{poly([[10,23],[16,17],[20,20],[25,14],[30,20],[26,26],[15,28]],ink);rect(14,25,12,2,light);},
      ()=>{rect(18,11,4,17,ink);rect(12,19,16,3,light);poly([[12,23],[16,28],[24,28],[28,23],[26,29],[14,29]],rim);},
      ()=>{poly([[11,25],[15,17],[19,20],[22,11],[29,22],[25,29],[15,29]],ink);rect(19,22,4,5,light);},
      ()=>{poly([[12,14],[17,12],[20,17],[23,12],[28,14],[27,22],[20,29],[13,22]],ink);rect(17,19,6,3,light);},
      ()=>{rect(13,13,14,15,ink);rect(16,16,8,9,'#264452');rect(19,11,3,19,light);},
      ()=>{poly([[11,24],[17,14],[20,18],[24,12],[29,24],[24,28],[15,28]],ink);rect(16,24,9,2,light);},
      ()=>{rect(13,14,14,13,ink);rect(15,11,10,4,light);rect(16,19,8,2,rim);rect(18,24,4,3,light);},
      ()=>{poly([[11,20],[17,13],[23,13],[29,20],[23,27],[17,27]],ink);rect(18,17,4,7,light);},
      ()=>{rect(12,24,16,4,ink);rect(15,18,10,6,ink);rect(18,12,4,8,light);},
      ()=>{poly([[11,25],[15,18],[19,22],[24,14],[29,23],[25,28],[15,28]],ink);rect(12,27,15,2,light);},
      ()=>{rect(12,13,5,14,ink);rect(18,11,5,16,ink);rect(24,16,4,11,ink);rect(13,15,2,7,light);},
      ()=>{poly([[11,20],[17,14],[23,14],[29,20],[23,26],[17,26]],ink);rect(18,17,4,6,light);rect(19,10,2,3,rim);},
      ()=>{poly([[11,25],[15,15],[20,11],[25,15],[29,25],[25,29],[15,29]],ink);rect(18,16,4,9,light);},
      ()=>{rect(12,16,16,10,ink);rect(15,12,10,5,light);rect(16,20,8,3,'#264452');rect(18,27,4,3,rim);},
      ()=>{poly([[20,10],[23,16],[29,15],[26,21],[29,27],[22,26],[19,30],[16,26],[11,27],[14,21],[11,16],[17,17]],ink);rect(18,18,4,5,light);},
      ()=>{poly([[12,26],[14,17],[19,12],[23,13],[28,22],[25,28]],ink);rect(16,20,10,3,light);},
      ()=>{rect(13,12,14,15,ink);rect(16,15,8,8,'#264452');rect(18,17,4,4,light);rect(16,26,8,3,rim);},
      ()=>{poly([[11,24],[17,18],[20,11],[23,18],[29,24],[24,28],[16,28]],ink);rect(18,20,4,5,light);},
      ()=>{rect(12,14,16,13,ink);rect(14,16,12,2,light);rect(14,21,12,2,light);rect(19,11,2,19,rim);},
      ()=>{poly([[11,22],[15,14],[20,17],[25,12],[29,20],[25,27],[15,28]],ink);rect(17,21,7,3,light);},
      ()=>{poly([[20,10],[23,17],[30,20],[23,23],[20,30],[17,23],[10,20],[17,17]],ink);rect(18,18,4,4,light);}
    ];
    motifs[i]();
    rect(11,5,4,1,light);rect(5,13,1,4,light);
    if(hard){rect(18,3,4,3,light);rect(18,33,4,3,rim);}
    if(locked){c.fillStyle='rgba(15,22,31,.62)';c.fillRect(0,0,40,40);}
  }
  let launch=null,modal=null;
  function close(){modal?.remove();modal=null;}
  function open(scene){
    if(modal)return;
    const v=scene.getGame().getVariables(),m=metrics(v);
    modal=document.createElement('div');modal.className='va-ach-modal';
    modal.innerHTML='<style>.va-ach-launch,.va-ach-modal button{font-family:VaultarisFantasy,Georgia,serif;color:#f8e5b6;background:#25434d;border:1px solid #c9a460;cursor:pointer}.va-ach-launch{position:fixed;right:2vw;top:2vh;z-index:8000;padding:10px 16px;font-size:clamp(14px,1.7vw,24px);box-shadow:0 3px 0 #12232b}.va-ach-modal{position:fixed;inset:0;z-index:100001;background:#07121dcc;display:grid;place-items:center;color:#f5e5c5;font-family:VaultarisFantasy,Georgia,serif}.va-ach-sheet{background:#172e38;border:2px solid #bc9b60;box-shadow:0 0 0 4px #0c1c25;width:min(950px,95vw);max-height:90vh;display:flex;flex-direction:column;padding:16px;gap:10px}.va-ach-head{display:flex;align-items:center;justify-content:space-between;gap:8px}.va-ach-head h2{margin:0;color:#f0cf87}.va-ach-modal button{padding:8px 14px}.va-ach-list{overflow:auto;display:grid;grid-template-columns:repeat(auto-fit,minmax(235px,1fr));gap:8px}.va-ach-card{display:flex;gap:10px;align-items:center;padding:10px;background:#203a45;border:1px solid #47616a}.va-ach-card.hard{border-color:#9a78c6}.va-ach-card canvas{width:52px;height:52px;image-rendering:pixelated;flex:none}.va-ach-card b{color:#f3d38e}.va-ach-card small{display:block;color:#c5d0ce;line-height:1.35}.va-ach-card .progress{height:4px;background:#11232d;margin-top:5px}.va-ach-card .progress i{display:block;height:100%;background:#d8ad60}.va-ach-card.hard .progress i{background:#b897f5}</style><section class="va-ach-sheet"><header class="va-ach-head"><h2>Achievements</h2><span data-total></span><button data-close>Back</button></header><div class="va-ach-list"></div></section>';
    document.body.appendChild(modal);
    modal.querySelector('[data-close]').onclick=close;
    const list=modal.querySelector('.va-ach-list');let earned=0;
    rows.forEach(([title,desc,key,goal,hard],i)=>{
      const value=m[key],done=value>=goal;if(done)earned++;
      const card=document.createElement('article');card.className='va-ach-card'+(hard?' hard':'');
      const cv=document.createElement('canvas');icon(cv,i,!done);card.appendChild(cv);
      const text=document.createElement('div'),name=document.createElement('b'),detail=document.createElement('small');
      name.textContent=title;detail.textContent=desc; text.append(name,detail);
      const status=document.createElement('small');status.textContent=(hard?'Exalted · ':'')+(done?'Earned':key==='study'?Math.round(value*100)+'%':Math.min(value,goal)+' / '+goal);
      text.appendChild(status);const bar=document.createElement('div');bar.className='progress';
      const fill=document.createElement('i');fill.style.width=Math.min(100,value/goal*100)+'%';bar.appendChild(fill);text.appendChild(bar);
      card.appendChild(text);list.appendChild(card);
    });
    modal.querySelector('[data-total]').textContent=earned+' / '+rows.length+' earned';
  }
  function menu(scene){
    if(!launch){
      if(!document.getElementById('va-ach-launch-style')){
        const style=document.createElement('style');style.id='va-ach-launch-style';
        style.textContent='.va-ach-launch{position:fixed;right:2vw;top:2vh;z-index:8000;padding:10px 16px;font:clamp(14px,1.7vw,24px) VaultarisFantasy,Georgia,serif;color:#f8e5b6;background:#25434d;border:1px solid #c9a460;box-shadow:0 3px 0 #12232b;cursor:pointer}.va-ach-launch:hover{background:#315762}';
        document.head.appendChild(style);
      }
      launch=document.createElement('button');launch.className='va-ach-launch';launch.textContent='♜ Achievements';document.body.appendChild(launch);
      const watch=()=>{
        if(!launch)return;
        if(scene.getGame().getSceneStack().getCurrentScene()!==scene){leave();return;}
        requestAnimationFrame(watch);
      };
      requestAnimationFrame(watch);
    }
    launch.style.display='';launch.onclick=()=>open(scene);
  }
  function leave(){close();if(launch){launch.remove();launch=null;}}
  return {rows,metrics,icon,menu,leave};
})();
