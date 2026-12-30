// Geometry and decisions specific to the ten sea encounters.
globalThis.VaultarisSeaBossRules=(()=>{
  // Power, first routine, second routine, movement, special response.
  const specs={
    octopus:['spiral','fan','fork','orbit','still'],
    cathedral:['window','arch','cross2','anchor','near'],
    admiral:['sail','lunge','ink','flank','edge'],
    bellhermit:['bellwave','single','ring1','shelter','blocked'],
    diver:['pressure','double','push','sink','retreat'],
    voltqueen:['voltage','zig','fork','orbitReverse','adjacent'],
    leviathan:['fault','single','fan','heavy','guard'],
    goldangler:['lure','line','targetCross','bait','still'],
    abysswhale:['breath','double','ring2','rush','evaded'],
    octopusfinal:['parting','fan','crossHero','gentle','still']
  };
  const describe={
    spiral:'A delayed spiral curls outward from the Octopus in four directions.',
    window:'Marks the player and four diagonal neighbors for the next turn.',
    sail:'Marks a widening three-row wedge in front of the Admiral.',
    bellwave:'Marks the surrounding two-tile square, excluding the center.',
    pressure:'Marks the player’s row and column within two cells of the player.',
    voltage:'Marks the player and four diagonal neighbors.',
    fault:'Marks two parallel forward lines, each up to three tiles.',
    lure:'Marks the perimeter of a two-tile square around the player.',
    breath:'Marks three forward rows that widen with distance.',
    parting:'Marks the player and the four diagonal neighbors for the next turn.',
    arch:'Strikes a forward arch, leaving the central forward tile open.',
    lunge:'Strikes the first two clear forward cells.',
    zig:'Strikes a forward diagonal zigzag.',
    fork:'Strikes the two forward diagonals and the tile two steps forward.',
    fan:'Strikes the forward cell and its two side neighbors.',
    cross2:'Strikes up to two cells in each cardinal direction.',
    single:'Strikes the forward cell.',
    ink:'Strikes the player cell and the cells immediately left and right.',
    push:'Strikes the forward cell and pushes a hit player one legal cell.',
    double:'Strikes two parallel forward lanes up to three cells long.',
    line:'Strikes up to three clear cells forward.',
    targetCross:'Strikes the player cell and its four cardinal neighbors.',
    ring1:'Strikes the eight cells surrounding the boss.',
    ring2:'Strikes the square perimeter two cells from the boss.',
    crossHero:'Strikes the four cardinal neighbors of the player.'
  };
  const moves={
    orbit:'Steps to a legal side cell, favoring a clockwise orbit.',
    anchor:'Steps toward the player on alternate movement turns.',
    flank:'Alternates the preferred side when stepping around the player.',
    shelter:'Steps away from the player when a clear cell is available.',
    sink:'Retreats one legal cell away from the player.',
    orbitReverse:'Steps to the opposite side of the player from the usual orbit.',
    heavy:'Steps one clear cell toward the player.',
    bait:'Prefers a retreating cell, then a side cell.',
    rush:'Advances up to two clear cells toward the player.',
    gentle:'On alternate movement turns, steps away or to a clear side cell.'
  };
  const conditions={
    still:'after the player stays on one cell for three planning turns',
    near:'when the player is adjacent',edge:'when the player reaches a board edge',
    blocked:'after the player defends an attack',retreat:'after the player increases distance twice in succession',
    adjacent:'when the player is one cell away',guard:'after the player defends two attacks in succession',
    evaded:'after two consecutive attacks miss'
  };
  function cells(shape,x,y,c){
    const {hx,hy,fx,fy,blocked}=c, out=[],seen=new Set();
    const add=(a,b)=>{const k=a+','+b;if(!blocked(a,b)&&!seen.has(k)){seen.add(k);out.push({X:a,Y:b});}};
    const forward=(d,side=0)=>add(x+fx*d-fy*side,y+fy*d+fx*side);
    if(shape==='spiral'){
      for(const [a,b] of [[1,0],[0,1],[-1,0],[0,-1]])for(let d=1;d<=3;d++)
        add(x+a*d-b*Math.floor(d/2),y+b*d+a*Math.floor(d/2));
    }else if(shape==='arch'){forward(2,-1);forward(2,1);forward(3,0);}
    else if(shape==='lunge'){forward(1);forward(2);}
    else if(shape==='zig'){forward(1,-1);forward(2,0);forward(3,1);}
    else if(shape==='fork'){forward(1,-1);forward(1,1);forward(2);}
    else return null;
    return out;
  }
  function movement(mode,c){
    const {ex,ey,hx,hy,fx,fy,blocked,turn}=c, stay=[ex,ey];
    if(mode==='anchor'&&c.turn%2===0)return stay;
    if(mode==='gentle'&&c.turn%2===0)return stay;
    let dirs=mode==='orbit'?[[-fy,fx],[fy,-fx]]:
      mode==='orbitReverse'?[[fy,-fx],[-fy,fx]]:
      mode==='flank'?[[turn%2?fy:-fy,turn%2?-fx:fx],[fx,fy]]:
      mode==='shelter'?[[-fx,-fy],[fy,-fx]]:
      mode==='sink'||mode==='retreat'?[[-fx,-fy],[-fy,fx]]:
      mode==='bait'||mode==='gentle'?[[-fx,-fy],[fy,-fx]]:
      [[fx,fy],[fy,-fx],[-fy,fx]];
    for(const [dx,dy] of dirs){
      let x=ex,y=ey;
      for(let i=0;i<(mode==='rush'?2:1);i++){
        const a=x+dx,b=y+dy;if(blocked(a,b)||(a===hx&&b===hy))break;x=a;y=b;
      }
      if(x!==ex||y!==ey)return [x,y];
    }
    return stay;
  }
  function special(mode,c){
    const {still,ret,dist,cols,rows,guarded,evades,defends}=c;
    return ({still:still>=3,near:dist<=1,edge:c.hx===0||c.hy===0||c.hx===cols-1||c.hy===rows-1,
      blocked:defends>=1,retreat:ret>=2,adjacent:dist===1,guard:defends>=2,evaded:evades>=2})[mode]||false;
  }
  function mechanics(style,detect){
    const spec=specs[style];if(!spec)return null;
    const [power,a,b,move,condition]=spec;
    const response={octopus:'targetX',cathedral:'cross2',admiral:'sail',bellhermit:'bellwave',
      diver:'pressure',voltqueen:'voltage',leviathan:'fault',goldangler:'lure',
      abysswhale:'breath',octopusfinal:'parting'}[style];
    return [describe[power]||power,describe[a]||a,describe[b]||b,moves[move],
      'Once per encounter, '+conditions[condition]+', it uses its special response. '+(describe[response]||'Targets the player and four diagonal neighbors.')+' '+
        (['cathedral','admiral','leviathan'].includes(style)?'It strikes immediately.':'It marks its response for the next turn.'),
      'Detects the player within '+detect+' tiles.'];
  }
  return {specs,describe,cells,movement,special,mechanics};
})();
