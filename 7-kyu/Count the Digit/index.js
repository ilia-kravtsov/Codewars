function nbDig(n, d) {
    let count = 0;
    
    for (let k = 0; k <= n; k++) {
        const square = (k * k).toString();
        
        for (let i = 0; i < square.length; i++) {
            if (square[i] === d.toString()) {
                count++;
            }
        }
    }
    
    return count;
}