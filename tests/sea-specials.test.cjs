const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {readPng}=require('../build-sea-hit-reactions.cjs');
require('../vaultaris-sea-animation-manifest.js');
require('../vaultaris-sea-specials.js');
for(const [id,entry] of Object.entries(VaultarisSeaAnimationManifest)){
  const {w,h,data}=readPng(fs.readFileSync(path.join(__dirname,'..','assets','SeaSpecials',id+'.png')));
  assert.equal(w,1536,id);assert.equal(h,256,id);
  const variants=[];
  for(let row=0;row<2;row++){
    const frames=Array.from({length:12},()=>Buffer.alloc(128*128*4));
    for(let y=0;y<128;y++)for(let f=0;f<12;f++)
      data.copy(frames[f],y*128*4,((row*128+y)*w+f*128)*4,((row*128+y)*w+(f+1)*128)*4);
    assert(new Set(frames.map(b=>b.toString('base64'))).size>=9,id+' missing special poses');
    assert(frames[3].some((v,i)=>i%4===3&&v>0),id+' empty strike');
    variants.push(frames[3].toString('base64'));
  }
  assert.notEqual(variants[0],variants[1],id+' identical variants');
  for(const [skill,role] of Object.entries(entry.actions))
    assert.equal(VaultarisSeaSpecials.row(id,skill),role===3?0:role===7?1:-1);
}
assert.equal(VaultarisSeaSpecials.frame(0),0);
assert.equal(VaultarisSeaSpecials.frame(500),11);
console.log('Verified two twelve-frame special variants for 40 enemies.');
