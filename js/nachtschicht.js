// Regeln der Nachtschicht: Alle paar Züge kommen neue Gäste und legen sich auf irgendein Bett mit Platz. Volle Betten werden frei.
import { geht, zieh, voll, zufall } from "./brett.js";
export const BETTEN = 7, JE = 3; export const sorten = n => n < 5 ? 4 : n < 14 ? 5 : n < 30 ? 6 : n < 55 ? 7 : 8, welle = n => n < 4 ? 2 : n < 40 ? 3 : 4;
export function neueNacht(saat = Math.random() * 1e9 | 0) { const z = zufall(saat), s = { f: Array.from({ length: BETTEN }, () => []), r: { h: 4, n: 4, sofa: -1, schloss: -1, max: 0, par: 0, wecker: null, decke: 0 }, zu: Array(BETTEN).fill(0), extra: 0, zuege: 0, punkte: 0, bis: JE, z, naechste: [] }; for (let i = 0; i < 9; i++) { const b = [...s.f.keys()].filter(k => s.f[k].length < 3); lege(s, b[z() * b.length | 0], z() * 4 | 0) } vorschau(s); return s }
const lege = (s, i, g) => { if (s.f[i].length === 3 && s.f[i].every(x => x === g)) g = (g + 1) % 4; s.f[i].push(g) };
// Nicht rein zufällig: Sorten, von denen schon viele da sind, kommen etwas öfter, damit Betten voll werden können
const vorschau = s => { const n = sorten(s.punkte), k = welle(s.punkte), da = Array(n).fill(1); s.f.flat().forEach(g => { if (g < n && da[g] % 4) da[g] += .8 }); s.naechste = Array.from({ length: k }, () => { let q = s.z() * da.reduce((a, b) => a + b); return Math.max(0, da.findIndex(v => (q -= v) < 0)) }) };
export const kann = (s, i, j) => geht(s.f, i, j, s.r);
export function ziehe(s, i, j) { if (!kann(s, i, j)) return null; const vor = s.f[i].length; s.f = zieh(s.f, i, j, s.r); s.zuege++; s.bis--; return { n: vor - s.f[i].length, voll: voll(s.f[j], 4) } }
export const leere = (s, j) => { s.f[j] = []; s.punkte++ };
// Neue Gäste: gibt [[Bett, Gast], …] zurück oder null, wenn kein Platz mehr ist. Volle Betten sind vorher schon geleert.
export function kommen(s) { const L = [], frei = s.f.reduce((a, b) => a + 4 - b.length, 0); if (frei < s.naechste.length) return null; for (const g of s.naechste) { const b = [...s.f.keys()].filter(k => s.f[k].length < 4 && !(s.f[k].length === 3 && s.f[k].every(x => x === g))), w = b.length ? b : [...s.f.keys()].filter(k => s.f[k].length < 4), kl = Math.min(...w.map(k => s.f[k].length)), wo = w.filter(k => s.f[k].length <= kl + 1), i = wo[s.z() * wo.length | 0]; s.f[i] = [...s.f[i], g]; L.push([i, g]) } s.bis = JE; vorschau(s); return L }
export const fest = s => { for (let i = 0; i < BETTEN; i++) for (let j = 0; j < BETTEN; j++) if (kann(s, i, j) && !(s.f[i].every(x => x === s.f[i][0]) && !s.f[j].length)) return false; return true };
