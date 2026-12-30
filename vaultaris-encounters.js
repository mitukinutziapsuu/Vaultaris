/* A single encounter is selected until multi-enemy battles unlock at level 41. */
globalThis.VaultarisEncounters=(()=>{
  const ranks={Normal:0,Major:1,Boss:2};
  const majors=new Set(['major_warden','enemy_shellbastion','enemy_reefexecutioner',
    'enemy_dreadhelmsman','enemy_admiraldrowned']);
  const cache=new WeakMap();
  const details=new WeakMap();
  function definition(game,id){
    let m=details.get(game);
    if(!m){
      m=new Map();const defs=game.getVariables().get('EnemyDefinitions');
      for(let i=0;i<defs.getChildrenCount();i++){
        const d=defs.getChildAt(i),get=k=>d.hasChild(k)?d.getChild(k).getAsString():'';
        m.set(get('Id'),{type:get('DetectType'),range:Number(get('DetectRange'))||1});
      }
      details.set(game,m);
    }
    return m.get(id);
  }
  function detects(def,dx,dy,fx,fy,walk){
    if(!def)return false;
    const d=Math.max(Math.abs(dx),Math.abs(dy));
    if(d===0)return false;
    if(def.type==='line'){
      const n=dx*fx+dy*fy;
      if(n<1||n>def.range||dx*fy-dy*fx!==0)return false;
      for(let i=1;i<n;i++)if(!walk(fx*i,fy*i))return false;
      return true;
    }
    if(def.type==='radius4')return dx*dx+dy*dy<=def.range*def.range;
    if(def.type==='adjacentFacing')return d===1&&dx*fx+dy*fy>0;
    if(def.type==='adjacent'||def.type==='area3x3')return d===1;
    return false;
  }
  function rank(game,id){
    let defs=cache.get(game);
    if(!defs){
      defs=new Map();const v=game.getVariables().get('EnemyDefinitions');
      for(let i=0;i<v.getChildrenCount();i++){
        const d=v.getChildAt(i);
        if(d.hasChild('Id'))defs.set(d.getChild('Id').getAsString(),
          ranks[d.hasChild('CamProfile')?d.getChild('CamProfile').getAsString():'Normal']??0);
      }
      cache.set(game,defs);
    }
    if(/^boss_/.test(id))return 2;
    if(majors.has(id)||/^major_/.test(id))return 1;
    return defs.get(id)??0;
  }
  function choose(candidates,getRank,rng=Math.random){
    if(!candidates.length)return null;
    let best=-1,eligible=[];
    for(const c of candidates){
      const r=getRank(c);
      if(r>best){best=r;eligible=[c];}
      else if(r===best)eligible.push(c);
    }
    return eligible[Math.min(eligible.length-1,Math.floor(rng()*eligible.length))];
  }
  function isBoss(game,id){return /^boss_/.test(id)||rank(game,id)>=2;}
  function onEnemyTile(autoOn,playerX,playerY,enemyX,enemyY){
    return !!autoOn&&playerX===enemyX&&playerY===enemyY;
  }
  function allowEncounterPrompt(autoOn,isBoss,key,requested,previousWins){
    if(isBoss)return true;
    if(autoOn&&previousWins>=3)return requested===key;
    return previousWins<3||requested===key;
  }
  function canonicalVictoryId(id){
    if(/^boss_map_8e_0[1-7]$/.test(id))return 'warden';
    if(/^boss_map_8e_0[89]$/.test(id))return 'trapper';
    return id==='boss_map_8e_10'?'sovereign':id;
  }
  // Older saves can contain Almanac registrations without victory totals.
  // Recover the one confirmed victory and preserve any recorded total.
  function repairVictoryCounts(gv){
    const counts=gv.get('EnemyVictoryCounts'),unlocked=gv.get('AlmanacUnlocked');
    for(let i=0;i<unlocked.getChildrenCount();i++){
      const id=canonicalVictoryId(unlocked.getChildAt(i).getAsString());
      if(!id)continue;
      if(!counts.hasChild(id)||counts.getChild(id).getAsNumber()<1)counts.getChild(id).setNumber(1);
    }
  }
  // Older Auto-Battle builds removed bosses from DefeatedEnemies without
  // recording a boss victory. Restore only those inconsistent boss entries.
  function repairBossReturns(game){
    const v=game.getVariables(),maps=v.get('AdventureTestMaps'),order=v.get('LevelMapOrder');
    const levels=v.get('LevelProgression'),defeated=v.get('DefeatedEnemies'),restore=new Set();
    const field=(r,k)=>r.hasChild(k)?r.getChild(k):null;
    const indices=new Map();
    for(let i=0;i<order.getChildrenCount();i++)indices.set(order.getChildAt(i).getAsString(),i);
    for(let i=0;i<maps.getChildrenCount();i++){
      const m=maps.getChildAt(i),id=field(m,'BossId')?.getAsString(),map=field(m,'MapId')?.getAsString();
      const index=indices.get(map),x=field(m,'BossX'),y=field(m,'BossY');
      if(!id||!map||index===undefined||index>=levels.getChildrenCount()||!x||!y||!isBoss(game,id))continue;
      const record=levels.getChildAt(index);
      if(!field(record,'BossDefeated')?.getAsBoolean())restore.add(map+'|'+Math.round(x.getAsNumber())+'|'+Math.round(y.getAsNumber()));
    }
    const old=defeated.toJSObject()||[];
    const clean=old.filter(key=>!restore.has(key));
    if(clean.length===old.length)return [];
    const removed=old.filter(key=>restore.has(key));
    defeated.fromJSObject(clean);
    return removed;
  }
  function candidates(scene){
    const names=['EnemyGoblin','EnemySporeling','EnemyBird','EnemyBear','EnemyBrambleback',
      'EnemyTrapper','EnemySovereign','EnemyMireledger','EnemyHushmoth','EnemyGallowskite',
      'EnemyGrudgedoor','EnemyBristlebox','EnemySoggyoracle','EnemyChandelier',
      'EnemyVerdict','EnemyUsher','EnemyHusk','EnemyBatch4'];
    return names.flatMap(n=>scene.getObjects(n));
  }
  return {rank,isBoss,repairBossReturns,canonicalVictoryId,repairVictoryCounts,choose,candidates,definition,detects,onEnemyTile,allowEncounterPrompt};
})();
