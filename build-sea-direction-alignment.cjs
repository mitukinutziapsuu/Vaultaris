// Measure the drawn bounds of locomotion sheets against the approved idle art.
// The source sheets remain untouched. Run after replacing either set of art.
const fs=require('node:fs'),path=require('node:path');
const {readPng}=require('./build-sea-hit-reactions.cjs');
const root=__dirname;
function bounds(p,frames,row){
  let l=128,r=-1,t=128,b=-1;
  for(let f=0;f<frames;f++)for(let y=0;y<128;y++)for(let x=0;x<128;x++){
    if(p.data[((row*128+y)*p.w+f*128+x)*4+3]<=32)continue;
    l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y);
  }
  if(r<l)throw Error('Empty animation row '+row);
  return {w:r-l+1,h:b-t+1,c:(l+r)/2,b};
}
const result={};
for(const file of fs.readdirSync(path.join(root,'assets','SeaDirections')).filter(f=>f.endsWith('.png'))){
  const id=file.slice(0,-4);
  const idle=bounds(readPng(fs.readFileSync(path.join(root,'assets','SeaApproved',file))),1,0);
  const dir=readPng(fs.readFileSync(path.join(root,'assets','SeaDirections',file)));
  result[id]=Array.from({length:4},(_,row)=>{
    const d=bounds(dir,6,row);
    const scale=Math.min(1.12,idle.w*1.20/d.w,idle.h*1.12/d.h);
    return {scale,dx:(idle.c-64)-scale*(d.c-64),dy:(idle.b-128)-scale*(d.b-128)};
  });
}
fs.writeFileSync(path.join(root,'vaultaris-sea-direction-alignment.js'),
  'globalThis.VaultarisSeaDirectionAlignment='+JSON.stringify(result)+';\n');
console.log('Aligned '+Object.keys(result).length+' directional sheets.');
