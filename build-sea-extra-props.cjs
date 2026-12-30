/* Pixel-painted skill effects for the nine remaining sea enemies. */
const fs=require('node:fs'),path=require('node:path');
const {writePng}=require('./build-sea-hit-reactions.cjs');
const ids=['sea_sawtoothreeffish','sea_armoredshrimp','sea_shellbeetle','sea_seahorseduelist',
 'sea_ghostoctopus','sea_barnacleball','sea_seasnake','sea_abyssshark','sea_giantclam'];
const palettes=[
 ['#20364c','#438ca8','#a9e3e8','#f3f1c5'],['#462d48','#b25d57','#f6ad77','#ffe6aa'],
 ['#28354a','#73809e','#bdd2dc','#f1d394'],['#2e3159','#7379c9','#b6e4ff','#fff5cb'],
 ['#30365f','#7788bb','#c0d5ef','#e7fbff'],['#423447','#967361','#c6a985','#eddbad'],
 ['#183e58','#318a9e','#7ad2cf','#cbefdf'],['#1c293e','#42607f','#85b7c9','#d8eef0'],
 ['#443451','#ae819f','#e8c5bb','#fff0bc']
];
const rgb=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));
function build(id,idx){
 const size=64,w=128*4,h=128,out=Buffer.alloc(w*h*4),pal=palettes[idx].map(rgb);
 for(let f=0;f<4;f++){
  const buf=new Uint8Array(size*size*4),p=f/3;
  function dot(x,y,c){x=Math.round(x);y=Math.round(y);if(x<0||y<0||x>=size||y>=size)return;
   const i=(y*size+x)*4;buf.set([...pal[c],255],i);}
  function line(a,b,c,th=1){const dx=b[0]-a[0],dy=b[1]-a[1],n=Math.max(1,Math.ceil(Math.max(Math.abs(dx),Math.abs(dy))));
   for(let j=0;j<=n;j++)for(let yy=0;yy<th;yy++)for(let xx=0;xx<th;xx++)dot(a[0]+dx*j/n+xx,a[1]+dy*j/n+yy,c);}
  function poly(pts,c){for(let y=0;y<size;y++){const hits=[];for(let i=0,j=pts.length-1;i<pts.length;j=i++){
    const [ax,ay]=pts[j],[bx,by]=pts[i];if((ay>y)!==(by>y))hits.push(ax+(y-ay)*(bx-ax)/(by-ay));}
   hits.sort((a,b)=>a-b);for(let i=0;i+1<hits.length;i+=2)for(let x=Math.ceil(hits[i]);x<=hits[i+1];x++)dot(x,y,c);}
   for(let i=0;i<pts.length;i++)line(pts[i],pts[(i+1)%pts.length],0);}
  function ring(cx,cy,rx,ry,c,start=0,end=Math.PI*2){let prev=null;
   for(let j=0;j<=48;j++){const a=start+(end-start)*j/48,pt=[cx+Math.cos(a)*rx,cy+Math.sin(a)*ry];
    if(prev)line(prev,pt,c);prev=pt;}}
  function gem(x,y,r,c=2){poly([[x,y-r],[x+r,y],[x,y+r],[x-r,y]],c);dot(x,y-1,3);}
  const d=3+f*3;
  if(idx===0){ // Serrated wake
   const y=38-d*.3;poly([[8,y+8],[20,y-1],[19,y-8],[29,y-3],[31,y-12],[39,y-5],[45,y-13],[53,y-7],[56,y+1],[37,y+7],[20,y+10]],1);
   line([15,y+5],[49,y-7],2,2);line([30,y+4],[53,y-3],3);
  }else if(idx===1){ // Spring claw
   ring(30,35,12+d,9+d*.35,1,-2.7,.6);poly([[17,35],[12,26],[22,17],[31,15-d*.3],[25,23],[21,30],[27,28],[37,20],[34,30],[26,39]],1);
   line([16,27],[24,20],2,2);gem(42+d*.35,24,3,2);
  }else if(idx===2){ // Rebound shell rim
   ring(32,35,13+d,9+d*.55,0);ring(32,35,12+d,8+d*.55,2);ring(32,35,9+d,6+d*.4,1,.1,2.9);
   for(let j=0;j<5;j++){const a=j*1.25;gem(32+Math.cos(a)*(14+d),35+Math.sin(a)*(9+d*.55),2,2);}
  }else if(idx===3){ // Duelist's feint
   poly([[11,43],[25,32],[49+d*.35,18],[42,28],[23,39]],2);
   line([14,42],[48+d*.35,20],3,2);line([21,46],[42,34],1);gem(44,22,4,3);
  }else if(idx===4){ // Pale grasp
   for(let j=0;j<4;j++){const x=14+j*11,tip=18+Math.abs(1.5-j)*3-d*.3;
    poly([[x-4,49],[x-6,37],[x-3,27],[x+2,tip],[x+5,tip+3],[x+2,30],[x+1,40],[x+4,48]],1);
    line([x,39],[x+2,tip+3],2,2);dot(x+2,tip+2,3);}
  }else if(idx===5){ // Barnacle roll
   ring(32,35,11+d,8+d*.5,1,.3,5.6);
   for(let j=0;j<6;j++){const a=j*.9;gem(32+Math.cos(a)*(10+d),35+Math.sin(a)*(7+d*.5),2+(j%2),1+j%2);}
   line([9,43],[22,45],2);line([15,48],[28,49],1);
  }else if(idx===6){ // Coiled current
   for(let j=0;j<42;j++){const a=j*.30+f*.18,r=3+j*.43;
    const x=32+Math.cos(a)*r,y=32+Math.sin(a)*r*.72;dot(x,y,2);dot(x+1,y,1);}
   gem(32,32,3,3);line([10,40],[18,45],2);
  }else if(idx===7){ // Abyss jaws
   const gap=5+f*2;
   poly([[9,31],[17,20-gap*.2],[29,16-gap*.2],[46,19],[54,28],[43,25],[39,31],[34,24],[29,30],[24,24],[19,31]],1);
   poly([[10,35],[20,44+gap*.2],[33,48+gap*.2],[47,42],[54,34],[43,37],[38,32],[33,40],[28,34],[23,40]],1);
   line([18,23],[43,22],2);line([20,44],[41,41],2);
  }else{ // Pearl closure
   poly([[9,33],[16,21],[26,17],[39,18],[51,26],[55,33],[42,29],[32,27],[19,29]],1);
   poly([[9,35],[18,45],[30,48],[42,46],[53,38],[55,34],[41,39],[30,41],[18,38]],1);
   ring(32,33,5+d*.3,5+d*.3,2);gem(32,33,4,3);line([17,25],[44,24],2);
  }
  for(let y=0;y<size;y++)for(let x=0;x<size;x++)for(let yy=0;yy<2;yy++)for(let xx=0;xx<2;xx++){
    const a=(y*size+x)*4,b=((y*2+yy)*w+f*128+x*2+xx)*4;
    for(let k=0;k<4;k++)out[b+k]=buf[a+k];
  }
 }
 return writePng(w,h,out);
}
const out=path.join(__dirname,'assets','SeaProps');fs.mkdirSync(out,{recursive:true});
ids.forEach((id,i)=>fs.writeFileSync(path.join(out,id+'.png'),build(id,i)));
console.log('Built nine transparent skill props.');
