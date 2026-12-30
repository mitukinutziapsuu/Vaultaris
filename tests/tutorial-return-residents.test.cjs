const assert=require('node:assert/strict');
require('../vaultaris-story.js');
require('../vaultaris-resident-dialogue.js');
require('../vaultaris-crowd.js');
require('../vaultaris-encounters.js');
require('../vaultaris-map-return.js');
const maps=[...Array.from({length:10},(_,i)=>'map_8e_'+String(i+1).padStart(2,'0')),
  'level_11_tutorial',...Array.from({length:9},(_,i)=>'waterdeck_'+(i+12))];
let count=0;
for(const map of maps){
  const locals=VaultarisResidentDialogue[map];
  assert.ok(locals.length>=14,map+' needs enough local voices');
  assert.equal(new Set(locals.map(x=>x[0])).size,locals.length,map+' duplicate names');
  const npcs=VaultarisCrowd.forMap(map);
  assert.ok(npcs.length>=7&&npcs.length<=14);
  assert.equal(new Set(npcs.map(n=>n.name)).size,npcs.length);
  assert.equal(VaultarisCrowd.forMap(map),npcs);
  for(const npc of npcs)assert.ok(npc.animation&&npc.repeat.length);
  count+=locals.length;
}
assert.equal(VaultarisEncounters.choose([{r:0},{r:2},{r:1}],x=>x.r,()=>0).r,2);
assert.equal(VaultarisEncounters.choose([{r:1,n:1},{r:1,n:2}],x=>x.r,()=>.9).n,2);
assert.equal(VaultarisEncounters.detects({type:'line',range:4},3,0,1,0,()=>true),true);
assert.equal(VaultarisEncounters.detects({type:'line',range:4},3,0,1,0,()=>false),false);
assert.equal(VaultarisEncounters.detects({type:'adjacentFacing'},1,1,1,0,()=>true),true);
class Var{
  constructor(){this.value='';}
  getAsString(){return String(this.value);}
  getAsBoolean(){return !!this.value;}
  setBoolean(v){this.value=v;}
  setString(v){this.value=v;}
}
const vars=()=>{const m=new Map();return {get(k){if(!m.has(k))m.set(k,new Var());return m.get(k);}};};
const g=vars(),s=vars(),scene={getVariables:()=>s,getGame:()=>({getVariables:()=>g})};
s.get('AdvMapLoaded').setBoolean(true);
g.get('AdvMapId').setString('new');s.get('AdvLoadedMapId').setString('new');
g.get('SnapMapId').setString('old');g.get('EncounterActive').setBoolean(true);
g.get('EncounterResult').setString('victory');
assert.equal(VaultarisMapReturn.ready(scene),false);
assert.equal(g.get('EncounterActive').getAsBoolean(),false);
assert.equal(g.get('EncounterResult').getAsString(),'');
console.log('Verified '+count+' regional NPC lines, encounter priority and stale map return.');
