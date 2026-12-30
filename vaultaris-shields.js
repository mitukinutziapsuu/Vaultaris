// Shield skills use the existing Defended flag and the normal buff phase.
globalThis.VaultarisShields=(()=>{
  const definitions=[
    {id:'skill_iron_mantle',name:'Iron Mantle',cost:1,
      desc:'Raise a shield for 2 turns. Level 2 extends it to 3 turns. Level 3 also restores 1 Confidence.',
      flavor:'A good coat should stop more than the rain.'},
    {id:'skill_reclamation_ward',name:'Reclamation Ward',cost:1,
      desc:'Raise a shield for this turn and restore 2 Confidence. Levels 2 and 3 restore 3 and 4 instead.',
      flavor:'Take a breath behind the ward.'}
  ];
  function install(data){
    const list=data.variables.find(v=>v.name==='SkillDefinitions')?.children;
    if(!list)return;
    const field=(r,k)=>r.children?.find(c=>c.name===k);
    const base=list.find(r=>field(r,'SkillId')?.value==='skill_curl_up');
    if(!base)return;
    for(const d of definitions){
      if(list.some(r=>field(r,'SkillId')?.value===d.id))continue;
      const r=JSON.parse(JSON.stringify(base));
      const clean=o=>{delete o.persistentUuid;for(const c of o.children||[])clean(c);};clean(r);
      for(const [k,value] of Object.entries({SkillId:d.id,Name:d.name,Description:d.desc,
        Flavor:d.flavor,EnergyCost:d.cost,MaxUses:1,Timing:'movement',Effects:'defend',Duration:'shield'})){
        const f=field(r,k);if(f)f.value=value;
      }
      list.push(r);
    }
  }
  function apply(scene,ids){
    const hero=scene.getObjects('HeroToken')[0];if(!hero)return;
    const h=hero.getVariables(),v=scene.getGame().getVariables();
    const mastery=v.get('HeroSkillMastery'),hid=v.get('SelectedHeroId').getAsString();
    for(const id of new Set(ids)){
      if(!definitions.some(d=>d.id===id))continue;
      let lv=1;
      if(mastery.hasChild(hid)&&mastery.getChild(hid).hasChild(id)){
        const m=mastery.getChild(hid).getChild(id);
        if(m.hasChild('Level'))lv=Math.max(1,Math.min(3,m.getChild('Level').getAsNumber()));
      }
      const turns=id==='skill_iron_mantle'?(lv>=2?3:2):1;
      h.get('ShieldTurns').setNumber(Math.max(turns,h.get('ShieldTurns').getAsNumber()));
      h.get('Defended').setBoolean(true);
      const gain=id==='skill_reclamation_ward'?lv+1:(lv>=3?1:0);
      if(gain)h.get('Energy').setNumber(Math.min(h.get('MaxEnergy').getAsNumber()||10,h.get('Energy').getAsNumber()+gain));
    }
  }
  function cleanup(hero){
    const h=hero.getVariables(),left=Math.max(0,h.get('ShieldTurns').getAsNumber()-1);
    h.get('ShieldTurns').setNumber(left);
    h.get('Defended').setBoolean(left>0);
  }
  return {install,apply,cleanup};
})();
