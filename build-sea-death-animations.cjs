/* Build twelve-frame transparent defeat sequences from the approved sea sprites.
 * Shells split, fins fold, soft bodies sag, and lights extinguish as they sink.
 * Regenerate with node build-sea-death-animations.cjs.
 */
const fs=require('node:fs'),path=require('node:path');
const {readPng,writePng,kinds}=require('./build-sea-hit-reactions.cjs');
require('./vaultaris-sea-animation-manifest.js');
const modes={
  shell:['fracture',.12,.30,.85],heavy:['fracture',.18,.38,.75],
  clam:['fracture',.16,.32,.90],urchin:['fracture',.12,.30,.8],
  crab:['fracture',.15,.35,.85],shrimp:['fold',.38,.18,1],
  fish:['roll',.85,.08,1],eel:['coil',.45,.12,1.12],snake:['coil',.55,.10,1.1],
  ray:['fold',.22,.52,1.05],fan:['fold',.30,.48,.9],horse:['roll',.68,.15,1],
  jelly:['fade',.12,.45,.72],squid:['fold',.28,.36,.9],octopus:['fold',.24,.38,.88],
  lure:['fade',.36,.22,.95],ball:['roll',1.05,.22,1],whale:['roll',.32,.18,.82],
};
const clamp=x=>Math.max(0,Math.min(1,x));
function build(id){
  const kind=kinds[id.slice(4)],spec=modes[kind];if(!spec)throw Error('Missing '+id);
  const [mode,roll,fold,sinkRate]=spec;
  const src=readPng(fs.readFileSync(path.join(__dirname,'assets','SeaApproved',id+'.png')));
  const size=128,count=12,w=size*count,out=Buffer.alloc(w*size*4);
  let left=128,right=0,top=128,bottom=0;
  for(let y=0;y<size;y++)for(let x=0;x<size;x++)if(src.data[(y*src.w+x)*4+3]>16){
    left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);
  }
  if(left>right)throw Error('Empty sprite '+id);
  const bw=right-left+1,bh=bottom-top+1,cx=(left+right)/2,cy=(top+bottom)/2;
  const seed=[...id].reduce((a,c)=>a+c.charCodeAt(0),0),sign=seed%2?1:-1;
  const beats=[0,.03,.10,.19,.30,.42,.55,.68,.80,.89,.96,1];
  for(let f=0;f<count;f++){
    const p=beats[f],fall=clamp((p-.08)/.92),ease=fall*fall*(3-2*fall);
    const angle=sign*roll*ease,co=Math.cos(angle),si=Math.sin(angle);
    const sink=(bh+9)*Math.pow(fall,1.45)*sinkRate;
    const scaleY=1-fold*ease,scaleX=1+.10*ease;
    for(let y=0;y<size;y++)for(let x=0;x<size;x++){
      // Inverse-map each destination pixel into the original silhouette.
      let dx=x-cx,dy=y-cy-sink;
      let sx=cx+(dx*co+dy*si)/scaleX,sy=cy+(-dx*si+dy*co)/scaleY;
      const v=clamp((sy-top)/bh);
      if(mode==='coil')sx+=Math.sin(v*7+seed)*bw*.16*ease;
      if(mode==='fold')sy+=Math.abs((sx-cx)/bw)*bh*fold*ease;
      if(mode==='fracture'){
        const u=(sx-left)/bw;
        const crack=.48+.09*Math.sin(v*12+seed%4)+.04*Math.sin(v*27);
        const spread=bw*.15*clamp((p-.08)*2);
        sx+=u<crack?spread:-spread;
      }
      const ix=Math.round(sx),iy=Math.round(sy);
      if(ix<0||ix>=size||iy<0||iy>=size)continue;
      const from=(iy*src.w+ix)*4,to=(y*w+f*size+x)*4;
      if(!src.data[from+3])continue;
      // The waterline stays fixed as the body sinks beneath it.
      if(y>bottom+3)continue;
      src.data.copy(out,to,from,from+4);
      let opacity=1;
      if(mode==='fade')opacity=1-clamp((p-.15)/.78);
      else if(p>.76)opacity=1-clamp((p-.76)/.24);
      out[to+3]=Math.round(out[to+3]*opacity);
      if(mode==='fracture'&&p>.07){
        const v=clamp((iy-top)/bh),u=(ix-left)/bw;
        const crack=.48+.09*Math.sin(v*12+seed%4)+.04*Math.sin(v*27);
        if(Math.abs(u-crack)<.025&&v<clamp(p*4)){
          out[to]=24;out[to+1]=31;out[to+2]=45;
        }else if(Math.abs(u-crack-.035)<.018&&v<clamp(p*4)){
          out[to]=Math.min(255,out[to]+38);out[to+1]=Math.min(255,out[to+1]+30);
        }
      }
    }
    // Thin pixel ripples mark the sinking body without obscuring the sprite.
    if(p>.28&&p<1){
      const q=clamp((p-.28)/.72),rx=bw*(.26+.36*q),ry=2+3*q,yy=bottom+2;
      for(let y=Math.max(0,Math.floor(yy-ry));y<Math.min(size,Math.ceil(yy+ry+1));y++)
        for(let x=Math.max(0,Math.floor(cx-rx));x<Math.min(size,Math.ceil(cx+rx+1));x++){
          const d=((x-cx)/rx)**2+((y-yy)/ry)**2;
          if(d>.78&&d<1.10&&((x+y+seed)%5!==0)){
            const j=(y*w+f*size+x)*4;
            if(out[j+3]<90){out[j]=113;out[j+1]=182;out[j+2]=190;out[j+3]=Math.round(125*(1-q));}
          }
        }
    }
  }
  return writePng(w,size,out);
}
const out=path.join(__dirname,'assets','SeaDeaths');fs.mkdirSync(out,{recursive:true});
for(const id of Object.keys(VaultarisSeaAnimationManifest))fs.writeFileSync(path.join(out,id+'.png'),build(id));
console.log('Built 40 transparent defeat sequences.');
