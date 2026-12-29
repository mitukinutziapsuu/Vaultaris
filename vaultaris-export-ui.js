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
  // Some embedded browsers deliver pointer events without a matching mouse
  // move. Keep GDevelop's cursor and release at the actual canvas position.
  let inputGame = null, activePointer = null;
  const actionNames = ['BtnMeleeBg','BtnRangedBg','BtnSkillBg','BtnBuffBg'];
  // The legacy backgrounds are PrimitiveDrawings. Clearing them also changes
  // their bounds, so they must never be used to hit-test the visible buttons.
  function overAction(scene, name, x, y) {
    const rect = scene.__vaActionRects?.[actionNames.indexOf(name)];
    const layer = scene.getLayer('UI');
    if (!rect || !layer || rect.hidden) return false;
    const p = layer.convertCoords(x,y);
    return p[0] >= rect.x && p[0] <= rect.x + rect.w &&
      p[1] >= rect.y && p[1] <= rect.y + rect.h;
  }
  function syncPointer(event, phase) {
    if (!inputGame || inputGame.getSceneStack().getCurrentScene()?.getName() !== 'Battle') return;
    const canvas = phase === 'up' || phase === 'move' ? activePointer?.canvas || event.target : event.target;
    if (!(canvas instanceof HTMLCanvasElement) || !event.isPrimary || event.button > 0) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = (event.clientX - rect.left) * inputGame.getGameResolutionWidth() / rect.width;
    const y = (event.clientY - rect.top) * inputGame.getGameResolutionHeight() / rect.height;
    const input = inputGame.getInputManager();
    input.onMouseMove(x, y);
    if (phase === 'down') {
      const scene = inputGame.getSceneStack().getCurrentScene();
      const button = actionNames.find(name => overAction(scene,name,x,y));
      activePointer = {id:event.pointerId, canvas, button, scene, x, y};
      input.onMouseButtonPressed(0);
    } else if (phase === 'up' && activePointer?.id === event.pointerId) {
      const {button, scene, x:downX, y:downY} = activePointer;
      if (button && scene === inputGame.getSceneStack().getCurrentScene() &&
          overAction(scene,button,x,y)) scene.__vaActionClick = button;
      if (!button && scene === inputGame.getSceneStack().getCurrentScene() &&
          Math.hypot(x-downX,y-downY)<14 && globalThis.VaultarisForcedCharge?.lockId(scene))
        globalThis.VaultarisForcedCharge.pick(scene,x,y);
      input.onMouseButtonReleased(0);
      activePointer = null;
    }
  }
  if (typeof document !== 'undefined') {
    document.addEventListener('pointerdown', e => syncPointer(e,'down'), true);
    document.addEventListener('pointermove', e => syncPointer(e,'move'), true);
    document.addEventListener('pointerup', e => syncPointer(e,'up'), true);
    document.addEventListener('pointercancel', () => {
      if (activePointer && inputGame) inputGame.getInputManager().onMouseButtonReleased(0);
      activePointer = null;
    }, true);
  }
  function overButton(object, scene, x, y) {
    if (!object) return false;
    const layer = scene.getLayer(object.getLayer());
    const point = layer ? layer.convertCoords(x, y) : [x, y];
    return point[0] >= object.getAABBLeft() && point[0] <= object.getAABBRight() &&
      point[1] >= object.getAABBTop() && point[1] <= object.getAABBBottom();
  }
  // Generated sprite collision tests do not follow the resized panel hitboxes.
  // Use the same UI rectangle that is drawn for these action buttons.
  function actionHit(scene, name) {
    // Action buttons are dispatched on pointer release below. Do not let the
    // generated mouse-release events toggle the same action a second time.
    if (actionNames.includes(name)) return false;
    const p = pointer(scene);
    return overButton(first(scene, name), scene, p.x, p.y);
  }
  function isOverCombatUI(scene, x, y) {
    // Test the rendered panels, whose bounds are independent of the old
    // PrimitiveDrawing collision masks.
    if (actionNames.some(name => overAction(scene,name,x,y))) return true;
    const panels = [...(scene.__vaUtilityPanels || [])];
    if (panels.some(o => o && !o.isHidden() && overButton(o,scene,x,y))) return true;
    const names = ['BtnConfirmMove','BtnZoomIn','BtnZoomOut','BtnCenter',
      'BtnCancelCharge','long_button','short_button','BtnBossNext','BtnBossStay'];
    return names.some(name => scene.getObjects(name).some(o =>
      !o.isHidden() && overButton(o,scene,x,y)));
  }
  function dispatchAction(scene) {
    const name = scene.__vaActionClick;
    if (!name) return;
    scene.__vaActionClick = null;
    const v = scene.getVariables();
    const record = scene.__vaLastAction = {name, before:v.get('AttackSelected').getAsString()};
    if (v.get('BattleState').getAsString() !== 'PlayerPlanning' ||
        ['ActionCommitted','CombatSettingsOpen','BossPopOpen','TutModalOpen'].some(k=>v.get(k).getAsBoolean())) return;
    if (globalThis.VaultarisForcedCharge?.lockId(scene)) {
      return flashFeedback(scene,'Forced charge — finish the selected skill');
    }
    const code = gdjs.BattleCode;
    if (name === 'BtnMeleeBg') {
      if (v.get('BasicCooldown').getAsBoolean() && v.get('ExtraAttacks').getAsNumber()<1)
        return flashFeedback(scene,'Attack is on cooldown (1 turn)');
      code.eventsList53(scene);
    } else if (name === 'BtnRangedBg') code.eventsList55(scene);
    else if (name === 'BtnSkillBg') code.eventsList57(scene);
    else if (name === 'BtnBuffBg') {
      if (!v.get('BuffAvailable').getAsBoolean()) return flashFeedback(scene,'No Skill Charges Left');
      code.eventsList59(scene);
    }
    record.after = v.get('AttackSelected').getAsString();
    record.valid = [v.get('Skill1Valid').getAsBoolean(),v.get('Skill2Valid').getAsBoolean()];
    record.ids = ['EquippedSkill1Id','EquippedSkill2Id'].map(k=>scene.getGame().getVariables().get(k).getAsString());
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
  function cameraIcon(scene, layer) {
    const center = first(scene,'BtnCenter');
    if (!center || center.isHidden()) { scene.__vaCenterIcon?.hide(true); return; }
    let icon = scene.__vaCenterIcon;
    if (!icon) {
      icon = scene.createObject('AspectPreview');
      if (!icon) return;
      icon.setLayer('UI'); icon.setZOrder(35); scene.__vaCenterIcon = icon;
    }
    center.setOpacity(0);
    icon.clear(); icon.hide(false); icon.setCoordinatesRelative(false);
    icon.setFillColor('125;240;255'); icon.setFillOpacity(255); icon.setOutlineOpacity(0);
    const x=center.getX()+28, y=center.getY()+28;
    // Four corners, cardinal ticks and a center dot stay sharp at every scale.
    for (const sx of [-1,1]) for (const sy of [-1,1]) {
      const a=x+sx*14,b=y+sy*14;
      icon.drawRectangle(Math.min(a,a-sx*6),Math.min(b,b-sy*2),Math.max(a,a-sx*6),Math.max(b,b-sy*2));
      icon.drawRectangle(Math.min(a,a-sx*2),Math.min(b,b-sy*6),Math.max(a,a-sx*2),Math.max(b,b-sy*6));
    }
    icon.drawRectangle(x-2,y-2,x+2,y+2);
    icon.drawRectangle(x-1,y-19,x+1,y-11); icon.drawRectangle(x-1,y+11,x+1,y+19);
    icon.drawRectangle(x-19,y-1,x-11,y+1); icon.drawRectangle(x+11,y-1,x+19,y+1);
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
    const ts=sv.get('TileSize').getAsNumber() || 120, ox=sv.get('OriginX').getAsNumber(), oy=sv.get('OriginY').getAsNumber();
    const wp=scene.getLayer('').convertCoords(p.x,p.y);
    let x=Math.floor((wp[0]-ox)/ts), y=Math.floor((wp[1]-oy)/ts);
    const cols=sv.get('BoardCols').getAsNumber(), rows=sv.get('BoardRows').getAsNumber();
    const vc=scene.__vc, c=vc?.ctx();
    if (!c) return hide();
    let aspect={tag:'Attack',compId:id};
    if (id !== 'weapon') {
      const plan=vc.plan, stage=plan?.picks.length || 0;
      aspect=plan?.required[stage] || vc.requiredAspects(id)[0];
      if(!aspect) return hide();
    }
    const overUI = isOverCombatUI(scene,p.x,p.y) || ['BtnZoomIn','BtnZoomOut','BtnCenter']
      .some(n=>scene.getObjects(n).some(o=>!o.isHidden() && overButton(o,scene,p.x,p.y)));
    let valid=!overUI && x>=0 && y>=0 && x<cols && y<rows;
    if(valid && id==='weapon') {
      const d=Math.max(Math.abs(x-c.hx),Math.abs(y-c.hy));
      const range=sv.get('WeaponAttackRange').getAsNumber() || 1;
      valid=d>=1 && d<=range && !vc.losBlocked(c.hx,c.hy,x,y,c);
    } else if(valid) valid=vc.legalCells(id,aspect,c,vc.plan).some(t=>t.x===x && t.y===y);
    // Keep the committed selection visible while the pointer travels to Commit.
    if (!valid) {
      const plan=vc.plan, n=plan?.picks.length || 0;
      if (id==='weapon' && sv.get('HasAttackProposal').getAsBoolean()) {
        x=sv.get('AttackTargetX').getAsNumber(); y=sv.get('AttackTargetY').getAsNumber();
        valid=x>=0 && y>=0 && x<cols && y<rows;
      } else if (plan && n) {
        const pick=plan.picks[n-1]; x=pick.x; y=pick.y;
        aspect=plan.required[n-1]; valid=!!aspect && x>=0 && y>=0 && x<cols && y<rows;
      }
    }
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
      let onUI=isOverCombatUI(scene,p.x,p.y) || buttonNames.some(n=>scene.getObjects(n).some(over));
      if(overAction(scene,'BtnMeleeBg',p.x,p.y) && sv.get('BasicCooldown').getAsBoolean() && sv.get('ExtraAttacks').getAsNumber()<1)
        flashFeedback(scene,'Attack is on cooldown (1 turn)');
      else {
        for(const [name,valid,id] of [['BtnRangedBg','Skill1Valid','EquippedSkill1Id'],['BtnSkillBg','Skill2Valid','EquippedSkill2Id']]){
          if(overAction(scene,name,p.x,p.y) && !sv.get(valid).getAsBoolean()){
            const sid=scene.getGame().getVariables().get(id).getAsString();
            const attack=scene.__vc?.tagsOf(sid).includes('Attack');
            flashFeedback(scene,attack?'Attack On Cooldown/Unavailable':'No Skill Charges Left');
          }
        }
        if(overAction(scene,'BtnBuffBg',p.x,p.y) && !sv.get('BuffAvailable').getAsBoolean())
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
      const x=layer.getCameraX()-width/2, y=layer.getCameraY()-layer.getCameraHeight()/2+190;
      textIn(f.text,x,y,width,40);
    } else f.text.hide(true);
  }
  function fitLargeBoard(scene, ui, input) {
    const sv = scene.getVariables();
    const cols = Math.round(sv.get('BoardCols').getAsNumber());
    const rows = Math.round(sv.get('BoardRows').getAsNumber());
    const ts = sv.get('TileSize').getAsNumber();
    if (cols < 1 || rows < 1 || !(ts > 0)) return;
    const world = scene.getLayer('');
    const w = ui.getCameraWidth(), h = ui.getCameraHeight();
    const key = [cols,rows,ts,w,h].join(':');
    if (scene.__vaFitKey !== key) {
      scene.__vaFitKey = key;
      scene.__vaFitActive = true;
      const zoom = Math.min(1, (w - 32) / (cols * ts), (h - 420) / (rows * ts));
      if (!(zoom > 0)) { scene.__vaFitActive = false; return; }
      const oldMin = scene.__vaOriginalMin ?? (sv.get('BattleZoomMin').getAsNumber() || 1);
      scene.__vaOriginalMin = oldMin;
      scene.__vaFitZoom = Math.min(oldMin, zoom);
      sv.get('BattleZoomMin').setNumber(scene.__vaFitZoom);
      sv.get('BattleZoom').setNumber(scene.__vaFitZoom);
      sv.get('BattleZoomTgt').setNumber(scene.__vaFitZoom);
    }
    // Only explicit input leaves the initial board frame. The generated zoom
    // controller also changes its target during scene setup.
    const zoomButton = ['BtnZoomIn','BtnZoomOut'].some(n => scene.getObjects(n)
      .some(o => !o.isHidden() && overButton(o,scene,input.x,input.y)));
    const touches = scene.getGame().getInputManager().getAllTouchIdentifiers() || [];
    if ((input.down && zoomButton) || touches.filter(t=>t!==1).length >= 2)
      scene.__vaFitActive = false;
    if (!scene.__vaFitActive) return;
    const z = scene.__vaFitZoom;
    world.setCameraZoom(z);
    world.setCameraX(sv.get('OriginX').getAsNumber() + cols * ts / 2);
    world.setCameraY(sv.get('OriginY').getAsNumber() + rows * ts / 2 - 10 / z);
  }
  function anchorBattleText(scene, ui) {
    const w=Math.min(600,ui.getCameraWidth()-32), x=ui.getCameraX()-w/2;
    const top=ui.getCameraY()-ui.getCameraHeight()/2;
    for (const [name,y,h] of [['TitleText',12,40],['BattleInfoText',54,36],
      ['EnergyText',90,32],['BuffStatusText',122,32],['ChargeStatusText',154,34],
      ['BtnCancelCharge',188,32]]) {
      const o=scene.getObjects(name)[0];
      if (o) {
        textIn(o,x,top+y,w,h);
        try { o.setTextAlignment('center'); } catch (e) {}
        o.setZOrder(32);
      }
    }
  }
  function battle(scene) {
    inputGame = scene.getGame();
    dispatchAction(scene);
    utilityButtons(scene,'Battle');
    const layer = scene.getLayer('UI');
    if (!layer) return;
    cameraIcon(scene,layer);
    const width = layer.getCameraWidth(), height = layer.getCameraHeight();
    if (!Number.isFinite(width) || width < 100 || height < 100) return;
    const left = layer.getCameraX() - width / 2;
    const top = layer.getCameraY() - height / 2;
    const gap = 8, pad = 12, columns = width >= 640 ? 4 : 2;
    const bw = Math.min(200, (width - 2*pad - (columns-1)*gap) / columns), bh = 64;
    const rows = Math.ceil(4 / columns);
    // Keep the action group, confirmation and back controls inside the UI viewport.
    const groupW = columns * bw + (columns - 1) * gap;
    const backY = top + height - 48;
    const confirmY = backY - 56;
    const actionY = confirmY - gap - rows * (bh + gap) + gap;
    const p = pointer(scene);
    fitLargeBoard(scene, layer, p);
    anchorBattleText(scene,layer);
    const point = layer.convertCoords(p.x, p.y);
    attackPreview(scene,p);
    feedbackTick(scene,p);
    scene.__vaActionPanels ||= [];
    scene.__vaActionRects ||= [];
    let glow = scene.__vaSelectionGlow;
    if (!glow) {
      glow = scene.createObject('AspectPreview');
      if (glow) { glow.setLayer('UI'); glow.setZOrder(12); scene.__vaSelectionGlow = glow; }
    }
    if (glow) { glow.clear(); glow.hide(true); }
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
      scene.__vaActionRects[i] = {x,y,w:bw,h:bh,hidden:bg.isHidden()};
      bg.setX(x); bg.setY(y);
      // Changing fill opacity does not erase shapes already drawn by the
      // generated events. Clear that legacy drawing before keeping its hitbox.
      if (typeof bg.clear === 'function') bg.clear();
      bg.setRectangularCollisionMask(0,0,bw,bh);
      bg.setFillOpacity(0); bg.setOutlineOpacity(0); // Keep the input collision mask.
      visual.setPosition(x,y); visual.setSize(bw,bh);
      visual.hide(bg.isHidden());
      textIn(label,x,y,bw,bh);
      try { label.setCharacterSize(22); } catch (e) {}
      label.setZOrder(30);
      const sv = scene.getVariables();
      const gv = scene.getGame().getVariables();
      const basicCd = sv.get('BasicCooldown').getAsBoolean() && sv.get('ExtraAttacks').getAsNumber() < 1;
      const forced = globalThis.VaultarisForcedCharge?.lockId(scene);
      const forcedButton = forced && (i === 1 && gv.get('EquippedSkill1Id').getAsString() === forced ||
        i === 2 && gv.get('EquippedSkill2Id').getAsString() === forced);
      const unavailable = !!(forced && !forcedButton) || [basicCd, !sv.get('Skill1Valid').getAsBoolean(),
        !sv.get('Skill2Valid').getAsBoolean(), !sv.get('BuffAvailable').getAsBoolean()][i] && !forcedButton;
      const over = point[0] >= x && point[0] <= x+bw && point[1] >= y && point[1] <= y+bh;
      const chosen = sv.get('AttackSelected').getAsString();
      const selected = (i === 0 && chosen === 'weapon') ||
        (i === 1 && chosen !== '' && chosen === gv.get('EquippedSkill1Id').getAsString()) ||
        (i === 2 && chosen !== '' && chosen === gv.get('EquippedSkill2Id').getAsString()) ||
        (i === 3 && sv.get('BuffSelected').getAsBoolean());
      // The imported Selected frame contains GDevelop's placeholder logo.
      // Keep the clean button art and draw the cyan selection state separately.
      const state = unavailable ? 'Disabled' : selected ? 'Normal' :
        over && p.down ? 'Pressed' : over ? 'Hover' : 'Normal';
      buttonTexture(visual, root + 'Button_Long_' + state + '.png', scene);
      visual.setColor(selected ? '100;255;255' : '255;255;255');
      visual.setOpacity(unavailable ? 128 : 255);
      if (selected && glow && !bg.isHidden()) {
        glow.hide(false); glow.setCoordinatesRelative(false);
        glow.setFillColor('30;220;255'); glow.setFillOpacity(55);
        glow.setOutlineColor('65;235;255'); glow.setOutlineOpacity(230);
        glow.setOutlineSize(3); glow.drawRectangle(x+3,y+3,x+bw-3,y+bh-3);
      }
      try {
        label.setOpacity(unavailable ? 128 : 255);
        label.setColor(selected ? '120;245;255' : '255;255;255');
      } catch (e) {}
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
  return {battle, utilityButtons, buttonTexture, overButton, overAction, actionHit, isOverCombatUI, flashFeedback, attackPreview};
})();
