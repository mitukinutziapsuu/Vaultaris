/* Decorative sea objects and the friendly Octopus encounters. */
globalThis.VaultarisSeaScenery=(()=>{
  const observations=[
    ['Tiny fish hide in the branches','The tips are pink in the sunlight','A crab has claimed the lower branches','The coral grows in tight clusters','A small opening shelters the young fish','The reef bends gently with the current'],
    ['The arch has been worn smooth','The opening frames the horizon','A narrow crack runs through the stone','The top catches the spray','The water echoes beneath it','Small shells cling to its base'],
    ['Pale sand rises above the tide','Footprints disappear at the waterline','The wind has gathered a ridge of sand','A few shells lie along the edge','The center stays dry for now','The bank curves around the lagoon'],
    ['A shallow pool reflects the sky','Small ripples cross the clear water','A tiny fish circles the rim','The bottom is scattered with shells','The tide left a quiet pool here','A green film grows on the stone'],
    ['Pearls glimmer beneath the surface','A shell has settled between the branches','The reef has a pale silver edge','Small fish pass through the gaps','The pearls catch the afternoon light','The coral has grown around an old shell'],
    ['The sea fan spreads into the current','Its thin branches sway together','A small fish shelters behind the fan','The tips are bright orange','The fan has grown toward the light','The current passes through the branches'],
    ['Dark basalt rises above the surf','Salt has gathered in the cracks','The pillar has a flat weathered crown','Spray breaks against its base','A narrow seam runs down the stone','The rock is darker where it stays wet'],
    ['The wood is bleached almost white','A knot protrudes from the trunk','The grain follows a long curve','Salt has settled in the grooves','The driftwood rests against a stone','A small branch has survived the journey'],
    ['The anemone closes in the spray','Its bright tentacles sway slowly','A little fish shelters among the tips','The base grips the rock firmly','The outer tentacles curl inward','The center is a darker shade of violet'],
    ['The lagoon is sheltered from the surf','The clear water reveals a sandy bottom','A thin ring of rock breaks the waves','The surface holds a quiet reflection','A few small fish cross the shallows','The water is warmer near the sand'],
    ['A broken mast rises from the wreck','A length of rope still hangs from it','The wood is split along the grain','The brass fitting has turned green','The mast leans toward the sea','The rope moves with each gust'],
    ['Empty shells collect in the shallows','The shells click together in the surf','A pink shell rests on the pile','The tide has sorted the smaller shells','A spiral shell lies half buried','The edges have been polished smooth']
  ];
  const extra=[
    'A tiny crab guards a fork in the coral|A pale branch has grown into a loop|A violet polyp closes against the spray|The tallest branch leans east|A school of silver fish passes through|The coral has grown over an old shell|A broken tip is already growing back|Orange polyps cling to the shaded side|A shrimp rests beneath a branch|The reef has a deep blue edge|A snail traces a slow path upward|The lower branches shelter a striped fish|Pink tips stand above the water|A narrow gap leads into the garden|The current rocks the soft coral|A little pearl sits in a branch|The coral casts a branching shadow|A shell is wedged in the fork',
    'The arch has a second opening near its base|A seam runs across the crown|Salt whitens the windward face|A crab slips into a crack|The arch casts a crescent shadow|Spray strikes the underside|A flat ledge shelters a shell|The stone rings softly under the surf|Pink algae coats the shaded wall|A narrow crack splits one pillar|The water beneath looks darker|A pebble rests in the archway|The rock curves sharply at the top|A wet line marks yesterday’s tide|The opening frames a distant island|A tiny fish shelters behind the pillar|The outer edge has worn smooth|The arch stands higher than the nearby reef',
    'The sand shifts under a shallow ripple|A trail of shell fragments runs north|A crab has dug a little doorway|The bank narrows at its far end|A dark pebble interrupts the pale sand|The dry crest is warm|A curl of seaweed marks the tide line|The wind has made fine ridges|A footprint fills slowly with water|A smooth stone protrudes from the bank|The sandbar bends around a rock|A small hollow holds rainwater|A white shell lies on its side|The wet sand gleams violet|A shallow channel cuts across the bank|The edge crumbles into clear water|A line of bubbles follows the shore|The bank widens behind the reef',
    'A tiny shrimp flicks beneath the surface|The pool has a rim of dark stone|A pale shell lies at the bottom|A bubble clings to the rock|The water reflects a patch of sky|A little fish circles the same stone|The rim is slick with green algae|A starfish rests in the shallows|The pool warms in the sun|A narrow crack feeds the pool|A snail climbs the wet rim|A grain of sand stirs in the current|The bottom slopes toward the center|A ripple distorts the moonlight|A few droplets spill over the edge|A shell glints beneath the surface|The water is clearer near the rim|A small wave refills the pool',
    'One pearl has a faint violet sheen|A shell closes beside the reef|The pearls lie among dark branches|A fish flashes past the pale stones|A cluster grows in the sheltered lee|The reef curves around a hollow|A small crab climbs a pearl shell|The current makes the pearls shimmer|A broken shell reveals its silver lining|The pale reef rises in tiers|A tiny fish rests in the shadow|The outer branches catch the light|A pearl is half buried in sand|The shells overlap like roof tiles|A dark seam cuts through the reef|A glimmer appears below the surface|A narrow gap shelters a shrimp|The reef slopes into deeper water',
    'The fan tilts toward the current|One branch has a tiny fork|A shrimp hides behind the fan|The tips are bright coral red|The base grips a wet rock|A striped fish passes through the branches|The fan folds under a strong wave|A pale shell rests at its foot|Its outer edge is almost transparent|A crab climbs the sturdy base|The fan sways in slow unison|A small branch points toward the light|The shaded branches are violet|A snail hangs from the lower stem|The fan catches drifting grains of sand|Its shadow ripples across the stone|The stem forks near the base|A tiny fish pauses behind the fan',
    'The pillar has a flat weathered crown|Salt fills a narrow crack|Spray breaks against the base|The rock is dark where it stays wet|A thin seam runs up the face|A shell rests on a small ledge|The pillar casts a long shadow|The top catches the last light|A crab shelters behind the stone|A pale band circles the pillar|The windward edge is rough|The base disappears beneath foam|A little algae grows in a fissure|The pillar rises above the coral|Water drips from a shallow groove|A chip lies beside the base|The rock has a cold wet sheen|The crown is tilted toward the sea',
    'A knot protrudes from the trunk|The grain follows a long curve|Salt has settled in the grooves|A small branch survived the journey|The wood is bleached almost white|A rope mark circles the thick end|A crab hides beneath the trunk|One end is worn smooth|The branch is darker where it stays wet|A narrow split follows the grain|A shell clings to the underside|The wood rests across two stones|A splinter points toward the water|The tide has polished the knots|A strand of kelp catches on the bark|The trunk rocks in the surf|A pale fork rises from the sand|The wood has a hollow center',
    'The outer tentacles curl inward|A little fish shelters among the tips|The base grips the rock firmly|The center is a darker violet|Bright tips sway with the current|The anemone closes against the spray|A shrimp rests near the center|The tentacles open as the wave passes|A pale rim circles the base|The tips glow in the moonlight|A crab avoids the moving fronds|The anemone grows in a shallow crack|Its branches crowd together|A small wave presses the fronds flat|A bright orange tip rises above the rest|The base is sheltered by a stone|A fish darts between the fronds|The center closes when touched by spray',
    'A thin ring of rock breaks the waves|The sandy bottom is clearly visible|A few fish cross the shallows|The lagoon shelters calm water|The surface holds a quiet reflection|The water is warmer near the sand|A narrow opening leads to the sea|A ripple spreads from the edge|The lagoon has a pale sandy shelf|A shell glints beneath the surface|The rocks keep the rough surf out|A shrimp crosses the shallow floor|The water darkens near the center|A sandbar curves around the pool|A crab follows the sheltered rim|The lagoon catches the purple sky|Small waves slip through the gap|A fish rests near the bottom',
    'A length of rope still hangs from the mast|The wood is split along the grain|The brass fitting has turned green|The mast leans toward the sea|A loose rope moves with each gust|A knot has hardened with salt|A splintered end rises above the surf|A rusted fitting hangs at an angle|The mast casts a narrow shadow|A crab shelters beneath the beam|A torn rope brushes the water|The wood is darker near the base|A brass ring catches the light|The beam is wedged between rocks|A small plank lies beside the mast|The top has broken into sharp points|Salt crusts the old rope|The mast creaks with the current',
    'A pink shell rests on the pile|The shells click together in the surf|A spiral shell lies half buried|The edges have been polished smooth|A crab tests an empty shell|A pale shell faces the water|The tide sorted the smaller shells|A broken shell reveals a silver lining|A violet shell rests in the shade|The pile shifts under a small wave|A narrow shell points toward the sea|A snail trail crosses the sand|The largest shell shelters a shrimp|A cluster sits in a shallow hollow|A white shell catches the moonlight|A shell fragment glints in the sand|The pile grows thicker near the rock|A smooth spiral stands out from the rest'
  ];
  const alternatives={
    6:['The crown slopes slightly west'],
    7:['A pale splinter catches the light','The trunk has a twisted grain','A small hollow holds seawater','A dark knot resembles an eye'],
    8:['A short frond grows beside the base','A striped fish peeks through the fronds','A violet rim circles the anemone'],
    9:['A gap in the rocks admits the tide','The lagoon reflects the violet sky','A warm current crosses the shallows'],
    10:['A deep split runs down the beam','Green patina coats the old fitting','The mast tilts toward open water'],
    11:['A rose-colored shell sits on top','The shells rattle in the wash','A spiral shell peeks from the sand','The rim is smooth from the surf']
  };
  const descriptions=observations.map((row,i)=>{
    const seen=new Set(),spares=[...(alternatives[i]||[])];
    return [...row,...extra[i].split('|')].map(s=>{
      if(seen.has(s))s=spares.shift();
      seen.add(s);return s+'.';
    });
  });
  const greetings=[
    'The sea tastes different after rain.','I prefer the small waves. They are easier to count.',
    'A good current can take you home.','The fish never ask me for directions anymore.',
    'I know a quiet reef just beyond those rocks.','The tide is late today. It does that.',
    'Do you see the little shells? They travel a long way.','The deep water is colder than it looks.',
    'I once followed a crab for an entire afternoon.','The waves are louder near the stone arches.',
    'I can hear a storm before I can see it.','The coral grows slowly. I try to be patient.',
    'The gulls are arguing about lunch again.','Some islands vanish at high tide.',
    'The water is gentle here. Usually.','I like the color of the sea at dawn.',
    'The reef has more little doors than you would think.','I have counted these waves twice.',
    'The sand moves while everyone sleeps.','There is a warm current under this lagoon.',
    'I used to be afraid of the deep.','The sea keeps many things safe.',
    'A friend makes the long crossings shorter.','Take care around the sharp coral, little friend.'
  ];
  const textures=new Map(),frames=new Map();
  function texture(path){if(!textures.has(path))textures.set(path,PIXI.Texture.from(path));return textures.get(path);}
  function update(scene){
    const gv=scene.getGame().getVariables(),sv=scene.getVariables(),map=gv.get('AdvMapId').getAsString();
    const floor=Number((map.match(/^waterdeck_(\d+)$/)||[])[1]),layer=scene.getLayer('').getRendererObject();
    let st=scene.__seaScenery;
    if(!(floor>=21&&floor<=30)||!sv.get('AdvMapLoaded').getAsBoolean()||sv.get('AdvLoadedMapId').getAsString()!==map){
      if(st){st.root.visible=false;if(st.mount)st.mount.visible=false;}return;
    }
      if(!st){const root=new PIXI.Container();root.zIndex=3;layer.addChild(root);st=scene.__seaScenery={root,map:'',sprites:[],pops:[]};}
    st.root.visible=true;
    const ts=sv.get('AdvTile').getAsNumber()||96,w=Math.round(sv.get('AdvMapW').getAsNumber()),h=Math.round(sv.get('AdvMapH').getAsNumber());
    if(!w||!h)return;
    if(st.map!==map){
      for(const child of st.root.removeChildren())child.destroy({children:true});
      if(st.mount)st.mount.destroy();
      st.map=map;st.pops=[];st.sprites=[];st.mount=null;st.tip=null;
      const grid=st.grid=VaultarisSeaArc.build(w,h,900+floor*31,5,35,36,4);
      let seed=floor*491;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
      const path=[];
      for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){
        if(grid[y][x]==='G'){
          const sand=new PIXI.Sprite(texture('assets/SeaArc/sand.png'));
          sand.position.set(x*ts,y*ts);sand.width=ts;sand.height=ts;sand.zIndex=0;st.root.addChild(sand);
        }
        if(grid[y][x]==='B')path.push([x,y]);
        if(grid[y][x]!=='G'||Math.max(Math.abs(x-5),Math.abs(y-35))<3||Math.max(Math.abs(x-36),Math.abs(y-4))<3||rand()>.24)continue;
        const k=Math.floor(rand()*12),sp=new PIXI.Sprite(texture('assets/SeaArc/prop-'+k+'.png'));
        sp.anchor.set(.5,1);sp.position.set((x+.5)*ts,(y+1)*ts);sp.width=ts*1.1;sp.height=ts*1.1;
        sp.zIndex=10;st.root.addChild(sp);st.sprites.push({sp,x,y,k,variant:Math.floor(rand()*24)});
      }
      if(floor>=22&&floor<=29){
        const count=3+Math.floor(rand()*3),used=[];
        const candidates=path.slice();
        for(let i=candidates.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[candidates[i],candidates[j]]=[candidates[j],candidates[i]];}
        for(const [x,y] of candidates){
          if(used.length>=count)break;
          const adj=[[1,0],[-1,0],[0,1],[0,-1]].find(([dx,dy])=>grid[y+dy]?.[x+dx]==='V');
          if(!adj||used.some(p=>Math.hypot(p[0]-x,p[1]-y)<6))continue;
          used.push([x,y]);const xx=x+adj[0],yy=y+adj[1];
          const atlas=texture('assets/EnemyBehaviorArt/sea_octopus.png');
          const sp=new PIXI.Sprite();sp.anchor.set(.5,1);sp.position.set((xx+.5)*ts,(yy+1)*ts);
          const bubble=new PIXI.Text(greetings[Math.floor(rand()*greetings.length)],{fontFamily:'VaultarisPixel, Georgia',fontSize:18,fill:0xffe7b1,stroke:0x13232b,strokeThickness:4,wordWrap:true,wordWrapWidth:220});
          bubble.anchor.set(.5,1);bubble.position.set((xx+.5)*ts,(yy-1)*ts);bubble.zIndex=22;
          sp.zIndex=20;st.root.addChild(sp,bubble);st.pops.push({sp,bubble,x:xx,y:yy,phase:rand()*6,progress:0,awake:false});
        }
      }
      st.mount=new PIXI.Sprite();st.mount.anchor.set(.5,.43);layer.addChild(st.mount);
      st.tip=new PIXI.Text('',{fontFamily:'VaultarisPixel, Georgia',fontSize:20,fill:0xffe4aa,stroke:0x13232b,strokeThickness:4,wordWrap:true,wordWrapWidth:250});
      st.tip.zIndex=30;st.root.addChild(st.tip);st.root.sortableChildren=true;
    }
    const x=sv.get('AdvGX').getAsNumber(),y=sv.get('AdvGY').getAsNumber(),now=performance.now()/1000;
    const grid=st.grid;
    st.mount.visible=grid[y]?.[x]==='B';
    if(st.mount.visible){
      const dir=({Up:'up',Down:'down',Left:'left',Right:'right'})[sv.get('AdvDir').getAsString()]||'down';
      const row=({down:0,up:1,left:2,right:3})[dir],frame=Math.floor(now*8)%4;
      const tx=texture('assets/SeaArc/animation/tent-'+String(row*4+frame).padStart(2,'0')+'.png');
      if(tx.valid)st.mount.texture=tx;
      const hero=scene.getObjects('Adventurer')[0];
      const cx=hero?hero.getX()+hero.getWidth()/2:(x+.5)*ts,foot=hero?hero.getY()+hero.getHeight():(y+1)*ts;
      st.mount.width=ts*1.65;st.mount.height=ts*1.65;
      st.mount.zIndex=(hero?.getZOrder()??5)-.1;
      st.mount.position.set(cx,foot+Math.sin(now*4)*ts*.025);
    }
    for(const p of st.sprites){
      const t=now+p.x*.71+p.y*.39;
      if([0,5,8].includes(p.k))p.sp.rotation=Math.sin(t*1.8)*.045;
      else if(p.k===7||p.k===10)p.sp.rotation=Math.sin(t*1.1)*.018;
    }
    for(const p of st.pops){
      const dist=Math.max(Math.abs(p.x-x),Math.abs(p.y-y));
      if(dist<=3||dist>10)p.awake=false;
      else if(dist<=9)p.awake=true;
      const dt=Math.min(.05,scene.getElapsedTime()/1000);
      p.progress=Math.max(0,Math.min(1,p.progress+(p.awake?1:-1)*dt*2.4));
      p.sp.visible=p.progress>0;p.bubble.visible=p.progress>.92&&dist<=7;
      if(p.sp.visible){
        let tx=frames.get('pop');
        if(!tx){tx=Array.from({length:8},(_,i)=>texture('assets/SeaArc/animation/pop-'+i+'.png'));frames.set('pop',tx);}
        // Approach and retreat follow the same eight authored frames in reverse.
        const idle=Math.floor(now*2+p.phase)%2?4:3;
        const f=p.awake?(p.progress>=1?idle:Math.min(3,Math.floor(p.progress*4))):
          Math.min(7,4+Math.floor((1-p.progress)*4));
        const img=tx[f];
        if(img.valid)p.sp.texture=img;
        p.sp.anchor.set(.5,.88);p.sp.width=ts*1.8;p.sp.height=ts*1.8;p.sp.alpha=1;
      }
    }
    st.tip.visible=false;
    const input=scene.getGame().getInputManager(),p=scene.getLayer('').convertCoords(input.getMouseX(),input.getMouseY());
    const pressed=input.isMouseButtonPressed(gdjs.InputManager.MOUSE_LEFT_BUTTON??0);
    const justPressed=pressed&&!st.pressed;st.pressed=pressed;
    const visitor=st.pops.find(o=>o.progress>.92&&Math.max(Math.abs(o.x-x),Math.abs(o.y-y))<=7&&
      Math.abs(p[0]-(o.x+.5)*ts)<ts*.9&&Math.abs(p[1]-(o.y+.5)*ts)<ts*1.1);
    if(visitor&&justPressed&&!VaultarisSeaStory.active){
      VaultarisSeaStory.talk(scene,visitor.bubble.text);return;
    }
    const hit=st.sprites.find(o=>Math.abs(p[0]-(o.x+.5)*ts)<ts*.55&&Math.abs(p[1]-(o.y+.5)*ts)<ts*.55);
    if(hit){st.tip.text=VaultarisSeaArc.props[hit.k]+'\n'+descriptions[hit.k][hit.variant];st.tip.position.set((hit.x+.6)*ts,(hit.y-1)*ts);st.tip.visible=true;}
  }
  return {update,descriptions,greetings};
})();
