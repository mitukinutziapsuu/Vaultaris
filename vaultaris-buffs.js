globalThis.VaultarisBuffs=(()=>{
  const entries=[
    ['cross_arms','Cross Arms','Buff','Defend for one turn.','Cross your arms and brace.'],
    ['riposte','Riposte','Buff','One use. Commit for this turn to return a hitting attack and its effects if your AGI is higher.','Let the attack finish its argument.'],
    ['flow_state','Flow State','Passive','Spend half the normal Confidence each turn.','Find the rhythm.'],
    ['insanity','Insanity','Passive','At zero Confidence, cycle three pursuit attacks and two stationary turns until combat ends.','The fight has a rhythm of its own.'],
    ['crouch_start','Crouch Start','Passive','After three consecutive stationary turns, move one or two tiles on subsequent turns.','Set your feet.'],
    ['learn_enemy','Learn the Enemy','Passive','After witnessing three enemy attack skills, multiply your Parry by 1.3 for this encounter.','Every swing tells a story.'],
    ['overstimulation','Overstimulation','Passive','Multiply Speed by 1.3 for the first three turns of combat.','Everything arrives at once.']
  ];
  const id=k=>'skill_'+k;
  const buffId=(v,hero=v.get('SelectedHeroId').getAsString())=>{
    const m=v.get('HeroEquippedBuffs');return m.hasChild(hero)?m.getChild(hero).getAsString():'';
  };
  const setBuff=(v,hero,buff)=>v.get('HeroEquippedBuffs').getChild(hero).setString(buff||'');
  function nameOf(v,bid){
    const defs=v.get('SkillDefinitions');
    for(let i=0;i<defs.getChildrenCount();i++){
      const d=defs.getChildAt(i);
      if(d.hasChild('SkillId')&&d.getChild('SkillId').getAsString()===bid)
        return d.hasChild('Name')?d.getChild('Name').getAsString():bid;
    }
    return '';
  }
  const equipped=(v,k)=>buffId(v)===id(k);
  function isBuffSkill(skill){return !!skill && skill.tags.length===1 && ['Buff','Passive'].includes(skill.tags[0]);}
  const passive=s=>entries.some(e=>e[2]==='Passive'&&id(e[0])===s);
  function install(data){
    const list=data.variables.find(v=>v.name==='SkillDefinitions')?.children;
    if(!list)return;
    const field=(r,k)=>r.children?.find(c=>c.name===k);
    const base=list.find(r=>field(r,'SkillId')?.value==='skill_curl_up');if(!base)return;
    for(const [key,name,tag,desc,flavor] of entries){
      if(list.some(r=>field(r,'SkillId')?.value===id(key)))continue;
      const r=JSON.parse(JSON.stringify(base));
      const clean=o=>{delete o.persistentUuid;for(const c of o.children||[])clean(c);};clean(r);
      for(const [k,value] of Object.entries({SkillId:id(key),Name:name,Description:desc,Flavor:flavor,MaxUses:key==='riposte'?1:-1,EnergyCost:tag==='Passive'?0:1})){
        const f=field(r,k);if(f)f.value=value;
      }
      field(r,'Tags').children=[{type:'string',value:tag}];list.push(r);
    }
  }
  function state(scene){return scene.__vaBuffs||(scene.__vaBuffs={turn:0,still:0,witness:0,insanity:false,cycle:0,riposte:false,flowDebt:0});}
  function reset(scene){scene.__vaBuffs={turn:0,still:0,witness:0,insanity:false,cycle:0,riposte:false,flowDebt:0};}
  function parryMultiplier(scene,v){return scene&&equipped(v,'learn_enemy')&&state(scene).witness>=3?1.3:1;}
  function speedMultiplier(scene,v){return scene&&equipped(v,'overstimulation')&&state(scene).turn<3?1.3:1;}
  function cost(scene,n){
    const v=scene.getGame().getVariables();if(!equipped(v,'flow_state'))return n;
    return n/2;
  }
  function apply(scene,ids){
    const h=scene.getObjects('HeroToken')[0];if(!h)return;
    const v=h.getVariables(),s=state(scene);
    if(ids.includes(id('cross_arms'))){
      v.get('ShieldTurns').setNumber(Math.max(1,v.get('ShieldTurns').getAsNumber()));
      v.get('Defended').setBoolean(true);
    }
    if(ids.includes(id('riposte')))s.riposte=true;
  }
  function reflect(scene,pAgi,eAgi,hit){
    const s=state(scene);
    if(!hit||(!s.riposte&&!s.returned)||pAgi<=eAgi)return false;
    s.riposte=false;s.returned=true;return true;
  }
  function witness(scene,hasAttack){
    const s=state(scene);
    if(hasAttack&&!s.witnessedTurn){s.witness=Math.min(3,s.witness+1);s.witnessedTurn=true;}
  }
  function cleanup(scene,moved){
    const s=state(scene),v=scene.getGame().getVariables();
    s.turn++;s.still=moved?0:s.still+1;s.riposte=false;s.returned=false;s.witnessedTurn=false;
    if(s.insanity)s.cycle=(s.cycle+1)%5;
  }
  function crouched(scene){return equipped(scene.getGame().getVariables(),'crouch_start')&&state(scene).still>=3;}
  function insanity(scene){
    const v=scene.getGame().getVariables(),s=state(scene),h=scene.getObjects('HeroToken')[0];
    if(!equipped(v,'insanity')||!h)return false;
    if(scene.getVariables().get('BattleState').getAsString()==='PlayerPlanning'&&h.getVariables().get('Energy').getAsNumber()<=0)s.insanity=true;
    return s.insanity;
  }
  function canReturn(scene){
    if(!state(scene).riposte&&!state(scene).returned)return false;
    const v=scene.getGame().getVariables(),s=scene.getVariables();
    return v.get('StatusAgility').getAsNumber()+s.get('PlayerAgiMod').getAsNumber()>
      (s.get('EnemyAgility').getAsNumber()||v.get('EnemyAgility').getAsNumber())-s.get('EnemyDebuffAgi').getAsNumber()+s.get('EnemyAgiMod').getAsNumber();
  }
  function returnDebuff(scene,kind){
    if(!canReturn(scene))return false;
    state(scene).riposte=false;state(scene).returned=true;
    const s=scene.getVariables();
    if(kind==='agi'){s.get('EnemyDebuffAgi').setNumber(s.get('EnemyDebuffAgi').getAsNumber()+1);s.get('EnemyDebuffTurns').setNumber(2);}
    else if(kind==='spd'){s.get('EnemySpdMod').setNumber(s.get('EnemySpdMod').getAsNumber()-1);s.get('EnemySpdModTurns').setNumber(2);}
    else if(kind==='conf'){
      const e=scene.getObjects('EnemyToken')[0];if(e)e.getVariables().get('Energy').setNumber(Math.max(0,e.getVariables().get('Energy').getAsNumber()-1));
    }
    return true;
  }
  function returnControl(scene,dx,dy,steps,blocked){
    if(!canReturn(scene))return false;
    const enemy=scene.getObjects('EnemyToken')[0];if(!enemy)return false;
    const e=enemy.getVariables(),s=scene.getVariables(),x=Math.round(e.get('GX').getAsNumber()),y=Math.round(e.get('GY').getAsNumber());
    const dest=VaultarisControl.destination(x,y,-dx,-dy,steps,Math.round(s.get('BoardCols').getAsNumber()),Math.round(s.get('BoardRows').getAsNumber()),blocked);
    if(dest){e.get('GX').setNumber(dest.x);e.get('GY').setNumber(dest.y);}
    state(scene).riposte=false;state(scene).returned=true;return true;
  }
  function propOwner(scene,hit){
    if(hit&&canReturn(scene)){
      state(scene).riposte=false;state(scene).returned=true;return 'Player';
    }
    return 'Enemy';
  }
  function details(scene){
    const v=scene.getGame().getVariables(),s=state(scene),a=[];
    if(parryMultiplier(scene,v)>1)a.push('Learn the Enemy ×1.3 PAR');
    if(speedMultiplier(scene,v)>1)a.push('Overstimulation ×1.3 SPD');
    if(crouched(scene))a.push('Crouch Start active');
    if(s.riposte)a.push('Riposte ready');
    if(s.returned)a.push('Riposte reflected');
    if(s.insanity)a.push('Insanity '+(s.cycle<3?'pursuit':'hold')+' '+(s.cycle+1)+'/5');
    return a;
  }
  return {install,equipped,buffId,setBuff,nameOf,isBuffSkill,passive,state,reset,parryMultiplier,speedMultiplier,cost,apply,reflect,witness,cleanup,crouched,insanity,canReturn,returnDebuff,returnControl,propOwner,details};
})();
