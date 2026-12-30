function sort(sentence) {
  const words = sentence
    .split(/\s+/)
    .map(w => w.replace(/[^a-zA-Z]/g, ''))
    .filter(w => w.length > 0);
​
  const lower = words.filter(w => /^[a-z]/.test(w)).sort();
  const upper = words.filter(w => /^[A-Z]/.test(w)).sort().reverse();
​
  return [...lower, ...upper].join(' ');
}