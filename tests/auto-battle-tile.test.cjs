const assert=require('node:assert/strict');
require('../vaultaris-encounters.js');
const e=VaultarisEncounters;
assert.equal(e.onEnemyTile(true,4,5,4,5),true);
assert.equal(e.onEnemyTile(true,4,5,5,5),false);
assert.equal(e.onEnemyTile(false,4,5,4,5),false);
for(const wins of [0,1,2]){
  assert.equal(e.allowEncounterPrompt(true,false,'map|4|5','',wins),true);
}
assert.equal(e.allowEncounterPrompt(true,false,'map|4|5','',3),false);
assert.equal(e.allowEncounterPrompt(true,false,'map|4|5','map|4|5',3),true);
assert.equal(e.allowEncounterPrompt(false,false,'map|4|5','',3),false);
assert.equal(e.allowEncounterPrompt(true,true,'map|4|5','',10),true);
console.log('Auto-battle tile and encounter eligibility passed.');
