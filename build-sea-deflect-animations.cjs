/* Build transparent deflect sequences from approved sea sprites.
 * Guard posture and recoil vary by anatomy. Sparks are drawn at the impact edge.
 */
const fs=require('node:fs'),path=require('node:path');
const {readPng,writePng,kinds}=require('./build-sea-hit-reactions.cjs');
require('./vaultaris-sea-animation-manifest.js');
const guards={
  shell:[.08,.12,.25,1],heavy:[.07,.09,.18,1],clam:[.06,.16,.25,1],
  urchin:[.04,.09,.15,.85],crab:[.10,.13,.35,1],shrimp:[.12,.10,.7,.8],
  fish:[.12,.06,1,.5],eel:[.11,.06,1.4,.5],snake:[.11,.06,1.3,.5],
  ray:[.09,.22,.8,.5],fan:[.08,.18,.7,1],horse:[.10,.10,.4,.9],
  squid:[.11,.18,1,.6],octopus:[.10,.17,1,.6],jelly:[.07,.22,.35,.5],
  lure:[.11,.08,.7,.6],ball:[.08,.15,.3,.5],whale:[.09,.08,.65,.5]
};
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
function build(id){
  const kind=kinds[id.slice(4)],g=guards[kind];if(!g)throw Error(id);
  const src=readPng(fs.readFileSync(path.join(__dirname,'assets','SeaApproved',id+'.png')));
  const size=128,n=8,w=n*size,out=Buffer.alloc(w*size*4);
  let l=128,r=0,t=128,b=0;
  for(let y=0;y<size;y++)for(let x=0;x<size;x++)if(src.data[(y*src.w+x)*4+3]>16){
    l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y);
  }
  const bw=r-l+1,bh=b-t+1,cx=(l+r)/2,cy=t+bh*g[3];
  const seed=[...id].reduce((a,c)=>a+c.charCodeAt(0),0),beats=[.38,.88,1,.74,.46,.19,-.11,0];
  const [recoil,guard,flex]=g;
  for(let f=0;f<n;f++){
    const p=beats[f];
    for(let y=0;y<size;y++)for(let x=0;x<size;x++){
      const sy=cy+(y-cy)/(1-guard*p),v=clamp((b-sy)/bh,0,1);
      const bend=-bw*recoil*p*(.35+.65*v);
      const u=x-bend,tail=clamp((cx-u)/(bw*.5),0,1);
      const sx=cx+(u-cx)/(1+.05*p)+flex*bw*.065*p*tail*tail*Math.sin(v*Math.PI);
      const ix=Math.round(sx),iy=Math.round(sy);
      if(ix<0||ix>=size||iy<0||iy>=size)continue;
      const a=(iy*src.w+ix)*4,d=(y*w+f*size+x)*4;
      src.data.copy(out,d,a,a+4);
    }
    function pixel(x,y,color,alpha){
      x=Math.round(x);y=Math.round(y);if(x<0||x>=size||y<0||y>=size)return;
      const d=(y*w+f*size+x)*4;
      out[d]=color[0];out[d+1]=color[1];out[d+2]=color[2];out[d+3]=alpha;
    }
    function line(x,y,ex,ey,color,alpha){
      const steps=Math.max(1,Math.ceil(Math.max(Math.abs(ex-x),Math.abs(ey-y))));
      for(let j=0;j<=steps;j++)pixel(x+(ex-x)*j/steps,y+(ey-y)*j/steps,color,alpha);
    }
    const life=[.85,1,.9,.72,.53,.34,.16,0][f],cxp=Math.min(118,r+1),cyp=t+bh*.48;
    if(life>0){
      const alpha=Math.round(255*life),gold=[255,219,139],white=[220,250,255],blue=[88,193,218];
      // A short curved glint at contact and three outward flying chips.
      const arcX=cxp+2+f*.65,rad=4+f*.9;
      for(let j=-3;j<=3;j++){
        const xx=arcX-Math.abs(j)*.65,yy=cyp+j*rad/3;
        pixel(xx,yy,Math.abs(j)<2?white:blue,alpha);
        if(Math.abs(j)<2)pixel(xx+1,yy,white,alpha);
      }
      if(f<3){
        const a=Math.round(alpha*(1-f*.18));
        line(arcX-2,cyp,arcX+3,cyp,white,a);
        line(arcX,cyp-2,arcX,cyp+2,gold,a);
      }
      for(let j=0;j<4;j++){
        const dir=[-.95,-.42,.35,.85][j],distance=(f+1)*(1.1+(j%2)*.55);
        const x=cxp+distance*.9,y=cyp+dir*distance*1.35;
        line(x,y,x+1.5*life,y+dir*2*life,j%2?gold:white,alpha);
      }
    }
  }
  return writePng(w,size,out);
}
const out=path.join(__dirname,'assets','SeaDeflects');fs.mkdirSync(out,{recursive:true});
for(const id of Object.keys(VaultarisSeaAnimationManifest))fs.writeFileSync(path.join(out,id+'.png'),build(id));
console.log('Built 40 transparent deflect sequences.');
