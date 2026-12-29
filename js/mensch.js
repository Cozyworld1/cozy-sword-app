// Menschen: großer runder Kopf, Ohren seitlich, runde Wangen, Mandelaugen mit Lid, Haarhaube mit Lichtpunkten. Gleicher Aufbau wie bei den Tieren.
import { Stift, kurve, oval, kasten, linie, vieleck, schieb, spiegel, misch, dunkel, hell, LINIE, PI, sin, cos } from "./stift.js";
import { ART } from "./tiere.js";
const K = (...p) => kurve(p), L = (...p) => kurve(p, false);
const OHR = [[8, -14], [-6, -17], [-15, -8], [-15, 8], [-5, 17], [8, 14]], OHRI = [[4, -8], [-5, -10], [-10, -3], [-9, 6], [-3, 11], [4, 8]];
ART.mensch = { k: "mensch", mensch: 1, starr: 1, o: [[-59, -33, OHR, OHRI, 0, 1], [58, -33, spiegel(OHR), spiegel(OHRI), 0, 1]], n: 0, sw: 0, G: { l: [-31, -46], r: [23, -46], n: [-5, -34], m: 12 } };
const KOPF = [[-57, -44], [-54, -84], [-28, -116], [28, -116], [54, -84], [57, -44], [47, -15], [22, 1], [-22, 1], [-47, -15]];
export const HAUT = ["#ffe6cf", "#fbd3ab", "#f2bb84", "#dd9a63", "#b97445", "#8b5232", "#5f3725"];
export const HAARFARBE = ["#2c1b1f", "#5a3526", "#8f5530", "#c9823f", "#f0c46a", "#fff0cf", "#b5423a", "#e8788c", "#f3a9c4", "#a98ae0", "#6c63c0", "#5b9fd6", "#6fc3b4", "#8cb85c", "#c5cbd8"];
export const AUGENFARBE = ["#b9702c", "#6b4226", "#5f8a3c", "#3f86b8", "#7a5cc0", "#c24a5e", "#d9a02c", "#4aa39a", "#6d7480"];
const AUSSEN = [[-62, -31, 1], [-71, -48], [-73, -74], [-62, -104], [-34, -126], [0, -132], [34, -126], [62, -104], [73, -74], [71, -48], [62, -31, 1]];
// Pony von rechts nach links, Spitzen als Ecken
const PONY = {
  kurz: [[50, -34], [50, -52], [45, -63, 1], [43, -53, 1], [31, -62], [23, -86, 1], [19, -70], [7, -60], [-14, -55, 1], [-6, -75, 1], [-19, -61], [-37, -55, 1], [-37, -71, 1], [-45, -55], [-51, -45], [-51, -33]],
  mitte: [[51, -34], [49, -56], [36, -72], [12, -86], [-3, -98, 1], [-16, -86], [-38, -72], [-49, -56], [-52, -34]],
  gerade: [[51, -34], [51, -54], [47, -60, 1], [30, -57], [26, -62, 1], [6, -57], [2, -62, 1], [-18, -57], [-22, -62, 1], [-42, -57], [-49, -60, 1], [-51, -34]],
  seite: [[51, -34], [50, -58], [40, -72], [30, -88, 1], [10, -72], [-16, -62], [-46, -56, 1], [-44, -48], [-52, -34]],
  wild: [[52, -36], [53, -54], [48, -64, 1], [40, -52, 1], [31, -70, 1], [19, -53, 1], [9, -73, 1], [-6, -54, 1], [-13, -74, 1], [-29, -53, 1], [-35, -71, 1], [-47, -51, 1], [-52, -36]],
  locken: [[52, -36], [55, -50], [46, -60], [36, -56], [26, -66], [13, -59], [2, -67], [-12, -59], [-23, -67], [-36, -57], [-47, -61], [-55, -50], [-52, -36]],
  herz: [[51, -34], [51, -54], [40, -64], [22, -62], [4, -74], [-5, -84, 1], [-14, -74], [-30, -62], [-46, -64], [-51, -52], [-52, -34]],
  weg: [[51, -36], [52, -56], [47, -66], [40, -58, 1], [30, -72], [22, -60, 1], [10, -76], [-8, -80, 1], [-14, -70], [-30, -57, 1], [-33, -68], [-45, -54, 1], [-51, -50], [-52, -36]],
};
// v = Pony, hinten/lang = zusätzliche Formen; tolle = Kringel oben
export const FRISUR = {
  kurz: { p: "kurz", tolle: 1 }, wuschel: { p: "wild", zack: 1 }, bob: { p: "gerade", bob: 1 }, zoepfe: { p: "seite", zoepfe: 1 }, dutts: { p: "herz", dutts: 1 }, lang: { p: "mitte", lang: 1 },
  locken: { p: "locken", locken: 1 }, hoch: { p: "seite", hoch: 1 }, stachel: { p: "weg", stachel: 1 }, flecht: { p: "kurz", flecht: 1 }, welle: { p: "herz", welle: 1 }, schopf: { p: "wild", tolle: 1, hoch2: 1 },
};
const glanz = (s, f, h) => { const g = hell(f, .22); for (const [x, y, a, b, w] of [[-53, -98, 10, 13, .5], [-23, -107, 7, 7.5, 0], [22, -107, 7, 7.5, 0], [53, -98, 10, 13, -.5]]) s.flaeche(oval(x, y, a, b, w), g, .55); if (h) s.flaeche(oval(0, -104, 8, 8), g, .5) };
const straehne = (s, f, P, b = 2.4) => { for (const p of P) s.strich(L(...p), b, dunkel(f, .8)) };
const o1 = (f, m) => ({ l: 0, d: dunkel(f, .9), in: m });
const band = "#fff0d0";
function schweif(s, x, y, k, f, b, lg = 1) { s.form(schieb(K([-6, -14], [10, -20], [26, -8], [30, 18 * lg], [22, 46 * lg], [8, 66 * lg, 1], [2, 48 * lg], [-10, 30 * lg], [-14, 6]), x, y, 1).map(([a, c]) => [x + (a - x) * k, c]), f, o1(f, q => { straehne(q, f, [[[x + 4 * k, y - 4], [x + 14 * k, y + 20 * lg], [x + 9 * k, y + 50 * lg]]]) })); s.form(oval(x + 2 * k, y - 8, 8, 6), b, { b: 3, l: 0 }) }
function zopfKette(s, x, y, k, f, b, n = 4) { for (let i = 0; i < n; i++) s.form(oval(x + sin(i * .7) * 3 * k, y + i * 16, 12 - i * .9, 11), f, { l: 0, d: dunkel(f, .9), b: 3.8 }); s.form(oval(x + sin(n * .7) * 3 * k, y + n * 16 - 5, 6, 5), b, { b: 3, l: 0 }).form(schieb(K([-7, 0], [7, 0], [9, 13], [0, 22, 1], [-9, 13]), x + sin(n * .7) * 3 * k, y + n * 16 - 2), f, { l: 0, b: 3.4 }) }
// Hinter dem Kopf (Blick nach vorn) bzw. Zusatz auf dem Rücken (von hinten: nach der Haube gemalt)
export function malHaarH(s, c, h) { const F = FRISUR[c.haar.s] ?? FRISUR.kurz, f = c.haar.f, b = c.haar.b ?? band; if (h) return;
  if (F.lang) s.form(K([-70, -90], [70, -90], [78, -40], [74, 10], [66, 42, 1], [48, 34], [30, 44, 1], [0, 34], [-30, 44, 1], [-48, 34], [-66, 42, 1], [-74, 10], [-78, -40]), f, o1(f));
  if (F.welle) s.form(K([-70, -90], [70, -90], [84, -50], [72, -24], [86, 2], [70, 26], [40, 30], [0, 20], [-40, 30], [-70, 26], [-86, 2], [-72, -24], [-84, -50]), f, o1(f));
  if (F.bob) s.form(K([-70, -90], [70, -90], [78, -44], [76, -8], [54, 4], [0, -4], [-54, 4], [-76, -8], [-78, -44]), f, o1(f));
  if (F.zoepfe) { schweif(s, -66, -50, -1, f, b, 1.15); schweif(s, 66, -50, 1, f, b, 1.15) }
  if (F.dutts) for (const x of [-46, 46]) s.form(oval(x, -124, 23, 22), f, { l: 0, d: dunkel(f, .9), in: q => straehne(q, f, [[[x - 12, -122], [x - 2, -134], [x + 10, -126], [x + 4, -114]]]) });
  if (F.locken) for (const [x, y, r] of [[-66, -44, 22], [-74, -74, 24], [-56, -106, 25], [-26, -126, 25], [8, -130, 26], [42, -118, 25], [68, -88, 25], [74, -56, 23], [62, -30, 18], [-58, -26, 17]]) s.form(oval(x, y, r, r * .95), f, { l: 0, d: dunkel(f, .9) });
  if (F.hoch) s.form(K([10, -128], [30, -152], [62, -150], [88, -122], [94, -80], [84, -44, 1], [76, -76], [60, -104], [34, -112]), f, o1(f, q => straehne(q, f, [[[34, -132], [66, -126], [82, -84]]]))).form(oval(24, -127, 11, 8, -.5), b, { b: 3.2, l: 0 });
  if (F.hoch2) s.form(K([-18, -122], [-26, -146, 1], [-6, -140], [4, -158, 1], [16, -140], [32, -148, 1], [24, -120]), f, o1(f));
}
export function malHaarV(s, c, h) { const F = FRISUR[c.haar.s] ?? FRISUR.kurz, f = c.haar.f, b = c.haar.b ?? band; if (h) return;
  let A = AUSSEN; if (F.zack) A = [[-62, -31, 1], [-76, -40, 1], [-70, -56], [-84, -72, 1], [-70, -84], [-76, -106, 1], [-54, -110], [-48, -134, 1], [-24, -126], [-6, -146, 1], [10, -128], [36, -140, 1], [42, -120], [68, -120, 1], [66, -98], [86, -84, 1], [73, -70], [78, -46, 1], [62, -31, 1]];
  if (F.stachel) A = [[-60, -33, 1], [-68, -56], [-82, -78, 1], [-66, -86], [-74, -118, 1], [-50, -112], [-44, -146, 1], [-20, -128], [2, -158, 1], [18, -130], [44, -148, 1], [48, -114], [76, -118, 1], [66, -86], [82, -76, 1], [68, -56], [60, -33, 1]];
  if (F.locken) A = [[-62, -31, 1], [-74, -46], [-68, -62], [-78, -78], [-64, -92], [-62, -112], [-42, -114], [-30, -132], [-10, -126], [10, -138], [28, -124], [48, -124], [54, -106], [70, -98], [68, -80], [78, -64], [68, -48], [62, -31, 1]];
  s.form(kurve([...A, ...PONY[F.p]]), f, o1(f, q => { glanz(q, f); if (F.p === "mitte" || F.p === "weg") straehne(q, f, [[[-4, -98], [-26, -112], [-52, -96]], [[-3, -98], [22, -112], [50, -94]]]); if (F.zoepfe || F.hoch) straehne(q, f, [[[32, -88], [48, -96], [64, -72]], [[10, -124], [30, -116], [48, -100]]]) }));
  if (F.tolle) s.strich(L([-2, -128], [-8, -142], [2, -153], [16, -151], [21, -143]), 9.5, LINIE).strich(L([-2, -128], [-7, -142], [2, -151], [15, -149.5]), 5, f);
  if (F.flecht) zopfKette(s, 55, -14, 1, f, b);
  if (F.lang || F.welle) for (const x of [-1, 1]) s.form(K([x * 63, -60], [x * 71, -46], [x * 69, -14], [x * 60, 8, 1], [x * 52, -12], [x * 51, -40]), f, o1(f));
}
export function malKopfM(s, c, h) { const f = c.haut ?? c.fell; s.form(kurve(KOPF), f, { tusche: 0, t: 0, h: .35, s: .4, l: 0, in: () => { if (h) return; const w = c.wange ?? misch(f, "#f0644a", .42); s.flaeche(kasten(-52, -40, 36, 22, 10.5), w, .82).flaeche(kasten(12, -40, 35, 22, 10.5), w, .82); if (c.sommer) for (const [x, y] of [[-42, -32], [-34, -27], [-27, -33], [21, -33], [29, -27], [37, -32]]) s.punkt(x, y, 1.7, dunkel(f, .9)) } });
  if (!h) { s.flaeche(oval(-5, -35, 6.4, 4), misch(f, "#e2603c", .45), .95); return }
  if (!c.haar) return; const F = FRISUR[c.haar.s] ?? FRISUR.kurz, H = c.haar.f, b = c.haar.b ?? band;
  const zack = F.zack || F.stachel, A = F.locken ? [[-58, -14], [-74, -30], [-70, -52], [-80, -72], [-66, -90], [-60, -112], [-40, -116], [-28, -132], [-8, -126], [12, -138], [30, -124], [50, -124], [56, -104], [72, -94], [70, -74], [80, -54], [70, -32], [58, -14], [34, -6], [12, -12], [-10, -4], [-34, -12]] : zack ? [[-50, -10, 1], [-66, -28], [-78, -40, 1], [-70, -58], [-84, -76, 1], [-68, -86], [-76, -112, 1], [-52, -110], [-44, -140, 1], [-20, -127], [2, -152, 1], [18, -128], [44, -142, 1], [48, -112], [74, -116, 1], [68, -86], [84, -76, 1], [70, -58], [78, -40, 1], [64, -26], [50, -8, 1], [34, -18], [22, -2, 1], [6, -16], [-10, -2, 1], [-28, -16]] : [[-60, -22], [-72, -46], [-73, -74], [-62, -104], [-34, -126], [0, -132], [34, -126], [62, -104], [73, -74], [72, -46], [60, -22], [42, -4, 1], [26, -12], [10, -2, 1], [-8, -12], [-26, -2, 1], [-40, -12]];
  if (F.dutts) for (const x of [-46, 46]) s.form(oval(x, -124, 23, 22), H, { l: 0, in: q => straehne(q, H, [[[x - 12, -122], [x - 2, -134], [x + 10, -126], [x + 4, -114]]]) });
  if (F.bob) s.form(K([-60, -100], [60, -100], [78, -44], [76, -6], [50, 6], [0, 2], [-50, 6], [-76, -6], [-78, -44]), H, o1(H));
  if (F.lang) s.form(K([-60, -100], [60, -100], [78, -40], [72, 14], [56, 48, 1], [40, 36], [20, 52, 1], [0, 40], [-20, 52, 1], [-40, 36], [-56, 48, 1], [-72, 14], [-78, -40]), H, o1(H, q => straehne(q, H, [[[-34, -40], [-40, 10], [-34, 36]], [[0, -40], [2, 34]], [[34, -40], [40, 10], [34, 36]]])));
  if (F.welle) s.form(K([-60, -100], [60, -100], [84, -50], [72, -24], [86, 2], [68, 30], [36, 26], [0, 36], [-36, 26], [-68, 30], [-86, 2], [-72, -24], [-84, -50]), H, o1(H, q => straehne(q, H, [[[-30, -30], [-40, -8], [-30, 16]], [[30, -30], [40, -8], [30, 16]]])));
  s.form(kurve(A), H, o1(H, q => { glanz(q, H, 1); straehne(q, H, F.zoepfe || F.dutts ? [[[0, -130], [2, -70], [0, -8]]] : [[[-28, -34], [-32, -20], [-28, -8]], [[4, -40], [6, -24], [2, -8]], [[34, -36], [38, -22], [34, -10]]]) }));
  if (F.zoepfe) { schweif(s, -60, -44, -1, H, b, 1.15); schweif(s, 60, -44, 1, H, b, 1.15) } if (F.flecht) zopfKette(s, 0, -4, 1, H, b, 4);
  if (F.hoch) s.form(K([-14, -112], [0, -146], [24, -144], [34, -110], [30, -60], [14, -22, 1], [4, -52], [-12, -76]), H, o1(H, q => straehne(q, H, [[[8, -130], [18, -96], [14, -48]]]))).form(oval(2, -112, 14, 8), b, { b: 3.2, l: 0 });
  if (F.hoch2) s.form(K([-20, -118], [-28, -146, 1], [-8, -138], [4, -158, 1], [18, -138], [34, -146, 1], [24, -116]), H, o1(H)); if (F.tolle) s.strich(L([0, -128], [6, -142], [-3, -153], [-17, -150]), 9.5, LINIE).strich(L([0, -128], [5, -142], [-3, -151], [-16, -148.5]), 5, H);
}
const LID = "#38201c";
export function malGesichtM(s, c, m) { const G = ART.mensch.G, [lx, ly] = G.l, [rx, ry] = G.r, A = c.auge ?? { s: "mandel", f: AUGENFARBE[0] }, i = A.f, st = A.s, br = dunkel(c.haar?.f ?? "#5a3526", .15), both = f => { f(lx, ly, -1); f(rx, ry, 1) }, gl = { b: 0, s: 0, h: 0, glatt: 1 };
  const auge = (x, y, k, auf = 1) => { const w = st === "rund" ? 13.5 : 15, hh = (st === "rund" ? 16 : st === "schlaf" ? 11 : 14) * auf, o = st === "rund" ? 14 : st === "schlaf" ? 4.5 : 9.5, P = K([x - w, y - 1], [x - w * .45, y - o], [x + w * .45, y - o], [x + w, y - 1], [x + w * .55, y + hh * .72], [x - w * .55, y + hh * .72]);
    s.form(P, "#fffaf0", { ...gl, in: q => { q.punkt(x, y - 1, st === "rund" ? 10.6 : 10.4, dunkel(i, .8), st === "rund" ? 14 : 12.5).punkt(x, y + 4, st === "rund" ? 8.6 : 8.2, i, 9).punkt(x, y + 8.5, 6.6, hell(i, .5), 4.4).punkt(x, y - 1, 4.2, LID, 5.8); if (m === "traurig") q.punkt(x - 3, y - 5.5, 4.4, "#fff", 4.4).punkt(x + 4.6, y + 1.5, 2.8, "#fff").punkt(x - 3, y + 6, 3, "#fff", 2.4); else q.punkt(x + 3.6, y - 5, st === "rund" ? 4.1 : 3.5, "#fff", st === "rund" ? 4.6 : 3.8).punkt(x - 4, y + 4.5, 2, "#fff") } });
    s.strich(L([x + k * (w + 3), y + (st === "rund" ? 1 : -5)], [x + k * (w - 2), y - o * .55 - 1], [x + k * w * .1, y - o - 1.6], [x - k * (w * .72), y - o * .52], [x - k * (w - .5), y - 1.5]), st === "schlaf" ? 5.6 : 4.8, LID, 1).strich(linie([x + k * (w - 3), y - o * .5 - 1.5], [x + k * (w + 5), y - o * .7 - 4]), 4, LID) };
  const braue = (x, y, k, a, b) => s.strich(L([x - 9, y + (k < 0 ? a : b)], [x, y - 2.6 + (a + b) / 2], [x + 9, y + (k < 0 ? b : a)]), 3.4, br), bogen = (x, y, u) => s.strich(L([x - 11, y + (u > 0 ? 4 : -3)], [x, y - u * 6], [x + 11, y + (u > 0 ? 4 : -3)]), 4.6, LID).strich(linie([x + (x < 0 ? -10 : 10), y + (u > 0 ? 1 : -1)], [x + (x < 0 ? -15 : 15), y - (u > 0 ? 1.5 : -2.5)]), 3, LID);
  if (m === "normal" || m === "iss") both((x, y, k) => { auge(x, y, k); braue(x, y - 19, k, 1, 0) });
  if (m === "traurig") both((x, y, k) => { auge(x, y + 1, k, .9); braue(x, y - 18, k, 3, -3); s.punkt(x + k * 7, y + 8, 2.4, "#bfe4f4", 3) });
  if (m === "boese") both((x, y, k) => { auge(x, y + 1, k, .9); braue(x, y - 13, k, -4, 4) });
  if (m === "staun") both((x, y, k) => { s.form(oval(x, y, 12.5, 14), "#fffaf0", { b: 3.4, l: 0, s: 0, h: 0, glatt: 1, lf: LID }).punkt(x, y, 10.4, dunkel(i, .55), 12); const P = []; for (let q = 0; q <= 34; q++) { const a = q / 34 * Math.PI * 4.6 * k, r = q / 34 * 8; P.push([x + Math.cos(a) * r, y + Math.sin(a) * r * 1.15]) } s.strich(P, 2, "#fff6e0", 0); braue(x, y - 23, k, 0, 0) });
  if (m === "froh") both((x, y, k) => { bogen(x, y, 1); braue(x, y - 19, k, 0, 0) }); if (m === "zu" || m === "schlaf") both((x, y, k) => { bogen(x, y + 1, -1); braue(x, y - 17, k, 1, 0) });
  const x = -5, y = -22, mu = "#b5463c", O = { b: 2.6, l: 0, s: 0, h: 0, glatt: 1, lf: "#8f3a2c" };
  if (m === "froh") s.form(K([x - 12, y - 2, 1], [x, y], [x + 12, y - 2, 1], [x + 7, y + 10], [x - 7, y + 10]), mu, { ...O, in: q => q.punkt(x, y + 10, 6.5, "#f08a80", 4.4) }); else if (m === "staun") s.strich(L([x - 9, y + 3], [x - 5.4, y], [x - 1.8, y + 4], [x + 1.8, y], [x + 5.4, y + 4], [x + 9, y + 1]), 3, "#a3483a"); else if (m === "iss") s.form(oval(x, y + 2, 6.5, 4.2), mu, O); else if (m === "traurig" || m === "boese") s.strich(L([x - 8, y + 5], [x, y], [x + 8, y + 5]), 3, "#a3483a"); else if (m === "schlaf") s.form(oval(x, y + 2, 3.6, 3), mu, O); else s.strich(L([x - 12, y - 3], [x - 6, y + 2], [x, y + 3], [x + 6, y + 2], [x + 12, y - 3]), 3.2, "#c04a30");
  if (c.brille) for (const [u, v] of [G.l, G.r]) { s.x.strokeStyle = "#6b4a3a"; s.x.lineWidth = 3; s.x.beginPath(); s.x.arc(u, v, 17, 0, 7); s.x.stroke() } if (c.brille) s.strich(L([-15, -48], [-4, -51], [7, -48]), 3, "#6b4a3a");
}
