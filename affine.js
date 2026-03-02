const Affine = {
    process: (msg, keyStr, isEnc) => {
        let a, b;
        const keyClean = keyStr.toUpperCase().replace(/[^A-Z0-9]/g, '');

        if (/[A-Z]/.test(keyClean)) {
            a = keyClean.charCodeAt(0) - 65;
            b = keyClean.charCodeAt(1) - 65;
        } else {
            const nums = keyStr.split(/[\s,]+/).filter(v => v).map(Number);
            [a, b] = nums.length === 1 ? [parseInt(keyStr[0]), parseInt(keyStr.slice(1))] : nums;
        }

        const findInv = (val) => {
            for (let i = 0; i < 26; i++) if ((val * i) % 26 === 1) return i;
            return null;
        };

        const aInv = findInv(a);
        if (!isEnc && aInv === null) throw new Error("A-Value has no inverse");

        return msg.toUpperCase().replace(/[^A-Z]/g, '').split('').map(c => {
            const x = c.charCodeAt(0) - 65;
            const res = isEnc ? (a * x + b) % 26 : (aInv * (x - b + 26)) % 26;
            return String.fromCharCode(res + 65);
        }).join('');
    }
};