const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const line=fs.readFileSync(path.join(root,'data.js'),'utf8').split('\n')[0].trim();
const data=JSON.parse(line.slice(line.indexOf('=')+1,-1));
const token=data.layouts.find(l=>l.name==='Battle').objects.find(o=>o.name==='EnemyToken');
const resources=new Map(data.resources.resources.map(r=>[r.name,r.file]));
const dir=path.join(root,'assets','WardenOriginal');fs.mkdirSync(dir,{recursive:true});
for(const mode of ['Idle','Run_Front','Run_Back','Run_Side','Attack','Combat_Ready']){
  const a=token.animations.find(a=>a.name==='Warden_'+mode);
  if(!a)throw Error('Missing Warden '+mode);
  a.directions[0].sprites.forEach((s,i)=>{
    const file=resources.get(s.image),n=String(i).padStart(2,'0');
    fs.copyFileSync(path.join(root,file),path.join(dir,mode+'_'+n+'.png'));
  });
  fs.writeFileSync(path.join(dir,mode+'.count'),String(a.directions[0].sprites.length));
}
