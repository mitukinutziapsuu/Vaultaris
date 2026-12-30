/* Build transparent hit reactions from the approved idle silhouettes.
 * All coordinates are pixel sampled. Profiles bend different anatomical regions.
 * Run node build-sea-hit-reactions.cjs to regenerate the sheets.
 */
const fs=require('node:fs'),path=require('node:path'),z=require('node:zlib');
const root=__dirname;
require('./vaultaris-sea-animation-manifest.js');
const profiles={
  shell:[.055,.07,.9,.12,.18,1],fish:[.09,.035,.45,.35,1, .5],
  eel:[.07,.035,.35,.5,1.5,.5],jelly:[.04,.17,.6,.25,.25,.5],
  fan:[.065,.07,1.35,.12,.65,1],shrimp:[.075,.09,.7,.2,.9,.8],
  heavy:[.045,.055,.7,.1,.25,1],urchin:[.035,.09,.4,.35,.1,.8],
  ray:[.07,.08,.5,.45,1.1,.5],squid:[.08,.1,.65,.6,.9,.5],
  crab:[.055,.08,.55,.3,.7,1],horse:[.07,.06,1,.2,.5,1],
  clam:[.045,.10,.8,.1,.25,1],octopus:[.075,.11,.75,.7,1,.65],
  lure:[.075,.055,1.2,.3,.8,.6],ball:[.07,.14,.4,.4,.3,.5],
  snake:[.085,.04,.4,.65,1.4,.5],whale:[.05,.055,.4,.35,1,.5]
};
const kinds={
  coralhermit:'shell',ribboneel:'eel',glassjelly:'jelly',sawtoothreeffish:'fish',
  fancoralwalker:'fan',armoredshrimp:'shrimp',anchorsnail:'shell',lanternangler:'lure',
  seaweedmimic:'fan',spikedurchin:'urchin',flyingfish:'fish',spongegolem:'heavy',
  blueringsquid:'squid',sandray:'ray',ventcrab:'crab',shellbeetle:'shell',
  seahorseduelist:'horse',pearloysterbeast:'clam',ghostoctopus:'octopus',wrecklantern:'lure',
  reefmanta:'ray',coralstag:'fan',barnacleball:'ball',seasnake:'snake',
  tideturtle:'shell',saltcrystalgolem:'heavy',lionfish:'fan',abyssshark:'fish',
  combjelly:'jelly',giantclam:'clam',octopus:'octopus',cathedral:'fan',admiral:'heavy',
  bellhermit:'shell',diver:'heavy',voltqueen:'squid',leviathan:'heavy',goldangler:'lure',
  abysswhale:'whale',octopusfinal:'octopus'
};
const crcTable=Array.from({length:256},(_,i)=>{for(let j=0;j<8;j++)i=(i&1)?0xedb88320^(i>>>1):i>>>1;return i>>>0;});
function crc(b){let c=0xffffffff;for(const x of b)c=crcTable[(c^x)&255]^(c>>>8);return (c^0xffffffff)>>>0;}
function chunk(type,data){const t=Buffer.from(type),n=Buffer.alloc(4),c=Buffer.alloc(4);n.writeUInt32BE(data.length);c.writeUInt32BE(crc(Buffer.concat([t,data])));return Buffer.concat([n,t,data,c]);}
function paeth(a,b,c){const p=a+b-c,pa=Math.abs(p-a),pb=Math.abs(p-b),pc=Math.abs(p-c);return pa<=pb&&pa<=pc?a:pb<=pc?b:c;}
function readPng(b){
  const w=b.readUInt32BE(16),h=b.readUInt32BE(20);
  if(b[24]!==8||b[25]!==6||b[28]!==0)throw Error('Expected noninterlaced RGBA PNG');
  const parts=[];for(let o=8;o<b.length;){const n=b.readUInt32BE(o),t=b.toString('ascii',o+4,o+8);if(t==='IDAT')parts.push(b.subarray(o+8,o+8+n));o+=12+n;}
  const raw=z.inflateSync(Buffer.concat(parts)),stride=w*4,out=Buffer.alloc(stride*h);
  for(let y=0;y<h;y++){const f=raw[y*(stride+1)];for(let x=0;x<stride;x++){
    const a=x>=4?out[y*stride+x-4]:0,u=y?out[(y-1)*stride+x]:0,c=y&&x>=4?out[(y-1)*stride+x-4]:0;
    const p=[0,a,u,(a+u)>>>1,paeth(a,u,c)][f];out[y*stride+x]=(raw[y*(stride+1)+1+x]+p)&255;
  }}return {w,h,data:out};
}
function writePng(w,h,data){
  const ih=Buffer.alloc(13);ih.writeUInt32BE(w,0);ih.writeUInt32BE(h,4);ih[8]=8;ih[9]=6;
  const raw=Buffer.alloc((w*4+1)*h);
  for(let y=0;y<h;y++)data.copy(raw,y*(w*4+1)+1,y*w*4,(y+1)*w*4);
  return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ih),chunk('IDAT',z.deflateSync(raw,{level:9})),chunk('IEND',Buffer.alloc(0))]);
}
function reaction(id){
  const kind=kinds[id.slice(4)];if(!kind)throw Error('Missing profile '+id);
  const src=readPng(fs.readFileSync(path.join(root,'assets','SeaApproved',id+'.png')));
  const size=128,frames=8,w=size*frames,h=size,out=Buffer.alloc(w*h*4);
  let left=size,right=0,top=size,bottom=0;
  for(let y=0;y<size;y++)for(let x=0;x<size;x++)if(src.data[(y*src.w+x)*4+3]>16){
    left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);
  }
  if(left>right)throw Error('Empty idle frame '+id);
  const [shift,squash,upper,lower,tail,pivot]=profiles[kind];
  const bw=right-left+1,bh=bottom-top+1,cx=(left+right)/2,cy=top+bh*pivot;
  const strength=1.15+([...id].reduce((a,c)=>a+c.charCodeAt(0),0)%9)*.025;
  const beats=[.68,1,.83,.50,.17,-.20,-.09,0];
  for(let f=0;f<frames;f++){
    const p=beats[f]*strength;
    for(let y=0;y<size;y++)for(let x=0;x<size;x++){
      const sy=cy+(y-cy)/(1-squash*p);
      const v=Math.max(0,Math.min(1,(bottom-sy)/bh));
      const weight=lower+(upper-lower)*v;
      const bend=-shift*bw*p*weight;
      const x0=x-bend;
      const rear=Math.max(0,Math.min(1,(cx-x0)/(bw*.5)));
      const sx=cx+(x0-cx)/(1+.035*p)+tail*shift*bw*p*rear*rear*Math.sin(v*Math.PI)*.6;
      const ix=Math.round(sx),iy=Math.round(sy);
      if(ix<0||ix>=size||iy<0||iy>=size)continue;
      const from=(iy*src.w+ix)*4,to=(y*w+f*size+x)*4;
      src.data.copy(out,to,from,from+4);
    }
  }
  return writePng(w,h,out);
}
module.exports={readPng,writePng,kinds,profiles};
if(require.main===module){
  const outDir=path.join(root,'assets','SeaHits');fs.mkdirSync(outDir,{recursive:true});
  for(const id of Object.keys(VaultarisSeaAnimationManifest))fs.writeFileSync(path.join(outDir,id+'.png'),reaction(id));
  console.log('Built '+Object.keys(VaultarisSeaAnimationManifest).length+' transparent hit sheets.');
}
