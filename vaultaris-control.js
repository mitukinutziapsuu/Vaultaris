/* Grid-safe displacement shared by player and enemy Control effects. */
globalThis.VaultarisControl = {
  destination(x,y,dx,dy,steps,cols,rows,isBlocked){
    if(![x,y,dx,dy,steps,cols,rows].every(Number.isFinite))return null;
    dx=Math.sign(dx);dy=Math.sign(dy);steps=Math.max(1,Math.floor(steps));
    if(!dx&&!dy)return null;
    let nx=x,ny=y;
    for(let i=0;i<steps;i++){
      nx+=dx;ny+=dy;
      if(nx<0||ny<0||nx>=cols||ny>=rows||isBlocked(nx,ny))return null;
    }
    return {x:nx,y:ny};
  }
};
