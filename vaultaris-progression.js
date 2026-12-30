globalThis.VaultarisProgression=(()=>{
  const requirement=level=>Math.max(1,Math.floor(4*Math.pow(1.4,Math.max(1,level)-1)));
  const num=(v,k,f=0)=>{const n=v.get(k).getAsNumber();return Number.isFinite(n)?Math.max(0,Math.floor(n)):f;};
  function normalize(v,gain=0){
    let level=Math.max(1,num(v,'HeroLevel',1)),xp=num(v,'HeroXP')+Math.max(0,Math.floor(gain));
    let earned=0;
    while(earned<1000 && xp>=requirement(level)){
      xp-=requirement(level);level++;earned++;
    }
    v.get('HeroLevel').setNumber(level);v.get('HeroXP').setNumber(xp);
    v.get('XPNext').setNumber(requirement(level));
    if(earned) v.get('StatusPoints').setNumber(num(v,'StatusPoints')+earned);
    // Older combat saves already awarded points on level-up.
    v.get('StatusLevelRecorded').setNumber(level);
    return {level,xp,next:requirement(level),earned};
  }
  function insight(v,gain=0){
    let xp=num(v,'InsightEXP')+Math.max(0,Math.floor(gain)),levels=Math.floor(xp/15);
    if(levels){xp%=15;for(const k of ['InsightLevel','InsightPoints','InsightSkillPoints'])v.get(k).setNumber(num(v,k)+levels);}
    v.get('InsightEXP').setNumber(xp);
    return {xp,levels};
  }
  return {requirement,normalize,insight};
})();
