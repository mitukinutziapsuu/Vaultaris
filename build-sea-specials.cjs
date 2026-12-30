/* Build signature special attacks from the approved sea sprites.
 * Boss motifs are attached to the body; committed cells still define damage.
 */
const fs=require('node:fs'),path=require('node:path');
const {readPng,writePng,kinds}=require('./build-sea-hit-reactions.cjs');
require('./vaultaris-sea-animation-manifest.js');
const bosses={
  octopus:'spiral',cathedral:'window',admiral:'banner',bellhermit:'bell',
  diver:'pressure',voltqueen:'lightning',leviathan:'fault',goldangler:'lure',
  abysswhale:'breath',octopusfinal:'parting'
};
const forms={
  shell:'bell',heavy:'fault',clam:'window',urchin:'pressure',crab:'banner',
  shrimp:'lightning',fish:'breath',eel:'spiral',snake:'spiral',ray:'breath',
  fan:'window',horse:'banner',squid:'lightning',octopus:'spiral',jelly:'pressure',
  lure:'lure',ball:'bell',whale:'breath'
};
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
function build(id){
  const kind=kinds[id.slice(4)],motif=bosses[id.slice(4)]||forms[kind];
  if(!motif)throw Error('Missing '+id);
  const src=readPng(fs.readFileSync(path.join(__dirname,'assets','SeaApproved',id+'.png')));
  const size=128,n=12,w=size*n,h=size*2,out=Buffer.alloc(w*h*4);
  let l=128,r=0,t=128,b=0;
  for(let y=0;y<size;y++)for(let x=0;x<size;x++)if(src.data[(y*src.w+x)*4+3]>16){
    l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y);
  }
  if(l>r)throw Error('Empty '+id);
  const bw=r-l+1,bh=b-t+1,cx=(l+r)/2,cy=(t+b)/2;
  const beat=[0,.12,.52,1,.94,.80,.63,.45,.28,.14,.05,0];
  const palette={
    spiral:[102,213,224],window:[228,145,195],banner:[239,183,91],bell:[240,206,126],
    pressure:[116,198,233],lightning:[132,211,255],fault:[209,159,116],
    lure:[255,210,100],breath:[128,219,207],parting:[167,216,220]
  };
  const col=palette[motif],seed=[...id].reduce((a,c)=>a+c.charCodeAt(0),0);
  for(let row=0;row<2;row++)for(let f=0;f<n;f++){
    const p=beat[f],q=p*(row?1:.75),a=(motif==='fault'?.11:motif==='spiral'?.13:.08)*q;
    for(let y=0;y<size;y++)for(let x=0;x<size;x++){
      const sy=cy+(y-cy)/(1-.12*q),v=clamp((sy-t)/bh,0,1);
      const wave=motif==='spiral'||motif==='parting'||motif==='breath'
        ?Math.sin(v*8+f*.55)*bw*a*.45:0;
      const sx=cx+(x-cx-bw*a*Math.sin(p*Math.PI*.8)+wave)/(1+.07*q);
      const ix=Math.round(sx),iy=Math.round(sy);
      if(ix<0||ix>=size||iy<0||iy>=size)continue;
      const from=(iy*src.w+ix)*4,to=((row*size+y)*w+f*size+x)*4;
      if(!src.data[from+3])continue;
      src.data.copy(out,to,from,from+4);
      const u=clamp((ix-l)/bw,0,1);
      let band;
      if(motif==='window'||motif==='bell'||motif==='pressure')
        band=Math.abs(Math.hypot((u-.5)*1.6,(v-.5)*1.6)-p*.55);
      else if(motif==='lightning'||motif==='fault')
        band=Math.abs(u-(.35+p*.5+Math.sin(v*22+seed)*.08));
      else band=Math.abs(u-(.25+p*.65));
      const glow=q*Math.max(0,1-band/.20)*(motif==='parting'?.3:.55);
      for(let k=0;k<3;k++)out[to+k]=Math.round(out[to+k]*(1-glow)+col[k]*glow);
    }
    // Small, fading signature accents stay within the token's sprite bounds.
    function dot(x,y,alpha){
      x=Math.round(x);y=Math.round(y);if(x<0||y<0||x>=size||y>=size)return;
      const d=((row*size+y)*w+f*size+x)*4;
      if(out[d+3]>180)return;
      out[d]=col[0];out[d+1]=col[1];out[d+2]=col[2];out[d+3]=Math.max(out[d+3],alpha);
    }
    if(p>.05){
      const rad=3+p*(Math.min(13,bw*.20)),alpha=Math.round(155*p*(motif==='parting'?.55:1));
      for(let j=0;j<48;j++){
        const ang=j/48*Math.PI*2;
        let x,y,show=true;
        if(motif==='lightning'||motif==='fault'){
          x=cx+(j/48-.3)*rad*2;y=cy+Math.sin(j*1.4+seed)*rad*.35;
          show=j%5!==0;
        }else if(motif==='banner'||motif==='breath'||motif==='lure'){
          x=cx+rad*Math.cos(ang)*1.2;y=cy+rad*Math.sin(ang)*.65;
          show=Math.cos(ang)>.1&&j%3!==0;
        }else{
          const spiral=motif==='spiral'||motif==='parting';
          const rr=spiral?rad*(.3+.7*j/48):rad;
          x=cx+Math.cos(ang+f*.12)*rr;y=cy+Math.sin(ang+f*.12)*rr*.75;
          show=j%4!==0;
        }
        if(show)dot(x,y,alpha);
      }
    }
  }
  return writePng(w,h,out);
}
const out=path.join(__dirname,'assets','SeaSpecials');fs.mkdirSync(out,{recursive:true});
for(const id of Object.keys(VaultarisSeaAnimationManifest))fs.writeFileSync(path.join(out,id+'.png'),build(id));
console.log('Built 40 special sheets with 12-frame power and signature sequences.');
