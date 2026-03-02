const executeCipher = (isEnc) => {
    const raw = document.getElementById('inputText').value;
    const key = document.getElementById('cipherKey').value;
    const type = document.getElementById('cipherMethod').value;
    const out = document.getElementById('outputText');

    out.style.color = "#10b981"; 

    if (!raw || !key) return alert("System Error: Input or Key missing!");

    try {
        let result = "";
        const core = {
            vigenere: () => Vigenere.process(raw, key, isEnc),
            affine: () => Affine.process(raw, key, isEnc),
            playfair: () => Playfair.process(raw, key, isEnc),
            hill: () => Hill.process(raw, key, isEnc),
            enigma: () => Enigma.process(raw, key, isEnc)
        };

        result = core[type] ? core[type]() : "Unknown Protocol";
        animateConsole(result);

    } catch (err) {
        out.innerText = "CRITICAL_ERROR: " + err.message;
        out.style.color = "#ef4444";
    }
};

const animateConsole = (text) => {
    const out = document.getElementById('outputText');
    out.innerText = "";
    let i = 0;
    const tick = () => {
        if (i < text.length) {
            out.innerText += text[i++];
            setTimeout(tick, 20);
        }
    };
    tick();
};

const toClipboard = () => {
    const content = document.getElementById('outputText').innerText;
    navigator.clipboard.writeText(content).then(() => alert("Buffer Copied!"));
};