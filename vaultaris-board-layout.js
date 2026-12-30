globalThis.VaultarisBoardLayout=(()=>{
  function centerEnemy(scene){
    if(scene.__initialEnemyCentered)return;
    const v=scene.getVariables(),ts=v.get('TileSize').getAsNumber(),cols=Math.round(v.get('BoardCols').getAsNumber()),
      rows=Math.round(v.get('BoardRows').getAsNumber());
    const foe=scene.getObjects('EnemyToken')[0];
    if(!foe||!ts||!cols||!rows)return;
    const f=foe.getVariables(),id=f.get('CombatId').getAsString();
    if(!id)return;
    let x=Math.round(f.get('GX').getAsNumber()),y=Math.round(f.get('GY').getAsNumber());
    if(x<0||y<0||x>=cols||y>=rows)return;
    const ox=v.get('OriginX').getAsNumber(),oy=v.get('OriginY').getAsNumber();
    const place=(obj,gx,gy)=>obj.setPosition(ox+(gx+.5)*ts-obj.getWidth()/2,oy+(gy+.5)*ts-obj.getHeight()/2);
    if(VaultarisEncounters.rank(scene.getGame(),id)>0){
      const cx=Math.floor(cols/2),cy=Math.floor(rows/2);
      const hero=scene.getObjects('HeroToken')[0],hv=hero?.getVariables();
      if(hv&&Math.round(hv.get('GX').getAsNumber())===cx&&Math.round(hv.get('GY').getAsNumber())===cy){
        const blocked=new Set(scene.getObjects('Tile').filter(t=>t.getVariables().get('Blocked').getAsBoolean())
          .map(t=>Math.round(t.getVariables().get('GX').getAsNumber())+','+Math.round(t.getVariables().get('GY').getAsNumber())));
        const cells=[];
        for(let yy=0;yy<rows;yy++)for(let xx=0;xx<cols;xx++)
          if((xx!==cx||yy!==cy)&&!blocked.has(xx+','+yy))cells.push([xx,yy]);
        cells.sort((a,b)=>Math.hypot(a[0]-cx,a[1]-cy)-Math.hypot(b[0]-cx,b[1]-cy)||b[1]-a[1]);
        if(cells.length){
          const [hx,hy]=cells[0];hv.get('GX').setNumber(hx);hv.get('GY').setNumber(hy);place(hero,hx,hy);
          for(const k of ['PresPX0','PresPX1'])v.get(k).setNumber(hx);
          for(const k of ['PresPY0','PresPY1'])v.get(k).setNumber(hy);
        }
      }
      x=cx;y=cy;f.get('GX').setNumber(x);f.get('GY').setNumber(y);
      for(const k of ['PresEX0','PresEX1','EnemyCommitX'])v.get(k).setNumber(x);
      for(const k of ['PresEY0','PresEY1','EnemyCommitY'])v.get(k).setNumber(y);
    }
    place(foe,x,y);scene.__initialEnemyCentered=true;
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
        const size=tile.getBehavior('Resizable');size.setWidth(ts);size.setHeight(ts);
      }
      if(tile.getX()!==px||tile.getY()!==py)tile.setPosition(px,py);
      if(tile.getAngle()!==0)tile.setAngle(0);
    }
  }
  return {update,centerEnemy};
})();
