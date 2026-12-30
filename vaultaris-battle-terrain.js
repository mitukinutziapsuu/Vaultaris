globalThis.VaultarisBattleTerrain=(()=>{
  const names=(prefix,n)=>Array.from({length:n},(_,i)=>prefix+i);
  const deck=names('DeckCombat',6),sea=names('SeaCombat',8);
  function install(data){
    const battle=data.layouts.find(l=>l.name==='Battle');
    const tile=battle.objects.find(o=>o.name==='Tile');
    const base=tile.animations.find(a=>a.name==='Grass');
    for(const [prefix,arr,file] of [['dock',deck,'dock'],['sea',sea,'sea']]){
      arr.forEach((name,i)=>{
        const path='assets/BattleTerrain/'+file+'-'+i+'.png';
        if(!data.resources.resources.some(r=>r.name===path))
          data.resources.resources.push({name:path,file:path,kind:'image',metadata:'',smoothed:false,userAdded:true});
        if(!battle.usedResources.some(r=>r.name===path))battle.usedResources.push({name:path});
        if(tile.animations.some(a=>a.name===name))return;
        const a=JSON.parse(JSON.stringify(base));
        a.name=name;a.directions[0].sprites[0].image=path;tile.animations.push(a);
      });
    }
  }
  function update(scene){
    const gv=scene.getGame().getVariables();
    const level=gv.get('CurrentLevelId').getAsString();
    const map=gv.get('AdvMapId').getAsString();
    const n=Number((level.match(/^(?:level_)(\d+)$/i)||map.match(/^waterdeck_(\d+)$/i))?.[1]||0);
    if(n<11||n>30)return;
    const choices=n<=20?deck:sea;
    for(const tile of scene.getObjects('Tile')){
      const v=tile.getVariables(),x=v.get('GX').getAsNumber(),y=v.get('GY').getAsNumber();
      const hash=((x*73856093)^(y*19349663)^(n*83492791))>>>0;
      const name=choices[hash%choices.length],anim=tile.getBehavior('Animation');
      if(anim.getAnimationName?.()!==name)anim.setAnimationName(name);
    }
  }
  return {install,update};
})();
