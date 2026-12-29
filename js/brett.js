// Spielregeln von Dozy Sort: reine Rechnung ohne Bild. Ein Brett ist eine Liste von Betten, jedes Bett eine Liste von Gästen (0 bis 7), unten zuerst.
export const zufall = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 };
export const WELTLAENGE = 30, WELTEN = 10, LETZTES = WELTLAENGE * WELTEN;
export const ARTEN = ["ruhe", "zuege", "raetsel", "wecker", "schloss", "sofa", "hoch", "dunkel", "eile", "mond"];
export const NEU = { zuege: 8, raetsel: 4, wecker: 12, schloss: 6, mond: 20, sofa: 23, hoch: 43, dunkel: 83, eile: 123 }; // ab diesem Level kommt es vor
// Die ersten zehn Level sind von Hand geplant: erst nur legen, dann alle zwei Level eine neue Regel. [Art, wie viele verschiedene Gäste, Startzahl fürs Mischen]
export const ERSTE = 10, ERST = [["ruhe", 2], ["ruhe", 3], ["ruhe", 3, 15], ["raetsel", 3, 50], ["ruhe", 4, 43], ["schloss", 4, 33], ["raetsel", 4, 46], ["zuege", 4, 58], ["schloss", 5, 7], ["ruhe", 6, 64]];
const VONHAND = { 1: [[0, 0, 0, 1], [1, 1, 1, 0], []], 2: [[0, 0, 1, 1], [1, 1, 2, 2], [2, 2, 0, 0], [], []] };
const kopie = s => s.map(a => a.slice());
// r: h = Gäste je Bett, sofa = Nummer des kleinen Sofas (2 Plätze) oder -1, schloss = Nummer des verschlossenen Bettes oder -1
export const platz = (r, i) => i === r.sofa ? 2 : r.h;
export const voll = (a, h) => a.length === h && a.every(x => x === a[0]);
export const fertig = (s, r) => s.every(a => !a.length || voll(a, r.h));
export const gesperrt = (s, r) => r.schloss >= 0 && !s.some(a => voll(a, r.h)) ? r.schloss : -1;
export const geht = (s, i, j, r) => i !== j && j !== gesperrt(s, r) && s[i].length > 0 && s[j].length < platz(r, j) && (!s[j].length || s[j].at(-1) === s[i].at(-1));
// Trägt alle gleichen Gäste, die oben liegen und noch Platz haben. Wer noch unter der Decke steckt (zu), bleibt liegen.
export function zieh(s, i, j, r, zu = 0) { const t = s.slice(), a = t[i] = t[i].slice(), b = t[j] = t[j].slice(), x = a.at(-1), p = platz(r, j); do b.push(a.pop()); while (a.at(-1) === x && b.length < p && a.length > zu); return t }
// Züge, die etwas bringen: fertige oder einfarbige Betten nicht in leere umräumen
export function zuegeVon(s, r) { const z = [], zu = gesperrt(s, r), leer = s.findIndex((a, i) => !a.length && i !== zu && i !== r.sofa); s.forEach((a, i) => { if (!a.length || voll(a, r.h)) return; const rein = a.every(x => x === a[0]); s.forEach((b, j) => { if (geht(s, i, j, r) && (b.length || (j === leer && (!rein || i === r.sofa)) || (j === r.sofa && !rein))) z.push([i, j]) }) }); return z }
const name = (a, i, r) => (i === r.sofa ? "s" : i === r.schloss ? "l" : "") + a.join(""), wert = (a, h) => { let n = 0; for (let i = 0; i < a.length; i++) if (a[i] !== a[i - 1]) n++; return n - (voll(a, h) ? .4 : 0) - (a.length ? 0 : .3) };
// Strahlsuche nach einem kurzen Weg. wecker = { sorte, bis }: diese Gäste müssen nach höchstens "bis" Zügen zusammen liegen.
export function loese(start, r, wecker = null, breite = 90) {
  if (fertig(start, r)) return []; let strahl = [{ s: start, n: start.map((a, i) => name(a, i, r)), r: 0, vor: null }]; const da = new Set([strahl[0].n.slice().sort().join("|")]);
  for (let tiefe = 1; tiefe <= 90 && strahl.length; tiefe++) { const neu = [];
    for (const vor of strahl) for (const zug of zuegeVon(vor.s, r)) { const [i, j] = zug, s = zieh(vor.s, i, j, r), n = vor.n.slice(); n[i] = name(s[i], i, r); n[j] = name(s[j], j, r); const k = n.slice().sort().join("|"); if (da.has(k)) continue; da.add(k);
      if (wecker && tiefe >= wecker.bis && !s.some(a => voll(a, r.h) && a[0] === wecker.sorte)) continue;
      const z = { s, n, vor, zug, r: vor.r + wert(s[i], r.h) + wert(s[j], r.h) - wert(vor.s[i], r.h) - wert(vor.s[j], r.h) }; if (fertig(s, r)) { const weg = []; for (let q = z; q.vor; q = q.vor) weg.unshift(q.zug); return weg } neu.push(z) }
    strahl = neu.sort((a, b) => a.r - b.r).slice(0, breite) }
  return null }

// ---------- Welche Art hat Level l? ----------
export const weltVon = l => l <= LETZTES ? Math.floor((l - 1) / WELTLAENGE) : (l * 7 + Math.floor(l / 10) * 3) % WELTEN, innen = l => (l - 1) % WELTLAENGE + 1;
export function artVon(l) { if (l <= ERSTE) return ERST[l - 1][0]; for (const a in NEU) if (NEU[a] === l) return a; if (l < 4) return "ruhe"; if (l % 10 === 0) return "mond"; if (l % 5 === 0) return "ruhe"; const A = Object.keys(NEU).filter(a => a !== "mond" && NEU[a] < l); return A[(l - Math.floor(l / 5)) % A.length] }
export function sorten(l, art = artVon(l)) { if (l <= ERSTE && art === ERST[l - 1][0]) return ERST[l - 1][1]; let n = 6; if (art === "hoch") return Math.min(n, l < 90 ? 5 : 6); if (l > 45 && l % 3 === 0 || l > 110 && l % 3 === 1) n = 7; if (art === "mond" && l >= 60) n = l >= 110 ? 8 : 7; if (art === "ruhe" && l > 100) n = 7; if (art === "sofa" || art === "eile") n = Math.min(n, l < 80 ? 5 : 6); return n }
const luftVon = l => Math.max(3, 8 - Math.floor(l / 25)); // mit der Zeit immer knapper
export function aufbau(art, n) { const sofa = art === "sofa" || art === "eile", h = art === "hoch" ? 5 : 4, r = { art, n, h, sofa: sofa ? n + 1 : -1, schloss: art === "schloss" || art === "dunkel" ? n + 1 : -1, max: 0, par: 0, wecker: null, decke: ["raetsel", "dunkel", "mond"].includes(art) ? 2 : 0 }; return r }
// Mischt und sucht, bis ein Brett lösbar ist. saat macht jedes Brett wiederholbar.
export function baue(l, art, n, saat, breite = 90, ab = 0) { const r = aufbau(art, n), luft = luftVon(l); for (let v = ab; ; v++) { const z = zufall(saat * 977 + v * 104729 + 13), x = Array.from({ length: n * r.h }, (_, i) => i % n); for (let i = x.length - 1; i > 0; i--) { const j = z() * (i + 1) | 0; [x[i], x[j]] = [x[j], x[i]] } const b = Array.from({ length: n }, (_, i) => x.slice(i * r.h, (i + 1) * r.h)); b.push([], []); if (b.some(a => voll(a, r.h))) continue; const p = loese(b, r, null, breite); if (!p) { if (v - ab > 400) return baue(l, "zuege", n, saat, breite); continue } return { ...regle(b, r, p, art, luft), v } } }
function regle(b, r, p, art, luft) { r.par = p.length; if (art !== "ruhe") r.max = p.length + luft + (r.decke ? 5 : 0) + (r.schloss >= 0 || r.sofa >= 0 ? 2 : 0) + (art === "wecker" ? 2 : 0); if (["wecker", "mond", "eile"].includes(art)) { let s = b, k = 0; for (; !s.some(a => voll(a, r.h)); k++) s = zieh(s, ...p[k], r); r.wecker = { sorte: s.find(a => voll(a, r.h))[0], bis: k + Math.max(3, luft - 2) + (r.decke ? 3 : 0) } } return { f: b, r, plan: p } }
// Jedes Level hat sein festes Brett; extra zählt, wie oft neu gemischt wurde
export const level = (l, extra = 0) => { const art = artVon(l), hand = !extra && VONHAND[l]; if (hand) { const r = aufbau(art, sorten(l, art)); r.leer = hand.length - r.n; const p = loese(hand, r); return { l, ...regle(kopie(hand), r, p, art, 8), v: 0 } } const b = { l, ...baue(l, art, sorten(l, art), (l <= ERSTE ? ERST[l - 1][2] ?? l : l) + extra * 5003) }; if (l < NEU.zuege) b.r.max = 0; return b }; // Züge zählen erst, wenn die Regel erklärt ist
// Rätsel des Tages: für alle am selben Tag gleich
export const tagesart = d => ["zuege", "raetsel", "sofa", "wecker", "hoch", "dunkel", "mond"][d % 7];
export function tagesbrett(d) { const art = tagesart(d); return { ...baue(70, art, art === "hoch" || art === "sofa" ? 5 : art === "mond" ? 7 : 6, 900000 + d), tag: d } }

// ---------- Ein laufendes Spiel ----------
export const starte = b => ({ f: kopie(b.f), anfang: kopie(b.f), r: b.r, zu: b.f.map((a, i) => a.length ? b.r.decke : 0), zuege: 0, extra: 0, alt: [], plan: b.plan ?? null });
export const rest = s => s.r.max ? s.r.max + s.extra - s.zuege : null, weckerRest = s => s.r.wecker && !s.f.some(a => voll(a, s.r.h) && a[0] === s.r.wecker.sorte) ? s.r.wecker.bis + s.extra - s.zuege : null;
export function ende(s, zurueck = 0) { if (fertig(s.f, s.r)) return "sieg"; const w = weckerRest(s), z = rest(s); if (w !== null && w <= 0) return "wecker"; if (z !== null && z <= 0) return "zuege"; if (!zuegeVon(s.f, s.r).length && !(zurueck && s.alt.length)) return "fest"; return null }
export function zug(s, i, j) { if (!geht(s.f, i, j, s.r)) return null; const vor = s.f[i].length, nach = zieh(s.f, i, j, s.r, s.zu[i]), n = vor - nach[i].length; if (zieh(s.f, i, j, s.r)[i].length !== nach[i].length || !(s.plan?.[0]?.[0] === i && s.plan[0][1] === j)) s.plan = null; else s.plan = s.plan.slice(1); s.alt.push(kopie(s.f)); s.f = nach; s.zuege++; let auf = false; if (s.zu[i] >= nach[i].length && s.zu[i] > 0) { s.zu[i] = Math.max(0, nach[i].length - 1); auf = true } return { n, auf, voll: voll(nach[j], s.r.h), gast: nach[j][0] } }
export function zurueck(s) { if (!s.alt.length) return null; const jetzt = s.f; s.f = s.alt.pop(); s.zuege--; s.plan = null; const i = jetzt.findIndex((a, k) => a.length > s.f[k].length), j = s.f.findIndex((a, k) => a.length > jetzt[k].length); return { i, j, n: s.f[j].length - jetzt[j].length } }
export function tipp(s) { const w = weckerRest(s); s.plan ??= loese(s.f, s.r, w === null ? null : { sorte: s.r.wecker.sorte, bis: w }) ?? loese(s.f, s.r); return s.plan?.[0] ?? null }
export const sterne = s => !s.r.par || s.zuege <= s.r.par + 1 ? 3 : s.zuege <= s.r.par + 4 ? 2 : 1;
// Gespeichertes Brett prüfen: nichts Kaputtes oder Fremdes übernehmen
export function heilBrett(q) { try { const g = (n, m = 999) => Number.isInteger(n) && n >= 0 && n <= m, R = q.r, n = R.n; if (!g(n, 8) || n < 2 || !ARTEN.includes(R.art)) return null; const r = { ...aufbau(R.art, n), max: g(R.max) ? R.max : 0, par: g(R.par) ? R.par : 0, ...(R.leer === 1 ? { leer: 1 } : {}), wecker: R.wecker && g(R.wecker.sorte, n - 1) && g(R.wecker.bis) ? { sorte: R.wecker.sorte, bis: R.wecker.bis } : null }, bett = n + (R.leer === 1 && R.art === "ruhe" ? 1 : 2), gut = b => { if (!Array.isArray(b) || b.length !== bett) return false; const z = Array(n).fill(0); for (let i = 0; i < b.length; i++) { if (!Array.isArray(b[i]) || b[i].length > platz(r, i)) return false; for (const x of b[i]) { if (!g(x, n - 1)) return false; z[x]++ } } return z.every(k => k === r.h) }; if (!gut(q.f) || !gut(q.anfang) || !Array.isArray(q.alt) || q.alt.length > 200 || !q.alt.every(gut) || !Array.isArray(q.zu) || q.zu.length !== bett || !q.zu.every(x => g(x, 4)) || !g(q.zuege) || !g(q.extra)) return null; return { f: kopie(q.f), anfang: kopie(q.anfang), r, zu: q.zu.slice(), zuege: q.zuege, extra: q.extra, alt: q.alt.map(kopie), plan: null } } catch { return null } }
