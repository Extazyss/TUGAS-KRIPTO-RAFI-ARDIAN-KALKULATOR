const Playfair = {
    buildGrid: (key) => {
        const abc = "ABCDEFGHIKLMNOPQRSTUVWXYZ";
        const raw = (key.toUpperCase().replace(/J/g, "I") + abc).replace(/[^A-Z]/g, "");
        const unique = [...new Set(raw)];
        return Array.from({length: 5}, (_, i) => unique.slice(i * 5, i * 5 + 5));
    },

    process: (text, key, isEnc) => {
        const grid = Playfair.buildGrid(key);
        const find = (c) => {
            for(let r=0; r<5; r++) {
                const col = grid[r].indexOf(c);
                if(col !== -1) return [r, col];
            }
        };

        const input = text.toUpperCase().replace(/J/g, "I").replace(/[^A-Z]/g, "");
        let pairs = [];
        
        if (isEnc) {
            for(let i=0; i<input.length; i++) {
                let a = input[i], b = input[i+1];
                if (a === b || !b) { pairs.push(a + 'X'); } 
                else { pairs.push(a + b); i++; }
            }
        } else {
            for(let i=0; i<input.length; i+=2) pairs.push(input[i] + input[i+1]);
        }

        const move = isEnc ? 1 : 4;
        const res = pairs.map(p => {
            const [r1, c1] = find(p[0]), [r2, c2] = find(p[1]);
            if (r1 === r2) return grid[r1][(c1+move)%5] + grid[r2][(c2+move)%5];
            if (c1 === c2) return grid[(r1+move)%5][c1] + grid[(r2+move)%5][c2];
            return grid[r1][c2] + grid[r2][c1];
        }).join('');

        return (!isEnc && res.endsWith('X')) ? res.slice(0, -1) : res;
    }
};