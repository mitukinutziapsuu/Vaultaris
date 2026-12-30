// Planning overlays use the same footprint builder as committed attacks.
globalThis.VaultarisTilePreview = (() => {
  function update(scene, pointer) {
    const sv=scene.getVariables(), vc=scene.__vc;
    const hide=() => {
      for(const o of [scene.__vaHoverPreview,scene.__vaTargetGuide]) if(o) { o.clear(); o.hide(true); }
    };
    const plan=vc?.plan;
    const id=sv.get('AttackSelected').getAsString() ||
      (sv.get('BuffSelected').getAsBoolean() ? plan?.skillId || '' : '');
    if(!vc || !id || sv.get('BattleState').getAsString()!=='PlayerPlanning' ||
      ['ActionCommitted','CombatSettingsOpen','BossPopOpen','TutModalOpen'].some(k=>sv.get(k).getAsBoolean())) return hide();
    const c=vc.ctx(), ts=sv.get('TileSize').getAsNumber() || 120;
    const ox=sv.get('OriginX').getAsNumber(), oy=sv.get('OriginY').getAsNumber();
    const cols=c.cols, rows=c.rows;
    const inside=(x,y)=>Number.isInteger(x)&&Number.isInteger(y)&&x>=0&&y>=0&&x<cols&&y<rows;
    const getObject=key=>{
      if(!scene[key]) {
        const o=scene.createObject('AspectPreview');
        if(!o) return null;
        o.setLayer(''); o.setZOrder(key==='__vaHoverPreview' ? 100000 : 99999); scene[key]=o;
      }
      const o=scene[key]; o.clear(); o.hide(false); o.setCoordinatesRelative(false); return o;
    };
    const main=getObject('__vaHoverPreview'), guide=getObject('__vaTargetGuide');
    if(!main || !guide) return hide();
    const draw=(o,x,y,fill,edge,kind='Attack')=>{
      if(!inside(x,y)) return;
      const color=kind==='Prop'?'243;198;107':kind==='Movement'?'103;223;186':'125;205;255';
      o.setFillColor(color); o.setFillOpacity(fill);
      o.setOutlineColor(color); o.setOutlineOpacity(edge); o.setOutlineSize(3);
      const a=ox+x*ts,b=oy+y*ts;
      o.drawRectangle(a+3,b+3,a+ts-3,b+ts-3);
    };
    const picks=id==='weapon' ? [] : (plan?.picks || []);
    const required=id==='weapon' ? [] : (plan?.required || vc.requiredAspects(id));
    const moved=picks.find(p=>p.tag==='Movement');
    const origin=moved ? {x:moved.x,y:moved.y} : {x:c.hx,y:c.hy};
    const dir=sv.get('LastMoveDirection').getAsString() || 'Up';
    const painted=new Set();
    const paint=(aspect,x,y)=>{
      const tag=aspect?.tag || 'Attack';
      let cells=tag==='Attack' ? VaultarisForcedCharge.attackCells(scene,
        id==='weapon' ? (sv.get('ResolvedWeaponId').getAsString() || 'unarmed') : (aspect?.compId || id),
        {x,y},origin,dir,id==='weapon') : [{x,y}];
      if(tag==='Movement'){
        cells=[];let a=c.hx,b=c.hy;
        while(a!==x){a+=Math.sign(x-a);cells.push({x:a,y:b});}
        while(b!==y){b+=Math.sign(y-b);cells.push({x:a,y:b});}
      }
      for(const p of cells) {
        const key=p.x+','+p.y;
        if(!inside(p.x,p.y) || painted.has(key)) continue;
        painted.add(key); draw(main,p.x,p.y,tag==='Prop' ? 77 : 128,255,tag);
      }
    };
    for(let i=0;i<picks.length;i++) paint(required[i] || {tag:picks[i].tag},picks[i].x,picks[i].y);
    if(id==='weapon' && sv.get('HasAttackProposal').getAsBoolean())
      paint({tag:'Attack'},sv.get('AttackTargetX').getAsNumber(),sv.get('AttackTargetY').getAsNumber());
    if(id!=='weapon' && !required.length) paint({tag:'Buff'},origin.x,origin.y);
    const aspect=id==='weapon' ? {tag:'Attack',compId:id} : required[picks.length];
    if(aspect && !(id==='weapon' && sv.get('HasAttackProposal').getAsBoolean())) {
      let legal;
      if(id==='weapon') {
        legal=[];
        const range=sv.get('WeaponAttackRange').getAsNumber() || 1;
        for(let x=0;x<cols;x++) for(let y=0;y<rows;y++) {
          if(VaultarisHeroRules.legalBasic(c,x,y,range,sv.get('WeaponRequiresLOS').getAsBoolean())) legal.push({x,y});
        }
      } else legal=vc.legalCells(id,aspect,c,plan);
      const wp=scene.getLayer('').convertCoords(pointer.x,pointer.y);
      const x=Math.floor((wp[0]-ox)/ts), y=Math.floor((wp[1]-oy)/ts);
      const overUI=VaultarisExportUi.isOverCombatUI(scene,pointer.x,pointer.y) ||
        ['BtnZoomIn','BtnZoomOut','BtnCenter'].some(n=>scene.getObjects(n).some(o=>
          !o.isHidden() && VaultarisExportUi.overButton(o,scene,pointer.x,pointer.y)));
      const hovered=!overUI && legal.some(p=>p.x===x&&p.y===y);
      if(hovered) paint(aspect,x,y);
      else if(!picks.length) for(const p of legal) draw(guide,p.x,p.y,25,105);
    }
    if(!painted.size) main.hide(true);
  }
  return {update};
})();
