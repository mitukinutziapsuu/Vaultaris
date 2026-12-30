/* Display a marker only when the enemy can actually deflect a hit. */
globalThis.VaultarisEnemyParry = (() => {
  function update(scene){
    let marker=scene.__enemyParryMarker;
    const sv=scene.getVariables(),gv=scene.getGame().getVariables();
    const foe=scene.getObjects('EnemyToken')[0];
    const threshold=sv.get('EnemyParry').getAsNumber()||gv.get('EnemyParry').getAsNumber()||0.8;
    const ready=!!foe && sv.get('EnemyParCharge').getAsNumber()>=threshold-1e-9;
    if(!ready){if(marker)marker.visible=false;return;}
    const r=foe.getRendererObject(), ui=scene.getLayer('UI').getRendererObject();
    if(!r||!ui)return;
    if(!marker){
      marker=new PIXI.Container();
      const g=new PIXI.Graphics();
      g.lineStyle(2,0x94eaff,1);g.beginFill(0x163d56,.95);
      g.moveTo(0,-17);g.lineTo(15,-11);g.lineTo(13,5);g.lineTo(0,17);g.lineTo(-13,5);g.lineTo(-15,-11);g.closePath();g.endFill();
      const t=new PIXI.Text('P',{fontFamily:'VaultarisPixel, Georgia, serif',fontSize:20,fontWeight:'bold',fill:0xc4f5ff});
      t.anchor.set(.5);marker.addChild(g,t);ui.addChild(marker);scene.__enemyParryMarker=marker;
    }
    const b=r.getBounds(), p=ui.toLocal(new PIXI.Point(b.right+15,b.y+b.height*.28));
    marker.position.set(p.x,p.y);marker.visible=true;ui.setChildIndex(marker,ui.children.length-1);
  }
  return {update};
})();
