/* Short world-space feedback for actual parry resolutions. */
globalThis.VaultarisDeflection=(()=>{
  function trigger(scene,side){
    const token=scene.getObjects(side==='enemy'?'EnemyToken':'HeroToken')[0];
    if(!token)return;
    const v=scene.getVariables(),tv=token.getVariables();
    const ts=v.get('TileSize').getAsNumber()||120;
    const x=v.get('OriginX').getAsNumber()+(tv.get('GX').getAsNumber()+.5)*ts;
    const bottom=v.get('OriginY').getAsNumber()+(tv.get('GY').getAsNumber()+1)*ts;
    const list=scene.__deflections||(scene.__deflections=[]);
    list.push({side,x,y:bottom-ts*.52,top:bottom-ts*.95,ts,start:performance.now()});
  }
  function update(scene){
    const list=scene.__deflections;if(!list?.length)return;
    const layer=scene.getLayer('').getRendererObject(),now=performance.now();
    for(let i=list.length-1;i>=0;i--){
      const e=list[i],age=(now-e.start)/1000;
      if(age>=1.2){
        if(e.root){layer.removeChild(e.root);e.root.destroy({children:true});}
        list.splice(i,1);continue;
      }
      if(!e.root){
        e.root=new PIXI.Container();e.root.zIndex=9500;layer.addChild(e.root);
        e.slash=new PIXI.Graphics();e.root.addChild(e.slash);
        e.text=new PIXI.Text('Deflected!',{fontFamily:'VaultarisPixel, Georgia, serif',
          fontSize:24,fill:0xffdc83,stroke:0x35263a,strokeThickness:4,align:'center'});
        e.text.anchor.set(.5);e.root.addChild(e.text);
      }
      const g=e.slash;g.clear();
      const t=Math.min(1,age/.38);
      if(t<1){
        const dir=e.side==='enemy'?-1:1,scale=e.ts/120;
        g.position.set(e.x,e.y);g.scale.set(dir*scale,scale);
        g.rotation=(1-t)*-.32*dir;g.alpha=Math.min(1,(1-t)*3);
        const sweep=Math.min(1,t*3+.25),points=[];
        // A tapered, curved blade arc with a bright inner edge.
        for(let j=0;j<=20;j++){
          const u=j/20*sweep,x=-67+134*u,y=32-83*Math.sin(u*Math.PI*.78);
          points.push([x,y]);
        }
        const ribbon=thick=>{
          const p=[];
          for(let j=0;j<points.length;j++){
            const [x,y]=points[j],w=Math.sin(j/20*Math.PI)*thick;
            p.push(x,y-w);
          }
          for(let j=points.length-1;j>=0;j--){
            const [x,y]=points[j],w=Math.sin(j/20*Math.PI)*thick;
            p.push(x,y+w);
          }
          return p;
        };
        g.beginFill(0x4ac9ff,.35);g.drawPolygon(ribbon(14));g.endFill();
        g.beginFill(0x8deaff,.9);g.drawPolygon(ribbon(7));g.endFill();
        g.beginFill(0xffffff,1);g.drawPolygon(ribbon(2.5));g.endFill();
        if(t>.15)for(let j=0;j<6;j++){
          const a=j*1.17,rad=10+35*t;
          g.beginFill(j%2?0xffdc83:0xd3faff,1-t);
          g.drawRect(18+Math.cos(a)*rad,-15+Math.sin(a)*rad,3,3);g.endFill();
        }
      }else g.visible=false;
      if(t<1)g.visible=true;
      e.text.position.set(e.x,e.top-12-age*34);
      e.text.alpha=Math.min(1,(1.2-age)/.4);
    }
  }
  return {trigger,update};
})();
