// ---------- Gemalte Hintergründe ----------
// Jede Szene: Himmel (CSS), oben (400 breit), unten (400x300) und schwebende Teilchen. Beides wiederholt sich seitlich.
const gesicht = (x, y, s = 1, f = TINTE) => `<g class="ge" transform="translate(${x} ${y}) scale(${s})"><g class="blinzel" fill="${f}"><ellipse cx="-12" rx="3.400" ry="4.800"/><ellipse cx="12" rx="3.400" ry="4.800"/></g><path d="M-5 6q2.500 4 5 0q2.500 4 5 0" fill="none" stroke="${f}" stroke-width="2.800" stroke-linecap="round"/><g fill="#ee8f7f" opacity=".5"><ellipse cx="-21" cy="7" rx="5" ry="3.500"/><ellipse cx="21" cy="7" rx="5" ry="3.500"/></g></g>`;
const wolke = (x, y, s, f = "#fff") => `<g class="schweb" style="animation-delay:${-x / 40}s"><g transform="translate(${x} ${y}) scale(${s})" fill="${f}"><ellipse rx="46" ry="18"/><circle cx="-18" cy="-12" r="18"/><circle cx="10" cy="-18" r="24"/><circle cx="32" cy="-6" r="15"/></g></g>`;
const huegel = (y, h, f) => `<path d="M0 ${y}C70 ${y - h} 130 ${y - h} 200 ${y}S330 ${y + h} 400 ${y}V700H0Z" fill="${f}"/>`;
const stern = (x, y, r = 2.5, f = "#fff6c9") => `<circle class="funkel" style="animation-delay:${-x % 7 / 2}s" cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const blume = (x, y, s, f, m = "#ffd75e") => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0V26" stroke="#5fae74" stroke-width="4" stroke-linecap="round"/><g fill="${f}">${[0, 72, 144, 216, 288].map(w => `<circle cy="-8" r="7" transform="rotate(${w})"/>`).join("")}</g><circle r="6" fill="${m}"/></g>`;
// Umrisslinie: dieselbe Zeichnung etwas dicker in Braun dahinter
const umriss = t => `<g fill="${TINTE}" stroke="${TINTE}" stroke-width="7" stroke-linejoin="round">${t.replace(/<g class="ge"[^]*?<\/g><\/g>/g, "").replace(/ (opacity|class|style)="[^"]*"/g, "").replace(/fill="(?!none)[^"]*"/g, "").replace(/stroke="(?!none)([^"]*)" stroke-width="([\d.]+)"/g, (_, f, b) => `stroke="${TINTE}" stroke-width="${f === TINTE ? b : +b + 7}"`).replace(/stroke="(?!none)[^"]*"/g, `stroke="${TINTE}"`)}</g>`;
const wipp = (x, y, inhalt, d = 0) => `<g transform="translate(${x} ${y})"><g class="wipp" style="animation-delay:-${d}s">${umriss(inhalt)}${inhalt}</g></g>`;
const figur = (x, y, z, d = 0, s = .95) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="wipp" style="animation-delay:-${d}s">${ganzTier(TIERE[z])}</g></g>`;
const SZENEN = [
  { // Obstgarten
    himmel: "linear-gradient(#ffc7b0,#ffe3bd 45%,#fff3d2 75%)",
    oben: `` + wolke(230, 100, .9) + wolke(350, 210, .7) + wolke(40, 270, .6),
    unten: `<circle cx="200" cy="122" r="50" fill="#fff" opacity=".35"/><circle cx="200" cy="122" r="37" fill="#ffd66b"/>${gesicht(200, 118)}` + huegel(150, 30, "#c9e59a") +
      [[50, 130], [345, 142]].map(([x, y]) => `<rect x="${x - 6}" y="${y}" width="12" height="44" rx="5" fill="#b07a52"/><g fill="#8fce82"><circle cx="${x}" cy="${y - 22}" r="34"/><circle cx="${x - 26}" cy="${y - 4}" r="22"/><circle cx="${x + 26}" cy="${y - 4}" r="22"/></g><g fill="#ff8a7a"><circle cx="${x - 16}" cy="${y - 14}" r="6"/><circle cx="${x + 12}" cy="${y - 30}" r="6"/><circle cx="${x + 24}" cy="${y}" r="6"/></g>`).join("") +
      huegel(205, -22, "#a5d785") + blume(30, 235, .7, "#fff") + blume(372, 240, .7, "#ffc2dc") +
      wipp(110, 240, `<path d="M0 38C-42 14-38-26 0-24C38-26 42 14 0 38Z" fill="#ff6f80"/><g fill="#ffe3a0"><circle cx="-20" cy="-10" r="2"/><circle cx="20" cy="-10" r="2"/><circle cx="-12" cy="20" r="2"/><circle cx="12" cy="20" r="2"/><circle cy="-14" r="2"/></g><path d="M-20-24Q-8-36 0-26Q8-36 20-24Q8-14 0-20Q-8-14-20-24Z" fill="#6dbb6b"/>${gesicht(0, 2)}`) +
      wipp(205, 242, `<circle r="34" fill="#ffb14e"/><path d="M0-34q4-16 22-14q-4 16-22 14" fill="#6dbb6b"/>${gesicht(0, 2)}`, .8) +
      wipp(295, 246, `<path d="M-42-14H42A42 42 0 0 1-42-14Z" fill="#6dbb6b"/><path d="M-35-14H35A35 35 0 0 1-35-14Z" fill="#ff8a94"/>${gesicht(0, -2)}`, 1.5)
  },
  { // Tierwiese
    himmel: "linear-gradient(#a8dcf5,#d5f0f0 50%,#f3fbdc 78%)",
    oben: `<g fill="none" stroke-width="12" opacity=".6">${["#ffb3ba", "#ffdfa8", "#c4f0c0", "#b8dcff", "#dcc6ff"].map((f, i) => `<path d="M${40 + i * 12} 330A${160 - i * 12} ${160 - i * 12} 0 0 1 ${360 - i * 12} 330" stroke="${f}"/>`).join("")}</g>` + wolke(80, 90, 1) + wolke(290, 120, .8) + wolke(60, 330, .8) + wolke(350, 335, .7),
    unten: huegel(150, 28, "#bfe6a4") + huegel(190, -20, "#a3d98b") +
      figur(95, 208, "🐰") + figur(200, 204, "🐻", .7, 1.05) + figur(308, 212, "🐸", 1.4) +
      huegel(262, 12, "#8ccb7c") + blume(35, 235, .9, "#fff") + blume(148, 250, .7, "#ffd0e4") + blume(255, 248, .8, "#fff") + blume(372, 240, .9, "#d9c6ff")
  },
  { // Zuckerland
    himmel: "linear-gradient(#ffb8d9,#ffd6e8 45%,#fff0e2 80%)",
    oben: wolke(80, 100, 1.1, "#fff0f7") + wolke(300, 80, .8, "#ffe9c9") + wolke(340, 260, .9, "#e9dcff") + wolke(50, 300, .7, "#fff0f7") + [[180, 60], [210, 180], [120, 220], [370, 160], [20, 180]].map(([x, y], i) => `<path class="funkel" style="animation-delay:-${i * .6}s" transform="translate(${x} ${y})" d="M0 6C-12-3-6-11 0-5C6-11 12-3 0 6Z" fill="#ff8fb8"/>`).join(""),
    unten: huegel(145, 30, "#e6d3ff") +
      [[45, 100, "#ff9ec4"], [350, 95, "#9fdcf0"]].map(([x, y, f]) => `<rect x="${x - 4}" y="${y}" width="8" height="110" rx="4" fill="#fff"/><circle cx="${x}" cy="${y}" r="34" fill="${f}"/><path d="M${x} ${y}q14-10 18 6t-20 18t-26-22t28-28" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".85"/>`).join("") +
      huegel(200, -22, "#ffc4dc") +
      wipp(100, 232, `<path d="M-30 0H30L22 40H-22Z" fill="#ffd98f"/><path d="M-14 2l4 36M0 2v36M14 2l-4 36" stroke="#f0b95f" stroke-width="3"/><g fill="#fff3f8"><ellipse rx="37" ry="16"/><ellipse cy="-15" rx="27" ry="14"/><ellipse cy="-28" rx="15" ry="10"/></g><circle cy="-41" r="8" fill="#ff6f80"/>${gesicht(0, -8)}`) +
      wipp(202, 238, `<circle r="38" fill="#e8ae74"/><path d="M-36-4C-36-46 36-46 36-4C34 14 24 6 18 16C10 26 2 12-8 20C-18 26-34 16-36-4Z" fill="#ff9ec4"/><g stroke-width="4" stroke-linecap="round"><path d="M-22-18l6-4" stroke="#fff"/><path d="M14-24l6 4" stroke="#fff5a5"/><path d="M-4-28h6" stroke="#9fdcf0"/></g>${gesicht(0, 0)}`, .8) +
      wipp(302, 242, `<path d="M-24-30H24L36 32H-36Z" fill="#ffe08a" stroke="#ffe08a" stroke-width="8" stroke-linejoin="round"/><path d="M-26-34H26L30-14Q20 0 12-10T-6-8T-29-14Z" fill="#b9713f"/>${gesicht(0, 10)}`, 1.5) + huegel(278, 8, "#ffaccd")
  },
  { // Unterwasser
    himmel: "linear-gradient(#a5ecf2,#6cc6e6 45%,#5aa3d8 80%)",
    oben: `<g fill="#fff" opacity=".16"><path d="M40 0H100L20 420H-60Z"/><path d="M180 0H220L190 460H110Z"/><path d="M310 0H380L370 400H270Z"/></g>` + [[60, 150, 9], [90, 250, 6], [330, 120, 12], [350, 270, 7], [210, 200, 5], [190, 80, 8]].map(([x, y, r], i) => `<g class="wipp" style="animation-delay:-${i * .7}s"><circle cx="${x}" cy="${y}" r="${r}" fill="#fff5" stroke="#fff" stroke-width="2"/></g>`).join(""),
    unten: `<g fill="none" stroke-linecap="round" stroke-width="11"><path d="M28 260q-16-34 0-62t0-60" stroke="#58c3a0"/><path d="M52 260q14-28 0-50t2-40" stroke="#7bdcb0"/><path d="M372 260q16-34 0-62t0-64" stroke="#58c3a0"/></g><g fill="none" stroke="#ff9d9d" stroke-width="12" stroke-linecap="round"><path d="M340 260V190M340 226q-22 0-22-26M340 214q18 0 18-24"/></g>` +
      wipp(200, 175, `<path d="M-60 6C-60-44 40-50 56-2Q70 0 74-22Q92-14 80 8C70 40-56 50-60 6Z" fill="#8fb4f2"/><path d="M-56 16Q-10 34 48 20C20 44-46 42-56 16Z" fill="#e4eeff"/><path d="M-10-36q-2-16-16-14M-10-36q2-16 16-14" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>${gesicht(-26, 0)}`, .5) +
      wipp(318, 128, `<path d="M-26 6a26 28 0 0 1 52 0Z" fill="#ffc3e4"/><path d="M-18 6q-5 14 0 26M-6 6q5 14 0 28M6 6q-5 14 0 28M18 6q5 14 0 26" fill="none" stroke="#ffc3e4" stroke-width="5" stroke-linecap="round"/>${gesicht(0, -6, .8)}`, 1) +
      huegel(240, 14, "#ffe3b0") +
      wipp(105, 232, `<g fill="none" stroke="#c79af0" stroke-width="13" stroke-linecap="round"><path d="M-20 14q-22 8-24 24M-8 18q-6 14-10 24M8 18q6 14 10 24M20 14q22 8 24 24"/></g><circle cy="-6" r="32" fill="#c79af0"/>${gesicht(0, -2)}`, 1) +
      wipp(292, 250, `<g fill="none" stroke="#ff8177" stroke-width="7" stroke-linecap="round"><path d="M-28 0q-16-6-12-22M28 0q16-6 12-22M-20 14l-10 8M20 14l10 8"/></g><circle cx="-40" cy="-26" r="10" fill="#ff8177"/><circle cx="40" cy="-26" r="10" fill="#ff8177"/><ellipse rx="33" ry="23" fill="#ff8177"/>${gesicht(0, -2)}`, 1.7) + huegel(280, -8, "#ffd592")
  },
  { // Blumengarten am Abend
    himmel: "linear-gradient(#a99be8,#d9b8f0 42%,#ffd0dc 72%,#ffe6cf)",
    oben: `` + [[150, 60], [210, 120], [290, 50], [350, 130], [180, 220], [30, 230], [370, 260], [250, 200]].map(([x, y]) => stern(x, y, 3)).join("") + wolke(300, 200, .8, "#f3e2ff") + wolke(50, 320, .7, "#ffe4ee"),
    unten: `<circle cx="200" cy="124" r="50" fill="#fff" opacity=".3"/><circle cx="200" cy="124" r="37" fill="#fff3c4"/>${gesicht(200, 120)}` + huegel(160, 26, "#b7d9a8") + blume(40, 145, 1.6, "#ff9ec4") + blume(360, 150, 1.6, "#fff") + blume(155, 160, 1.1, "#c7a8f5") + blume(250, 165, 1.1, "#ffb98a") + huegel(212, -18, "#93c98d") +
      wipp(98, 232, `<path d="M-17 0H17L21 38Q0 48-21 38Z" fill="#fff4e2"/><path d="M-42 2C-40-46 40-46 42 2Q0 14-42 2Z" fill="#ff7d8c"/><g fill="#fff"><circle cx="-20" cy="-14" r="6"/><circle cx="4" cy="-24" r="7"/><circle cx="25" cy="-9" r="5"/></g>${gesicht(0, 19, .75)}`) +
      wipp(202, 222, `<path d="M0 30V90" stroke="#5fae74" stroke-width="8"/><g fill="#ffd04f">${[...Array(10)].map((_, i) => `<ellipse cy="-31" rx="11" ry="16" transform="rotate(${i * 36})"/>`).join("")}</g><circle r="27" fill="#c98a55"/>${gesicht(0, 0, 1, "#4a2a24")}`, .8) +
      wipp(300, 205, `<g fill="#fff" opacity=".85"><ellipse cx="-4" cy="-24" rx="10" ry="16" transform="rotate(-18)"/><ellipse cx="12" cy="-24" rx="10" ry="16" transform="rotate(18)"/></g><ellipse rx="32" ry="24" fill="#ffd75e"/><path d="M20-18q8 18 0 36" stroke="#6b4a3a" stroke-width="7" fill="none"/>${gesicht(-6, 0, .9)}`, 1.4) +
      huegel(268, 10, "#7fbb80") + blume(30, 245, 1, "#fff") + blume(150, 255, .9, "#ffc2dc") + blume(262, 254, 1, "#d9c6ff") + blume(372, 246, 1, "#ff9ec4")
  },
  { // Gemütliche Werkstatt bei Nacht
    himmel: "linear-gradient(#f3cfa6,#ffe2bd 60%,#ffe9cc)",
    oben: `<path d="M0 28Q50 66 100 28T200 28T300 28T400 28" fill="none" stroke="#a8764f" stroke-width="3"/>` + [[25, 43], [75, 43], [125, 16], [175, 16], [225, 43], [275, 43], [325, 16], [375, 16]].map(([x, y], i) => `<circle cx="${x}" cy="${y + 7}" r="15" fill="#fff" opacity=".3"/>` + stern(x, y + 7, 7, ["#ffd75e", "#ff9ec4", "#9fdcf0", "#b5e8a0"][i % 4])).join("") + `<g fill="#fff" opacity=".3">${[[40, 160], [140, 240], [260, 150], [350, 260], [60, 340], [310, 380]].map(([x, y]) => `<path transform="translate(${x} ${y}) scale(1.6)" d="M0 6C-12-3-6-11 0-5C6-11 12-3 0 6Z"/>`).join("")}</g>`,
    unten: `<rect x="130" y="40" width="140" height="130" rx="20" fill="#fff"/><rect x="140" y="50" width="120" height="110" rx="12" fill="#6a63b5"/><circle cx="225" cy="82" r="16" fill="#fff3c4"/>${stern(165, 75)}${stern(185, 110)}${stern(235, 125)}${stern(160, 135)}<path d="M200 50V160M140 105H260" stroke="#fff" stroke-width="6"/>` +
      `<rect y="215" width="400" height="500" fill="#cf9566"/><rect y="215" width="400" height="12" fill="#e2ad7e"/><path d="M0 262H400M90 227V262M260 227V262M170 262V300M340 262V300" stroke="#b98052" stroke-width="3"/>` +
      `<path d="M44 215V130" stroke="#a8764f" stroke-width="7"/><path d="M16 132H72L60 90H28Z" fill="#ffb3c7"/><ellipse cx="44" cy="150" rx="46" ry="26" fill="#fff3b0" opacity=".45"/><ellipse cx="44" cy="216" rx="20" ry="6" fill="#a8764f"/>` +
      wipp(112, 215, `<path d="M-14-30v-10q0-8 14-8t14 8v10" fill="none" stroke="#8a5fb0" stroke-width="6"/><rect x="-36" y="-30" width="72" height="54" rx="12" fill="#f27f8f"/><rect x="-36" y="-30" width="72" height="14" rx="7" fill="#ffa7b2"/>${gesicht(0, 0)}`) +
      `<g transform="translate(215 218)"><g class="atme"><ellipse rx="54" ry="27" fill="#ffc98b"/><path d="M-54-24L-52-48L-34-36ZM-26-38L-8-48L-8-24Z" fill="#ffc98b"/><circle cx="-31" cy="-14" r="26" fill="#ffc98b"/><path d="M10-26v12M22-24v12M34-19v10" stroke="#f0a65e" stroke-width="5" stroke-linecap="round"/><path d="M30 20q34-2 24-26" stroke="#f0a65e" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M-46-14q5 5 10 0M-26-14q5 5 10 0M-35-6q4 4 8 0" fill="none" stroke="#5a3550" stroke-width="2.500" stroke-linecap="round"/></g><text class="funkel" x="0" y="-48" font-size="18" font-weight="800" fill="#8a5fb0">z z</text></g>` +
      wipp(330, 222, `<path d="M26-12q22 0 16 16t-20 8" fill="none" stroke="#9fd4ee" stroke-width="8"/><rect x="-28" y="-28" width="56" height="50" rx="13" fill="#9fd4ee"/><path class="schweb" d="M-8-38q-6-8 0-14t0-12M10-38q-6-8 0-14t0-12" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>${gesicht(0, -4)}`, 1.2)
  }];

// Bausteine für die neueren Welten
const kreis = (x, y, r, f, e = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const oval = (x, y, a, b, f, e = "") => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${e}/>`;
const weg = (d, f, e = "") => `<path d="${d}" fill="${f}" ${e}/>`;
const linie = (d, f, b = 4) => `<path d="${d}" fill="none" stroke="${f}" stroke-width="${b}" stroke-linecap="round" stroke-linejoin="round"/>`;
const OHREN = {
  rund: (f, i) => kreis(-24, -26, 12, f) + kreis(24, -26, 12, f) + kreis(-24, -26, 6, i) + kreis(24, -26, 6, i),
  spitz: (f, i) => weg("M-32-12L-30-46L-8-30ZM32-12L30-46L8-30Z", f, `stroke="${f}" stroke-width="4" stroke-linejoin="round"`) + weg("M-27-20L-26-37L-15-29ZM27-20L26-37L15-29Z", i),
  haenge: f => oval(-34, -6, 10, 22, f) + oval(34, -6, 10, 22, f),
  seite: (f, i) => oval(-38, -14, 14, 8, f) + oval(38, -14, 14, 8, f) + oval(-38, -14, 8, 4, i) + oval(38, -14, 8, 4, i), ohne: () => ""};
// Niedliches Tier: Farbe, Ohren, Farbe innen, Extras über und hinter dem Gesicht
let tierZaehler = 0;
const tier = (f, ohr, innen = "#f3c4bd", vorn = "", hinten = "") => hinten + ganzTier({ f, i: innen, o: ohr, k: vorn, hals: ["fliege", "krawatte", "tuch"][tierZaehler++ % 3] });
const schal = f => linie("M-26 28Q0 40 26 28", f, 11) + linie("M16 32L20 56", f, 10);
const tanne = (x, y, s, f = "#6fae8f", schnee = "#fff") => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-6" y="0" width="12" height="22" rx="3" fill="#a8764f"/>${weg("M0-92L26-50H-26ZM0-66L34-22H-34ZM0-38L42 6H-42Z", f, `stroke="${f}" stroke-width="6" stroke-linejoin="round"`)}${schnee ? weg("M0-94L13-73Q0-64-13-73ZM-24-24Q-10-14 0-24T24-24L34-14Q0-4-34-14Z", schnee) : ""}</g>`;
const palme = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${linie("M0 90Q-14 40 6 0", "#b98a5a", 13)}${["-70 10", "-60-24", "66-20", "70 16", "4-46"].map(p => `<path d="M6 0Q${p.replace(/(-?\d+)[ ]?(-?\d+)/, (_, a, b) => `${a / 2 + 6} ${b - 30} ${a} ${b}Q${a / 2} ${+b - 2} 6 0`)}Z" fill="#6cc08a"/>`).join("")}${kreis(0, 8, 8, "#8a5a3a")}${kreis(13, 8, 8, "#9a6a48")}</g>`;
const berg = (x, y, w, h, f, spitze) => weg(`M${x - w} ${y}L${x - w * .15} ${y - h}Q${x} ${y - h - 10} ${x + w * .15} ${y - h}L${x + w} ${y}Z`, f) + (spitze ? weg(`M${x - w * .37} ${y - h * .74}L${x - w * .15} ${y - h}Q${x} ${y - h - 10} ${x + w * .15} ${y - h}L${x + w * .37} ${y - h * .74}Q${x + w * .2} ${y - h * .64} ${x + w * .08} ${y - h * .76}T${x - w * .16} ${y - h * .72}T${x - w * .37} ${y - h * .74}Z`, spitze) : "");
const sterne = (n = 16) => Array.from({length: n}, (_, i) => stern(i * 137 % 390 + 5, i * 89 % 420 + 12, 1.5 + i % 3)).join("");
const mond = (x, y, r, f = "#fff3c4") => kreis(x, y, r * 1.35, "#fff", 'opacity=".18"') + kreis(x, y, r, f) + gesicht(x, y, r / 34);
const boden = (y, f, g) => huegel(y, 12, f) + huegel(y + 55, -9, g);

SZENEN.push(
  { // Weltall
    himmel: "linear-gradient(#2b2566,#5a3f9e 50%,#a765c4 80%)",
    oben: sterne(34) + `<g transform="translate(330 250)">${oval(0, 0, 44, 11, "none", 'stroke="#ffd7a0" stroke-width="6" transform="rotate(-18)"')}${kreis(0, 0, 25, "#ff9fb0")}</g>` + kreis(60, 330, 18, "#8fe0d0"),
    unten: mond(205, 128, 38, "#ffe6a0") + huegel(185, 20, "#8d7fd0") + kreis(60, 205, 13, "#7468bd") + kreis(345, 200, 17, "#7468bd") +
      wipp(98, 212, weg("M-20 34L-34 56L-12 46ZM20 34L34 56L12 46Z", "#ff8a94") + weg("M0-54Q34-24 24 44H-24Q-34-24 0-54Z", "#fff6fa") + weg("M0-54Q17-38 22-18H-22Q-17-38 0-54Z", "#ff8a94") + weg("M-10 46Q0 78 10 46Z", "#ffd04f", 'class="funkel"') + gesicht(0, 10)) +
      wipp(205, 226, tier("#ffc98b", "spitz", "#fff0d8", kreis(0, -2, 45, "#cfeaff", 'opacity=".35" stroke="#fff" stroke-width="4"')), .7) +
      wipp(310, 226, linie("M-14-30L-22-52M14-30L22-52", "#8fe08f", 5) + kreis(-22, -54, 6, "#ffd04f") + kreis(22, -54, 6, "#ffd04f") + tier("#8fe08f", "ohne", "#d6ffd0"), 1.4) + huegel(275, 10, "#7468bd"),
    luft: ["⭐", "✨", "☄️"], art: "quer" },
  { // Winterwald
    himmel: "linear-gradient(#a9d4f5,#d6ecfb 50%,#f4fbff 80%)",
    oben: wolke(80, 90, 1) + wolke(310, 150, .9) + wolke(60, 310, .7),
    unten: berg(110, 190, 120, 110, "#c3dcf2", "#fff") + berg(300, 190, 140, 130, "#b3d0ec", "#fff") + huegel(180, 16, "#e6f4ff") + tanne(36, 190, .9) + tanne(368, 195, 1) + tanne(160, 180, .55) +
      wipp(100, 218, kreis(0, 44, 36, "#fff") + kreis(0, 0, 28, "#fff") + `<rect x="-20" y="-50" width="40" height="24" rx="4" fill="#6b5b95"/><rect x="-30" y="-30" width="60" height="7" rx="3" fill="#6b5b95"/>` + schal("#ff8a94") + gesicht(0, -2) + weg("M0 2L18 6L0 9Z", "#ffa04f")) +
      wipp(204, 226, oval(0, 26, 36, 50, "#54648c") + oval(0, 32, 25, 40, "#fff") + kreis(-12, -4, 15, "#fff") + kreis(12, -4, 15, "#fff") + weg("M-9 8H9L0 18Z", "#ffb14e") + gesicht(0, -2, .9) + schal("#9be8ae"), .8) +
      wipp(306, 226, tier("#fdfdff", "rund", "#e3eefc", schal("#98b8ff")), 1.5) + huegel(278, 9, "#fff"),
    luft: ["❄️", "❄️", "✨"], art: "fall" },
  { // Sonnenstrand
    himmel: "linear-gradient(#7fd6f2,#c2f0f2 50%,#fff3cf 72%)",
    oben: wolke(70, 90, .9) + wolke(300, 180, .8) + wolke(120, 330, .6),
    unten: kreis(205, 118, 50, "#fff", 'opacity=".35"') + kreis(205, 118, 36, "#ffd66b") + gesicht(205, 116) + `<rect y="140" width="400" height="90" fill="#5cc5de"/>` + linie("M0 158q25-10 50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0", "#fff8", 4) + linie("M0 180q25-10 50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0", "#fff8", 4) + huegel(208, 12, "#ffe2a4") + palme(40, 130, 1) + palme(372, 142, .85) +
      wipp(108, 246, kreis(0, 0, 36, "#a9714b") + oval(0, 6, 28, 22, "#fff6e6") + linie("M14-26L26-58", "#ff7eb0", 6) + gesicht(0, 6)) +
      wipp(205, 240, weg("M-24 8H24L0 62Z", "#f0b56c") + linie("M-14 12L8 42M14 12L-8 42", "#d99648", 3) + kreis(0, -14, 31, "#ffb3cf") + weg("M-31-14q8 26 16 10t15 8t15-8t16-10Z", "#ffb3cf") + kreis(0, -46, 7, "#ff6f80") + gesicht(0, -14), .8) +
      wipp(300, 250, `<g fill="#ffa25e" stroke="#ffa25e" stroke-width="14" stroke-linejoin="round">${weg("M0-34L10-10L36-8L16 9L23 34L0 20L-23 34L-16 9L-36-8L-10-10Z", "#ffa25e")}</g>` + gesicht(0, 2), 1.4) + huegel(284, 7, "#ffd48a"),
    luft: ["🐚", "✨", "🌺"], art: "quer" },
  { // Geisternacht
    himmel: "linear-gradient(#33215c,#6b3f8e 50%,#e8895f 82%)",
    oben: sterne(18),
    unten: mond(300, 112, 40, "#ffe08a") + huegel(172, 22, "#573a7a") + weg("M40 180V100L62 76L84 100V180ZM84 180V122H128V180Z", "#43295f") + `<g fill="#ffd04f"><rect x="54" y="106" width="15" height="20" rx="7"/><rect x="98" y="134" width="15" height="18" rx="5"/></g>` + huegel(212, -14, "#4a3068") +
      wipp(98, 246, linie("M0-26Q2-42 14-44", "#6dae5b", 8) + oval(-20, 2, 24, 28, "#ff9a3d") + oval(20, 2, 24, 28, "#ff9a3d") + oval(0, 2, 24, 31, "#ffab57") + gesicht(0, 2, 1.1)) +
      wipp(205, 218, weg("M-34 50V-6A34 34 0 0 1 34-6V50Q25 38 17 50T0 50T-17 50T-34 50Z", "#fff") + gesicht(0, -4, 1.1), .8) +
      wipp(306, 234, tier("#5a4a7a", "spitz", "#8b78b0", kreis(-11, -1, 8, "#ffe08a") + kreis(11, -1, 8, "#ffe08a")), 1.5) + huegel(280, 9, "#3a2456"),
    luft: ["🦇", "👻", "✨"], art: "quer" },
  { // Dschungel
    himmel: "linear-gradient(#8fdca0,#cdf2b4 50%,#f2fbc9 80%)",
    oben: [0, 70, 140, 210, 280, 350].map((x, i) => weg(`M${x} -10Q${x + 60} 10 ${x + 40} ${70 + i % 3 * 24}Q${x - 14} 50 ${x} -10Z`, ["#5cb878", "#76c98a", "#4aa86a"][i % 3])).join("") + linie("M30 0Q50 120 20 220M370 0Q350 140 380 240", "#4aa86a", 5),
    unten: huegel(160, 26, "#9ddb8a") + palme(30, 130, 1.05) + palme(376, 126, 1.1) + huegel(208, -16, "#77c47a") +
      wipp(98, 226, tier("#a8704a", "seite", "#f3d0a6", oval(0, 6, 25, 20, "#f3d0a6") + oval(0, -8, 20, 14, "#f3d0a6"))) +
      wipp(206, 226, tier("#ffb052", "rund", "#fff0d6", linie("M0-32v12M-12-30v8M12-30v8M-33 0h9M33 0h-9M-32 34h11M32 34h-11", "#7a4a34", 5)), .8) +
      wipp(306, 220, oval(0, 26, 32, 42, "#ff7d72") + kreis(0, -4, 31, "#ff7d72") + oval(-28, 32, 11, 27, "#5fa8f0") + oval(28, 32, 11, 27, "#5fa8f0") + oval(0, -2, 25, 19, "#fff") + weg("M-9 6Q0-2 9 6Q4 22 0 22T-9 6Z", "#ffc64a") + gesicht(0, -4, .95), 1.5) + huegel(280, 9, "#5cb06c") + blume(40, 246, 1, "#ff9ec4") + blume(366, 248, 1, "#ffd0e4"),
    luft: ["🍃", "🦋", "🌿"], art: "fall" },
  { // Katzencafé
    himmel: "linear-gradient(#ffd9b8,#ffe9d2 60%,#fff2e2)",
    oben: [0, 1, 2, 3, 4, 5, 6, 7].map(i => weg(`M${i * 50} 0H${i * 50 + 50}V50A25 25 0 0 1 ${i * 50} 50Z`, i % 2 ? "#fff" : "#ff9fb5")).join(""),
    unten: `<rect x="24" y="96" width="352" height="9" rx="4" fill="#c48d62"/>` + [50, 90, 130, 270, 310, 350].map((x, i) => `<rect x="${x - 11}" y="${72 + i % 2 * 4}" width="22" height="${24 - i % 2 * 4}" rx="6" fill="${["#9fd4ee", "#ffb3c7", "#b5e8a0"][i % 3]}"/>`).join("") + `<rect x="160" y="112" width="80" height="58" rx="10" fill="#6a5648"/><path d="M185 132h30M185 146h20" stroke="#fff" stroke-width="4" stroke-linecap="round"/><rect y="210" width="400" height="500" fill="#d9a679"/><rect y="210" width="400" height="12" fill="#efc49b"/>` +
      wipp(98, 212, `<path class="schweb" d="M-10-42q-6-8 0-14t0-12M10-42q-6-8 0-14t0-12" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>` + linie("M34-16q24 0 16 18t-22 8", "#fff", 9) + weg("M-38-32H38V0Q36 30 0 30T-38 0Z", "#fff") + oval(0, -32, 38, 9, "#8a5a3a") + gesicht(0, -4)) +
      wipp(204, 212, tier("#fff", "spitz", "#ffe1ea", weg("M-28-26Q0-60 28-26Z", "#ff9fb5") + kreis(0, -46, 6, "#fff") + kreis(-24, -14, 12, "#ffc98b", 'opacity=".8"')), .8) +
      wipp(308, 214, oval(0, 0, 44, 27, "#e0a062") + weg("M-28-14q10 6 6 18M-8-22q10 8 6 22M14-22q8 8 4 22", "none", 'stroke="#c48242" stroke-width="4" stroke-linecap="round"') + gesicht(0, 8), 1.5),
    luft: ["☕", "💕", "🧁"], art: "steig" },
  { // Regentag
    himmel: "linear-gradient(#8fa9d6,#b9cdea 50%,#dbe9f0 80%)",
    oben: wolke(90, 100, 1.3, "#f3f7ff") + wolke(300, 90, 1.2, "#e4ecfb") + wolke(200, 230, .9, "#f3f7ff"),
    unten: linie("M70 190A130 130 0 0 1 330 190", "#ffb3ba", 11) + linie("M82 190A118 118 0 0 1 318 190", "#ffe6a0", 11) + linie("M94 190A106 106 0 0 1 306 190", "#b8ecc0", 11) + linie("M106 190A94 94 0 0 1 294 190", "#b9d4ff", 11) + huegel(186, 18, "#a9d6a4") + huegel(222, -10, "#8cc593") + oval(150, 288, 60, 9, "#a5c8ee") + oval(320, 292, 50, 8, "#a5c8ee") +
      wipp(98, 232, oval(0, 34, 40, 28, "#ffe06a") + kreis(0, 0, 30, "#ffe06a") + weg("M-34-10A34 30 0 0 1 34-10Z", "#ff8a94") + oval(0, -9, 40, 7, "#ff8a94") + gesicht(0, 4, .9) + weg("M-8 10Q0 6 8 10Q0 20-8 10Z", "#ffa04f")) +
      wipp(204, 208, linie("M0-16V62Q0 76 12 74", "#a8764f", 6) + weg("M-56-4A56 52 0 0 1 56-4Q46-14 37-4Q28-14 18-4Q9-14 0-4Q-9-14-18-4Q-28-14-37-4Q-46-14-56-4Z", "#c79af0") + gesicht(0, -28), .8) +
      wipp(306, 246, weg("M-44 28Q-46 4-30 4L-24 14H34Q44 28 30 30H-36Z", "#ffd6a8") + linie("M-36 2L-42-18M-26 4L-24-18", "#ffd6a8", 5) + kreis(8, 0, 30, "#ff9fb5") + linie("M8 0q8-8 14 2t-10 16t-22-14t18-22", "#fff", 5) + gesicht(-32, 16, .6), 1.5),
    luft: ["regen", "regen", "💧"], art: "fall" },
  { // Wüstenoase
    himmel: "linear-gradient(#ffb37a,#ffd49a 50%,#ffeec2 80%)",
    oben: kreis(70, 200, 50, "#fff", 'opacity=".25"') + kreis(70, 200, 34, "#fff1b8") + wolke(290, 120, .8, "#fff2dc"),
    unten: weg("M60 178L130 88L200 178Z", "#e8b06a") + weg("M130 88L200 178H156Z", "#d49a56") + weg("M190 178L245 112L300 178Z", "#eebb78") + weg("M245 112L300 178H266Z", "#d9a262") + huegel(176, 20, "#f7cf8c") + palme(362, 128, .95) + huegel(216, -16, "#f0bd70") +
      wipp(96, 226, linie("M-20-10H-44V-30M20 6H42V-16", "#72bd7c", 15) + `<rect x="-25" y="-46" width="50" height="104" rx="25" fill="#7fcb88"/>` + blume(0, -50, .8, "#ff9ec4").replace(/<path[^>]*>/, "") + gesicht(0, -4)) +
      wipp(204, 234, linie("M-20 30V58M4 30V58M28 30V58", "#d99a5c", 9) + weg("M-34 34Q-36 6-14 4Q-6-26 8 4Q18-24 32 4Q46 12 40 36Z", "#e8b074") + linie("M-30 20Q-46 6-40-18", "#e8b074", 16) + oval(-42, -28, 23, 19, "#e8b074") + gesicht(-42, -28, .75) + weg("M2 4H36L32 20H6Z", "#ff8a94"), .8) +
      wipp(310, 236, OHREN.spitz("#ffdca8", "#ffb3a0").replaceAll("-46", "-62") + tier("#ffdca8", "ohne", "#fff6e6"), 1.5) + huegel(284, 9, "#e6ad5c"),
    luft: ["✨", "🌵", "☀️"], art: "quer" },
  { // Zauberwald
    himmel: "linear-gradient(#7f8df0,#c5a3f5 45%,#ffc4e8 78%)",
    oben: sterne(18) + wolke(80, 130, .9, "#ffe6fb") + wolke(310, 240, .8, "#e6e4ff"),
    unten: weg("M140 180V96H160V76H172V96H190V66H212V96H228V76H240V96H260V180Z", "#f3d9ff") + weg("M150 78L166 44L182 78ZM182 68L201 24L220 68ZM218 78L234 44L250 78Z", "#ff9ec4") + `<path d="M188 180V152A13 13 0 0 1 214 152V180Z" fill="#a77fd8"/>` + huegel(172, 20, "#a8dcc4") + tanne(38, 190, .95, "#6fc2b0", "") + tanne(366, 190, 1, "#7fb0e0", "") + huegel(212, -14, "#84cbae") +
      wipp(98, 228, weg("M-8-28L0-66L8-28Z", "#ffd04f") + tier("#fff", "spitz", "#ffe1f2", weg("M-10-34Q-46-30-40 22Q-34 6-26 4Q-34-14-10-34Z", "#c79af0") + weg("M6-34Q-20-30-14-14Q-2-20 6-34Z", "#ff9ec4"))) +
      wipp(205, 226, weg("M-30 20Q-70-6-62-34Q-44-30-26 0ZM30 20Q70-6 62-34Q44-30 26 0Z", "#b48cf0") + weg("M-18-28L-24-50L-6-34ZM18-28L24-50L6-34Z", "#ffe08a") + tier("#8fe0b8", "ohne", "#e2ffe9"), .8) +
      wipp(308, 238, weg("M-15 0H15L19 34Q0 44-19 34Z", "#fff4e2") + weg("M-40 4C-38-42 38-42 40 4Q0 14-40 4Z", "#6fb7f5") + kreis(-18, -12, 6, "#fff", 'class="funkel"') + kreis(6, -20, 7, "#fff", 'class="funkel"') + kreis(25, -8, 5, "#fff") + gesicht(0, 18, .75), 1.5) + huegel(280, 9, "#6bb99c"),
    luft: ["✨", "🦋", "💫"], art: "steig" },
  { // Dinotal
    himmel: "linear-gradient(#ffb59a,#ffd9a8 45%,#f6f3bf 78%)",
    oben: wolke(70, 110, .9, "#fff0e2") + wolke(320, 200, .8, "#fff0e2"),
    unten: berg(290, 182, 130, 104, "#b98a78") + weg("M262 86Q290 74 318 86L332 118Q318 108 308 126Q296 110 288 130Q276 108 250 116Z", "#ff7a5c") + `<g class="schweb">${kreis(284, 58, 13, "#fff", 'opacity=".7"')}${kreis(302, 42, 17, "#fff", 'opacity=".6"')}</g>` + huegel(172, 20, "#b9dd8c") + palme(34, 128, 1) + huegel(212, -14, "#97cc78") +
      wipp(98, 226, weg("M-32-8L-46-18L-34-24L-40-40L-22-34L-18-50L-4-36L8-50L14-34Z", "#ffb14e") + weg("M28 50Q66 56 60 24Q48 40 28 36Z", "#7fd08a") + tier("#7fd08a", "ohne", "#dcf7c9")) +
      wipp(206, 226, weg("M-18 56Q-44 20-14 14Q-4 10-4-18H20Q24 18 38 26Q58 40 40 58Z", "#7db4f0") + kreis(6, -30, 28, "#7db4f0") + kreis(22, 34, 5, "#5c98dc") + kreis(6, 42, 4, "#5c98dc") + gesicht(6, -30, .9), .8) +
      wipp(308, 246, weg("M-32 0L-20-10L-10 2L0-10L10 2L20-10L32 0V8A32 30 0 0 1-32 8Z", "#fff6e2") + weg("M-28-4A28 30 0 0 1 28-4L20-10L10 2L0-10L-10 2L-20-10Z", "#b58cf0") + kreis(-14, 20, 5, "#ffc98b") + kreis(12, 24, 6, "#ffc98b") + gesicht(0, -16, .75), 1.5) + huegel(280, 9, "#82bb66"),
    luft: ["🌿", "🔥", "🍃"], art: "steig" },
  { // Weihnachtsdorf
    himmel: "linear-gradient(#2c3f7c,#5a6cb0 50%,#b7b6e6 82%)",
    oben: sterne(22) + `<path d="M0 22Q50 60 100 22T200 22T300 22T400 22" fill="none" stroke="#6fae8f" stroke-width="4"/>` + [[25, 37], [75, 37], [125, 10], [175, 10], [225, 37], [275, 37], [325, 10], [375, 10]].map(([x, y], i) => stern(x, y + 8, 7, ["#ffd75e", "#ff8a94", "#9fdcf0", "#b5e8a0"][i % 4])).join(""),
    unten: huegel(176, 20, "#dbe6ff") + [[50, "#ff9f8a"], [352, "#ffc98b"]].map(([x, f]) => `<rect x="${x - 32}" y="140" width="64" height="58" fill="${f}"/>` + weg(`M${x - 42} 142L${x} 98L${x + 42} 142Z`, "#fff", 'stroke="#fff" stroke-width="7" stroke-linejoin="round"') + `<rect x="${x - 13}" y="154" width="26" height="22" rx="4" fill="#ffe28a" class="funkel"/>`).join("") + tanne(202, 176, 1.05, "#5fa583", "") + [[190, 100], [212, 124], [186, 146], [222, 162], [198, 168]].map(([x, y], i) => kreis(x, y, 5, ["#ff8a94", "#ffd75e", "#9fdcf0"][i % 3])).join("") + stern(202, 76, 9, "#ffd75e") + huegel(212, -12, "#eef4ff") +
      wipp(104, 230, linie("M-14-30L-22-54M-20-46L-34-50M14-30L22-54M20-46L34-50", "#8a5a3a", 5) + tier("#c08a5c", "seite", "#f3dcc0", schal("#ff8a94") + kreis(0, 9, 6, "#ff5f6d"))) +
      wipp(206, 246, `<rect x="-34" y="-26" width="68" height="58" rx="8" fill="#ff8a94"/><rect x="-7" y="-26" width="14" height="58" fill="#ffe28a"/>` + weg("M0-26Q-34-54-28-28ZM0-26Q34-54 28-28Z", "#ffe28a") + gesicht(0, 6), .8) +
      wipp(304, 238, linie("M-24 14H-38M24 14H38M-12 40V56M12 40V56", "#d99a5c", 16) + `<rect x="-22" y="6" width="44" height="42" rx="16" fill="#d99a5c"/>` + kreis(0, -14, 29, "#d99a5c") + kreis(0, 24, 4, "#fff") + kreis(0, 36, 4, "#fff") + gesicht(0, -14), 1.5) + huegel(284, 8, "#fff"),
    luft: ["❄️", "🎁", "❄️"], art: "fall" },
  { // Bauernhof
    himmel: "linear-gradient(#9bd8f5,#d5f0f5 50%,#fff6cf 80%)",
    oben: wolke(80, 100, 1) + wolke(300, 160, .9) + wolke(90, 320, .7),
    unten: huegel(170, 24, "#cfe58f") + weg("M44 182V118L84 86L124 118V182Z", "#ff8a7a") + weg("M38 120L84 82L130 120", "none", 'stroke="#fff" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"') + `<rect x="68" y="142" width="32" height="40" fill="#fff"/><path d="M68 142L100 182M100 142L68 182" stroke="#ff8a7a" stroke-width="4"/>` + [240, 270, 300, 330, 360].map(x => `<rect x="${x}" y="150" width="8" height="42" rx="3" fill="#fff"/>`).join("") + `<path d="M232 162H376M232 178H376" stroke="#fff" stroke-width="6"/>` + huegel(212, -14, "#a9d67c") +
      wipp(98, 230, linie("M-18-28L-24-44M18-28L24-44", "#f3e0c4", 8) + tier("#fff", "seite", "#ffd6de", kreis(-20, -14, 13, "#6b5a68") + kreis(22, 28, 12, "#6b5a68") + oval(0, 14, 20, 12, "#ffc4d0"))) +
      wipp(205, 232, tier("#ffb3c7", "spitz", "#ffd9e4", oval(0, 11, 13, 9, "#ff94b0") + kreis(-4, 11, 2, "#b0567f") + kreis(4, 11, 2, "#b0567f")), .8) +
      wipp(306, 244, linie("M-10 34V46M10 34V46", "#ffa04f", 5) + oval(0, 6, 35, 32, "#ffe06a") + weg("M-6-26Q-10-42 0-34Q6-46 8-26Z", "#ffc23d") + weg("M-6 6H6L0 14Z", "#ffa04f") + gesicht(0, 0), 1.5) + huegel(280, 9, "#93c566") + blume(36, 248, .9, "#fff") + blume(368, 248, .9, "#ffd75e", "#fff"),
    luft: ["🦋", "🌾", "🍃"], art: "quer" },
  { // Jahrmarkt
    himmel: "linear-gradient(#8a7fe0,#e69ad6 48%,#ffd0a8 80%)",
    oben: sterne(14) + weg("M0 0L40 30L80 0ZM80 0L120 30L160 0ZM160 0L200 30L240 0ZM240 0L280 30L320 0ZM320 0L360 30L400 0Z", "#ffe08a"),
    unten: `<g transform="translate(300 118)"><path d="M0 0L-34 80M0 0L34 80" stroke="#fff" stroke-width="7"/><g class="dreh"><circle r="54" fill="none" stroke="#fff" stroke-width="6"/>${[0, 45, 90, 135].map(w => `<path d="M-54 0H54" stroke="#fff" stroke-width="3" transform="rotate(${w})"/>`).join("")}${[0, 45, 90, 135, 180, 225, 270, 315].map((w, i) => `<circle cx="54" r="10" transform="rotate(${w})" fill="${["#ff8a94", "#ffd75e", "#9be8ae", "#98d0ff"][i % 4]}"/>`).join("")}</g></g>` + weg("M20 190V140L84 92L148 140V190Z", "#fff") + weg("M20 140L84 92L52 140V190H20ZM84 92L68 140V190H100V140ZM84 92L148 140V190H116V140Z", "#ff8a94") + huegel(184, 14, "#b9d98c") + huegel(216, -10, "#98c77a") +
      wipp(98, 232, weg("M-26 0H26L20 56H-20Z", "#fff") + weg("M-26 0H-13L-10 56H-20ZM0 0H13L10 56H0Z", "#ff8a94") + [[-20, -8], [0, -14], [20, -8], [-10, -22], [11, -24]].map(([x, y]) => kreis(x, y, 13, "#fff3c4")).join("") + gesicht(0, -8)) +
      wipp(206, 212, linie("M0 40Q8 60 0 86", "#fff", 3) + weg("M0 40L-7 48H7Z", "#ff7eb0") + oval(0, 0, 35, 41, "#ff9ec4") + oval(-13, -17, 7, 11, "#fff", 'opacity=".6"') + gesicht(0, 2), .8) +
      wipp(306, 236, weg("M-17-30L0-70L17-30Z", "#98d0ff") + kreis(0, -70, 6, "#ffd75e") + tier("#c99468", "rund", "#f3d3b0"), 1.5) + huegel(284, 8, "#86b868"),
    luft: ["🎈", "🎉", "✨"], art: "steig" },
  { // Musikzimmer
    himmel: "linear-gradient(#b8a4f0,#dcc4fb 55%,#ffe0ee)",
    oben: [[50, 130], [340, 110], [110, 270], [300, 300], [200, 180]].map(([x, y], i) => `<g class="wipp" style="animation-delay:-${i * .6}s"><g transform="translate(${x} ${y})" opacity=".45">${linie("M0 0V-34L20-40V-6", "#fff", 5)}${oval(-7, 1, 8, 6, "#fff")}${oval(13, -5, 8, 6, "#fff")}</g></g>`).join(""),
    unten: `<rect x="28" y="86" width="90" height="70" rx="8" fill="#fff"/><circle cx="73" cy="121" r="26" fill="#6a63b5"/><circle cx="73" cy="121" r="9" fill="#ff9ec4"/><rect x="284" y="70" width="86" height="96" rx="12" fill="#8a7bd0"/><circle cx="327" cy="96" r="14" fill="#fff"/><circle cx="327" cy="136" r="21" fill="#fff"/><circle cx="327" cy="136" r="9" fill="#8a7bd0"/><rect y="208" width="400" height="500" fill="#c9a0e8"/><rect y="208" width="400" height="11" fill="#e4c8f8"/>` +
      wipp(98, 226, linie("M-34-34L-10-16M34-34L10-16", "#d99a5c", 5) + `<rect x="-38" y="-18" width="76" height="50" fill="#ff8a94"/>` + oval(0, 32, 38, 11, "#ff8a94") + oval(0, -18, 38, 11, "#fff") + linie("M-38-6L-19 30L0-4L19 30L38-6", "#ffe08a", 3) + gesicht(0, 8)) +
      wipp(205, 218, tier("#ffc98b", "spitz", "#fff0d8", linie("M-36 0A36 38 0 0 1 36 0", "#6a63b5", 7) + `<rect x="-44" y="-8" width="14" height="24" rx="7" fill="#ff7eb0"/><rect x="30" y="-8" width="14" height="24" rx="7" fill="#ff7eb0"/>`), .8) +
      wipp(306, 222, `<g transform="rotate(14)"><rect x="-6" y="-78" width="12" height="70" rx="4" fill="#a8764f"/><rect x="-11" y="-88" width="22" height="18" rx="5" fill="#8a5a3a"/>` + kreis(0, -4, 23, "#f0b56c") + kreis(0, 28, 32, "#f0b56c") + `</g>` + gesicht(-6, 26), 1.5),
    luft: ["🎵", "🎶", "💜"], art: "steig" });

// ---------- Welten: Name [de, pl, en, fr], sechs Figuren, Lied (siehe musik.js) ----------
const WELTEN = [
  ["Obstkorb|Kosz owoców|Fruit basket|Corbeille de fruits", "🍓 🍋 🍇 🍊 🍉 🥝", "morgensonne"],
  ["Tierfreunde|Zwierzaki|Animal friends|Amis animaux", "🐶 🦊 🐸 🐼 🐰 🐨", "wiese"],
  ["Zuckerland|Kraina słodyczy|Candy land|Pays des bonbons", "🍭 🥮 🍮 🍯 🥐 🍩", "zuckerwatte"],
  ["Unterwasser|Pod wodą|Under the sea|Sous la mer", "🐙 🐠 🦀 🐳 🐚 🐢", "tiefsee"],
  ["Blumengarten|Ogród kwiatów|Flower garden|Jardin fleuri", "🌷 🌻 🍄 🌵 🍀 🌸", "abend"],
  ["Werkstatt|Warsztat|Workshop|Atelier", "🔨 🔧 ✂️ 📏 🔑 🔩", "werkbank"],
  ["Weltall|Kosmos|Outer space|Espace", "🚀 🌍 ⭐ 👽 🛸 🌙", "sternenflug"],
  ["Winterwald|Zimowy las|Winter woods|Forêt d'hiver", "⛄ ❄️ 🧣 🧤 🐧 🎿", "schneeweg"],
  ["Sonnenstrand|Słoneczna plaża|Sunny beach|Plage au soleil", "⛱️ 🍦 🥥 🌴 👙 🏄", "strand"],
  ["Geisternacht|Noc duchów|Ghost night|Nuit des fantômes", "🎃 👻 🦇 🕷️ 🍬 💀", "geisterstunde"],
  ["Dschungel|Dżungla|Jungle|Jungle", "🐒 🦜 🐯 🐍 🍌 🐘", "trommel"],
  ["Katzencafé|Kocia kawiarnia|Cat café|Café des chats", "☕ 🧁 🍪 🥨 🍰 🍵", "katzenpause"],
  ["Regentag|Deszczowy dzień|Rainy day|Jour de pluie", "☔ 🌧️ 🐌 🦆 🌈 👢", "regen"],
  ["Wüstenoase|Pustynna oaza|Desert oasis|Oasis du désert", "🐪 🦊 🌵 🦎 🏺 ☀️", "wueste"],
  ["Zauberwald|Zaczarowany las|Magic forest|Forêt magique", "🦄 🧚 🔮 🏰 🐉 👑", "zauber"],
  ["Dinotal|Dolina dinozaurów|Dino valley|Vallée des dinos", "🦕 🦖 🥚 🌋 🍖 🌿", "trommel"],
  ["Weihnachtsdorf|Świąteczna wioska|Christmas village|Village de Noël", "🎄 🎁 🔔 🦌 🎅 🍪", "wintertraum"],
  ["Bauernhof|Farma|Farm|La ferme", "🐮 🐷 🐔 🐑 🌽 🚜", "wiese"],
  ["Jahrmarkt|Wesołe miasteczko|Funfair|Fête foraine", "🎈 🎪 🎠 🎡 🍿 🤡", "jahrmarkt"],
  ["Musikzimmer|Pokój muzyczny|Music room|Salle de musique", "🎸 🎹 🥁 🎺 🎻 🎤", "melodie"],
].map(([namen, figuren, lied], i) => ({ namen: namen.split("|"), figuren: figuren.split(" "), lied, ...SZENEN[i] }));
[["🍃", "🌸", "🍓"], ["🦋", "🌼", "🍃"], ["🍬", "💗", "🍭"], ["blase", "blase", "🐟"], ["🌸", "🦋", "🌸"], ["✨", "⚙️", "💛"]].forEach((l, i) => { WELTEN[i].luft = l });
["fall", "quer", "fall", "steig", "fall", "steig"].forEach((a, i) => { WELTEN[i].art = a });

// Dämpft alle Farben leicht in Richtung Warm, damit Hintergrund und Figuren zusammenpassen
const matt = t => t.replace(/#([0-9a-f]{6}|[0-9a-f]{3})\b/gi, (_, x) => {
  if (x.length === 3) x = [...x].map(z => z + z).join("");
  const [r, g, b] = [0, 2, 4].map(i => parseInt(x.slice(i, i + 2), 16)), grau = .3 * r + .59 * g + .11 * b;
  return "#" + [[r, 243], [g, 226], [b, 200]].map(([z, w]) => Math.round((z * .74 + grau * .26) * .88 + w * .12).toString(16).padStart(2, "0")).join("");
});
for (const w of WELTEN) for (const k of ["himmel", "oben", "unten"]) w[k] = matt(w[k]).replaceAll(matt(TINTE), TINTE);

// So viele Bilder passen links und rechts neben das mittlere (am Handy keins)
const kacheln = () => Math.min(3, Math.max(0, Math.ceil((innerWidth / Math.min(innerWidth, 400) - 1) / 2)));
const BEWEGT = ["wipp", "schweb", "funkel", "dreh", "atme"];
function ebenen(teil, inhalt) {
  const hoehe = teil === "oben" ? 460 : 300, g = document.createElementNS("http://www.w3.org/2000/svg", "g"), gruppen = [];
  g.innerHTML = inhalt;
  for (const e of g.children) {
    const b = [e, e.children.length === 1 && e.firstElementChild].find(x => x && BEWEGT.some(k => x.classList.contains(k))), art = b ? BEWEGT.find(k => b.classList.contains(k)) : "", letzte = gruppen.at(-1);
    const einzeln = art === "dreh" || art === "atme" || (art === "wipp" && teil === "unten");
    if (letzte?.art === art && !einzeln) letzte.teile.push(e.outerHTML);
    else {
      const m = /translate\(([-\d.]+)[ ,]([-\d.]+)\)/.exec(e.getAttribute("transform") ?? "");
      gruppen.push({ art, einzeln, teile: [e.outerHTML], x: m ? +m[1] : 200, y: (m ? +m[2] : hoehe / 2) + (art === "atme" ? 27 : 0), zeit: b ? parseFloat(b.style.animationDelay) || 0 : 0 });
    }
  }
  const svg = (t, art = "", stil = "") => t.length ? `<svg class="${art}" viewBox="0 0 400 ${hoehe}"${stil && ` style="${stil}"`}>${t.join("")}</svg>` : "";
  return gruppen.map(({ art, einzeln, teile, x, y, zeit }) => !art ? svg(teile) : einzeln ? svg(teile, art, `transform-origin:${x / 4}% ${y / hoehe * 100}%;animation-delay:${zeit}s`)
    : svg(teile.filter((_, i) => i % 2 === 0), art) + svg(teile.filter((_, i) => i % 2), art, "animation-delay:-2.4s")).join("");
}
addEventListener("resize", () => { const s = document.getElementById("szene"); if (s.dataset.nr && s.dataset.kacheln != kacheln()) { const nr = s.dataset.nr; delete s.dataset.nr; male(nr) } });
function male(nr) {
  const s = $("szene");
  if (s.dataset.nr == nr) return;
  s.dataset.nr = nr;
  const w = WELTEN[nr];
  s.style.background = w.himmel;
  // Jede bewegte Sache bekommt ihre eigene Ebene: dann schiebt die Grafikeinheit fertige Bilder, statt dass ständig neu gemalt wird
  const n = kacheln(); s.dataset.kacheln = n;
  s.innerHTML = ["oben", "unten"].map(teil => { const e = ebenen(teil, w[teil]); return Array.from({ length: 2 * n + 1 }, (_, i) => `<div class="${teil}" style="--i:${i - n}">${e}</div>`).join("") }).join("");
  // Passende Teilchen, die durch die Welt schweben
  for (let i = 0; i < 11; i++) {
    const e = document.createElement("i"), was = w.luft[i % 3];
    e.className = `luft ${w.art}` + (was === "blase" || was === "regen" ? " " + was : "");
    if (!e.classList.contains(was)) e.textContent = was;
    e.style.cssText = `--p:${(i * 37 + 8) % 100}%;--t:${was === "regen" ? 1.1 + i % 4 * .2 : 11 + i * 1.7 % 9}s;--v:${-i * 1.9}s;--s:${.7 + i % 4 * .2};--d:${i % 2 ? 40 : -40}px`;
    s.append(e);
  }
}
