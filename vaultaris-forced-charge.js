// Keep forced charge continuations authoritative over every combat input path.
globalThis.VaultarisForcedCharge = (() => {
  const read = scene => {
    try { return JSON.parse(scene.getVariables().get('ChargeChain').getAsString() || 'null'); }
    catch { return null; }
  };
  const write = (scene, value) => scene.getVariables().get('ChargeChain').setString(value ? JSON.stringify(value) : '');
  const heroVars = scene => scene.getObjects('HeroToken')[0]?.getVariables();
  const isForced = (vc, id) => !!id && (vc.fusionOf(id)?.ActionIds || [id])
    .some(part => vc.chargeTypeOfOne(part) === 'Forced');
  const lockId = scene => {
    const vc = scene.__vc, ch = read(scene);
    return vc && ch && ch.turnIdx > 0 && isForced(vc, ch.rid) ? ch.rid : '';
  };
  function install(scene) {
    const vc = scene.__vc;
    if (!vc || !vc.chargeTypeOfOne || vc.__forcedLockInstalled) return;
    vc.__forcedLockInstalled = true;
    const start = vc.startPlan.bind(vc), commit = vc.commit.bind(vc), label = vc.commitLabel.bind(vc);
    const standalone = id => !vc.fusionOf(id) && vc.chargeTypeOfOne(id) === 'Forced';
    const phaseCost = (id, release) => {
      const d = vc.defOf(id), key = release ? 'CP2Cost' : 'CP1Cost';
      return d?.hasChild(key) ? Math.max(0, Math.round(d.getChild(key).getAsNumber())) : 1;
    };
    vc.startPlan = function(id) {
      const locked = lockId(scene);
      if (locked && id !== locked) id = locked;
      const plan = start(id);
      if (standalone(id)) {
        const ch = read(scene), release = ch?.rid === id && ch.turnIdx > 0;
        plan.turnIdx = release ? ch.turnIdx : 0;
        plan.forced = !!release;
        if (!release) {
          // Standalone forced skills currently have an empty wind-up.
          plan.aspects = []; plan.required = []; plan.picks = [];
          vc.syncPlan();
        }
      }
      return plan;
    };
    vc.commitLabel = function() {
      const p = vc.plan;
      if (p && standalone(p.skillId)) {
        const release = !!p.forced, cost = phaseCost(p.skillId, release);
        if (p.picks.length < p.required.length) return label();
        return (release ? 'Commit' : 'Charge') + ' (' + cost + ' Confidence) CP' + (release ? '2' : '1') + '/2';
      }
      return label();
    };
    vc.commit = function() {
      const p = vc.plan, locked = lockId(scene), sv = scene.getVariables(), hv = heroVars(scene);
      if (!p || !hv || (locked && p.skillId !== locked)) return false;
      if (!standalone(p.skillId)) return commit();
      const id = p.skillId, ch = read(scene), release = ch?.rid === id && ch.turnIdx > 0;
      if (p.picks.length < p.required.length) return false;
      const cost = phaseCost(id, release), energy = Math.max(0, Math.round(hv.get('Energy').getAsNumber()));
      if (!release) {
        if (energy < cost) { VaultarisExportUi.flashFeedback(scene, 'Not enough Confidence'); return false; }
        hv.get('Energy').setNumber(energy - cost);
        hv.get('ChargeActive').setBoolean(true);
        hv.get('ChargeSkillId').setString(id);
        const def=vc.defOf(id);
        hv.get('ChargeName').setString(def?.hasChild('Name') ? def.getChild('Name').getAsString() : id);
        hv.get('ChargeClass').setString('Unstoppable'); hv.get('ChargeIntent').setString('Start');
        hv.get('ChargeProgress').setNumber(1); hv.get('ChargeRequired').setNumber(1);
        hv.get('ChargeReady').setBoolean(true);
        write(scene, {rid:id, ids:[id], turnIdx:1, desperate:false});
        sv.get('CommittedAspects').fromJSObject([]); sv.get('CommittedAffectedCells').fromJSObject([]);
        sv.get('CommittedAttackId').setString(''); sv.get('PlayerActionType').setString('Stay');
        sv.get('ActionCommitted').setBoolean(true); sv.get('AttackSelected').setString('');
        sv.get('HasAttackProposal').setBoolean(false); sv.get('HasValidSelection').setBoolean(false);
        sv.get('SkillCostCharged').setBoolean(true); sv.get('BattleState').setString('PlayerCommitted');
        vc.resetPlan();
        return true;
      }
      // The normal resolver consumes the release use and writes the chosen shape.
      const result = commit();
      if (result) {
        hv.get('Energy').setNumber(Math.max(0, hv.get('Energy').getAsNumber() + 1 - cost));
        write(scene, null);
        for (const k of ['ChargeActive','ChargeReady']) hv.get(k).setBoolean(false);
        for (const k of ['ChargeSkillId','ChargeName','ChargeClass','ChargeIntent']) hv.get(k).setString('');
        hv.get('ChargeProgress').setNumber(0); hv.get('ChargeRequired').setNumber(0);
      }
      return result;
    };
  }
  function enforce(scene) {
    install(scene);
    const vc = scene.__vc, sv = scene.getVariables(), id = lockId(scene);
    if (!id || sv.get('BattleState').getAsString() !== 'PlayerPlanning' ||
        sv.get('ActionCommitted').getAsBoolean()) return;
    if (sv.get('AttackSelected').getAsString() !== id) sv.get('AttackSelected').setString(id);
    if (!vc.plan || vc.plan.skillId !== id || vc.plan.turnIdx !== read(scene).turnIdx) vc.startPlan(id);
    // A forced release at insufficient Confidence resolves under Desperate rules.
    const hv = heroVars(scene), d = vc.defOf(id);
    const cost = d?.hasChild('CP2Cost') ? d.getChild('CP2Cost').getAsNumber() : 1;
    if (vc.fusionOf(id) || !hv || hv.get('Energy').getAsNumber() >= cost || !vc.plan) return;
    const p = vc.plan, c = vc.ctx();
    while (p.picks.length < p.required.length) {
      const aspect = p.required[p.picks.length], cells = vc.legalCells(id, aspect, c, p);
      if (!cells.length) return;
      const cell = cells.find(t => t.x === c.ex && t.y === c.ey) || cells[0];
      if (vc.onTileClick(cell.x, cell.y) !== true) return;
    }
    vc.commit();
  }
  function pick(scene, x, y) {
    const sv=scene.getVariables(), vc=scene.__vc, id=lockId(scene);
    if (!id || !vc?.plan || sv.get('BattleState').getAsString() !== 'PlayerPlanning' ||
        ['ActionCommitted','CombatSettingsOpen','BossPopOpen','TutModalOpen'].some(k=>sv.get(k).getAsBoolean()) ||
        VaultarisExportUi.isOverCombatUI(scene,x,y)) return;
    const p=scene.getLayer('').convertCoords(x,y), ts=sv.get('TileSize').getAsNumber() || 120;
    const gx=Math.floor((p[0]-sv.get('OriginX').getAsNumber())/ts);
    const gy=Math.floor((p[1]-sv.get('OriginY').getAsNumber())/ts);
    if(gx<0 || gy<0 || gx>=sv.get('BoardCols').getAsNumber() || gy>=sv.get('BoardRows').getAsNumber()) return;
    const plan=vc.plan;
    if(plan.picks.length >= plan.required.length && plan.required.length===1) {
      const legal=vc.legalCells(id,plan.required[0],vc.ctx(),plan);
      if(!legal.some(c=>c.x===gx && c.y===gy)) return;
      vc.startPlan(id);
    }
    const result=vc.onTileClick(gx,gy);
    if(result===true) {
      const text=scene.getObjects('BattleInfoText')[0];
      if(text) text.getBehavior('Text').setText(vc.plan.picks.length===vc.plan.required.length ?
        'Target set — Commit?' : 'Select the next target');
    }
  }
  return {install, enforce, lockId, pick};
})();
