gdjs.HubCode = {};
gdjs.HubCode.localVariables = [];
gdjs.HubCode.idToCallbackMap = new Map();
gdjs.HubCode.GDTitleTextObjects1= [];
gdjs.HubCode.GDTitleTextObjects2= [];
gdjs.HubCode.GDTitleTextObjects3= [];
gdjs.HubCode.GDBtnBackObjects1= [];
gdjs.HubCode.GDBtnBackObjects2= [];
gdjs.HubCode.GDBtnBackObjects3= [];
gdjs.HubCode.GDHeroHubTextObjects1= [];
gdjs.HubCode.GDHeroHubTextObjects2= [];
gdjs.HubCode.GDHeroHubTextObjects3= [];
gdjs.HubCode.GDBtnChangeHeroObjects1= [];
gdjs.HubCode.GDBtnChangeHeroObjects2= [];
gdjs.HubCode.GDBtnChangeHeroObjects3= [];
gdjs.HubCode.GDBtnStartBattleObjects1= [];
gdjs.HubCode.GDBtnStartBattleObjects2= [];
gdjs.HubCode.GDBtnStartBattleObjects3= [];
gdjs.HubCode.GDHeroLevelTextObjects1= [];
gdjs.HubCode.GDHeroLevelTextObjects2= [];
gdjs.HubCode.GDHeroLevelTextObjects3= [];
gdjs.HubCode.GDHeroEquipTextObjects1= [];
gdjs.HubCode.GDHeroEquipTextObjects2= [];
gdjs.HubCode.GDHeroEquipTextObjects3= [];
gdjs.HubCode.GDMenuBgObjects1= [];
gdjs.HubCode.GDMenuBgObjects2= [];
gdjs.HubCode.GDMenuBgObjects3= [];
gdjs.HubCode.GDMenuDimObjects1= [];
gdjs.HubCode.GDMenuDimObjects2= [];
gdjs.HubCode.GDMenuDimObjects3= [];
gdjs.HubCode.GDlong_9595buttonObjects1= [];
gdjs.HubCode.GDlong_9595buttonObjects2= [];
gdjs.HubCode.GDlong_9595buttonObjects3= [];
gdjs.HubCode.GDshort_9595buttonObjects1= [];
gdjs.HubCode.GDshort_9595buttonObjects2= [];
gdjs.HubCode.GDshort_9595buttonObjects3= [];
gdjs.HubCode.GDBtnTabPanelObjects1= [];
gdjs.HubCode.GDBtnTabPanelObjects2= [];
gdjs.HubCode.GDBtnTabPanelObjects3= [];
gdjs.HubCode.GDPanelStandardObjects1= [];
gdjs.HubCode.GDPanelStandardObjects2= [];
gdjs.HubCode.GDPanelStandardObjects3= [];
gdjs.HubCode.GDPanelWideObjects1= [];
gdjs.HubCode.GDPanelWideObjects2= [];
gdjs.HubCode.GDPanelWideObjects3= [];
gdjs.HubCode.GDPanelStripObjects1= [];
gdjs.HubCode.GDPanelStripObjects2= [];
gdjs.HubCode.GDPanelStripObjects3= [];


gdjs.HubCode.userFunc0x30954d8 = function GDJSInlineCode(runtimeScene) {
"use strict";
  // PRE-8I FIX 2B CORRECTIVE — touch/mouse arbitration, first in the sheet: a touch-derived mouse press
  // is released every frame while any finger is down, so a pinch can never navigate from the Hub.
  // A genuine single-finger tap is replayed as one trusted press on release.
  const im = runtimeScene.getGame().getInputManager();
  const MOUSE_TOUCH = (gdjs.InputManager && gdjs.InputManager.MOUSE_TOUCH_ID !== undefined) ? gdjs.InputManager.MOUSE_TOUCH_ID : 1;
  const ids = (im.getAllTouchIdentifiers() || []).filter(function (tid) { return tid !== MOUSE_TOUCH; });
  const st = runtimeScene.__pre8i2cTouch || (runtimeScene.__pre8i2cTouch = { down: false, multi: false, x: 0, y: 0, synth: false });
  const LEFT = (gdjs.InputManager && gdjs.InputManager.MOUSE_LEFT_BUTTON !== undefined) ? gdjs.InputManager.MOUSE_LEFT_BUTTON : 0;
  if (ids.length > 0) {
    const a = ids[0];
    const baseLayer = runtimeScene.getLayer('');
    const borderX = baseLayer.getCameraX() - baseLayer.getCameraWidth() / 2;
    const borderY = baseLayer.getCameraY() - baseLayer.getCameraHeight() / 2;
    if (!st.down) { st.bx = borderX; st.by = borderY; }
    st.x = im.getTouchX(a) + st.bx;
    st.y = im.getTouchY(a) + st.by;
    if (ids.length >= 2) st.multi = true;
    st.down = true;
    st.synth = false;
    im.onMouseButtonReleased(LEFT);
  } else if (st.down) {
    st.down = false;
    const tap = !st.multi;
    st.multi = false;
    if (tap && st.x > 0) {
      im.onMouseMove(st.x, st.y);
      im.onMouseButtonPressed(LEFT);
      st.synth = 2;
    }
  } else if (st.synth > 0) {
    st.synth -= 1;
    if (st.synth === 0) im.onMouseButtonReleased(LEFT);
  }
  try { runtimeScene.getVariables().get('PinchActive').setBoolean(ids.length >= 2); } catch (ePinch) {}
};
gdjs.HubCode.mapOfGDgdjs_9546HubCode_9546GDBtnBackObjects1Objects = Hashtable.newFrom({"BtnBack": gdjs.HubCode.GDBtnBackObjects1});
gdjs.HubCode.userFunc0x5af7780 = function GDJSInlineCode(runtimeScene) {
"use strict";
  try {
    const rs = runtimeScene;
    if (rs.__saveRepairT === undefined) rs.__saveRepairT = 1;
    rs.__saveRepairT += rs.getTimeManager().getTimeDelta() / 1000;
    if (rs.__saveRepairT >= 1) {
      rs.__saveRepairT = 0;
      gdjs.evtTools.storage.loadJSONFileFromStorage('DarkTacticalSave');
      let bad = false;
      if (gdjs.evtTools.storage.elementExistsInJSONFile('DarkTacticalSave', 'dark_tactical_save_1')) {
        const holder = new gdjs.Variable();
        gdjs.evtTools.storage.readStringFromJSONFile('DarkTacticalSave', 'dark_tactical_save_1', rs, holder);
        const raw = holder.getAsString();
        if (raw) { try { const o = JSON.parse(raw); if (!o || typeof o !== 'object') bad = true; } catch (e) { bad = true; } }
      }
      if (bad) gdjs.evtTools.storage.deleteElementFromJSONFile('DarkTacticalSave', 'dark_tactical_save_1');
      gdjs.evtTools.storage.unloadJSONFile('DarkTacticalSave');
    }
  } catch (e) {}
};
gdjs.HubCode.userFunc0x328e308 = function GDJSInlineCode(runtimeScene) {
"use strict";
  const gv = runtimeScene.getGame().getVariables();
  const save = {
    Version: Math.round(gv.get('SaveFormatVersion').getAsNumber()) || 1,
    EquippedWeaponId: gv.get('EquippedWeaponId').getAsString(),
    EquippedSkill1Id: gv.get('EquippedSkill1Id').getAsString(),
    EquippedSkill2Id: gv.get('EquippedSkill2Id').getAsString(),
    OwnedSkills: gv.get('OwnedSkills').toJSObject(),
    SelectedHeroId: gv.get('SelectedHeroId').getAsString(),
    EquippedArmorId: gv.get('EquippedArmorId').getAsString(),
    EquippedAccessoryId: gv.get('EquippedAccessoryId').getAsString(),
    HeroLevel: Math.round(gv.get('HeroLevel').getAsNumber()),
    HeroXP: parseFloat(gv.get('HeroXP').getAsNumber()) || 0,
    LastPlayedTimestamp: Math.round(gv.get('LastPlayedTimestamp').getAsNumber()) || 0,
    PendingOfflineRewards: Math.round(gv.get('PendingOfflineRewards').getAsNumber()),
    CurrentLevelId: gv.get('CurrentLevelId').getAsString() || 'level_1',
    LevelProgression: gv.get('LevelProgression').toJSObject(),
    LevelSeeds: gv.get('LevelSeeds').toJSObject(),
    Checkpoints: gv.get('CheckpointActivated').toJSObject(),
    CheckpointRespawn: gv.get('CheckpointRespawn').getAsString(),
      StatusXP: Math.floor(gv.get('StatusXP').getAsNumber()) || 0,
      AfkActive: gv.get('AfkActive').getAsBoolean(),
      AfkStartTime: Math.floor(gv.get('AfkStartTime').getAsNumber()) || 0,
      AfkFloor: Math.round(gv.get('AfkFloor').getAsNumber()) || 0,
      AfkReport: gv.get('AfkReport').getAsString(),
      StatusAgility: Math.round(gv.get('StatusAgility').getAsNumber()) || 1,
      StatusSpeed: Math.round(gv.get('StatusSpeed').getAsNumber()) || 1,
      StatusParry: Math.round(gv.get('StatusParry').getAsNumber()) || 1,
      SpeedCharge: Math.round(gv.get('SpeedCharge').getAsNumber()) || 0,
      ExtraAttacks: Math.round(gv.get('ExtraAttacks').getAsNumber()) || 0,
      StatusPoints: Math.floor(gv.get('StatusPoints').getAsNumber()) || 0,
      StatusLevelRecorded: Math.round(gv.get('StatusLevelRecorded').getAsNumber()) || 1,
      InsightEXP: Math.floor(gv.get('InsightEXP').getAsNumber()) || 0,
      InsightLevel: Math.floor(gv.get('InsightLevel').getAsNumber()) || 0,
      InsightPoints: Math.floor(gv.get('InsightPoints').getAsNumber()) || 0,
      InsightSkillPoints: Math.floor(gv.get('InsightSkillPoints').getAsNumber()) || 0,
      InsightAllocA: Math.floor(gv.get('InsightAllocA').getAsNumber()) || 0,
      InsightAllocS: Math.floor(gv.get('InsightAllocS').getAsNumber()) || 0,
      InsightAllocP: Math.floor(gv.get('InsightAllocP').getAsNumber()) || 0,
      DiscoveredBehaviors: gv.get('DiscoveredBehaviors').toJSObject(),
      AlmanacUnlocked: gv.get('AlmanacUnlocked').toJSObject(),
    DefeatedEnemies: gv.get('DefeatedEnemies').toJSObject(),
    TutorialProgress: gv.get('TutorialProgress').toJSObject(),
    TutorialEnabled: gv.get('TutorialEnabled').getAsBoolean(),
    TutorialResetCount: Math.round(gv.get('TutorialResetCount').getAsNumber()) || 0,
    EncounterCount: Math.round(gv.get('EncounterCount').getAsNumber()) || 0,
    EnemyVictoryCounts: gv.get('EnemyVictoryCounts').toJSObject(),
    AutoBattleOn: gv.get('AutoBattleOn').getAsBoolean()
  };
  if (!(save.PendingOfflineRewards >= 0)) {
    save.PendingOfflineRewards = 0;
  }
  gdjs.evtTools.storage.loadJSONFileFromStorage('DarkTacticalSave');
  gdjs.evtTools.storage.writeStringInJSONFile('DarkTacticalSave', 'dark_tactical_save_1', JSON.stringify(save));
  gdjs.evtTools.storage.unloadJSONFile('DarkTacticalSave');
};
gdjs.HubCode.eventsList0 = function(runtimeScene) {

{


gdjs.HubCode.userFunc0x328e308(runtimeScene);

}


};gdjs.HubCode.mapOfGDgdjs_9546HubCode_9546GDBtnChangeHeroObjects1Objects = Hashtable.newFrom({"BtnChangeHero": gdjs.HubCode.GDBtnChangeHeroObjects1});
gdjs.HubCode.mapOfGDgdjs_9546HubCode_9546GDBtnStartBattleObjects1Objects = Hashtable.newFrom({"BtnStartBattle": gdjs.HubCode.GDBtnStartBattleObjects1});
gdjs.HubCode.userFunc0x3946360 = function GDJSInlineCode(runtimeScene) {
"use strict";
  const gv = runtimeScene.getGame().getVariables();
  const sv = runtimeScene.getVariables();
  // AUTHORITATIVE: XP(L) = floor(4 * 1.4^(L-1)) at EVERY level (L1-10 = 4,5,7,10,15,21,30,42,59,82). No lookup table.
  const reqFor = (lv) => Math.floor(4 * Math.pow(1.4, lv - 1));
  const SPEC_TABLE = [4, 5, 7, 10, 15, 21, 30, 42, 59, 82];
  let level = Math.round(gv.get('HeroLevel').getAsNumber());
  if (!(level >= 1)) level = 1;
  let xp = parseFloat(gv.get('HeroXP').getAsNumber());
  if (!(xp >= 0)) xp = 0;
  let guard = 0;
  while (guard < 50) {
    const req = reqFor(level);
    if (!(req > 0) || xp < req) break;
    xp -= req;
    level += 1;
    guard += 1;
  }
  gv.get('HeroLevel').setNumber(level);
  gv.get('HeroXP').setNumber(xp);
  const rec = Math.round(gv.get('StatusLevelRecorded').getAsNumber()) || 1;
  if (level > rec) {
    const gains = level - rec;
    gv.get('StatusAgility').setNumber((Math.round(gv.get('StatusAgility').getAsNumber()) || 1) + gains);
    gv.get('StatusSpeed').setNumber((Math.round(gv.get('StatusSpeed').getAsNumber()) || 1) + gains);
    gv.get('StatusParry').setNumber((Math.round(gv.get('StatusParry').getAsNumber()) || 1) + gains);
    gv.get('StatusLevelRecorded').setNumber(level);
  }
  try {
    const reqs = gv.get('XPRequirements');
    for (let i = 0; i < SPEC_TABLE.length && i < reqs.getChildrenCount(); i++) reqs.getChildAt(i).setNumber(SPEC_TABLE[i]);
  } catch (eR) {}
  const next = reqFor(level);
  gv.get('XPNext').setNumber(next);
  const ag = Math.round(gv.get('StatusAgility').getAsNumber()) || 1;
  const sp = Math.round(gv.get('StatusSpeed').getAsNumber()) || 1;
  const pa = Math.round(gv.get('StatusParry').getAsNumber()) || 1;
  sv.get('LevelLine').setString('Lv' + level + ' ' + (Math.round(xp * 100) / 100) + '/' + next + ' A:' + ag + ' S:' + sp + ' P:' + pa);
  const eqName = (defsName, key, id) => {
    const defs = gv.get(defsName);
    for (let i = 0; i < defs.getChildrenCount(); i++) {
      const d = defs.getChildAt(i);
      if (d.hasChild(key) && d.getChild(key).getAsString() === id) return d.hasChild('Name') ? d.getChild('Name').getAsString() : id;
    }
    return id;
  };
  const wName = eqName('WeaponDefinitions', 'WeaponId', gv.get('EquippedWeaponId').getAsString());
  const aName = eqName('EquipmentDefinitions', 'EquipmentId', gv.get('EquippedArmorId').getAsString());
  const cName = eqName('EquipmentDefinitions', 'EquipmentId', gv.get('EquippedAccessoryId').getAsString());
  sv.get('EquipLine').setString('Weapon: ' + wName + ' | Armor: ' + aName + ' | Accessory: ' + cName);
};
gdjs.HubCode.eventsList1 = function(runtimeScene) {

{


gdjs.HubCode.userFunc0x3946360(runtimeScene);

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("BtnStartBattle"), gdjs.HubCode.GDBtnStartBattleObjects1);
gdjs.copyArray(runtimeScene.getObjects("HeroEquipText"), gdjs.HubCode.GDHeroEquipTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("HeroLevelText"), gdjs.HubCode.GDHeroLevelTextObjects1);
{for(var i = 0, len = gdjs.HubCode.GDHeroLevelTextObjects1.length ;i < len;++i) {
    gdjs.HubCode.GDHeroLevelTextObjects1[i].getBehavior("Text").setText(runtimeScene.getScene().getVariables().getFromIndex(4).getAsString());
}
}
{for(var i = 0, len = gdjs.HubCode.GDHeroEquipTextObjects1.length ;i < len;++i) {
    gdjs.HubCode.GDHeroEquipTextObjects1[i].getBehavior("Text").setText(runtimeScene.getScene().getVariables().getFromIndex(3).getAsString());
}
}
{for(var i = 0, len = gdjs.HubCode.GDBtnStartBattleObjects1.length ;i < len;++i) {
    gdjs.HubCode.GDBtnStartBattleObjects1[i].getBehavior("Text").setText("Start Battle");
}
}
}

}


};gdjs.HubCode.userFunc0x3953010 = function GDJSInlineCode(runtimeScene) {
"use strict";
  const im = runtimeScene.getGame().getInputManager();
  const LEFT = (gdjs.InputManager && gdjs.InputManager.MOUSE_LEFT_BUTTON !== undefined) ? gdjs.InputManager.MOUSE_LEFT_BUTTON : 0;
  let px = null, py = null, down = false;
  try { px = im.getMouseX(); py = im.getMouseY(); down = im.isMouseButtonPressed(LEFT); } catch (e) {}
  const tids = (im.getAllTouchIdentifiers() || []).filter((t) => t !== 1);
  if (tids.length > 0) { try { px = im.getTouchX(tids[0]); py = im.getTouchY(tids[0]); down = true; } catch (e) {} }
  const swap = (name, base) => {
    for (const o of runtimeScene.getObjects(name)) {
      let st = 'Normal';
      if (px !== null && px >= o.getAABBLeft() && px <= o.getAABBRight() && py >= o.getAABBTop() && py <= o.getAABBBottom()) st = down ? 'Pressed' : 'Hover';
      try { o.setTexture(base + st + '.png', runtimeScene); } catch (e) {}
    }
  };
  swap('long_button', 'assets/Buttons_batch2/Button_Long_');
  swap('short_button', 'assets/Buttons_batch2/Button_Square_');
};
gdjs.HubCode.eventsList2 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.HubCode.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.HubCode.GDlong_9595buttonObjects2.length;i<l;++i) {
    if ( gdjs.HubCode.GDlong_9595buttonObjects2[i].getVariableString(gdjs.HubCode.GDlong_9595buttonObjects2[i].getVariables().getFromIndex(0)) == "BtnBack" ) {
        isConditionTrue_0 = true;
        gdjs.HubCode.GDlong_9595buttonObjects2[k] = gdjs.HubCode.GDlong_9595buttonObjects2[i];
        ++k;
    }
}
gdjs.HubCode.GDlong_9595buttonObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BtnBack"), gdjs.HubCode.GDBtnBackObjects2);
/* Reuse gdjs.HubCode.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.HubCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.HubCode.GDlong_9595buttonObjects2[i].setX((( gdjs.HubCode.GDBtnBackObjects2.length === 0 ) ? 0 :gdjs.HubCode.GDBtnBackObjects2[0].getX()) + (( gdjs.HubCode.GDBtnBackObjects2.length === 0 ) ? 0 :gdjs.HubCode.GDBtnBackObjects2[0].getWidth()) / 2 - (gdjs.HubCode.GDlong_9595buttonObjects2[i].getWidth()) / 2);
}
}
{for(var i = 0, len = gdjs.HubCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.HubCode.GDlong_9595buttonObjects2[i].setY((( gdjs.HubCode.GDBtnBackObjects2.length === 0 ) ? 0 :gdjs.HubCode.GDBtnBackObjects2[0].getY()) + (( gdjs.HubCode.GDBtnBackObjects2.length === 0 ) ? 0 :gdjs.HubCode.GDBtnBackObjects2[0].getHeight()) / 2 - (gdjs.HubCode.GDlong_9595buttonObjects2[i].getHeight()) / 2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.HubCode.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.HubCode.GDlong_9595buttonObjects2.length;i<l;++i) {
    if ( gdjs.HubCode.GDlong_9595buttonObjects2[i].getVariableString(gdjs.HubCode.GDlong_9595buttonObjects2[i].getVariables().getFromIndex(0)) == "BtnChangeHero" ) {
        isConditionTrue_0 = true;
        gdjs.HubCode.GDlong_9595buttonObjects2[k] = gdjs.HubCode.GDlong_9595buttonObjects2[i];
        ++k;
    }
}
gdjs.HubCode.GDlong_9595buttonObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BtnChangeHero"), gdjs.HubCode.GDBtnChangeHeroObjects2);
/* Reuse gdjs.HubCode.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.HubCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.HubCode.GDlong_9595buttonObjects2[i].setX((( gdjs.HubCode.GDBtnChangeHeroObjects2.length === 0 ) ? 0 :gdjs.HubCode.GDBtnChangeHeroObjects2[0].getX()) + (( gdjs.HubCode.GDBtnChangeHeroObjects2.length === 0 ) ? 0 :gdjs.HubCode.GDBtnChangeHeroObjects2[0].getWidth()) / 2 - (gdjs.HubCode.GDlong_9595buttonObjects2[i].getWidth()) / 2);
}
}
{for(var i = 0, len = gdjs.HubCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.HubCode.GDlong_9595buttonObjects2[i].setY((( gdjs.HubCode.GDBtnChangeHeroObjects2.length === 0 ) ? 0 :gdjs.HubCode.GDBtnChangeHeroObjects2[0].getY()) + (( gdjs.HubCode.GDBtnChangeHeroObjects2.length === 0 ) ? 0 :gdjs.HubCode.GDBtnChangeHeroObjects2[0].getHeight()) / 2 - (gdjs.HubCode.GDlong_9595buttonObjects2[i].getHeight()) / 2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.HubCode.GDlong_9595buttonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.HubCode.GDlong_9595buttonObjects1.length;i<l;++i) {
    if ( gdjs.HubCode.GDlong_9595buttonObjects1[i].getVariableString(gdjs.HubCode.GDlong_9595buttonObjects1[i].getVariables().getFromIndex(0)) == "BtnStartBattle" ) {
        isConditionTrue_0 = true;
        gdjs.HubCode.GDlong_9595buttonObjects1[k] = gdjs.HubCode.GDlong_9595buttonObjects1[i];
        ++k;
    }
}
gdjs.HubCode.GDlong_9595buttonObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BtnStartBattle"), gdjs.HubCode.GDBtnStartBattleObjects1);
/* Reuse gdjs.HubCode.GDlong_9595buttonObjects1 */
{for(var i = 0, len = gdjs.HubCode.GDlong_9595buttonObjects1.length ;i < len;++i) {
    gdjs.HubCode.GDlong_9595buttonObjects1[i].setX((( gdjs.HubCode.GDBtnStartBattleObjects1.length === 0 ) ? 0 :gdjs.HubCode.GDBtnStartBattleObjects1[0].getX()) + (( gdjs.HubCode.GDBtnStartBattleObjects1.length === 0 ) ? 0 :gdjs.HubCode.GDBtnStartBattleObjects1[0].getWidth()) / 2 - (gdjs.HubCode.GDlong_9595buttonObjects1[i].getWidth()) / 2);
}
}
{for(var i = 0, len = gdjs.HubCode.GDlong_9595buttonObjects1.length ;i < len;++i) {
    gdjs.HubCode.GDlong_9595buttonObjects1[i].setY((( gdjs.HubCode.GDBtnStartBattleObjects1.length === 0 ) ? 0 :gdjs.HubCode.GDBtnStartBattleObjects1[0].getY()) + (( gdjs.HubCode.GDBtnStartBattleObjects1.length === 0 ) ? 0 :gdjs.HubCode.GDBtnStartBattleObjects1[0].getHeight()) / 2 - (gdjs.HubCode.GDlong_9595buttonObjects1[i].getHeight()) / 2);
}
}
}

}


};gdjs.HubCode.userFunc0x5d21fa0 = function GDJSInlineCode(runtimeScene) {
"use strict";
  try {
    const layer = runtimeScene.getLayer("");
    const W = layer.getCameraWidth(); const H = layer.getCameraHeight();
    const L = layer.getCameraX() - W / 2; const T = layer.getCameraY() - H / 2;
    const IW = 2720; const IH = 1536;
    const Scale = 1.4 * Math.max(W / IW, H / IH);
    const Wbg = IW * Scale; const Hbg = IH * Scale;
    const sv = runtimeScene.getVariables();
    let u = 0.5; let v = 0.5;
    try { u = sv.get("MenuU").getAsNumber(); v = sv.get("MenuV").getAsNumber(); } catch (e) {}
    u = Math.min(1, Math.max(0, u)); v = Math.min(1, Math.max(0, v));
    let X = L - u * (Wbg - W); let Y = T - v * (Hbg - H);
    X = Math.min(L, Math.max(L + W - Wbg, X));
    Y = Math.min(T, Math.max(T + H - Hbg, Y));
    for (const b of runtimeScene.getObjects("MenuBg")) { try { b.setWidth(Wbg); b.setHeight(Hbg); b.setX(X); b.setY(Y); } catch (e) {} }
    for (const d of runtimeScene.getObjects("MenuDim")) { try { d.setWidth(W); d.setHeight(H); d.setX(L); d.setY(T); d.setOpacity(179); } catch (e) {} }
  } catch (e) {}
};
gdjs.HubCode.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(gdjs.randomFloatInRange(0, 1));
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(gdjs.randomFloatInRange(0, 1));
}
}

}


{


gdjs.HubCode.userFunc0x5d21fa0(runtimeScene);

}


};gdjs.HubCode.userFunc0x57b0bb8 = function GDJSInlineCode(runtimeScene) {
"use strict";
  try {
    const gv = runtimeScene.getGame().getVariables();
    const heroId = gv.get('SelectedHeroId').getAsString();
    const sp = gv.get('Specializations');
    let perkName = '';
    if (heroId && sp && sp.hasChild(heroId)) {
      const rec = sp.getChild(heroId);
      if (rec.hasChild('Confirmed') && rec.getChild('Confirmed').getAsBoolean()) {
        const pid = rec.hasChild('PathId') ? rec.getChild('PathId').getAsString() : '';
        const defs = gv.get('SpecializationDefinitions');
        if (defs) for (let i = 0; i < defs.getChildrenCount(); i++) { const d = defs.getChildAt(i); if (d.hasChild('Id') && d.getChild('Id').getAsString() === pid && d.hasChild('HeroId') && d.getChild('HeroId').getAsString() === heroId) { perkName = d.hasChild('PerkName') ? d.getChild('PerkName').getAsString() : ''; break; } }
      }
    }
    const t = runtimeScene.getObjects('HeroHubText')[0];
    if (t && perkName) {
      const tb = t.getBehavior('Text');
      let cur = '';
      try { cur = tb.getText(); } catch (e) {}
      if (cur && cur.indexOf(perkName) < 0) tb.setText(cur + ' \u00b7 ' + perkName);
    }
  } catch (e) {}
};
gdjs.HubCode.eventsList4 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


gdjs.HubCode.userFunc0x30954d8(runtimeScene);

}


{

gdjs.copyArray(runtimeScene.getObjects("BtnBack"), gdjs.HubCode.GDBtnBackObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.HubCode.mapOfGDgdjs_9546HubCode_9546GDBtnBackObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "MainMenu", false);
}
}

}


{


gdjs.HubCode.userFunc0x5af7780(runtimeScene);

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {

{ //Subevents
gdjs.HubCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(109).getAsString() == runtimeScene.getGame().getVariables().getFromIndex(129).getChild(0).getChild("HeroId").getAsString());
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("HeroHubText"), gdjs.HubCode.GDHeroHubTextObjects1);
{for(var i = 0, len = gdjs.HubCode.GDHeroHubTextObjects1.length ;i < len;++i) {
    gdjs.HubCode.GDHeroHubTextObjects1[i].getBehavior("Text").setText("Hero: " + runtimeScene.getGame().getVariables().getFromIndex(129).getChild(0).getChild("Name").getAsString());
}
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(109).getAsString() == runtimeScene.getGame().getVariables().getFromIndex(129).getChild(1).getChild("HeroId").getAsString());
}
if (!elseEventsChainSatisfied && isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("HeroHubText"), gdjs.HubCode.GDHeroHubTextObjects1);
{for(var i = 0, len = gdjs.HubCode.GDHeroHubTextObjects1.length ;i < len;++i) {
    gdjs.HubCode.GDHeroHubTextObjects1[i].getBehavior("Text").setText("Hero: " + runtimeScene.getGame().getVariables().getFromIndex(129).getChild(1).getChild("Name").getAsString());
}
}
elseEventsChainSatisfied = true;
}
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(109).getAsString() == runtimeScene.getGame().getVariables().getFromIndex(129).getChild(2).getChild("HeroId").getAsString());
}
if (!elseEventsChainSatisfied && isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("HeroHubText"), gdjs.HubCode.GDHeroHubTextObjects1);
{for(var i = 0, len = gdjs.HubCode.GDHeroHubTextObjects1.length ;i < len;++i) {
    gdjs.HubCode.GDHeroHubTextObjects1[i].getBehavior("Text").setText("Hero: " + runtimeScene.getGame().getVariables().getFromIndex(129).getChild(2).getChild("Name").getAsString());
}
}
elseEventsChainSatisfied = true;
}
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
gdjs.copyArray(runtimeScene.getObjects("HeroHubText"), gdjs.HubCode.GDHeroHubTextObjects1);
{for(var i = 0, len = gdjs.HubCode.GDHeroHubTextObjects1.length ;i < len;++i) {
    gdjs.HubCode.GDHeroHubTextObjects1[i].getBehavior("Text").setText("Hero: " + runtimeScene.getGame().getVariables().getFromIndex(129).getChild(0).getChild("Name").getAsString());
}
}
elseEventsChainSatisfied = true;
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BtnChangeHero"), gdjs.HubCode.GDBtnChangeHeroObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.HubCode.mapOfGDgdjs_9546HubCode_9546GDBtnChangeHeroObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "HeroSelect", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BtnChangeHero"), gdjs.HubCode.GDBtnChangeHeroObjects1);
{for(var i = 0, len = gdjs.HubCode.GDBtnChangeHeroObjects1.length ;i < len;++i) {
    gdjs.HubCode.GDBtnChangeHeroObjects1[i].getBehavior("Text").setText("Change Hero");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BtnStartBattle"), gdjs.HubCode.GDBtnStartBattleObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.HubCode.mapOfGDgdjs_9546HubCode_9546GDBtnStartBattleObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Battle", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {

{ //Subevents
gdjs.HubCode.eventsList1(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(2).setBoolean(false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left"));
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.input.hasAnyTouchOrMouseStarted(runtimeScene));
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(2).setBoolean(true);
}
}

}


{


gdjs.HubCode.userFunc0x3953010(runtimeScene);

}


{


gdjs.HubCode.eventsList2(runtimeScene);
}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtsExt__VaultarisMusic__RequestMenuMusic.func(runtimeScene, null);
}
}

}


{


gdjs.HubCode.eventsList3(runtimeScene);
}


{


gdjs.HubCode.userFunc0x57b0bb8(runtimeScene);

}

}

};

gdjs.HubCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.HubCode.GDTitleTextObjects1.length = 0;
gdjs.HubCode.GDTitleTextObjects2.length = 0;
gdjs.HubCode.GDTitleTextObjects3.length = 0;
gdjs.HubCode.GDBtnBackObjects1.length = 0;
gdjs.HubCode.GDBtnBackObjects2.length = 0;
gdjs.HubCode.GDBtnBackObjects3.length = 0;
gdjs.HubCode.GDHeroHubTextObjects1.length = 0;
gdjs.HubCode.GDHeroHubTextObjects2.length = 0;
gdjs.HubCode.GDHeroHubTextObjects3.length = 0;
gdjs.HubCode.GDBtnChangeHeroObjects1.length = 0;
gdjs.HubCode.GDBtnChangeHeroObjects2.length = 0;
gdjs.HubCode.GDBtnChangeHeroObjects3.length = 0;
gdjs.HubCode.GDBtnStartBattleObjects1.length = 0;
gdjs.HubCode.GDBtnStartBattleObjects2.length = 0;
gdjs.HubCode.GDBtnStartBattleObjects3.length = 0;
gdjs.HubCode.GDHeroLevelTextObjects1.length = 0;
gdjs.HubCode.GDHeroLevelTextObjects2.length = 0;
gdjs.HubCode.GDHeroLevelTextObjects3.length = 0;
gdjs.HubCode.GDHeroEquipTextObjects1.length = 0;
gdjs.HubCode.GDHeroEquipTextObjects2.length = 0;
gdjs.HubCode.GDHeroEquipTextObjects3.length = 0;
gdjs.HubCode.GDMenuBgObjects1.length = 0;
gdjs.HubCode.GDMenuBgObjects2.length = 0;
gdjs.HubCode.GDMenuBgObjects3.length = 0;
gdjs.HubCode.GDMenuDimObjects1.length = 0;
gdjs.HubCode.GDMenuDimObjects2.length = 0;
gdjs.HubCode.GDMenuDimObjects3.length = 0;
gdjs.HubCode.GDlong_9595buttonObjects1.length = 0;
gdjs.HubCode.GDlong_9595buttonObjects2.length = 0;
gdjs.HubCode.GDlong_9595buttonObjects3.length = 0;
gdjs.HubCode.GDshort_9595buttonObjects1.length = 0;
gdjs.HubCode.GDshort_9595buttonObjects2.length = 0;
gdjs.HubCode.GDshort_9595buttonObjects3.length = 0;
gdjs.HubCode.GDBtnTabPanelObjects1.length = 0;
gdjs.HubCode.GDBtnTabPanelObjects2.length = 0;
gdjs.HubCode.GDBtnTabPanelObjects3.length = 0;
gdjs.HubCode.GDPanelStandardObjects1.length = 0;
gdjs.HubCode.GDPanelStandardObjects2.length = 0;
gdjs.HubCode.GDPanelStandardObjects3.length = 0;
gdjs.HubCode.GDPanelWideObjects1.length = 0;
gdjs.HubCode.GDPanelWideObjects2.length = 0;
gdjs.HubCode.GDPanelWideObjects3.length = 0;
gdjs.HubCode.GDPanelStripObjects1.length = 0;
gdjs.HubCode.GDPanelStripObjects2.length = 0;
gdjs.HubCode.GDPanelStripObjects3.length = 0;

gdjs.HubCode.eventsList4(runtimeScene);
gdjs.HubCode.GDTitleTextObjects1.length = 0;
gdjs.HubCode.GDTitleTextObjects2.length = 0;
gdjs.HubCode.GDTitleTextObjects3.length = 0;
gdjs.HubCode.GDBtnBackObjects1.length = 0;
gdjs.HubCode.GDBtnBackObjects2.length = 0;
gdjs.HubCode.GDBtnBackObjects3.length = 0;
gdjs.HubCode.GDHeroHubTextObjects1.length = 0;
gdjs.HubCode.GDHeroHubTextObjects2.length = 0;
gdjs.HubCode.GDHeroHubTextObjects3.length = 0;
gdjs.HubCode.GDBtnChangeHeroObjects1.length = 0;
gdjs.HubCode.GDBtnChangeHeroObjects2.length = 0;
gdjs.HubCode.GDBtnChangeHeroObjects3.length = 0;
gdjs.HubCode.GDBtnStartBattleObjects1.length = 0;
gdjs.HubCode.GDBtnStartBattleObjects2.length = 0;
gdjs.HubCode.GDBtnStartBattleObjects3.length = 0;
gdjs.HubCode.GDHeroLevelTextObjects1.length = 0;
gdjs.HubCode.GDHeroLevelTextObjects2.length = 0;
gdjs.HubCode.GDHeroLevelTextObjects3.length = 0;
gdjs.HubCode.GDHeroEquipTextObjects1.length = 0;
gdjs.HubCode.GDHeroEquipTextObjects2.length = 0;
gdjs.HubCode.GDHeroEquipTextObjects3.length = 0;
gdjs.HubCode.GDMenuBgObjects1.length = 0;
gdjs.HubCode.GDMenuBgObjects2.length = 0;
gdjs.HubCode.GDMenuBgObjects3.length = 0;
gdjs.HubCode.GDMenuDimObjects1.length = 0;
gdjs.HubCode.GDMenuDimObjects2.length = 0;
gdjs.HubCode.GDMenuDimObjects3.length = 0;
gdjs.HubCode.GDlong_9595buttonObjects1.length = 0;
gdjs.HubCode.GDlong_9595buttonObjects2.length = 0;
gdjs.HubCode.GDlong_9595buttonObjects3.length = 0;
gdjs.HubCode.GDshort_9595buttonObjects1.length = 0;
gdjs.HubCode.GDshort_9595buttonObjects2.length = 0;
gdjs.HubCode.GDshort_9595buttonObjects3.length = 0;
gdjs.HubCode.GDBtnTabPanelObjects1.length = 0;
gdjs.HubCode.GDBtnTabPanelObjects2.length = 0;
gdjs.HubCode.GDBtnTabPanelObjects3.length = 0;
gdjs.HubCode.GDPanelStandardObjects1.length = 0;
gdjs.HubCode.GDPanelStandardObjects2.length = 0;
gdjs.HubCode.GDPanelStandardObjects3.length = 0;
gdjs.HubCode.GDPanelWideObjects1.length = 0;
gdjs.HubCode.GDPanelWideObjects2.length = 0;
gdjs.HubCode.GDPanelWideObjects3.length = 0;
gdjs.HubCode.GDPanelStripObjects1.length = 0;
gdjs.HubCode.GDPanelStripObjects2.length = 0;
gdjs.HubCode.GDPanelStripObjects3.length = 0;


return;

}

gdjs['HubCode'] = gdjs.HubCode;
