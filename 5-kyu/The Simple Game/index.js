function solve(game) {
    const length = game.length;
    if (length === 0) return [[]];
​
    const digits = Array.from(game, Number);
    const distance = Array.from({ length }, () => Array(10).fill(Infinity));
​
    for (let index = length - 1; index >= 0; index--) {
        const remaining = length - index;
​
        for (let first = 1; first <= digits[index]; first++) {
            if (first === remaining) {
                distance[index][first] = 1;
                continue;
            }
​
            for (let move = 1; move <= first && move < remaining; move++) {
                const next = index + move;
                const nextFirst = digits[next] - move;
​
                if (nextFirst > 0) {
                    distance[index][first] = Math.min(
                        distance[index][first],
                        1 + distance[next][nextFirst]
                    );
                }
            }
        }
    }
​
    if (distance[0][digits[0]] === Infinity) return [];
​
    const solutions = [];
    const path = [];