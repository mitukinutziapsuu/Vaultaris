const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
require('../vaultaris-sea-animation-manifest.js');
const A=require('../vaultaris-sea-attacks.js');
const entries=Object.entries(globalThis.VaultarisSeaAnimationManifest);
assert.equal(entries.length,40);
for(const [id,entry] of entries){
  const png=fs.readFileSync(path.join(__dirname,'..','assets','SeaAttacks',id+'.png'));
  assert.equal(png.readUInt32BE(16),1024,id);
  assert.equal(png.readUInt32BE(20),384,id);
  assert.equal(png[25],6,id);
  for(const [name,n] of Object.entries(entry.actions)){
    if([3,4,5].includes(n))assert.equal(A.row(id,name),n-3,id+' '+name);
    else assert.equal(A.row(id,name),-1,id+' '+name);
  }
}
assert.equal(A.frame(0),0);
assert.equal(A.frame(66),3);
assert.equal(A.frame(1000),7);
console.log('Attack sheets and skill mappings verified for '+entries.length+' creatures.');
