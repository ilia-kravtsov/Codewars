function cycle(dir, arr, cur) {
    const index = arr.indexOf(cur);
  
    if (index === -1) {
      return null;
    }
  
    return arr[(index + dir + arr.length) % arr.length];
}