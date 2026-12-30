const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {readPng}=require('../build-sea-hit-reactions.cjs');
require('../vaultaris-sea-animation-manifest.js');
const ids=Object.keys(VaultarisSeaAnimationManifest);
for(const id of ids){
  const {w,h,data}=readPng(fs.readFileSync(path.join(__dirname,'..','assets','SeaDeflects',id+'.png')));
  assert.equal(w,1024,id);assert.equal(h,128,id);
  const frames=Array.from({length:8},()=>Buffer.alloc(128*128*4));
  for(let y=0;y<h;y++)for(let f=0;f<8;f++)
    data.copy(frames[f],y*128*4,(y*w+f*128)*4,(y*w+(f+1)*128)*4);
  assert(new Set(frames.map(b=>b.toString('base64'))).size>=6,id+' lacks motion');
  let clear=0,solid=0;
  for(let i=3;i<frames[0].length;i+=4)frames[0][i]?solid++:clear++;
  assert(clear&&solid,id+' must be transparent');
  assert(frames[0].some((v,i)=>i%4===3&&v>0&&v<255),id+' missing impact glint');
}
console.log('Verified eight transparent deflect frames for '+ids.length+' enemies.');
