function pyramidHeight(n) {
  let height = 0;
  let totalCubes = 0;
  
  while (true) {
    let nextLayer = (height + 1) * (height + 1);
    
    if (totalCubes + nextLayer <= n) {
      totalCubes += nextLayer;
      height++;
    } else {
      break;
    }
  }
  
  return height;
}