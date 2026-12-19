function simplify(number){
  const str = number.toString();
  const result = [];
  
  for (let i = 0; i < str.length; i++) {
    const digit = parseInt(str[i]);
    if (digit === 0) continue;
    
    const power = str.length - 1 - i;
    
    if (power === 0) {
      result.push(digit.toString());
    } else {
      result.push(`${digit}*${'1' + '0'.repeat(power)}`);
    }
  }
  
  return result.join('+');
}