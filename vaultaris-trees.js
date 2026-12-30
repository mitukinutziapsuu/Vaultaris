/* Tree appearance only. Placement and collision continue to use the existing map. */
globalThis.VaultarisTrees=(()=>{
  const images=['Tree_Green_TopLeft.png',...Array.from({length:3},(_,i)=>'assets/TreeVariants/tree-'+(i+1)+'.png')];
  function install(){
    const d=gdjs.projectData,resources=d.resources.resources;
    const template=resources.find(r=>r.name===images[0]);
    for(const name of images.slice(1))resources.push({...template,name,file:name,origin:undefined});
    const layout=d.layouts.find(l=>l.name==='Adventure');
    const object=layout.objects.find(o=>o.name==='TreeTile');
    const frames=object.animations[0].directions[0].sprites,base=frames[0];
    for(const image of images.slice(1)){
      frames.push({...JSON.parse(JSON.stringify(base)),image});
      layout.usedResources.push({name:image});
    }
  }
  function weights(level){
    const ramp=(start)=>level<start?0:.10+.15*(Math.min(10,level)-start)/(10-start);
    const orange=ramp(2),evergreen=ramp(5),pink=ramp(7);
    return [1-orange-evergreen-pink,orange,evergreen,pink];
  }
  function update(scene){
    const game=scene.getGame(),v=game.getVariables(),map=v.get('AdvMapId').getAsString();
    if(!scene.__treeWeights){
      const order=v.get('LevelMapOrder');let level=1;
      for(let i=0;i<order.getChildrenCount();i++)if(order.getChildAt(i).getAsString()===map){level=i+1;break;}
      let seed=2166136261;
      for(const ch of map)seed=Math.imul(seed^ch.charCodeAt(0),16777619);
      scene.__treeWeights={weights:weights(level),seed};
    }
    const {weights:w,seed}=scene.__treeWeights;
    for(const o of scene.getObjects('TreeTile')){
      if(o.__treeVariantSet)continue;
      const v=o.getVariables(),x=v.get('GX').getAsNumber(),y=v.get('GY').getAsNumber();
      let h=seed^Math.imul(x,73856093)^Math.imul(y,19349663);
      h=Math.imul(h^(h>>>16),0x45d9f3b);h=Math.imul(h^(h>>>16),0x45d9f3b);
      const roll=((h^(h>>>16))>>>0)/4294967296;
      let sum=0,frame=3;
      for(let i=0;i<4;i++){sum+=w[i];if(roll<sum){frame=i;break;}}
      o.setAnimationFrame(frame);o.pauseAnimation();o.__treeVariantSet=true;
    }
  }
  return {install,update,weights};
})();
