/* Runtime-only UI adapter for the HTML5 export. The editable GDevelop project
   remains the source of truth for editor behaviors and events. */
globalThis.VaultarisExportUi = (() => {
  function ensureHeroWeapon(game) {
    const v=game.getVariables(), hero=v.get('SelectedHeroId').getAsString();
    const id=({hero_bully:'unarmed',hero_hobbyist:'stone',hero_grimoire_reader:'grimoire'})[hero] || 'unarmed';
    if(v.get('EquippedWeaponId').getAsString()!==id) v.get('EquippedWeaponId').setString(id);
    return id;
  }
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
  function tutorialFocus(scene, rects) {
    for (const old of scene.getObjects('TutFocus')) old.hide(true);
    scene.__vaFocusRects=rects;
    if(scene.__vaFocusFrame) return;
    scene.__vaFocusFrame=requestAnimationFrame(()=>{
      scene.__vaFocusFrame=0;
      if(scene.getGame().getSceneStack().getCurrentScene()===scene)
        drawTutorialFocus(scene,scene.__vaFocusRects || []);
    });
  }
  function drawTutorialFocus(scene, rects) {
    let d=scene.__vaTutorialFocus;
    if(!rects.length) { if(d) d.style.display='none'; return; }
    const canvas=document.querySelector('canvas');
    if(!canvas) return;
    if(!d) {
      d=document.createElementNS('http://www.w3.org/2000/svg','svg');
      Object.assign(d.style,{position:'fixed',pointerEvents:'none',zIndex:'20',overflow:'hidden'});
      document.body.appendChild(d); scene.__vaTutorialFocus=d;
      const watch=()=>{
        if(scene.getGame().getSceneStack().getCurrentScene()!==scene) { d.remove(); return; }
        requestAnimationFrame(watch);
      };
      requestAnimationFrame(watch);
    }
    const cb=canvas.getBoundingClientRect(), game=scene.getGame();
    const rw=game.getGameResolutionWidth(), rh=game.getGameResolutionHeight();
    Object.assign(d.style,{display:'block',left:cb.left+'px',top:cb.top+'px',width:cb.width+'px',height:cb.height+'px'});
    d.setAttribute('viewBox','0 0 '+rw+' '+rh);
    const sv=scene.getVariables(), lesson=sv.get('TutLessonId').getAsString();
    const boundsOf=objects=>{
      const boxes=objects.filter(o=>o && !o.isHidden()).map(o=>o.getRendererObject?.()?.getBounds()).filter(Boolean);
      if(!boxes.length) return null;
      const x=Math.min(...boxes.map(b=>b.x)), y=Math.min(...boxes.map(b=>b.y));
      const r=Math.max(...boxes.map(b=>b.x+b.width)), b=Math.max(...boxes.map(b=>b.y+b.height));
      return {x,y,w:r-x,h:b-y,__screen:true};
    };
    if(scene.getName()==='Battle' && lesson==='battle_grid') {
      const board=boundsOf(scene.getObjects('Tile'));
      if(board) rects=[board];
    } else if(scene.getName()==='Battle' && ['battle_action','battle_buff'].includes(lesson)) {
      const panels=scene.__vaActionPanels || [];
      const actual=(lesson==='battle_buff'?[panels[3]]:panels).map(o=>boundsOf([o])).filter(Boolean);
      if(actual.length) rects=actual;
    } else if(scene.getName()==='Battle' && lesson==='battle_stay_move') {
      const hero=scene.getObjects('HeroToken')[0], hv=hero?.getVariables();
      if(hv) {
        const x=hv.get('GX').getAsNumber(), y=hv.get('GY').getAsNumber();
        const tile=scene.getObjects('Tile').find(o=>o.getVariables().get('GX').getAsNumber()===x &&
          o.getVariables().get('GY').getAsNumber()===y);
        const actual=boundsOf([tile]); if(actual) rects=[actual];
      }
    } else if(scene.getName()==='Battle' && ['battle_confidence','battle_commit'].includes(lesson)) {
      const target=lesson==='battle_confidence'?scene.getObjects('EnergyText'):
        [...scene.getObjects('long_button'),...scene.getObjects('short_button')]
          .filter(o=>o.getVariables().get('Target').getAsString()==='BtnConfirmMove');
      const actual=boundsOf(target); if(actual) rects=[actual];
    } else if(scene.getName()==='Adventure' && ['adv_move','adv_explore'].includes(lesson)) {
      const ts=sv.get('AdvTile').getAsNumber() || 120, x=sv.get('AdvGX').getAsNumber()*ts,
        y=sv.get('AdvGY').getAsNumber()*ts;
      const tiles=['GrassTile','DirtTile','WallTile','TreeTile','RockTile','WaterTile','BridgeTile','GrassDarkTile','Tile_batch2','WdTile']
        .flatMap(n=>scene.getObjects(n));
      const tile=tiles.find(o=>Math.abs(o.getX()-x)<2 && Math.abs(o.getY()-y)<2);
      const actual=boundsOf([tile]); if(actual) rects=[actual];
    } else if(lesson==='adv_levelprog') {
      const button=scene.getObjects('long_button').find(o=>o.getVariables().get('Target').getAsString()==='BtnBossNext');
      const actual=boundsOf([button]); if(actual) rects=[actual];
    }
    // Renderer bounds are in game screen coordinates, already accounting for
    // the combat camera and zoom. Convert the remaining UI rectangles once.
    const ui=scene.getLayer('UI'), left=ui.getCameraX()-ui.getCameraWidth()/2,
      top=ui.getCameraY()-ui.getCameraHeight()/2, sx=rw/ui.getCameraWidth(), sy=rh/ui.getCameraHeight();
    const boxes=rects.map(r=>r.__screen?r:({x:(r.x-left)*sx,y:(r.y-top)*sy,w:r.w*sx,h:r.h*sy}));
    const popup=boundsOf(scene.getObjects('Tutorial_Sprites'));
    const mask=popup?'<defs><mask id="va-focus-mask"><rect width="100%" height="100%" fill="white"/><rect x="'+popup.x+'" y="'+popup.y+'" width="'+popup.w+'" height="'+popup.h+'" fill="black"/></mask></defs>':'';
    d.innerHTML=mask+'<g fill="none" stroke="#64e6ff" stroke-width="3"'+(popup?' mask="url(#va-focus-mask)"':'')+'>'+
      boxes.filter(r=>r && r.w>0 && r.h>0).map(r=>'<rect x="'+(r.x-2)+'" y="'+(r.y-2)+'" width="'+(r.w+4)+'" height="'+(r.h+4)+'"/>').join('')+'</g>';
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
  // PanelSprite reads already-loaded textures. Its default texture is the
  // engine's invalid image until the resource finishes loading.
  function primeButtonTextures(game) {
    const manager = game.getImageManager();
    for (const shape of ['Long','Square','Tab']) for (const state of ['Normal','Hover','Pressed','Disabled','Selected'])
      manager.getOrLoadPIXITexture(root+'Button_'+shape+'_'+state+'.png');
  }
  function buttonTexture(object, name, scene) {
    const manager = scene.getGame().getImageManager();
    const cache = scene.__vaButtonTextures ||= new Map();
    let texture = cache.get(name);
    if (!texture) {
      texture = manager.getOrLoadPIXITexture(name);
      if (texture && texture !== manager.getInvalidPIXITexture()) cache.set(name, texture);
    }
    if (!texture || texture === manager.getInvalidPIXITexture() || !texture.valid) {
      const normal = name.replace(/_(Hover|Pressed|Disabled|Selected)\.png$/, '_Normal.png');
      const fallback = manager.getOrLoadPIXITexture(normal);
      if (!fallback || fallback === manager.getInvalidPIXITexture() || !fallback.valid) return false;
      if (!object.__vaTexture) { object.setTexture(normal,scene); object.__vaTexture=normal; }
      return false;
    }
    if (object.__vaTexture === name) return true;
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
  function attackPreview(scene, p) { return VaultarisTilePreview.update(scene,p); }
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
  return {battle, utilityButtons, buttonTexture, primeButtonTextures, tutorialFocus, ensureHeroWeapon, overButton, overAction, actionHit, isOverCombatUI, flashFeedback, attackPreview};
})();
