function getFunction(sequence) {
  const diff = sequence[1] - sequence[0];
  for (let i = 2; i < sequence.length; i++) {
    if (sequence[i] - sequence[i - 1] !== diff) {
      return "Non-linear sequence";
    }
  }
  
  const n = diff;         
  const m = sequence[0];  
  
  let result = "f(x) = ";
  
  if (n === 0) {
    return result + m;
  } else if (n === 1) {
    result += "x";
  } else if (n === -1) {
    result += "-x";
  } else {
    result += n + "x";
  }
  
  if (m !== 0) {
    if (m > 0) {
      result += " + " + m;
    } else {
      result += " - " + Math.abs(m);
    }
  }
  
  return result;
}