function lastFibDigit(n){
  const period = 60;
  const reducedN = ((n - 1) % period) + 1;
  
  let a = 1, b = 1;
  if (reducedN === 1) return 1;
  if (reducedN === 2) return 1;
  
  for (let i = 3; i <= reducedN; i++) {
    let c = (a + b) % 10;
    a = b;
    b = c;
  }
  
  return b;
}