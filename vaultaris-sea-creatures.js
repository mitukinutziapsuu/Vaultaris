// Attack footprints use [forward, right] offsets from the named anchor.
// The same footprints drive planning, telegraphs, and Almanac mechanics.
globalThis.VaultarisSeaCreatures=(()=>{
  const rows=[
    ['Shell Snap','Borrowed Shell',[[1,0],[1,1]],'e',[[1,-1],[1,0],[1,1],[2,0]]],
    ['Ribbon Lash','Split Current',[[1,-1],[2,0]],'e',[[1,-1],[2,-1],[2,0],[3,0],[3,1]]],
    ['Bell Bloom','Glass Fringe',[[1,0],[-1,0],[0,1],[0,-1]],'h',[[0,0],[1,0],[-1,0],[0,1],[0,-1]]],
    ['Saw Return','Serrated Bite',[[1,0],[2,0]],'e',[[1,-1],[2,0],[3,1]]],
    ['Coral Crown','Fan Rake',[[1,-1],[1,0],[1,1]],'e',[[1,-2],[1,-1],[1,0],[1,1],[1,2]]],
    ['Spring Claw','Shrimp Jab',[[1,0]],'e',[[1,-1],[1,1],[2,0]]],
    ['Anchor Drop','Slow Grind',[[1,0],[0,1]],'h',[[0,0],[0,-1],[0,1],[1,0]]],
    ['Lantern Blink','Hook Flash',[[1,0],[2,0]],'h',[[0,0],[1,-1],[1,1]]],
    ['Kelp Unfurl','Leaf Edge',[[1,-1],[1,1]],'e',[[1,-2],[1,2],[2,-1],[2,1]]],
    ['Urchin Bloom','Needle Ring',[[1,-1],[1,1],[-1,-1],[-1,1]],'e',[[2,-1],[2,1],[-2,-1],[-2,1],[0,-2],[0,2]]],
    ['Fin Break','Flying Cut',[[1,0],[1,-1]],'e',[[1,-1],[2,-1],[3,0],[2,1]]],
    ['Porous Collapse','Stone Palm',[[1,0],[1,-1],[1,1]],'h',[[0,0],[-1,0],[1,0],[0,-1],[0,1],[1,1]]],
    ['Blue Ring','Ring Jab',[[1,0]],'h',[[0,0],[1,-1],[-1,1]]],
    ['Sand Veil','Ray Wing',[[1,-1],[1,0],[1,1]],'e',[[1,-2],[2,-1],[3,0],[2,1],[1,2]]],
    ['Vent Burst','Pincer Cross',[[1,0],[0,-1],[0,1]],'h',[[0,0],[0,-1],[0,1],[-1,0]]],
    ['Shell Rebound','Beetle Headbutt',[[1,0],[2,0]],'e',[[1,0],[2,-1],[2,1],[3,0]]],
    ['Duelist’s Feint','Point Thrust',[[1,0],[2,0]],'e',[[1,1],[2,0],[3,0],[3,-1]]],
    ['Pearl Clamp','Oyster Edge',[[1,-1],[1,1]],'h',[[0,0],[1,-1],[1,1],[-1,0]]],
    ['Ghost Grasp','Pale Arms',[[1,-1],[1,1],[-1,-1],[-1,1]],'h',[[0,-1],[0,1],[1,0],[-1,0]]],
    ['Wreck Signal','Lantern Swing',[[1,0],[2,0],[2,1]],'h',[[0,0],[0,-1],[1,1]]],
    ['Manta Wake','Wing Brush',[[1,-1],[1,1],[2,0]],'e',[[1,-2],[2,-1],[3,0],[2,1],[1,2]]],
    ['Antler Reef','Coral Prong',[[1,-1],[1,1],[2,0]],'e',[[1,-2],[2,-1],[3,0],[2,1],[1,2]]],
    ['Barnacle Roll','Ball Bump',[[1,0],[-1,0]],'e',[[1,-1],[1,1],[2,-1],[2,1],[3,0]]],
    ['Serpent Coil','Scale Sweep',[[1,0],[2,1]],'h',[[0,0],[1,0],[1,-1],[-1,1]]],
    ['Tidal Shell','Turtle Edge',[[1,-1],[1,0],[1,1]],'e',[[1,-2],[2,-2],[1,2],[2,2],[3,0]]],
    ['Crystal Fracture','Salt Knuckle',[[1,0],[0,-1],[0,1]],'h',[[0,0],[1,-1],[1,1],[-1,-1],[-1,1]]],
    ['Lionfish Fan','Spine Flick',[[1,-1],[1,0],[1,1]],'e',[[1,-2],[2,-2],[2,0],[2,2],[1,2]]],
    ['Abyss Bite','Shark Snap',[[1,0]],'e',[[1,-1],[1,0],[1,1],[2,0],[3,0]]],
    ['Comb Flash','Jelly Fringe',[[1,-1],[-1,1]],'h',[[0,-1],[0,1],[1,-1],[-1,1]]],
    ['Clam Closure','Shell Edge',[[1,-1],[1,1]],'e',[[1,-2],[1,-1],[1,1],[1,2],[2,0]]]
  ];
  function shape(kind,c){
    const m=/^sea([RPA])(\d+)$/.exec(kind);if(!m)return null;
    const row=rows[+m[2]];if(!row)return [];
    const power=m[1]==='P',alt=m[1]==='A',anchor=power?row[3]:'e';
    const offsets=alt?row[4].map(([f,s])=>[f,-s]):power?row[4]:row[2];
    const {x,y,hx,hy,fx,fy,valid}=c,ax=anchor==='h'?hx:x,ay=anchor==='h'?hy:y;
    return offsets.map(([f,s])=>({X:ax+fx*f-fy*s,Y:ay+fy*f+fx*s})).filter(p=>valid(p.X,p.Y));
  }
  function describe(kind){
    const m=/^sea([RPA])(\d+)$/.exec(kind);if(!m)return null;
    const row=rows[+m[2]];if(!row)return null;
    const power=m[1]==='P',alt=m[1]==='A',anchor=power?row[3]:'e';
    const offsets=alt?row[4].map(([f,s])=>[f,-s]):power?row[4]:row[2];
    return 'cells '+offsets.map(([f,s])=>'('+f+','+s+')').join(', ')+
      ' relative to '+(anchor==='h'?'the player at the tell':'the creature')+
      ', in forward/right coordinates';
  }
  return {rows,shape,describe};
})();
