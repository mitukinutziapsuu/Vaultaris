/* Build waterline emergence for stationary and concealed sea ambushers. */
const fs=require('node:fs'),path=require('node:path');
const {readPng,writePng}=require('./build-sea-hit-reactions.cjs');
const ids=['sea_anchorsnail','sea_lanternangler','sea_seaweedmimic','sea_spikedurchin',
  'sea_sandray','sea_ventcrab','sea_pearloysterbeast','sea_ghostoctopus',
  'sea_wrecklantern','sea_giantclam','sea_goldangler'];
function build(id){
  const src=readPng(fs.readFileSync(path.join(__dirname,'assets','SeaApproved',id+'.png')));
  const size=128,n=8,w=size*n,out=Buffer.alloc(w*size*4);
  let l=128,r=0,t=128,b=0;
  for(let y=0;y<size;y++)for(let x=0;x<size;x++)if(src.data[(y*src.w+x)*4+3]>16){
    l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y);
  }
  if(l>r)throw Error(id);
  const cx=(l+r)/2,bw=r-l+1,bh=b-t+1,heights=[0,.12,.32,.57,.78,.92,1,1];
  for(let f=0;f<n;f++){
    const p=heights[f],sink=Math.round((1-p)*bh),sway=Math.round(Math.sin(f*1.3)*2*(1-p));
    for(let y=0;y<=b;y++)for(let x=0;x<size;x++){
      const sx=x-sway,sy=y-sink;if(sx<0||sx>=size||sy<0||sy>=size)continue;
      const a=(sy*src.w+sx)*4,d=(y*w+f*size+x)*4;
      if(!src.data[a+3])continue;
      src.data.copy(out,d,a,a+4);
      const wet=Math.max(0,1-(b-y)/5)*.45*(1-p);
      out[d]=Math.round(out[d]*(1-wet)+66*wet);out[d+1]=Math.round(out[d+1]*(1-wet)+142*wet);
      out[d+2]=Math.round(out[d+2]*(1-wet)+162*wet);
    }
    const rx=bw*(.25+f*.055),ry=2+f*.35,alpha=Math.round(180*(1-f/9));
    for(let y=Math.max(0,Math.floor(b-ry));y<Math.min(size,b+ry+2);y++)
      for(let x=Math.max(0,Math.floor(cx-rx));x<Math.min(size,cx+rx+1);x++){
        const q=((x-cx)/rx)**2+((y-b)/ry)**2,d=(y*w+f*size+x)*4;
        if(q>.78&&q<1.18&&(x+y+f)%4!==0&&out[d+3]<100){
          out[d]=137;out[d+1]=218;out[d+2]=225;out[d+3]=alpha;
        }
      }
    if(f>0&&f<6)for(let j=0;j<8;j++){
      const a=j*Math.PI/4,xx=Math.round(cx+Math.cos(a)*rx*(.5+f*.08)),
        yy=Math.round(b-2-Math.abs(Math.sin(a))*f*1.5);
      if(xx<0||xx>=size||yy<0||yy>=size)continue;
      const d=(yy*w+f*size+xx)*4;out[d]=181;out[d+1]=233;out[d+2]=230;out[d+3]=alpha;
    }
  }
  return writePng(w,size,out);
}
const out=path.join(__dirname,'assets','SeaEmergence');fs.mkdirSync(out,{recursive:true});
for(const id of ids)fs.writeFileSync(path.join(out,id+'.png'),build(id));
console.log('Built '+ids.length+' emergence sequences.');
