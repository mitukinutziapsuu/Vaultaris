const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {readPng,kinds}=require('../build-sea-hit-reactions.cjs');
require('../vaultaris-sea-animation-manifest.js');
const ids=Object.keys(VaultarisSeaAnimationManifest);
for(const id of ids){
  assert(kinds[id.slice(4)],'Missing anatomy '+id);
  const {w,h,data}=readPng(fs.readFileSync(path.join(__dirname,'..','assets','SeaDeaths',id+'.png')));
  assert.equal(w,1536,id);assert.equal(h,128,id);
  const frames=Array.from({length:12},()=>Buffer.alloc(128*128*4));
  for(let y=0;y<h;y++)for(let f=0;f<12;f++)
    data.copy(frames[f],y*128*4,(y*w+f*128)*4,(y*w+(f+1)*128)*4);
  const count=b=>{let n=0;for(let i=3;i<b.length;i+=4)if(b[i])n++;return n;};
  assert(count(frames[0])>0,id+' empty start');
  assert.equal(count(frames[11]),0,id+' must disappear');
  assert(new Set(frames.map(b=>b.toString('base64'))).size>=8,id+' insufficient poses');
}
console.log('Verified twelve-frame defeat sequences for '+ids.length+' enemies.');
