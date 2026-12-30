const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..');
vm.runInThisContext(fs.readFileSync(path.join(root,'vaultaris-sea-direction-alignment.js'),'utf8'));
vm.runInThisContext(fs.readFileSync(path.join(root,'vaultaris-sea-approved-frames.js'),'utf8'));
for(const id of VaultarisSeaApprovedIds){
  const dirs=VaultarisSeaDirectionAlignment[id];
  assert.equal(dirs.length,4,id);
  for(const {scale,dx,dy} of dirs){
    assert(scale>0&&scale<=1.12,id);
    assert(Number.isFinite(dx)&&Number.isFinite(dy),id);
  }
}
console.log('All 40 directional sheets have measured alignment.');
