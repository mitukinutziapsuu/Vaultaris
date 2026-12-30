gdjs.BootCode = {};
gdjs.BootCode.localVariables = [];
gdjs.BootCode.idToCallbackMap = new Map();
gdjs.BootCode.GDTitleTextObjects1= [];
gdjs.BootCode.GDTitleTextObjects2= [];
gdjs.BootCode.GDTitleTextObjects3= [];
gdjs.BootCode.GDMenuBgObjects1= [];
gdjs.BootCode.GDMenuBgObjects2= [];
gdjs.BootCode.GDMenuBgObjects3= [];
gdjs.BootCode.GDMenuDimObjects1= [];
gdjs.BootCode.GDMenuDimObjects2= [];
gdjs.BootCode.GDMenuDimObjects3= [];
gdjs.BootCode.GDlong_9595buttonObjects1= [];
gdjs.BootCode.GDlong_9595buttonObjects2= [];
gdjs.BootCode.GDlong_9595buttonObjects3= [];
gdjs.BootCode.GDshort_9595buttonObjects1= [];
gdjs.BootCode.GDshort_9595buttonObjects2= [];
gdjs.BootCode.GDshort_9595buttonObjects3= [];
gdjs.BootCode.GDBtnTabPanelObjects1= [];
gdjs.BootCode.GDBtnTabPanelObjects2= [];
gdjs.BootCode.GDBtnTabPanelObjects3= [];
gdjs.BootCode.GDPanelStandardObjects1= [];
gdjs.BootCode.GDPanelStandardObjects2= [];
gdjs.BootCode.GDPanelStandardObjects3= [];
gdjs.BootCode.GDPanelWideObjects1= [];
gdjs.BootCode.GDPanelWideObjects2= [];
gdjs.BootCode.GDPanelWideObjects3= [];
gdjs.BootCode.GDPanelStripObjects1= [];
gdjs.BootCode.GDPanelStripObjects2= [];
gdjs.BootCode.GDPanelStripObjects3= [];


gdjs.BootCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "BootTimer");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "BootTimer") > 1.2;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "MainMenu", false);
}
}

}


};gdjs.BootCode.userFunc0x30954d8 = function GDJSInlineCode(runtimeScene) {
"use strict";
  const gv = runtimeScene.getGame().getVariables();
  const EXPECTED_VERSION = 1;
    gv.get('AfkBaseRate').setNumber(10);
    gv.get('AfkFloorStep').setNumber(0.25);
    gv.get('AfkXpPerVictory').setNumber(2);
  const OFFLINE_REWARD_PER_HOUR = 1;
  const MAX_OFFLINE_MS = 8 * 3600 * 1000;
  const PENDING_MAX = 1000;
  const heroDefOf = (id) => {
    const defs = gv.get('HeroDefinitions');
    for (let i = 0; i < defs.getChildrenCount(); i++) {
      const d = defs.getChildAt(i);
      if (d.hasChild('HeroId') && d.getChild('HeroId').getAsString() === id) return d;
    }
    return null;
  };
  const heroStr = (d, k, fb) => (d && d.hasChild(k)) ? d.getChild(k).getAsString() : fb;
  const bullyDef = heroDefOf('hero_bully');
  const fallback = {
    weapon: heroStr(bullyDef, 'StartingWeaponId', 'warden_blade'),
    skill1: heroStr(bullyDef, 'StartingSkill1Id', 'skill_shin_kick'),
    skill2: heroStr(bullyDef, 'StartingSkill2Id', 'skill_sucker_punch')
  };
  const startingSkills = () => {
    const out = [];
    const defs = gv.get('HeroDefinitions');
    for (let i = 0; i < defs.getChildrenCount(); i++) {
      const d = defs.getChildAt(i);
      for (const k of ['StartingSkill1Id', 'StartingSkill2Id']) {
        if (d.hasChild(k)) { const s = d.getChild(k).getAsString(); if (s && out.indexOf(s) < 0) out.push(s); }
      }
    }
    return out;
  };
  // S1 seed infrastructure: three independent int seeds per level (level_1..level_10).
  // Stateless PRNG lives in SeededRng::SeededValue/SeededInt; here only generation + persistence.
  // Math.random is used ONLY to mint the initial seed values, never inside generation draws.
  const genSeed = () => Math.floor(Math.random() * 2147483647) + 1;
  const validSeed = (s) => typeof s === 'number' && isFinite(s) && Math.round(s) === s && s >= -2147483648 && s <= 2147483647;
  const freshSeedsFor = (levelId) => {
    let a = genSeed(), b = genSeed(), c = genSeed();
    let guard = 0;
    while ((a === b || a === c || b === c) && guard < 10) { b = genSeed(); c = genSeed(); guard++; }
    return { LevelId: levelId, PropMessinessSeed: a, PathwaySeed: b, PropAmountSeed: c };
  };
  const ensureLevelSeeds = (savedSeeds) => {
    const byId = {};
    const push = (rec) => {
      if (rec && typeof rec.LevelId === 'string' && /^level_([1-9]|1[0-9]|20)$/.test(rec.LevelId) && !byId[rec.LevelId]) byId[rec.LevelId] = rec;
    };
    if (savedSeeds && savedSeeds.length >= 0) { for (let i = 0; i < savedSeeds.length; i++) push(savedSeeds[i]); }
    try {
      const cur = gv.get('LevelSeeds').toJSObject();
      if (cur && cur.length >= 0) { for (let i = 0; i < cur.length; i++) push(cur[i]); }
    } catch (eCur) {}
    const out = [];
    for (let li = 0; li < 20; li++) {
      const lid = 'level_' + (li + 1);
      const ex = byId[lid];
      if (ex && validSeed(ex.PropMessinessSeed) && validSeed(ex.PathwaySeed) && validSeed(ex.PropAmountSeed)) {
        out.push({ LevelId: lid, PropMessinessSeed: ex.PropMessinessSeed, PathwaySeed: ex.PathwaySeed, PropAmountSeed: ex.PropAmountSeed });
      } else if (ex) {
        const f = freshSeedsFor(lid);
        out.push({ LevelId: lid,
          PropMessinessSeed: validSeed(ex.PropMessinessSeed) ? ex.PropMessinessSeed : f.PropMessinessSeed,
          PathwaySeed: validSeed(ex.PathwaySeed) ? ex.PathwaySeed : f.PathwaySeed,
          PropAmountSeed: validSeed(ex.PropAmountSeed) ? ex.PropAmountSeed : f.PropAmountSeed });
      } else {
        out.push(freshSeedsFor(lid));
      }
    }
    gv.get('LevelSeeds').fromJSObject(out);
    return out;
  };
  const applyDefaults = () => {
    gv.get('EquippedWeaponId').setString(fallback.weapon);
    gv.get('EquippedSkill1Id').setString(fallback.skill1);
    gv.get('EquippedSkill2Id').setString(fallback.skill2);
    gv.get('OwnedSkills').fromJSObject(startingSkills());
    gv.get('SaveMetadata').getChild('Version').setNumber(EXPECTED_VERSION);
    gv.get('SaveAvailable').setBoolean(false);
    gv.get('SelectedHeroId').setString('hero_bully');
    gv.get('EquippedArmorId').setString('armor_none');
    gv.get('EquippedAccessoryId').setString('accessory_none');
    gv.get('HeroLevel').setNumber(1);
    gv.get('HeroXP').setNumber(0);
    gv.get('XPNext').setNumber(Math.round(gv.get('XPRequirements').getChildAt(0).getAsNumber()) || 4); // AUTHORITATIVE XP(1)=4
    gv.get('LastPlayedTimestamp').setNumber(0);
    gv.get('PendingOfflineRewards').setNumber(0);
    const freshProg = [];
    for (let li = 0; li < 20; li++) {
      freshProg.push({ LevelId: 'level_' + (li + 1), DisplayName: 'Level ' + (li + 1), IsUnlocked: li === 0, IsCompleted: false, HasBeenStarted: false, BossDefeated: false });
    }
    gv.get('LevelProgression').fromJSObject(freshProg);
    gv.get('CurrentLevelId').setString('level_1');
    gv.get('CheckpointActivated').fromJSObject([]);
    gv.get('CheckpointRespawn').setString('');
    try { gv.get('DefeatedEnemies').clearChildren(); } catch (eDE) {}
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
      gv.get('TutorialProgress').fromJSObject({ placeholder: { Done: 0 } });
      gv.get('TutorialEnabled').setBoolean(true);
      gv.get('TutorialResetCount').setNumber(0);
      gv.get('EncounterCount').setNumber(0);
      try { gv.get('EnemyVictoryCounts').clearChildren(); } catch (eVC0) {}
      gv.get('AutoBattleOn').setBoolean(false);
      ensureLevelSeeds(null);
    gv.get('DefeatedEnemies').fromJSObject([]);
  };
  const idValid = (defsName, idKey, id) => {
    const defs = gv.get(defsName);
    for (let i = 0; i < defs.getChildrenCount(); i++) {
      const d = defs.getChildAt(i);
      if (d.hasChild(idKey) && d.getChild(idKey).getAsString() === id) return true;
    }
    return false;
  };
  const validTimestamp = (t) => typeof t === 'number' && isFinite(t) && t > 0;
  const validPending = (p) => typeof p === 'number' && isFinite(p) && p >= 0;
  const persistSave = (save) => {
    gdjs.evtTools.storage.loadJSONFileFromStorage('DarkTacticalSave');
    gdjs.evtTools.storage.deleteElementFromJSONFile('DarkTacticalSave', 'dark_tactical_save_1');
    gdjs.evtTools.storage.writeStringInJSONFile('DarkTacticalSave', 'dark_tactical_save_1', JSON.stringify(save));
    gdjs.evtTools.storage.unloadJSONFile('DarkTacticalSave');
  };
  const nowMs = Date.now();
  gdjs.evtTools.storage.loadJSONFileFromStorage('DarkTacticalSave');
  let raw = '';
  if (gdjs.evtTools.storage.elementExistsInJSONFile('DarkTacticalSave', 'dark_tactical_save_1')) {
    const holder = new gdjs.Variable();
    gdjs.evtTools.storage.readStringFromJSONFile('DarkTacticalSave', 'dark_tactical_save_1', runtimeScene, holder);
    raw = holder.getAsString();
  }
  gdjs.evtTools.storage.unloadJSONFile('DarkTacticalSave');
  if (raw === '') {
    applyDefaults();
  } else {
    let accepted = false;
    try {
      const data = JSON.parse(raw);
      if (data && data.Version === EXPECTED_VERSION && typeof data.EquippedWeaponId === 'string' && typeof data.EquippedSkill1Id === 'string' && typeof data.EquippedSkill2Id === 'string') {
        const weapon = idValid('WeaponDefinitions', 'WeaponId', data.EquippedWeaponId) ? data.EquippedWeaponId : fallback.weapon;
        const skill1 = (idValid('SkillDefinitions', 'SkillId', data.EquippedSkill1Id) || (typeof data.EquippedSkill1Id === 'string' && data.EquippedSkill1Id.indexOf('fusion_') === 0)) ? data.EquippedSkill1Id : fallback.skill1;
        const skill2 = (idValid('SkillDefinitions', 'SkillId', data.EquippedSkill2Id) || (typeof data.EquippedSkill2Id === 'string' && data.EquippedSkill2Id.indexOf('fusion_') === 0)) ? data.EquippedSkill2Id : fallback.skill2;
        let pending = validPending(data.PendingOfflineRewards) ? Math.floor(data.PendingOfflineRewards) : 0;
        const prior = validTimestamp(data.LastPlayedTimestamp) ? data.LastPlayedTimestamp : 0;
        const elapsed = prior > 0 ? nowMs - prior : 0;
        if (elapsed > 0) {
          const eligible = Math.min(elapsed, MAX_OFFLINE_MS);
          const reward = Math.floor(eligible / 3600000) * OFFLINE_REWARD_PER_HOUR;
          if (reward > 0) {
            pending = Math.min(PENDING_MAX, pending + reward);
          }
        }
        pending = Math.max(0, Math.min(PENDING_MAX, pending));
        gv.get('EquippedWeaponId').setString(weapon);
        gv.get('EquippedSkill1Id').setString(skill1);
        gv.get('EquippedSkill2Id').setString(skill2);
        const ownedIn = Array.isArray(data.OwnedSkills) ? data.OwnedSkills.filter((s) => typeof s === 'string' && idValid('SkillDefinitions', 'SkillId', s)) : [];
        const ownedAll = [];
        for (const s of [...startingSkills(), ...ownedIn, skill1, skill2]) { if (s && ownedAll.indexOf(s) < 0) ownedAll.push(s); }
        gv.get('OwnedSkills').fromJSObject(ownedAll);
        gv.get('SaveMetadata').getChild('Version').setNumber(EXPECTED_VERSION);
        gv.get('SaveAvailable').setBoolean(true);
        const savedHero = typeof data.SelectedHeroId === 'string' ? data.SelectedHeroId : '';
        let heroOk = false;
        {
          const hdefs = gv.get('HeroDefinitions');
          for (let hi = 0; hi < hdefs.getChildrenCount(); hi++) {
            const hd = hdefs.getChildAt(hi);
            if (hd.hasChild('HeroId') && hd.getChild('HeroId').getAsString() === savedHero) { heroOk = true; break; }
          }
        }
        gv.get('SelectedHeroId').setString(heroOk ? savedHero : 'hero_bully');
        const equipOk = (id) => {
          const defs = gv.get('EquipmentDefinitions');
          for (let i = 0; i < defs.getChildrenCount(); i++) {
            const d = defs.getChildAt(i);
            if (d.hasChild('EquipmentId') && d.getChild('EquipmentId').getAsString() === id) return true;
          }
          return false;
        };
        const armor = (typeof data.EquippedArmorId === 'string' && equipOk(data.EquippedArmorId)) ? data.EquippedArmorId : 'armor_none';
        const accessory = (typeof data.EquippedAccessoryId === 'string' && equipOk(data.EquippedAccessoryId)) ? data.EquippedAccessoryId : 'accessory_none';
        let level = (typeof data.HeroLevel === 'number' && isFinite(data.HeroLevel)) ? Math.round(data.HeroLevel) : 1;
        if (level < 1) level = 1;
        let xp = (typeof data.HeroXP === 'number' && isFinite(data.HeroXP)) ? data.HeroXP : 0;
        if (xp < 0) xp = 0;
        gv.get('EquippedArmorId').setString(armor);
        gv.get('EquippedAccessoryId').setString(accessory);
        gv.get('HeroLevel').setNumber(level);
        gv.get('HeroXP').setNumber(xp);
        let advProg = null;
        if (data.LevelProgression && data.LevelProgression.length >= 10) {
          advProg = [];
          for (let li = 0; li < 20; li++) {
            const s = data.LevelProgression[li] || {};
            advProg.push({ LevelId: 'level_' + (li + 1), DisplayName: (typeof s.DisplayName === 'string' && s.DisplayName) ? s.DisplayName : 'Level ' + (li + 1), IsUnlocked: s.IsUnlocked === true, IsCompleted: s.IsCompleted === true, HasBeenStarted: s.HasBeenStarted === true, BossDefeated: s.BossDefeated === true });
          }
        }
        if (!advProg || advProg[0].IsUnlocked !== true) {
          advProg = [];
          for (let li = 0; li < 20; li++) {
            advProg.push({ LevelId: 'level_' + (li + 1), DisplayName: 'Level ' + (li + 1), IsUnlocked: li === 0, IsCompleted: false, HasBeenStarted: false, BossDefeated: false });
          }
        }
        gv.get('LevelProgression').fromJSObject(advProg);
        const advCid = (typeof data.CurrentLevelId === 'string' && /^level_([1-9]|1[0-9]|20)$/.test(data.CurrentLevelId)) ? data.CurrentLevelId : 'level_1';
        gv.get('CurrentLevelId').setString(advCid);
        gv.get('LastPlayedTimestamp').setNumber(nowMs);
        gv.get('PendingOfflineRewards').setNumber(pending);
        const seeds = ensureLevelSeeds(data.LevelSeeds);
        // PART 8J - restore activated checkpoint keys (validated strings).
        const cpsIn = Array.isArray(data.Checkpoints) ? data.Checkpoints.filter((s) => typeof s === 'string' && /^map_[a-z0-9_]+\|-?\d+\|-?\d+$/.test(s)) : [];
        gv.get('CheckpointActivated').fromJSObject(cpsIn);
        const crIn = (typeof data.CheckpointRespawn === 'string' && data.CheckpointRespawn.split('|').length === 3) ? data.CheckpointRespawn : '';
        gv.get('CheckpointRespawn').setString(crIn);
        const deRaw = Array.isArray(data.DefeatedEnemies) ? data.DefeatedEnemies.filter((s) => typeof s === 'string') : [];
          const deIn = [...new Set(deRaw.filter((s) => s.split('|').length === 3))];
          gv.get('DefeatedEnemies').fromJSObject(deIn);
          const sxIn = (typeof data.StatusXP === 'number' && isFinite(data.StatusXP) && data.StatusXP >= 0) ? Math.floor(data.StatusXP) : 0;
          gv.get('StatusXP').setNumber(sxIn);
          gv.get('AfkActive').setBoolean(data.AfkActive === true);
          gv.get('AfkStartTime').setNumber((typeof data.AfkStartTime === 'number' && isFinite(data.AfkStartTime) && data.AfkStartTime >= 0) ? Math.floor(data.AfkStartTime) : 0);
          gv.get('AfkFloor').setNumber((typeof data.AfkFloor === 'number' && isFinite(data.AfkFloor)) ? Math.max(0, Math.min(10, Math.round(data.AfkFloor))) : 0);
          gv.get('AfkReport').setString(typeof data.AfkReport === 'string' ? data.AfkReport : '');
          const numD = (v, d) => (typeof v === 'number' && isFinite(v) && v >= 0) ? Math.floor(v) : d;
          gv.get('StatusAgility').setNumber(numD(data.StatusAgility, 1) || 1);
          gv.get('StatusSpeed').setNumber(numD(data.StatusSpeed, 1) || 1);
          gv.get('StatusParry').setNumber(numD(data.StatusParry, 1) || 1);
          gv.get('SpeedCharge').setNumber(numD(data.SpeedCharge, 0));
          gv.get('ExtraAttacks').setNumber(numD(data.ExtraAttacks, 0));
          gv.get('StatusPoints').setNumber(numD(data.StatusPoints, 0));
          gv.get('StatusLevelRecorded').setNumber(numD(data.StatusLevelRecorded, 1) || 1);
          gv.get('InsightEXP').setNumber(numD(data.InsightEXP, 0));
          gv.get('InsightLevel').setNumber(numD(data.InsightLevel, 0));
          gv.get('InsightPoints').setNumber(numD(data.InsightPoints, 0));
          gv.get('InsightSkillPoints').setNumber(numD(data.InsightSkillPoints, 0));
          gv.get('InsightAllocA').setNumber(numD(data.InsightAllocA, 0));
          gv.get('InsightAllocS').setNumber(numD(data.InsightAllocS, 0));
          gv.get('InsightAllocP').setNumber(numD(data.InsightAllocP, 0));
          gv.get('DiscoveredBehaviors').fromJSObject(Array.isArray(data.DiscoveredBehaviors) ? [...new Set(data.DiscoveredBehaviors.filter((s) => typeof s === 'string'))] : []);
          gv.get('AlmanacUnlocked').fromJSObject(Array.isArray(data.AlmanacUnlocked) ? [...new Set(data.AlmanacUnlocked.filter((s) => typeof s === 'string'))] : []);
          gv.get('TutorialProgress').fromJSObject(data.TutorialProgress && typeof data.TutorialProgress === 'object' ? data.TutorialProgress : { placeholder: { Done: 0 } });
          gv.get('TutorialEnabled').setBoolean(data.TutorialEnabled !== false);
          gv.get('TutorialResetCount').setNumber(Math.round(data.TutorialResetCount) || 0);
          gv.get('EncounterCount').setNumber(Math.round(data.EncounterCount) || 0);
          try {
            const vcIn = (data.EnemyVictoryCounts && typeof data.EnemyVictoryCounts === 'object') ? data.EnemyVictoryCounts : {};
            const vc = gv.get('EnemyVictoryCounts');
            vc.clearChildren();
            for (const k of Object.keys(vcIn)) { const n = Math.round(vcIn[k]); if (isFinite(n) && n > 0) vc.getChild(k).setNumber(n); }
          } catch (eVC1) {}
          VaultarisEncounters.repairVictoryCounts(gv);
          gv.get('AutoBattleOn').setBoolean(data.AutoBattleOn === true);
          if (gv.get('AfkActive').getAsBoolean()) {
            const flS = Math.round(gv.get('AfkFloor').getAsNumber()) || 0;
            let stS = gv.get('AfkStartTime').getAsNumber();
            if (!(stS > 0)) stS = nowMs;
            let elHS = (nowMs - stS) / 3600000;
            if (!(elHS > 0)) elHS = 0;
            if (elHS > 0 && flS >= 1) {
              const rateS = (gv.get('AfkBaseRate').getAsNumber() || 10) * (1 + (flS - 1) * (gv.get('AfkFloorStep').getAsNumber() || 0)) * 1;
              const winsS = Math.floor(elHS * rateS);
              if (winsS > 0) {
                const gainS = winsS * (gv.get('AfkXpPerVictory').getAsNumber() || 2);
                gv.get('StatusXP').setNumber(Math.floor(gv.get('StatusXP').getAsNumber() || 0) + gainS);
                gv.get('AfkReport').setString('AFK ' + Math.floor(elHS) + 'h ' + Math.floor((elHS - Math.floor(elHS)) * 60) + 'm on floor ' + flS + ': ' + winsS + ' victories, +' + gainS + ' StatusXP (' + rateS.toFixed(1) + '/h).');
              }
            }
            gv.get('AfkStartTime').setNumber(nowMs);
          }
          persistSave({ Version: EXPECTED_VERSION, EquippedWeaponId: weapon, EquippedSkill1Id: skill1, EquippedSkill2Id: skill2, OwnedSkills: gv.get('OwnedSkills').toJSObject(), SelectedHeroId: heroOk ? savedHero : 'hero_bully', EquippedArmorId: armor, EquippedAccessoryId: accessory, HeroLevel: level, HeroXP: xp, LastPlayedTimestamp: nowMs, PendingOfflineRewards: pending, LevelProgression: advProg, CurrentLevelId: advCid, LevelSeeds: seeds, Checkpoints: cpsIn, CheckpointRespawn: crIn, DefeatedEnemies: deIn, StatusXP: Math.floor(gv.get('StatusXP').getAsNumber()) || 0, AfkActive: gv.get('AfkActive').getAsBoolean(), AfkStartTime: Math.floor(gv.get('AfkStartTime').getAsNumber()) || 0, AfkFloor: Math.round(gv.get('AfkFloor').getAsNumber()) || 0, AfkReport: gv.get('AfkReport').getAsString(), StatusAgility: Math.round(gv.get('StatusAgility').getAsNumber()) || 1, StatusSpeed: Math.round(gv.get('StatusSpeed').getAsNumber()) || 1, StatusParry: Math.round(gv.get('StatusParry').getAsNumber()) || 1, SpeedCharge: Math.round(gv.get('SpeedCharge').getAsNumber()) || 0, ExtraAttacks: Math.round(gv.get('ExtraAttacks').getAsNumber()) || 0, StatusPoints: Math.floor(gv.get('StatusPoints').getAsNumber()) || 0, StatusLevelRecorded: Math.round(gv.get('StatusLevelRecorded').getAsNumber()) || 1, InsightEXP: Math.floor(gv.get('InsightEXP').getAsNumber()) || 0, InsightLevel: Math.floor(gv.get('InsightLevel').getAsNumber()) || 0, InsightPoints: Math.floor(gv.get('InsightPoints').getAsNumber()) || 0, InsightSkillPoints: Math.floor(gv.get('InsightSkillPoints').getAsNumber()) || 0, InsightAllocA: Math.floor(gv.get('InsightAllocA').getAsNumber()) || 0, InsightAllocS: Math.floor(gv.get('InsightAllocS').getAsNumber()) || 0, InsightAllocP: Math.floor(gv.get('InsightAllocP').getAsNumber()) || 0, DiscoveredBehaviors: gv.get('DiscoveredBehaviors').toJSObject(), AlmanacUnlocked: gv.get('AlmanacUnlocked').toJSObject(), TutorialProgress: gv.get('TutorialProgress').toJSObject(), TutorialEnabled: gv.get('TutorialEnabled').getAsBoolean(), TutorialResetCount: Math.round(gv.get('TutorialResetCount').getAsNumber()) || 0, EnemyVictoryCounts: gv.get('EnemyVictoryCounts').toJSObject(), AutoBattleOn: gv.get('AutoBattleOn').getAsBoolean() });
        accepted = true;
      }
    } catch (e) {
      accepted = false;
    }
    if (!accepted) {
      applyDefaults();
      try {
        persistSave({
          Version: EXPECTED_VERSION,
          EquippedWeaponId: gv.get('EquippedWeaponId').getAsString(),
          EquippedSkill1Id: gv.get('EquippedSkill1Id').getAsString(),
          EquippedSkill2Id: gv.get('EquippedSkill2Id').getAsString(),
          OwnedSkills: gv.get('OwnedSkills').toJSObject(),
          SelectedHeroId: gv.get('SelectedHeroId').getAsString(),
          EquippedArmorId: gv.get('EquippedArmorId').getAsString(),
          EquippedAccessoryId: gv.get('EquippedAccessoryId').getAsString(),
          HeroLevel: Math.round(gv.get('HeroLevel').getAsNumber()) || 1,
          HeroXP: parseFloat(gv.get('HeroXP').getAsNumber()) || 0,
          LastPlayedTimestamp: nowMs,
          PendingOfflineRewards: Math.round(gv.get('PendingOfflineRewards').getAsNumber()) || 0,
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
        });
      } catch (eRepair) {}
    }
  }
};
gdjs.BootCode.eventsList1 = function(runtimeScene) {

{


gdjs.BootCode.userFunc0x30954d8(runtimeScene);

}


};gdjs.BootCode.userFunc0x5af7780 = function GDJSInlineCode(runtimeScene) {
"use strict";
  // ===== Vaultaris Inventory load =====
  const gv = runtimeScene.getGame().getVariables();
  try {
    gdjs.evtTools.storage.loadJSONFileFromStorage('DarkTacticalSave');
    if (gdjs.evtTools.storage.elementExistsInJSONFile('DarkTacticalSave', 'dark_tactical_inventory_1')) {
      const holder = new gdjs.Variable();
      gdjs.evtTools.storage.readStringFromJSONFile('DarkTacticalSave', 'dark_tactical_inventory_1', runtimeScene, holder);
      const raw = holder.getAsString();
      if (raw) {
        const inv = JSON.parse(raw);
        if (inv && typeof inv === 'object') {
          if (inv.SkillStones && typeof inv.SkillStones === 'object') gv.get('SkillStones').fromJSObject(inv.SkillStones);
          if (inv.AcquiredWeapons && typeof inv.AcquiredWeapons === 'object') gv.get('AcquiredWeapons').fromJSObject(inv.AcquiredWeapons);
          if (inv.SkillCopies && typeof inv.SkillCopies === 'object') gv.get('SkillCopies').fromJSObject(inv.SkillCopies);
          if (inv.HeroLearnedSkills && typeof inv.HeroLearnedSkills === 'object') gv.get('HeroLearnedSkills').fromJSObject(inv.HeroLearnedSkills);
          if (inv.HeroSkillMastery && typeof inv.HeroSkillMastery === 'object') gv.get('HeroSkillMastery').fromJSObject(inv.HeroSkillMastery);
          if (typeof inv.VaultarisSkillSeedVersion === 'number') gv.get('VaultarisSkillSeedVersion').setNumber(inv.VaultarisSkillSeedVersion);
          if (typeof inv.VaultarisFlailingTestGrant === 'number') gv.get('VaultarisFlailingTestGrant').setNumber(inv.VaultarisFlailingTestGrant);
          if (inv.HeroStoredCopies && typeof inv.HeroStoredCopies === 'object') gv.get('HeroStoredCopies').fromJSObject(inv.HeroStoredCopies);
 if (inv.HeroEquippedBuffs && typeof inv.HeroEquippedBuffs === 'object') gv.get('HeroEquippedBuffs').fromJSObject(inv.HeroEquippedBuffs);
          if (inv.FusionRecipes && typeof inv.FusionRecipes === 'object') { const frObj = {}; if (Array.isArray(inv.FusionRecipes)) { for (const rec of inv.FusionRecipes) if (rec && rec.RecipeId) frObj[rec.RecipeId] = rec; } else Object.assign(frObj, inv.FusionRecipes); gv.get('FusionRecipes').fromJSObject(frObj); }
          try {
            if (inv.Specializations && typeof inv.Specializations === 'object') {
              const spObj = {};
              const defsRaw = gv.get('SpecializationDefinitions').toJSObject() || {};
              const defList = Array.isArray(defsRaw) ? defsRaw : Object.keys(defsRaw).map(k => defsRaw[k]);
              const validFor = (hid, pid) => defList.some(d => d && d.Id === pid && d.HeroId === hid);
              const entries = Array.isArray(inv.Specializations) ? inv.Specializations.map(rec => ({ HeroId: rec && rec.HeroId, Rec: rec })) : Object.keys(inv.Specializations).map(k => ({ HeroId: k, Rec: inv.Specializations[k] }));
              for (const en of entries) { const hid = en.HeroId, rec = en.Rec; if (hid && rec && rec.PathId && validFor(hid, rec.PathId)) spObj[hid] = rec; }
              gv.get('Specializations').fromJSObject(spObj);
            }
          } catch (eSpec) {}
          try {
            const frNow = gv.get('FusionRecipes');
            const fixSlot = (gname, iname, fb) => {
              const invId = inv[iname];
              if (typeof invId === 'string' && invId && frNow.hasChild(invId)) { gv.get(gname).setString(invId); return; }
              const cur = gv.get(gname).getAsString();
              if (cur && cur.indexOf('fusion_') === 0 && !frNow.hasChild(cur)) gv.get(gname).setString(fb);
            };
            fixSlot('EquippedSkill1Id', 'EquippedSkill1Id', 'skill_shin_kick');
            fixSlot('EquippedSkill2Id', 'EquippedSkill2Id', 'skill_sucker_punch');
          } catch (eFix) {}
          if (inv.PendingReveal && typeof inv.PendingReveal === 'object') gv.get('PendingReveal').fromJSObject(inv.PendingReveal);
          if (inv.NpcProgress && typeof inv.NpcProgress === 'object') gv.get('NpcProgress').fromJSObject(inv.NpcProgress);
          if (inv.SkillStoneWeights && typeof inv.SkillStoneWeights === 'object') gv.get('SkillStoneWeights').fromJSObject(inv.SkillStoneWeights);
          if (typeof inv.SalvageRate === 'number' && isFinite(inv.SalvageRate)) gv.get('SalvageRate').setNumber(Math.max(1, Math.round(inv.SalvageRate)));
          if (typeof inv.SkillStonePrice === 'number' && isFinite(inv.SkillStonePrice)) gv.get('SkillStonePrice').setNumber(Math.max(1, Math.round(inv.SkillStonePrice)));
        }
      }
    }
    gdjs.evtTools.storage.unloadJSONFile('DarkTacticalSave');
  } catch (e) {}
};
gdjs.BootCode.eventsList2 = function(runtimeScene) {

{


gdjs.BootCode.userFunc0x5af7780(runtimeScene);

}


};gdjs.BootCode.eventsList3 = function(runtimeScene) {

{


gdjs.BootCode.eventsList0(runtimeScene);
}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {

{ //Subevents
gdjs.BootCode.eventsList1(runtimeScene);} //End of subevents
}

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


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {

{ //Subevents
gdjs.BootCode.eventsList2(runtimeScene);} //End of subevents
}

}


};

gdjs.BootCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.BootCode.GDTitleTextObjects1.length = 0;
gdjs.BootCode.GDTitleTextObjects2.length = 0;
gdjs.BootCode.GDTitleTextObjects3.length = 0;
gdjs.BootCode.GDMenuBgObjects1.length = 0;
gdjs.BootCode.GDMenuBgObjects2.length = 0;
gdjs.BootCode.GDMenuBgObjects3.length = 0;
gdjs.BootCode.GDMenuDimObjects1.length = 0;
gdjs.BootCode.GDMenuDimObjects2.length = 0;
gdjs.BootCode.GDMenuDimObjects3.length = 0;
gdjs.BootCode.GDlong_9595buttonObjects1.length = 0;
gdjs.BootCode.GDlong_9595buttonObjects2.length = 0;
gdjs.BootCode.GDlong_9595buttonObjects3.length = 0;
gdjs.BootCode.GDshort_9595buttonObjects1.length = 0;
gdjs.BootCode.GDshort_9595buttonObjects2.length = 0;
gdjs.BootCode.GDshort_9595buttonObjects3.length = 0;
gdjs.BootCode.GDBtnTabPanelObjects1.length = 0;
gdjs.BootCode.GDBtnTabPanelObjects2.length = 0;
gdjs.BootCode.GDBtnTabPanelObjects3.length = 0;
gdjs.BootCode.GDPanelStandardObjects1.length = 0;
gdjs.BootCode.GDPanelStandardObjects2.length = 0;
gdjs.BootCode.GDPanelStandardObjects3.length = 0;
gdjs.BootCode.GDPanelWideObjects1.length = 0;
gdjs.BootCode.GDPanelWideObjects2.length = 0;
gdjs.BootCode.GDPanelWideObjects3.length = 0;
gdjs.BootCode.GDPanelStripObjects1.length = 0;
gdjs.BootCode.GDPanelStripObjects2.length = 0;
gdjs.BootCode.GDPanelStripObjects3.length = 0;

gdjs.BootCode.eventsList3(runtimeScene);
gdjs.BootCode.GDTitleTextObjects1.length = 0;
gdjs.BootCode.GDTitleTextObjects2.length = 0;
gdjs.BootCode.GDTitleTextObjects3.length = 0;
gdjs.BootCode.GDMenuBgObjects1.length = 0;
gdjs.BootCode.GDMenuBgObjects2.length = 0;
gdjs.BootCode.GDMenuBgObjects3.length = 0;
gdjs.BootCode.GDMenuDimObjects1.length = 0;
gdjs.BootCode.GDMenuDimObjects2.length = 0;
gdjs.BootCode.GDMenuDimObjects3.length = 0;
gdjs.BootCode.GDlong_9595buttonObjects1.length = 0;
gdjs.BootCode.GDlong_9595buttonObjects2.length = 0;
gdjs.BootCode.GDlong_9595buttonObjects3.length = 0;
gdjs.BootCode.GDshort_9595buttonObjects1.length = 0;
gdjs.BootCode.GDshort_9595buttonObjects2.length = 0;
gdjs.BootCode.GDshort_9595buttonObjects3.length = 0;
gdjs.BootCode.GDBtnTabPanelObjects1.length = 0;
gdjs.BootCode.GDBtnTabPanelObjects2.length = 0;
gdjs.BootCode.GDBtnTabPanelObjects3.length = 0;
gdjs.BootCode.GDPanelStandardObjects1.length = 0;
gdjs.BootCode.GDPanelStandardObjects2.length = 0;
gdjs.BootCode.GDPanelStandardObjects3.length = 0;
gdjs.BootCode.GDPanelWideObjects1.length = 0;
gdjs.BootCode.GDPanelWideObjects2.length = 0;
gdjs.BootCode.GDPanelWideObjects3.length = 0;
gdjs.BootCode.GDPanelStripObjects1.length = 0;
gdjs.BootCode.GDPanelStripObjects2.length = 0;
gdjs.BootCode.GDPanelStripObjects3.length = 0;


return;

}

gdjs['BootCode'] = gdjs.BootCode;
