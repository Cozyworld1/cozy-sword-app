// Figur: setzt die gemalten Teile zusammen und bewegt sie. Reine Rechnung, kein Zeichnen: liefert Teile mit Ort, Drehung, Größe.
import { sin, cos, PI, min, max, abs, klemm, mix } from "./stift.js";
import { ART } from "./tiere.js"; import { HUTM } from "./gewand.js"; import { passt, grosserHut, schlapp } from "./sitz.js";
// aus: Liste [Teil, x, y, Drehung, sx, sy]; Teile: kopf, ohr0, ohr1, rumpf, armF (fern), armN (nah), bein, schwanz, hut, g:Miene, last (getragene Ware)
export function pose(c, art, t, o = {}) {
  const h = !!o.hinten, k = o.kraft ?? 1, p = o.phase ?? 0, T = t + p, laeuft = art === "lauf" || art === "renn", traegt = o.traegt, aus = [], A = ART[c.art] ?? ART.katze;
  let kx = 0, ky = 0, kw = 0, rx = 0, ry = 0, rw = 0, rs = 1, aF = .18, aN = -.18, b0 = 0, b1 = 0, y0 = 0, y1 = 0, sw = sin(T * 2.2) * .12, ow = 0, hy = 0, x0 = 0, x1 = 0, miene = o.miene;
  const w = T * (art === "renn" ? 13 : 9.5);
  if (laeuft) { const s = sin(w), g = art === "renn" ? 1.35 : 1; b0 = s * .62 * g; b1 = -s * .62 * g; y0 = -max(0, cos(w)) * 7 * g; y1 = -max(0, -cos(w)) * 7 * g; if (h) { b0 *= .25; b1 *= .25; y0 *= 1.7; y1 *= 1.7 } hy = -abs(sin(w)) * 6 * g + 1; rw = s * .035 + (art === "renn" && !h ? -.1 : 0); kw = -s * .05 + (art === "renn" && !h ? -.04 : 0); aF = -s * .75 * g + .1; aN = s * .75 * g - .1; if (h) { aF = .35 + s * .3; aN = -.35 + s * .3 } sw = sin(w) * .22; ow = cos(w) * .16 * g; ky = abs(cos(w)) * 2 }
  else { const a = sin(T * 2.4); rs = 1 + a * .018; ky = -a * 1.6; kw = sin(T * 1.1) * .025; aF += a * .04; aN -= a * .04; ow = sin(T * 2.4 + 1) * .03 }
  if (art === "froh") { const s = abs(sin(T * 7)); hy = -s * 20; aF = 2.3 + sin(T * 14) * .3; aN = -2.3 - sin(T * 14) * .3; rs = 1 + (s - .5) * .08; ow = -cos(T * 14) * .2; b0 = .15; b1 = -.15; miene ??= "froh" }
  if (art === "wink") { aN = -2.5 + sin(T * 9) * .35; kw += .06; miene ??= "froh" }
  if (art === "arbeit") { const s = sin(T * 8); aF = .95 + s * .22; aN = -.35 + s * .35; ky += s * 1.2; rw = -.03 }
  if (art === "ruehr") { aF = 1.0 + sin(T * 6) * .25; aN = .55 + cos(T * 6) * .25; rw = sin(T * 6) * .03 }
  if (art === "tipp") { aF = .8 + max(0, sin(T * 11)) * .3; aN = .5 + max(0, -sin(T * 11)) * .3 }
  if (art === "iss") { const s = max(0, sin(T * 5)); aF = 1.5 + s * .5; ky += s * 1.5; miene ??= s > .5 ? "iss" : "zu" }
  if (art === "schlaf") { kw = .12; ky = 8 + sin(T * 1.6) * 1.5; miene = "schlaf"; aF = .3; aN = -.3 }
  if (art === "trauer") { kw = -.05; ky = 5; miene ??= "traurig"; ow = .25 }
  if (art === "schlag") { const u = klemm(o.u ?? 0), z = u < .3 ? u / .3 : 1 - (u - .3) / .7; aN = u < .3 ? -2.6 * z : mix(1.4, -.2, (u - .3) / .7); rw = u < .3 ? .16 * z : -.2 * z; kw = -rw * .4; hy = -z * 7 }
  if (art === "zauber") { aF = 2.0 + sin(T * 10) * .08; aN = -2.0 - sin(T * 10) * .08; hy = -6 - sin(T * 5) * 3; ow = .15 }
  if (art === "autsch") { rw = .22 * (1 - (o.u ?? 0)); kw = .15 * (1 - (o.u ?? 0)); miene ??= "staun" }
  if (art === "sitz") { b0 = 1.2; b1 = .9; hy = 14 }
  if (traegt === "kopf") { aF = 2.75; aN = -2.75 } else if (traegt) { aF = 1.25; aN = h ? -1.25 : 1.05 } if (o.aF != null) aF = o.aF; if (o.aN != null) aN = o.aN;
  if (c.waffe && !traegt && o.aN == null && (art === "steh" || laeuft || art === "sitz" || art === "trauer")) aN = laeuft ? -.75 + aN * .3 : -.8 + aN * .2;
  if (!miene) { const z = (T * .37) % 1; miene = z > .955 ? "zu" : c.miene ?? "normal" }
  // Rumpf dreht um die Hüfte, alles darüber hängt daran
  const H = -26 + hy, an = (x, y) => [x * cos(rw) - y * sin(rw) + rx, H + (x * sin(rw) + y * cos(rw)) * rs], [nx, ny] = an(h ? 0 : -2, -56), kf = (x, y) => [nx + kx + x * cos(kw) - y * sin(kw), ny + ky + x * sin(kw) + y * cos(kw)], q = h ? -1 : 1;
  const [ax, ay] = an(-31, -47), [bx, by] = an(31, -48), [sx, sy] = an(h ? 0 : 27, -10);
  if (!h && c.umhang) aus.push(["umhang", ...an(0, -58), rw * .6 + sw * .5, 1.06 + sin(T * 2.4 + .8) * .03, 1]); if (!h && c.haar) aus.push(["haarH", ...kf(0, 0), kw + ow * .4, 1, 1]); if (!h && A.sw) aus.push(["schwanz", sx, sy, sw, 1, 1]);
  aus.push(["bein", -14, -24 + min(0, y0) + hy * (laeuft ? 0 : 1), b0, 1, 1], ["bein", 13, -24 + min(0, y1) + hy * (laeuft ? 0 : 1), b1, h ? -1 : 1, 1]);
  const last = traegt && traegt !== "kopf" ? ["last", ...an(h ? 0 : -30, -30), rw, 1, 1] : null; if (h && last) aus.push(last);
  if (!h || traegt) aus.push(["armF", ax, ay, aF, 1, 1]); aus.push(["rumpf", rx, H, rw, 1, rs]); if (h && !traegt) aus.push(["armF", ax, ay, aF, 1, 1]);
  const hand = (x, y, w, k) => c.waffe && !traegt && aus.push(["waffe", x - sin(w) * 34, y + cos(w) * 34, o.wW ?? (w + 1.18 + (h ? .12 : 0)), 1, 1]);
  if (h && c.umhang) aus.push(["umhang", ...an(0, -60), rw * .6 + sw * .35, 1 + sin(T * 3) * .03, 1 + (laeuft ? sin(w * 2) * .06 : 0)]); if (h) hand(bx, by, aN, 1); if (h) aus.push(["armN", bx, by, aN, -1, 1]); else if (!last && traegt !== "kopf" && !c.waffe) aus.push(["armN", bx, by, aN, 1, 1]);
  if (h && A.sw) aus.push(["schwanz", sx, sy, sw - .5, 1, 1]);
  // Reihenfolge: Stehohren hinter dem Kopf, der Hut davor zwischen den Ohren. Schlappohren liegen am Kopf unter dem Hut. Durch das Kopftuch schauen Stehohren heraus. Beim Frosch sitzt der Hut hinter den Augenhügeln.
  const p1 = passt(c), gh = grosserHut(c), sl = p1 && schlapp(c), fr = p1 && c.art === "frosch", kz = c.hut === "kapuze";
  const hut = () => { if (!c.hut) return; const hy = laeuft ? -abs(cos(w)) * 2 : 0; if (p1) aus.push(["hut", ...kf(0, hy), kw, 1, 1]); else { const hk = A.mensch ? HUTM.has(c.hut) ? 1 : 1.3 : .84; aus.push(["hut", ...kf(h ? -2 : 2, (A.mensch ? HUTM.has(c.hut) ? -122 : -110 : -95) + hy), kw * 1.3, (h ? -1 : 1) * hk, hk]) } };
  const ohr = i => { const e = A.o[i]; if (!e) return; const hase = c.art === "hase" && gh && !kz && c.hut !== "tuch", [x, y] = kf(hase ? (i ? 52 : -51) * q : e[0] * q, hase ? -80 : e[1]); aus.push(["ohr" + i, x, y, ((e[6] ?? 0) * q) + (hase ? (i ? 2.5 : -2.5) * q : 0) + kw + (A.starr ? 0 : ow) * (e[4] ? (i ? -1.6 : 1.6) : (i ? 1 : -1)), q, 1]) };
  const vorn = i => { const e = A.o[i]; return e && (e[4] || sl && gh && !kz) }, tuch = p1 && c.hut === "tuch";
  for (const i of [0, 1]) if (!vorn(i) && !tuch) ohr(i); aus.push(["kopf", ...kf(0, 0), kw, 1, 1]); if (fr) { hut(); if (!h && gh && !kz) aus.push(["huegel", ...kf(0, 0), kw, 1, 1]) } if (!h) aus.push(["g:" + miene, ...kf(0, 0), kw, 1, 1]); if (c.haar && !h) aus.push(["haarV", ...kf(0, 0), kw, 1, 1]);
  if (kz && p1 && !fr) hut(); for (const i of [0, 1]) if (vorn(i) && !tuch) ohr(i); if (!fr && !(kz && p1)) hut(); if (tuch) { ohr(0); ohr(1) }
  if (!h && c.waffe && !traegt) { hand(bx, by, aN, 1); aus.push(["armN", bx, by, aN, 1, 1]) }
  if (!h && !last && traegt === "kopf") aus.push(["armN", bx, by, aN, 1, 1]); if (last && !h) aus.push(last, ["armN", bx, by, aN, 1, 1]); if (traegt === "kopf") aus.push(["last", ...kf(0, c.hut ? -122 : -106), kw, 1, 1]);
  return aus }
