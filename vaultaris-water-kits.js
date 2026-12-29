// Shared combat rules for the Water Deck Almanac and battle planner.
 globalThis.VaultarisWaterKits = {
  "enemy_barnaclepup": {
    "charge": "Shell Skip",
    "move": "awayOrToward",
    "shape": "single",
    "trig": 2,
    "cmove": "toward",
    "csteps": 2,
    "cshape": "single"
  },
  "enemy_driftcrab": {
    "charge": "Sidewash",
    "move": "lateral",
    "shape": "single",
    "trig": 2,
    "cmove": "lateral",
    "csteps": 1,
    "cshape": "fwdDiag"
  },
  "enemy_netsnatcher": {
    "charge": "Cast Net",
    "move": "none",
    "shape": "single",
    "trig": 2,
    "prop": "net",
    "propTurns": 2,
    "cshape": "markedEmpty"
  },
  "enemy_buoymimic": {
    "charge": "Capsize",
    "move": "none",
    "shape": "single",
    "trig": 1,
    "cshape": "fan"
  },
  "enemy_saltfinskipper": {
    "charge": "Return Leap",
    "move": "leap2",
    "shape": "single",
    "trig": 4,
    "cmove": "leap2",
    "csteps": 2,
    "cshape": "single",
    "aligned": true
  },
  "enemy_lanternleech": {
    "charge": "Dim Wick",
    "move": "toward",
    "shape": "single",
    "trig": 3,
    "debuff": "conf",
    "cshape": "markedHero"
  },
  "enemy_mooringwraith": {
    "charge": "Mooring Draw",
    "move": "toward",
    "shape": "single",
    "trig": 2,
    "control": true,
    "cshape": "line3Hero"
  },
  "enemy_kelpstrangler": {
    "charge": "Kelp Fold",
    "move": "none",
    "shape": "single",
    "trig": 2,
    "prop": "kelp",
    "propTurns": 2,
    "debuff": "spd",
    "cshape": "markedEmptyOrHero"
  },
  "enemy_foamprowler": {
    "charge": "Crosscurrent",
    "move": "lateral",
    "shape": "single",
    "trig": 3,
    "cmove": "diagCW",
    "csteps": 2,
    "cshape": "single"
  },
  "enemy_powdergull": {
    "charge": "Falling Sack",
    "move": "away",
    "shape": "single",
    "trig": 3,
    "cshape": "crossHero"
  },
  "enemy_ropedancer": {
    "charge": "Loop Step",
    "move": "diagCW",
    "shape": "fan",
    "trig": 2,
    "cmove": "diagCW",
    "csteps": 2,
    "cshape": "single"
  },
  "enemy_splinterback": {
    "charge": "Plank Rush",
    "move": "toward",
    "shape": "single",
    "trig": 4,
    "cmove": "toward",
    "csteps": 2,
    "cshape": "single",
    "aligned": true
  },
  "enemy_cargomaw": {
    "charge": "Cargo Snap",
    "move": "none",
    "shape": "single",
    "trig": 1,
    "cshape": "crossSelf"
  },
  "enemy_drownedherald": {
    "charge": "Call of Low Tide",
    "move": "away",
    "shape": "single",
    "trig": 3,
    "debuff": "conf",
    "cshape": "crossHero"
  },
  "enemy_pearlsentinel": {
    "charge": "Pearl Turn",
    "move": "none",
    "shape": "crossSelf",
    "trig": 2,
    "shield": true,
    "cshape": "crossSelf"
  },
  "enemy_wakestalker": {
    "charge": "Old Wake",
    "move": "shadow",
    "shape": "single",
    "trig": 4,
    "hist": true,
    "cshape": "hist1"
  },
  "enemy_tempestray": {
    "charge": "Storm Lane",
    "move": "strafe",
    "shape": "line2",
    "trig": 4,
    "cshape": "line3",
    "aligned": true
  },
  "enemy_grudgesailor": {
    "charge": "Heavy Footing",
    "move": "none",
    "shape": "single",
    "trig": 2,
    "debuff": "spd",
    "cshape": "markedHero"
  },
  "enemy_blacktideoracle": {
    "charge": "Alternating Tide",
    "move": "none",
    "shape": "single",
    "trig": 3,
    "cshape": "altTide"
  },
  "enemy_abysscourier": {
    "charge": "Delivery Run",
    "move": "toward",
    "msteps": 2,
    "shape": "single",
    "trig": 3,
    "cmove": "toward",
    "csteps": 2,
    "cshape": "single"
  },
  "enemy_fleetdevourer": {
    "charge": "Cargo Sweep",
    "move": "none",
    "shape": "single",
    "trig": 3,
    "cshape": "plusHero"
  },
  "enemy_rusthookhermit": {
    "charge": "Shell Reversal",
    "move": "away",
    "shape": "single",
    "trig": 3,
    "shield": true,
    "cancel": true,
    "cmove": "toward",
    "csteps": 1,
    "cshape": "single"
  },
  "enemy_tideledger": {
    "charge": "Recorded Entry",
    "move": "away",
    "shape": "single",
    "trig": 3,
    "hist": true,
    "cancel": true,
    "cshape": "hist2"
  },
  "enemy_shellbastion": {
    "charge": "Bastion Wheel",
    "move": "none",
    "shape": "crossSelf",
    "trig": 3,
    "shield": true,
    "cancel": true,
    "cshape": "diagSelf"
  },
  "enemy_bellkeepereel": {
    "charge": "Bell Circuit",
    "move": "lateral",
    "shape": "line2",
    "trig": 3,
    "debuff": "conf",
    "cancel": true,
    "cshape": "line3"
  },
  "enemy_brinealchemist": {
    "charge": "Brine Partition",
    "move": "none",
    "shape": "single",
    "trig": 3,
    "prop": "brine",
    "propTurns": 1,
    "debuff": "agi",
    "cancel": true,
    "cshape": "markedPair"
  },
  "enemy_reefexecutioner": {
    "charge": "Reef Return",
    "move": "lateral",
    "shape": "fan",
    "trig": 3,
    "cancel": true,
    "cmove": "toward",
    "csteps": 2,
    "cshape": "fan"
  },
  "enemy_anchorgolem": {
    "charge": "Anchor Recall",
    "move": "none",
    "shape": "single",
    "trig": 3,
    "control": true,
    "cancel": true,
    "cshape": "line3Hero",
    "attackAfter": true
  },
  "enemy_dreadhelmsman": {
    "charge": "Wheel Turn",
    "move": "diagCW",
    "shape": "single",
    "trig": 3,
    "cancel": true,
    "cmove": "diagCW",
    "csteps": 2,
    "cshape": "fan"
  },
  "enemy_admiraldrowned": {
    "charge": "Command Rotation",
    "move": "toward",
    "shape": "fan",
    "trig": 4,
    "shield": true,
    "cancel": true,
    "cmove": "toward",
    "csteps": 1,
    "cshape": "fan"
  }
};
