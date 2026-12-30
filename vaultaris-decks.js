/* Seeded dock construction and evenly spaced, reachable checkpoints. */
globalThis.VaultarisDecks=(()=>{
  function random(seed){
    let a=seed|0;
    return ()=>{a=(a+0x6d2b79f5)|0;let t=Math.imul(a^(a>>>15),1|a);
      t=(t+Math.imul(t^(t>>>7),61|t))^t;return ((t^(t>>>14))>>>0)/4294967296;};
  }
  const directions=[[1,0],[-1,0],[0,1],[0,-1]];
  function distances(grid,x,y){
    const h=grid.length,w=grid[0].length,d=Array.from({length:h},()=>Array(w).fill(-1));
    if(!'GDB'.includes(grid[y]?.[x]||'!'))return d;
    const q=[[x,y]];d[y][x]=0;
    for(let i=0;i<q.length;i++){
      const [cx,cy]=q[i];
      for(const [dx,dy] of directions){
        const nx=cx+dx,ny=cy+dy;
        if(nx<0||ny<0||nx>=w||ny>=h||d[ny][nx]>=0||!'GDB'.includes(grid[ny][nx]))continue;
        d[ny][nx]=d[cy][cx]+1;q.push([nx,ny]);
      }
    }
    return d;
  }
  function build(w,h,seed,sx,sy,bx,by){
    const rng=random(seed),g=Array.from({length:h},()=>Array(w).fill('V'));
    const bands=[[1,Math.min(h-2,Math.max(5,by+2))]];
    const last=Math.max(bands[0][1]+3,Math.min(h-2,sy-2));
    let y=bands[0][1]+3+Math.floor(rng()*2);
    while(y+4<last-2){
      const end=Math.min(y+3+Math.floor(rng()*3),last-3);
      bands.push([y,end]);y=end+3+Math.floor(rng()*2);
    }
    bands.push([last,h-2]);
    for(const [top,bottom] of bands){
      // Small inlets at the edges leave straight, broad deck lanes.
      const left=1+Math.floor(rng()*2),right=w-2-Math.floor(rng()*2);
      for(let yy=top;yy<=bottom;yy++)for(let x=left;x<=right;x++)g[yy][x]='G';
    }
    for(let i=1;i<bands.length;i++){
      const from=bands[i-1][1]+1,to=bands[i][0]-1;
      const main=i%2?Math.floor(w*(.22+.14*rng())):Math.floor(w*(.64+.14*rng()));
      const xs=[main];
      if(w>=28)xs.push(i%2?Math.floor(w*.77):Math.floor(w*.22));
      for(const x of xs)for(let yy=from;yy<=to;yy++){
        g[yy][x]='B';g[yy][x+1]='B';
      }
    }
    // Keep the two fixed endpoints on deck and connect them if an edge inset moved.
    for(const [x,yy] of [[sx,sy],[bx,by]]){
      if(x>=0&&yy>=0&&x<w&&yy<h){
        g[yy][x]='G';
        if(x>0&&g[yy][x-1]==='V')g[yy][x-1]='G';
        if(x+1<w&&g[yy][x+1]==='V')g[yy][x+1]='G';
      }
    }
    return g;
  }
  function checkpoints(grid,sx,sy,bx,by,seed,excluded=[]){
    const reach=distances(grid,sx,sy),h=grid.length,w=grid[0].length;
    const nearest=Array.from({length:h},(_,y)=>Array.from({length:w},(_,x)=>reach[y][x]<0?-1:Infinity));
    const update=(x,y)=>{
      const d=distances(grid,x,y);
      for(let yy=0;yy<h;yy++)for(let xx=0;xx<w;xx++)
        if(nearest[yy][xx]>=0&&d[yy][xx]>=0)nearest[yy][xx]=Math.min(nearest[yy][xx],d[yy][xx]);
    };
    update(sx,sy);if(reach[by]?.[bx]>=0)update(bx,by);
    const rng=random(seed^0x76139),result=[];
    for(let n=0;n<7;n++){
      let best=null,score=-1;
      for(let y=2;y<h-2;y++)for(let x=2;x<w-2;x++){
        if(grid[y][x]!=='G'||nearest[y][x]<2)continue;
        if(excluded.some(([ex,ey,r=2])=>Math.max(Math.abs(x-ex),Math.abs(y-ey))<=r))continue;
        const s=nearest[y][x]+rng()*.3;
        if(s>score){score=s;best=[x,y];}
      }
      if(!best)break;
      result.push(best);update(...best);
    }
    return result;
  }
  // Select well-separated, reachable woodland tiles before terrain decoration.
  // The map generator protects these cells while it builds routes and obstacles.
  function woodlandCheckpoints(grid,sx,sy,bx,by,seed){
    const reach=distances(grid,sx,sy),h=grid.length,w=grid[0].length;
    const rng=random(seed^0x43bd1),candidates=[];
    for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){
      if(reach[y][x]<0||!'GD'.includes(grid[y][x]))continue;
      if(Math.max(Math.abs(x-sx),Math.abs(y-sy))<5)continue;
      if(Math.max(Math.abs(x-bx),Math.abs(y-by))<=2)continue;
      candidates.push({x,y,tie:rng()});
    }
    const anchors=[[sx,sy],[bx,by]],result=[];
    while(result.length<7){
      let best=null,score=-1;
      for(const c of candidates){
        const d=Math.min(...anchors.map(([x,y])=>(c.x-x)**2+(c.y-y)**2));
        const s=d+c.tie*.01;
        if(s>score){score=s;best=c;}
      }
      if(!best||score<0.5)break;
      result.push([best.x,best.y]);anchors.push([best.x,best.y]);
    }
    return result;
  }
  function install(){
    const d=gdjs.projectData,layout=d.layouts.find(l=>l.name==='Adventure');
    const flag=layout.objects.find(o=>o.name==='Checkpoint');
    const frames=flag.animations.find(a=>a.name==='Flag Idle').directions[0].sprites;
    const base=frames[0],resources=d.resources.resources;
    const replacement=Array.from({length:8},(_,i)=>{
      const name='assets/CheckpointFlags/flag-'+(i+1)+'-v2.png';
      resources.push({name,file:name,kind:'image',smoothed:false,userAdded:true,metadata:''});
      layout.usedResources.push({name});
      return {image:name,points:[],originPoint:{name:'origine',x:0,y:0},
        centerPoint:{automatic:true,name:'centre',x:0,y:0}};
    });
    frames.splice(0,frames.length,...replacement);
    flag.animations[0].directions[0].timeBetweenFrames=.14;
  }
  return {build,checkpoints,woodlandCheckpoints,distances,install};
})();
