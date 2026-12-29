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
        return (release ? 'Commit' : 'Charge') + ' (' + cost + ' Confidence)';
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
        // A wind-up has no movement. The legacy movement phase still reads
        // CommittedX/Y, so never leave the previous turn's -1 sentinel here.
        const c = vc.ctx();
        sv.get('CommittedX').setNumber(c.hx); sv.get('CommittedY').setNumber(c.hy);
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
  function attackCells(scene, id, target, origin, direction, weapon = false) {
    const out = [], seen = new Set();
    const add = (x,y) => { const k=x+','+y; if (!seen.has(k)) { seen.add(k); out.push({x,y}); } };
    if (id === 'skill_sucker_punch') {
      const dx=target.x-origin.x, dy=target.y-origin.y;
      if (Math.max(Math.abs(dx),Math.abs(dy)) !== 1) return out;
      add(target.x,target.y);
      if (!dx || !dy) { add(target.x-dy,target.y+dx); add(target.x+dy,target.y-dx); }
      else { add(target.x-Math.sign(dx),target.y); add(target.x,target.y-Math.sign(dy)); }
      return out;
    }
    const defs=scene.getGame().getVariables().get(weapon ? 'WeaponDefinitions' : 'AttackDefinitions');
    let offsets=null;
    for(let i=0;i<defs.getChildrenCount();i++) {
      const d=defs.getChildAt(i), key=weapon ? 'WeaponId' : 'AttackId';
      if(d.hasChild(key) && d.getChild(key).getAsString()===id && d.hasChild('ShapeOffsets')) {
        offsets=d.getChild('ShapeOffsets'); break;
      }
    }
    if(!offsets || !offsets.getChildrenCount()) { add(target.x,target.y); return out; }
    for(let i=0;i<offsets.getChildrenCount();i++) {
      const o=offsets.getChildAt(i), dx=Math.round(o.getChild('DX').getAsNumber()), dy=Math.round(o.getChild('DY').getAsNumber());
      let rx=dx,ry=dy;
      if(direction==='Right') { rx=-dy; ry=dx; }
      else if(direction==='Down') { rx=-dx; ry=-dy; }
      else if(direction==='Left') { rx=dy; ry=-dx; }
      add(target.x+rx,target.y+ry);
    }
    return out;
  }
  function prepareMovement(scene) {
    const sv = scene.getVariables(), h = scene.getObjects('HeroToken')[0];
    if (!h) return;
    const hv = h.getVariables(), hx = Math.round(hv.get('GX').getAsNumber()), hy = Math.round(hv.get('GY').getAsNumber());
    const cols = Math.round(sv.get('BoardCols').getAsNumber()), rows = Math.round(sv.get('BoardRows').getAsNumber());
    const inBoard = (x,y) => Number.isInteger(x) && Number.isInteger(y) && x >= 0 && y >= 0 && x < cols && y < rows;
    const aspects = sv.get('CommittedAspects');
    let move = sv.get('PlayerActionType').getAsString() === 'Move';
    for (let i=0;i<aspects.getChildrenCount();i++)
      if (aspects.getChildAt(i).getChild('Tag').getAsString() === 'Movement') move = true;
    const x = sv.get('CommittedX').getAsNumber(), y = sv.get('CommittedY').getAsNumber();
    let blocked = !inBoard(x,y);
    if (move && !blocked) {
      for (const tile of scene.getObjects('Tile')) {
        const v = tile.getVariables();
        if (v.get('GX').getAsNumber() === x && v.get('GY').getAsNumber() === y && v.get('Blocked').getAsBoolean()) {
          blocked = true; break;
        }
      }
    }
    if (!move || blocked) {
      // Attack targets and empty charge phases never become move destinations.
      const rx = inBoard(hx,hy) ? hx : Math.max(0,Math.min(cols-1,hx));
      const ry = inBoard(hx,hy) ? hy : Math.max(0,Math.min(rows-1,hy));
      sv.get('CommittedX').setNumber(rx); sv.get('CommittedY').setNumber(ry);
      if (move && blocked) sv.get('PlayerActionType').setString(sv.get('CommittedAttackId').getAsString() ? 'Attack' : 'Stay');
    }
  }
  return {install, enforce, lockId, pick, prepareMovement, attackCells};
})();
