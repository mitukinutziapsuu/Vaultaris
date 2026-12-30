const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..');
vm.runInThisContext(fs.readFileSync(path.join(root,'vaultaris-sea-approved-frames.js'),'utf8'));
vm.runInThisContext(fs.readFileSync(path.join(root,'vaultaris-sea-directions.js'),'utf8'));
const ids=globalThis.VaultarisSeaApprovedIds, D=globalThis.VaultarisSeaDirections;
assert.equal(ids.size,40);
assert.deepEqual(D.rows,{front:0,back:1,left:2,right:3});
assert.equal(D.frame(0),0);
assert.equal(D.frame(55),1);
assert.equal(D.frame(330),0);
for(const id of ids){
  const png=fs.readFileSync(path.join(root,'assets','SeaDirections',id+'.png'));
  assert.equal(png.readUInt32BE(16),768,id);
  assert.equal(png.readUInt32BE(20),512,id);
  assert.equal(png[25],6,id+' must be RGBA');
}
console.log('Directional sheets, dimensions and 330 ms loop verified for '+ids.size+' creatures.');
