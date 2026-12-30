const fs=require('fs'),cp=require('child_process');
require('./vaultaris-sea-approved-frames.js');
fs.mkdirSync('assets/BattleTerrain',{recursive:true});
const out='assets/BattleTerrain/';
const frames=globalThis.VaultarisSeaApprovedFrames;
for(let i=0;i<8;i++){
  const key=(i<4?'Seawater_':'Deep_Seawater_')+String(i%4+1).padStart(2,'0');
  const [x,y,w,h]=frames[key];
  cp.execFileSync('magick',['assets/SeaApproved/scenery.png','+repage','-crop',w+'x'+h+'+'+x+'+'+y,'+repage','PNG32:'+out+'sea-'+i+'.png']);
}
const docks=['Oak_Horizontal','Oak_Vertical','Sunbleached','Wet','Copper','Rope_Border'];
docks.forEach((name,i)=>{
 const file=fs.readdirSync('.').find(f=>f.endsWith('-Terrain_96_Dock_'+name+'.png'));
 if(!file)throw Error('Missing dock '+name);
 fs.copyFileSync(file,out+'dock-'+i+'.png');
});
