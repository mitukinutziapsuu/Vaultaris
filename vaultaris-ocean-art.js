/* Pixel art drawn at 48 pixels per world tile. All silhouettes have alpha. */
globalThis.VaultarisOceanArt=(()=>{
  const cache=new Map(),T=48;
  const ink='#172e40',rock=['#263b50','#395269','#536a7b','#728492'];
  function make(key,w,h,paint){
    if(cache.has(key))return cache.get(key);
    const c=document.createElement('canvas');c.width=w;c.height=h;
    const g=c.getContext('2d');g.imageSmoothingEnabled=false;
    const rect=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));};
    const poly=(pts,col)=>{g.fillStyle=col;g.beginPath();g.moveTo(...pts[0]);for(const p of pts.slice(1))g.lineTo(...p);g.closePath();g.fill();};
    paint(rect,poly);
    const tx=PIXI.Texture.from(c);tx.baseTexture.scaleMode=PIXI.SCALE_MODES.NEAREST;cache.set(key,tx);return tx;
  }
  function water(v){
    return make('water'+v,T,T,(r,p)=>{
      const bases=['#235e73','#225c71','#215a70','#20586e','#20566c'];
      const mids=['#296579','#286379','#276177','#266075','#255d73'];
      const deep=v>=3,base=bases[v%5],mid=mids[v%5];
      r(0,0,T,T,base);
      let s=(v+1)*73;const rand=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};
      for(let i=0;i<20;i++){const x=Math.floor(rand()*46),y=Math.floor(rand()*47);r(x,y,2+Math.floor(rand()*5),1,mid);}
      for(let i=0;i<5;i++){
        const x=2+Math.floor(rand()*34),y=3+Math.floor(rand()*41);
        r(x,y,5,1,deep?'#28617a':'#348097');r(x+5,y-1,3,1,deep?'#28617a':'#348097');
        if(!deep)r(x+2,y+2,3,1,'#2a7187');
      }
    });
  }
  function landmark(type,v){
    const horizontal=type==='arcH',vertical=type==='arcV';
    const w=horizontal?144:vertical?48:type==='island'?96:48;
    const h=vertical?144:horizontal?64:type==='island'?96:48;
    return make(type+v,w,h,(r,p)=>{
      const shade=rock[v%4];
      function pillar(x,y,width,height){
        p([[x,y+height],[x+2,y+height*.4],[x+width*.28,y+5],[x+width*.56,y],
          [x+width*.83,y+height*.28],[x+width,y+height],[x+width*.55,y+height+3]],ink);
        p([[x+3,y+height-2],[x+5,y+height*.4],[x+width*.48,y+3],[x+width*.66,y+height*.5],[x+width*.65,y+height]],shade);
        p([[x+width*.48,y+3],[x+width*.8,y+height*.3],[x+width-2,y+height-2],[x+width*.65,y+height],[x+width*.66,y+height*.5]],rock[1]);
        r(x+width*.27,y+height*.52,3,2,rock[3]);
      }
      if(horizontal){
        const rise=[0,4,2,6][v%4],lean=[0,8,-7,4][v%4];
        pillar(1,22,38-v*2,37);pillar(105,20,37,39);
        p([[14,29],[22,12+rise],[46+lean,5],[74+lean,2+rise],[104,8],[130,23],[117,30],[98,21],[72,15+rise],[48,19],[30,32]],ink);
        p([[18,25],[27,13+rise],[47+lean,8],[75+lean,5+rise],[102,11],[124,23],[111,23],[95,17],[72,12+rise],[44,16]],shade);
        r(43,10,13,2,rock[3]);r(86,10,10,2,rock[3]);
        for(let i=0;i<v+1;i++)r(28+i*6,19+(i%2)*3,3,2,'#648d84');
      }else if(vertical){
        const bend=[0,3,-2,5][v%4];
        pillar(5,1,34,38);pillar(6,104,35-v,37);
        p([[10,22],[4+bend,47],[3+bend,78],[9,110],[24,119],[32,102],[19,77],[18,50],[30,29]],ink);
        p([[11,24],[8+bend,49],[8+bend,76],[14,105],[24,110],[18,77],[15,49],[26,30]],shade);
        for(let i=0;i<v+1;i++)r(9+bend,43+i*12,3,3,'#648d84');
      }else if(type==='island'){
        p([[1,65],[12,42],[29,35],[44,26],[66,32],[86,49],[95,68],[79,82],[26,86],[5,77]],ink);
        p([[5,65],[16,46],[33,38],[45,29],[66,36],[84,51],[89,67],[72,77],[27,79]],shade);
        p([[13,63],[29,47],[44,39],[64,42],[77,57],[72,68],[42,73],[21,71]],'#a28d68');
        pillar(24,10,25,47);pillar(48,20,21,37);
        for(let i=0;i<5;i++){r(15+i*12,73+(i%2)*3,7,2,'#4996a4');}
      }else{
        pillar(9,3+v*2,31,37-v*2);r(4,40,15,2,'#4996a4');r(27,42,15,2,'#4996a4');
      }
    });
  }
  function mount(ship,dir,f){
    return make('mount'+ship+dir+f,144,96,(r,p)=>{
      const bob=[0,1,2,1][f],cx=72,cy=66+bob;
      if(ship&&(dir==='up'||dir==='down')){
        const flip=dir==='up'?-1:1;
        const Y=n=>cy+n*flip;
        p([[47,Y(-15)],[94,Y(-15)],[106,Y(-3)],[96,Y(10)],[72,Y(19)],[48,Y(10)],[38,Y(-3)]],ink);
        p([[50,Y(-12)],[91,Y(-12)],[101,Y(-3)],[92,Y(7)],[72,Y(15)],[51,Y(7)],[43,Y(-3)]],'#986849');
        for(let i=0;i<4;i++)r(52+i*10,Math.min(Y(-9),Y(5)),2,Math.abs(Y(5)-Y(-9)),'#604332');
        r(72,15+bob,4,cy-18,'#49382f');
        p([[74,17+bob],[108,32+bob],[108,48+bob],[74,44+bob]],ink);
        p([[76,20+bob],[104,33+bob],[104,44+bob],[76,41+bob]],'#d5c7a0');
      }else if(ship){
        p([[12,cy-5],[35,cy-12],[109,cy-12],[133,cy-5],[117,cy+12],[36,cy+15],[20,cy+7]],ink);
        p([[17,cy-5],[37,cy-9],[112,cy-9],[126,cy-5],[110,cy+5],[37,cy+8]],'#986849');
        r(38,cy-5,69,2,'#c19260');r(39,cy+5,64,3,'#604332');
        const mx=dir==='left'?91:dir==='right'?51:77;
        r(mx,15+bob,4,cy-22,'#49382f');
        const sign=dir==='left'?1:-1;
        p([[mx,17+bob],[mx+sign*(28+f),32+bob],[mx+sign*35,48+bob],[mx,45+bob]],ink);
        p([[mx-1,19+bob],[mx+sign*(26+f),33+bob],[mx+sign*32,45+bob],[mx,42+bob]],'#d5c7a0');
        r(mx+sign*10,35+bob,8,2,'#a99c80');
      }else{
        const vertical=dir==='up'||dir==='down';
        if(vertical){
          p([[62,cy-18],[80,cy-18],[86,cy-7],[84,cy+12],[70,cy+17],[60,cy+8]],ink);
          p([[65,cy-15],[78,cy-15],[82,cy-6],[80,cy+8],[70,cy+13],[64,cy+6]],'#246078');
          r(66,cy-11,3,17,'#388399');
          for(let i=0;i<3;i++)r(81,cy-8+i*6,3,3,'#785d91');
        }else{
          p([[28,cy+3],[34,cy-6],[47,cy-12],[96,cy-11],[115,cy-5],[119,cy+4],[99,cy+10],[43,cy+11]],ink);
          p([[31,cy],[40,cy-7],[52,cy-9],[98,cy-8],[111,cy-3],[106,cy+3],[43,cy+6]],'#246078');
          r(49,cy-7,44,2,'#388399');
          for(let i=0;i<4;i++)r(47+i*14,cy+5,7,3,'#785d91');
        }
      }
      for(let i=0;i<5;i++){
        const x=17+i*23,y=cy+15+((i+f)%3);
        r(x,y,10,2,'#4c9dad');if((i+f)%2===0)r(x+3,y-3,4,2,'#8ac5c6');
      }
    });
  }
  function splash(f){
    return make('splash'+f,64,32,(r,p)=>{
      for(let i=0;i<9;i++){
        const x=5+i*6,y=23+((i+f)%3);
        r(x,y,5,2,'#4c9dad');if((i+f)%2===0)r(x+1,y-2,3,2,'#8ac5c6');
      }
      for(let i=0;i<6;i++){
        const x=9+i*9+(i%2?1:-1)*f,y=20-((f+i*2)%5)*3;
        r(x,y,2,3,'#88c8ce');r(x,y,1,1,'#c2e3de');
      }
    });
  }
  function decoration(k,v){
    return make('decoration'+k+'/'+v,48,48,(r,p)=>{
      const colors=['#cf7477','#b879ab','#69b5b2','#d3a268'],c=colors[v%4];
      const base=()=>{p([[5,38],[12,32],[32,30],[43,37],[36,42],[12,43]],'#234857');r(12,37,24,3,'#386477');};
      const branch=(x,y,dx,dy)=>{p([[x-2,y],[x+dx-2,y+dy],[x+dx-5,y+dy-4],[x+dx-3,y+dy-6],[x+dx+2,y+dy-2],[x+3,y]],c);r(x+dx-3,y+dy-4,2,2,'#f0bb9b');};
      if(k===0||k===5||k===8){
        base();for(let i=0;i<6;i++){const x=15+i*4;branch(x,36,(i-2.5)*(k===5?4:2),-13-(i%3)*4);}
        if(k===8){r(21,27,7,3,'#efd197');r(29,29,5,3,'#efd197');}
      }else if(k===4||k===11){
        base();for(let i=0;i<5;i++){
          const x=11+i*6,y=35-(i%3)*3;
          p([[x-4,y],[x-3,y-5],[x,y-8],[x+4,y-4],[x+4,y]],'#ad888b');
          r(x-2,y-5,4,2,'#ddc3a2');if(k===4)r(x,y-8,2,2,'#e8d6bd');
        }
      }else if(k===3||k===9){
        p([[3,32],[9,23],[26,20],[42,26],[46,34],[34,41],[12,40]],'#315467');
        p([[7,31],[15,25],[30,24],[41,29],[36,36],[14,37]],'#348394');
        r(15,29,12,2,'#66a6ad');r(28,33,7,2,'#4d969f');
        if(k===9){r(7,23,5,3,'#917b64');r(37,24,5,4,'#917b64');}
      }else if(k===7||k===10){
        base();p([[5,34],[10,31],[36,19],[42,21],[40,25],[14,38]],'#795b49');
        r(17,29,15,2,'#b18b68');
        if(k===10){r(24,8,3,24,'#795b49');r(25,11,10,2,'#b18b68');r(34,13,1,12,'#ad9b79');}
      }else if(k===2){
        p([[2,34],[10,27],[23,23],[38,27],[46,34],[37,39],[10,40]],'#877c67');
        p([[6,33],[16,28],[26,26],[39,30],[35,35],[12,36]],'#b1a07d');
        r(13,30,12,2,'#c3af88');
      }
    });
  }
  return {water,landmark,mount,splash,decoration};
})();
