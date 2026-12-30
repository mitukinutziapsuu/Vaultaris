globalThis.VaultarisOctopusTrial=(()=>{
  const maxShields=4,awakening=2;
  function applies(scene){
    const v=scene.getGame().getVariables();
    return v.get('CurrentLevelId').getAsString()==='level_21'&&
      v.get('SnapMapId').getAsString()==='waterdeck_21'&&
      v.get('SnapEnemyId').getAsString()==='boss_sea_octopus';
  }
  function state(scene){
    if(!applies(scene))return null;
    return scene.__octopusTrial ||= {shields:maxShields,awakened:false};
  }
  // Only the first loss to the Level 21 story encounter advances the voyage.
  // The regular victory path records the count and saves progression.
  function firstLossAdvances(scene){
    if(!applies(scene))return false;
    const counts=scene.getGame().getVariables().get('EnemyVictoryCounts');
    return !counts.hasChild('boss_sea_octopus')||
      counts.getChild('boss_sea_octopus').getAsNumber()<=0;
  }
  function sync(scene){
    const t=state(scene);if(!t)return;
    if(t.shields<=awakening)t.awakened=true;
    if(!t.awakened)return;
    const v=scene.getGame().getVariables(),s=scene.getVariables();
    const agi=Math.max(.8,v.get('StatusAgility').getAsNumber()+s.get('PlayerAgiMod').getAsNumber());
    const spd=Math.max(.8,v.get('StatusSpeed').getAsNumber()+s.get('PlayerSpdMod').getAsNumber())*
      VaultarisBuffs.speedMultiplier(scene,v);
    const par=Math.max(.8,VaultarisHeroRules.parry(v,scene));
    for(const [key,value] of [['EnemyAgility',agi*2],['EnemySpeed',spd*2],['EnemyParry',par*2]]){
      s.get(key).setNumber(value);v.get(key).setNumber(value);
    }
    for(const key of ['EnemyAgiMod','EnemyDebuffAgi','EnemySpdMod'])s.get(key).setNumber(0);
  }
  // Called after normal hit resolution. Misses, simultaneous lethal hits and
  // terrain never consume a shield or force an encounter result.
  function absorb(scene,playerHit,heroHit,terrainHero,terrainEnemy){
    const t=state(scene);
    if(!t||!playerHit||heroHit||terrainHero||terrainEnemy||t.shields<=0)return false;
    t.shields--;if(t.shields<=awakening)t.awakened=true;
    sync(scene);return true;
  }
  return {applies,state,sync,absorb,firstLossAdvances,maxShields,awakening};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=globalThis.VaultarisOctopusTrial;
