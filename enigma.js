const Enigma = {
    gears: ["EKMFLGDQVZNTOWYHXUSPAIBRCJ", "AJDKSIRUXBLHWTMCQGZNPYFVOE", "BDFHJLCPRTXVZNYEIWGAKMUSQO"],
    mirror: "YRUHQSLDPXNGOKMIEBFZCWVJAT",

    process: (str, keyIn) => {
        let p = keyIn.toUpperCase().replace(/[^A-Z0-9]/g, '').split('')
                   .map(v => isNaN(v) ? v.charCodeAt(0)-65 : parseInt(v));
        
        if (p.length < 3) throw new Error("Rotor Mismatch");

        return str.toUpperCase().replace(/[^A-Z]/g, '').split('').map(char => {
            p[0] = (p[0] + 1) % 26;
            if (p[0] === 0) p[1] = (p[1] + 1) % 26;

            let s = char.charCodeAt(0) - 65;
            // Passthrough
            for (let i = 0; i < 3; i++) s = Enigma.route(s, Enigma.gears[i], p[i], true);
            s = Enigma.mirror.charCodeAt(s) - 65;
            for (let i = 2; i >= 0; i--) s = Enigma.route(s, Enigma.gears[i], p[i], false);
            
            return String.fromCharCode(s + 65);
        }).join('');
    },

    route: (s, w, pos, fwd) => {
        if (fwd) return (w.charCodeAt((s + pos) % 26) - 65 - pos + 26) % 26;
        const target = String.fromCharCode(((s + pos) % 26) + 65);
        return (w.indexOf(target) - pos + 26) % 26;
    }
};