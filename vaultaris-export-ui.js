/* Runtime-only UI adapter for the HTML5 export. The editable GDevelop project
   remains the source of truth for editor behaviors and events. */
globalThis.VaultarisExportUi = (() => {
  const root = 'assets/Buttons_batch2/';
  const actions = ['BtnMelee','BtnRanged','BtnSkill','BtnBuff'];
  const pointer = scene => {
    const input = scene.getGame().getInputManager();
    let x = input.getMouseX(), y = input.getMouseY();
    let down = input.isMouseButtonPressed(0);
    const touches = (input.getAllTouchIdentifiers() || []).filter(id => id !== 1);
    if (touches.length) {
      x = input.getTouchX(touches[0]); y = input.getTouchY(touches[0]); down = true;
    }
    return {x,y,down};
  };
  const first = (scene, name) => scene.getObjects(name)[0];
  function overButton(object, scene, x, y) {
    const layer = scene.getLayer(object.getLayer());
    const point = layer ? layer.convertCoords(x, y) : [x, y];
    return point[0] >= object.getAABBLeft() && point[0] <= object.getAABBRight() &&
      point[1] >= object.getAABBTop() && point[1] <= object.getAABBBottom();
  }
  // PanelSprite.setTexture only reads already-loaded textures. Load each state
  // first, and retain the previous texture until the new image is ready.
  function buttonTexture(object, name, scene) {
    const cache = scene.__vaButtonTextures ||= new Map();
    let texture = cache.get(name);
    if (!texture) {
      texture = scene.getGame().getImageManager().getOrLoadPIXITexture(name);
      cache.set(name, texture);
    }
    if (!texture || !texture.valid || object.__vaTexture === name) return false;
    object.setTexture(name, scene);
    object.__vaTexture = name;
    return true;
  }
  const textIn = (text, x, y, w, h) => {
    if (!text) return;
    text.setX(x); text.setY(y + (h - text.getHeight()) / 2);
    text.setWidth(w);
    const behavior = text.getBehavior('Text');
    if (behavior && behavior.setAlignment) behavior.setAlignment('center');
  };
  function utilityButtons(scene, mode) {
    const layer = scene.getLayer('UI');
    const right = layer.getCameraX() + layer.getCameraWidth()/2 - 16;
    const top = layer.getCameraY() - layer.getCameraHeight()/2 + 16;
    const items = mode === 'Battle'
      ? [['SettingsCombat','BtnSettingsCombat','CbtSettingsBg','Settings'],
         ['AlmanacCombat','BtnAlmanacCombat','CbtAlmanacBg','Almanac']]
      : [['BtnSettingsAdventure','BtnSettingsAdventure',null,'Settings'],
         ['BtnAlmanacAdventure','BtnAlmanacAdventure',null,'Almanac']];
    items.forEach(([target,labelName,legacy,name], index) => {
      const x = right - 160, y = top + index * 56;
      const showUtility = mode !== 'Battle' || !(
        scene.getVariables().get('CombatSettingsOpen').getAsBoolean() ||
        scene.getVariables().get('BossPopOpen').getAsBoolean() ||
        scene.getVariables().get('TutModalOpen').getAsBoolean());
      for (const kind of ['short_button','long_button']) {
        for (const button of scene.getObjects(kind)) {
          if (button.getVariables().get('Target').getAsString() !== target) continue;
          button.setPosition(x,y); button.setSize(160,48);
          if (mode === 'Battle') button.setOpacity(0);
        }
      }
      if (mode === 'Battle') {
        scene.__vaUtilityPanels ||= [];
        let visual = scene.__vaUtilityPanels[index];
        if (!visual) {
          visual = scene.createObject('VAActionPanel');
          if (visual) { visual.setLayer('UI'); scene.__vaUtilityPanels[index] = visual; }
        }
        if (visual) {
          visual.setPosition(x,y); visual.setSize(160,48); visual.setZOrder(20);
          visual.hide(!showUtility);
          const p = pointer(scene), pt = layer.convertCoords(p.x,p.y);
          const over = pt[0] >= x && pt[0] <= x+160 && pt[1] >= y && pt[1] <= y+48;
          buttonTexture(visual, root+'Button_Long_'+(over ? (p.down ? 'Pressed' : 'Hover') : 'Normal')+'.png',scene);
        }
      }
      // The old sprite backgrounds in Battle still serve as input targets.
      if (legacy) for (const bg of scene.getObjects(legacy)) {
        bg.setPosition(x,y); bg.setOpacity(0);
      }
      const label = first(scene,labelName);
      if (label) {
        label.getBehavior('Text').setText(name);
        textIn(label,x,y,160,48);
        if (mode === 'Battle') { label.setZOrder(30); label.hide(!showUtility); }
      }
    });
  }
  function attackPreview(scene, p) {
    const sv = scene.getVariables(), gv = scene.getGame().getVariables();
    let preview = scene.__vaHoverPreview;
    const hide = () => { if (preview) { preview.clear(); preview.hide(true); } };
    const id = sv.get('AttackSelected').getAsString() ||
      (sv.get('BuffSelected').getAsBoolean() ? (scene.__vc?.plan?.skillId || '') : '');
    if (!id || sv.get('BattleState').getAsString() !== 'PlayerPlanning' ||
        sv.get('ActionCommitted').getAsBoolean() || sv.get('CombatSettingsOpen').getAsBoolean() ||
        sv.get('BossPopOpen').getAsBoolean() || sv.get('TutModalOpen').getAsBoolean()) return hide();
    for (const name of ['BtnMeleeBg','BtnRangedBg','BtnSkillBg','BtnBuffBg','BtnConfirmMove',
      'BtnSettingsCombat','BtnAlmanacCombat','short_button','long_button','BtnZoomIn','BtnZoomOut','BtnCenter']) {
      for (const o of scene.getObjects(name)) {
        if (!o.isHidden() && overButton(o,scene,p.x,p.y)) return hide();
      }
    }
    const ts=sv.get('TileSize').getAsNumber() || 120, ox=sv.get('OriginX').getAsNumber(), oy=sv.get('OriginY').getAsNumber();
    const wp=scene.getLayer('').convertCoords(p.x,p.y);
    const x=Math.floor((wp[0]-ox)/ts), y=Math.floor((wp[1]-oy)/ts);
    const cols=sv.get('BoardCols').getAsNumber(), rows=sv.get('BoardRows').getAsNumber();
    if(x<0 || y<0 || x>=cols || y>=rows) return hide();
    const vc=scene.__vc, c=vc?.ctx();
    if (!c) return hide();
    let aspect={tag:'Attack',compId:id};
    if (id !== 'weapon') {
      const plan=vc.plan, stage=plan?.picks.length || 0;
      aspect=plan?.required[stage] || vc.requiredAspects(id)[0];
      if(!aspect) return hide();
    }
    let valid=false;
    if(id==='weapon') {
      const d=Math.max(Math.abs(x-c.hx),Math.abs(y-c.hy));
      const range=sv.get('WeaponAttackRange').getAsNumber() || 1;
      valid=d>=1 && d<=range && !vc.losBlocked(c.hx,c.hy,x,y,c);
    } else valid=vc.legalCells(id,aspect,c,vc.plan).some(t=>t.x===x && t.y===y);
    if(!valid) return hide();
    const attackId=id==='weapon' ? (sv.get('ResolvedWeaponId').getAsString() || 'unarmed') : (aspect.compId || id);
    const defs=gv.get(id==='weapon'?'WeaponDefinitions':'AttackDefinitions');
    let offsets=null;
    for(let i=0;i<defs.getChildrenCount();i++){
      const d=defs.getChildAt(i), key=id==='weapon'?'WeaponId':'AttackId';
      if(d.hasChild(key) && d.getChild(key).getAsString()===attackId && d.hasChild('ShapeOffsets')){
        offsets=d.getChild('ShapeOffsets'); break;
      }
    }
    if(!preview) {
      preview=scene.createObject('AspectPreview');
      if(!preview) return;
      preview.setLayer(''); preview.setZOrder(100000); scene.__vaHoverPreview=preview;
    }
    preview.clear(); preview.hide(false); preview.setCoordinatesRelative(false);
    const opacity=aspect.tag==='Prop' ? 77 : 128;
    preview.setFillColor('150;200;255'); preview.setFillOpacity(opacity);
    preview.setOutlineColor('150;200;255'); preview.setOutlineOpacity(opacity); preview.setOutlineSize(3);
    const draw=(gx,gy)=>{if(gx<0 || gy<0 || gx>=cols || gy>=rows)return;
      const a=ox+gx*ts,b=oy+gy*ts;preview.drawRectangle(a+3,b+3,a+ts-3,b+ts-3);};
    if(aspect.tag!=='Attack') {
      draw(x,y);
    } else if(attackId==='skill_sucker_punch'){
      const dx=x-c.hx,dy=y-c.hy;
      if(Math.max(Math.abs(dx),Math.abs(dy))===1){
        draw(x,y);
        if(dx===0 || dy===0){draw(x-dy,y+dx);draw(x+dy,y-dx);}
        else {draw(x-Math.sign(dx),y);draw(x,y-Math.sign(dy));}
      }
    } else if(offsets) {
      const dir=sv.get('LastMoveDirection').getAsString() || 'Up';
      for(let i=0;i<offsets.getChildrenCount();i++){
        const o=offsets.getChildAt(i),dx=o.getChild('DX').getAsNumber(),dy=o.getChild('DY').getAsNumber();
        let rx=dx,ry=dy;
        if(dir==='Right'){rx=-dy;ry=dx;} else if(dir==='Down'){rx=-dx;ry=-dy;} else if(dir==='Left'){rx=dy;ry=-dx;}
        draw(x+rx,y+ry);
      }
    } else draw(x,y);
  }
  function flashFeedback(scene, message) {
    let f=scene.__vaFeedback;
    if(!f){
      const text=scene.createObject('BattleInfoText');
      if(!text) return;
      text.setLayer('UI'); text.setZOrder(3000);
      f=scene.__vaFeedback={text,remaining:0};
    }
    f.message=message; f.remaining=500; f.elapsed=0;
    f.text.getBehavior('Text').setText(message);
    f.text.setColor('255;70;70'); f.text.hide(false);
  }
  function feedbackTick(scene,p) {
    const sv=scene.getVariables(), layer=scene.getLayer('UI'), point=layer.convertCoords(p.x,p.y);
    const just=p.down && !scene.__vaFeedbackDown;
    scene.__vaFeedbackDown=p.down;
    const planning=sv.get('BattleState').getAsString()==='PlayerPlanning' &&
      !sv.get('ActionCommitted').getAsBoolean() && !sv.get('CombatSettingsOpen').getAsBoolean() &&
      !sv.get('BossPopOpen').getAsBoolean() && !sv.get('TutModalOpen').getAsBoolean();
    if(just && planning){
      const over=(o)=>!o.isHidden() && overButton(o,scene,p.x,p.y);
      const buttonNames=['BtnMeleeBg','BtnRangedBg','BtnSkillBg','BtnBuffBg','BtnConfirmMove',
        'BtnSettingsCombat','BtnAlmanacCombat','CbtSettingsBg','CbtAlmanacBg',
        'short_button','long_button','BtnZoomIn','BtnZoomOut','BtnCenter','BtnCancelCharge'];
      let onUI=buttonNames.some(n=>scene.getObjects(n).some(over));
      if(scene.getObjects('BtnMeleeBg').some(over) && sv.get('BasicCooldown').getAsBoolean() && sv.get('ExtraAttacks').getAsNumber()<1)
        flashFeedback(scene,'Attack is on cooldown (1 turn)');
      else {
        for(const [name,valid,id] of [['BtnRangedBg','Skill1Valid','EquippedSkill1Id'],['BtnSkillBg','Skill2Valid','EquippedSkill2Id']]){
          if(scene.getObjects(name).some(over) && !sv.get(valid).getAsBoolean()){
            const sid=scene.getGame().getVariables().get(id).getAsString();
            const attack=scene.__vc?.tagsOf(sid).includes('Attack');
            flashFeedback(scene,attack?'Attack On Cooldown/Unavailable':'No Skill Charges Left');
          }
        }
        if(scene.getObjects('BtnBuffBg').some(over) && !sv.get('BuffAvailable').getAsBoolean())
          flashFeedback(scene,'No Skill Charges Left');
      }
      if(!onUI){
        const w=scene.getLayer('').convertCoords(p.x,p.y), ts=sv.get('TileSize').getAsNumber() || 120;
        const x=Math.floor((w[0]-sv.get('OriginX').getAsNumber())/ts);
        const y=Math.floor((w[1]-sv.get('OriginY').getAsNumber())/ts);
        if(x<0 || y<0 || x>=sv.get('BoardCols').getAsNumber() || y>=sv.get('BoardRows').getAsNumber())
          flashFeedback(scene,'Out Of Bounds - choose another tile');
      }
    }
    const f=scene.__vaFeedback;
    if(!f) return;
    const dt=Math.max(0,scene.getElapsedTime());
    if(f.remaining>0){
      f.elapsed+=dt; f.remaining=Math.max(0,500-f.elapsed);
      const color=Math.floor(f.elapsed/100)%2===0?'255;70;70':'255;255;255';
      f.text.getBehavior('Text').setText(f.message);
      f.text.hide(false);
      f.text.setColor(color);
      const width=Math.min(520,layer.getCameraWidth()-24);
      const x=layer.getCameraX()-width/2, y=layer.getCameraY()-layer.getCameraHeight()/2+150;
      textIn(f.text,x,y,width,40);
    } else f.text.hide(true);
  }
  function fitLargeBoard(scene, ui, input) {
    const sv = scene.getVariables();
    const cols = Math.round(sv.get('BoardCols').getAsNumber());
    const rows = Math.round(sv.get('BoardRows').getAsNumber());
    const ts = sv.get('TileSize').getAsNumber();
    if (cols < 9 || rows < 9 || !(ts > 0)) return;
    const world = scene.getLayer('');
    const w = ui.getWidth(), h = ui.getHeight();
    const key = [cols,rows,ts,w,h].join(':');
    if (scene.__vaFitKey !== key) {
      scene.__vaFitKey = key;
      scene.__vaFitActive = true;
      const zoom = Math.min(1, (w - 24) / (cols * ts), (h - 340) / (rows * ts));
      if (!(zoom > 0)) { scene.__vaFitActive = false; return; }
      const oldMin = scene.__vaOriginalMin ?? (sv.get('BattleZoomMin').getAsNumber() || 1);
      scene.__vaOriginalMin = oldMin;
      scene.__vaFitZoom = Math.min(oldMin, zoom);
      sv.get('BattleZoomMin').setNumber(scene.__vaFitZoom);
      sv.get('BattleZoom').setNumber(scene.__vaFitZoom);
      sv.get('BattleZoomTgt').setNumber(scene.__vaFitZoom);
    }
    if (input.down) scene.__vaFitActive = false;
    if (!scene.__vaFitActive) return;
    const z = scene.__vaFitZoom;
    world.setCameraZoom(z);
    world.setCameraX(sv.get('OriginX').getAsNumber() + cols * ts / 2);
    world.setCameraY(sv.get('OriginY').getAsNumber() + rows * ts / 2 + 120 / z);
  }
  function battle(scene) {
    utilityButtons(scene,'Battle');
    const layer = scene.getLayer('UI');
    if (!layer) return;
    const width = layer.getCameraWidth(), height = layer.getCameraHeight();
    if (!Number.isFinite(width) || width < 100 || height < 100) return;
    const left = layer.getCameraX() - width / 2;
    const top = layer.getCameraY() - height / 2;
    const gap = 8, pad = 12, bw = Math.min(125, (width - pad * 2 - gap) / 2), bh = 56;
    const columns = width >= 4 * bw + 3 * gap + 2 * pad ? 4 : 2;
    const rows = Math.ceil(4 / columns);
    // Keep the action group, confirmation and back controls inside the UI viewport.
    const groupW = columns * bw + (columns - 1) * gap;
    const backY = top + height - 48;
    const confirmY = backY - 56;
    const actionY = confirmY - gap - rows * (bh + gap) + gap;
    const p = pointer(scene);
    fitLargeBoard(scene, layer, p);
    const point = layer.convertCoords(p.x, p.y);
    attackPreview(scene,p);
    feedbackTick(scene,p);
    scene.__vaActionPanels ||= [];
    actions.forEach((name, i) => {
      const bg = first(scene, name + 'Bg'), label = first(scene, name);
      if (!bg || !label) return;
      let visual = scene.__vaActionPanels[i];
      if (!visual) {
        visual = scene.createObject('VAActionPanel');
        if (!visual) return;
        visual.setLayer('UI'); visual.setZOrder(10);
        scene.__vaActionPanels[i] = visual;
      }
      const x = left + (width - groupW) / 2 + (i % columns) * (bw + gap);
      const y = actionY + Math.floor(i / columns) * (bh + gap);
      bg.setX(x); bg.setY(y);
      bg.setRectangularCollisionMask(0,0,bw,bh);
      bg.setFillOpacity(0); bg.setOutlineOpacity(0); // Keep the input collision mask.
      visual.setPosition(x,y); visual.setSize(bw,bh);
      visual.hide(bg.isHidden());
      textIn(label,x,y,bw,bh);
      label.setZOrder(30);
      const sv = scene.getVariables();
      const basicCd = sv.get('BasicCooldown').getAsBoolean() && sv.get('ExtraAttacks').getAsNumber() < 1;
      const over = point[0] >= x && point[0] <= x+bw && point[1] >= y && point[1] <= y+bh;
      const chosen = sv.get('AttackSelected').getAsString();
      const gv = scene.getGame().getVariables();
      const selected = (i === 0 && chosen === 'weapon') ||
        (i === 1 && chosen !== '' && chosen === gv.get('EquippedSkill1Id').getAsString()) ||
        (i === 2 && chosen !== '' && chosen === gv.get('EquippedSkill2Id').getAsString()) ||
        (i === 3 && sv.get('BuffSelected').getAsBoolean());
      const state = i === 0 && basicCd ? 'Disabled' : over && p.down ? 'Pressed' :
        selected ? 'Selected' : over ? 'Hover' : 'Normal';
      buttonTexture(visual, root + 'Button_Long_' + state + '.png', scene);
      visual.setColor(selected ? '255;224;150' : '255;255;255');
      visual.setOpacity(i === 0 && basicCd ? 128 : 255);
      if (i === 0 && basicCd && over && p.down) {
        const info = first(scene, 'BattleInfoText');
        if (info) info.getBehavior('Text').setText('Attack is on cooldown (1 turn)');
      }
    });
    for (const [target,y,h] of [['BtnConfirmMove',confirmY,48],['BtnBack',backY,40]]) {
      const label = first(scene,target);
      for (const button of scene.getObjects('long_button')) {
        if (button.getVariables().get('Target').getAsString() !== target) continue;
        const w = Math.min(560, width - 2 * pad);
        const x = left + (width-w)/2;
        button.setPosition(x,y); button.setSize(w,h);
        textIn(label,x,y,w,h);
      }
    }
  }
  return {battle, utilityButtons, buttonTexture, overButton, flashFeedback, attackPreview};
})();
