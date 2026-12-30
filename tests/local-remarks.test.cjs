const assert=require('node:assert/strict');
require('../vaultaris-story.js');
require('../vaultaris-resident-dialogue.js');
require('../vaultaris-local-remarks.js');
require('../vaultaris-crowd.js');
let count=0;
for(const [map,lines] of Object.entries(VaultarisLocalRemarks)){
  assert.ok(VaultarisResidentDialogue[map],map);
  assert.equal(lines.length,6,map);
  assert.equal(new Set(lines).size,lines.length,map);
  const npc=VaultarisCrowd.forMap(map).find(n=>n.roaming);
  assert.ok(npc,map);
  assert.equal(VaultarisCrowd.remark(npc,0),null);
  const heard=Array.from({length:6},(_,i)=>VaultarisCrowd.remark(npc,i+1));
  assert.equal(new Set(heard).size,6,map);
  assert.equal(VaultarisCrowd.remark(npc,7),heard[0]);
  assert.equal(VaultarisCrowd.remark({mapId:map,roaming:false},1),null);
  count+=lines.length;
}
assert.equal(Object.keys(VaultarisLocalRemarks).length,20);
console.log('Verified '+count+' follow-up remarks across 20 maps.');
