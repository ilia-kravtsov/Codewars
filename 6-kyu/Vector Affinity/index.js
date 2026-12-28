function vectorAffinity(xs, ys) {
  const longerLength = Math.max(xs.length, ys.length);
  
  if (longerLength === 0) return 1.0;
​
  const sharedLength = Math.min(xs.length, ys.length);
  
  let matchingPositions = 0;
​
  for (let i = 0; i < sharedLength; i++) {
    if (xs[i] === ys[i]) {
      matchingPositions++;
    }
  }
​
  return matchingPositions / longerLength;
}