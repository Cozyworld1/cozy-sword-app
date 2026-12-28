// Plumpaw-Easter-Eggs: Die Karte „Ein Spiel von Plumpaw“ wird beim Öffnen zu einem Gegenstand aus dem Spiel, wie der Tropfen in Krümelritter und die Laterne in Drakelia.
// Eingebunden vor marke.js mit data-ei="wolle|zug|stern|tasse|glas|kissen". marke.js fragt im Intro PlumpawEi(karte) und nimmt sonst den alten Übergang.
// Versteckt: Ein Tipp auf das Plumpaw-Zeichen im Startbildschirm spielt das Ganze noch einmal. Eigener Code, keine fremden Lizenzen.
(function () {
  "use strict";
  const art = document.currentScript.dataset.ei, T = "#6b4032", PI = Math.PI;
  const k01 = (p, a, b) => Math.max(0, Math.min(1, (p - a) / (b - a))), weich = u => u * u * (3 - 2 * u), raus = u => 1 - (1 - u) ** 3, rein = u => u * u, misch = (a, b, u) => a + (b - a) * u;
  const zufall = i => { const s = Math.sin(i * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s) };
  let x; // Zeichenfläche des laufenden Bildes
  const pfad = d => new Path2D(d), malt = (f, st, w = 13) => p => { if (f) { x.fillStyle = f; x.fill(p) } if (st) { x.strokeStyle = st; x.lineWidth = w; x.stroke(p) } };
  const mit = (X, Y, r, sx, sy, f) => { x.save(); x.translate(X, Y); x.rotate(r); x.scale(sx, sy); f(); x.restore() };
  const kreis = (X, Y, r, f, st = T, w = 13) => { const p = new Path2D(); p.arc(X, Y, Math.max(.1, r), 0, 2 * PI); malt(f, st, w)(p) };
  const HERZ = pfad("M0 26C-44 -4 -28 -34 0 -14C28 -34 44 -4 0 26Z"), FUNKE = pfad("M0 -30Q5 -5 30 0Q5 5 0 30Q-5 5 -30 0Q-5 -5 0 -30Z"), BLATT = pfad("M0 -26Q26 -14 14 14Q6 26 0 18Q-6 26 -14 14Q-26 -14 0 -26Z"), FEDER = pfad("M-34 10Q-20 -22 34 -14Q18 18 -18 14L-40 20");
  const rund = (l, o, b, h, r) => { const p = new Path2D(); p.roundRect(l, o, b, h, r); return p };
  // Rundlicher Stern
  const STERN = (() => { const p = new Path2D(), n = 5, P = []; for (let i = 0; i < n * 2; i++) { const a = -PI / 2 + i * PI / n, r = i % 2 ? 330 : 560; P.push([Math.cos(a) * r, Math.sin(a) * r]) } P.forEach((q, i) => { const v = P[(i + 9) % 10], w = P[(i + 1) % 10], t = i % 2 ? .22 : .42, a = [misch(q[0], v[0], t), misch(q[1], v[1], t)], b = [misch(q[0], w[0], t), misch(q[1], w[1], t)]; i ? p.lineTo(...a) : p.moveTo(...a); p.quadraticCurveTo(...q, ...b) }); p.closePath(); return p })();
  const TASSE = pfad("M-335 -290Q0 -255 335 -290Q345 60 250 215Q200 290 90 290H-90Q-200 290 -250 215Q-345 60 -335 -250Z");
  const KISSEN = pfad("M-385 -330Q-330 -300 -200 -312Q0 -330 200 -312Q330 -300 385 -330Q425 -335 410 -285Q372 -170 382 0Q372 170 410 285Q425 335 385 330Q330 300 200 312Q0 330 -200 312Q-330 300 -385 330Q-425 335 -410 285Q-372 170 -382 0Q-372 -170 -410 -285Q-425 -335 -385 -330Z");
  const KUGEL = pfad("M320 0A320 320 0 1 1 -320 0A320 320 0 1 1 320 0Z"), WAGEN = rund(-345, -320, 690, 600, 90), GLAS = pfad("M-250 -330H250Q262 -270 300 -240Q345 -200 345 -130V230Q345 320 250 320H-250Q-345 320 -345 230V-130Q-345 -200 -300 -240Q-262 -270 -250 -330Z"), ETIKETT = rund(-262, -222, 524, 460, 60);
  const licht = (r, dunkel, a) => { const g = x.createRadialGradient(-r * .35, -r * .45, r * .1, 0, 0, r * 1.25); g.addColorStop(0, "rgba(255,255,255," + a + ")"); g.addColorStop(.45, "rgba(255,255,255,0)"); g.addColorStop(1, dunkel); return g };
  const funken = (n, p, a, b, f, mal) => { for (let i = 0; i < n; i++) { const u = k01(p, a + zufall(i) * (b - a) * .55, b + zufall(i + 40) * .1); if (u <= 0 || u >= 1) continue; const w = f(i, u); mit(w[0], w[1], w[2], w[3] ?? 1, w[3] ?? 1, () => { x.globalAlpha = Math.min(1, (1 - u) * 3); mal(i) }) } x.globalAlpha = 1 };
  const augen = (X, Y, a, r) => { x.fillStyle = "#4a2c26"; for (const s of [-1, 1]) { x.beginPath(); x.ellipse(X + s * a, Y, r, r * 1.2, 0, 0, 7); x.fill() } x.fillStyle = "#fff"; for (const s of [-1, 1]) { x.beginPath(); x.arc(X + s * a + r * .3, Y - r * .45, r * .36, 0, 7); x.fill() } };

  // Jedes Ei: form = Ausschnitt der Karte, k = Endgröße, lage(p) = [x, y, Drehung, sx, sy] in Karteneinheiten, hinten/drauf/vorn = Zutaten.
  // Breite und Höhe des Bildschirms stehen in W und H, ebenfalls in Karteneinheiten.
  let W = 560, H = 1100, S = .5;
  const EIER = {
    // Mellopurr: Wollknäuel, eine Katzenpfote stupst es an
    wolle: {
      form: KUGEL, r: 320, k: .56, dauer: 2700,
      lage(p) { const u = rein(k01(p, .5, .98)), R = 320 * S; const X = u * (W / 2 + R * 1.6), hopp = Math.abs(Math.sin(k01(p, .5, .98) * PI * 2.5)) * (1 - k01(p, .5, .98)) * 120; return [X, -hopp, X / R, 1 - .1 * Math.sin(k01(p, .44, .56) * PI), 1 + .07 * Math.sin(k01(p, .44, .56) * PI)] },
      hinten(p, L) { const R = 320 * S, a = k01(p, .5, .56), z = k01(p, .86, 1); if (a > 0) { x.globalAlpha = 1 - z; const f = new Path2D(), l = -W / 2 - 60; f.moveTo(l, R * .97); for (let i = 1; i <= 24; i++) { const q = misch(l, L[0], i / 24); f.lineTo(q, R * .97 + Math.sin(q * .035) * 16 * (1 - i / 24)) } malt(null, T, 19)(f); malt(null, "#ee9d98", 9)(f); x.globalAlpha = 1 } },
      drauf(p, e) { x.globalAlpha = e; x.lineWidth = 9; x.strokeStyle = "rgba(190,84,86,.5)"; for (let i = 0; i < 5; i++) { const o = i * 24; x.beginPath(); x.arc(-420, -420, 330 + o, .1, 1.5); x.stroke(); x.beginPath(); x.arc(420, 440, 350 + o, 3.2, 4.65); x.stroke(); if (i < 4) { x.beginPath(); x.arc(430, -430, 330 + o, 1.7, 3.05); x.stroke(); x.beginPath(); x.arc(-430, 440, 350 + o, 4.8, 6.2); x.stroke() } } },
      vorn(p) { const u = Math.sin(k01(p, .3, .7) * PI) ** .7, sch = k01(p, .44, .54); if (!(u > 0)) return; const X = misch(-W / 2 - 330, -320 * S - 62 + 26 * Math.sin(sch * PI), u); mit(X, 26, -.12 + .16 * Math.sin(sch * PI), .8, .8, () => { const a = pfad("M-700 -62H-30Q74 -70 74 6Q74 82 -30 74H-700Z"); malt("#fff0dc", T)(a); x.strokeStyle = "#f0b983"; x.lineWidth = 34; for (const q of [-150, -240, -330]) { x.beginPath(); x.moveTo(q, -54); x.lineTo(q - 14, 6); x.stroke() } x.strokeStyle = T; x.lineWidth = 9; for (const y of [-20, 26]) { x.beginPath(); x.moveTo(66, y); x.lineTo(30, y + 2); x.stroke() } }) }
    },
    // Lullabahn: beleuchteter Waggon, Nilo schaut aus der Lok
    zug: {
      form: WAGEN, r: 345, k: .37, dauer: 3000,
      lage(p) { const u = k01(p, .5, 1), v = weich(k01(p, .08, .3)); return [-310 * S * v + rein(u) * (W / 2 + 760 * S), Math.sin(p * 70) * 3 * k01(p, .2, .3), Math.sin(p * 34) * .006, 1, 1] },
      hinten(p, L) { const y = 392 * S, a = Math.min(k01(p, .12, .3), 1 - k01(p, .85, 1)); x.globalAlpha = a; x.fillStyle = "#7b6aa8"; x.strokeStyle = T; for (let q = -W / 2 - 60; q < W / 2 + 60; q += 64) { const b = rund(q, y + 6, 34, 20, 7); x.fill(b); x.lineWidth = 6; x.stroke(b) } x.lineWidth = 16; x.beginPath(); x.moveTo(-W / 2 - 60, y + 2); x.lineTo(W / 2 + 60, y + 2); x.stroke(); x.strokeStyle = "#cdbdf0"; x.lineWidth = 6; x.stroke(); x.globalAlpha = 1;
        for (let i = 0; i < 9; i++) { const u = k01(p, .26 + i * .07, .52 + i * .07); if (u <= 0 || u >= 1) continue; const po = this.lage(.26 + i * .07)[0]; mit(po + 770 * S - u * 60, -330 * S - raus(u) * 260, u, 1, 1, () => { x.globalAlpha = (1 - u) * .95; kreis(0, 0, 14 + 46 * raus(u), "#efe6ff", "#a896d4", 7); if (i % 2) mit(0, 0, u * 2, .8, .8, () => malt("#ffd98a")(FUNKE)) }) } x.globalAlpha = 1 },
      drauf(p, e) { x.globalAlpha = e; x.fillStyle = "rgba(255,206,130,.13)"; x.fillRect(-400, -400, 800, 800); x.strokeStyle = "#c9687f"; x.lineWidth = 62; x.stroke(WAGEN); x.strokeStyle = "#ffd9a0"; x.lineWidth = 9; x.stroke(rund(-308, -283, 616, 526, 62)) },
      vorn() { },
      zutat(p, m) { const rad = (X, r) => { kreis(X, 330, r, "#e6d2b0"); mit(X, 330, this.lage(p)[0] / (r * S), 1, 1, () => { x.strokeStyle = T; x.lineWidth = 9; x.beginPath(); for (const a of [0, PI / 3, 2 * PI / 3]) { x.moveTo(Math.cos(a) * r, Math.sin(a) * r); x.lineTo(-Math.cos(a) * r, -Math.sin(a) * r) } x.stroke() }); kreis(X, 330, r * .32, "#e8b04e", T, 9) };
        malt("#ecd9b4", T)(rund(-375, -368, 750, 62, 30)); malt(null, T, 24)(pfad("M345 220H430"));
        malt("#4f9c95", T)(rund(420, -250, 250, 530, 46)); malt("#ecd9b4", T)(rund(392, -300, 306, 64, 30)); malt("#4f9c95", T)(rund(640, -70, 330, 350, 80)); malt("#4f9c95", T)(pfad("M724 -66L706 -250H834L816 -66Z")); malt("#ffd9a0", T)(rund(690, -282, 160, 50, 20));
        malt("#fff0b8", T)(rund(462, -190, 166, 200, 40));
        x.save(); x.clip(rund(462, -190, 166, 200, 40)); malt("#ef8763", T, 9)(pfad("M484 -56Q452 -90 468 -98Q498 -90 506 -72ZM606 -56Q638 -90 622 -98Q592 -90 584 -72Z")); malt("#fbe3b4", T, 9)(pfad("M500 -100Q488 -140 506 -150Q524 -136 524 -108ZM590 -100Q602 -140 584 -150Q566 -136 566 -108Z")); malt("#ef8763", T, 10)(pfad("M545 -118Q604 -118 604 -60Q604 -12 545 -12Q486 -12 486 -60Q486 -118 545 -118Z")); malt("#ffd3c4", T, 8)(pfad("M516 -112Q516 -142 540 -134Q556 -150 570 -130Q590 -122 572 -104Q544 -88 516 -112Z")); augen(545, -62, 26, 10); x.strokeStyle = "#4a2c26"; x.lineWidth = 6; x.beginPath(); x.arc(545, -44, 11, .3, 2.84); x.stroke(); malt("#4fa39c", T, 9)(rund(480, -16, 130, 60, 14)); x.restore(); malt(null, T)(rund(462, -190, 166, 200, 40));
        malt("#fff0b8", T)(pfad("M970 20Q1016 24 1016 60T970 100Z")); { const g = x.createLinearGradient(1010, 0, 1500, 0); g.addColorStop(0, "rgba(255,236,170,.6)"); g.addColorStop(1, "rgba(255,236,170,0)"); x.fillStyle = g; x.fill(pfad("M1012 40L1500 -90V230L1012 84Z")) }
        malt("#ffd9a0", T)(rund(-352, 262, 1330, 40, 18)); for (const [X, Y, q] of [[-215, 246, .055], [215, 246, .055], [545, 90, .1], [810, 120, .1]]) mit(X, Y, 0, q, q, () => malt("#ffcf6b", T, 80)(STERN)); for (const X of [-215, 215]) rad(X, 66); rad(520, 84); rad(730, 66); rad(890, 66) }
    },
    // Fluffinia: Die Karte wird zum Stern und steigt zurück an den Himmel, mit Blütenblättern im Schweif
    stern: {
      form: STERN, r: 560, k: .42, dauer: 2700,
      lage(p) { const u = k01(p, .42, 1), h = Math.sin(k01(p, .3, .46) * PI); return [Math.sin(u * PI * 1.1) * W * .2, h * 46 - rein(u) * (H / 2 + 620 * S), Math.sin(p * 9) * .1 + u * u * 1.2, 1 + h * .1, 1 - h * .12] },
      hinten(p) { funken(26, p, .4, .72, (i, u) => { const q = this.lage(.42 + zufall(i) * .4); return [q[0] + (zufall(i + 9) - .5) * 190, q[1] + 90 + u * 260, u * 5 + i, .5 + zufall(i + 5) * .5] }, i => i % 3 ? malt(i % 2 ? "#ffb3cd" : "#ffd3e2", "#c9708f", 5)(BLATT) : malt("#fff2a8", "#d9a441", 5)(FUNKE)) },
      drauf(p, e) { x.globalAlpha = e; x.strokeStyle = "#ffe07a"; x.lineWidth = 84; x.stroke(STERN); x.strokeStyle = "#fff6cf"; x.lineWidth = 10; mit(0, 0, 0, .905, .905, () => x.stroke(STERN)) },
      vorn(p) { funken(10, p, .26, .5, (i, u) => { const a = i * .63 + .2, r = 170 + raus(u) * 170; return [Math.cos(a) * r, Math.sin(a) * r, u * 2, .9] }, () => malt("#fff2a8", "#d9a441", 6)(FUNKE)) }
    },
    // Plumpurri: Kaffeetasse mit Katzenschwanz-Henkel, Herzen im Dampf
    tasse: {
      form: TASSE, r: 335, k: .56, dauer: 2700,
      lage(p) { const a = k01(p, .3, .5), b = k01(p, .5, .62), u = k01(p, .62, 1), h = Math.sin(a * PI) * 90, d = Math.sin(b * PI); return [0, -h + d * 20 - Math.sin(Math.min(1, u * 2.2) * PI / 2) * 130 + rein(u) * (H / 2 + 330), Math.sin(a * PI * 2) * .1 + u * u * .5, 1 + d * .1, 1 - d * .13] },
      hinten(p, L) { funken(9, p, .26, .62, (i, u) => [L[0] + (zufall(i) - .5) * 230 + Math.sin(u * 7 + i) * 18, L[1] - 185 - raus(u) * 260, Math.sin(u * 5 + i) * .3, .55 + zufall(i + 3) * .6], i => malt(i % 2 ? "#ff9d92" : "#fff3dc", T, 8)(HERZ)) },
      drauf(p, e) { x.globalAlpha = e * .8; x.strokeStyle = "#fff6e2"; x.lineWidth = 40; x.stroke(TASSE) },
      zutat() { const h = pfad("M322 -120Q500 -170 500 -10Q500 120 290 130"); malt(null, T, 86)(h); malt(null, "#f5b77c", 60)(h); x.strokeStyle = "#d98a52"; x.lineWidth = 16; for (const s of ["M420 -152L408 -96", "M500 -60L446 -44", "M482 62L430 34"]) x.stroke(pfad(s)); const o = new Path2D(); o.ellipse(0, -290, 336, 66, 0, 0, 7); malt("#fff6e2", T)(o) },
      vorn() { },
      oben(p) { const o = new Path2D(); o.ellipse(0, -290, 336, 66, 0, 0, 7); malt("#fff6e2", T)(o); const k = new Path2D(); k.ellipse(0, -285, 292, 49, 0, 0, 7); malt("#a9683f", "#7c4a2f", 7)(k); mit(0, -283, 0, 1, .4, () => { malt("#ffeccd")(pfad("M0 95C-130 95 -165 30 -150 -110L-70 -52Q0 -68 70 -52L150 -110C165 30 130 95 0 95Z")) }); x.strokeStyle = "#7c4a2f"; x.lineWidth = 7; for (const s of [-1, 1]) { x.beginPath(); x.arc(s * 48, -284, 11, .3, 2.84); x.stroke() } }
    },
    // Marmelino: Marmeladenglas, der Deckel springt auf und Beeren hüpfen heraus
    glas: {
      form: GLAS, r: 345, k: .54, dauer: 2800,
      lage(p) { const a = k01(p, .28, .5), u = k01(p, .66, 1), d = Math.sin(k01(p, .5, .6) * PI); return [Math.sin(a * PI * 5) * 13 * (1 - a), d * 18 - Math.sin(Math.min(1, u * 2.4) * PI / 2) * 90 + rein(u) * (H / 2 + 360), Math.sin(a * PI * 5) * .07 * (1 - a * .4) - u * u * .45, 1 + d * .07, 1 - d * .1] },
      hinten() { },
      drauf(p, e) { const g = new Path2D(); g.rect(-900, -900, 1800, 1800); g.addPath(ETIKETT); x.globalAlpha = e; const v = x.createLinearGradient(0, -300, 0, 320); v.addColorStop(0, "#f0796a"); v.addColorStop(1, "#c43d4b"); x.fillStyle = v; x.fill(g, "evenodd"); x.fillStyle = "#ffb09c"; for (let i = 0; i < 26; i++) { const X = -335 + zufall(i) * 670, Y = -230 + zufall(i + 60) * 540; if (Math.abs(X) < 280 && Y < 245) continue; x.beginPath(); x.ellipse(X, Y, 6, 11, i, 0, 7); x.fill() } x.fillStyle = "#ffe9df"; x.fillRect(-400, -340, 800, 82); malt(null, T, 11)(ETIKETT); x.setLineDash([20, 15]); x.strokeStyle = "#d98a5f"; x.lineWidth = 6; x.stroke(rund(-241, -201, 482, 418, 44)); x.setLineDash([]); x.strokeStyle = "rgba(255,255,255,.65)"; x.lineWidth = 20; x.stroke(pfad("M-312 -120V60M-312 105V118")) },
      zutat() { },
      vorn(p, L) { funken(15, p, .54, .9, (i, u) => { const a = -PI / 2 + (i / 14 - .5) * 1.7, t = u * 1.15; return [L[0] + Math.cos(a) * 520 * t, -200 + Math.sin(a) * 620 * t + 1050 * t * t, u * 6 + i, .75 + zufall(i) * .5] }, i => { if (i % 3 === 0) { malt("#7a6bc0", T, 9)(pfad("M0 -26A26 26 0 1 0 1 -26Z")); malt("#574a96")(pfad("M0 -20L6 -8L18 -8L8 0L12 12L0 5L-12 12L-8 0L-18 -8L-6 -8Z")) } else if (i % 3 === 1) { malt("#f0565c", T, 9)(pfad("M0 36Q-36 10 -28 -14Q-14 -28 0 -18Q14 -28 28 -14Q36 10 0 36Z")); malt("#8fbf6a", T, 7)(pfad("M0 -16L-22 -26L-8 -30L0 -42L8 -30L22 -26Z")); x.fillStyle = "#ffe3a8"; for (const [a, b] of [[-10, 0], [10, 2], [0, 14]]) { x.beginPath(); x.arc(a, b, 3.4, 0, 7); x.fill() } } else malt("#ffb84d", T, 9)(HERZ) }) },
      oben(p) { const u = k01(p, .52, .95), t = u * 1.1; mit(t * 330, -345 - 1050 * t + 1900 * t * t, u * 7, 1, 1, () => { malt("#fff6e2", T)(pfad("M-300 62Q-318 40 -290 0Q-250 -76 -140 -76H140Q250 -76 290 0Q318 40 300 62Q262 40 225 64Q188 38 150 64Q112 38 75 64Q38 38 0 64Q-38 38 -75 64Q-112 38 -150 64Q-188 38 -225 64Q-262 40 -300 62Z")); x.save(); x.clip(pfad("M-300 50Q-250 -70 -140 -70H140Q250 -70 300 50Q0 44 -300 50Z")); x.fillStyle = "rgba(224,86,82,.5)"; for (let i = -290; i < 300; i += 84) x.fillRect(i, -80, 40, 150); for (const y of [-58, 2]) x.fillRect(-320, y, 640, 28); x.restore(); malt("#8fbf6a", T, 11)(rund(-262, 10, 524, 26, 13)) }) }
    },
    // Dozy Sort: schläfriges Kissen schwebt herunter, Zzz und Federn
    kissen: {
      form: KISSEN, r: 410, k: .5, dauer: 3000,
      lage(p) { const u = k01(p, .26, .7), b = H / 2 - 330 * S - 26, d = Math.sin(k01(p, .7, .82) * PI), w = k01(p, .84, 1); return [Math.sin(u * PI * 2) * W * .13 * (1 - u * .3), weich(u) * b + d * 38 + rein(w) * 760 * S, Math.sin(u * PI * 2 + 1.2) * .16 * (1 - u) * k01(p, .2, .34), 1 + d * .13, 1 - d * .22] },
      hinten(p, L) { funken(14, p, .7, .9, (i, u) => { const a = PI + i / 13 * PI; return [L[0] + Math.cos(a) * (150 + raus(u) * 210), L[1] + 60 + Math.sin(a) * raus(u) * 330 + u * u * 130, Math.sin(u * 6 + i) * .8, .6 + zufall(i) * .5] }, () => malt("#fffaf0", "#b98a74", 6)(FEDER)) },
      drauf(p, e) { x.globalAlpha = e; x.strokeStyle = "#ffb3a7"; x.lineWidth = 58; x.stroke(KISSEN); x.setLineDash([22, 17]); x.strokeStyle = "#fff6e2"; x.lineWidth = 8; mit(0, 0, 0, .885, .875, () => x.stroke(KISSEN)); x.setLineDash([]); x.strokeStyle = "rgba(170,96,80,.35)"; x.lineWidth = 8; x.stroke(pfad("M-350 -262Q-310 -232 -290 -238M350 -262Q310 -232 290 -238M-350 262Q-310 232 -290 238M350 262Q310 232 290 238")) },
      zutat() { for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) mit(a * 402, b * 322, Math.atan2(b, a), 1, 1, () => { malt("#ffd577", T, 11)(pfad("M22 -16L82 -34L74 -10L92 0L74 10L82 34L22 16Z")); kreis(12, 0, 24, "#ffc25e", T, 11) }) },
      vorn(p, L) { const Z = pfad("M-22 -26H22L-22 26H22"); for (let i = 0; i < 5; i++) { const u = k01(p, .26 + i * .1, .52 + i * .1); if (u <= 0 || u >= 1) continue; mit(L[0] + 110 + u * 70 + Math.sin(u * 6) * 14, L[1] - 160 - u * 190, .15, .5 + u * .7, .5 + u * .7, () => { x.globalAlpha = Math.min(1, u * 5, (1 - u) * 3); malt(null, T, 25)(Z); malt(null, "#fff6e2", 10)(Z) }) } x.globalAlpha = 1 }
    }
  };
  function bild(ei, bi, b, h, p, grund) {
    const s = Math.min(b / 560, h / 620), e = weich(k01(p, 0, .24)); S = ei.k; W = b / s; H = h / s; const gross = Math.hypot(W, H) / 2 / (ei.form === STERN ? 330 : ei.form === GLAS ? 230 : 255), m = Math.exp(misch(Math.log(Math.max(1, gross)), 0, e)), z = misch(1, ei.k, e), L = ei.lage(p);
    x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.clearRect(0, 0, b, h); x.setTransform(s, 0, 0, s, b / 2, h / 2); x.lineJoin = x.lineCap = "round";
    ei.hinten(p, L);
    x.save(); x.translate(L[0], L[1]); x.rotate(L[2]); x.scale(z * L[3], z * L[4]);
    if (p > 0) { x.save(); x.scale(m, m); ei.zutat?.(p, m); x.restore() }
    x.save(); if (p > 0) { x.scale(m, m); x.clip(ei.form); x.scale(1 / m, 1 / m) } if (p > 0) { x.fillStyle = grund; x.fillRect(-1e4, -1e4, 2e4, 2e4) } x.drawImage(bi, -W / 2, -H / 2, W, H); if (p > 0) { x.scale(m, m); ei.drauf(p, e); x.globalAlpha = e; x.fillStyle = licht(ei.r, "rgba(90,40,50,.3)", ei.form === WAGEN ? .14 : .34); x.fillRect(-900, -900, 1800, 1800) } x.restore(); x.globalAlpha = 1;
    if (p > 0) { x.scale(m, m); malt(null, T, 15)(ei.form); ei.oben?.(p) } x.restore();
    ei.vorn(p, L);
  }
  globalThis.PlumpawEi = karte => {
    const ei = EIER[art]; if (!ei) return null;
    const c = document.createElement("canvas"), s = c.style; c.width = karte.width; c.height = karte.height; c.setAttribute("aria-hidden", "true"); s.position = "fixed"; s.left = s.top = "0"; s.width = "100%"; s.height = "100%"; s.zIndex = "2147483000"; s.display = "block"; const g = c.getContext("2d"); if (!g) return null;
    // Das Bild der Karte festhalten, weil marke.js seine Fläche gleich entfernt
    const bi = document.createElement("canvas"); bi.width = c.width; bi.height = c.height; const bx = bi.getContext("2d"); bx.drawImage(karte, 0, 0);
    const zahl = {}; for (let i = 0; i < 9; i++) { const f = "rgb(" + [...bx.getImageData(Math.min(c.width - 1, c.width * i / 8 | 0), 1, 1, 1).data].slice(0, 3) + ")"; zahl[f] = (zahl[f] || 0) + 1 } const grund = Object.keys(zahl).sort((a, b) => zahl[b] - zahl[a])[0];
    const mal = p => { x = g; try { bild(ei, bi, c.width, c.height, p, grund) } catch (f) { console.warn("Osterei", f); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, c.width, c.height) } };
    return { c, dauer: ei.dauer, mal, weg() { c.remove() } };
  };
  // Versteckt: Tipp auf das Plumpaw-Zeichen im Startbildschirm
  addEventListener("click", e => { if (e.target.closest?.("svg.plumpaw,#von") && !globalThis.Plumpaw?.laeuft) globalThis.Plumpaw?.intro() });
})();
