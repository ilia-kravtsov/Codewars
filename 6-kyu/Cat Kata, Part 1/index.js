function peacefulYard(yard, minDistance) {
    const cats = [];
  
    for (let row = 0; row < yard.length; row++) {
        for (let col = 0; col < yard[row].length; col++) {
            const cell = yard[row][col];
            if (cell === 'L' || cell === 'M' || cell === 'R') {
                cats.push([row, col]);
            }
        }
    }
    
    for (let i = 0; i < cats.length; i++) {
        for (let j = i + 1; j < cats.length; j++) {
            const dr = cats[i][0] - cats[j][0];
            const dc = cats[i][1] - cats[j][1];
            const distance = Math.sqrt(dr * dr + dc * dc);
            if (distance < minDistance) {
                return false;
            }
        }
    }
    
    return true;
}