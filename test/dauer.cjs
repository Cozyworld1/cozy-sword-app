// Schätzt, wie lange Dozy Sort hält. Zuglängen kommen vom echten Löser, das Tempo eines Menschen ist angenommen (2,2 s je Zug, 20 % Umwege, jedes 5. knappe Level zweimal).
// Start: node test/dauer.cjs. Nach jedem Update laufen lassen und den Verlauf in DAUER.md ergänzen.
const { chromium } = require("playwright"), path = require("path");
const ARTEN = { gemuetlich: [2, 8], normal: [3, 12], viel: [4, 25] };
(async () => {
  const b = await chromium.launch(), p = await b.newPage(); await p.goto("file://" + path.join(__dirname, "..", "index.html"));
  const erg = await p.evaluate(ARTEN => {
    const zug = {}; for (const a of ["ruhe", "zuege", "bombe", "boss", "schloss", "raetsel"]) { const l = Array.from({ length: 60 }, (_, i) => i + 20).filter(l => levelArt(l) === a).slice(0, 4); zug[a] = l.reduce((n, l) => n + baue(l).p.length, 0) / l.length }
    const aus = {}, moebel = Object.values(MOEBEL).map(m => m[1]).filter(Boolean).sort((a, b) => a - b), welten = freiAb(WELTEN.length - 1);
    for (const [art, [mal, min]] of Object.entries(ARTEN)) { const laeufe = [];
      for (let r = 0; r < 25; r++) {
        let l = 1, geld = 50, m = 0, aktiv = 0, siege = 0; const z = {}, st = new Set();
        const tuete = () => { const fehlt = ALLE.filter(x => !st.has(x)), a = fehlt.length && Math.random() < .8 ? fehlt : ALLE, x = a[Math.random() * a.length | 0]; if (st.has(x)) geld += DOPPELT; else { st.add(x); if (SEITEN.find(s => s.includes(x)).every(x => st.has(x))) geld += SEITE_LOHN } aktiv += 6 };
        for (let tag = 1; tag < 400 && !z.alles; tag++) { let heute = 0;
          for (let s = 0; s < mal; s++) { const ende = aktiv + min * 60; while (aktiv < ende) {
            const a = levelArt(l), hart = a !== "ruhe"; aktiv += 10 + zug[a] * 1.2 * 2.2 * (l < 4 ? .6 : 1) * (hart && Math.random() < .2 ? 1.8 : 1) + (l % 3 === 0 ? 20 : 0);
            siege++; heute++; geld += 5 + 2 * 2.4 + (a === "boss" ? 15 : 0); if (siege % 3 === 0 || a === "boss") tuete(); if (heute === 4) { geld += 45; tuete() } l++;
            while (m < moebel.length && geld >= moebel[m]) { geld -= moebel[m++]; aktiv += 15 }
            const setz = (k, w) => { if (w && !z[k]) z[k] = [tag, aktiv / 3600, l - 1] }; setz("welten", l >= welten); setz("album", st.size === ALLE.length); setz("zimmer", m === moebel.length); setz("alles", z.welten && z.album && z.zimmer); if (z.alles) break } if (z.alles) break }
        } laeufe.push(z) }
      const mitte = (k, i) => laeufe.map(z => z[k][i]).sort((a, b) => a - b)[12]; aus[art] = Object.fromEntries(["welten", "album", "zimmer", "alles"].map(k => [k, `Tag ${mitte(k, 0)}, ${mitte(k, 1).toFixed(1)} Std., Level ${mitte(k, 2)}`])) }
    return aus }, ARTEN);
  console.log(erg); await b.close();
})();
