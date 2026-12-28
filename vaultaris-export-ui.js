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
      for (const kind of ['short_button','long_button']) {
        for (const button of scene.getObjects(kind)) {
          if (button.getVariables().get('Target').getAsString() !== target) continue;
          button.setPosition(x,y); button.setSize(160,48);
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
      }
    });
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
    scene.__vaActionPanels ||= [];
    actions.forEach((name, i) => {
      const bg = first(scene, name + 'Bg'), label = first(scene, name);
      if (!bg || !label) return;
      let visual = scene.__vaActionPanels[i];
      if (!visual) {
        visual = scene.createObject('VAActionPanel');
        if (!visual) return;
        visual.setLayer('UI'); visual.setZOrder(-1);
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
  return {battle, utilityButtons, buttonTexture, overButton};
})();
