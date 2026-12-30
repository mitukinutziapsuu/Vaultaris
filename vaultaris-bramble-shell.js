/* The Brambleback's shell breaks on the first absorbed hit. */
globalThis.VaultarisBrambleShell=(()=>{
  const duration=1.15;
  function install(data){
    const defs=data.variables.find(v=>v.name==='EnemyDefinitions')?.children||[];
    const field=(d,k)=>d.children?.find(c=>c.name===k);
    const d=defs.find(r=>field(r,'Id')?.value==='enemy_brambleback');
    if(d&&field(d,'EnemyShellHits'))field(d,'EnemyShellHits').value=1;
  }
  function broken(scene,foe){
    const uid=foe.getUniqueId();
    if(scene.__brambleBreak?.uid===uid)return;
    scene.__brambleBreak={start:performance.now(),uid};
    scene.__brambleDamage={uid,start:performance.now()};
  }
  function absorb(scene,foe){
    const v=foe.getVariables(),left=v.get('ShellHitsLeft').getAsNumber();
    if(v.get('CombatId').getAsString()!=='enemy_brambleback'||left<=0)return false;
    v.get('ShellHitsLeft').setNumber(0);
    broken(scene,foe);
    return true;
  }
  function update(scene){
    const foe=scene.getObjects('EnemyToken')[0],uid=foe?.getUniqueId();
    const isBramble=foe?.getVariables().get('CombatId').getAsString()==='enemy_brambleback';
    if(!isBramble){
      if(scene.__brambleFx)scene.__brambleFx.visible=false;
      scene.__brambleBreak=null;scene.__brambleDamage=null;scene.__brambleLast=null;
      return;
    }
    for(const n of ['ShieldIcon','ShieldBreakFx'])for(const o of scene.getObjects(n))o.hide(true);
    const left=foe.getVariables().get('ShellHitsLeft').getAsNumber();
    const last=scene.__brambleLast;
    // Catch a break made by any other resolution path as well.
    if(last?.uid===uid&&last.left>0&&left<=0)broken(scene,foe);
    scene.__brambleLast={uid,left};
    const art=scene.__worldArt?.sprites.get(uid),custom=art&&art.visible;
    const damage=scene.__brambleDamage;
    const fade=damage?.uid===uid?Math.min(1,(performance.now()-damage.start)/180):left<=0?1:0;
    const alpha=1-(1-180/255)*fade;
    if(custom)art.alpha=alpha;
    else foe.setOpacity(alpha*255);
    const x=custom?Math.min(art.x,art.x+art.scale.x*art.texture.width):foe.getX();
    const y=custom?art.y:foe.getY();
    const w=custom?Math.abs(art.scale.x)*art.texture.width:foe.getWidth();
    const h=custom?Math.abs(art.scale.y)*art.texture.height:foe.getHeight();
    let fx=scene.__brambleFx;
    if(!fx){
      fx=new PIXI.Graphics();fx.zIndex=9501;
      scene.getLayer('').getRendererObject().addChild(fx);scene.__brambleFx=fx;
    }
    fx.clear();
    const hit=scene.__brambleBreak,age=hit&&hit.uid===uid?(performance.now()-hit.start)/1000:Infinity;
    const breaking=age<duration;
    if(!breaking&&hit)scene.__brambleBreak=null;
    fx.visible=left>0||breaking;
    if(!fx.visible)return;
    const cx=x+w*.19,cy=y+h*.19,r=Math.min(w,h)*.17;
    const t=breaking?Math.max(0,Math.min(1,age/duration)):0;
    const outline=(ox,oy,s)=>[ox-s*.75,oy-s*.8,ox+s*.75,oy-s*.8,
      ox+s*.68,oy+s*.18,ox,oy+s,ox-s*.68,oy+s*.18];
    if(!breaking||t<.38){
      fx.lineStyle(Math.max(2,r*.09),0xd3a958,1);
      fx.beginFill(breaking?0xffe5a0:0x547b51,breaking?1-t:0.95);
      fx.drawPolygon(outline(cx,cy,r));fx.endFill();
      fx.lineStyle(Math.max(2,r*.06),0xf8d38a,1);
      fx.moveTo(cx,cy-r*.55);fx.lineTo(cx-r*.28,cy);fx.lineTo(cx+r*.22,cy+r*.15);fx.lineTo(cx-r*.12,cy+r*.68);
      if(breaking){fx.moveTo(cx-r*.28,cy);fx.lineTo(cx-r*.68,cy+r*.22);}
    }
    if(breaking){
      const p=Math.max(0,(t-.12)/.88);
      fx.lineStyle(0);
      for(let i=0;i<10;i++){
        const a=i*Math.PI*2/10,dist=r*(.3+p*2.1);
        const px=cx+Math.cos(a)*dist,py=cy+Math.sin(a)*dist+r*p*p;
        const k=r*(.25-.15*p);
        fx.beginFill(i%2?0xeac477:0x8ed7a1,1-p);
        fx.drawPolygon([px-k,py,px+k,py-k,px+k*.5,py+k]);fx.endFill();
      }
    }
  }
  return {install,absorb,broken,update};
})();
