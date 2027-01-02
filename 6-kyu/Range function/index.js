let range = null;
​
range = function(...args) {
  let start, step, stop;
  
  if (args.length === 1) {
    start = 1;
    step = 1;
    stop = args[0];
  } else if (args.length === 2) {
    start = args[0];
    step = 1;
    stop = args[1];
  } else {
    start = args[0];
    step = args[1];
    stop = args[2];
  }
  
  return {
    [Symbol.iterator]() {
      let current = start;
      return {
        next() {
          if (current <= stop) {
            const value = current;
            current += step;
            return { value, done: false };
          }
          return { value: undefined, done: true };
        }
      };
    }
  };
};