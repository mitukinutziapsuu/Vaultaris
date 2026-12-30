/* Original, code-drawn pixel animation atlases. No source sprites are sampled. */
globalThis.VaultarisOceanCreaturesArt=(()=>{
  const designs={
    coralhermit:['crab',0],ribboneel:['eel',1],glassjelly:['jelly',2],
    sawtoothreeffish:['saw',3],fancoralwalker:['coral',0],armoredshrimp:['shrimp',4],
    anchorsnail:['snail',5],lanternangler:['angler',1],seaweedmimic:['kelp',6],
    spikedurchin:['urchin',2],flyingfish:['fly',3],spongegolem:['golem',4],
    blueringsquid:['squid',2],sandray:['ray',5],ventcrab:['vent',4],
    shellbeetle:['beetle',1],seahorseduelist:['horse',0],pearloysterbeast:['oyster',2],
    ghostoctopus:['octopus',6],wrecklantern:['lantern',5],reefmanta:['manta',3],
    coralstag:['stag',0],barnacleball:['ball',5],seasnake:['snake',6],
    tideturtle:['turtle',3],saltcrystalgolem:['crystal',2],lionfish:['lion',0],
    abyssshark:['shark',1],combjelly:['comb',2],giantclam:['clam',4],
    octopus:['great',6],cathedral:['cathedral',0],admiral:['admiral',4],bellhermit:['bell',5],
    voltqueen:['queen',2],goldangler:['goldangler',5],abysswhale:['whale',3],octopusfinal:['farewell',6],
    bellhermit:['bell',5],diver:['diver',4],voltqueen:['queen',2],
    leviathan:['leviathan',5],goldangler:['goldangler',5],
    abysswhale:['whale',3],octopusfinal:['farewell',6]
  };
  const palettes=[
    ['#482e53','#a95169','#e28180','#f3ba91','#74b6b2'],
    ['#17354b','#285c73','#458da0','#92cad0','#e7b56b'],
    ['#36345d','#615991','#9588c2','#c3bde4','#76ddd1'],
    ['#1b3855','#296b88','#4499a5','#9ad1c1','#e2ad67'],
    ['#493349','#91465a','#c96b62','#eaa681','#71b9b1'],
    ['#39394c','#626077','#918597','#c6b19b','#e4b65e'],
    ['#233852','#385c7c','#597e9c','#a0c1c9','#b798ce']
  ];
  const cache=new Map();
  function frame(type,pal,row,f,skill){
    const c=document.createElement('canvas');c.width=c.height=64;
    const g=c.getContext('2d'),[dark,mid,lit,hi,accent]=palettes[pal],edge='#192b3a';
    const R=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));};
    const P=(pts,col)=>{g.fillStyle=col;g.beginPath();g.moveTo(...pts[0]);for(const p of pts.slice(1))g.lineTo(...p);g.closePath();g.fill();};
    const E=(x,y,rx,ry,col)=>{for(let yy=-Math.ceil(ry);yy<=ry;yy++){
      const w=Math.floor(rx*Math.sqrt(Math.max(0,1-yy*yy/(ry*ry))));
      R(x-w,y+yy,2*w+1,1,col);
    }};
    const wave=Math.sin(f*Math.PI/4),attack=[2,4,5,7].includes(row)?Math.sin(f*Math.PI/7):0;
    const moving=row===1||row===6,ready=row===3?f/7:0;
    const fluid=['eel','snake','octopus','great','farewell','squid','jelly','comb','manta','ray'].includes(type);
    const heavy=['golem','crystal','leviathan','admiral','diver','bell','beetle','turtle','snail'].includes(type);
    const bob=Math.round(wave*(moving?(heavy?2:3):1));
    // Draw each pose around the body's center. Swimmers stretch through a stroke,
    // armored creatures brace and recoil, and the ready pose winds up slowly.
    const sx=1+(moving?wave*(fluid?.055:.025):0)+attack*(heavy?.05:.10)-ready*.055;
    const sy=1-(moving?wave*(fluid?.045:.02):0)-attack*(heavy?.05:.06)+ready*.035;
    g.translate(32+Math.round(attack*(heavy?4:3)-ready*2),34+bob);
    g.scale(sx,sy);g.translate(-32,-34);
    const eye=(x,y)=>{R(x-2,y-2,5,4,edge);R(x-1,y-1,3,2,accent);R(x,y-1,1,2,hi);};
    const body=(x,y,rx,ry)=>{E(x,y,rx+2,ry+2,edge);E(x,y,rx+1,ry+1,dark);
      E(x-1,y-2,rx,ry-1,mid);R(x-rx*.55,y-ry*.65,rx*.65,2,lit);};
    const fin=(x,y,s,flip=1)=>{P([[x,y],[x+flip*s,y-s*.7-attack*3],[x+flip*s*.8,y+s*.5],[x,y+3]],edge);
      P([[x,y],[x+flip*(s-2),y-s*.5-attack*3],[x+flip*s*.65,y+s*.25],[x,y+2]],lit);};
    const arm=(x,y,side,len=12)=>{const z=wave*2+attack*4;
      P([[x-3,y],[x+side*len,y+5+z],[x+side*(len+2),y+12+z],[x+side*6,y+15],[x+side*3,y+10]],edge);
      P([[x,y+2],[x+side*(len-2),y+6+z],[x+side*len,y+11+z],[x+side*6,y+12],[x+side*4,y+8]],mid);
      R(x+side*(len-2),y+10+z,3,2,lit);
    };
    const claws=()=>{for(const s of [-1,1]){
      arm(32+s*9,35,s,13);const x=32+s*23,y=36+Math.round(attack*3);
      P([[x-s*4,y],[x+s*4,y-5],[x+s*5,y+5],[x,y+9],[x-s*4,y+4]],edge);
      P([[x-s*3,y],[x+s*2,y-3],[x+s*3,y+4],[x,y+6]],lit);
    }};
    const coral=(x,y,n)=>{for(let i=0;i<n;i++){
      const xx=x+(i-(n-1)/2)*5,yy=y-8-(i%3)*3;
      P([[xx-2,y],[xx-3,yy],[xx-7,yy-4],[xx-6,yy-6],[xx,yy-2],[xx+3,yy-8],[xx+5,yy-7],[xx+2,y]],lit);
      R(xx-5,yy-5,2,2,hi);
    }};
    const fish=(kind)=>{
      const wide=['ray','manta','lion','fly'].includes(kind);
      if(wide){fin(29,32,kind==='manta'?25:19,-1);fin(35,32,20,1);}
      P([[16,30],[5,22+wave*2],[8,33],[4,42+wave*2],[19,38]],edge);
      P([[16,32],[8,26+wave*2],[11,34],[8,39+wave*2],[19,36]],lit);
      body(33,33,17,10);
      P([[24,25],[29,15-attack*4],[40,24]],dark);
      P([[27,24],[30,18-attack*3],[37,24]],lit);
      if(kind==='saw')for(let i=0;i<5;i++)P([[43+i*3,31],[46+i*3,29],[45+i*3,34]],hi);
      if(kind==='lion')for(let i=0;i<6;i++)P([[23+i*4,27],[19+i*5,12+(i%2)*4],[27+i*3,27]],accent);
      if(kind==='shark')P([[19,26],[28,10],[36,25]],mid);
      R(37,38,11,2,dark);eye(44,30);
    };
    const eel=(kind)=>{
      for(let i=0;i<13;i++){
        const x=8+i*3.4,y=37+Math.sin(i*.47+f*Math.PI/4)*(kind==='snake'?8:5);
        E(x,y,3+i*.22,3+i*.23,edge);E(x,y-1,3+i*.18,3+i*.18,i%3===0?lit:mid);
      }
      body(51,34,8,6);eye(55,31);P([[54,38],[62,36],[58,41]],dark);
    };
    const jelly=(comb)=>{
      for(let i=0;i<7;i++){const x=16+i*5,y=34;
        P([[x,y],[x+2,y],[x+Math.round(wave*3),49+(i%3)*3],[x-1,44]],lit);}
      E(32,27,17,12,edge);E(32,26,15,11,mid);E(29,23,11,7,lit);
      R(15,31,34,3,dark);for(let i=0;i<7;i++)R(18+i*4,30,2,3,comb?accent:hi);
      R(24,20,7,2,hi);
    };
    const shell=kind=>{
      if(['crab','vent','shrimp'].includes(kind))claws();
      else for(let s of [-1,1])for(let i=0;i<3;i++)arm(32+s*(7+i*3),34+i*2,s,7+i);
      body(32,32,kind==='snail'?11:15,kind==='snail'?14:10);
      for(let i=0;i<3;i++)R(23+i*6,24,3,13,dark);
      if(kind==='snail'){E(28,29,8,8,lit);E(28,29,4,4,dark);R(42,21,3,9,accent);}
      if(kind==='vent')for(let i=0;i<3;i++)R(23+i*7,17-(f+i)%4,3,5,accent);
      if(kind==='beetle'||kind==='turtle'){E(30,29,13,8,lit);R(30,21,2,16,dark);}
      if(kind==='shrimp'){
        for(let i=0;i<5;i++){E(16-i*2,32+i*2,4,4,edge);E(16-i*2,31+i*2,3,3,lit);}
        P([[8,39],[3,42],[4,35],[10,35]],accent);
      }
      if(kind==='turtle'){fin(18,36,10,-1);fin(43,36,10,1);}
      eye(40,35);
    };
    const tentacles=(large=false)=>{
      for(let i=0;i<7;i++){const x=15+i*5,yy=48+(i%2)*5+wave*2;
        P([[x,32],[x+5,34],[x+4+wave*2,yy-4],[x-1,yy+2],[x-4,yy-1],[x,yy-5]],edge);
        P([[x+1,34],[x+3,35],[x+2+wave*2,yy-5],[x-2,yy-1],[x,yy-6]],i%2?lit:mid);
        R(x-1,yy-5,2,2,accent);
      }
      body(32,24,large?21:15,large?15:12);eye(26,24);eye(39,24);
      if(large){R(20,15,8,2,hi);R(36,15,7,2,lit);}
    };
    const stone=kind=>{
      const tall=['golem','leviathan','crystal'].includes(kind);
      if(tall){
        P([[16,49],[13,31],[20,16],[31,10],[44,16],[50,34],[47,50]],edge);
        P([[18,46],[17,31],[23,18],[31,14],[39,21],[38,46]],mid);
        P([[32,14],[42,19],[47,34],[43,46],[37,45]],lit);
        for(const s of [-1,1]){E(32+s*19,36+attack*3,6,9,edge);E(32+s*19,34+attack*3,5,7,mid);}
        if(kind==='crystal')for(let i=0;i<4;i++)P([[18+i*7,20],[20+i*7,8-(i%2)*3],[25+i*7,20]],accent);
        eye(26,25);eye(36,25);
      }
    };
    if(['fish','saw','fly','ray','manta','lion','shark'].includes(type))fish(type);
    else if(['eel','snake'].includes(type))eel(type);
    else if(['jelly','comb'].includes(type))jelly(type==='comb');
    else if(['crab','vent','shrimp','snail','beetle','turtle'].includes(type))shell(type);
    else if(['octopus','great','farewell','squid'].includes(type))tentacles(type!=='octopus'&&type!=='squid');
    else if(['golem','crystal','leviathan'].includes(type))stone(type);
    else if(type==='urchin'||type==='ball'){
      for(let i=0;i<12;i++){const a=i*Math.PI/6,x=32+Math.cos(a)*13,y=32+Math.sin(a)*11;
        P([[x-3,y],[32+Math.cos(a)*(20+attack*3),32+Math.sin(a)*19],[x+3,y+2]],lit);}
      body(32,32,13,11);eye(38,30);
    }else if(['coral','stag','kelp','cathedral'].includes(type)){
      shell('beetle');coral(32,25,type==='cathedral'?6:4);
      if(type==='stag')for(const s of [-1,1])coral(32+s*12,20,2);
    }else if(['angler','goldangler','lantern'].includes(type)){
      fish('fish');P([[36,24],[40,12],[49,9],[54,15],[51,17],[47,12],[43,15],[41,25]],lit);
      E(53,17,4,4,accent);R(52,15,2,3,hi);
    }else if(type==='oyster'||type==='clam'){
      E(32,35,20,12,edge);E(32,34,18,10,mid);E(32,31,15,7,dark);
      E(32,30-attack*2,5,5,accent);R(29,26,4,2,hi);
      P([[13,28],[19,17],[31,13],[45,17],[51,27],[41,23],[24,23]],lit);
    }else if(type==='horse'){
      body(31,32,8,14);E(33,20,8,7,mid);P([[35,18],[47,21],[46,25],[35,24]],lit);
      P([[25,20],[19,12],[29,16],[32,12],[36,18]],accent);eye(36,19);
      P([[28,41],[38,43],[40,49],[33,53],[27,49],[31,47],[35,49],[36,46]],lit);
    }else if(type==='whale'){fish('shark');E(34,32,19,12,mid);R(37,39,13,3,lit);eye(47,30);}
    else if(type==='queen'){tentacles(true);P([[18,14],[20,5],[27,11],[32,3],[37,11],[45,5],[45,15]],accent);}
    else if(type==='admiral'||type==='diver'||type==='bell'){
      shell('beetle');E(32,23,10,9,edge);E(32,22,8,7,lit);R(26,20,13,4,dark);R(28,21,8,2,accent);
      if(type==='admiral'){R(20,14,24,3,accent);P([[22,14],[27,8],[39,9],[44,14]],mid);}
      if(type==='bell'){P([[19,35],[24,24],[39,24],[45,35]],accent);R(18,35,28,3,lit);}
    }else if(type==='crystal')stone(type);
    if(row===3){
      R(18,12,3,2,accent);R(43,12,3,2,accent);
    }
    if(attack>0){
      const hash=[...String(skill||type)].reduce((a,c)=>((a*31+c.charCodeAt(0))>>>0),17);
      const mode=hash%3,reach=Math.round(attack*5);
      if(mode===0){for(let i=0;i<5;i++){const y=24+i*4;R(48+reach+Math.abs(2-i),y,3,2,accent);}}
      else if(mode===1){for(let i=0;i<7;i++){
        const a=i*Math.PI/6;R(32+Math.cos(a)*(21+reach),33+Math.sin(a)*(17+reach),2,2,accent);
      }}else for(let i=0;i<4;i++){R(46+i*3+reach,32+(i%2?3:-3),3,2,accent);}
    }
    return c;
  }
  function strip(id,row,skill=''){
    const key=id.replace(/^sea_/,'');const d=designs[key];if(!d)return null;
    const k=key+'/'+row+'/'+(row===2?skill:'');if(cache.has(k))return cache.get(k);
    const out=[];
    for(let f=0;f<8;f++){
      const src=frame(d[0],d[1],row,f,skill),c=document.createElement('canvas');c.width=c.height=128;
      const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(src,0,0,128,128);
      const t=PIXI.Texture.from(c);t.baseTexture.scaleMode=PIXI.SCALE_MODES.NEAREST;out.push(t);
    }
    cache.set(k,out);return out;
  }
  return {strip,designs,clear(){for(const a of cache.values())for(const t of a)t.destroy(true);cache.clear();}};
})();
