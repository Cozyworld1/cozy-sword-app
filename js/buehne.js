// Kleine Bühne im Gästebuch: der Gast steht in seinem Zimmer, atmet, gähnt und antwortet, wenn man ihn antippt.
import { malGast } from "./gaeste.js"; import { herzP, sternP } from "./betten.js";
const { sin, abs, PI, random, min } = Math, W = 340, H = 214;
const BEWEGT = [ // jede Antwort: Dauer und Haltung über die Zeit u (0 bis 1)
  { d: 1.1, m: "froh", f: u => ({ y: abs(sin(u * PI * 2)) * 30, s: sin(u * PI * 4) * .05 }) },
  { d: 1.2, m: "froh", f: u => ({ y: sin(u * PI) * 40, w: (u < .5 ? 2 * u * u : 1 - (2 - 2 * u) ** 2 / 2) * PI * 2 }) },
  { d: 1.3, m: "wach", f: u => ({ w: sin(u * PI * 6) * .13 * (1 - u), y: 0, s: 0 }) },
  { d: 1.4, m: "gaehn", f: u => ({ y: 0, s: sin(u * PI) * .14 }) },
  { d: 1.2, m: "blinz", f: u => ({ x: sin(u * PI * 2) * 22, y: abs(sin(u * PI * 4)) * 8, w: sin(u * PI * 2) * .08 }) }];
export function buehne(c, g, o) { const q = min(3, Math.max(2, devicePixelRatio || 2)), x = c.getContext("2d"), bild = {}; c.width = W * q; c.height = H * q; const bg = new Image(); bg.src = `bilder/w${o.w}.jpg`; let t0 = 0, re = null, letzte = -1, teil = [], T = 0;
  const gast = m => bild[m] ??= (() => { const e = document.createElement("canvas"); e.width = 190 * q; e.height = 150 * q; const y = e.getContext("2d"); y.scale(q, q); y.translate(95, 132); y.scale(1.32, 1.32); malGast(y, g, m); return e })();
  const mal = ms => { if (!c.isConnected && t0) return; t0 ||= ms; T = (ms - t0) / 1000; x.setTransform(q, 0, 0, q, 0, 0); if (bg.complete && bg.naturalWidth) { const k = W / bg.naturalWidth, h = bg.naturalHeight * k; x.drawImage(bg, 0, (H - h) * .98, W, h) } else { x.fillStyle = "#4a4480"; x.fillRect(0, 0, W, H) }
    // Kissen als Bühne
    x.save(); x.translate(W / 2, H - 27); x.fillStyle = "#3a203044"; x.beginPath(); x.ellipse(0, 18, 112, 9, 0, 0, 7); x.fill(); x.fillStyle = "#4b2a1e"; x.beginPath(); x.ellipse(0, 4, 108, 21, 0, 0, 7); x.fill(); x.fillStyle = o.kissen; x.beginPath(); x.ellipse(0, 2, 104.6, 17.6, 0, 0, 7); x.fill(); x.strokeStyle = "#ffffff88"; x.lineWidth = 2; x.setLineDash([6, 6]); x.beginPath(); x.ellipse(0, 2, 95, 12.6, 0, 0, 7); x.stroke(); x.setLineDash([]); x.restore();
    let m = T % 6.4 < 4.4 ? "wach" : "zu", p = {}; if (T % 4.4 < .13) m = "zu"; if (re) { const u = (T - re.t) / re.b.d; if (u >= 1) re = null; else { m = re.b.m; p = re.b.f(u) } } const a = re || o.ruhig ? 0 : sin(T * 1.9) * .014, s = p.s ?? 0; x.save(); x.translate(W / 2 + (p.x ?? 0), H - 26 - (p.y ?? 0)); if (p.w) { x.translate(0, -48); x.rotate(p.w); x.translate(0, 48) } x.scale(1 - a * .5 - s * .5, 1 + a + s); x.drawImage(gast(m), -95, -132, 190, 150); x.restore();
    for (const p of teil) { const u = (T - p.t) / 1.2; if (u < 0 || u > 1) continue; x.save(); x.translate(p.x + p.v * u * 40, p.y - u * 66 + u * u * 26); x.rotate(p.v * u); x.scale(p.k, p.k); x.globalAlpha = 1 - u * u; p.h ? herzP(x) : sternP(x, "#f8d468"); x.restore() } teil = teil.filter(p => T - p.t < 1.2);
    if (!o.ruhig) requestAnimationFrame(mal); else if (re) { re = null } }; if (o.ruhig) { bg.onload = () => mal(1); mal(1) } else requestAnimationFrame(mal);
  c.onclick = () => { let k; do k = random() * BEWEGT.length | 0; while (k === letzte); letzte = k; if (!o.ruhig) { re = { t: T, b: BEWEGT[k] }; for (let i = 0; i < 7; i++) teil.push({ x: W / 2 + (random() - .5) * 130, y: H - 80 - random() * 40, v: random() * 2 - 1, t: T + random() * .25, k: .8 + random() * .6, h: i % 3 }) } o.sagt() } }
