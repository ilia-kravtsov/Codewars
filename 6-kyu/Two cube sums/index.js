function hasTwoCubeSums(n) {
  const sums = new Map();
  
  const maxRoot = Math.ceil(Math.cbrt(n));
  
  const pairs = [];
  
  for (let a = 1; a <= maxRoot; a++) {
    for (let b = a + 1; b <= maxRoot; b++) { 
      const sum = a ** 3 + b ** 3;
      
      if (sum === n) {
        pairs.push([a, b]);
      } else if (sum > n) {
        break; 
      }
    }
  }
  
  if (pairs.length < 2) {
    return false;
  }
  
  for (let i = 0; i < pairs.length; i++) {
    for (let j = i + 1; j < pairs.length; j++) {
      const [a, b] = pairs[i];
      const [c, d] = pairs[j];
      
      const set = new Set([a, b, c, d]);
      if (set.size === 4) {
        return true;
      }
    }
  }
  
  return false;
}