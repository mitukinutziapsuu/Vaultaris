const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const ctx={gdjs:{projectData:{variables:[{name:'EnemyDefinitions',children:[]}]}}};
vm.createContext(ctx);
for(const f of ['vaultaris-water-kits.js','vaultaris-water-behaviors.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx);
const api=ctx.VaultarisWaterBehaviors,kits=ctx.VaultarisWaterKits;
assert.equal(Object.keys(kits).length,30);
for(const [id,k] of Object.entries(kits)){
  assert.ok(api.row(id),id);
  assert.equal(api.view(id,[],4).mechanics.length,0,id);
  for(const kind of ['spot','routine','tell','release']){
    const v=api.view(id,[api.key(id,kind)],4);
    assert.equal(v.behaviors.length,1,id+' '+kind);
    assert.equal(v.mechanics.length,1,id+' '+kind);
    assert.ok(v.behaviors[0].includes(':'),id+' '+kind);
  }
  assert.equal(api.view(id,[api.key(id,'cancel')],4).mechanics.length,k.cancel?1:0,id);
}
assert.match(api.entry('enemy_saltfinskipper','tell',4)[1],/forward/);
assert.match(api.entry('enemy_saltfinskipper','release',4)[1],/away up to 2/);
console.log('All 30 Water Deck entries, discovery gates and charged rules passed');
