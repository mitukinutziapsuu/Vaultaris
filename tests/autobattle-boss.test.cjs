const assert=require('node:assert/strict');
require('../vaultaris-encounters.js');
class V{
  constructor(value){this.value=value;}
  hasChild(k){return !!this.value&&typeof this.value==='object'&&k in this.value;}
  getChild(k){return new V(this.value[k]);}
  getChildAt(i){return new V(this.value[i]);}
  getChildrenCount(){return Object.keys(this.value||{}).length;}
  getAsString(){return String(this.value??'');}
  getAsNumber(){return Number(this.value)||0;}
  getAsBoolean(){return !!this.value;}
  toJSObject(){return this.value;}
  fromJSObject(v){this.value=v;}
}
const vars={EnemyDefinitions:new V([{Id:'enemy_goblin',CamProfile:'Normal'},
  {Id:'enemy_major',CamProfile:'Major'},{Id:'enemy_special',CamProfile:'Boss'}]),
  LevelMapOrder:new V(['a','b','c']),LevelProgression:new V([
    {BossDefeated:false},{BossDefeated:true},{BossDefeated:false}]),
  AdventureTestMaps:new V([
    {MapId:'a',BossId:'boss_a',BossX:4,BossY:5},
    {MapId:'b',BossId:'boss_b',BossX:1,BossY:2},
    {MapId:'c',BossId:'boss_c',BossX:3,BossY:4}]),
  DefeatedEnemies:new V(['a|4|5','a|2|3','b|1|2'])};
const game={getVariables:()=>({get:k=>vars[k]})};
assert.equal(VaultarisEncounters.isBoss(game,'boss_a'),true);
assert.equal(VaultarisEncounters.isBoss(game,'enemy_special'),true);
assert.equal(VaultarisEncounters.isBoss(game,'enemy_major'),false);
assert.equal(VaultarisEncounters.isBoss(game,'enemy_goblin'),false);
assert.deepEqual(VaultarisEncounters.repairBossReturns(game),['a|4|5']);
assert.deepEqual(vars.DefeatedEnemies.value,['a|2|3','b|1|2']);
assert.deepEqual(VaultarisEncounters.repairBossReturns(game),[]);
console.log('Boss classification and inconsistent save repair passed.');
