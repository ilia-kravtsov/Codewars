function isomorph(a, b) {
  if (a.length !== b.length) return false;
  
  const mapAtoB = {};
  const mapBtoA = {};
  
  for (let i = 0; i < a.length; i++) {
    const charA = a[i];
    const charB = b[i];
    
    if (mapAtoB[charA] !== undefined && mapAtoB[charA] !== charB) {
      return false;
    }
    
    if (mapBtoA[charB] !== undefined && mapBtoA[charB] !== charA) {
      return false;
    }
    
    mapAtoB[charA] = charB;
    mapBtoA[charB] = charA;
  }
  
  return true;
}