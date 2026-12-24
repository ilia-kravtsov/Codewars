function one_two_three() {
  while (true) {
    const a = one_two();
    const b = one_two();
    const val = (a - 1) * 2 + (b - 1); 
    if (val < 3) return val + 1;       
  }
}