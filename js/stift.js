// Stift: malt weiche, handgezeichnete Formen mit brauner Tuschelinie, Aquarellfläche und durchgezogenem, lebendigem Strich.
import { getStroke } from "./freihand.js";
export const { min, max, abs, sin, cos, PI, hypot, floor, ceil, round, sqrt, atan2, exp } = Math;
export const mix = (a, b, t) => a + (b - a) * t, klemm = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
export const zufall = s => () => (s = s * 16807 % 2147483647) / 2147483647;
const HEX = {}; export const rgb = f => HEX[f] ??= (f = f.replace("#", ""), f.length === 3 ? [...f].map(x => parseInt(x + x, 16)) : [0, 2, 4].map(i => parseInt(f.slice(i, i + 2), 16)));
const hex = a => "#" + a.map(x => round(klemm(x, 0, 255)).toString(16).padStart(2, "0")).join("");
export const misch = (a, b, t) => { const p = rgb(a), q = rgb(b); return hex(p.map((x, i) => mix(x, q[i], t))) };
// Schatten kippt ins Warme oder Violette, Licht ins Cremige: so wirkt es gemalt statt abgedunkelt
export const dunkel = (f, t = .5) => { const [r, g, b] = rgb(f), blau = b > r ? 1 : 0, k = blau ? [.62, .6, .86] : [.84, .56, .5]; return hex([r * mix(1, k[0], t), g * mix(1, k[1], t), b * mix(1, k[2], t)]) };
export const hell = (f, t = .5) => misch(f, "#fff6dc", t);
export const LINIE = "#4b2a1e";

// ---------- Wege: Punkte [x, y] oder [x, y, 1] für eine Ecke ----------
export function kurve(P, zu = true, fein = 2.6) { const n = P.length, aus = [], g = i => zu ? P[(i + n) % n] : P[klemm(i, 0, n - 1)]; for (let i = 0; i < (zu ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2), l = hypot(c[0] - b[0], c[1] - b[1]), m = max(2, round(l / fein)), t1 = b[2] ? [(c[0] - b[0]) * .6, (c[1] - b[1]) * .6] : [(c[0] - a[0]) * .5, (c[1] - a[1]) * .5], t2 = c[2] ? [(c[0] - b[0]) * .6, (c[1] - b[1]) * .6] : [(d[0] - b[0]) * .5, (d[1] - b[1]) * .5]; for (let j = 0; j < m; j++) { const t = j / m, t_ = t * t, h = t_ * t, x = 2 * h - 3 * t_ + 1, y = h - 2 * t_ + t, z = -2 * h + 3 * t_, w = h - t_; aus.push([x * b[0] + y * t1[0] + z * c[0] + w * t2[0], x * b[1] + y * t1[1] + z * c[1] + w * t2[1]]) } } if (!zu) aus.push(P[n - 1].slice(0, 2)); return aus }
export const oval = (x, y, a, b = a, w = 0, n = 0) => { n ||= max(14, round((a + b) * .9)); const c = cos(w), s = sin(w); return Array.from({ length: n }, (_, i) => { const t = i / n * PI * 2, u = cos(t) * a, v = sin(t) * b; return [x + u * c - v * s, y + u * s + v * c] }) };
export const kasten = (x, y, w, h, r = 8, sch = 0) => { r = min(r, w / 2, h / 2); const p = [], q = (cx, cy, a) => { for (let i = 0; i <= 5; i++) { const t = a + i / 5 * PI / 2; p.push([cx + cos(t) * r, cy + sin(t) * r]) } }; q(x + r, y + r, PI); q(x + w - r, y + r, PI * 1.5); q(x + w - r, y + h - r, 0); q(x + r, y + h - r, PI / 2); const aus = []; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length], m = max(1, round(hypot(a[0] - b[0], a[1] - b[1]) / 7)); for (let j = 0; j < m; j++) { const X = mix(a[0], b[0], j / m), Y = mix(a[1], b[1], j / m); aus.push([X + sch * (y + h - Y), Y]) } } return aus };
export const vieleck = (P, fein = 5) => { const aus = []; P.forEach((a, i) => { const b = P[(i + 1) % P.length], m = max(1, round(hypot(a[0] - b[0], a[1] - b[1]) / fein)); for (let j = 0; j < m; j++) aus.push([mix(a[0], b[0], j / m), mix(a[1], b[1], j / m)]) }); return aus };
export const linie = (...P) => { const aus = [P[0]]; for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], m = max(1, round(hypot(a[0] - b[0], a[1] - b[1]) / 5)); for (let j = 1; j <= m; j++) aus.push([mix(a[0], b[0], j / m), mix(a[1], b[1], j / m)]) } return aus };
export const spiegel = P => P.map(([x, ...r]) => [-x, ...r]).reverse(), schieb = (P, x, y, k = 1, w = 0) => { const c = cos(w) * k, s = sin(w) * k; return P.map(([a, b, ...r]) => [a * c - b * s + x, a * s + b * c + y, ...r]) };

// ---------- Werkstoffe: Papierkorn, Borstenzug, Buntstift-Schraffur ----------
const STOFF = {}; function stoff(n) { if (STOFF[n]) return STOFF[n]; const N = 256, c = document.createElement("canvas"); c.width = c.height = N; const x = c.getContext("2d"), d = x.createImageData(N, N), D = d.data, z = zufall(n.length * 991 + 77), G = 32, g = Array.from({ length: G * G }, z), w = (i, j, a, b) => { const u = i / N * a, v = j / N * b, p = floor(u), q = floor(v), s = u - p, t = v - q, h = (k, l) => g[(k % a) % G + (l % b) % G * G], e = s * s * (3 - 2 * s), f = t * t * (3 - 2 * t); return mix(mix(h(p, q), h(p + 1, q), e), mix(h(p, q + 1), h(p + 1, q + 1), e), f) };
  if (n === "papier") for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const v = w(i, j, 32, 32) * .45 + z() * .55, k = (j * N + i) * 4; D[k] = 92; D[k + 1] = 56; D[k + 2] = 44; D[k + 3] = v > .62 ? (v - .62) * 300 : 0 }
  if (n === "licht") for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const v = w(i, j, 16, 32) * .5 + z() * .5, k = (j * N + i) * 4; D[k] = 255; D[k + 1] = 248; D[k + 2] = 226; D[k + 3] = v > .66 ? (v - .66) * 420 : 0 }
  if (n === "borste") { const R = Array.from({ length: N }, () => z() < .3 ? z() : z() * .25); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const v = R[j] * .7 + R[(j + 1) % N] * .3, t = w(i, j, 4, 32), k = (j * N + i) * 4; D[k + 3] = max(0, v * (t > .38 ? 1 : t * 1.6) - .16) * 300 * (.6 + z() * .4) } }
  if (n === "stift") for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const q = (j + sin(i / N * PI * 4) * 1.6) % 8, v = max(0, 1 - abs(q - 3.4) / 1.9), k = (j * N + i) * 4; D[k + 3] = v * (z() < .72 ? 1 : .2) * (w(i, j, 8, 32) > .3 ? 255 : 110) }
  x.putImageData(d, 0, 0); return STOFF[n] = c }
const GETOENT = {}; function getoent(n, f) { const k = n + f; if (GETOENT[k]) return GETOENT[k]; const a = stoff(n), c = document.createElement("canvas"); c.width = c.height = a.width; const x = c.getContext("2d"); x.drawImage(a, 0, 0); x.globalCompositeOperation = "source-in"; x.fillStyle = f; x.fillRect(0, 0, 256, 256); const l = Object.keys(GETOENT); if (l.length > 90) delete GETOENT[l[0]]; return GETOENT[k] = c }
// Farben wie aus einem kleinen Malkasten: etwas gedeckter und wärmer
const TON = {}; export const ton = f => f.length > 7 ? f : TON[f] ??= misch(f, "#c99f72", .1);

export class Stift {
  constructor(x, o = {}) { this.x = x; this.b = (o.b ?? 4.4) * .82; this.lf = o.lf ?? LINIE; this.z = zufall(o.saat ?? 7); this.kw = o.korn ?? .8; this.fk = o.faser ?? .42; this.tu = o.tusche ?? 1 }
  weg(P, zu = true) { const x = this.x; x.beginPath(); P.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); if (zu) x.closePath() }
  stoff(n, f, a, b, w, h, al, gr = .5, dr = 0) { const x = this.x, p = x.createPattern(f ? getoent(n, f) : stoff(n), "repeat"); x.globalAlpha = al; x.fillStyle = p; x.save(); x.translate(a, b); x.rotate(dr); x.scale(gr, gr); const r = hypot(w, h) / gr; x.fillRect(-r, -r, r * 2, r * 2); x.restore(); x.globalAlpha = 1 }
  // Fläche: matte Farbe mit Borstenzug, ein harter Schatten unten rechts, Lichtkante oben links, Schraffur, Korn. o.in malt Muster, o.b = Strichbreite
  form(P, f, o = {}) {
    const x = this.x; let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const [u, v] of P) { a = min(a, u); b = min(b, v); c = max(c, u); d = max(d, v) } const w = c - a, h = d - b, g = min(w, h), z = this.z, sch = o.s ?? .5, li = o.h ?? .5; if (typeof f === "string") f = ton(f); else f = f.map(ton); const f0 = typeof f === "string" ? f : f[0], dk = o.d ?? dunkel(typeof f === "string" ? f : f[1], .8);
    x.save(); this.weg(P); if (typeof f !== "string") { const v = x.createLinearGradient(o.quer ? a : 0, o.quer ? 0 : b, o.quer ? c : 0, o.quer ? 0 : d); f.forEach((q, i) => v.addColorStop(i / (f.length - 1), q)); x.fillStyle = v } else x.fillStyle = f; x.globalAlpha = o.a ?? 1; x.fill(); x.clip(); x.globalAlpha = 1;
    if (o.in) { x.save(); o.in(this); x.restore() }
    const gross = g > 13 && !o.glatt, dr = -.42 + (z() - .5) * .5;
    if (gross && this.kw) { this.stoff("borste", dk, a, b, w, h, (.2 + sch * .12) * this.fk, .42, dr); this.stoff("borste", hell(f0, .85), a + 9, b + 31, w, h, .26 * (.4 + li) * this.fk, .5, dr + .12) }
    const sichel = (dx, dy, fa, al, n) => { x.save(); x.beginPath(); x.rect(a - g, b - g, w + g * 2, h + g * 2); P.forEach(([u, v], i) => { const q = 0; i ? x.lineTo(u + dx + q, v + dy + q) : x.moveTo(u + dx, v + dy) }); x.closePath(); if (n) { x.clip("evenodd"); this.stoff(n, fa, a, b, w, h, al, n === "stift" ? .52 : .4, n === "stift" ? -.8 : dr) } else { x.globalAlpha = al; x.fillStyle = fa; x.fill("evenodd") } x.restore() };
    if (sch && g > 7) { const k = min(g * (o.st ?? .2) * .62, 13) * (o.sx === 0 ? 0 : 1), m = min(g * .13, 13); if (gross) sichel(-k * 1.9, -m * 1.9, dk, .34 * sch * 1.5 * this.fk, "stift"); sichel(-k, -m, dk, .56 * sch * 1.35) }
    if (li && gross) sichel(min(g * .05, 3.4), min(g * .055, 3.8), hell(f0, .9), .62 * li * 1.4);
    if (this.kw && !o.glatt) { this.stoff("papier", 0, a, b, w, h, this.kw * .5, .5); if (gross) this.stoff("licht", 0, a + 5, b, w, h, .34, .55) }
    if (sch && g > 17 && g < 240 && !o.glatt && o.tusche !== 0 && this.tu) this.tusche(a, b, w, h, g, dk, sch);
    if (o.t && g > 12) { const n = P.length; let bi = 0, bw = -1e9; P.forEach(([u, v], i) => { const q = -(u - a) / w * .6 - (v - b) / h; if (q > bw) { bw = q; bi = i } }); const [u, v] = P[bi], mx = a + w / 2, my = b + h / 2, px = mix(u, mx, .24), py = mix(v, my, .24), r = min(g * .13, 12) * min(1.15, o.t); this.strich([[px - r, py + r * .62], [px - r * .4, py - r * .05], [px + r * .3, py - r * .5], [px + r, py - r * .7]], r * .42, hell(f0, .95)); this.punkt(px + r * 1.55, py - r * .82, r * .17, hell(f0, .95)) }
    x.restore(); if (o.b !== 0) this.rand(P, (o.b ?? this.b / .82) * .82, o.lf ?? (this.lf === LINIE ? misch(LINIE, dunkel(f0, 1), .24) : this.lf), true, o.l ?? 1); return this
  }
  // Tuscheschraffur wie von der Feder: gebogene, spitz auslaufende Striche in der Schattenecke, unten eine zweite Lage quer. Eigener Zufall, damit alles andere gleich bleibt
  tusche(a, b, w, h, g, dk, sch) { const x = this.x, z = zufall(round(abs(a * 13 + b * 7 + w * 31 + h * 17)) % 9973 + 3), l = min(g * .34, 30), ab = klemm(g * .062, 2.3, 5.2), br = klemm(g * .021, .62, 1.5); x.save(); x.fillStyle = misch(dk, LINIE, .62); x.globalAlpha = klemm(.5 + sch * .4, 0, .8);
    const s = (px, py, le, wi, k) => { const u = cos(wi) * le, v = sin(wi) * le, nx = -sin(wi), ny = cos(wi), bg = le * .16; x.beginPath(); x.moveTo(px, py); x.quadraticCurveTo(px + u * .5 + nx * (bg + br * k), py + v * .5 + ny * (bg + br * k), px + u, py + v); x.quadraticCurveTo(px + u * .5 + nx * (bg - br * k), py + v * .5 + ny * (bg - br * k), px, py); x.fill() };
    for (let i = 0, n = floor(h * .72 / ab); i < n; i++) { const t = i / n, y = b + h * .97 - i * ab - z() * ab * .4; if (z() > .1 + t * .1) s(a + w * (1.01 - .1 * z()), y, l * (1.05 - t * .72) * (.75 + z() * .4), PI + .62 + t * .25, 1 - t * .4) }
    if (g > 34) for (let i = 0, n = floor(w * .5 / ab); i < n; i++) { const t = i / n; s(a + w * .93 - i * ab, b + h * (1.0 - .03 * z()), l * .62 * (1 - t * .75), -PI / 2 - .5, .8) }
    x.restore() }
  // Umriss: eine geschlossene, runde Linie ohne Lücke und ohne Knick, unten rechts etwas kräftiger. Offene Striche zieht der Freihandstift (perfect-freehand)
  rand(P, b = this.b, f = this.lf, zu = true, l = 1, spitz = 1) {
    const n = P.length, x = this.x, ph = this.z() * 9; if (n < 2) return this; const L = [0]; for (let i = 1; i < n; i++) L.push(L[i - 1] + hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); let len = L[n - 1]; if (zu) len += hypot(P[0][0] - P[n - 1][0], P[0][1] - P[n - 1][1]); if (len < .1) return this;
    x.save(); x.lineJoin = x.lineCap = "round"; x.strokeStyle = x.fillStyle = f;
    if (zu) { const k = max(2, round(len / 70)), am = b > 1.6 && len > 40 ? min(.55, b * .12) : 0, Q = am ? P.map(([u, v], i) => { const w = L[i] / len * PI * 2; return [u + am * sin(w * k + ph), v + am * cos(w * (k + 1) + ph)] }) : P; x.beginPath(); Q.forEach(([u, v], i) => i ? x.lineTo(u, v) : x.moveTo(u, v)); x.closePath(); x.lineWidth = b * .9; x.stroke(); if (b > 2) { x.translate(b * .07, b * .15); x.stroke() } }
    else if (!spitz || len < 7) { x.beginPath(); P.forEach(([u, v], i) => i ? x.lineTo(u, v) : x.moveTo(u, v)); x.lineWidth = b; x.stroke() }
    else { const tp = min(len * .3, b * 4.5), S = getStroke(P.map(([u, v], i) => [u, v, .42 + .3 * sin(L[i] / len * PI)]), { size: b * 1.12, thinning: .55, smoothing: .6, streamline: .1, simulatePressure: false, start: { taper: tp, cap: true }, end: { taper: tp, cap: true }, last: true }); if (S.length > 2) { x.beginPath(); x.moveTo(S[0][0], S[0][1]); for (let i = 0; i < S.length; i++) { const [a, c] = S[i], [d, e] = S[(i + 1) % S.length]; x.quadraticCurveTo(a, c, (a + d) / 2, (c + e) / 2) } x.closePath(); x.fill() } }
    x.restore(); return this
  }
  strich(P, b = this.b * .7, f = this.lf, spitz = 1) { return this.rand(P, b, f, false, 0, spitz) }
  punkt(x, y, r, f = this.lf, ry = r, w = 0) { const c = this.x; c.fillStyle = f; c.beginPath(); c.ellipse(x, y, r, ry, w, 0, 7); c.fill(); return this }
  flaeche(P, f, a = 1) { const c = this.x; c.globalAlpha = a; c.fillStyle = f; this.weg(P); c.fill(); c.globalAlpha = 1; return this }
  // getupfte Farbwolke wie mit trockenem Schwamm: flacher Kern, nach außen einzelne Tupfen
  wolke(x, y, r, f, a = .5, ry = r) { const c = this.x, z = this.z, n = min(900, round(r * ry * .34 + 26)), d = klemm(r / 22, .55, 1.5); f = ton(f); c.save(); c.fillStyle = f; c.globalAlpha = min(1, a) * .62; c.beginPath(); const q = z() * 9; for (let i = 0; i <= 22; i++) { const w = i / 22 * PI * 2, e = .56 + .05 * sin(w * 3 + q) + .03 * sin(w * 7 + q); c.lineTo(x + cos(w) * r * e, y + sin(w) * ry * e) } c.fill(); c.globalAlpha = min(1, a * 1.1); c.beginPath(); for (let i = 0; i < n; i++) { const w = z() * PI * 2, t = .34 + z() * z() * .66 + z() * .06, u = x + cos(w) * r * t, v = y + sin(w) * ry * t, e = d * (.45 + z() * .5); c.moveTo(u + e, v); c.arc(u, v, e, 0, 7) } c.fill(); c.restore(); return this }
  // Lichtschein in drei gemalten Stufen
  schein(x, y, r, f, a = .5, ry = r) { const c = this.x, q = this.z() * 9; c.save(); c.fillStyle = f; for (const [k, al] of [[1, .3], [.72, .4], [.42, .6]]) { c.globalAlpha = min(1, a * al * .8); c.beginPath(); for (let i = 0; i <= 26; i++) { const w = i / 26 * PI * 2, e = k * (1 + .035 * sin(w * 5 + q) + .02 * sin(w * 9 + q)); c.lineTo(x + cos(w) * r * e, y + sin(w) * ry * e) } c.fill() } c.restore(); return this }
  // Buntstift-Striche über eine Stelle
  schraff(x, y, w, h, f, n = 4, b = 2, dr = -.5) { for (let i = 0; i < n; i++) { const u = x + (i / max(1, n - 1) - .5) * w, k = h * (.42 + this.z() * .16); this.strich(linie([u - sin(dr) * -k, y - cos(dr) * k], [u + sin(dr) * -k, y + cos(dr) * k]), b, f) } return this }
}
