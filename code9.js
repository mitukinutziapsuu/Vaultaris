gdjs.HzLabCode = {};
gdjs.HzLabCode.localVariables = [];
gdjs.HzLabCode.idToCallbackMap = new Map();
gdjs.HzLabCode.GDDirtGrassAtlasObjects1= [];
gdjs.HzLabCode.GDDirtGrassAtlasObjects2= [];
gdjs.HzLabCode.GDSkillsPlaceholder_9595BearObjects1= [];
gdjs.HzLabCode.GDSkillsPlaceholder_9595BearObjects2= [];
gdjs.HzLabCode.GDSkillsPlaceholder_9595BirdObjects1= [];
gdjs.HzLabCode.GDSkillsPlaceholder_9595BirdObjects2= [];
gdjs.HzLabCode.GDSkillsPlaceholder_9595SporelingObjects1= [];
gdjs.HzLabCode.GDSkillsPlaceholder_9595SporelingObjects2= [];
gdjs.HzLabCode.GDSkillsPlaceholder_9595BramblebackObjects1= [];
gdjs.HzLabCode.GDSkillsPlaceholder_9595BramblebackObjects2= [];
gdjs.HzLabCode.GDSkillsPlaceholder_9595WardenObjects1= [];
gdjs.HzLabCode.GDSkillsPlaceholder_9595WardenObjects2= [];
gdjs.HzLabCode.GDSkillsPlaceholder_9595TrapperObjects1= [];
gdjs.HzLabCode.GDSkillsPlaceholder_9595TrapperObjects2= [];
gdjs.HzLabCode.GDSkillsPlaceholder_9595HollowSovereignObjects1= [];
gdjs.HzLabCode.GDSkillsPlaceholder_9595HollowSovereignObjects2= [];
gdjs.HzLabCode.GDSheetProbeTreesObjects1= [];
gdjs.HzLabCode.GDSheetProbeTreesObjects2= [];
gdjs.HzLabCode.GDSheetProbeBushObjects1= [];
gdjs.HzLabCode.GDSheetProbeBushObjects2= [];
gdjs.HzLabCode.GDMenuBgObjects1= [];
gdjs.HzLabCode.GDMenuBgObjects2= [];
gdjs.HzLabCode.GDMenuDimObjects1= [];
gdjs.HzLabCode.GDMenuDimObjects2= [];
gdjs.HzLabCode.GDlong_9595buttonObjects1= [];
gdjs.HzLabCode.GDlong_9595buttonObjects2= [];
gdjs.HzLabCode.GDshort_9595buttonObjects1= [];
gdjs.HzLabCode.GDshort_9595buttonObjects2= [];
gdjs.HzLabCode.GDBtnTabPanelObjects1= [];
gdjs.HzLabCode.GDBtnTabPanelObjects2= [];
gdjs.HzLabCode.GDPanelStandardObjects1= [];
gdjs.HzLabCode.GDPanelStandardObjects2= [];
gdjs.HzLabCode.GDPanelWideObjects1= [];
gdjs.HzLabCode.GDPanelWideObjects2= [];
gdjs.HzLabCode.GDPanelStripObjects1= [];
gdjs.HzLabCode.GDPanelStripObjects2= [];


gdjs.HzLabCode.eventsList0 = function(runtimeScene) {

};gdjs.HzLabCode.userFunc0x3945bb8 = function GDJSInlineCode(runtimeScene) {
"use strict";
  // VaultarisCore: portable pure-JS combat-result core (no runtimeScene access).
  // Mirrors in-game semantics: DefeatedEnemies keys are mapId|gx|gy (Battle event-26.0);
  // a combat result is delivered exactly once (Adventure event-65.2.0 clears it after applying).
  const VaultarisCore = {
    encounterKey: (mapId, gx, gy) => String(mapId) + '|' + Math.round(gx) + '|' + Math.round(gy),
    buildDefeatedSet: (list) => new Set(list || []),
    emptyState: () => ({ defeated: [], consumed: '' }),
    applyCombatResult: (state, delivery) => {
      const s = { defeated: (state.defeated || []).slice(), consumed: state.consumed || '' };
      const sig = delivery.result + '|' + (delivery.key || '');
      if (s.consumed === sig) return s;
      s.consumed = sig;
      if (delivery.result === 'victory' && delivery.key && s.defeated.indexOf(delivery.key) < 0) s.defeated.push(delivery.key);
      return s;
    },
    reconcileMap: (placements, defeatedSet) => (placements || []).filter(p => !defeatedSet.has(VaultarisCore.encounterKey(p.mapId, p.gx, p.gy))),
    migrateSave: (save) => {
      const out = Object.assign({}, save || {});
      if (!out.TutorialProgress || typeof out.TutorialProgress !== 'object') out.TutorialProgress = {};
      if (typeof out.TutorialEnabled !== 'boolean') out.TutorialEnabled = true;
      if (typeof out.TutorialResetCount !== 'number') out.TutorialResetCount = 0;
      if (!Array.isArray(out.DefeatedEnemies)) out.DefeatedEnemies = [];
      out.Version = Math.max(1, Math.round(out.Version) || 1);
      return out;
    }
  };
  globalThis.VaultarisCore = VaultarisCore;
  const tests = [];
  const t = (name, fn) => tests.push([name, fn]);
  const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  t('encounterKey format', () => VaultarisCore.encounterKey('map_8e_01', 3, 4) === 'map_8e_01|3|4');
  t('buildDefeatedSet dedups', () => VaultarisCore.buildDefeatedSet(['a|1|1', 'a|1|1', 'b|2|2']).size === 2);
  t('victory adds key', () => { const s = VaultarisCore.applyCombatResult(VaultarisCore.emptyState(), { result: 'victory', key: 'm|1|2' }); return eq(s.defeated, ['m|1|2']); });
  t('duplicate delivery idempotent', () => { const d = { result: 'victory', key: 'm|1|2' }; const s1 = VaultarisCore.applyCombatResult(VaultarisCore.emptyState(), d); const s2 = VaultarisCore.applyCombatResult(s1, d); return eq(s1, s2) && s2.defeated.length === 1; });
  t('defeat does not add', () => { const s = VaultarisCore.applyCombatResult(VaultarisCore.emptyState(), { result: 'defeat', key: 'm|1|2' }); return s.defeated.length === 0; });
  t('reconcileMap removes defeated only', () => { const pl = [{ mapId: 'm', gx: 1, gy: 2 }, { mapId: 'm', gx: 3, gy: 4 }]; const out = VaultarisCore.reconcileMap(pl, VaultarisCore.buildDefeatedSet(['m|1|2'])); return out.length === 1 && out[0].gx === 3; });
  t('reconcileMap empty set keeps all', () => VaultarisCore.reconcileMap([{ mapId: 'm', gx: 1, gy: 1 }], VaultarisCore.buildDefeatedSet([])).length === 1);
  t('migrateSave preserves fields', () => { const m = VaultarisCore.migrateSave({ Version: 1, HeroXP: 42 }); return m.HeroXP === 42 && !!m.TutorialProgress && m.TutorialEnabled === true; });
  t('migrateSave idempotent', () => { const x = { Version: 1, HeroXP: 7 }; return eq(VaultarisCore.migrateSave(VaultarisCore.migrateSave(x)), VaultarisCore.migrateSave(x)); });
  let pass = 0; const fails = [];
  for (const [name, fn] of tests) { try { if (fn()) pass++; else fails.push(name); } catch (e) { fails.push(name + ': ' + e.message); } }
  runtimeScene.getVariables().get('CoreSelfTest').setString(pass + '/' + tests.length + (fails.length ? ' FAIL ' + fails.join('; ') : ' PASS'));
};
gdjs.HzLabCode.eventsList1 = function(runtimeScene) {

{


gdjs.HzLabCode.userFunc0x3945bb8(runtimeScene);

}


};gdjs.HzLabCode.eventsList2 = function(runtimeScene) {

{


gdjs.HzLabCode.eventsList0(runtimeScene);
}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {

{ //Subevents
gdjs.HzLabCode.eventsList1(runtimeScene);} //End of subevents
}

}


};

gdjs.HzLabCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.HzLabCode.GDDirtGrassAtlasObjects1.length = 0;
gdjs.HzLabCode.GDDirtGrassAtlasObjects2.length = 0;
gdjs.HzLabCode.GDSkillsPlaceholder_9595BearObjects1.length = 0;
gdjs.HzLabCode.GDSkillsPlaceholder_9595BearObjects2.length = 0;
gdjs.HzLabCode.GDSkillsPlaceholder_9595BirdObjects1.length = 0;
gdjs.HzLabCode.GDSkillsPlaceholder_9595BirdObjects2.length = 0;
gdjs.HzLabCode.GDSkillsPlaceholder_9595SporelingObjects1.length = 0;
gdjs.HzLabCode.GDSkillsPlaceholder_9595SporelingObjects2.length = 0;
gdjs.HzLabCode.GDSkillsPlaceholder_9595BramblebackObjects1.length = 0;
gdjs.HzLabCode.GDSkillsPlaceholder_9595BramblebackObjects2.length = 0;
gdjs.HzLabCode.GDSkillsPlaceholder_9595WardenObjects1.length = 0;
gdjs.HzLabCode.GDSkillsPlaceholder_9595WardenObjects2.length = 0;
gdjs.HzLabCode.GDSkillsPlaceholder_9595TrapperObjects1.length = 0;
gdjs.HzLabCode.GDSkillsPlaceholder_9595TrapperObjects2.length = 0;
gdjs.HzLabCode.GDSkillsPlaceholder_9595HollowSovereignObjects1.length = 0;
gdjs.HzLabCode.GDSkillsPlaceholder_9595HollowSovereignObjects2.length = 0;
gdjs.HzLabCode.GDSheetProbeTreesObjects1.length = 0;
gdjs.HzLabCode.GDSheetProbeTreesObjects2.length = 0;
gdjs.HzLabCode.GDSheetProbeBushObjects1.length = 0;
gdjs.HzLabCode.GDSheetProbeBushObjects2.length = 0;
gdjs.HzLabCode.GDMenuBgObjects1.length = 0;
gdjs.HzLabCode.GDMenuBgObjects2.length = 0;
gdjs.HzLabCode.GDMenuDimObjects1.length = 0;
gdjs.HzLabCode.GDMenuDimObjects2.length = 0;
gdjs.HzLabCode.GDlong_9595buttonObjects1.length = 0;
gdjs.HzLabCode.GDlong_9595buttonObjects2.length = 0;
gdjs.HzLabCode.GDshort_9595buttonObjects1.length = 0;
gdjs.HzLabCode.GDshort_9595buttonObjects2.length = 0;
gdjs.HzLabCode.GDBtnTabPanelObjects1.length = 0;
gdjs.HzLabCode.GDBtnTabPanelObjects2.length = 0;
gdjs.HzLabCode.GDPanelStandardObjects1.length = 0;
gdjs.HzLabCode.GDPanelStandardObjects2.length = 0;
gdjs.HzLabCode.GDPanelWideObjects1.length = 0;
gdjs.HzLabCode.GDPanelWideObjects2.length = 0;
gdjs.HzLabCode.GDPanelStripObjects1.length = 0;
gdjs.HzLabCode.GDPanelStripObjects2.length = 0;

gdjs.HzLabCode.eventsList2(runtimeScene);
gdjs.HzLabCode.GDDirtGrassAtlasObjects1.length = 0;
gdjs.HzLabCode.GDDirtGrassAtlasObjects2.length = 0;
gdjs.HzLabCode.GDSkillsPlaceholder_9595BearObjects1.length = 0;
gdjs.HzLabCode.GDSkillsPlaceholder_9595BearObjects2.length = 0;
gdjs.HzLabCode.GDSkillsPlaceholder_9595BirdObjects1.length = 0;
gdjs.HzLabCode.GDSkillsPlaceholder_9595BirdObjects2.length = 0;
gdjs.HzLabCode.GDSkillsPlaceholder_9595SporelingObjects1.length = 0;
gdjs.HzLabCode.GDSkillsPlaceholder_9595SporelingObjects2.length = 0;
gdjs.HzLabCode.GDSkillsPlaceholder_9595BramblebackObjects1.length = 0;
gdjs.HzLabCode.GDSkillsPlaceholder_9595BramblebackObjects2.length = 0;
gdjs.HzLabCode.GDSkillsPlaceholder_9595WardenObjects1.length = 0;
gdjs.HzLabCode.GDSkillsPlaceholder_9595WardenObjects2.length = 0;
gdjs.HzLabCode.GDSkillsPlaceholder_9595TrapperObjects1.length = 0;
gdjs.HzLabCode.GDSkillsPlaceholder_9595TrapperObjects2.length = 0;
gdjs.HzLabCode.GDSkillsPlaceholder_9595HollowSovereignObjects1.length = 0;
gdjs.HzLabCode.GDSkillsPlaceholder_9595HollowSovereignObjects2.length = 0;
gdjs.HzLabCode.GDSheetProbeTreesObjects1.length = 0;
gdjs.HzLabCode.GDSheetProbeTreesObjects2.length = 0;
gdjs.HzLabCode.GDSheetProbeBushObjects1.length = 0;
gdjs.HzLabCode.GDSheetProbeBushObjects2.length = 0;
gdjs.HzLabCode.GDMenuBgObjects1.length = 0;
gdjs.HzLabCode.GDMenuBgObjects2.length = 0;
gdjs.HzLabCode.GDMenuDimObjects1.length = 0;
gdjs.HzLabCode.GDMenuDimObjects2.length = 0;
gdjs.HzLabCode.GDlong_9595buttonObjects1.length = 0;
gdjs.HzLabCode.GDlong_9595buttonObjects2.length = 0;
gdjs.HzLabCode.GDshort_9595buttonObjects1.length = 0;
gdjs.HzLabCode.GDshort_9595buttonObjects2.length = 0;
gdjs.HzLabCode.GDBtnTabPanelObjects1.length = 0;
gdjs.HzLabCode.GDBtnTabPanelObjects2.length = 0;
gdjs.HzLabCode.GDPanelStandardObjects1.length = 0;
gdjs.HzLabCode.GDPanelStandardObjects2.length = 0;
gdjs.HzLabCode.GDPanelWideObjects1.length = 0;
gdjs.HzLabCode.GDPanelWideObjects2.length = 0;
gdjs.HzLabCode.GDPanelStripObjects1.length = 0;
gdjs.HzLabCode.GDPanelStripObjects2.length = 0;


return;

}

gdjs['HzLabCode'] = gdjs.HzLabCode;
