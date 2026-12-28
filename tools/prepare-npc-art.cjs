// Make transparent runtime copies of the imported, black-matted NPC frames.
// No source images are modified. Uses only the Node standard library.
const fs=require('fs'), path=require('path'), zlib=require('zlib');
const root=path.resolve(__dirname,'..'), out=path.join(root,'assets','vaultaris-npc');
const table=Uint32Array.from({length:256},(_,i)=>{let c=i;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;return c>>>0;});
function crc(b){let c=0xffffffff;for(const x of b)c=table[(c^x)&255]^(c>>>8);return (c^0xffffffff)>>>0;}
function chunk(type,data){const t=Buffer.from(type), b=Buffer.concat([t,data]), n=Buffer.alloc(4), c=Buffer.alloc(4);n.writeUInt32BE(data.length);c.writeUInt32BE(crc(b));return Buffer.concat([n,b,c]);}
function paeth(a,b,c){const p=a+b-c,pa=Math.abs(p-a),pb=Math.abs(p-b),pc=Math.abs(p-c);return pa<=pb&&pa<=pc?a:pb<=pc?b:c;}
function convert(file) {
  const b=fs.readFileSync(file);let pos=8,w,h,depth,type,interlace,palette,alpha,ids=[];
  while(pos<b.length){const len=b.readUInt32BE(pos),tag=b.toString('ascii',pos+4,pos+8),d=b.subarray(pos+8,pos+8+len);pos+=len+12;
    if(tag==='IHDR'){w=d.readUInt32BE(0);h=d.readUInt32BE(4);depth=d[8];type=d[9];interlace=d[12];}
    if(tag==='PLTE')palette=d;if(tag==='tRNS')alpha=d;if(tag==='IDAT')ids.push(d);
  }
  if(depth!==8 || interlace || ![2,3,6].includes(type))throw Error('Unsupported PNG '+file);
  const channels=type===3?1:type===2?3:4, stride=w*channels, raw=zlib.inflateSync(Buffer.concat(ids));
  const pix=Buffer.alloc(stride*h);let j=0;
  for(let y=0;y<h;y++){const filter=raw[j++];for(let x=0;x<stride;x++){
    const a=x>=channels?pix[y*stride+x-channels]:0,up=y?pix[(y-1)*stride+x]:0,ul=y&&x>=channels?pix[(y-1)*stride+x-channels]:0;
    const pred=[0,a,up,(a+up)>>>1,paeth(a,up,ul)][filter];if(pred===undefined)throw Error('PNG filter');
    pix[y*stride+x]=(raw[j++]+pred)&255;
  }}
  const rgba=Buffer.alloc(w*h*4);
  for(let i=0;i<w*h;i++){const p=i*channels,q=i*4;
    if(type===3){const v=pix[p];rgba[q]=palette[v*3];rgba[q+1]=palette[v*3+1];rgba[q+2]=palette[v*3+2];rgba[q+3]=alpha?.[v]??255;}
    else {rgba[q]=pix[p];rgba[q+1]=pix[p+1];rgba[q+2]=pix[p+2];rgba[q+3]=channels===4?pix[p+3]:255;}
  }
  const seen=new Uint8Array(w*h), queue=new Int32Array(w*h);let head=0,tail=0;
  function add(i){if(i<0||i>=w*h||seen[i])return;seen[i]=1;const p=i*4;
    if(!rgba[p+3]||(rgba[p]<=16&&rgba[p+1]<=16&&rgba[p+2]<=16)){rgba[p+3]=0;queue[tail++]=i;}}
  for(let x=0;x<w;x++){add(x);add((h-1)*w+x);}for(let y=0;y<h;y++){add(y*w);add(y*w+w-1);}
  while(head<tail){const i=queue[head++],x=i%w,y=(i/w)|0;if(x)add(i-1);if(x<w-1)add(i+1);if(y)add(i-w);if(y<h-1)add(i+w);}
  const scan=Buffer.alloc((w*4+1)*h);for(let y=0;y<h;y++)rgba.copy(scan,y*(w*4+1)+1,y*w*4,(y+1)*w*4);
  const ih=Buffer.alloc(13);ih.writeUInt32BE(w);ih.writeUInt32BE(h,4);ih[8]=8;ih[9]=6;
  return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ih),chunk('IDAT',zlib.deflateSync(scan)),chunk('IEND',Buffer.alloc(0))]);
}
fs.mkdirSync(out,{recursive:true});
const names=['Deckhand','HarborKeeper','DeckTrainer','StoneMerchant','WanderingArtificer'];
for(const name of names){
  const files=fs.readdirSync(root).filter(f=>f.includes('NPCs_'+name+'_Idle_frame_')&&/\.png$/i.test(f)).sort();
  if(files.length!==12)throw Error(name+': expected 12 frames, found '+files.length);
  for(const file of files){const num=file.match(/frame_(\d+)\.png$/i)[1];fs.writeFileSync(path.join(out,name+'_Idle_'+num+'.png'),convert(path.join(root,file)));}
}
console.log('Prepared 60 transparent NPC frames.');
