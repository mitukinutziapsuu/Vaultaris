/* Ocean scenery is visual only. The shared seeded layout owns collision. */
globalThis.VaultarisOceanScene=(()=>{
  const history=VaultarisOctopusDialogue.story;
  const cache=new Map();
  let waterSources=null;
  function approvedWaterSources(){
    if(waterSources)return waterSources;
    if(!VaultarisSeaApprovedArt.ready())return null;
    const tiles=Array.from({length:8},(_,i)=>{
      const t=VaultarisSeaApprovedArt.water(i),c=document.createElement('canvas');
      c.width=48;c.height=48;const ctx=c.getContext('2d');ctx.drawImage(t.baseTexture.resource.source,0,0,48,48);
      const image=ctx.getImageData(0,0,48,48),d=image.data,mean=[0,0,0];let n=0;
      for(let j=0;j<d.length;j+=4)if(d[j+3]){for(let k=0;k<3;k++)mean[k]+=d[j+k];n++;}
      return {c,ctx,image,mean:mean.map(v=>v/Math.max(1,n))};
    });
    const avg=arr=>[0,1,2].map(k=>arr.reduce((s,t)=>s+t.mean[k],0)/arr.length);
    const all=avg(tiles),groups=[avg(tiles.slice(0,4)),avg(tiles.slice(4))];
    waterSources=tiles.map((t,i)=>{
      const d=t.image.data,group=groups[i<4?0:1];
      const shift=t.mean.map((m,k)=>all[k]+(group[k]-all[k])*.4-m);
      for(let j=0;j<d.length;j+=4)for(let k=0;k<3;k++)d[j+k]=Math.round(d[j+k]+shift[k]);
      const inner=new Uint8ClampedArray(d),inset=n=>n<2?4-n:n>45?90-n:n;
      for(let y=0;y<48;y++)for(let x=0;x<48;x++){
        if(x>=2&&x<=45&&y>=2&&y<=45)continue;
        const dst=(y*48+x)*4,src=(inset(y)*48+inset(x))*4;
        for(let k=0;k<4;k++)d[dst+k]=inner[src+k];
      }
      t.ctx.putImageData(t.image,0,0);return t.c;
    });
    return waterSources;
  }

  const patrols=new WeakMap();
  function talkPrompt(st,target,ts){
    if(!st.talk){
      const box=new PIXI.Container(),bg=new PIXI.Graphics();
      const label=new PIXI.Text('Talk',{fontFamily:'VaultarisPixel, Georgia, serif',fontSize:18,
        fill:0xf5e5c3,align:'center'});
      label.anchor.set(.5);box.addChild(bg,label);box.zIndex=20;st.layer.addChild(box);
      st.talk={box,bg,label};
    }
    const {box,bg,label}=st.talk;
    if(target)box.zIndex=target.sp.zIndex+.1;
    box.visible=!!target;
    if(!target)return;
    const w=ts*.68,h=ts*.31;
    bg.clear().lineStyle(Math.max(1,ts*.018),0xb58b50).beginFill(0x142d32,.96)
      .drawRoundedRect(-w/2,-h/2,w,h,ts*.055).endFill();
    label.style.fontSize=ts*.17;label.position.set(0,-ts*.01);
    const sp=target.sp;
    box.position.set(sp.x,sp.y-sp.height*sp.anchor.y-h*.40);
    st.talk.rect={x:box.x-w/2,y:box.y-h/2,w,h};
  }
  // Home cells remain the persistent encounter IDs even while a creature swims.
  const habits={
    coralhermit:['guard','near'],ribboneel:['line','line'],glassjelly:['float','near'],sawtoothreeffish:['surge','line'],
    fancoralwalker:['orbit','cone'],armoredshrimp:['spring','near'],anchorsnail:['still','near'],lanternangler:['still','cone'],
    seaweedmimic:['still','near'],spikedurchin:['still','near'],flyingfish:['line','line'],spongegolem:['guard','near'],
    blueringsquid:['orbit','cone'],sandray:['stalk','cone'],ventcrab:['zig','near'],shellbeetle:['guard','near'],
    seahorseduelist:['veer','line'],pearloysterbeast:['still','near'],ghostoctopus:['stalk','near'],wrecklantern:['float','cone'],
    reefmanta:['line','cone'],coralstag:['veer','cone'],barnacleball:['surge','near'],seasnake:['weave','line'],
    tideturtle:['guard','near'],saltcrystalgolem:['still','near'],lionfish:['orbit','cone'],abyssshark:['stalk','line'],
    combjelly:['float','near'],giantclam:['still','near']
  };
  function patrolStep(mode,state,gx,gy,x,y){
    const dx=x-gx,dy=y-gy,axis=Math.abs(dx)>=Math.abs(dy)?[Math.sign(dx)||1,0]:[0,Math.sign(dy)||1];
    const [a,b]=axis,side=state.step%2?1:-1;
    const routes={line:[[1,0],[1,0],[-1,0],[-1,0]],orbit:[[1,0],[0,1],[-1,0],[0,-1]],
      zig:[[1,0],[0,1],[-1,0],[0,-1]],drift:[[0,1],[1,0],[0,-1],[-1,0]],
      float:[[0,1],[0,0],[1,0],[0,-1],[0,0],[-1,0]],
      weave:[[1,0],[0,1],[1,0],[0,-1]],spring:[[-1,0],[0,0],[1,0],[0,0]]};
    if(routes[mode])return routes[mode][state.step%routes[mode].length];
    if(mode==='stalk')return Math.max(Math.abs(dx),Math.abs(dy))>2?axis:[-b*side,a*side];
    if(mode==='veer')return state.step%3===0?axis:[-b*side,a*side];
    if(mode==='surge')return state.step%3===0?[-a,-b]:axis;
    if(mode==='guard')return Math.abs(state.hx-gx)>=Math.abs(state.hy-gy)?
      [Math.sign(state.hx-gx),0]:[0,Math.sign(state.hy-gy)];
    return [0,0];
  }
  function home(v){return [v.has('SeaHomeX')?v.get('SeaHomeX').getAsNumber():v.get('GX').getAsNumber(),
    v.has('SeaHomeY')?v.get('SeaHomeY').getAsNumber():v.get('GY').getAsNumber()];}
  function creatures(scene,x,y,ts,grid){
    const gv=scene.getGame().getVariables(),map=gv.get('AdvMapId').getAsString();
    const defeated=gv.get('DefeatedEnemies'),keys=new Set();
    for(let i=0;i<defeated.getChildrenCount();i++)keys.add(defeated.getChildAt(i).getAsString());
    // A patrol's current cell is transient. Remove by its original placement
    // even if the battle returned while the creature was between cells.
    const objects=scene.getObjects('EnemyBatch4').filter(o=>{
      const v=o.getVariables(),id=v.get('EnemyId').getAsString(),[hx,hy]=home(v);
      if((id.startsWith('enemy_sea_')||id.startsWith('boss_sea_'))&&keys.has(map+'|'+hx+'|'+hy)){
        o.deleteFromScene(scene);return false;
      }
      return true;
    }),used=new Set(objects.map(o=>{
      const v=o.getVariables();return v.get('GX').getAsNumber()+','+v.get('GY').getAsNumber();}));
    for(const o of objects){
      const v=o.getVariables(),id=v.get('EnemyId').getAsString();
      if(!id.startsWith('enemy_sea_')&&!id.startsWith('boss_sea_'))continue;
      let gx=v.get('GX').getAsNumber(),gy=v.get('GY').getAsNumber();
      const boss=id.startsWith('boss_'),hash=[...id].reduce((a,c)=>a+c.charCodeAt(0),0);
      const [motion,sense]=habits[id.slice(10)]||['still','near'];
      let state=patrols.get(o);
      if(!state){
        state={hx:gx,hy:gy,ox:o.getX()-gx*ts,oy:o.getY()-gy*ts,phase:hash%17,next:performance.now()/1000+(hash%17)*.12,step:0,fx:1,fy:0,
          rx:gx,ry:gy,fromX:gx,fromY:gy,movedAt:-100};
        v.get('SeaHomeX').setNumber(gx);v.get('SeaHomeY').setNumber(gy);patrols.set(o,state);
      }
      const t=performance.now()/1000+state.phase;
      if(!boss&&motion!=='still'&&t>=state.next&&!scene.getVariables().get('AdvCombatActive').getAsBoolean()){
        const dir=patrolStep(motion,state,gx,gy,x,y);state.step++;
        state.next=t+({line:1.5,orbit:2,zig:1.8,drift:3,float:3,stalk:1.5,guard:2.5,
          spring:1.4,veer:1.6,surge:1.3,weave:1.8}[motion]||2);
        const nx=gx+dir[0],ny=gy+dir[1],key=nx+','+ny;
        if((dir[0]||dir[1])&&grid[ny]?.[nx]==='B'&&!used.has(key)&&Math.max(Math.abs(nx-state.hx),Math.abs(ny-state.hy))<=2&&!(nx===x&&ny===y)){
          used.delete(gx+','+gy);used.add(key);gx=nx;gy=ny;state.fx=dir[0];state.fy=dir[1];
          state.fromX=state.rx;state.fromY=state.ry;state.movedAt=performance.now()/1000;
          v.get('GX').setNumber(gx);v.get('GY').setNumber(gy);
        }
      }
      const dx=x-gx,dy=y-gy,range=boss?5:3+(hash%2),dot=dx*state.fx+dy*state.fy,
        side=Math.abs(dx*state.fy-dy*state.fx);
      const inside=boss?dx*dx+dy*dy<=range*range:sense==='near'?dx*dx+dy*dy<=range*range:
        sense==='line'?dot>=0&&dot<=range&&side===0:dot>=0&&dot<=range&&side<=Math.max(1,dot);
      v.get('Detected').setBoolean(inside);
      v.get('State').setString(inside?'Alerted':'Neutral');
      const progress=Math.min(1,(performance.now()/1000-state.movedAt)/.45);
      state.rx=state.fromX+(gx-state.fromX)*progress;state.ry=state.fromY+(gy-state.fromY)*progress;
      v.get('SeaRenderX').setNumber(state.rx);v.get('SeaRenderY').setNumber(state.ry);
        v.get('SeaFaceX').setNumber(state.fx);v.get('SeaFaceY').setNumber(state.fy);
      v.get('SeaMoving').setBoolean(progress<1);
      const amp=boss?.025:.08;
      o.setPosition(state.rx*ts+state.ox+Math.sin(t)*ts*amp,state.ry*ts+state.oy+Math.cos(t*1.4)*ts*amp*.5);
    }
  }
  function waterChunk(x0,y0,w,h,seed,floor){
    const key=[x0,y0,w,h,seed,floor,+(!!VaultarisSeaApprovedArt.ready())].join('/');
    if(cache.has(key)){const tx=cache.get(key);cache.delete(key);cache.set(key,tx);return tx;}
    const c=document.createElement('canvas');c.width=w*48;c.height=h*48;
    const ctx=c.getContext('2d');ctx.imageSmoothingEnabled=false;
    const sources=approvedWaterSources();
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const v=VaultarisSeaArc.waterVariant(floor,x+x0,y+y0,seed);
      const tx=sources?null:VaultarisOceanArt.water(v<4?v%3:3+v%2);
      ctx.drawImage(sources?sources[v]:tx.baseTexture.resource.source,x*48,y*48);
    }
    const tx=PIXI.Texture.from(c);tx.baseTexture.scaleMode=PIXI.SCALE_MODES.NEAREST;
    cache.set(key,tx);
    if(cache.size>128){const oldest=cache.keys().next().value;cache.get(oldest).destroy(true);cache.delete(oldest);}
    return tx;
  }
  function update(scene){
    const g=scene.getGame().getVariables(),v=scene.getVariables(),map=g.get('AdvMapId').getAsString();
    const floor=Number((map.match(/^waterdeck_(\d+)$/)||[])[1]),layer=scene.getLayer('').getRendererObject();
    let st=scene.__ocean;
    if(!Number.isInteger(floor)||floor<21||floor>30||!v.get('AdvMapLoaded').getAsBoolean()||v.get('AdvLoadedMapId').getAsString()!==map){
      if(st?.talk)st.talk.box.visible=false;if(st){st.root.visible=false;st.front.visible=false;st.mount.visible=false;st.spray.visible=false;
        for(const d of st.depth||[])d.sp.visible=false;}return;
    }
    const ts=v.get('AdvTile').getAsNumber()||96,w=v.get('AdvMapW').getAsNumber(),h=v.get('AdvMapH').getAsNumber();
    if(!w||!h)return;
    if(!st){
      const root=new PIXI.Container(),front=new PIXI.Container(),mount=new PIXI.Sprite(),spray=new PIXI.Sprite();root.zIndex=1;root.sortableChildren=true;
      layer.addChild(root,front,mount,spray);st=scene.__ocean={root,front,mount,spray,layer,depth:[],map:'',pops:[],marks:[],arches:[],foam:[]};
    }
    const artReady=VaultarisSeaApprovedArt.ready();
    if(artReady&&!st.artReady){st.artReady=true;st.map='';}
    st.root.visible=true;st.front.visible=true;
    if(st.map!==map){
      for(const d of st.depth){d.sp.parent?.removeChild(d.sp);d.sp.destroy();}
      st.depth=[];
      if(st.talk){st.talk.box.parent?.removeChild(st.talk.box);st.talk.box.destroy({children:true});st.talk=null;}
      for(const child of st.root.removeChildren())child.destroy({children:true,texture:false,baseTexture:false});
      for(const child of st.front.removeChildren())child.destroy({texture:true,baseTexture:false});
      st.map=map;st.pops=[];st.marks=[];st.arches=[];st.foam=[];st.talk=null;
      const plan=VaultarisSeaArc.plan(floor),seed=plan.seed,
        layout=VaultarisSeaArc.layout(w,h,seed,plan.sx,plan.sy,plan.bx,plan.by,floor);
      st.grid=layout.grid;
      const backdrop=new PIXI.Graphics();backdrop.beginFill(0x205b72);backdrop.drawRect(-ts*20,-ts*20,(w+40)*ts,(h+40)*ts);backdrop.endFill();
      backdrop.zIndex=-1;st.root.addChild(backdrop);
      for(let y=0;y<h;y+=8)for(let x=0;x<w;x+=8){
        const cw=Math.min(8,w-x),ch=Math.min(8,h-y),sp=new PIXI.Sprite(waterChunk(x,y,cw,ch,seed,floor));
        sp.position.set(x*ts,y*ts);sp.width=cw*ts;sp.height=ch*ts;sp.zIndex=0;st.root.addChild(sp);
      }
      for(const p of layout.landmarks){
        const propKind=p.type==='basalt'?6:p.type==='mast'?10:null;
        const texture=propKind===null
          ? VaultarisSeaApprovedArt.landmark(p.type,p.variant)||VaultarisOceanArt.landmark(p.type,p.variant)
          : VaultarisSeaApprovedArt.decoration(propKind,p.variant)||VaultarisOceanArt.decoration(propKind,p.variant);
        const sp=new PIXI.Sprite(texture);
        sp.position.set(p.x*ts,p.y*ts);sp.width=sp.texture.width/48*ts;sp.height=sp.texture.height/48*ts;
        st.layer.addChild(sp);st.depth.push({sp,y:p.y+(p.type==='arcV'?2:p.type==='island'?1:0)});
        const foam=new PIXI.Sprite(VaultarisSeaApprovedArt.splash(0)||VaultarisOceanArt.splash(0));
        foam.anchor.set(.5,1);
        foam.position.set((p.x+(p.type==='arcH'?1.5:p.type==='island'?1:.5))*ts,
          (p.y+(p.type==='arcV'?3:p.type==='island'?2:1))*ts);
        foam.width=ts*(p.type==='arcH'?2.7:p.type==='island'?1.9:.9);
        foam.height=ts*.22;foam.alpha=.55;foam.zIndex=1;
        st.root.addChild(foam);st.foam.push(foam);
        if(p.type==='arcH'||p.type==='arcV'){
          // The stone lintel passes in front of the player in the central opening.
          const horizontal=p.type==='arcH',rect=horizontal?new PIXI.Rectangle(28,0,88,24):new PIXI.Rectangle(0,0,25,144);
          const cap=new PIXI.Sprite(new PIXI.Texture(sp.texture.baseTexture,rect));
          cap.position.set((p.x+rect.x/48)*ts,(p.y+rect.y/48)*ts);
          cap.width=rect.width/48*ts;cap.height=rect.height/48*ts;
          cap.visible=false;st.front.addChild(cap);st.arches.push({p,cap,horizontal});
        }
        st.marks.push({x:p.x,y:p.y,k:propKind??(p.type==='island'?2:p.type==='spike'?6:1),
          variant:Math.abs(p.x*13+p.y*7+seed)%24,spanX:p.type==='arcH'?3:p.type==='island'?2:1,
          spanY:p.type==='arcV'?3:p.type==='island'?2:1});
      }
      // Decorations share the same seeded placements as navigation and inspection.
      for(const p of layout.decorations){
        const sp=new PIXI.Sprite(VaultarisSeaApprovedArt.decoration(p.kind,p.variant)||VaultarisOceanArt.decoration(p.kind,p.variant));
        sp.width=ts*1.25;sp.height=ts*1.25;
        sp.position.set((p.x+.5)*ts-sp.width/2,(p.y+1)*ts-sp.height);sp.zIndex=1;
        st.layer.addChild(sp);st.depth.push({sp,y:p.y});st.marks.push({x:p.x,y:p.y,k:p.kind,variant:Math.abs(p.x*13+p.y*7+seed)%24,spanX:1,spanY:1});
      }
      st.tip=new PIXI.Text('',{fontFamily:'VaultarisPixel, Georgia',fontSize:20,fill:0xffe4aa,stroke:0x13232b,strokeThickness:4,wordWrap:true,wordWrapWidth:250});
      st.tip.zIndex=10;st.root.addChild(st.tip);st.tip.visible=false;
      if(floor>=22&&floor<=29){
        let seed2=seed*17;const rand=()=>{seed2=(Math.imul(seed2,1664525)+1013904223)>>>0;return seed2/4294967296;};
        const lines=Array.from({length:30},(_,i)=>i);
        for(let i=lines.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[lines[i],lines[j]]=[lines[j],lines[i]];}
        for(const [x,y] of layout.pops){
          const sp=new PIXI.Sprite();sp.anchor.set(.5,122/128);
          sp.position.set((x+.5)*ts,(y+1)*ts);
          sp.width=ts*2.9;sp.height=ts*2.9;st.layer.addChild(sp);
          st.pops.push({x,y,sp,progress:0,phase:rand()*6,line:lines[st.pops.length],visits:0,story:st.pops.length===0});
        }
      }
    }
    const x=v.get('AdvGX').getAsNumber(),y=v.get('AdvGY').getAsNumber(),now=performance.now()/1000;
    const foamFrame=Math.floor(now*5)%4;
    if(st.foamFrame!==foamFrame){
      st.foamFrame=foamFrame;
      const tex=VaultarisSeaApprovedArt.splash(foamFrame)||VaultarisOceanArt.splash(foamFrame);
      for(const foam of st.foam)foam.texture=tex;
    }
    creatures(scene,x,y,ts,st.grid);
    const hero=scene.getObjects('Adventurer')[0],dir=({Up:1,Down:0,Left:2,Right:3})[v.get('AdvDir').getAsString()]||0;
    const names=['down','up','left','right'],frame=Math.floor(now*6)%4;
    const footing=VaultarisSeaFooting.pose(scene,now);
    const mountTexture=footing?VaultarisSeaFooting.texture(footing.row,footing.frame):
      VaultarisSeaApprovedArt.ship(names[dir])||VaultarisOceanArt.mount(true,names[dir],frame);
    st.mount.visible=!!mountTexture;
    if(mountTexture)st.mount.texture=mountTexture;
    if(footing){
      st.mount.anchor.set(.5,1);st.mount.width=ts;st.mount.height=ts;
    }else{
      st.mount.anchor.set(.5,66/96);st.mount.width=ts*3;st.mount.height=ts*2;
    }
    const cx=hero?hero.getX()+hero.getWidth()/2:(x+.5)*ts;
    const foot=hero?hero.getY()+ts:(y+1)*ts;
    st.front.zIndex=(hero?.getZOrder()??5)+.1;
    for(const a of st.arches)a.cap.visible=x===a.p.x+(a.horizontal?1:0)&&y===a.p.y+(a.horizontal?0:1);
    st.mount.position.set(cx,footing?foot:foot-ts*.12+Math.sin(now*6)*ts*.025);
    st.mount.zIndex=(hero?.getZOrder()??5)-.2;
    // The tentacle frames already contain their synchronized waterline and spray.
    st.spray.visible=!footing;
    if(!footing){
      st.spray.texture=VaultarisSeaApprovedArt.splash(Math.floor(now*8)%4)||VaultarisOceanArt.splash(Math.floor(now*8)%4);
      st.spray.anchor.set(.5,1);st.spray.width=ts*2.8;st.spray.height=ts*.42;
      st.spray.position.set(cx,foot+ts*.13);st.spray.zIndex=(hero?.getZOrder()??5)-.1;
    }
    const key='vaultaris_ocean_history_'+VaultarisOpening.slot()+'_'+floor;
    let seen=false;try{seen=localStorage.getItem(key)==='1';}catch{}
    const dt=Math.min(.05,scene.getElapsedTime()/1000);
    for(const p of st.pops){
      const d=Math.max(Math.abs(p.x-x),Math.abs(p.y-y));
      const awake=d<=3;
      p.progress=Math.max(0,Math.min(1,p.progress+(awake?1:-1)*dt*2.5));
      const frames=VaultarisSeaFriend.strip();
      if(frames)p.sp.texture=frames[VaultarisSeaFriend.frame(p.progress,awake,now+p.phase)];
      // The waterline stays at the tile edge throughout the drawn rise and dive.
      p.sp.visible=!!frames&&p.progress>0;
      if(p.story&&!seen&&awake&&p.sp.visible&&p.progress>.8&&!VaultarisSeaStory.active&&!v.get('AdvCombatActive').getAsBoolean()){
        try{localStorage.setItem(key,'1');}catch{}
        seen=true;VaultarisSeaStory.talk(scene,history[floor],true);break;
      }
    }
    const playerY=hero?hero.getY()/ts:y,heroArt=scene.__heroMotionArt;
    for(const d of st.depth){
      d.sp.visible=true;VaultarisOceanDepth.update(d.sp,d.y,hero,heroArt,playerY,ts);
    }
    for(const p of st.pops)if(p.sp.visible)
      VaultarisOceanDepth.update(p.sp,p.y,hero,heroArt,playerY,ts);
    for(const a of st.arches)if(a.cap.visible)
      a.cap.alpha=VaultarisOceanDepth.covers(a.cap,hero,heroArt,ts)?.5:1;
    const near=st.pops.filter(p=>Math.max(Math.abs(p.x-x),Math.abs(p.y-y))<=3&&p.progress>.7)
      .sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y))[0];
    talkPrompt(st,VaultarisSeaStory.active||v.get('AdvCombatActive').getAsBoolean()?null:near,ts);
    const input=scene.getGame().getInputManager(),p=scene.getLayer('').convertCoords(input.getMouseX(),input.getMouseY());
    const mark=st.marks.find(m=>p[0]>=m.x*ts&&p[0]<(m.x+m.spanX)*ts&&p[1]>=m.y*ts&&p[1]<(m.y+m.spanY)*ts);
    st.tip.visible=!!mark&&!VaultarisSeaStory.active;
    if(mark){
      st.tip.text=VaultarisSeaArc.props[mark.k]+'\n'+VaultarisSeaScenery.descriptions[mark.k][mark.variant];
      st.tip.position.set((mark.x+.6)*ts,(mark.y-1)*ts);
    }
    const pressed=input.isMouseButtonPressed(gdjs.InputManager.MOUSE_LEFT_BUTTON??0),just=pressed&&!st.pressed;st.pressed=pressed;
    if(just&&!VaultarisSeaStory.active&&near&&st.talk?.box.visible){
      const r=st.talk.rect;
      if(r&&p[0]>=r.x&&p[0]<=r.x+r.w&&p[1]>=r.y&&p[1]<=r.y+r.h){
        const visit=near.visits++;
        VaultarisSeaStory.talk(scene,VaultarisOctopusDialogue.line(floor,near.line,visit));
        st.talk.box.visible=false;
      }
    }
  }
  return {update,history,home,patrolStep};
})();

