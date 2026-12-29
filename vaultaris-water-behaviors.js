// Almanac entries for the Water Deck. Each part has its own discovery key.
globalThis.VaultarisWaterBehaviors = (() => {
  // Spotting title, routine title/description, charged skill and release description.
  const rows = {
    barnaclepup: ['Dockside Sniff','Pup Shuffle','Moves away when close, otherwise approaches. Strikes one tile forward from its destination.','Shell Skip','Retreats along a clear path, then strikes one tile forward.'],
    driftcrab: ['Sideways Look','Crab Walk','Steps laterally and strikes one tile in its new facing direction.','Sidewash','Steps laterally and strikes the two forward diagonals.'],
    netsnatcher: ['Net Watch','Net Drop','Stays put and can place a blocking net on a free neighboring cell.','Cast Net','Places a temporary blocking net on a marked free cell.'],
    buoymimic: ['Suspicious Buoy','Buoy Jab','Holds position and strikes one tile forward. That buoy has opinions.','Capsize','Strikes the cardinal neighbors of its position.'],
    saltfinskipper: ['Lane Watch','Fin Feint','Leaps up to two clear cells away, then strikes one tile forward.','Return Leap','Retreats along a clear path, then strikes one tile forward. Break the lane or step aside.'],
    lanternleech: ['Lantern Watch','Wick Drain','Steps toward you and can drain 1 Confidence from the marked tile.','Dim Wick','Drains 1 Confidence from the marked occupant. Confidence cannot fall below zero.'],
    mooringwraith: ['Mooring Watch','Dockside Pull','Drifts closer and can pull you one clear cell when aligned within 2 tiles.','Mooring Draw','Pulls along the marked line when the destination is clear.'],
    kelpstrangler: ['Kelp Watch','Kelp Growth','Stays still and can grow a temporary blocking kelp tile nearby.','Kelp Fold','Marks a tile for kelp growth or reduces an occupant\'s SPD by 1.'],
    foamprowler: ['Foam Watch','Flank Foam','Steps sideways toward a flank and strikes one tile forward.','Crosscurrent','Takes a diagonal flank route and strikes forward from the destination.'],
    powdergull: ['Powder Watch','Powder Retreat','Steps away and strikes one tile forward when in reach.','Falling Sack','Locks a cross around a tile near you. Move off the marked cells.'],
    ropedancer: ['Rope Watch','Rope Step','Circles one step and strikes a forward fan.','Loop Step','Circles up to two steps and strikes one tile forward.'],
    splinterback: ['Plank Watch','Splinter Step','Advances one cell and strikes forward.','Plank Rush','Advances up to two clear cells and strikes one tile ahead.'],
    cargomaw: ['Cargo Watch','Cargo Bite','Holds still and bites the tile ahead. The cargo is quite unfriendly.','Cargo Snap','Strikes the four cardinal neighbors around itself.'],
    drownedherald: ['Conch Watch','Tide Retreat','Steps away and can drain Confidence from a marked forward tile.','Call of Low Tide','Marks the four neighbors of your tile to drain 1 Confidence from an occupant.'],
    pearlsentinel: ['Shrine Watch','Pearl Guard','Holds position, raises a finite Shield and threatens adjacent cardinal tiles.','Pearl Turn','Raises 1 Shield and strikes the four cardinal neighbors.'],
    wakestalker: ['Wake Watch','Wake Shadow','Shadows your last completed position, then strikes forward if in reach.','Old Wake','Marks your previous completed position. Your next move is not read.'],
    tempestray: ['Storm Watch','Ray Strafe','Strafes perpendicular to you and strikes a line of two from its new position.','Storm Lane','Locks a line of up to three clear cells. The line does not follow you.'],
    grudgesailor: ['Compass Watch','Heavy Step','Holds position and can reduce the marked target\'s SPD by 1.','Heavy Footing','Marks your tile to reduce SPD. Repeated applications refresh the effect.'],
    blacktideoracle: ['Blacktide Watch','Still Tide','Holds position and strikes one tile forward.','Alternating Tide','Alternates a cross and diagonal pattern. Read the marked cells before moving.'],
    abysscourier: ['Courier Watch','Delivery Step','Advances toward you and strikes one tile forward.','Delivery Run','Advances along a clear path and strikes one tile ahead.'],
    fleetdevourer: ['Pallet Watch','Pallet Bite','Holds position and strikes one tile forward.','Cargo Sweep','Marks a cross including its center near you. Step outside the pattern.'],
    rusthookhermit: ['Hook Watch','Rust Retreat','Retreats and strikes forward while its finite Shield can absorb a hit.','Shell Reversal','Lunges toward you and strikes forward. A blocked route can cancel the charge.'],
    tideledger: ['Ledger Watch','Margin Step','Retreats and strikes one tile forward.','Recorded Entry','Marks up to two previous completed positions. The ledger keeps receipts.'],
    shellbastion: ['Bastion Watch','Shell Cross','Holds position, raises Shield and threatens the cardinal neighbors.','Bastion Wheel','Marks the four diagonal neighbors. Step outside the marked cells.'],
    bellkeepereel: ['Bell Watch','Bell Strafe','Moves sideways and strikes a line of two.','Bell Circuit','Marks a line of three and can drain Confidence on the marked target.'],
    brinealchemist: ['Brine Watch','Brine Mark','Holds position and can reduce AGI on a marked target.','Brine Partition','Marks two nearby cells for brine or an AGI reduction.'],
    reefexecutioner: ['Reef Watch','Reef Circle','Steps sideways and strikes a forward fan.','Reef Return','Lunges toward you and strikes a forward fan. A blocked destination can cancel it.'],
    anchorgolem: ['Anchor Watch','Anchor Draw','Holds position and can pull an aligned target one clear cell.','Anchor Recall','Marks a line of three and can pull you along it.'],
    dreadhelmsman: ['Wheel Watch','Helm Step','Circles sideways and strikes one tile forward.','Wheel Turn','Circles up to two steps and strikes a forward fan. Block the route to cancel it.'],
    admiraldrowned: ['Command Watch','Command Fan','Repositions and strikes a forward fan while raising a finite Shield.','Command Rotation','Repositions one cell and strikes a fan. A blocked destination can cancel it.']
  };
  const row = id => typeof id === 'string' && id.startsWith('enemy_') ? rows[id.slice(6)] : null;
  const key = (id, kind) => 'wd4|' + id + '|' + kind;
  function entry(id, kind, range) {
    const r = row(id);
    if (!r) return null;
    if (kind === 'spot') return [r[0], 'Wilds: alerts within ' + range + ' tiles, diagonals included. Close approach can start a fight.'];
    if (kind === 'routine') return [r[1], 'Battle: ' + r[2]];
    if (kind === 'tell') return [r[3] + ' Tell', 'Battle: prepares ' + r[3] + '. The displayed cells are locked for the next turn.'];
    if (kind === 'release') return [r[3], 'Battle: ' + r[4]];
    if (kind === 'cancel') return [r[3] + ' Cancelled', 'Battle: the charge was cancelled. The action is spent and the charge cools down for 1 turn.'];
    return null;
  }
  const kinds = ['spot','routine','tell','release','cancel'];
  function view(id, discovered, range) {
    const behaviors = [], mechanics = [];
    for (const kind of kinds) {
      if (!discovered.includes(key(id,kind))) continue;
      const e = entry(id,kind,range);
      if (e) { behaviors.push('- ' + e[0]); mechanics.push(e[0] + ': ' + e[1]); }
    }
    return {behaviors, mechanics};
  }
  return {row, key, entry, view, kinds};
})();
