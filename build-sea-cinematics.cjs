// Rebuild the individual cinematic panels and transparent animation frames.
// Source sheets are generated artwork. ImageMagick is required.
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const root=__dirname, art=path.join(root,'assets','SeaStory'), anim=path.join(root,'assets','SeaArc','animation');
fs.mkdirSync(anim,{recursive:true});
function mag(args){execFileSync('magick',args,{stdio:'pipe'});}
function crop(source,cols,rows,index,out,size){
  const dims=execFileSync('magick',['identify','-format','%w %h',source]).toString().split(' ').map(Number);
  const col=index%cols,row=Math.floor(index/cols),x=Math.round(col*dims[0]/cols)+2,y=Math.round(row*dims[1]/rows)+2;
  const w=Math.round((col+1)*dims[0]/cols)-x-2,h=Math.round((row+1)*dims[1]/rows)-y-2;
  mag([source,'-crop',`${w}x${h}+${x}+${y}`,'+repage','-filter','point','-resize',size+'x'+size+'!','-strip',out]);
}
const source=n=>path.join(root,'assets','AnimationSources','SeaCinematics',n+'.png');
for(let i=0;i<9;i++)crop(source('farewell-sheet'),3,3,i,path.join(art,'farewell-'+String(i+1).padStart(2,'0')+'.webp'),512);
for(const [n,out] of [['refusal','farewell-03.webp'],['plea','farewell-06.webp']])
  mag([source(n),'-filter','point','-resize','512x512!','-strip',path.join(art,out)]);
for(let i=0;i<15;i++)crop(source('shore-sheet'),4,4,i,path.join(art,'shore-'+String(i+1).padStart(2,'0')+'.webp'),512);
crop(source('shore-sheet'),4,4,15,path.join(art,'title-storm.webp'),512);
for(let i=0;i<16;i++)crop(source('tent'),4,4,i,path.join(anim,'tent-'+String(i).padStart(2,'0')+'.png'),128);
for(let i=0;i<8;i++)crop(source('pop'),4,2,i,path.join(anim,'pop-'+i+'.png'),192);
