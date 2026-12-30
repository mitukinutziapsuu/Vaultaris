/* Build eight settling poses for each attack family from approved sea sprites.
 * Recoil decays with a small overshoot. No damage or targeting effects are drawn.
 */
const fs=require('node:fs'),path=require('node:path');
const {readPng,writePng,kinds}=require('./build-sea-hit-reactions.cjs');
require('./vaultaris-sea-animation-manifest.js');
const forms={
  shell:[.05,.06,.30,1],heavy:[.07,.08,.25,1],clam:[.04,.12,.25,1],
  urchin:[.04,.10,.15,.8],crab:[.08,.10,.45,1],shrimp:[.10,.13,.65,.8],
  fish:[.12,.05,1,.5],eel:[.10,.06,1.5,.5],snake:[.12,.06,1.5,.5],
  ray:[.06,.18,.9,.5],fan:[.07,.19,.65,1],horse:[.08,.08,.5,.9],
  squid:[.09,.15,.9,.6],octopus:[.09,.17,1,.6],jelly:[.05,.19,.3,.5],
  lure:[.09,.07,.7,.6],ball:[.09,.14,.3,.5],whale:[.06,.09,.7,.5]
};
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
function build(id){
  const spec=forms[kinds[id.slice(4)]];if(!spec)throw Error(id);
  const [reach,spread,flex,pivot]=spec,src=readPng(fs.readFileSync(path.join(__dirname,'assets','SeaApproved',id+'.png')));
  const size=128,w=1024,h=384,out=Buffer.alloc(w*h*4);
  let l=128,r=0,t=128,b=0;
  for(let y=0;y<size;y++)for(let x=0;x<size;x++)if(src.data[(y*src.w+x)*4+3]>16){
    l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y);
  }
  if(l>r)throw Error('Empty '+id);
  const bw=r-l+1,bh=b-t+1,cx=(l+r)/2,cy=t+bh*pivot;
  const seed=[...id].reduce((a,c)=>a+c.charCodeAt(0),0);
  // Follow-through, release, then a small counter-swing into readiness.
  const settle=[1,.83,.55,.24,-.20,-.12,-.04,0];
  for(let row=0;row<3;row++)for(let f=0;f<8;f++){
    const p=settle[f]*[.8,1,1.25][row];
    for(let y=0;y<size;y++)for(let x=0;x<size;x++){
      const sy=cy+(y-cy)/(1-spread*p*.65),v=clamp((b-sy)/bh,0,1);
      const dx=reach*bw*p*(.30+.70*Math.sin(v*Math.PI));
      const u=x-dx,tail=clamp((cx-u)/(bw*.5),0,1);
      const sx=cx+(u-cx)/(1+.04*p)-Math.sin(v*6+seed%3)*flex*bw*.06*p*tail;
      const ix=Math.round(sx),iy=Math.round(sy);
      if(ix<0||ix>=size||iy<0||iy>=size)continue;
      const a=(iy*src.w+ix)*4,d=((row*size+y)*w+f*size+x)*4;
      src.data.copy(out,d,a,a+4);
    }
  }
  return writePng(w,h,out);
}
const out=path.join(__dirname,'assets','SeaRecoveries');fs.mkdirSync(out,{recursive:true});
for(const id of Object.keys(VaultarisSeaAnimationManifest))fs.writeFileSync(path.join(out,id+'.png'),build(id));
console.log('Built 40 recovery sheets with three settling variants each.');
