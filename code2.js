gdjs.HeroSelectCode = {};
gdjs.HeroSelectCode.localVariables = [];
gdjs.HeroSelectCode.idToCallbackMap = new Map();
gdjs.HeroSelectCode.GDTitleTextObjects1= [];
gdjs.HeroSelectCode.GDTitleTextObjects2= [];
gdjs.HeroSelectCode.GDTitleTextObjects3= [];
gdjs.HeroSelectCode.GDBtnBackObjects1= [];
gdjs.HeroSelectCode.GDBtnBackObjects2= [];
gdjs.HeroSelectCode.GDBtnBackObjects3= [];
gdjs.HeroSelectCode.GDHeroOption1Objects1= [];
gdjs.HeroSelectCode.GDHeroOption1Objects2= [];
gdjs.HeroSelectCode.GDHeroOption1Objects3= [];
gdjs.HeroSelectCode.GDHeroOption2Objects1= [];
gdjs.HeroSelectCode.GDHeroOption2Objects2= [];
gdjs.HeroSelectCode.GDHeroOption2Objects3= [];
gdjs.HeroSelectCode.GDHeroOption3Objects1= [];
gdjs.HeroSelectCode.GDHeroOption3Objects2= [];
gdjs.HeroSelectCode.GDHeroOption3Objects3= [];
gdjs.HeroSelectCode.GDBtnConfirmHeroObjects1= [];
gdjs.HeroSelectCode.GDBtnConfirmHeroObjects2= [];
gdjs.HeroSelectCode.GDBtnConfirmHeroObjects3= [];
gdjs.HeroSelectCode.GDAnimationPNGs_9595Batch2Objects1= [];
gdjs.HeroSelectCode.GDAnimationPNGs_9595Batch2Objects2= [];
gdjs.HeroSelectCode.GDAnimationPNGs_9595Batch2Objects3= [];
gdjs.HeroSelectCode.GDButtons_9595batch2Objects1= [];
gdjs.HeroSelectCode.GDButtons_9595batch2Objects2= [];
gdjs.HeroSelectCode.GDButtons_9595batch2Objects3= [];
gdjs.HeroSelectCode.GDMenuBgObjects1= [];
gdjs.HeroSelectCode.GDMenuBgObjects2= [];
gdjs.HeroSelectCode.GDMenuBgObjects3= [];
gdjs.HeroSelectCode.GDMenuDimObjects1= [];
gdjs.HeroSelectCode.GDMenuDimObjects2= [];
gdjs.HeroSelectCode.GDMenuDimObjects3= [];
gdjs.HeroSelectCode.GDlong_9595buttonObjects1= [];
gdjs.HeroSelectCode.GDlong_9595buttonObjects2= [];
gdjs.HeroSelectCode.GDlong_9595buttonObjects3= [];
gdjs.HeroSelectCode.GDshort_9595buttonObjects1= [];
gdjs.HeroSelectCode.GDshort_9595buttonObjects2= [];
gdjs.HeroSelectCode.GDshort_9595buttonObjects3= [];
gdjs.HeroSelectCode.GDBtnTabPanelObjects1= [];
gdjs.HeroSelectCode.GDBtnTabPanelObjects2= [];
gdjs.HeroSelectCode.GDBtnTabPanelObjects3= [];
gdjs.HeroSelectCode.GDPanelStandardObjects1= [];
gdjs.HeroSelectCode.GDPanelStandardObjects2= [];
gdjs.HeroSelectCode.GDPanelStandardObjects3= [];
gdjs.HeroSelectCode.GDPanelWideObjects1= [];
gdjs.HeroSelectCode.GDPanelWideObjects2= [];
gdjs.HeroSelectCode.GDPanelWideObjects3= [];
gdjs.HeroSelectCode.GDPanelStripObjects1= [];
gdjs.HeroSelectCode.GDPanelStripObjects2= [];
gdjs.HeroSelectCode.GDPanelStripObjects3= [];


gdjs.HeroSelectCode.userFunc0x30954d8 = function GDJSInlineCode(runtimeScene) {
"use strict";
  // PRE-8I FIX 2B CORRECTIVE — touch/mouse arbitration, first in the sheet: a touch-derived mouse press
  // is released every frame while any finger is down, so a pinch can never pick or confirm a hero.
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
gdjs.HeroSelectCode.mapOfGDgdjs_9546HeroSelectCode_9546GDBtnBackObjects1Objects = Hashtable.newFrom({"BtnBack": gdjs.HeroSelectCode.GDBtnBackObjects1});
gdjs.HeroSelectCode.mapOfGDgdjs_9546HeroSelectCode_9546GDHeroOption1Objects1Objects = Hashtable.newFrom({"HeroOption1": gdjs.HeroSelectCode.GDHeroOption1Objects1});
gdjs.HeroSelectCode.mapOfGDgdjs_9546HeroSelectCode_9546GDHeroOption2Objects1Objects = Hashtable.newFrom({"HeroOption2": gdjs.HeroSelectCode.GDHeroOption2Objects1});
gdjs.HeroSelectCode.mapOfGDgdjs_9546HeroSelectCode_9546GDHeroOption3Objects1Objects = Hashtable.newFrom({"HeroOption3": gdjs.HeroSelectCode.GDHeroOption3Objects1});
gdjs.HeroSelectCode.mapOfGDgdjs_9546HeroSelectCode_9546GDBtnConfirmHeroObjects1Objects = Hashtable.newFrom({"BtnConfirmHero": gdjs.HeroSelectCode.GDBtnConfirmHeroObjects1});
gdjs.HeroSelectCode.userFunc0x5af7780 = function GDJSInlineCode(runtimeScene) {
"use strict";
  const gv = runtimeScene.getGame().getVariables();
  const sv = runtimeScene.getVariables();
  const findHero = (id) => {
    const defs = gv.get('HeroDefinitions');
    for (let i = 0; i < defs.getChildrenCount(); i++) {
      const d = defs.getChildAt(i);
      if (d.hasChild('HeroId') && d.getChild('HeroId').getAsString() === id) return d;
    }
    return null;
  };
  const idOk = (defsName, key, id) => {
    const defs = gv.get(defsName);
    for (let i = 0; i < defs.getChildrenCount(); i++) {
      const d = defs.getChildAt(i);
      if (d.hasChild(key) && d.getChild(key).getAsString() === id) return true;
    }
    return false;
  };
  let hero = findHero(sv.get('PendingHeroId').getAsString());
  if (!hero) hero = findHero('hero_bully');
  if (hero) {
    gv.get('SelectedHeroId').setString(hero.getChild('HeroId').getAsString());
    const w = hero.hasChild('StartingWeaponId') ? hero.getChild('StartingWeaponId').getAsString() : '';
    const s1 = hero.hasChild('StartingSkill1Id') ? hero.getChild('StartingSkill1Id').getAsString() : '';
    const s2 = hero.hasChild('StartingSkill2Id') ? hero.getChild('StartingSkill2Id').getAsString() : '';
    if (idOk('WeaponDefinitions', 'WeaponId', w)) gv.get('EquippedWeaponId').setString(w);
    if (idOk('SkillDefinitions', 'SkillId', s1)) gv.get('EquippedSkill1Id').setString(s1);
    if (idOk('SkillDefinitions', 'SkillId', s2)) gv.get('EquippedSkill2Id').setString(s2);
    try {
      const ownedNow = gv.get('OwnedSkills').toJSObject();
      const ownedArr = Array.isArray(ownedNow) ? ownedNow.slice() : [];
      for (const s of [s1, s2]) { if (s && ownedArr.indexOf(s) < 0) ownedArr.push(s); }
      gv.get('OwnedSkills').fromJSObject(ownedArr);
    } catch (eOwn) {}
    const ar = hero.hasChild('StartingArmorId') ? hero.getChild('StartingArmorId').getAsString() : '';
    const ac = hero.hasChild('StartingAccessoryId') ? hero.getChild('StartingAccessoryId').getAsString() : '';
    if (idOk('EquipmentDefinitions', 'EquipmentId', ar)) gv.get('EquippedArmorId').setString(ar);
    if (idOk('EquipmentDefinitions', 'EquipmentId', ac)) gv.get('EquippedAccessoryId').setString(ac);
    const freshAdv = [];
    for (let li = 0; li < 10; li++) {
      freshAdv.push({ LevelId: 'level_' + (li + 1), DisplayName: 'Level ' + (li + 1), IsUnlocked: li === 0, IsCompleted: false, HasBeenStarted: false, BossDefeated: false });
    }
    gv.get('LevelProgression').fromJSObject(freshAdv);
    gv.get('CurrentLevelId').setString('level_1');
      // New character: character-owned progression starts at Level 1 / 0 XP (same requirement lookup as Boot defaults).
      // NOTE: HeroId identifies an archetype, not a unique saved character; future multi-character storage requires a separate stable CharacterId.
      gv.get('HeroLevel').setNumber(1);
      gv.get('HeroXP').setNumber(0);
      try { gv.get('XPNext').setNumber(Math.round(gv.get('XPRequirements').getChildAt(0).getAsNumber()) || 4); } catch (eXN) {} // AUTHORITATIVE XP(1)=4
      gv.get('CheckpointActivated').fromJSObject([]);
      gv.get('CheckpointRespawn').setString('');
      try { gv.get('DefeatedEnemies').clearChildren(); } catch (eDE2) {}
      gv.get('DefeatedEnemies').fromJSObject([]);
      gv.get('StatusXP').setNumber(0);
      gv.get('AfkActive').setBoolean(false);
      gv.get('AfkStartTime').setNumber(0);
      gv.get('AfkFloor').setNumber(0);
      gv.get('AfkReport').setString('');
      gv.get('StatusAgility').setNumber(1);
      gv.get('StatusSpeed').setNumber(1);
      gv.get('StatusParry').setNumber(1);
      gv.get('SpeedCharge').setNumber(0);
      gv.get('ExtraAttacks').setNumber(0);
      gv.get('StatusPoints').setNumber(0);
      gv.get('StatusLevelRecorded').setNumber(1);
      gv.get('InsightEXP').setNumber(0);
      gv.get('InsightLevel').setNumber(0);
      gv.get('InsightPoints').setNumber(0);
      gv.get('InsightSkillPoints').setNumber(0);
      gv.get('InsightAllocA').setNumber(0);
      gv.get('InsightAllocS').setNumber(0);
      gv.get('InsightAllocP').setNumber(0);
      gv.get('DiscoveredBehaviors').fromJSObject([]);
      gv.get('AlmanacUnlocked').fromJSObject([]);
    // S1: genuinely new game -> fresh independent seeds for all ten levels.
    {
      const fresh = [];
      for (let li = 0; li < 10; li++) {
        let a = Math.floor(Math.random() * 2147483647) + 1;
        let b = Math.floor(Math.random() * 2147483647) + 1;
        let c = Math.floor(Math.random() * 2147483647) + 1;
        let guard = 0;
        while ((a === b || a === c || b === c) && guard < 10) { b = Math.floor(Math.random() * 2147483647) + 1; c = Math.floor(Math.random() * 2147483647) + 1; guard++; }
        fresh.push({ LevelId: 'level_' + (li + 1), PropMessinessSeed: a, PathwaySeed: b, PropAmountSeed: c });
      }
      gv.get('LevelSeeds').fromJSObject(fresh);
    }
  }
};
gdjs.HeroSelectCode.eventsList0 = function(runtimeScene) {

{


gdjs.HeroSelectCode.userFunc0x5af7780(runtimeScene);

}


{


let isConditionTrue_0 = false;
{
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "CharacterMenu", false);
}
}

}


};gdjs.HeroSelectCode.userFunc0x3946360 = function GDJSInlineCode(runtimeScene) {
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
gdjs.HeroSelectCode.userFunc0x3913b48 = function GDJSInlineCode(runtimeScene, objects) {
"use strict";
  const ui = runtimeScene.getLayer('UI');
  const VW = ui.getCameraWidth(0), VH = ui.getCameraHeight(0);
  const CardW = Math.min(540, VW - 32);
  const CardH = Math.min(150, Math.max(80, (VH - 296) / 3));
  for (const o of objects) { o.setWidth(CardW); o.setHeight(CardH); }
};
gdjs.HeroSelectCode.eventsList1 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.HeroSelectCode.GDlong_9595buttonObjects2, gdjs.HeroSelectCode.GDlong_9595buttonObjects3);


const objects = gdjs.HeroSelectCode.GDlong_9595buttonObjects3;
gdjs.HeroSelectCode.userFunc0x3913b48(runtimeScene, objects);

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("HeroOption1"), gdjs.HeroSelectCode.GDHeroOption1Objects2);
/* Reuse gdjs.HeroSelectCode.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.HeroSelectCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.HeroSelectCode.GDlong_9595buttonObjects2[i].setX(gdjs.HeroSelectCode.localVariables[0].getFromIndex(2).getAsNumber() + (gdjs.HeroSelectCode.localVariables[0].getFromIndex(0).getAsNumber() - gdjs.HeroSelectCode.localVariables[0].getFromIndex(4).getAsNumber()) / 2);
}
}
{for(var i = 0, len = gdjs.HeroSelectCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.HeroSelectCode.GDlong_9595buttonObjects2[i].setY(gdjs.HeroSelectCode.localVariables[0].getFromIndex(9).getAsNumber());
}
}
{for(var i = 0, len = gdjs.HeroSelectCode.GDHeroOption1Objects2.length ;i < len;++i) {
    gdjs.HeroSelectCode.GDHeroOption1Objects2[i].setWrappingWidth(gdjs.HeroSelectCode.localVariables[0].getFromIndex(4).getAsNumber() - 40);
}
}
{for(var i = 0, len = gdjs.HeroSelectCode.GDHeroOption1Objects2.length ;i < len;++i) {
    gdjs.HeroSelectCode.GDHeroOption1Objects2[i].setX(gdjs.HeroSelectCode.localVariables[0].getFromIndex(2).getAsNumber() + (gdjs.HeroSelectCode.localVariables[0].getFromIndex(0).getAsNumber() - gdjs.HeroSelectCode.localVariables[0].getFromIndex(4).getAsNumber()) / 2 + 20);
}
}
{for(var i = 0, len = gdjs.HeroSelectCode.GDHeroOption1Objects2.length ;i < len;++i) {
    gdjs.HeroSelectCode.GDHeroOption1Objects2[i].setY(gdjs.HeroSelectCode.localVariables[0].getFromIndex(9).getAsNumber() + Math.max(0, (gdjs.HeroSelectCode.localVariables[0].getFromIndex(6).getAsNumber() - (gdjs.HeroSelectCode.GDHeroOption1Objects2[i].getHeight())) / 2));
}
}
}

}


};gdjs.HeroSelectCode.userFunc0x3953010 = function GDJSInlineCode(runtimeScene, objects) {
"use strict";
  const ui = runtimeScene.getLayer('UI');
  const VW = ui.getCameraWidth(0), VH = ui.getCameraHeight(0);
  const CardW = Math.min(540, VW - 32);
  const CardH = Math.min(150, Math.max(80, (VH - 296) / 3));
  for (const o of objects) { o.setWidth(CardW); o.setHeight(CardH); }
};
gdjs.HeroSelectCode.eventsList2 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.HeroSelectCode.GDlong_9595buttonObjects2, gdjs.HeroSelectCode.GDlong_9595buttonObjects3);


const objects = gdjs.HeroSelectCode.GDlong_9595buttonObjects3;
gdjs.HeroSelectCode.userFunc0x3953010(runtimeScene, objects);

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("HeroOption2"), gdjs.HeroSelectCode.GDHeroOption2Objects2);
/* Reuse gdjs.HeroSelectCode.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.HeroSelectCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.HeroSelectCode.GDlong_9595buttonObjects2[i].setX(gdjs.HeroSelectCode.localVariables[0].getFromIndex(2).getAsNumber() + (gdjs.HeroSelectCode.localVariables[0].getFromIndex(0).getAsNumber() - gdjs.HeroSelectCode.localVariables[0].getFromIndex(4).getAsNumber()) / 2);
}
}
{for(var i = 0, len = gdjs.HeroSelectCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.HeroSelectCode.GDlong_9595buttonObjects2[i].setY(gdjs.HeroSelectCode.localVariables[0].getFromIndex(10).getAsNumber());
}
}
{for(var i = 0, len = gdjs.HeroSelectCode.GDHeroOption2Objects2.length ;i < len;++i) {
    gdjs.HeroSelectCode.GDHeroOption2Objects2[i].setWrappingWidth(gdjs.HeroSelectCode.localVariables[0].getFromIndex(4).getAsNumber() - 40);
}
}
{for(var i = 0, len = gdjs.HeroSelectCode.GDHeroOption2Objects2.length ;i < len;++i) {
    gdjs.HeroSelectCode.GDHeroOption2Objects2[i].setX(gdjs.HeroSelectCode.localVariables[0].getFromIndex(2).getAsNumber() + (gdjs.HeroSelectCode.localVariables[0].getFromIndex(0).getAsNumber() - gdjs.HeroSelectCode.localVariables[0].getFromIndex(4).getAsNumber()) / 2 + 20);
}
}
{for(var i = 0, len = gdjs.HeroSelectCode.GDHeroOption2Objects2.length ;i < len;++i) {
    gdjs.HeroSelectCode.GDHeroOption2Objects2[i].setY(gdjs.HeroSelectCode.localVariables[0].getFromIndex(10).getAsNumber() + Math.max(0, (gdjs.HeroSelectCode.localVariables[0].getFromIndex(6).getAsNumber() - (gdjs.HeroSelectCode.GDHeroOption2Objects2[i].getHeight())) / 2));
}
}
}

}


};gdjs.HeroSelectCode.userFunc0x3945bb8 = function GDJSInlineCode(runtimeScene, objects) {
"use strict";
  const ui = runtimeScene.getLayer('UI');
  const VW = ui.getCameraWidth(0), VH = ui.getCameraHeight(0);
  const CardW = Math.min(540, VW - 32);
  const CardH = Math.min(150, Math.max(80, (VH - 296) / 3));
  for (const o of objects) { o.setWidth(CardW); o.setHeight(CardH); }
};
gdjs.HeroSelectCode.eventsList3 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.HeroSelectCode.GDlong_9595buttonObjects2, gdjs.HeroSelectCode.GDlong_9595buttonObjects3);


const objects = gdjs.HeroSelectCode.GDlong_9595buttonObjects3;
gdjs.HeroSelectCode.userFunc0x3945bb8(runtimeScene, objects);

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("HeroOption3"), gdjs.HeroSelectCode.GDHeroOption3Objects2);
/* Reuse gdjs.HeroSelectCode.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.HeroSelectCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.HeroSelectCode.GDlong_9595buttonObjects2[i].setX(gdjs.HeroSelectCode.localVariables[0].getFromIndex(2).getAsNumber() + (gdjs.HeroSelectCode.localVariables[0].getFromIndex(0).getAsNumber() - gdjs.HeroSelectCode.localVariables[0].getFromIndex(4).getAsNumber()) / 2);
}
}
{for(var i = 0, len = gdjs.HeroSelectCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.HeroSelectCode.GDlong_9595buttonObjects2[i].setY(gdjs.HeroSelectCode.localVariables[0].getFromIndex(11).getAsNumber());
}
}
{for(var i = 0, len = gdjs.HeroSelectCode.GDHeroOption3Objects2.length ;i < len;++i) {
    gdjs.HeroSelectCode.GDHeroOption3Objects2[i].setWrappingWidth(gdjs.HeroSelectCode.localVariables[0].getFromIndex(4).getAsNumber() - 40);
}
}
{for(var i = 0, len = gdjs.HeroSelectCode.GDHeroOption3Objects2.length ;i < len;++i) {
    gdjs.HeroSelectCode.GDHeroOption3Objects2[i].setX(gdjs.HeroSelectCode.localVariables[0].getFromIndex(2).getAsNumber() + (gdjs.HeroSelectCode.localVariables[0].getFromIndex(0).getAsNumber() - gdjs.HeroSelectCode.localVariables[0].getFromIndex(4).getAsNumber()) / 2 + 20);
}
}
{for(var i = 0, len = gdjs.HeroSelectCode.GDHeroOption3Objects2.length ;i < len;++i) {
    gdjs.HeroSelectCode.GDHeroOption3Objects2[i].setY(gdjs.HeroSelectCode.localVariables[0].getFromIndex(11).getAsNumber() + Math.max(0, (gdjs.HeroSelectCode.localVariables[0].getFromIndex(6).getAsNumber() - (gdjs.HeroSelectCode.GDHeroOption3Objects2[i].getHeight())) / 2));
}
}
}

}


};gdjs.HeroSelectCode.userFunc0x5d21fa0 = function GDJSInlineCode(runtimeScene, objects) {
"use strict";
  const ui = runtimeScene.getLayer('UI');
  const VW = ui.getCameraWidth(0);
  const BtnW = Math.min(400, VW - 32);
  for (const o of objects) { o.setWidth(BtnW); o.setHeight(64); }
};
gdjs.HeroSelectCode.eventsList4 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.HeroSelectCode.GDshort_9595buttonObjects2, gdjs.HeroSelectCode.GDshort_9595buttonObjects3);


const objects = gdjs.HeroSelectCode.GDshort_9595buttonObjects3;
gdjs.HeroSelectCode.userFunc0x5d21fa0(runtimeScene, objects);

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("BtnConfirmHero"), gdjs.HeroSelectCode.GDBtnConfirmHeroObjects2);
/* Reuse gdjs.HeroSelectCode.GDshort_9595buttonObjects2 */
{for(var i = 0, len = gdjs.HeroSelectCode.GDshort_9595buttonObjects2.length ;i < len;++i) {
    gdjs.HeroSelectCode.GDshort_9595buttonObjects2[i].setX(gdjs.HeroSelectCode.localVariables[0].getFromIndex(2).getAsNumber() + (gdjs.HeroSelectCode.localVariables[0].getFromIndex(0).getAsNumber() - gdjs.HeroSelectCode.localVariables[0].getFromIndex(5).getAsNumber()) / 2);
}
}
{for(var i = 0, len = gdjs.HeroSelectCode.GDshort_9595buttonObjects2.length ;i < len;++i) {
    gdjs.HeroSelectCode.GDshort_9595buttonObjects2[i].setY(gdjs.HeroSelectCode.localVariables[0].getFromIndex(12).getAsNumber());
}
}
{for(var i = 0, len = gdjs.HeroSelectCode.GDBtnConfirmHeroObjects2.length ;i < len;++i) {
    gdjs.HeroSelectCode.GDBtnConfirmHeroObjects2[i].setWrapping(true);
}
}
{for(var i = 0, len = gdjs.HeroSelectCode.GDBtnConfirmHeroObjects2.length ;i < len;++i) {
    gdjs.HeroSelectCode.GDBtnConfirmHeroObjects2[i].setWrappingWidth(gdjs.HeroSelectCode.localVariables[0].getFromIndex(5).getAsNumber());
}
}
{for(var i = 0, len = gdjs.HeroSelectCode.GDBtnConfirmHeroObjects2.length ;i < len;++i) {
    gdjs.HeroSelectCode.GDBtnConfirmHeroObjects2[i].setX(gdjs.HeroSelectCode.localVariables[0].getFromIndex(2).getAsNumber() + (gdjs.HeroSelectCode.localVariables[0].getFromIndex(0).getAsNumber() - gdjs.HeroSelectCode.localVariables[0].getFromIndex(5).getAsNumber()) / 2);
}
}
{for(var i = 0, len = gdjs.HeroSelectCode.GDBtnConfirmHeroObjects2.length ;i < len;++i) {
    gdjs.HeroSelectCode.GDBtnConfirmHeroObjects2[i].setY(gdjs.HeroSelectCode.localVariables[0].getFromIndex(12).getAsNumber() + (64 - (gdjs.HeroSelectCode.GDBtnConfirmHeroObjects2[i].getHeight())) / 2);
}
}
}

}


};gdjs.HeroSelectCode.userFunc0x57b0bb8 = function GDJSInlineCode(runtimeScene, objects) {
"use strict";
  const ui = runtimeScene.getLayer('UI');
  const VW = ui.getCameraWidth(0);
  const BtnW = Math.min(400, VW - 32);
  for (const o of objects) { o.setWidth(BtnW); o.setHeight(64); }
};
gdjs.HeroSelectCode.eventsList5 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.HeroSelectCode.GDshort_9595buttonObjects1, gdjs.HeroSelectCode.GDshort_9595buttonObjects2);


const objects = gdjs.HeroSelectCode.GDshort_9595buttonObjects2;
gdjs.HeroSelectCode.userFunc0x57b0bb8(runtimeScene, objects);

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("BtnBack"), gdjs.HeroSelectCode.GDBtnBackObjects1);
/* Reuse gdjs.HeroSelectCode.GDshort_9595buttonObjects1 */
{for(var i = 0, len = gdjs.HeroSelectCode.GDshort_9595buttonObjects1.length ;i < len;++i) {
    gdjs.HeroSelectCode.GDshort_9595buttonObjects1[i].setX(gdjs.HeroSelectCode.localVariables[0].getFromIndex(2).getAsNumber() + (gdjs.HeroSelectCode.localVariables[0].getFromIndex(0).getAsNumber() - gdjs.HeroSelectCode.localVariables[0].getFromIndex(5).getAsNumber()) / 2);
}
}
{for(var i = 0, len = gdjs.HeroSelectCode.GDshort_9595buttonObjects1.length ;i < len;++i) {
    gdjs.HeroSelectCode.GDshort_9595buttonObjects1[i].setY(gdjs.HeroSelectCode.localVariables[0].getFromIndex(13).getAsNumber());
}
}
{for(var i = 0, len = gdjs.HeroSelectCode.GDBtnBackObjects1.length ;i < len;++i) {
    gdjs.HeroSelectCode.GDBtnBackObjects1[i].setWrapping(true);
}
}
{for(var i = 0, len = gdjs.HeroSelectCode.GDBtnBackObjects1.length ;i < len;++i) {
    gdjs.HeroSelectCode.GDBtnBackObjects1[i].setWrappingWidth(gdjs.HeroSelectCode.localVariables[0].getFromIndex(5).getAsNumber());
}
}
{for(var i = 0, len = gdjs.HeroSelectCode.GDBtnBackObjects1.length ;i < len;++i) {
    gdjs.HeroSelectCode.GDBtnBackObjects1[i].setX(gdjs.HeroSelectCode.localVariables[0].getFromIndex(2).getAsNumber() + (gdjs.HeroSelectCode.localVariables[0].getFromIndex(0).getAsNumber() - gdjs.HeroSelectCode.localVariables[0].getFromIndex(5).getAsNumber()) / 2);
}
}
{for(var i = 0, len = gdjs.HeroSelectCode.GDBtnBackObjects1.length ;i < len;++i) {
    gdjs.HeroSelectCode.GDBtnBackObjects1[i].setY(gdjs.HeroSelectCode.localVariables[0].getFromIndex(13).getAsNumber() + (64 - (gdjs.HeroSelectCode.GDBtnBackObjects1[i].getHeight())) / 2);
}
}
}

}


};gdjs.HeroSelectCode.eventsList6 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.HeroSelectCode.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.HeroSelectCode.GDlong_9595buttonObjects2.length;i<l;++i) {
    if ( gdjs.HeroSelectCode.GDlong_9595buttonObjects2[i].getVariableString(gdjs.HeroSelectCode.GDlong_9595buttonObjects2[i].getVariables().getFromIndex(0)) == "HeroOption1" ) {
        isConditionTrue_0 = true;
        gdjs.HeroSelectCode.GDlong_9595buttonObjects2[k] = gdjs.HeroSelectCode.GDlong_9595buttonObjects2[i];
        ++k;
    }
}
gdjs.HeroSelectCode.GDlong_9595buttonObjects2.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs.HeroSelectCode.eventsList1(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.HeroSelectCode.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.HeroSelectCode.GDlong_9595buttonObjects2.length;i<l;++i) {
    if ( gdjs.HeroSelectCode.GDlong_9595buttonObjects2[i].getVariableString(gdjs.HeroSelectCode.GDlong_9595buttonObjects2[i].getVariables().getFromIndex(0)) == "HeroOption2" ) {
        isConditionTrue_0 = true;
        gdjs.HeroSelectCode.GDlong_9595buttonObjects2[k] = gdjs.HeroSelectCode.GDlong_9595buttonObjects2[i];
        ++k;
    }
}
gdjs.HeroSelectCode.GDlong_9595buttonObjects2.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs.HeroSelectCode.eventsList2(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.HeroSelectCode.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.HeroSelectCode.GDlong_9595buttonObjects2.length;i<l;++i) {
    if ( gdjs.HeroSelectCode.GDlong_9595buttonObjects2[i].getVariableString(gdjs.HeroSelectCode.GDlong_9595buttonObjects2[i].getVariables().getFromIndex(0)) == "HeroOption3" ) {
        isConditionTrue_0 = true;
        gdjs.HeroSelectCode.GDlong_9595buttonObjects2[k] = gdjs.HeroSelectCode.GDlong_9595buttonObjects2[i];
        ++k;
    }
}
gdjs.HeroSelectCode.GDlong_9595buttonObjects2.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs.HeroSelectCode.eventsList3(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("short_button"), gdjs.HeroSelectCode.GDshort_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.HeroSelectCode.GDshort_9595buttonObjects2.length;i<l;++i) {
    if ( gdjs.HeroSelectCode.GDshort_9595buttonObjects2[i].getVariableString(gdjs.HeroSelectCode.GDshort_9595buttonObjects2[i].getVariables().getFromIndex(0)) == "BtnConfirmHero" ) {
        isConditionTrue_0 = true;
        gdjs.HeroSelectCode.GDshort_9595buttonObjects2[k] = gdjs.HeroSelectCode.GDshort_9595buttonObjects2[i];
        ++k;
    }
}
gdjs.HeroSelectCode.GDshort_9595buttonObjects2.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs.HeroSelectCode.eventsList4(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("short_button"), gdjs.HeroSelectCode.GDshort_9595buttonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.HeroSelectCode.GDshort_9595buttonObjects1.length;i<l;++i) {
    if ( gdjs.HeroSelectCode.GDshort_9595buttonObjects1[i].getVariableString(gdjs.HeroSelectCode.GDshort_9595buttonObjects1[i].getVariables().getFromIndex(0)) == "BtnBack" ) {
        isConditionTrue_0 = true;
        gdjs.HeroSelectCode.GDshort_9595buttonObjects1[k] = gdjs.HeroSelectCode.GDshort_9595buttonObjects1[i];
        ++k;
    }
}
gdjs.HeroSelectCode.GDshort_9595buttonObjects1.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs.HeroSelectCode.eventsList5(runtimeScene);} //End of subevents
}

}


};gdjs.HeroSelectCode.eventsList7 = function(runtimeScene) {

{


{
const variables = new gdjs.VariablesContainer();
{
const variable = new gdjs.Variable();
variable.setNumber(0);
variables._declare("VW", variable);
}
{
const variable = new gdjs.Variable();
variable.setNumber(0);
variables._declare("VH", variable);
}
{
const variable = new gdjs.Variable();
variable.setNumber(0);
variables._declare("VL", variable);
}
{
const variable = new gdjs.Variable();
variable.setNumber(0);
variables._declare("VT", variable);
}
{
const variable = new gdjs.Variable();
variable.setNumber(0);
variables._declare("CardW", variable);
}
{
const variable = new gdjs.Variable();
variable.setNumber(0);
variables._declare("BtnW", variable);
}
{
const variable = new gdjs.Variable();
variable.setNumber(0);
variables._declare("CardH", variable);
}
{
const variable = new gdjs.Variable();
variable.setNumber(0);
variables._declare("Gap", variable);
}
{
const variable = new gdjs.Variable();
variable.setNumber(0);
variables._declare("TitleW", variable);
}
{
const variable = new gdjs.Variable();
variable.setNumber(0);
variables._declare("Card1Y", variable);
}
{
const variable = new gdjs.Variable();
variable.setNumber(0);
variables._declare("Card2Y", variable);
}
{
const variable = new gdjs.Variable();
variable.setNumber(0);
variables._declare("Card3Y", variable);
}
{
const variable = new gdjs.Variable();
variable.setNumber(0);
variables._declare("ConfirmY", variable);
}
{
const variable = new gdjs.Variable();
variable.setNumber(0);
variables._declare("BackY", variable);
}
gdjs.HeroSelectCode.localVariables.push(variables);
}
let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("TitleText"), gdjs.HeroSelectCode.GDTitleTextObjects1);
{gdjs.HeroSelectCode.localVariables[0].getFromIndex(0).setNumber(gdjs.evtTools.camera.getCameraWidth(runtimeScene, "UI", 0));
}
{gdjs.HeroSelectCode.localVariables[0].getFromIndex(1).setNumber(gdjs.evtTools.camera.getCameraHeight(runtimeScene, "UI", 0));
}
{gdjs.HeroSelectCode.localVariables[0].getFromIndex(2).setNumber(gdjs.evtTools.camera.getCameraBorderLeft(runtimeScene, "UI", 0));
}
{gdjs.HeroSelectCode.localVariables[0].getFromIndex(3).setNumber(gdjs.evtTools.camera.getCameraBorderTop(runtimeScene, "UI", 0));
}
{gdjs.HeroSelectCode.localVariables[0].getFromIndex(4).setNumber(Math.min(540, gdjs.HeroSelectCode.localVariables[0].getFromIndex(0).getAsNumber() - 32));
}
{gdjs.HeroSelectCode.localVariables[0].getFromIndex(5).setNumber(Math.min(400, gdjs.HeroSelectCode.localVariables[0].getFromIndex(0).getAsNumber() - 32));
}
{gdjs.HeroSelectCode.localVariables[0].getFromIndex(6).setNumber(Math.min(150, Math.max(80, (gdjs.HeroSelectCode.localVariables[0].getFromIndex(1).getAsNumber() - 296) / 3)));
}
{gdjs.HeroSelectCode.localVariables[0].getFromIndex(7).setNumber(16 + Math.max(0, gdjs.HeroSelectCode.localVariables[0].getFromIndex(1).getAsNumber() - 296 - 3 * gdjs.HeroSelectCode.localVariables[0].getFromIndex(6).getAsNumber()) / 5);
}
{gdjs.HeroSelectCode.localVariables[0].getFromIndex(8).setNumber(Math.min(600, gdjs.HeroSelectCode.localVariables[0].getFromIndex(0).getAsNumber() - 32));
}
{gdjs.HeroSelectCode.localVariables[0].getFromIndex(9).setNumber(gdjs.HeroSelectCode.localVariables[0].getFromIndex(3).getAsNumber() + 16 + 56 + gdjs.HeroSelectCode.localVariables[0].getFromIndex(7).getAsNumber());
}
{gdjs.HeroSelectCode.localVariables[0].getFromIndex(10).setNumber(gdjs.HeroSelectCode.localVariables[0].getFromIndex(9).getAsNumber() + gdjs.HeroSelectCode.localVariables[0].getFromIndex(6).getAsNumber() + gdjs.HeroSelectCode.localVariables[0].getFromIndex(7).getAsNumber());
}
{gdjs.HeroSelectCode.localVariables[0].getFromIndex(11).setNumber(gdjs.HeroSelectCode.localVariables[0].getFromIndex(10).getAsNumber() + gdjs.HeroSelectCode.localVariables[0].getFromIndex(6).getAsNumber() + gdjs.HeroSelectCode.localVariables[0].getFromIndex(7).getAsNumber());
}
{gdjs.HeroSelectCode.localVariables[0].getFromIndex(12).setNumber(gdjs.HeroSelectCode.localVariables[0].getFromIndex(11).getAsNumber() + gdjs.HeroSelectCode.localVariables[0].getFromIndex(6).getAsNumber() + gdjs.HeroSelectCode.localVariables[0].getFromIndex(7).getAsNumber());
}
{gdjs.HeroSelectCode.localVariables[0].getFromIndex(13).setNumber(gdjs.HeroSelectCode.localVariables[0].getFromIndex(12).getAsNumber() + 64 + gdjs.HeroSelectCode.localVariables[0].getFromIndex(7).getAsNumber());
}
{for(var i = 0, len = gdjs.HeroSelectCode.GDTitleTextObjects1.length ;i < len;++i) {
    gdjs.HeroSelectCode.GDTitleTextObjects1[i].setWrapping(true);
}
}
{for(var i = 0, len = gdjs.HeroSelectCode.GDTitleTextObjects1.length ;i < len;++i) {
    gdjs.HeroSelectCode.GDTitleTextObjects1[i].setWrappingWidth(gdjs.HeroSelectCode.localVariables[0].getFromIndex(8).getAsNumber());
}
}
{for(var i = 0, len = gdjs.HeroSelectCode.GDTitleTextObjects1.length ;i < len;++i) {
    gdjs.HeroSelectCode.GDTitleTextObjects1[i].setX(gdjs.HeroSelectCode.localVariables[0].getFromIndex(2).getAsNumber() + (gdjs.HeroSelectCode.localVariables[0].getFromIndex(0).getAsNumber() - gdjs.HeroSelectCode.localVariables[0].getFromIndex(8).getAsNumber()) / 2);
}
}
{for(var i = 0, len = gdjs.HeroSelectCode.GDTitleTextObjects1.length ;i < len;++i) {
    gdjs.HeroSelectCode.GDTitleTextObjects1[i].setY(gdjs.HeroSelectCode.localVariables[0].getFromIndex(3).getAsNumber() + 16);
}
}

{ //Subevents
gdjs.HeroSelectCode.eventsList6(runtimeScene);} //End of subevents
}
gdjs.HeroSelectCode.localVariables.pop();

}


};gdjs.HeroSelectCode.userFunc0x35edbd0 = function GDJSInlineCode(runtimeScene) {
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
  swap('short_button', 'assets/Buttons_batch2/Button_Square_');
};
gdjs.HeroSelectCode.userFunc0x576d1c8 = function GDJSInlineCode(runtimeScene) {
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
gdjs.HeroSelectCode.eventsList8 = function(runtimeScene) {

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


gdjs.HeroSelectCode.userFunc0x576d1c8(runtimeScene);

}


};gdjs.HeroSelectCode.eventsList9 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


gdjs.HeroSelectCode.userFunc0x30954d8(runtimeScene);

}


{

gdjs.copyArray(runtimeScene.getObjects("BtnBack"), gdjs.HeroSelectCode.GDBtnBackObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.HeroSelectCode.mapOfGDgdjs_9546HeroSelectCode_9546GDBtnBackObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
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


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BtnConfirmHero"), gdjs.HeroSelectCode.GDBtnConfirmHeroObjects1);
gdjs.copyArray(runtimeScene.getObjects("HeroOption1"), gdjs.HeroSelectCode.GDHeroOption1Objects1);
gdjs.copyArray(runtimeScene.getObjects("HeroOption2"), gdjs.HeroSelectCode.GDHeroOption2Objects1);
gdjs.copyArray(runtimeScene.getObjects("HeroOption3"), gdjs.HeroSelectCode.GDHeroOption3Objects1);
{runtimeScene.getScene().getVariables().getFromIndex(3).setString(runtimeScene.getGame().getVariables().getFromIndex(109).getAsString());
}
{for(var i = 0, len = gdjs.HeroSelectCode.GDBtnConfirmHeroObjects1.length ;i < len;++i) {
    gdjs.HeroSelectCode.GDBtnConfirmHeroObjects1[i].getBehavior("Text").setText("Confirm Hero");
}
}
{for(var i = 0, len = gdjs.HeroSelectCode.GDHeroOption1Objects1.length ;i < len;++i) {
    gdjs.HeroSelectCode.GDHeroOption1Objects1[i].setWrapping(true);
}
}
{for(var i = 0, len = gdjs.HeroSelectCode.GDHeroOption1Objects1.length ;i < len;++i) {
    gdjs.HeroSelectCode.GDHeroOption1Objects1[i].setWrappingWidth(500);
}
}
{for(var i = 0, len = gdjs.HeroSelectCode.GDHeroOption2Objects1.length ;i < len;++i) {
    gdjs.HeroSelectCode.GDHeroOption2Objects1[i].setWrapping(true);
}
}
{for(var i = 0, len = gdjs.HeroSelectCode.GDHeroOption2Objects1.length ;i < len;++i) {
    gdjs.HeroSelectCode.GDHeroOption2Objects1[i].setWrappingWidth(500);
}
}
{for(var i = 0, len = gdjs.HeroSelectCode.GDHeroOption3Objects1.length ;i < len;++i) {
    gdjs.HeroSelectCode.GDHeroOption3Objects1[i].setWrapping(true);
}
}
{for(var i = 0, len = gdjs.HeroSelectCode.GDHeroOption3Objects1.length ;i < len;++i) {
    gdjs.HeroSelectCode.GDHeroOption3Objects1[i].setWrappingWidth(500);
}
}
}

}


{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(3).getAsString() == runtimeScene.getGame().getVariables().getFromIndex(129).getChild(0).getChild("HeroId").getAsString());
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("HeroOption1"), gdjs.HeroSelectCode.GDHeroOption1Objects1);
{for(var i = 0, len = gdjs.HeroSelectCode.GDHeroOption1Objects1.length ;i < len;++i) {
    gdjs.HeroSelectCode.GDHeroOption1Objects1[i].getBehavior("Text").setText("▶ " + runtimeScene.getGame().getVariables().getFromIndex(129).getChild(0).getChild("Name").getAsString() + " — " + runtimeScene.getGame().getVariables().getFromIndex(129).getChild(0).getChild("Description").getAsString());
}
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
gdjs.copyArray(runtimeScene.getObjects("HeroOption1"), gdjs.HeroSelectCode.GDHeroOption1Objects1);
{for(var i = 0, len = gdjs.HeroSelectCode.GDHeroOption1Objects1.length ;i < len;++i) {
    gdjs.HeroSelectCode.GDHeroOption1Objects1[i].getBehavior("Text").setText(runtimeScene.getGame().getVariables().getFromIndex(129).getChild(0).getChild("Name").getAsString() + " — " + runtimeScene.getGame().getVariables().getFromIndex(129).getChild(0).getChild("Description").getAsString());
}
}
elseEventsChainSatisfied = true;
}
}

}


{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(3).getAsString() == runtimeScene.getGame().getVariables().getFromIndex(129).getChild(1).getChild("HeroId").getAsString());
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("HeroOption2"), gdjs.HeroSelectCode.GDHeroOption2Objects1);
{for(var i = 0, len = gdjs.HeroSelectCode.GDHeroOption2Objects1.length ;i < len;++i) {
    gdjs.HeroSelectCode.GDHeroOption2Objects1[i].getBehavior("Text").setText("▶ " + runtimeScene.getGame().getVariables().getFromIndex(129).getChild(1).getChild("Name").getAsString() + " — " + runtimeScene.getGame().getVariables().getFromIndex(129).getChild(1).getChild("Description").getAsString());
}
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
gdjs.copyArray(runtimeScene.getObjects("HeroOption2"), gdjs.HeroSelectCode.GDHeroOption2Objects1);
{for(var i = 0, len = gdjs.HeroSelectCode.GDHeroOption2Objects1.length ;i < len;++i) {
    gdjs.HeroSelectCode.GDHeroOption2Objects1[i].getBehavior("Text").setText(runtimeScene.getGame().getVariables().getFromIndex(129).getChild(1).getChild("Name").getAsString() + " — " + runtimeScene.getGame().getVariables().getFromIndex(129).getChild(1).getChild("Description").getAsString());
}
}
elseEventsChainSatisfied = true;
}
}

}


{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(3).getAsString() == runtimeScene.getGame().getVariables().getFromIndex(129).getChild(2).getChild("HeroId").getAsString());
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("HeroOption3"), gdjs.HeroSelectCode.GDHeroOption3Objects1);
{for(var i = 0, len = gdjs.HeroSelectCode.GDHeroOption3Objects1.length ;i < len;++i) {
    gdjs.HeroSelectCode.GDHeroOption3Objects1[i].getBehavior("Text").setText("▶ " + runtimeScene.getGame().getVariables().getFromIndex(129).getChild(2).getChild("Name").getAsString() + " — " + runtimeScene.getGame().getVariables().getFromIndex(129).getChild(2).getChild("Description").getAsString());
}
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
gdjs.copyArray(runtimeScene.getObjects("HeroOption3"), gdjs.HeroSelectCode.GDHeroOption3Objects1);
{for(var i = 0, len = gdjs.HeroSelectCode.GDHeroOption3Objects1.length ;i < len;++i) {
    gdjs.HeroSelectCode.GDHeroOption3Objects1[i].getBehavior("Text").setText(runtimeScene.getGame().getVariables().getFromIndex(129).getChild(2).getChild("Name").getAsString() + " — " + runtimeScene.getGame().getVariables().getFromIndex(129).getChild(2).getChild("Description").getAsString());
}
}
elseEventsChainSatisfied = true;
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("HeroOption1"), gdjs.HeroSelectCode.GDHeroOption1Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.HeroSelectCode.mapOfGDgdjs_9546HeroSelectCode_9546GDHeroOption1Objects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(3).setString(runtimeScene.getGame().getVariables().getFromIndex(129).getChild(0).getChild("HeroId").getAsString());
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("HeroOption2"), gdjs.HeroSelectCode.GDHeroOption2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.HeroSelectCode.mapOfGDgdjs_9546HeroSelectCode_9546GDHeroOption2Objects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(3).setString(runtimeScene.getGame().getVariables().getFromIndex(129).getChild(1).getChild("HeroId").getAsString());
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("HeroOption3"), gdjs.HeroSelectCode.GDHeroOption3Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.HeroSelectCode.mapOfGDgdjs_9546HeroSelectCode_9546GDHeroOption3Objects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(3).setString(runtimeScene.getGame().getVariables().getFromIndex(129).getChild(2).getChild("HeroId").getAsString());
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BtnConfirmHero"), gdjs.HeroSelectCode.GDBtnConfirmHeroObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.HeroSelectCode.mapOfGDgdjs_9546HeroSelectCode_9546GDBtnConfirmHeroObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
}
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.HeroSelectCode.eventsList0(runtimeScene);} //End of subevents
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


gdjs.HeroSelectCode.userFunc0x3946360(runtimeScene);

}


{


gdjs.HeroSelectCode.eventsList7(runtimeScene);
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


gdjs.HeroSelectCode.userFunc0x35edbd0(runtimeScene);

}


{


gdjs.HeroSelectCode.eventsList8(runtimeScene);
}

}

};

gdjs.HeroSelectCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.HeroSelectCode.GDTitleTextObjects1.length = 0;
gdjs.HeroSelectCode.GDTitleTextObjects2.length = 0;
gdjs.HeroSelectCode.GDTitleTextObjects3.length = 0;
gdjs.HeroSelectCode.GDBtnBackObjects1.length = 0;
gdjs.HeroSelectCode.GDBtnBackObjects2.length = 0;
gdjs.HeroSelectCode.GDBtnBackObjects3.length = 0;
gdjs.HeroSelectCode.GDHeroOption1Objects1.length = 0;
gdjs.HeroSelectCode.GDHeroOption1Objects2.length = 0;
gdjs.HeroSelectCode.GDHeroOption1Objects3.length = 0;
gdjs.HeroSelectCode.GDHeroOption2Objects1.length = 0;
gdjs.HeroSelectCode.GDHeroOption2Objects2.length = 0;
gdjs.HeroSelectCode.GDHeroOption2Objects3.length = 0;
gdjs.HeroSelectCode.GDHeroOption3Objects1.length = 0;
gdjs.HeroSelectCode.GDHeroOption3Objects2.length = 0;
gdjs.HeroSelectCode.GDHeroOption3Objects3.length = 0;
gdjs.HeroSelectCode.GDBtnConfirmHeroObjects1.length = 0;
gdjs.HeroSelectCode.GDBtnConfirmHeroObjects2.length = 0;
gdjs.HeroSelectCode.GDBtnConfirmHeroObjects3.length = 0;
gdjs.HeroSelectCode.GDAnimationPNGs_9595Batch2Objects1.length = 0;
gdjs.HeroSelectCode.GDAnimationPNGs_9595Batch2Objects2.length = 0;
gdjs.HeroSelectCode.GDAnimationPNGs_9595Batch2Objects3.length = 0;
gdjs.HeroSelectCode.GDButtons_9595batch2Objects1.length = 0;
gdjs.HeroSelectCode.GDButtons_9595batch2Objects2.length = 0;
gdjs.HeroSelectCode.GDButtons_9595batch2Objects3.length = 0;
gdjs.HeroSelectCode.GDMenuBgObjects1.length = 0;
gdjs.HeroSelectCode.GDMenuBgObjects2.length = 0;
gdjs.HeroSelectCode.GDMenuBgObjects3.length = 0;
gdjs.HeroSelectCode.GDMenuDimObjects1.length = 0;
gdjs.HeroSelectCode.GDMenuDimObjects2.length = 0;
gdjs.HeroSelectCode.GDMenuDimObjects3.length = 0;
gdjs.HeroSelectCode.GDlong_9595buttonObjects1.length = 0;
gdjs.HeroSelectCode.GDlong_9595buttonObjects2.length = 0;
gdjs.HeroSelectCode.GDlong_9595buttonObjects3.length = 0;
gdjs.HeroSelectCode.GDshort_9595buttonObjects1.length = 0;
gdjs.HeroSelectCode.GDshort_9595buttonObjects2.length = 0;
gdjs.HeroSelectCode.GDshort_9595buttonObjects3.length = 0;
gdjs.HeroSelectCode.GDBtnTabPanelObjects1.length = 0;
gdjs.HeroSelectCode.GDBtnTabPanelObjects2.length = 0;
gdjs.HeroSelectCode.GDBtnTabPanelObjects3.length = 0;
gdjs.HeroSelectCode.GDPanelStandardObjects1.length = 0;
gdjs.HeroSelectCode.GDPanelStandardObjects2.length = 0;
gdjs.HeroSelectCode.GDPanelStandardObjects3.length = 0;
gdjs.HeroSelectCode.GDPanelWideObjects1.length = 0;
gdjs.HeroSelectCode.GDPanelWideObjects2.length = 0;
gdjs.HeroSelectCode.GDPanelWideObjects3.length = 0;
gdjs.HeroSelectCode.GDPanelStripObjects1.length = 0;
gdjs.HeroSelectCode.GDPanelStripObjects2.length = 0;
gdjs.HeroSelectCode.GDPanelStripObjects3.length = 0;

gdjs.HeroSelectCode.eventsList9(runtimeScene);
gdjs.HeroSelectCode.GDTitleTextObjects1.length = 0;
gdjs.HeroSelectCode.GDTitleTextObjects2.length = 0;
gdjs.HeroSelectCode.GDTitleTextObjects3.length = 0;
gdjs.HeroSelectCode.GDBtnBackObjects1.length = 0;
gdjs.HeroSelectCode.GDBtnBackObjects2.length = 0;
gdjs.HeroSelectCode.GDBtnBackObjects3.length = 0;
gdjs.HeroSelectCode.GDHeroOption1Objects1.length = 0;
gdjs.HeroSelectCode.GDHeroOption1Objects2.length = 0;
gdjs.HeroSelectCode.GDHeroOption1Objects3.length = 0;
gdjs.HeroSelectCode.GDHeroOption2Objects1.length = 0;
gdjs.HeroSelectCode.GDHeroOption2Objects2.length = 0;
gdjs.HeroSelectCode.GDHeroOption2Objects3.length = 0;
gdjs.HeroSelectCode.GDHeroOption3Objects1.length = 0;
gdjs.HeroSelectCode.GDHeroOption3Objects2.length = 0;
gdjs.HeroSelectCode.GDHeroOption3Objects3.length = 0;
gdjs.HeroSelectCode.GDBtnConfirmHeroObjects1.length = 0;
gdjs.HeroSelectCode.GDBtnConfirmHeroObjects2.length = 0;
gdjs.HeroSelectCode.GDBtnConfirmHeroObjects3.length = 0;
gdjs.HeroSelectCode.GDAnimationPNGs_9595Batch2Objects1.length = 0;
gdjs.HeroSelectCode.GDAnimationPNGs_9595Batch2Objects2.length = 0;
gdjs.HeroSelectCode.GDAnimationPNGs_9595Batch2Objects3.length = 0;
gdjs.HeroSelectCode.GDButtons_9595batch2Objects1.length = 0;
gdjs.HeroSelectCode.GDButtons_9595batch2Objects2.length = 0;
gdjs.HeroSelectCode.GDButtons_9595batch2Objects3.length = 0;
gdjs.HeroSelectCode.GDMenuBgObjects1.length = 0;
gdjs.HeroSelectCode.GDMenuBgObjects2.length = 0;
gdjs.HeroSelectCode.GDMenuBgObjects3.length = 0;
gdjs.HeroSelectCode.GDMenuDimObjects1.length = 0;
gdjs.HeroSelectCode.GDMenuDimObjects2.length = 0;
gdjs.HeroSelectCode.GDMenuDimObjects3.length = 0;
gdjs.HeroSelectCode.GDlong_9595buttonObjects1.length = 0;
gdjs.HeroSelectCode.GDlong_9595buttonObjects2.length = 0;
gdjs.HeroSelectCode.GDlong_9595buttonObjects3.length = 0;
gdjs.HeroSelectCode.GDshort_9595buttonObjects1.length = 0;
gdjs.HeroSelectCode.GDshort_9595buttonObjects2.length = 0;
gdjs.HeroSelectCode.GDshort_9595buttonObjects3.length = 0;
gdjs.HeroSelectCode.GDBtnTabPanelObjects1.length = 0;
gdjs.HeroSelectCode.GDBtnTabPanelObjects2.length = 0;
gdjs.HeroSelectCode.GDBtnTabPanelObjects3.length = 0;
gdjs.HeroSelectCode.GDPanelStandardObjects1.length = 0;
gdjs.HeroSelectCode.GDPanelStandardObjects2.length = 0;
gdjs.HeroSelectCode.GDPanelStandardObjects3.length = 0;
gdjs.HeroSelectCode.GDPanelWideObjects1.length = 0;
gdjs.HeroSelectCode.GDPanelWideObjects2.length = 0;
gdjs.HeroSelectCode.GDPanelWideObjects3.length = 0;
gdjs.HeroSelectCode.GDPanelStripObjects1.length = 0;
gdjs.HeroSelectCode.GDPanelStripObjects2.length = 0;
gdjs.HeroSelectCode.GDPanelStripObjects3.length = 0;


return;

}

gdjs['HeroSelectCode'] = gdjs.HeroSelectCode;
