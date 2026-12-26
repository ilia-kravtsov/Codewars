function vowelShift(text, n) {
  if (!text || text.length === 0) return text;
  
  const vowels = 'aeiouAEIOU';
  const vowelPositions = [];
  const vowelChars = [];
  
  for (let i = 0; i < text.length; i++) {
    if (vowels.includes(text[i])) {
      vowelPositions.push(i);
      vowelChars.push(text[i]);
    }
  }
  
  if (vowelChars.length <= 1) return text;
  
  const shift = ((n % vowelChars.length) + vowelChars.length) % vowelChars.length;
  
  if (shift === 0) return text;
  
  const shiftedVowels = new Array(vowelChars.length);
  
  for (let i = 0; i < vowelChars.length; i++) {
    const newIndex = (i + shift) % vowelChars.length;
    shiftedVowels[newIndex] = vowelChars[i];
  }
  
  const result = text.split('');
  
  for (let i = 0; i < vowelPositions.length; i++) {
    result[vowelPositions[i]] = shiftedVowels[i];
  }
  
  return result.join('');
}