const assert = require('node:assert/strict');
const fs = require('node:fs');
require('../vaultaris-water-behaviors.js');
const api = globalThis.VaultarisWaterBehaviors;
const data = JSON.parse(fs.readFileSync(require.resolve('../data.js'),'utf8').match(/gdjs.projectData = (.*);/)[1]);
let defs;
function find(o) {
  if (!o || typeof o !== 'object' || defs) return;
  if (o.name === 'EnemyDefinitions' && o.children) { defs=o.children; return; }
  for (const v of Object.values(o)) find(v);
}
find(data);
const ids=defs.map(c=>Object.fromEntries(c.children.map(v=>[v.name,v.value])))
  .filter(d=>d.Id?.startsWith('enemy_') && d.KitTrigger).map(d=>d.Id);
assert.equal(ids.length,30);
for (const id of ids) {
  assert.ok(api.row(id),id);
  assert.deepEqual(api.view(id,[],4),{behaviors:[],mechanics:[]});
  for (const kind of api.kinds) {
    const view=api.view(id,[api.key(id,kind)],4);
    assert.equal(view.behaviors.length,1,id+' '+kind);
    assert.equal(view.mechanics.length,1,id+' '+kind);
    assert.ok(!api.view(id,[api.key(ids.find(x=>x!==id),kind)],4).mechanics.length);
  }
}
console.log('30 Water Deck enemies: independent discovery gates passed');
