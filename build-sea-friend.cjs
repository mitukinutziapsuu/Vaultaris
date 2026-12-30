// Prepare the drawn friend poses as a transparent, waterline-aligned strip.
const fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {execFileSync}=require('node:child_process');
const root=__dirname,dir=path.join(root,'assets','SeaFriend');
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'sea-friend-'));
fs.mkdirSync(dir,{recursive:true});
const magick=args=>execFileSync('magick',args,{stdio:'pipe'});
try{
  const frames=[];
  for(let i=0;i<8;i++){
    const out=path.join(temp,String(i)+'.png'),x=(i%4)*443,y=Math.floor(i/4)*443;
    magick([path.join(dir,'source.png'),'-crop','443x443+'+x+'+'+y,'+repage',
      '-channel','A','-threshold','30%','+channel','-trim','+repage',
      '-filter','point','-resize','28%','-gravity','south','-background','none',
      '-extent','128x122','-gravity','north','-extent','128x128','PNG32:'+out]);
    frames.push(out);
  }
  magick([...frames,'+append','PNG32:'+path.join(dir,'friend.png')]);
}finally{fs.rmSync(temp,{recursive:true,force:true});}
