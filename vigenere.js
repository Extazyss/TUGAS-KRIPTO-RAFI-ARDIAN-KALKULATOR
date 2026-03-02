const Vigenere = {
    process: (str, secret, isEnc) => {
        const data = str.toUpperCase().replace(/[^A-Z]/g, '');
        const key = secret.toUpperCase().replace(/[^A-Z]/g, '');
        
        if (!key) throw new Error("Key Required");

        return data.split('').map((char, idx) => {
            const p = char.charCodeAt(0) - 65;
            const k = key.charCodeAt(idx % key.length) - 65;
            const res = isEnc ? (p + k) % 26 : (p - k + 26) % 26;
            return String.fromCharCode(res + 65);
        }).join('');
    }
};