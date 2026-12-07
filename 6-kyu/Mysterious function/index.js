var getNum = function(n) {
    var holes = [1, 0, 0, 0, 0, 0, 1, 0, 2, 1];
  
    return String(n).split('').reduce(function(sum, d) {
        return sum + holes[+d];
    }, 0);
  
};