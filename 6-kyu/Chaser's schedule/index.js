function solution(s, t) {
  const maxSp = Math.min(t, s);
  let fNext = new Array(maxSp + 2).fill(0);
  let gNext = new Array(maxSp + 2).fill(0);
  
  for (let i = t - 1; i >= 0; i--) {
    const fCur = new Array(maxSp + 2).fill(0);
    const gCur = new Array(maxSp + 2).fill(0);
    
    for (let sp = 0; sp <= maxSp; sp++) {
      const speed = s - sp;
      if (speed <= 0) continue;
      
      gCur[sp] = speed + fNext[sp];
      
      const normal = speed + fNext[sp];
      const sprint = 2 * speed + (sp + 1 <= maxSp ? gNext[sp + 1] : 0);
      fCur[sp] = normal > sprint ? normal : sprint;
    }
    
    fNext = fCur;
    gNext = gCur;
  }
  
  return fNext[0];
}