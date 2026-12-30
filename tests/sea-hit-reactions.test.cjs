const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),z=require('node:zlib');
require('../vaultaris-sea-animation-manifest.js');
const ids=Object.keys(VaultarisSeaAnimationManifest);
assert.equal(ids.length,40);
for(const id of ids){
  const png=fs.readFileSync(path.join(__dirname,'..','assets','SeaHits',id+'.png'));
  assert.equal(png.readUInt32BE(16),1024,id);assert.equal(png.readUInt32BE(20),128,id);
  assert.equal(png[24],8);assert.equal(png[25],6);
  const parts=[];
  for(let i=8;i<png.length;){const n=png.readUInt32BE(i);
    if(png.toString('ascii',i+4,i+8)==='IDAT')parts.push(png.subarray(i+8,i+8+n));i+=n+12;}
  const raw=z.inflateSync(Buffer.concat(parts)),frames=Array.from({length:8},()=>Buffer.alloc(128*128*4));
  let transparent=0,visible=0;
  for(let y=0;y<128;y++){
    const row=y*(1024*4+1);assert.equal(raw[row],0);
    for(let f=0;f<8;f++){
      raw.copy(frames[f],y*128*4,row+1+f*128*4,row+1+(f+1)*128*4);
      for(let x=0;x<128;x++)frames[f][(y*128+x)*4+3]?visible++:transparent++;
    }
  }
  assert(visible&&transparent,id+' must contain art and transparency');
  assert(new Set(frames.map(b=>b.toString('base64'))).size>=5,id+' needs distinct poses');
}
console.log('Verified eight transparent hit frames for '+ids.length+' enemies.');
