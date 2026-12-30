const assert=require('node:assert/strict');
require('../vaultaris-action-art.js');
function scene(values,aspects=[]){
  const variable=x=>({getAsString:()=>typeof x==='string'?x:'',
    getAsNumber:()=>typeof x==='number'?x:0,
    hasChild:k=>Object.hasOwn(x||{},k),getChild:k=>variable(x[k]),
    getChildrenCount:()=>Array.isArray(x)?x.length:0,getChildAt:i=>variable(x[i])});
  return {getVariables:()=>({get:k=>variable(k==='CommittedAspects'?aspects:values[k])})};
}
const base={BattleState:'PresAttack',PresPhase:'strike',CommittedAttackId:'',
  EnemyActionType:'Stay',EnemyAttackId:'',PlayerActionType:'Stay',
  PresPX0:1,PresPY0:1,CommittedX:1,CommittedY:1,
  PresEX0:2,PresEY0:2,EnemyCommitX:2,EnemyCommitY:2};
const check=(v,a=[])=>{const s=scene({...base,...v},a);return [
  VaultarisActionArt.attack(s,'hero'),VaultarisActionArt.attack(s,'enemy'),
  VaultarisActionArt.move(s,'hero'),VaultarisActionArt.move(s,'enemy')];};
assert.deepEqual(check({CommittedAttackId:'jab'}),[true,false,false,false]);
assert.deepEqual(check({EnemyActionType:'Attack',EnemyAttackId:'claw'}),[false,true,false,false]);
assert.deepEqual(check({EnemyActionType:'Move',EnemyAttackId:'stale'}),[false,false,false,false]);
assert.deepEqual(check({BattleState:'AttackResolution',CommittedAttackId:'jab',EnemyActionType:'Attack',EnemyAttackId:'claw'}),[false,false,false,false]);
assert.deepEqual(check({BattleState:'PresAttack',PresPhase:'windup',CommittedAttackId:'jab'}),[false,false,false,false]);
assert.deepEqual(check({BattleState:'PresMove',PlayerActionType:'Move',CommittedX:2}),[false,false,true,false]);
assert.deepEqual(check({BattleState:'PresMove',PlayerActionType:'Attack',CommittedX:2},[{Tag:'Movement'},{Tag:'Attack'}]),[false,false,true,false]);
assert.deepEqual(check({BattleState:'PresMove',PlayerActionType:'Attack',CommittedX:2}),[false,false,false,false]);
assert.deepEqual(check({BattleState:'PresMove',PlayerActionType:'Move'}),[false,false,false,false]);
assert.deepEqual(check({BattleState:'PresMove',EnemyActionType:'Move',EnemyCommitY:3}),[false,false,false,true]);
assert.deepEqual(check({BattleState:'PresMove',EnemyActionType:'Stay',EnemyCommitY:3}),[false,false,false,false]);
assert.deepEqual(check({BattleState:'PresMove',EnemyActionType:'Attack',EnemyCommitY:3}),[false,false,false,true]);
console.log('Per-combatant action animation gates passed.');
