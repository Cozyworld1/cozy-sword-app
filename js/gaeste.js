// Die Schlafgäste: 60 kleine Dösis und Dozy, der Kater. Jeder liegt wie ein warmes Brötchen da. Ursprung = Mitte unten, etwa 112 breit und 72 hoch.
import { Stift, kurve, oval, kasten, linie, vieleck, schieb, hell, dunkel, misch, LINIE, PI, sin, cos, zufall } from "./stift.js"; import { stern } from "./huete.js";
const K = (...p) => kurve(p), L = (...p) => kurve(p, false), Z = { l: 0 }, F = { b: 3.4, l: 0 }, F2 = { b: 2.6, l: 0 };
const beide = f => { f(-1); f(1) };
const LAIB = [[-54, -7], [-59, -30], [-47, -58], [-19, -71], [19, -71], [47, -58], [59, -30], [54, -7], [30, 2], [-30, 2]];
const FORM = {
  laib: kurve(LAIB), rund: K([-52, -7], [-60, -32], [-48, -62], [-19, -76], [19, -76], [48, -62], [60, -32], [52, -7], [29, 2], [-29, 2]),
  toast: K([-50, -4], [-51, -34], [-60, -52], [-46, -72], [-18, -74], [0, -71], [18, -74], [46, -72], [60, -52], [51, -34], [50, -4], [26, 2], [-26, 2]),
  zitrone: K([-46, -6], [-58, -24], [-70, -32], [-58, -44], [-44, -61], [-18, -71], [18, -71], [44, -61], [58, -44], [70, -32], [58, -24], [46, -6], [26, 2], [-26, 2]),
  stern: K([-46, 0], [-50, -20], [-68, -42], [-38, -52], [-16, -70], [0, -86], [16, -70], [38, -52], [68, -42], [50, -20], [46, 0], [20, -1], [-20, -1]),
  wolke: K([-50, -2], [-62, -16], [-60, -36], [-46, -44], [-44, -62], [-24, -70], [-8, -64], [6, -78], [30, -74], [38, -58], [54, -54], [62, -36], [60, -14], [48, -1], [20, 2], [-20, 2]),
  moos: K([-54, -4], [-63, -14], [-56, -24], [-64, -36], [-52, -44], [-54, -58], [-38, -60], [-32, -74], [-16, -68], [0, -80], [14, -69], [30, -76], [36, -62], [53, -60], [52, -45], [64, -37], [56, -25], [63, -14], [54, -4], [28, 2], [-28, 2])
};
// Ohren und alles, was hinter dem Körper sitzt
const HINTEN = {
  katze: (s, c) => beide(k => s.form(K([k * 20, -62], [k * 34, -92, 1], [k * 54, -84], [k * 54, -44]), c.f, { l: 0, in: q => q.flaeche(K([k * 30, -64], [k * 37, -83, 1], [k * 48, -76], [k * 48, -54]), c.ohr ?? "#f2b4ac") })),
  fuchs: (s, c) => beide(k => s.form(K([k * 16, -62], [k * 37, -100, 1], [k * 58, -44]), c.f, { l: 0, in: q => q.flaeche(K([k * 28, -84], [k * 37, -104, 1], [k * 50, -80]), dunkel(c.f, 1.1)).flaeche(K([k * 26, -62], [k * 36, -84, 1], [k * 48, -54]), c.b) })),
  baer: (s, c) => beide(k => s.form(oval(k * 38, -68, 16, 15), c.of ?? c.f, { l: 0, in: q => q.flaeche(oval(k * 38, -66, 9, 8), c.ohr ?? hell(c.f, .5)) })),
  maus: (s, c) => beide(k => s.form(oval(k * 43, -70, 23, 22), c.f, { l: 0, in: q => q.flaeche(oval(k * 43, -69, 14, 13), c.ohr ?? "#f4bdb8") })),
  hase: (s, c) => beide(k => s.form(K([k * 22, -66], [k * 38, -86], [k * 64, -86], [k * 76, -66], [k * 72, -44], [k * 60, -44], [k * 54, -62], [k * 38, -58]), c.f, { l: 0, in: q => q.flaeche(K([k * 40, -78], [k * 60, -78], [k * 68, -62], [k * 66, -50], [k * 58, -64]), c.ohr ?? "#f7bcc0") })),
  hund: (s, c) => beide(k => s.form(K([k * 36, -66], [k * 58, -66], [k * 72, -44], [k * 66, -20], [k * 54, -24], [k * 48, -44]), c.of ?? dunkel(c.f, .5), { l: 0 })),
  reh: (s, c) => { beide(k => { s.strich(L([k * 20, -66], [k * 24, -84], [k * 38, -92]), 7, undefined, 0).strich(L([k * 24, -82], [k * 16, -92]), 6, undefined, 0).strich(L([k * 20, -66], [k * 24, -84], [k * 37, -91]), 3, "#b98a5c", 0) }); beide(k => s.form(K([k * 34, -62], [k * 56, -76], [k * 74, -68, 1], [k * 62, -50], [k * 44, -48]), c.f, { l: 0, in: q => q.flaeche(K([k * 44, -62], [k * 58, -70], [k * 68, -66], [k * 56, -56]), "#f6c0b4") })) },
  igel: (s, c) => { const P = []; for (let i = 0; i <= 12; i++) { const w = PI * (1.06 + .88 * i / 12) - PI * 0, x = cos(w) * 66, y = -20 + sin(w) * 66; P.push([x * .9, y * .9 + 2], [cos(w + .1) * 74, -20 + sin(w + .1) * 68, 1]) } s.form(kurve([...P, [58, -4], [-58, -4]]), c.st ?? "#8a6248", { l: 0 }) },
  eule: (s, c) => { beide(k => s.form(K([k * 24, -64], [k * 52, -90, 1], [k * 56, -52]), c.st ?? dunkel(c.f, .4), Z)); beide(k => s.form(K([k * 46, -48], [k * 70, -34], [k * 66, -6], [k * 48, -4]), c.st ?? dunkel(c.f, .4), Z)) },
  biene: (s, c) => beide(k => { s.form(K([k * 30, -58], [k * 46, -92], [k * 74, -86], [k * 72, -58], [k * 50, -46]), "#e8f4f8", { ...F, a: .92 }); if (!c.uu) s.strich(L([k * 10, -68], [k * 14, -84], [k * 24, -88]), 3.6, undefined, 0).punkt(k * 25, -88, 4.4) }),
  fluegel: (s, c) => beide(k => s.form(K([k * 34, -52], [k * 60, -84, 1], [k * 82, -72], [k * 78, -50, 1], [k * 68, -48], [k * 66, -30, 1], [k * 48, -30]), c.st ?? dunkel(c.f, .4), Z)),
  schal: (s, c) => beide(k => s.form(K([k * 40, -30], [k * 74, -44], [k * 80, -18], [k * 46, -6]), c.st, Z)),
  axolotl: (s, c) => beide(k => { for (const [w, l] of [[-.95, 34], [-.45, 38], [.05, 34]]) { const q = s.x; q.save(); q.translate(k * 44, -44); q.scale(k, 1); q.rotate(w); s.form(K([0, -7], [l * .6, -11], [l, 0], [l * .6, 9], [0, 7]), c.st ?? "#e2657e", F); q.restore() } }),
  frosch: (s, c) => beide(k => s.form(oval(k * 29, -68, 18, 18), c.f, { l: 0 })),
  krabbe: (s, c) => beide(k => { s.strich(L([k * 48, -30], [k * 66, -44]), 9, undefined, 0).strich(L([k * 48, -30], [k * 66, -44]), 5, c.f, 0); s.form(K([k * 56, -52], [k * 60, -76], [k * 74, -82, 1], [k * 72, -66, 1], [k * 86, -72, 1], [k * 82, -50], [k * 68, -42]), c.f, Z) }),
  oktopus: (s, c) => beide(k => { s.form(K([k * 40, -26], [k * 62, -20], [k * 78, -28], [k * 86, -18], [k * 76, -4], [k * 52, 0], [k * 38, -4]), c.f, Z); s.form(K([k * 26, -14], [k * 44, -8], [k * 58, -2], [k * 54, 8], [k * 36, 7], [k * 20, 2]), c.f, Z); s.punkt(k * 72, -13, 2.6, dunkel(c.f, .5)).punkt(k * 62, -8, 2.2, dunkel(c.f, .5)) }),
  flosse: (s, c) => beide(k => s.form(K([k * 46, -36], [k * 74, -34], [k * 78, -14], [k * 50, -10]), c.of ?? c.f, Z)),
  kugelfisch: (s, c) => { const P = []; for (let i = 0; i < 22; i++) { const w = i / 22 * PI * 2; P.push([cos(w) * 58, -36 + sin(w) * 38], [cos(w + .14) * 70, -36 + sin(w + .14) * 47, 1]) } s.form(kurve(P), dunkel(c.f, .35), { ...F, s: 0 }) },
  schildkroete: (s, c) => s.form(K([-56, -20], [-52, -62], [-22, -86], [22, -86], [52, -62], [56, -20]), c.st, { l: 0, in: q => { for (const [x, y] of [[-34, -62], [0, -76], [34, -62]]) q.form(vieleck([[x - 12, y], [x - 6, y - 10], [x + 6, y - 10], [x + 12, y], [x + 6, y + 10], [x - 6, y + 10]], 4), hell(c.st, .25), { b: 2, l: 0, s: 0 }) } }),
  drache: (s, c) => { HINTEN.fluegel(s, { ...c, st: c.st }); beide(k => s.form(K([k * 14, -66], [k * 26, -90, 1], [k * 34, -62]), "#fff0cc", F)) },
  fledermaus: (s, c) => { beide(k => s.form(K([k * 40, -54], [k * 62, -76, 1], [k * 90, -56, 1], [k * 82, -44], [k * 80, -26, 1], [k * 66, -32], [k * 56, -16, 1], [k * 46, -24]), dunkel(c.f, .45), Z)); HINTEN.fuchs(s, c) },
  ring: (s, c) => s.form(oval(0, -30, 80, 17, -.14), c.st, { l: 0 }),
  komet: (s, c) => { for (const [dy, l, f] of [[-52, 40, "#fff2b0"], [-34, 52, "#ffd98a"], [-16, 38, "#ffb88a"]]) s.form(K([30, dy - 10], [52 + l * .6, dy - 16], [48 + l, dy - 12, 1], [52 + l * .5, dy + 4], [30, dy + 10]), f, F) },
  antennen: (s, c) => c.uu || beide(k => { s.strich(L([k * 14, -66], [k * 20, -84], [k * 34, -90]), 4.4, undefined, 0); s.form(oval(k * 37, -91, 7, 7), c.st ?? "#ffd75e", F) }),
  blume: (s, c) => { for (let i = 0; i < 9; i++) { const w = PI + i / 8 * PI; s.form(oval(cos(w) * 58, -26 + sin(w) * 52, 21, 14, w), c.st, F) } },
  schaf: (s, c) => { beide(k => s.form(K([k * 46, -50], [k * 72, -56], [k * 80, -40], [k * 60, -32], [k * 46, -36]), c.of, Z)) },
  elefant: (s, c) => beide(k => s.form(K([k * 34, -62], [k * 60, -82], [k * 86, -62], [k * 82, -28], [k * 60, -14], [k * 44, -26]), c.f, { l: 0, in: q => q.flaeche(K([k * 48, -60], [k * 62, -70], [k * 76, -56], [k * 72, -34], [k * 58, -26]), "#f3bcc0") })),
  schnecke: (s, c) => { beide(k => { s.strich(L([k * 14 - 22, -60], [k * 18 - 22, -88]), 4.4, undefined, 0); s.form(oval(k * 18 - 22, -91, 6, 6), c.f, F2) }); s.form(oval(34, -52, 36, 34), c.st, { l: 0, in: q => q.strich(L([34, -50], [44, -58], [36, -70], [18, -62], [16, -42], [36, -28], [58, -40], [58, -64]), 3.4, dunkel(c.st, .7)) }) },
  kaktus: (s, c) => beide(k => s.form(K([k * 46, -26], [k * 66, -26], [k * 72, -42], [k * 70, -66], [k * 82, -70], [k * 88, -52], [k * 84, -26], [k * 66, -10], [k * 48, -10]), c.f, Z)),
  vogel: (s, c) => { beide(k => s.form(K([k * 44, -46], [k * 68, -34], [k * 74, -10], [k * 52, -10]), c.st ?? dunkel(c.f, .3), Z)); for (const [x, w] of [[-7, -.35], [6, .25]]) s.form(schieb(K([0, 4], [-6, -10], [0, -20], [6, -9]), x, -68, 1, w), c.f, F) },
  pinguin: (s, c) => beide(k => s.form(K([k * 46, -48], [k * 72, -30], [k * 70, -8], [k * 50, -8]), c.f, Z)),
  robbe: (s, c) => beide(k => s.form(K([k * 44, -22], [k * 78, -22], [k * 82, -4], [k * 50, 0]), c.f, Z)),
  wal: (s, c) => { s.strich(L([0, -70], [-2, -84], [-14, -92]), 4, "#8fc8e8").strich(L([0, -70], [2, -84], [14, -92]), 4, "#8fc8e8"); HINTEN.flosse(s, c) },
  lama: (s, c) => beide(k => s.form(K([k * 24, -66], [k * 30, -96], [k * 44, -90], [k * 46, -62]), c.f, { l: 0, in: q => q.flaeche(K([k * 30, -70], [k * 34, -88], [k * 41, -84], [k * 40, -66]), "#f4bcb0") }))
};
// Muster auf dem Körper
const MUSTER = {
  kerne: (q, c) => { for (const [x, y] of [[-40, -46], [-22, -62], [0, -66], [22, -62], [40, -46], [-46, -22], [46, -22], [-30, -12], [30, -12]]) q.form(oval(x, y, 2.4, 3.6), "#ffe9a8", { b: 0, s: 0, h: 0, glatt: 1 }) },
  streifen: (q, c) => { for (const x of [-44, -14, 16, 46]) q.flaeche(K([x - 7, -84], [x + 7, -84], [x + 9, -40], [x + 6, 6], [x - 7, 6], [x - 9, -40]), c.m, .95) },
  punkte: (q, c) => { for (const [x, y, r] of [[-40, -54, 8], [38, -58, 9], [-50, -22, 7], [50, -24, 7], [0, -70, 7]]) q.flaeche(oval(x, y, r, r * .92), c.m) },
  bauch: (q, c) => q.flaeche(K([-38, 6], [-44, -14], [-30, -34], [0, -38], [30, -34], [44, -14], [38, 6]), c.b),
  maske: (q, c) => { q.flaeche(K([-52, 6], [-60, -20], [-42, -38], [-14, -24], [0, -30], [14, -24], [42, -38], [60, -20], [52, 6]), c.b) },
  brille: (q, c) => { beide(k => q.flaeche(oval(k * 20, -36, 15, 13, k * -.4), c.m)) },
  waschbaer: (q, c) => { q.flaeche(K([-60, -40], [-30, -50], [0, -38], [30, -50], [60, -40], [54, -22], [24, -24], [0, -20], [-24, -24], [-54, -22]), c.m).flaeche(oval(0, -18, 24, 13), c.b) },
  tiger: (q, c) => { for (const x of [-9, 0, 9]) q.strich(L([x, -74], [x * .9, -56 - Math.abs(x) * .4]), 4.6, c.m); beide(k => { for (const y of [-40, -28]) q.strich(L([k * 60, y], [k * 46, y + 2]), 4.6, c.m) }) },
  schoko: (q, c) => { for (const [x, y, r] of [[-38, -52, 7], [6, -62, 8], [40, -48, 7], [-48, -18, 6], [46, -14, 7], [-12, -8, 5]]) q.form(K([x - r, y], [x, y - r], [x + r, y - 1], [x + 1, y + r]), "#5a3426", { b: 0, h: 0, glatt: 1 }) },
  guss: (q, c) => { q.flaeche(K([-70, -34], [-50, -22], [-36, -48], [-18, -46], [0, -52], [18, -46], [36, -48], [50, -24], [70, -34], [60, -90], [-60, -90]), c.m); const S = ["#fff4c8", "#8fd0e8", "#ffd75e", "#b6e08a"]; [[-40, -50, .5], [-26, -62, -.4], [-6, -62, .8], [14, -64, -.5], [32, -58, .3], [46, -44, -.8]].forEach(([x, y, w], i) => q.strich(linie([x - 4 * cos(w), y - 4 * sin(w)], [x + 4 * cos(w), y + 4 * sin(w)]), 3.6, S[i % 4], 0)) },
  rinde: (q, c) => q.rand(schieb(FORM.toast, 0, -5, .86), 7, c.m),
  rillen: (q, c) => { for (const x of [-34, 0, 34]) q.strich(L([x * .5, -76], [x * 1.25, -38], [x * .8, 4]), 3, dunkel(c.f, .5)) },
  schuppen: (q, c) => { for (const [x, y] of [[-40, -56], [-22, -66], [22, -66], [40, -56], [-50, -34], [50, -34], [0, -72]]) q.strich(L([x - 6, y - 2], [x, y + 4], [x + 6, y - 2]), 2.6, dunkel(c.f, .5)) },
  regenbogen: (q, c) => { ["#f29a94", "#f8c47a", "#fbe48c", "#aed88a", "#8fc4e8", "#c0a4e4"].forEach((f, i) => q.flaeche(oval(0, 12, 70 - i * 11 + 6, 98 - i * 13), f)); q.flaeche(oval(0, -10, 34, 30), "#fff4e0") },
  krater: (q, c) => { for (const [x, y, r] of [[-40, -48, 8], [36, -58, 6], [46, -26, 9], [-46, -16, 5], [2, -64, 5]]) q.form(oval(x, y, r, r * .8), dunkel(c.f, .18), { b: 0, s: .8, h: 0 }) },
  baender: (q, c) => { q.flaeche(K([-70, -54], [0, -46], [70, -58], [70, -46], [0, -34], [-70, -42]), c.m, .8).flaeche(K([-70, -18], [0, -8], [70, -20], [70, -10], [0, 2], [-70, -8]), c.m, .8) },
  wolle: (q, c) => { q.flaeche(K([-40, 8], [-42, -26], [-28, -46], [0, -44], [28, -46], [42, -26], [40, 8]), c.b); for (const [x, y] of [[-46, -34], [-30, -60], [0, -64], [30, -60], [46, -34], [-50, -12], [50, -12]]) q.strich(L([x - 5, y + 2], [x - 4, y - 5], [x + 4, y - 5], [x + 4, y + 2]), 2.6, dunkel(c.f, .45)) },
  gewitter: (q, c) => { beide(k => q.flaeche(vieleck([[k * 40 - 4, -54], [k * 40 + 6, -54], [k * 40 + 1, -44], [k * 40 + 8, -44], [k * 40 - 6, -26], [k * 40 - 1, -38], [k * 40 - 8, -38]], 3), "#ffe07a")) },
  augenfleck: (q, c) => q.flaeche(K([-44, -52], [-30, -64], [-8, -56], [-6, -34], [-22, -22], [-42, -30]), c.m),
  nadeln: (q, c) => { for (const y of [-54, -34, -14]) for (const x of [-42, -14, 14, 42]) q.strich(L([x - 7, y + 3], [x, y - 4], [x + 7, y + 3]), 2.8, dunkel(c.f, .5)) },
  federn: (q, c) => { q.flaeche(K([-30, 6], [-32, -14], [0, -24], [32, -14], [30, 6]), c.b); beide(k => q.flaeche(oval(k * 19, -37, 18, 17), c.b)) },
  weiss: (q, c) => { q.flaeche(K([-46, 6], [-48, -22], [-36, -52], [-14, -52], [0, -42], [14, -52], [36, -52], [48, -22], [46, 6]), c.b) }
};
// Kleinigkeiten vorn auf dem Kopf (flach, damit sie den Nachbarn darüber nicht verdecken)
const OBEN = {
  blatt: (s, c) => { for (const w of [-2.7, -.45, -1.95, -1.2]) s.form(schieb(K([0, -5], [13, -9], [27, 0, 1], [13, 7], [0, 5]), 0, -69, .9, w), "#86b45c", F2) },
  einblatt: (s, c) => { s.strich(L([0, -66], [-2, -80]), 5, undefined, 0); s.form(schieb(K([0, 0], [10, -10], [30, -6, 1], [14, 6]), 0, -74, 1, -.2), "#86b45c", F2) },
  krone: (s, c) => s.form(kurve([[-15, -66], [-19, -80, 1], [-8, -74], [0, -83, 1], [8, -74], [19, -80, 1], [15, -66], [0, -62]]), dunkel(c.f, .5), F2),
  kelch: (s, c) => s.form(kurve([[-24, -66], [-30, -76], [-10, -78], [0, -84], [10, -78], [30, -76], [24, -66], [0, -60]]), "#7fae58", F2),
  hut: (s, c) => { s.form(K([-72, -44], [-64, -76], [-30, -98], [30, -98], [64, -76], [72, -44], [40, -50], [0, -52], [-40, -50]), c.st, { l: 0, t: 1, in: q => { for (const [x, y, r] of [[-42, -68, 9], [-8, -84, 10], [30, -72, 9], [56, -58, 6], [-62, -52, 5]]) q.flaeche(oval(x, y, r, r * .8), "#fff4de") } }) },
  eichel: (s, c) => { s.form(K([-58, -46], [-50, -70], [-22, -84], [22, -84], [50, -70], [58, -46], [30, -50], [0, -51], [-30, -50]), c.st, { l: 0, in: q => { for (let y = -78; y < -48; y += 9) for (let x = -50; x < 54; x += 12) q.strich(L([x - 5, y], [x, y + 5], [x + 5, y]), 2, dunkel(c.st, .6)) } }).strich(L([0, -82], [4, -92]), 5, undefined, 0) },
  sahne: (s, c) => { s.form(K([-50, -44], [-54, -60], [-36, -68], [-30, -82], [-6, -86], [4, -94], [14, -84], [32, -80], [36, -68], [54, -60], [50, -44], [28, -50], [10, -43], [-10, -50], [-28, -43]), c.st, { l: 0, t: 1 }).form(oval(4, -94, 7, 7), "#e2574a", F2) },
  tropfen: (s, c) => s.form(K([-9, -68], [-4, -84, 0], [4, -92, 1], [8, -80], [10, -68]), c.f, F2),
  stiel: (s, c) => { s.form(K([-8, -66], [-7, -82], [6, -86], [9, -66]), "#7a9a4c", F2); s.strich(L([8, -78], [24, -84], [30, -74]), 3.4, "#7a9a4c") },
  nest: (s, c) => { for (const x of [-9, 0, 9]) s.strich(L([x * .6, -68], [x, -80 + Math.abs(x) * .3]), 4, undefined) },
  bluete: (s, c) => { for (let i = 0; i < 5; i++) { const a = i / 5 * PI * 2 - PI / 2; s.form(oval(-20 + cos(a) * 9, -70 + sin(a) * 8, 7, 6.4), "#f4a0b4", { b: 2.4, l: 0 }) } s.punkt(-20, -70, 4, "#ffe08a") },
  stern: (s, c) => s.form(kurve(stern(0, -72, 11).map((p, i) => [...p, i & 1 ? 0 : 1])), "#ffd75e", F2),
  muetze: (s, c) => { s.form(K([-46, -56], [-30, -80], [6, -92], [44, -86], [70, -62], [74, -44], [64, -44], [50, -60], [36, -56], [0, -62]), c.st, { l: 0, in: q => { for (let i = -3; i < 6; i++) q.strich(L([i * 15 - 8, -100], [i * 15 + 6, -50]), 5, hell(c.st, .55)) } }).form(K([-50, -56], [-30, -66], [0, -70], [30, -66], [42, -58], [40, -48], [0, -58], [-46, -46]), "#fff4e0", F).form(oval(69, -40, 9, 9), "#fff4e0", F) },
  herzhaar: (s, c) => s.form(K([-16, -66], [-12, -80], [0, -74], [12, -82], [18, -66], [0, -60]), c.st, F2),
  flammen: (s, c) => s.form(K([-9, -66], [-8, -80], [2, -92, 1], [8, -78], [8, -66]), "#ffb24e", F2)
};
const NASE = {
  punkt: (s, c) => s.form(K([-4.4, -31], [4.4, -31], [0, -25.6]), c.na ?? "#c9695c", { b: 2, l: 0, glatt: 1 }), gross: (s, c) => s.form(oval(0, -30, 6.4, 5), c.na ?? "#5b3a35", { b: 2.2, l: 0, glatt: 1 }), koala: (s, c) => s.form(oval(0, -32, 7.6, 10), c.na ?? "#5b4a55", { b: 2.4, l: 0 }),
  schnabel: (s, c) => s.form(K([-9, -30], [0, -34], [9, -30], [0, -21]), "#f4a83c", { b: 2.6, l: 0 }), ruessel: (s, c) => { s.form(K([-9, -38], [0, -41], [9, -38], [10, -22], [14, -14], [26, -15], [30, -7], [20, 0], [4, -2], [-6, -12]), c.f, { b: 3.2, l: 0 }); for (const y of [-31, -24]) s.strich(L([-5, y], [1, y + 2], [7, y]), 2, dunkel(c.f, .5)); s.strich(L([5, -13], [10, -9]), 2, dunkel(c.f, .5)) }, schnauze: (s, c) => { s.flaeche(oval(0, -23, 17, 11), c.b); NASE.punkt(s, c) }, schwein: () => 0, keine: () => 0
};
const TINTE = "#4b2a1e";
function gesicht(s, c, miene, h) { const w = c.au ?? 19, y = c.ay ?? -36, sn = c.n ?? "keine", hat = sn !== "keine", my = hat ? -23 : -28, hl = c.dunkel ? "#fff2dc" : TINTE;
  beide(k => s.wolke(k * (c.ay ? 40 : w + 14), -25, 10, c.wa ?? "#f08a80", c.dunkel ? .5 : .55, 6.4));
  NASE[sn](s, c);
  if (miene === "wach") beide(k => { s.punkt(k * w, y, 7.4, TINTE, 8.6); s.x.save(); s.punkt(k * w - 2.4, y - 3.2, 2.7, "#fff"); s.punkt(k * w + 2.6, y + 3, 1.3, "#fff"); s.x.restore(); s.strich(L([k * w - 6, y - 14], [k * w + k * 1, y - 16.5], [k * w + 6, y - 14]), 2.6, hl) });
  else if (miene === "froh") beide(k => s.strich(L([k * w - 8, y + 2], [k * w, y - 6], [k * w + 8, y + 2]), 3.8, hl, 0));
  else beide(k => { s.strich(L([k * w - 8.4, y - 1], [k * w, y + 5], [k * w + 8.4, y - 1]), 3.8, hl, 0); s.strich(linie([k * w + k * 7, y + 1.4], [k * w + k * 11, y + 3.6]), 2.6, hl, 0) });
  if (sn === "schnabel" || sn === "ruessel") return;
  if (miene === "wach") s.form(oval(0, my + 3, 4.6, 5), "#b5544a", { b: 2.4, l: 0, glatt: 1 });
  else if (miene === "schnarch") { s.form(oval(0, my + 3, 3.6, 3.2), "#b5544a", { b: 2.2, l: 0, glatt: 1 }); s.form(oval(13, my - 1, 8.4, 8.4), "#d6ecf4", { b: 1.8, l: 0, a: .75, glatt: 1, lf: "#7aa8bc" }).punkt(10, my - 4, 2, "#fff") }
  else if (miene === "froh") s.form(K([-7, my - 1], [0, my + 1], [7, my - 1], [4, my + 6], [-4, my + 6]), "#b5544a", { b: 2.4, l: 0, glatt: 1 });
  else if (c.maul) s.strich(L([-22, my - 4], [-10, my + 3], [0, my + 4], [10, my + 3], [22, my - 4]), 3.2, hl, 0); else s.strich(L([-7, my - 1], [-3.6, my + 3], [0, my], [3.6, my + 3], [7, my - 1]), 2.9, hl, 0) }
export function malGast(x, c, miene = "zu", o = {}) { if (o.unten) c = { ...c, uu: 1 }; const s = new Stift(x, { b: 4.8, saat: 9 }), P = FORM[c.form ?? "laib"]; const hin = [].concat(c.h ?? []), mu = [].concat(c.mu ?? []);
  // Liegt jemand darüber, werden Ohren und Hüte flacher, damit das Gesicht des Nachbarn frei bleibt
  const flach = (y, k, f) => { if (!o.unten) return f(); x.save(); x.translate(0, y); x.scale(1, k); x.translate(0, -y); f(); x.restore() };
  for (const h of hin) flach(-60, FLACH[h] ?? .72, () => HINTEN[h](s, c)); s.form(P, c.f, { l: 0, t: 1.1, in: q => { for (const m of mu) MUSTER[m](q, c) } }); if (c.o && c.vor) flach(-46, .62, () => OBEN[c.o](s, c));
  gesicht(s, c, miene); if (c.pf !== 0) beide(k => s.form(K([k * 12, 3], [k * 10, -8], [k * 20, -13], [k * 31, -8], [k * 30, 3], [k * 20, 5]), c.pf ?? c.f, F)); if (c.o && !c.vor) flach(c.o === "sahne" || c.o === "muetze" ? -50 : -66, c.o === "sahne" || c.o === "muetze" ? .62 : .5, () => OBEN[c.o](s, c)) }
const FLACH = { hase: 1, hund: 1, krabbe: .9, oktopus: 1, flosse: 1, robbe: 1, pinguin: 1, elefant: .9, igel: .92, kugelfisch: 1, ring: 1, komet: 1, biene: .7, fledermaus: .8, reh: .5, wal: .5, schildkroete: .8, frosch: 1, antennen: .7, blume: .85, kaktus: .85, schnecke: .75 };
// Klumpen unter der Decke: noch nicht zu erkennen
export function malDecke(x, f = "#8fa4d8") { const s = new Stift(x, { b: 4.8, saat: 5 }); beide(k => s.form(K([k * 14, 4], [k * 12, -8], [k * 22, -13], [k * 32, -7], [k * 31, 4], [k * 22, 6]), "#f3d3b4", F)); s.form(K([-58, -5], [-60, -30], [-46, -60], [-18, -72], [18, -72], [46, -60], [60, -30], [58, -5], [40, 1], [24, -6], [6, 1], [-12, -6], [-32, 1]), f, { l: 0, t: 1, in: q => { for (const [a, b] of [[-38, -50], [-6, -62], [30, -54], [-48, -20], [46, -22], [-22, -12], [22, -12]]) q.flaeche(stern(a, b, 6, .4), hell(f, .55)); q.strich(L([-64, -13], [-34, -7], [-12, -14], [6, -7], [24, -14], [42, -7], [64, -13]), 2.6, dunkel(f, .5)) } }); s.form(kasten(-15, -48, 30, 28, 7), "#fff4de", { b: 3, l: 0 }); s.strich(L([-6, -39], [-3, -44], [4, -43], [5, -37], [0, -32]), 4, TINTE, 0).punkt(0, -25.5, 2.6, TINTE) }

// ---------- Die Gäste, je Welt sechs mit gut unterscheidbaren Farben und Umrissen ----------
export const DOZY = { id: "dozy", n: "Dozy", f: "#f2b06a", b: "#fff0d8", m: "#d98a48", h: "katze", mu: ["tiger", "maske"], o: "muetze", st: "#5f7fc0", na: "#c9695c", schnurr: 1, sn: 1, n2: "punkt" };
const G = (id, n, o) => ({ id, name: n, ...o });
export const WELTGAST = [
  [G("rubi", "Rubi", { f: "#ee6b68", mu: "kerne", o: "blatt", form: "rund", pf: "#ee6b68" }), G("zitra", "Zitra", { f: "#fbd95c", form: "zitrone", o: "einblatt" }), G("stups", "Stups", { f: "#f3d8b0", h: "igel", n: "gross" }), G("bluma", "Bluma", { f: "#6f8fd6", form: "rund", o: "krone", wa: "#e888b0" }), G("raupi", "Nibi", { f: "#a5cf6c", h: "antennen", st: "#f4a24e", mu: "rillen" }), G("pflaumi", "Pflaumi", { f: "#a97cc8", form: "rund", o: "stiel", mu: "krater" })],
  [G("hopsi", "Hopsi", { f: "#fdeee6", b: "#fff", h: "hase", n: "punkt" }), G("summa", "Summa", { f: "#fbcf52", m: "#6b4634", h: "biene", mu: "streifen" }), G("quaki", "Quabo", { f: "#8cc870", b: "#e8f2b8", h: "frosch", mu: "bauch", au: 29, ay: -69, maul: 1 }), G("tupfa", "Tupfa", { f: "#ea6258", m: "#54302c", h: "antennen", st: "#54302c", mu: "punkte" }), G("fips", "Fips", { f: "#b9b2c4", h: "maus", n: "punkt" }), G("glocki", "Glocki", { f: "#f6e4a8", st: "#7f9ee4", h: "blume" })],
  [G("knusper", "Knusper", { f: "#f8dca4", m: "#c98a4c", form: "toast", mu: "rinde" }), G("ringel", "Ringel", { f: "#e8b880", m: "#f294b0", mu: "guss" }), G("krumi", "Krumi", { f: "#b87c50", mu: "schoko", form: "rund" }), G("matcha", "Matcha", { f: "#b8d68c", o: "bluete" }), G("milka", "Plip", { f: "#d8ecf6", o: "tropfen", wa: "#f4a0b0" }), G("muffi", "Muffi", { f: "#c8a0dc", st: "#fdf0f4", o: "sahne", vor: 0, mu: "rillen" })],
  [G("tinta", "Tinta", { f: "#b48ad4", h: "oktopus", form: "rund", pf: 0, mu: "krater" }), G("schere", "Zwick", { f: "#ec6e58", h: "krabbe" }), G("puff", "Puff", { f: "#fbd468", b: "#fff4d8", h: "kugelfisch", mu: "bauch", pf: 0 }), G("flossi", "Flossi", { f: "#d2d8de", b: "#f4f6f4", h: "robbe", mu: "bauch", n: "gross", pf: 0 }), G("panzi", "Panzi", { f: "#a8d08a", st: "#6fa070", h: "schildkroete" }), G("blasi", "Blubb", { f: "#6fa8dc", b: "#e4f2f8", h: "wal", mu: "bauch", pf: 0 })],
  [G("pilzi", "Pilzi", { f: "#fdf0dc", st: "#e2554c", o: "hut", vor: 1 }), G("schuhu", "Schuhu", { f: "#b98a60", b: "#f8e6c4", st: "#94683f", h: "eule", mu: "federn", n: "schnabel" }), G("rotfell", "Rosto", { f: "#f08c46", b: "#fff2dc", h: "fuchs", mu: "maske", n: "punkt", na: "#5b3a35" }), G("wascha", "Wascha", { f: "#a5a2ae", b: "#f4f0ec", m: "#5c5562", h: "baer", mu: "waschbaer", n: "gross", dunkel: 1 }), G("mooni", "Moosi", { f: "#86b868", form: "moos", o: "bluete" }), G("schleimi", "Sluma", { f: "#f8dc9c", st: "#e890a8", h: "schnecke", pf: 0 })],
  [G("kuerbi", "Kürbi", { f: "#f39a42", form: "rund", mu: "rillen", o: "stiel" }), G("bambo", "Bambo", { f: "#fbf6ec", m: "#5a4e54", of: "#5a4e54", ohr: "#7a6c72", h: "baer", mu: "brille", n: "gross", pf: "#5a4e54", dunkel: 0, au: 20 }), G("flatta", "Flatta", { f: "#9c84c4", b: "#e8dcf4", h: "fledermaus", n: "punkt" }), G("kasta", "Kasta", { f: "#d2a070", st: "#8a5636", o: "eichel", vor: 1 }), G("feuri", "Feuri", { f: "#7cc4a0", b: "#f4f0c0", st: "#f2b45c", h: "drache", mu: "bauch" }), G("glimmi", "Glimmi", { f: "#fde07a", m: "#fff6d0", h: "biene", mu: "baender" })],
  [G("watschel", "Waddo", { f: "#5c7ca8", b: "#fdf6ea", h: "pinguin", mu: "weiss", n: "schnabel", pf: "#f4a83c" }), G("flocke", "Flocke", { f: "#fbf8f2", b: "#ffffff", h: "baer", ohr: "#dfe8f0", n: "gross", o: "nest" }), G("sven", "Renno", { f: "#b98660", b: "#f4dcc0", h: "reh", mu: "bauch", n: "gross", na: "#e2574a" }), G("robin", "Pieps", { f: "#e8645c", b: "#fdf0dc", st: "#9a6a50", h: "vogel", mu: "bauch", n: "schnabel" }), G("tanni", "Tanni", { f: "#79b08a", form: "moos", mu: "nadeln", o: "stern" }), G("marsha", "Marsha", { f: "#f8c4d0", m: "#fff0f2", mu: "baender", o: "tropfen" })],
  [G("stachel", "Pieksi", { f: "#7fbc78", mu: "rillen", h: "kaktus", o: "bluete" }), G("lamari", "Lamari", { f: "#fbeedc", h: "lama", st: "#e8c89c", o: "herzhaar", n: "punkt" }), G("fenno", "Fenno", { f: "#f4c078", b: "#fff4de", h: "fuchs", mu: "maske", n: "punkt", na: "#5b3a35" }), G("tuuta", "Tuuta", { f: "#9fb4d2", h: "elefant", n: "ruessel", au: 23 }), G("axi", "Axi", { f: "#f8b0be", st: "#e2657e", h: "axolotl" }), G("gecka", "Gecka", { f: "#66bcae", b: "#d8f0d8", m: "#f2c45c", mu: ["punkte"], h: "antennen", st: "#66bcae" })],
  [G("wolki", "Wolki", { f: "#eaf4fa", form: "wolke", wa: "#f4a0b0", pf: 0 }), G("maeha", "Mäha", { f: "#fdf2de", b: "#f8d8bc", of: "#f0c8a8", form: "wolke", h: "schaf", mu: "wolle", n: "punkt" }), G("bogi", "Bogi", { f: "#f29a94", mu: "regenbogen", form: "rund", pf: "#c0a4e4" }), G("ballo", "Ballo", { f: "#ea6a62", m: "#fff0dc", mu: "streifen", form: "rund", pf: "#c98a54" }), G("kueki", "Küki", { f: "#fddc68", h: "vogel", n: "schnabel", pf: "#f4a83c" }), G("grolli", "Grolli", { f: "#8f86b8", form: "wolke", mu: "gewitter", pf: 0, dunkel: 0 })],
  [G("sterni", "Sterni", { f: "#fdd45c", form: "stern", pf: 0 }), G("luno", "Luno", { f: "#f4ecd4", form: "rund", mu: "krater" }), G("saturna", "Saturna", { f: "#ee9c62", m: "#f8c890", st: "#f8dca0", form: "rund", h: "ring", mu: "baender", pf: 0 }), G("bipbip", "Bipbip", { f: "#94cf74", h: "antennen", st: "#f08aa8" }), G("comet", "Swish", { f: "#7ab4e6", h: "komet", mu: "krater", pf: 0 }), G("nebula", "Nebula", { f: "#a986d0", b: "#e6d4f6", h: "katze", mu: "augenfleck", m: "#c8aee8", n: "punkt", o: "stern" })]
];
Object.assign(DOZY, { name: "Dozy", n: "punkt" });
export const GAST = Object.fromEntries([DOZY, ...WELTGAST.flat()].map(g => [g.id, g]));
// Wie weit reicht ein Gast wirklich (Ohren, Stacheln, Hut)? b = halbe Breite, o = Höhe über dem Boden
const UM = new Map(); export function umriss(g) { let e = UM.get(g.id); if (e) return e; const c = document.createElement("canvas"); c.width = 120; c.height = 84; const x = c.getContext("2d", { willReadFrequently: true }); x.scale(.6, .6); x.translate(100, 128); malGast(x, g, "wach"); const D = x.getImageData(0, 0, 120, 84).data; let b = 50, o = 60; for (let i = 0; i < 120 * 84; i++) if (D[i * 4 + 3] > 24) { b = Math.max(b, Math.abs(i % 120 + .5 - 60) / .6 + 1.5); o = Math.max(o, 128 - (i / 120 | 0) / .6 + 1) } UM.set(g.id, e = { b, o }); return e }
