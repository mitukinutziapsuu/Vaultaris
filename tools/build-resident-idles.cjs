// Create distinct transparent palettes from the five existing idle animations.
const fs=require('fs'), path=require('path'), {execFileSync}=require('child_process');
const root=path.resolve(__dirname,'..'), src=path.join(root,'assets/vaultaris-npc');
const out=path.join(root,'assets/ResidentIdle');
fs.mkdirSync(out,{recursive:true});
const bases=['Deckhand','HarborKeeper','DeckTrainer','StoneMerchant','WanderingArtificer'];
for(let i=0;i<15;i++){
  const frames=Array.from({length:12},(_,j)=>path.join(src,bases[i%5]+'_Idle_'+String(j+1).padStart(2,'0')+'.png'));
  const hue=[84,100,116][Math.floor(i/5)];
  const target=path.join(out,'Resident'+String(i+1).padStart(2,'0')+'_Idle_%02d.png');
  execFileSync(process.env.VA_MAGICK||'magick',[...frames,'-modulate','100,105,'+hue,'-scene','1',target]);
}
