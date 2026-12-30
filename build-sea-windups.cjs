/* Build windup poses for primary, secondary and special sea attacks.
 * Poses are sampled from approved sprites. The charged region follows anatomy.
 */
const fs=require('node:fs'),path=require('node:path');
const {readPng,writePng,kinds}=require('./build-sea-hit-reactions.cjs');
require('./vaultaris-sea-animation-manifest.js');
const poses={
  shell:['brace',.09,.18,.75],heavy:['brace',.08,.12,.85],clam:['brace',.08,.25,.95],
  urchin:['spread',.04,.25,.8],crab:['brace',.10,.16,.85],shrimp:['coil',.12,.19,.65],
  fish:['coil',.15,.10,.55],eel:['coil',.12,.17,.55],snake:['coil',.14,.18,.55],
  ray:['spread',.08,.25,.5],fan:['spread',.08,.26,.9],horse:['coil',.10,.14,.9],
  squid:['gather',.12,.22,.65],octopus:['gather',.11,.25,.65],jelly:['gather',.07,.27,.5],
  lure:['gather',.11,.16,.65],ball:['coil',.12,.2,.5],whale:['gather',.08,.13,.5]
};
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
function build(id){
  const spec=poses[kinds[id.slice(4)]];if(!spec)throw Error('Missing '+id);
  const [mode,lean,expand,pivot]=spec;
  const src=readPng(fs.readFileSync(path.join(__dirname,'assets','SeaApproved',id+'.png')));
  const size=128,w=size*8,h=size*3,out=Buffer.alloc(w*h*4);
  let l=128,r=0,t=128,b=0;
  for(let y=0;y<size;y++)for(let x=0;x<size;x++)if(src.data[(y*src.w+x)*4+3]>16){
    l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y);
  }
  if(l>r)throw Error('Empty '+id);
  const bw=r-l+1,bh=b-t+1,cx=(l+r)/2,cy=t+bh*pivot;
  const seed=[...id].reduce((a,c)=>a+c.charCodeAt(0),0);
  for(let row=0;row<3;row++)for(let f=0;f<8;f++){
    const p=f/7,q=p*p*(3-2*p),power=[.8,1,1.35][row];
    for(let y=0;y<size;y++)for(let x=0;x<size;x++){
      let sy=cy+(y-cy)/(1+expand*q*power);
      const v=clamp((sy-t)/bh,0,1),u=clamp((x-l)/bw,0,1);
      const lift=mode==='brace'?.35:mode==='spread'?.7:1;
      let sx=x+lean*bw*q*power*(.4+lift*Math.sin(v*Math.PI));
      if(mode==='coil')sx+=Math.sin(v*7+seed%4)*bw*.09*q*power;
      if(mode==='gather')sx+=Math.sin(v*5)*bw*.05*q*power;
      sx=cx+(sx-cx)/(1-.08*q*power);
      const ix=Math.round(sx),iy=Math.round(sy);
      if(ix<0||ix>=size||iy<0||iy>=size)continue;
      const from=(iy*src.w+ix)*4,to=((row*size+y)*w+f*size+x)*4;
      if(!src.data[from+3])continue;
      src.data.copy(out,to,from,from+4);
      // A pulsing highlight travels across the charged part of the silhouette.
      const band=mode==='spread'?Math.abs(v-.35):mode==='brace'?Math.abs(u-.72):Math.abs(u-(.35+.45*p));
      const glow=q*Math.max(0,1-band/.18)*(.35+row*.17);
      if(glow>0){
        out[to]=Math.min(255,out[to]+Math.round(32*glow));
        out[to+1]=Math.min(255,out[to+1]+Math.round(52*glow));
        out[to+2]=Math.min(255,out[to+2]+Math.round(48*glow));
      }
    }
  }
  return writePng(w,h,out);
}
const out=path.join(__dirname,'assets','SeaWindups');fs.mkdirSync(out,{recursive:true});
for(const id of Object.keys(VaultarisSeaAnimationManifest))fs.writeFileSync(path.join(out,id+'.png'),build(id));
console.log('Built 40 windup sheets with three charge poses each.');
