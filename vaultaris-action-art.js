/* Presentation follows committed actions, independently for each combatant. */
globalThis.VaultarisActionArt=(()=>{
  const str=(v,k)=>v.get(k).getAsString();
  const num=(v,k)=>v.get(k).getAsNumber();
  function attack(scene,side){
    const v=scene.getVariables();
    if(str(v,'BattleState')!=='PresAttack'||str(v,'PresPhase')!=='strike')return false;
    return side==='hero'?!!str(v,'CommittedAttackId'):
      str(v,'EnemyActionType')==='Attack'&&!!str(v,'EnemyAttackId');
  }
  function move(scene,side){
    const v=scene.getVariables();
    if(str(v,'BattleState')!=='PresMove')return false;
    if(side==='hero'){
      const aspects=v.get('CommittedAspects');
      let explicit=str(v,'PlayerActionType')==='Move';
      for(let i=0;i<aspects.getChildrenCount();i++){
        const a=aspects.getChildAt(i);
        if(a.hasChild('Tag')&&a.getChild('Tag').getAsString()==='Movement')explicit=true;
      }
      return explicit&&(num(v,'PresPX0')!==num(v,'CommittedX')||num(v,'PresPY0')!==num(v,'CommittedY'));
    }
    return (str(v,'EnemyActionType')==='Move'||str(v,'EnemyActionType')==='Attack')&&
      (num(v,'PresEX0')!==num(v,'EnemyCommitX')||num(v,'PresEY0')!==num(v,'EnemyCommitY'));
  }
  return {attack,move};
})();
