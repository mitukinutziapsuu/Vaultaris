// Render the checkpoint banner at twice its 48-pixel design resolution.
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process');
const dir=path.resolve(__dirname,'../assets/CheckpointFlags');
fs.mkdirSync(dir,{recursive:true});
for(let frame=0;frame<8;frame++){
  const wave=[0,1,2,1,0,-1,-2,-1][frame];
  const shapes=[];
  const rect=(x,y,w,h,c)=>shapes.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`);
  const poly=(p,c)=>shapes.push(`<polygon points="${p}" fill="${c}"/>`);
  const dark='#302334',stone='#675b69',light='#aa9290',gold='#dcaa52',shine='#ffe18b';
  // Ground shadow and stepped stone socket.
  rect(12,43,24,2,'#392d39');rect(9,40,30,3,dark);
  rect(11,38,26,3,stone);rect(13,37,22,2,light);
  rect(17,34,14,4,dark);rect(18,34,12,2,gold);
  // Pole, finial and hanging cloth.
  rect(21,5,4,30,dark);rect(22,6,2,28,gold);rect(22,7,1,25,shine);
  poly('19,5 22,1 26,5 24,8 21,8',dark);
  poly('21,5 23,2 25,5 23,7',gold);
  poly(`25,8 31,8 39,${9+wave} 43,${10+wave} 40,${15+wave} 44,${22+wave} 37,${21+wave} 30,21 25,22`,dark);
  poly(`25,9 31,9 39,${10+wave} 41,${11+wave} 38,${15+wave} 41,${20+wave} 36,${19+wave} 30,19 25,20`,'#a63c43');
  poly(`26,10 31,10 38,${11+wave} 38,${13+wave} 31,12 26,12`,'#e36754');
  rect(25,18,6,1,gold);rect(31,19,5,1,gold);
  // A small compass emblem.
  poly('32,12 34,15 37,16 34,17 32,20 30,17 27,16 30,15',gold);
  rect(31,15,2,2,shine);
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 48 48" shape-rendering="crispEdges">${shapes.join('')}</svg>`;
  const temp=path.join(dir,'flag.svg'),out=path.join(dir,'flag-'+(frame+1)+'-v2.png');
  fs.writeFileSync(temp,svg);
  cp.execFileSync('magick',['-background','none',temp,'-strip','PNG32:'+out]);
  fs.unlinkSync(temp);
}
