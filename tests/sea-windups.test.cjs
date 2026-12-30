const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {readPng}=require('../build-sea-hit-reactions.cjs');
require('../vaultaris-sea-animation-manifest.js');
require('../vaultaris-sea-windups.js');
for(const [id,entry] of Object.entries(VaultarisSeaAnimationManifest)){
  const {w,h,data}=readPng(fs.readFileSync(path.join(__dirname,'..','assets','SeaWindups',id+'.png')));
  assert.equal(w,1024,id);assert.equal(h,384,id);
  const poses=[];
  for(let row=0;row<3;row++){
    const frames=Array.from({length:8},()=>Buffer.alloc(128*128*4));
    for(let y=0;y<128;y++)for(let f=0;f<8;f++)
      data.copy(frames[f],y*128*4,((row*128+y)*w+f*128)*4,((row*128+y)*w+(f+1)*128)*4);
    assert(frames[0].some((v,i)=>i%4===3&&v>0),id+' empty');
    assert(new Set(frames.map(b=>b.toString('base64'))).size>=6,id+' missing charge poses');
    poses.push(frames[7].toString('base64'));
  }
  assert.equal(new Set(poses).size,3,id+' charge variants');
  for(const [skill,role] of Object.entries(entry.actions))
    assert.equal(VaultarisSeaWindups.row(id,skill),role===3||role===7?0:role===5?2:1);
}
assert.equal(VaultarisSeaWindups.frame(500,300,true),2);
assert.equal(VaultarisSeaWindups.frame(0,300,false),2);
assert.equal(VaultarisSeaWindups.frame(300,300,false),7);
console.log('Verified three eight-frame windups for 40 enemies.');
