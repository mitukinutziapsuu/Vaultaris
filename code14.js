gdjs.AFKFarmingCode = {};
gdjs.AFKFarmingCode.localVariables = [];
gdjs.AFKFarmingCode.idToCallbackMap = new Map();
gdjs.AFKFarmingCode.GDTitleTextObjects1= [];
gdjs.AFKFarmingCode.GDTitleTextObjects2= [];
gdjs.AFKFarmingCode.GDTitleTextObjects3= [];
gdjs.AFKFarmingCode.GDBtnBackObjects1= [];
gdjs.AFKFarmingCode.GDBtnBackObjects2= [];
gdjs.AFKFarmingCode.GDBtnBackObjects3= [];
gdjs.AFKFarmingCode.GDStatusTextObjects1= [];
gdjs.AFKFarmingCode.GDStatusTextObjects2= [];
gdjs.AFKFarmingCode.GDStatusTextObjects3= [];
gdjs.AFKFarmingCode.GDReportTextObjects1= [];
gdjs.AFKFarmingCode.GDReportTextObjects2= [];
gdjs.AFKFarmingCode.GDReportTextObjects3= [];
gdjs.AFKFarmingCode.GDBtnStartObjects1= [];
gdjs.AFKFarmingCode.GDBtnStartObjects2= [];
gdjs.AFKFarmingCode.GDBtnStartObjects3= [];
gdjs.AFKFarmingCode.GDBtnStopObjects1= [];
gdjs.AFKFarmingCode.GDBtnStopObjects2= [];
gdjs.AFKFarmingCode.GDBtnStopObjects3= [];
gdjs.AFKFarmingCode.GDBtnDismissObjects1= [];
gdjs.AFKFarmingCode.GDBtnDismissObjects2= [];
gdjs.AFKFarmingCode.GDBtnDismissObjects3= [];
gdjs.AFKFarmingCode.GDGateTextObjects1= [];
gdjs.AFKFarmingCode.GDGateTextObjects2= [];
gdjs.AFKFarmingCode.GDGateTextObjects3= [];
gdjs.AFKFarmingCode.GDMenuBgObjects1= [];
gdjs.AFKFarmingCode.GDMenuBgObjects2= [];
gdjs.AFKFarmingCode.GDMenuBgObjects3= [];
gdjs.AFKFarmingCode.GDMenuDimObjects1= [];
gdjs.AFKFarmingCode.GDMenuDimObjects2= [];
gdjs.AFKFarmingCode.GDMenuDimObjects3= [];
gdjs.AFKFarmingCode.GDlong_9595buttonObjects1= [];
gdjs.AFKFarmingCode.GDlong_9595buttonObjects2= [];
gdjs.AFKFarmingCode.GDlong_9595buttonObjects3= [];
gdjs.AFKFarmingCode.GDshort_9595buttonObjects1= [];
gdjs.AFKFarmingCode.GDshort_9595buttonObjects2= [];
gdjs.AFKFarmingCode.GDshort_9595buttonObjects3= [];
gdjs.AFKFarmingCode.GDBtnTabPanelObjects1= [];
gdjs.AFKFarmingCode.GDBtnTabPanelObjects2= [];
gdjs.AFKFarmingCode.GDBtnTabPanelObjects3= [];
gdjs.AFKFarmingCode.GDPanelStandardObjects1= [];
gdjs.AFKFarmingCode.GDPanelStandardObjects2= [];
gdjs.AFKFarmingCode.GDPanelStandardObjects3= [];
gdjs.AFKFarmingCode.GDPanelWideObjects1= [];
gdjs.AFKFarmingCode.GDPanelWideObjects2= [];
gdjs.AFKFarmingCode.GDPanelWideObjects3= [];
gdjs.AFKFarmingCode.GDPanelStripObjects1= [];
gdjs.AFKFarmingCode.GDPanelStripObjects2= [];
gdjs.AFKFarmingCode.GDPanelStripObjects3= [];


gdjs.AFKFarmingCode.userFunc0x30954d8 = function GDJSInlineCode(runtimeScene) {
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
gdjs.AFKFarmingCode.userFunc0x5af7780 = function GDJSInlineCode(runtimeScene) {
"use strict";
  const gv = runtimeScene.getGame().getVariables();
  const sv = runtimeScene.getVariables();
  const nowMs = Date.now();
  if (gv.get('AfkActive').getAsBoolean()) {
    const fl = Math.round(gv.get('AfkFloor').getAsNumber()) || 0;
    let st = gv.get('AfkStartTime').getAsNumber();
    if (!(st > 0)) st = nowMs;
    let elH = (nowMs - st) / 3600000;
    if (!(elH > 0)) elH = 0;
    if (elH > 0 && fl >= 1) {
      const rate = (gv.get('AfkBaseRate').getAsNumber() || 10) * (1 + (fl - 1) * (gv.get('AfkFloorStep').getAsNumber() || 0)) * 1;
      const wins = Math.floor(elH * rate);
      if (wins > 0) {
        const gain = wins * (gv.get('AfkXpPerVictory').getAsNumber() || 2);
        gv.get('StatusXP').setNumber(Math.floor(gv.get('StatusXP').getAsNumber() || 0) + gain);
        gv.get('AfkReport').setString('AFK ' + Math.floor(elH) + 'h ' + Math.floor((elH - Math.floor(elH)) * 60) + 'm on floor ' + fl + ': ' + wins + ' victories, +' + gain + ' StatusXP (' + rate.toFixed(1) + '/h).');
      }
    }
    gv.get('AfkStartTime').setNumber(nowMs);
  }
  let hi = 0, l10 = false;
  try {
    const lp = gv.get('LevelProgression');
    for (let i = 0; i < lp.getChildrenCount(); i++) {
      try { if (lp.getChildAt(i).getChild('IsCompleted').getAsBoolean()) hi = i + 1; } catch (e1) {}
      try { if (i === 9 && lp.getChildAt(i).getChild('IsCompleted').getAsBoolean()) l10 = true; } catch (e2) {}
    }
  } catch (e3) {}
  const running = gv.get('AfkActive').getAsBoolean();
  sv.get('AfkLocked').setBoolean(!l10);
  sv.get('AfkRunning').setBoolean(running);
  const flNow = Math.round(gv.get('AfkFloor').getAsNumber()) || 0;
  const rateNow = (gv.get('AfkBaseRate').getAsNumber() || 10) * (1 + (Math.max(flNow, 1) - 1) * (gv.get('AfkFloorStep').getAsNumber() || 0)) * 1;
  const sxp = Math.floor(gv.get('StatusXP').getAsNumber()) || 0;
  const statusLine = (running ? 'AFK: Active — Floor ' + flNow + ' @ ' + rateNow.toFixed(1) + '/h' : 'AFK: Idle') + ' | Highest floor: ' + hi + ' | StatusXP: ' + sxp;
  const rep = gv.get('AfkReport').getAsString();
  try { runtimeScene.getObjects('StatusText')[0].getBehavior('Text').setText(statusLine); } catch (e4) {}
  try { runtimeScene.getObjects('ReportText')[0].getBehavior('Text').setText(rep || 'No recent AFK report.'); } catch (e5) {}
  try { runtimeScene.getObjects('GateText')[0].getBehavior('Text').setText(l10 ? '' : 'Conquer Level 10 to unlock AFK farming.'); } catch (e6) {}
  const save = { Version: Math.round(gv.get('SaveFormatVersion').getAsNumber()) || 1, EquippedWeaponId: gv.get('EquippedWeaponId').getAsString(), EquippedSkill1Id: gv.get('EquippedSkill1Id').getAsString(), EquippedSkill2Id: gv.get('EquippedSkill2Id').getAsString(), OwnedSkills: gv.get('OwnedSkills').toJSObject(), SelectedHeroId: gv.get('SelectedHeroId').getAsString(), EquippedArmorId: gv.get('EquippedArmorId').getAsString(), EquippedAccessoryId: gv.get('EquippedAccessoryId').getAsString(), HeroLevel: Math.round(gv.get('HeroLevel').getAsNumber()), HeroXP: parseFloat(gv.get('HeroXP').getAsNumber()) || 0, LastPlayedTimestamp: Date.now(), PendingOfflineRewards: Math.round(gv.get('PendingOfflineRewards').getAsNumber()) || 0, CurrentLevelId: gv.get('CurrentLevelId').getAsString() || 'level_1', LevelProgression: gv.get('LevelProgression').toJSObject(), LevelSeeds: gv.get('LevelSeeds').toJSObject(), Checkpoints: gv.get('CheckpointActivated').toJSObject(), CheckpointRespawn: gv.get('CheckpointRespawn').getAsString(), StatusXP: Math.floor(gv.get('StatusXP').getAsNumber()) || 0, AfkActive: gv.get('AfkActive').getAsBoolean(), AfkStartTime: Math.floor(gv.get('AfkStartTime').getAsNumber()) || 0, AfkFloor: Math.round(gv.get('AfkFloor').getAsNumber()) || 0, AfkReport: gv.get('AfkReport').getAsString(), StatusAgility: Math.round(gv.get('StatusAgility').getAsNumber()) || 1, StatusSpeed: Math.round(gv.get('StatusSpeed').getAsNumber()) || 1, StatusParry: Math.round(gv.get('StatusParry').getAsNumber()) || 1, SpeedCharge: Math.round(gv.get('SpeedCharge').getAsNumber()) || 0, ExtraAttacks: Math.round(gv.get('ExtraAttacks').getAsNumber()) || 0, StatusPoints: Math.floor(gv.get('StatusPoints').getAsNumber()) || 0, StatusLevelRecorded: Math.round(gv.get('StatusLevelRecorded').getAsNumber()) || 1, InsightEXP: Math.floor(gv.get('InsightEXP').getAsNumber()) || 0, InsightLevel: Math.floor(gv.get('InsightLevel').getAsNumber()) || 0, InsightPoints: Math.floor(gv.get('InsightPoints').getAsNumber()) || 0, InsightSkillPoints: Math.floor(gv.get('InsightSkillPoints').getAsNumber()) || 0, InsightAllocA: Math.floor(gv.get('InsightAllocA').getAsNumber()) || 0, InsightAllocS: Math.floor(gv.get('InsightAllocS').getAsNumber()) || 0, InsightAllocP: Math.floor(gv.get('InsightAllocP').getAsNumber()) || 0, DiscoveredBehaviors: gv.get('DiscoveredBehaviors').toJSObject(), AlmanacUnlocked: gv.get('AlmanacUnlocked').toJSObject(), EnemyVictoryCounts: gv.get('EnemyVictoryCounts').toJSObject(), DefeatedEnemies: gv.get('DefeatedEnemies').toJSObject() };
  gdjs.evtTools.storage.loadJSONFileFromStorage('DarkTacticalSave');
  gdjs.evtTools.storage.writeStringInJSONFile('DarkTacticalSave', 'dark_tactical_save_1', JSON.stringify(save));
  gdjs.evtTools.storage.unloadJSONFile('DarkTacticalSave');
  gv.get('SaveAvailable').setBoolean(true);
};
gdjs.AFKFarmingCode.eventsList0 = function(runtimeScene) {

{


gdjs.AFKFarmingCode.userFunc0x5af7780(runtimeScene);

}


};gdjs.AFKFarmingCode.mapOfGDgdjs_9546AFKFarmingCode_9546GDBtnBackObjects1Objects = Hashtable.newFrom({"BtnBack": gdjs.AFKFarmingCode.GDBtnBackObjects1});
gdjs.AFKFarmingCode.mapOfGDgdjs_9546AFKFarmingCode_9546GDBtnStartObjects1Objects = Hashtable.newFrom({"BtnStart": gdjs.AFKFarmingCode.GDBtnStartObjects1});
gdjs.AFKFarmingCode.userFunc0x328e308 = function GDJSInlineCode(runtimeScene) {
"use strict";
  const gv = runtimeScene.getGame().getVariables();
  const nowMs = Date.now();
  let hi = 0, l10 = false;
  try {
    const lp = gv.get('LevelProgression');
    for (let i = 0; i < lp.getChildrenCount(); i++) {
      try { if (lp.getChildAt(i).getChild('IsCompleted').getAsBoolean()) hi = i + 1; } catch (e1) {}
      try { if (i === 9 && lp.getChildAt(i).getChild('IsCompleted').getAsBoolean()) l10 = true; } catch (e2) {}
    }
  } catch (e3) {}
  if (l10 && hi >= 1 && !gv.get('AfkActive').getAsBoolean()) {
    gv.get('AfkActive').setBoolean(true);
    gv.get('AfkStartTime').setNumber(nowMs);
    gv.get('AfkFloor').setNumber(hi);
    const save = { Version: Math.round(gv.get('SaveFormatVersion').getAsNumber()) || 1, EquippedWeaponId: gv.get('EquippedWeaponId').getAsString(), EquippedSkill1Id: gv.get('EquippedSkill1Id').getAsString(), EquippedSkill2Id: gv.get('EquippedSkill2Id').getAsString(), OwnedSkills: gv.get('OwnedSkills').toJSObject(), SelectedHeroId: gv.get('SelectedHeroId').getAsString(), EquippedArmorId: gv.get('EquippedArmorId').getAsString(), EquippedAccessoryId: gv.get('EquippedAccessoryId').getAsString(), HeroLevel: Math.round(gv.get('HeroLevel').getAsNumber()), HeroXP: parseFloat(gv.get('HeroXP').getAsNumber()) || 0, LastPlayedTimestamp: Date.now(), PendingOfflineRewards: Math.round(gv.get('PendingOfflineRewards').getAsNumber()) || 0, CurrentLevelId: gv.get('CurrentLevelId').getAsString() || 'level_1', LevelProgression: gv.get('LevelProgression').toJSObject(), LevelSeeds: gv.get('LevelSeeds').toJSObject(), Checkpoints: gv.get('CheckpointActivated').toJSObject(), CheckpointRespawn: gv.get('CheckpointRespawn').getAsString(), StatusXP: Math.floor(gv.get('StatusXP').getAsNumber()) || 0, AfkActive: gv.get('AfkActive').getAsBoolean(), AfkStartTime: Math.floor(gv.get('AfkStartTime').getAsNumber()) || 0, AfkFloor: Math.round(gv.get('AfkFloor').getAsNumber()) || 0, AfkReport: gv.get('AfkReport').getAsString(), StatusAgility: Math.round(gv.get('StatusAgility').getAsNumber()) || 1, StatusSpeed: Math.round(gv.get('StatusSpeed').getAsNumber()) || 1, StatusParry: Math.round(gv.get('StatusParry').getAsNumber()) || 1, SpeedCharge: Math.round(gv.get('SpeedCharge').getAsNumber()) || 0, ExtraAttacks: Math.round(gv.get('ExtraAttacks').getAsNumber()) || 0, StatusPoints: Math.floor(gv.get('StatusPoints').getAsNumber()) || 0, StatusLevelRecorded: Math.round(gv.get('StatusLevelRecorded').getAsNumber()) || 1, InsightEXP: Math.floor(gv.get('InsightEXP').getAsNumber()) || 0, InsightLevel: Math.floor(gv.get('InsightLevel').getAsNumber()) || 0, InsightPoints: Math.floor(gv.get('InsightPoints').getAsNumber()) || 0, InsightSkillPoints: Math.floor(gv.get('InsightSkillPoints').getAsNumber()) || 0, InsightAllocA: Math.floor(gv.get('InsightAllocA').getAsNumber()) || 0, InsightAllocS: Math.floor(gv.get('InsightAllocS').getAsNumber()) || 0, InsightAllocP: Math.floor(gv.get('InsightAllocP').getAsNumber()) || 0, DiscoveredBehaviors: gv.get('DiscoveredBehaviors').toJSObject(), AlmanacUnlocked: gv.get('AlmanacUnlocked').toJSObject(), EnemyVictoryCounts: gv.get('EnemyVictoryCounts').toJSObject(), DefeatedEnemies: gv.get('DefeatedEnemies').toJSObject() };
    gdjs.evtTools.storage.loadJSONFileFromStorage('DarkTacticalSave');
    gdjs.evtTools.storage.writeStringInJSONFile('DarkTacticalSave', 'dark_tactical_save_1', JSON.stringify(save));
    gdjs.evtTools.storage.unloadJSONFile('DarkTacticalSave');
    gv.get('SaveAvailable').setBoolean(true);
  }
};
gdjs.AFKFarmingCode.eventsList1 = function(runtimeScene) {

{


gdjs.AFKFarmingCode.userFunc0x328e308(runtimeScene);

}


{


let isConditionTrue_0 = false;
{
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "AFKFarming", false);
}
}

}


};gdjs.AFKFarmingCode.mapOfGDgdjs_9546AFKFarmingCode_9546GDBtnStopObjects1Objects = Hashtable.newFrom({"BtnStop": gdjs.AFKFarmingCode.GDBtnStopObjects1});
gdjs.AFKFarmingCode.userFunc0x3946360 = function GDJSInlineCode(runtimeScene) {
"use strict";
  const gv = runtimeScene.getGame().getVariables();
  const nowMs = Date.now();
  if (gv.get('AfkActive').getAsBoolean()) {
    const fl = Math.round(gv.get('AfkFloor').getAsNumber()) || 0;
    let st = gv.get('AfkStartTime').getAsNumber();
    if (!(st > 0)) st = nowMs;
    let elH = (nowMs - st) / 3600000;
    if (!(elH > 0)) elH = 0;
    if (elH > 0 && fl >= 1) {
      const rate = (gv.get('AfkBaseRate').getAsNumber() || 10) * (1 + (fl - 1) * (gv.get('AfkFloorStep').getAsNumber() || 0)) * 1;
      const wins = Math.floor(elH * rate);
      if (wins > 0) {
        const gain = wins * (gv.get('AfkXpPerVictory').getAsNumber() || 2);
        gv.get('StatusXP').setNumber(Math.floor(gv.get('StatusXP').getAsNumber() || 0) + gain);
        gv.get('AfkReport').setString('AFK ' + Math.floor(elH) + 'h ' + Math.floor((elH - Math.floor(elH)) * 60) + 'm on floor ' + fl + ': ' + wins + ' victories, +' + gain + ' StatusXP (' + rate.toFixed(1) + '/h).');
      }
    }
    gv.get('AfkActive').setBoolean(false);
    gv.get('AfkStartTime').setNumber(0);
    const save = { Version: Math.round(gv.get('SaveFormatVersion').getAsNumber()) || 1, EquippedWeaponId: gv.get('EquippedWeaponId').getAsString(), EquippedSkill1Id: gv.get('EquippedSkill1Id').getAsString(), EquippedSkill2Id: gv.get('EquippedSkill2Id').getAsString(), OwnedSkills: gv.get('OwnedSkills').toJSObject(), SelectedHeroId: gv.get('SelectedHeroId').getAsString(), EquippedArmorId: gv.get('EquippedArmorId').getAsString(), EquippedAccessoryId: gv.get('EquippedAccessoryId').getAsString(), HeroLevel: Math.round(gv.get('HeroLevel').getAsNumber()), HeroXP: parseFloat(gv.get('HeroXP').getAsNumber()) || 0, LastPlayedTimestamp: Date.now(), PendingOfflineRewards: Math.round(gv.get('PendingOfflineRewards').getAsNumber()) || 0, CurrentLevelId: gv.get('CurrentLevelId').getAsString() || 'level_1', LevelProgression: gv.get('LevelProgression').toJSObject(), LevelSeeds: gv.get('LevelSeeds').toJSObject(), Checkpoints: gv.get('CheckpointActivated').toJSObject(), CheckpointRespawn: gv.get('CheckpointRespawn').getAsString(), StatusXP: Math.floor(gv.get('StatusXP').getAsNumber()) || 0, AfkActive: gv.get('AfkActive').getAsBoolean(), AfkStartTime: Math.floor(gv.get('AfkStartTime').getAsNumber()) || 0, AfkFloor: Math.round(gv.get('AfkFloor').getAsNumber()) || 0, AfkReport: gv.get('AfkReport').getAsString(), StatusAgility: Math.round(gv.get('StatusAgility').getAsNumber()) || 1, StatusSpeed: Math.round(gv.get('StatusSpeed').getAsNumber()) || 1, StatusParry: Math.round(gv.get('StatusParry').getAsNumber()) || 1, SpeedCharge: Math.round(gv.get('SpeedCharge').getAsNumber()) || 0, ExtraAttacks: Math.round(gv.get('ExtraAttacks').getAsNumber()) || 0, StatusPoints: Math.floor(gv.get('StatusPoints').getAsNumber()) || 0, StatusLevelRecorded: Math.round(gv.get('StatusLevelRecorded').getAsNumber()) || 1, InsightEXP: Math.floor(gv.get('InsightEXP').getAsNumber()) || 0, InsightLevel: Math.floor(gv.get('InsightLevel').getAsNumber()) || 0, InsightPoints: Math.floor(gv.get('InsightPoints').getAsNumber()) || 0, InsightSkillPoints: Math.floor(gv.get('InsightSkillPoints').getAsNumber()) || 0, InsightAllocA: Math.floor(gv.get('InsightAllocA').getAsNumber()) || 0, InsightAllocS: Math.floor(gv.get('InsightAllocS').getAsNumber()) || 0, InsightAllocP: Math.floor(gv.get('InsightAllocP').getAsNumber()) || 0, DiscoveredBehaviors: gv.get('DiscoveredBehaviors').toJSObject(), AlmanacUnlocked: gv.get('AlmanacUnlocked').toJSObject(), EnemyVictoryCounts: gv.get('EnemyVictoryCounts').toJSObject(), DefeatedEnemies: gv.get('DefeatedEnemies').toJSObject() };
    gdjs.evtTools.storage.loadJSONFileFromStorage('DarkTacticalSave');
    gdjs.evtTools.storage.writeStringInJSONFile('DarkTacticalSave', 'dark_tactical_save_1', JSON.stringify(save));
    gdjs.evtTools.storage.unloadJSONFile('DarkTacticalSave');
    gv.get('SaveAvailable').setBoolean(true);
  }
};
gdjs.AFKFarmingCode.eventsList2 = function(runtimeScene) {

{


gdjs.AFKFarmingCode.userFunc0x3946360(runtimeScene);

}


{


let isConditionTrue_0 = false;
{
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "AFKFarming", false);
}
}

}


};gdjs.AFKFarmingCode.mapOfGDgdjs_9546AFKFarmingCode_9546GDBtnDismissObjects1Objects = Hashtable.newFrom({"BtnDismiss": gdjs.AFKFarmingCode.GDBtnDismissObjects1});
gdjs.AFKFarmingCode.userFunc0x3945bb8 = function GDJSInlineCode(runtimeScene) {
"use strict";
  const gv = runtimeScene.getGame().getVariables();
  gv.get('AfkReport').setString('');
};
gdjs.AFKFarmingCode.eventsList3 = function(runtimeScene) {

{


gdjs.AFKFarmingCode.userFunc0x3945bb8(runtimeScene);

}


{


let isConditionTrue_0 = false;
{
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "AFKFarming", false);
}
}

}


};gdjs.AFKFarmingCode.userFunc0x3953010 = function GDJSInlineCode(runtimeScene) {
"use strict";
  const im = runtimeScene.getGame().getInputManager();
  const LEFT = (gdjs.InputManager && gdjs.InputManager.MOUSE_LEFT_BUTTON !== undefined) ? gdjs.InputManager.MOUSE_LEFT_BUTTON : 0;
  let px = null, py = null, down = false;
  try { px = im.getMouseX(); py = im.getMouseY(); down = im.isMouseButtonPressed(LEFT); } catch (e) {}
  const tids = (im.getAllTouchIdentifiers() || []).filter((t) => t !== 1);
  if (tids.length > 0) { try { px = im.getMouseX(tids[0]); py = im.getTouchY(tids[0]); down = true; } catch (e) {} }
  const swap = (name, base) => {
    for (const o of runtimeScene.getObjects(name)) {
      let st = 'Normal';
      if (px !== null && globalThis.VaultarisExportUi.overButton(o, runtimeScene, px, py)) st = down ? 'Pressed' : 'Hover';
      globalThis.VaultarisExportUi.buttonTexture(o, base + st + '.png', runtimeScene);
    }
  };
  swap('long_button', 'assets/Buttons_batch2/Button_Long_');
  swap('short_button', 'assets/Buttons_batch2/Button_Square_');
};
gdjs.AFKFarmingCode.eventsList4 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.AFKFarmingCode.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.AFKFarmingCode.GDlong_9595buttonObjects2.length;i<l;++i) {
    if ( gdjs.AFKFarmingCode.GDlong_9595buttonObjects2[i].getVariableString(gdjs.AFKFarmingCode.GDlong_9595buttonObjects2[i].getVariables().getFromIndex(0)) == "BtnStart" ) {
        isConditionTrue_0 = true;
        gdjs.AFKFarmingCode.GDlong_9595buttonObjects2[k] = gdjs.AFKFarmingCode.GDlong_9595buttonObjects2[i];
        ++k;
    }
}
gdjs.AFKFarmingCode.GDlong_9595buttonObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BtnStart"), gdjs.AFKFarmingCode.GDBtnStartObjects2);
/* Reuse gdjs.AFKFarmingCode.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.AFKFarmingCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.AFKFarmingCode.GDlong_9595buttonObjects2[i].setX((( gdjs.AFKFarmingCode.GDBtnStartObjects2.length === 0 ) ? 0 :gdjs.AFKFarmingCode.GDBtnStartObjects2[0].getX()) + (( gdjs.AFKFarmingCode.GDBtnStartObjects2.length === 0 ) ? 0 :gdjs.AFKFarmingCode.GDBtnStartObjects2[0].getWidth()) / 2 - (gdjs.AFKFarmingCode.GDlong_9595buttonObjects2[i].getWidth()) / 2);
}
}
{for(var i = 0, len = gdjs.AFKFarmingCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.AFKFarmingCode.GDlong_9595buttonObjects2[i].setY((( gdjs.AFKFarmingCode.GDBtnStartObjects2.length === 0 ) ? 0 :gdjs.AFKFarmingCode.GDBtnStartObjects2[0].getY()) - (gdjs.AFKFarmingCode.GDlong_9595buttonObjects2[i].getHeight()) / 2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.AFKFarmingCode.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.AFKFarmingCode.GDlong_9595buttonObjects2.length;i<l;++i) {
    if ( gdjs.AFKFarmingCode.GDlong_9595buttonObjects2[i].getVariableString(gdjs.AFKFarmingCode.GDlong_9595buttonObjects2[i].getVariables().getFromIndex(0)) == "BtnStop" ) {
        isConditionTrue_0 = true;
        gdjs.AFKFarmingCode.GDlong_9595buttonObjects2[k] = gdjs.AFKFarmingCode.GDlong_9595buttonObjects2[i];
        ++k;
    }
}
gdjs.AFKFarmingCode.GDlong_9595buttonObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BtnStop"), gdjs.AFKFarmingCode.GDBtnStopObjects2);
/* Reuse gdjs.AFKFarmingCode.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.AFKFarmingCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.AFKFarmingCode.GDlong_9595buttonObjects2[i].setX((( gdjs.AFKFarmingCode.GDBtnStopObjects2.length === 0 ) ? 0 :gdjs.AFKFarmingCode.GDBtnStopObjects2[0].getX()) + (( gdjs.AFKFarmingCode.GDBtnStopObjects2.length === 0 ) ? 0 :gdjs.AFKFarmingCode.GDBtnStopObjects2[0].getWidth()) / 2 - (gdjs.AFKFarmingCode.GDlong_9595buttonObjects2[i].getWidth()) / 2);
}
}
{for(var i = 0, len = gdjs.AFKFarmingCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.AFKFarmingCode.GDlong_9595buttonObjects2[i].setY((( gdjs.AFKFarmingCode.GDBtnStopObjects2.length === 0 ) ? 0 :gdjs.AFKFarmingCode.GDBtnStopObjects2[0].getY()) - (gdjs.AFKFarmingCode.GDlong_9595buttonObjects2[i].getHeight()) / 2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.AFKFarmingCode.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.AFKFarmingCode.GDlong_9595buttonObjects2.length;i<l;++i) {
    if ( gdjs.AFKFarmingCode.GDlong_9595buttonObjects2[i].getVariableString(gdjs.AFKFarmingCode.GDlong_9595buttonObjects2[i].getVariables().getFromIndex(0)) == "BtnDismiss" ) {
        isConditionTrue_0 = true;
        gdjs.AFKFarmingCode.GDlong_9595buttonObjects2[k] = gdjs.AFKFarmingCode.GDlong_9595buttonObjects2[i];
        ++k;
    }
}
gdjs.AFKFarmingCode.GDlong_9595buttonObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BtnDismiss"), gdjs.AFKFarmingCode.GDBtnDismissObjects2);
/* Reuse gdjs.AFKFarmingCode.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.AFKFarmingCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.AFKFarmingCode.GDlong_9595buttonObjects2[i].setX((( gdjs.AFKFarmingCode.GDBtnDismissObjects2.length === 0 ) ? 0 :gdjs.AFKFarmingCode.GDBtnDismissObjects2[0].getX()) + (( gdjs.AFKFarmingCode.GDBtnDismissObjects2.length === 0 ) ? 0 :gdjs.AFKFarmingCode.GDBtnDismissObjects2[0].getWidth()) / 2 - (gdjs.AFKFarmingCode.GDlong_9595buttonObjects2[i].getWidth()) / 2);
}
}
{for(var i = 0, len = gdjs.AFKFarmingCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.AFKFarmingCode.GDlong_9595buttonObjects2[i].setY((( gdjs.AFKFarmingCode.GDBtnDismissObjects2.length === 0 ) ? 0 :gdjs.AFKFarmingCode.GDBtnDismissObjects2[0].getY()) - (gdjs.AFKFarmingCode.GDlong_9595buttonObjects2[i].getHeight()) / 2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.AFKFarmingCode.GDlong_9595buttonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.AFKFarmingCode.GDlong_9595buttonObjects1.length;i<l;++i) {
    if ( gdjs.AFKFarmingCode.GDlong_9595buttonObjects1[i].getVariableString(gdjs.AFKFarmingCode.GDlong_9595buttonObjects1[i].getVariables().getFromIndex(0)) == "BtnBack" ) {
        isConditionTrue_0 = true;
        gdjs.AFKFarmingCode.GDlong_9595buttonObjects1[k] = gdjs.AFKFarmingCode.GDlong_9595buttonObjects1[i];
        ++k;
    }
}
gdjs.AFKFarmingCode.GDlong_9595buttonObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BtnBack"), gdjs.AFKFarmingCode.GDBtnBackObjects1);
/* Reuse gdjs.AFKFarmingCode.GDlong_9595buttonObjects1 */
{for(var i = 0, len = gdjs.AFKFarmingCode.GDlong_9595buttonObjects1.length ;i < len;++i) {
    gdjs.AFKFarmingCode.GDlong_9595buttonObjects1[i].setX((( gdjs.AFKFarmingCode.GDBtnBackObjects1.length === 0 ) ? 0 :gdjs.AFKFarmingCode.GDBtnBackObjects1[0].getX()) + (( gdjs.AFKFarmingCode.GDBtnBackObjects1.length === 0 ) ? 0 :gdjs.AFKFarmingCode.GDBtnBackObjects1[0].getWidth()) / 2 - (gdjs.AFKFarmingCode.GDlong_9595buttonObjects1[i].getWidth()) / 2);
}
}
{for(var i = 0, len = gdjs.AFKFarmingCode.GDlong_9595buttonObjects1.length ;i < len;++i) {
    gdjs.AFKFarmingCode.GDlong_9595buttonObjects1[i].setY((( gdjs.AFKFarmingCode.GDBtnBackObjects1.length === 0 ) ? 0 :gdjs.AFKFarmingCode.GDBtnBackObjects1[0].getY()) - (gdjs.AFKFarmingCode.GDlong_9595buttonObjects1[i].getHeight()) / 2);
}
}
}

}


};gdjs.AFKFarmingCode.userFunc0x3913b48 = function GDJSInlineCode(runtimeScene) {
"use strict";
  try {
    const layer = runtimeScene.getLayer("");
    const W = layer.getCameraWidth(); const H = layer.getCameraHeight();
    const L = layer.getCameraX() - W / 2; const T = layer.getCameraY() - H / 2;
    const IW = 1672; const IH = 941;
    const Scale = 1.08 * Math.max(W / IW, H / IH);
    const Wbg = IW * Scale; const Hbg = IH * Scale;
    const sv = runtimeScene.getVariables();
    let u = 0.5; let v = 0.5;
    try { u = sv.get("MenuU").getAsNumber(); v = sv.get("MenuV").getAsNumber(); } catch (e) {}
    u = Math.min(1, Math.max(0, u));
    v = Math.min(1, Math.max(0, v));
    let X = L - u * (Wbg - W); let Y = T - v * (Hbg - H);
    X = Math.min(L, Math.max(L + W - Wbg, X));
    Y = Math.min(T, Math.max(T + H - Hbg, Y));
    for (const b of runtimeScene.getObjects("MenuBg")) { try { b.setWidth(Wbg); b.setHeight(Hbg); b.setX(X); b.setY(Y); } catch (e) {} }
    for (const d of runtimeScene.getObjects("MenuDim")) { try { d.setWidth(W); d.setHeight(H); d.setX(L); d.setY(T); d.setOpacity(75); } catch (e) {} }
  } catch (e) {}
};
gdjs.AFKFarmingCode.eventsList5 = function(runtimeScene) {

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


gdjs.AFKFarmingCode.userFunc0x3913b48(runtimeScene);

}


};gdjs.AFKFarmingCode.eventsList6 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


gdjs.AFKFarmingCode.userFunc0x30954d8(runtimeScene);

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BtnBack"), gdjs.AFKFarmingCode.GDBtnBackObjects1);
gdjs.copyArray(runtimeScene.getObjects("BtnDismiss"), gdjs.AFKFarmingCode.GDBtnDismissObjects1);
gdjs.copyArray(runtimeScene.getObjects("BtnStart"), gdjs.AFKFarmingCode.GDBtnStartObjects1);
gdjs.copyArray(runtimeScene.getObjects("BtnStop"), gdjs.AFKFarmingCode.GDBtnStopObjects1);
gdjs.copyArray(runtimeScene.getObjects("GateText"), gdjs.AFKFarmingCode.GDGateTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("ReportText"), gdjs.AFKFarmingCode.GDReportTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("StatusText"), gdjs.AFKFarmingCode.GDStatusTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("TitleText"), gdjs.AFKFarmingCode.GDTitleTextObjects1);
{for(var i = 0, len = gdjs.AFKFarmingCode.GDTitleTextObjects1.length ;i < len;++i) {
    gdjs.AFKFarmingCode.GDTitleTextObjects1[i].getBehavior("Text").setText("AFK Farming");
}
}
{for(var i = 0, len = gdjs.AFKFarmingCode.GDBtnBackObjects1.length ;i < len;++i) {
    gdjs.AFKFarmingCode.GDBtnBackObjects1[i].getBehavior("Text").setText("< Back");
}
}
{for(var i = 0, len = gdjs.AFKFarmingCode.GDBtnStartObjects1.length ;i < len;++i) {
    gdjs.AFKFarmingCode.GDBtnStartObjects1[i].getBehavior("Text").setText("Start");
}
}
{for(var i = 0, len = gdjs.AFKFarmingCode.GDBtnStopObjects1.length ;i < len;++i) {
    gdjs.AFKFarmingCode.GDBtnStopObjects1[i].getBehavior("Text").setText("Stop");
}
}
{for(var i = 0, len = gdjs.AFKFarmingCode.GDBtnDismissObjects1.length ;i < len;++i) {
    gdjs.AFKFarmingCode.GDBtnDismissObjects1[i].getBehavior("Text").setText("Dismiss");
}
}
{for(var i = 0, len = gdjs.AFKFarmingCode.GDStatusTextObjects1.length ;i < len;++i) {
    gdjs.AFKFarmingCode.GDStatusTextObjects1[i].setWrapping(true);
}
}
{for(var i = 0, len = gdjs.AFKFarmingCode.GDStatusTextObjects1.length ;i < len;++i) {
    gdjs.AFKFarmingCode.GDStatusTextObjects1[i].setWrappingWidth(600);
}
}
{for(var i = 0, len = gdjs.AFKFarmingCode.GDReportTextObjects1.length ;i < len;++i) {
    gdjs.AFKFarmingCode.GDReportTextObjects1[i].setWrapping(true);
}
}
{for(var i = 0, len = gdjs.AFKFarmingCode.GDReportTextObjects1.length ;i < len;++i) {
    gdjs.AFKFarmingCode.GDReportTextObjects1[i].setWrappingWidth(600);
}
}
{for(var i = 0, len = gdjs.AFKFarmingCode.GDGateTextObjects1.length ;i < len;++i) {
    gdjs.AFKFarmingCode.GDGateTextObjects1[i].setWrapping(true);
}
}
{for(var i = 0, len = gdjs.AFKFarmingCode.GDGateTextObjects1.length ;i < len;++i) {
    gdjs.AFKFarmingCode.GDGateTextObjects1[i].setWrappingWidth(600);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(4).setBoolean(false);
}

{ //Subevents
gdjs.AFKFarmingCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(4).getAsBoolean();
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
{runtimeScene.getScene().getVariables().getFromIndex(4).setBoolean(true);
}
}

}


{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BtnStart"), gdjs.AFKFarmingCode.GDBtnStartObjects1);
gdjs.copyArray(runtimeScene.getObjects("BtnStop"), gdjs.AFKFarmingCode.GDBtnStopObjects1);
{for(var i = 0, len = gdjs.AFKFarmingCode.GDBtnStartObjects1.length ;i < len;++i) {
    gdjs.AFKFarmingCode.GDBtnStartObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.AFKFarmingCode.GDBtnStopObjects1.length ;i < len;++i) {
    gdjs.AFKFarmingCode.GDBtnStopObjects1[i].hide(false);
}
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
gdjs.copyArray(runtimeScene.getObjects("BtnStart"), gdjs.AFKFarmingCode.GDBtnStartObjects1);
gdjs.copyArray(runtimeScene.getObjects("BtnStop"), gdjs.AFKFarmingCode.GDBtnStopObjects1);
{for(var i = 0, len = gdjs.AFKFarmingCode.GDBtnStartObjects1.length ;i < len;++i) {
    gdjs.AFKFarmingCode.GDBtnStartObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.AFKFarmingCode.GDBtnStopObjects1.length ;i < len;++i) {
    gdjs.AFKFarmingCode.GDBtnStopObjects1[i].hide();
}
}
elseEventsChainSatisfied = true;
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(3).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BtnStart"), gdjs.AFKFarmingCode.GDBtnStartObjects1);
{for(var i = 0, len = gdjs.AFKFarmingCode.GDBtnStartObjects1.length ;i < len;++i) {
    gdjs.AFKFarmingCode.GDBtnStartObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BtnBack"), gdjs.AFKFarmingCode.GDBtnBackObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.AFKFarmingCode.mapOfGDgdjs_9546AFKFarmingCode_9546GDBtnBackObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(4).getAsBoolean();
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "CharacterMenu", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BtnStart"), gdjs.AFKFarmingCode.GDBtnStartObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.AFKFarmingCode.mapOfGDgdjs_9546AFKFarmingCode_9546GDBtnStartObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(4).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(3).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(111203412);
}
}
}
}
}
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.AFKFarmingCode.eventsList1(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BtnStop"), gdjs.AFKFarmingCode.GDBtnStopObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.AFKFarmingCode.mapOfGDgdjs_9546AFKFarmingCode_9546GDBtnStopObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(4).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(111202516);
}
}
}
}
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.AFKFarmingCode.eventsList2(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BtnDismiss"), gdjs.AFKFarmingCode.GDBtnDismissObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.AFKFarmingCode.mapOfGDgdjs_9546AFKFarmingCode_9546GDBtnDismissObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(4).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(111214836);
}
}
}
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.AFKFarmingCode.eventsList3(runtimeScene);} //End of subevents
}

}


{


gdjs.AFKFarmingCode.userFunc0x3953010(runtimeScene);

}


{


gdjs.AFKFarmingCode.eventsList4(runtimeScene);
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


gdjs.AFKFarmingCode.eventsList5(runtimeScene);
}

}

};

gdjs.AFKFarmingCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.AFKFarmingCode.GDTitleTextObjects1.length = 0;
gdjs.AFKFarmingCode.GDTitleTextObjects2.length = 0;
gdjs.AFKFarmingCode.GDTitleTextObjects3.length = 0;
gdjs.AFKFarmingCode.GDBtnBackObjects1.length = 0;
gdjs.AFKFarmingCode.GDBtnBackObjects2.length = 0;
gdjs.AFKFarmingCode.GDBtnBackObjects3.length = 0;
gdjs.AFKFarmingCode.GDStatusTextObjects1.length = 0;
gdjs.AFKFarmingCode.GDStatusTextObjects2.length = 0;
gdjs.AFKFarmingCode.GDStatusTextObjects3.length = 0;
gdjs.AFKFarmingCode.GDReportTextObjects1.length = 0;
gdjs.AFKFarmingCode.GDReportTextObjects2.length = 0;
gdjs.AFKFarmingCode.GDReportTextObjects3.length = 0;
gdjs.AFKFarmingCode.GDBtnStartObjects1.length = 0;
gdjs.AFKFarmingCode.GDBtnStartObjects2.length = 0;
gdjs.AFKFarmingCode.GDBtnStartObjects3.length = 0;
gdjs.AFKFarmingCode.GDBtnStopObjects1.length = 0;
gdjs.AFKFarmingCode.GDBtnStopObjects2.length = 0;
gdjs.AFKFarmingCode.GDBtnStopObjects3.length = 0;
gdjs.AFKFarmingCode.GDBtnDismissObjects1.length = 0;
gdjs.AFKFarmingCode.GDBtnDismissObjects2.length = 0;
gdjs.AFKFarmingCode.GDBtnDismissObjects3.length = 0;
gdjs.AFKFarmingCode.GDGateTextObjects1.length = 0;
gdjs.AFKFarmingCode.GDGateTextObjects2.length = 0;
gdjs.AFKFarmingCode.GDGateTextObjects3.length = 0;
gdjs.AFKFarmingCode.GDMenuBgObjects1.length = 0;
gdjs.AFKFarmingCode.GDMenuBgObjects2.length = 0;
gdjs.AFKFarmingCode.GDMenuBgObjects3.length = 0;
gdjs.AFKFarmingCode.GDMenuDimObjects1.length = 0;
gdjs.AFKFarmingCode.GDMenuDimObjects2.length = 0;
gdjs.AFKFarmingCode.GDMenuDimObjects3.length = 0;
gdjs.AFKFarmingCode.GDlong_9595buttonObjects1.length = 0;
gdjs.AFKFarmingCode.GDlong_9595buttonObjects2.length = 0;
gdjs.AFKFarmingCode.GDlong_9595buttonObjects3.length = 0;
gdjs.AFKFarmingCode.GDshort_9595buttonObjects1.length = 0;
gdjs.AFKFarmingCode.GDshort_9595buttonObjects2.length = 0;
gdjs.AFKFarmingCode.GDshort_9595buttonObjects3.length = 0;
gdjs.AFKFarmingCode.GDBtnTabPanelObjects1.length = 0;
gdjs.AFKFarmingCode.GDBtnTabPanelObjects2.length = 0;
gdjs.AFKFarmingCode.GDBtnTabPanelObjects3.length = 0;
gdjs.AFKFarmingCode.GDPanelStandardObjects1.length = 0;
gdjs.AFKFarmingCode.GDPanelStandardObjects2.length = 0;
gdjs.AFKFarmingCode.GDPanelStandardObjects3.length = 0;
gdjs.AFKFarmingCode.GDPanelWideObjects1.length = 0;
gdjs.AFKFarmingCode.GDPanelWideObjects2.length = 0;
gdjs.AFKFarmingCode.GDPanelWideObjects3.length = 0;
gdjs.AFKFarmingCode.GDPanelStripObjects1.length = 0;
gdjs.AFKFarmingCode.GDPanelStripObjects2.length = 0;
gdjs.AFKFarmingCode.GDPanelStripObjects3.length = 0;

gdjs.AFKFarmingCode.eventsList6(runtimeScene);
gdjs.AFKFarmingCode.GDTitleTextObjects1.length = 0;
gdjs.AFKFarmingCode.GDTitleTextObjects2.length = 0;
gdjs.AFKFarmingCode.GDTitleTextObjects3.length = 0;
gdjs.AFKFarmingCode.GDBtnBackObjects1.length = 0;
gdjs.AFKFarmingCode.GDBtnBackObjects2.length = 0;
gdjs.AFKFarmingCode.GDBtnBackObjects3.length = 0;
gdjs.AFKFarmingCode.GDStatusTextObjects1.length = 0;
gdjs.AFKFarmingCode.GDStatusTextObjects2.length = 0;
gdjs.AFKFarmingCode.GDStatusTextObjects3.length = 0;
gdjs.AFKFarmingCode.GDReportTextObjects1.length = 0;
gdjs.AFKFarmingCode.GDReportTextObjects2.length = 0;
gdjs.AFKFarmingCode.GDReportTextObjects3.length = 0;
gdjs.AFKFarmingCode.GDBtnStartObjects1.length = 0;
gdjs.AFKFarmingCode.GDBtnStartObjects2.length = 0;
gdjs.AFKFarmingCode.GDBtnStartObjects3.length = 0;
gdjs.AFKFarmingCode.GDBtnStopObjects1.length = 0;
gdjs.AFKFarmingCode.GDBtnStopObjects2.length = 0;
gdjs.AFKFarmingCode.GDBtnStopObjects3.length = 0;
gdjs.AFKFarmingCode.GDBtnDismissObjects1.length = 0;
gdjs.AFKFarmingCode.GDBtnDismissObjects2.length = 0;
gdjs.AFKFarmingCode.GDBtnDismissObjects3.length = 0;
gdjs.AFKFarmingCode.GDGateTextObjects1.length = 0;
gdjs.AFKFarmingCode.GDGateTextObjects2.length = 0;
gdjs.AFKFarmingCode.GDGateTextObjects3.length = 0;
gdjs.AFKFarmingCode.GDMenuBgObjects1.length = 0;
gdjs.AFKFarmingCode.GDMenuBgObjects2.length = 0;
gdjs.AFKFarmingCode.GDMenuBgObjects3.length = 0;
gdjs.AFKFarmingCode.GDMenuDimObjects1.length = 0;
gdjs.AFKFarmingCode.GDMenuDimObjects2.length = 0;
gdjs.AFKFarmingCode.GDMenuDimObjects3.length = 0;
gdjs.AFKFarmingCode.GDlong_9595buttonObjects1.length = 0;
gdjs.AFKFarmingCode.GDlong_9595buttonObjects2.length = 0;
gdjs.AFKFarmingCode.GDlong_9595buttonObjects3.length = 0;
gdjs.AFKFarmingCode.GDshort_9595buttonObjects1.length = 0;
gdjs.AFKFarmingCode.GDshort_9595buttonObjects2.length = 0;
gdjs.AFKFarmingCode.GDshort_9595buttonObjects3.length = 0;
gdjs.AFKFarmingCode.GDBtnTabPanelObjects1.length = 0;
gdjs.AFKFarmingCode.GDBtnTabPanelObjects2.length = 0;
gdjs.AFKFarmingCode.GDBtnTabPanelObjects3.length = 0;
gdjs.AFKFarmingCode.GDPanelStandardObjects1.length = 0;
gdjs.AFKFarmingCode.GDPanelStandardObjects2.length = 0;
gdjs.AFKFarmingCode.GDPanelStandardObjects3.length = 0;
gdjs.AFKFarmingCode.GDPanelWideObjects1.length = 0;
gdjs.AFKFarmingCode.GDPanelWideObjects2.length = 0;
gdjs.AFKFarmingCode.GDPanelWideObjects3.length = 0;
gdjs.AFKFarmingCode.GDPanelStripObjects1.length = 0;
gdjs.AFKFarmingCode.GDPanelStripObjects2.length = 0;
gdjs.AFKFarmingCode.GDPanelStripObjects3.length = 0;


return;

}

gdjs['AFKFarmingCode'] = gdjs.AFKFarmingCode;
