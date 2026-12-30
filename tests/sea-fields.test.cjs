const assert=require('node:assert/strict');
require('../vaultaris-sea-fields.js');require('../vaultaris-sea-boss-rules.js');
const F=VaultarisSeaFields;
const blocked=(x,y)=>x<0||y<0||x>=3||y>=3;
const c={ex:2,ey:1,hx:0,hy:1,cols:3,rows:3,blocked};
assert(F.condition('near',c));assert(F.condition('aligned',c));assert(F.condition('edge',c));
assert(!F.condition('adjacent',c));assert(!F.condition('far',c));
assert(F.placement(c));
assert.equal(F.placement({...c,blocked:(x,y)=>blocked(x,y)||(x===1)}),null);
assert.equal(Object.keys(F.fields).length,6);
function vars(initial={}){
  const data={...initial};
  return {data,get(k){return {
    getAsNumber:()=>Number(data[k]||0),getAsString:()=>String(data[k]||''),
    getAsBoolean:()=>!!data[k],toJSObject:()=>data[k]||[],
    setNumber:v=>data[k]=v,setString:v=>data[k]=v,setBoolean:v=>data[k]=v,fromJSObject:v=>data[k]=v
  }}};
}
const sv=vars({BattleState:'RevealIntents',WdLastKind:'release',EnemyAttackName:'Kelp Unfurl',BoardCols:3,BoardRows:3}),
  fv=vars({CombatId:'enemy_sea_seaweedmimic',GX:2,GY:1}),hv=vars({GX:0,GY:1}),
  tiles=Array.from({length:9},(_,i)=>vars({GX:i%3,GY:Math.floor(i/3),Blocked:false}));
const scene={getVariables:()=>sv,getObjects:n=>n==='Tile'?tiles.map(v=>({getVariables:()=>v})):
  [{getVariables:()=>n==='EnemyToken'?fv:hv}]};
assert(!F.resolve(scene),'No placement during planning');
sv.data.BattleState='AttackResolution';
assert(F.resolve(scene),'Field resolves after movement');
assert.equal(sv.data.WdProps.length,1);
assert.equal(tiles.filter(t=>t.data.Blocked).length,1);
assert(!F.resolve(scene),'Hidden field only once per encounter');
F.queueShield(scene);sv.data.BattleState='RevealIntents';F.beginMovement(scene);
assert.equal(fv.data.ShellHitsLeft,undefined);
sv.data.BattleState='PresMove';F.beginMovement(scene);assert.equal(fv.data.ShellHitsLeft,1);
F.queueShield(scene,true);F.queueDebuff(scene,'spd',[{X:0,Y:1}]);
globalThis.VaultarisBuffs={returnDebuff:()=>false};
sv.data.BattleState='AttackResolution';F.resolveEffects(scene);
assert.equal(fv.data.ShellHitsLeft,1);assert.equal(sv.data.PlayerSpdMod,-1);
F.endTurn(scene);assert.equal(fv.data.ShellHitsLeft,1);
sv.data.BattleState='TurnCleanup';F.endTurn(scene);assert.equal(fv.data.ShellHitsLeft,0);
for(const [mode,yes,no] of [
  ['still',{still:3},{still:2}],['near',{dist:1},{dist:2}],['edge',{hx:0,hy:1,cols:3,rows:3},{hx:1,hy:1,cols:3,rows:3}],
  ['blocked',{defends:1},{defends:0}],['retreat',{ret:2},{ret:1}],['adjacent',{dist:1},{dist:2}],
  ['guard',{defends:2},{defends:1}],['evaded',{evades:2},{evades:1}]
]){
  assert(VaultarisSeaBossRules.special(mode,yes),mode);
  assert(!VaultarisSeaBossRules.special(mode,no),mode);
}
console.log('Six field conditions, safe placement and eight boss hidden-condition rules verified.');
