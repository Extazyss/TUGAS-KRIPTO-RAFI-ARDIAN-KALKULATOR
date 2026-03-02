const Hill = {
    getInv: (n, m) => {
        n = (n % m + m) % m;
        for (let x = 1; x < m; x++) if ((n * x) % m === 1) return x;
        return null;
    },

    process: (text, keyIn, isEnc) => {
        let k = [];
        const cleanK = keyIn.toUpperCase().replace(/[^A-Z0-9]/g, '');
        
        if (/[A-Z]/.test(cleanK)) {
            k = cleanK.split('').slice(0, 4).map(c => c.charCodeAt(0) - 65);
        } else {
            const n = keyIn.split(/[\s,]+/).filter(v => v).map(Number);
            k = (n.length === 1 && cleanK.length === 4) ? cleanK.split('').map(Number) : n;
        }

        const msg = text.toUpperCase().replace(/[^A-Z]/g, '') + (text.length % 2 !== 0 ? 'X' : '');
        let mat = k;
        const det = ((k[0] * k[3] - k[1] * k[2]) % 26 + 26) % 26;

        if (!isEnc) {
            const dInv = Hill.getInv(det, 26);
            if (!dInv) throw new Error("Matrix Inversion Failed");
            mat = [k[3]*dInv, -k[1]*dInv, -k[2]*dInv, k[0]*dInv].map(v => (v % 26 + 26) % 26);
        }

        let out = "";
        for (let i = 0; i < msg.length; i += 2) {
            const p = [msg.charCodeAt(i) - 65, msg.charCodeAt(i+1) - 65];
            out += String.fromCharCode(((mat[0]*p[0] + mat[1]*p[1]) % 26) + 65);
            out += String.fromCharCode(((mat[2]*p[0] + mat[3]*p[1]) % 26) + 65);
        }

        return (isEnc && (det % 2 === 0 || det === 13)) ? "(LOW_ENTROPY) " + out : out;
    }
};