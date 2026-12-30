globalThis.VaultarisHeroRules=(()=>{
  const hero=v=>v.get('SelectedHeroId').getAsString();
  function install(){
    const data=gdjs.projectData,defs=data.variables.find(v=>v.name==='WeaponDefinitions')?.children||[];
    const stone=defs.find(d=>d.children?.some(c=>c.name==='WeaponId'&&c.value==='stone'));
    const range=stone?.children.find(c=>c.name==='AttackRange');if(range)range.value=1;
    const heroes=data.variables.find(v=>v.name==='HeroDefinitions')?.children||[];
    const hobby=heroes.find(d=>d.children?.some(c=>c.name==='HeroId'&&c.value==='hero_hobbyist'));
    const name=hobby?.children.find(c=>c.name==='AttackName');if(name)name.value='Silicon Crystal Acceleration';
  }
  function parry(v,scene){
    const base=v.get('StatusParry').getAsNumber();
    return (base||1)*(1+(hero(v)==='hero_bully' ? .3 : 0)+(VaultarisBuffs.parryMultiplier(scene,v)-1));
  }
  function range(v,weapon){
    const defs=v.get('WeaponDefinitions');let base=1;
    for(let i=0;i<defs.getChildrenCount();i++){
      const d=defs.getChildAt(i);
      if(d.getChild('WeaponId').getAsString()===weapon){base=d.getChild('AttackRange').getAsNumber();break;}
    }
    return Math.max(1,base)+(hero(v)==='hero_hobbyist'?1:0);
  }
  function beforeBattle(scene){
    const v=scene.getGame().getVariables(),s=scene.getVariables();
    const w=s.get('ResolvedWeaponId').getAsString()||v.get('EquippedWeaponId').getAsString();
    if(w)s.get('WeaponAttackRange').setNumber(range(v,w));
  }
  function legalBasic(c,x,y,range,los){
    const dx=x-c.hx,dy=y-c.hy,d=Math.max(Math.abs(dx),Math.abs(dy));
    if(x<0||y<0||x>=c.cols||y>=c.rows||d<1||d>range)return false;
    if(los)for(let i=1;i<d;i++){
      const k=Math.round(c.hx+dx*i/d)+','+Math.round(c.hy+dy*i/d);
      if(c.blocked[k])return false;
    }
    return true;
  }
  function battle(scene){
    beforeBattle(scene);
    const s=scene.getVariables(),sel=s.get('AttackSelected').getAsString(),vc=scene.__vc;
    if(!vc||sel!=='weapon'||s.get('BattleState').getAsString()!=='PlayerPlanning')return;
    const c=vc.ctx(),r=s.get('WeaponAttackRange').getAsNumber(),los=s.get('WeaponRequiresLOS').getAsBoolean();
    const valid=(x,y)=>legalBasic(c,x,y,r,los);
    if(s.get('HasAttackProposal').getAsBoolean()&&!valid(s.get('AttackTargetX').getAsNumber(),s.get('AttackTargetY').getAsNumber())){
      s.get('HasAttackProposal').setBoolean(false);s.get('HasValidSelection').setBoolean(false);
    }
  }
  function awardRegistration(v){
    if(hero(v)!=='hero_grimoire_reader')return;
    let xp=v.get('InsightEXP').getAsNumber()+1;
    while(xp>=15){xp-=15;for(const k of ['InsightLevel','InsightPoints','InsightSkillPoints'])v.get(k).setNumber(v.get(k).getAsNumber()+1);}
    v.get('InsightEXP').setNumber(xp);
  }
  return {install,parry,range,beforeBattle,legalBasic,battle,awardRegistration};
})();
