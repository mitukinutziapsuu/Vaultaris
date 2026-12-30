/* Keep native board sprites square and aligned to their logical cells. */
globalThis.VaultarisBoardLayout=(()=>{
  function centerEnemy(scene){
    if(scene.__initialEnemyCentered)return;
    const v=scene.getVariables(),ts=v.get('TileSize').getAsNumber(),cols=v.get('BoardCols').getAsNumber(),rows=v.get('BoardRows').getAsNumber();
    const foe=scene.getObjects('EnemyToken')[0];
    if(!foe||!ts||!cols||!rows||!foe.getVariables().get('CombatId').getAsString())return;
    const f=foe.getVariables(),x=Math.round(f.get('GX').getAsNumber()),y=Math.round(f.get('GY').getAsNumber());
    if(x<0||y<0||x>=cols||y>=rows)return;
    const px=v.get('OriginX').getAsNumber()+(x+.5)*ts,py=v.get('OriginY').getAsNumber()+(y+.5)*ts;
    foe.setPosition(px-foe.getWidth()/2,py-foe.getHeight()/2);
    scene.__initialEnemyCentered=true;
  }
  function update(scene){
    const v=scene.getVariables(),ts=v.get('TileSize').getAsNumber(),
      cols=Math.round(v.get('BoardCols').getAsNumber()),rows=Math.round(v.get('BoardRows').getAsNumber()),
      ox=v.get('OriginX').getAsNumber(),oy=v.get('OriginY').getAsNumber();
    if(!(ts>0&&cols>0&&rows>0))return;
    const used=new Set();
    for(const tile of scene.getObjects('Tile')){
      const t=tile.getVariables(),x=Math.round(t.get('GX').getAsNumber()),y=Math.round(t.get('GY').getAsNumber());
      const key=x+','+y,valid=x>=0&&y>=0&&x<cols&&y<rows&&!used.has(key);
      if(!valid){if(!tile.__vaBoardHidden){tile.__vaBoardHidden=true;tile.hide(true);}continue;}
      used.add(key);
      if(tile.__vaBoardHidden){tile.__vaBoardHidden=false;tile.hide(false);}
      const px=ox+x*ts,py=oy+y*ts;
      if(Math.abs(tile.getWidth()-ts)>.01||Math.abs(tile.getHeight()-ts)>.01){
        const size=tile.getBehavior('Resizable');
        size.setWidth(ts);size.setHeight(ts);
      }
      if(tile.getX()!==px||tile.getY()!==py)tile.setPosition(px,py);
      if(tile.getAngle()!==0)tile.setAngle(0);
    }
  }
  return {update,centerEnemy};
})();
