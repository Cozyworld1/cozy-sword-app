// Eigene Tierfiguren: flache matte Farben, braune Umrisslinie, kleine Accessoires. Mitte des Kopfes = 0,0
const TINTE = "#6b4032";
const U = `stroke="${TINTE}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
const tw = (d, f, e = U) => `<path d="${d}" fill="${f}" ${e}/>`, tl = (d, b = 3.5, f = TINTE) => `<path d="${d}" fill="none" stroke="${f}" stroke-width="${b}" stroke-linecap="round" stroke-linejoin="round"/>`;
const to = (x, y, rx, ry, f, e = "") => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${e}/>`;
const paar = t => t + `<g transform="scale(-1 1)">${t}</g>`;
const auglein = (x = 14, y = -1, f = TINTE) => `<g class="blinzel">${to(-x, y, 3.400, 5, f)}${to(x, y, 3.400, 5, f)}</g>`;
const baeckchen = (x = 25, y = 10) => paar(to(x, y, 6, 4, "#ee8f7f", 'opacity=".45"'));
const SCHNUTE = { w: tl("M-6 10Q-3 14 0 10Q3 14 6 10", 3), o: to(0, 12, 2.500, 3, TINTE), strich: tl("M0 8V12M-5 14Q0 17 5 14", 3), froh: tl("M-7 9Q0 16 7 9", 3), schmoll: tl("M-5 14Q0 9 5 14", 3) };
const nase = (f = TINTE, y = 6) => to(0, y, 4.500, 3, f);
const TOHR = {
  spitz: (f, i) => paar(tw("M-34-10L-34-42Q-32-47-26-43L-10-28", f) + tw("M-28-22L-28-34L-19-27Z", i, "")),
  rund: (f, i) => paar(`<circle cx="-27" cy="-27" r="11" fill="${f}" ${U}/><circle cx="-27" cy="-27" r="5" fill="${i}"/>`),
  gross: (f, i) => paar(`<circle cx="-36" cy="-18" r="17" fill="${f}" ${U}/><circle cx="-36" cy="-18" r="9" fill="${i}"/>`),
  lang: (f, i) => paar(tw("M-22-26C-32-62-16-72-10-60C-6-50-6-36-8-28Z", f) + tw("M-18-34C-22-56-16-60-13-52C-11-46-11-40-12-34Z", i, "")),
  haenge: f => paar(tw("M-26-28C-46-30-50-4-42 8C-34 12-30-2-28-14Z", f)),
  seite: (f, i) => paar(tw("M-32-16C-48-26-56-14-50-6C-44 0-36-4-34-6Z", f) + to(-44, -12, 5, 3, i)),
  elefant: (f, i) => paar(tw("M-28-24C-58-40-64 6-46 16C-36 18-32 8-32 0Z", f) + tw("M-36-16C-50-22-52 2-44 8C-38 8-36-2-36-8Z", i, "")), ohne: () => "" };
const KOPFFORM = "M-39 3C-40-24-22-34 0-34C22-34 40-24 39 3C38 24 20 31 0 31C-20 31-38 24-39 3Z";
const HUT = {
  zylinder: tw("M-11-34L-12-52H12L11-34Z", "#4f6f78") + tl("M-20-33H20", 6) + tl("M-10-39H10", 4, "#e39a7c"), stroh: tw("M-13-33Q-12-50 0-50Q12-50 13-33Z", "#ecc987") + tw("M-25-32Q0-40 25-32Q0-26-25-32Z", "#ecc987") + tl("M-12-37Q0-41 12-37", 4, "#d9806c"),
  blatt: tw("M-16-32Q-10-50 16-50Q12-32-16-32Z", "#8fae6b") + tl("M-14-32Q0-38 9-45", 2.500), bluete: `<g transform="translate(24 -27)">${[0, 72, 144, 216, 288].map(w => `<circle cy="-6" r="5" fill="#f0a9b4" stroke="${TINTE}" stroke-width="2" transform="rotate(${w})"/>`).join("")}<circle r="3.500" fill="#f3d27c"/></g>`,
  schleife: `<g transform="translate(23 -28) rotate(18)">${tw("M0 0L-13-8V8ZM0 0L13-8V8Z", "#d9806c")}<circle r="4" fill="#d9806c" ${U}/></g>`, muetze: tw("M-24-26Q-22-48 0-48Q22-48 24-26Z", "#8fb3bd") + tw("M-27-31H27V-22H-27Z", "#f6eee0") + `<circle cy="-50" r="6" fill="#f6eee0" ${U}/>`,
  kappe: tw("M-18-31Q-18-47 0-47Q18-47 18-31Z", "#e0a35c") + tw("M-20-32H24Q30-26 22-26H-20Z", "#cf8b45"), orange: `<circle cy="-41" r="9" fill="#eba35a" ${U}/>` + tw("M0-49Q4-58 12-55Q8-48 0-49Z", "#8fae6b", `stroke="${TINTE}" stroke-width="2.5"`), ohne: "" };
const HALS = {
  fliege: tw("M0 35L-12 29V42ZM0 35L12 29V42Z", "#d9806c") + `<circle cy="35" r="3.500" fill="#d9806c" stroke="${TINTE}" stroke-width="2.500"/>`, krawatte: tw("M-4 31H4L6 47L0 53L-6 47Z", "#7ea3ad") + tl("M-4 42L4 38", 2.500, "#f6eee0"),
  tuch: tw("M-25 28Q0 40 25 28L4 46Q0 49-4 46Z", "#d9a05b"), schal: tw("M-26 27Q0 38 26 27V35Q0 46-26 35Z", "#a994c0") + tw("M10 38L20 36L22 54H12Z", "#a994c0"), ohne: "" };
const SCHWANZ = { buschig: f => tw("M20 62C52 74 62 46 50 34C48 46 34 46 24 52Z", f), duenn: f => tl("M22 64Q46 70 42 48Q40 40 46 38", 11) + tl("M22 64Q46 70 42 48Q40 40 46 38", 5, f), puschel: f => `<circle cx="30" cy="62" r="8" fill="${f}" ${U}/>`, spitz: f => tw("M20 54Q36 56 48 44Q50 68 22 70Z", f), ohne: () => "" };
// s: f Farbe, i hell, o Ohren, k Zeichnung am Kopf, g Gesicht, hut, hals, schwanz, h hinter dem Kopf
function kopfTier(s) { return (s.h || "") + TOHR[s.o || "ohne"](s.of || s.f, s.oi || s.i) + tw(KOPFFORM, s.f) + (s.k || "") + (s.g ?? auglein() + baeckchen() + nase() + SCHNUTE.w) + (HUT[s.hut] || "") }
function ganzTier(s) {
  return SCHWANZ[s.schwanz || "ohne"](s.f) + tw("M-20 24C-35 38-35 58-27 77H-4L-2 71H3L5 77H27C35 58 35 38 20 24Z", s.f) + to(-3, 52, 15, 17, s.b || s.i) + (s.kb || "") + tl("M25 40Q35 54 29 62Q22 64 20 54") + tl("M-27 44Q-32 54-28 60") + (HALS[s.hals] || "") + kopfTier(s);
}
const maul = (f, y = 12, rx = 19, ry = 12) => to(0, y, rx, ry, f);
const flecken = "#8a6a58";
const katze = (f, i, k = "", g = "w", hut = "ohne") => ({ f, i: "#f3b8a8", b: i, o: "spitz", k: maul(i, 13, 21, 14) + k, g: auglein() + baeckchen() + nase("#d9806c", 5) + SCHNUTE[g] + paar(tl("M34 6L45 4M34 13L44 15", 2.500)), hut, hals: "fliege", schwanz: "duenn" });
const streifen = tl("M0-33V-22M-11-32L-9-24M11-32L9-24", 4);
const TIERE = {
  "🐶": { f: "#dcae77", i: "#fbf0de", o: "haenge", of: "#a9744c", k: maul("#fbf0de") + paar(to(-13, -13, 4, 2.500, "#fbf0de")), hut: "kappe", hals: "tuch", schwanz: "spitz" },
  "🦊": { f: "#e0855a", i: "#fbf0de", o: "spitz", oi: "#7b4a3b", k: tw("M-37 6Q-20 2 0 14Q20 2 37 6Q30 30 0 30T-37 6Z", "#fbf0de", ""), g: auglein() + nase(TINTE, 13) + tl("M-5 19Q0 22 5 19", 3), hut: "blatt", hals: "krawatte", schwanz: "buschig" },
  "🐸": { f: "#a9c47f", i: "#e9efc6", h: paar(`<circle cx="-20" cy="-30" r="13" fill="#a9c47f" ${U}/>`), g: paar(`<circle cx="-20" cy="-30" r="4.500" fill="${TINTE}"/>`) + baeckchen(24, 4) + tl("M-14 4Q0 16 14 4"), hals: "fliege", hut: "ohne" },
  "🐼": { f: "#f8f1e4", i: "#f8f1e4", o: "rund", of: "#5b4a48", oi: "#5b4a48", k: paar(`<ellipse cx="-14" cy="0" rx="9" ry="11" fill="#5b4a48" transform="rotate(14 -14 0)"/>`), g: auglein(13, 0, "#fff") + nase(TINTE, 10) + tl("M-5 16Q0 20 5 16", 3), kb: tw("M20 25C35 38 35 58 29 64Q20 62 18 44Z", "#5b4a48", ""), hut: "zylinder", hals: "tuch" },
  "🐰": { f: "#f8f1e4", i: "#f0b5ae", b: "#fff", o: "lang", g: auglein() + baeckchen() + nase("#d9806c", 7) + SCHNUTE.w, hut: "schleife", hals: "ohne", schwanz: "puschel" },
  "🐨": { f: "#a9adb5", i: "#eee6df", o: "gross", g: auglein(17) + baeckchen(27) + to(0, 5, 6, 9, "#5b4a48") + tl("M-5 19Q0 22 5 19", 3), hut: "ohne", hals: "fliege" },
  "🐻": { f: "#b98a62", i: "#f1d9b8", o: "rund", k: maul("#f1d9b8"), hut: "stroh", hals: "fliege" },
  "🐯": { f: "#e8ad62", i: "#fbf0de", o: "rund", k: maul("#fbf0de", 13, 21, 14) + streifen + paar(tl("M-38-4L-29-3M-38 6L-30 5", 4)), hut: "ohne", hals: "tuch", schwanz: "duenn" },
  "🐒": { f: "#b5805a", i: "#f3d3ae", o: "gross", k: tw("M0-14C-10-26-30-18-28 0C-34 20-14 26 0 26C14 26 34 20 28 0C30-18 10-26 0-14Z", "#f3d3ae", ""), g: auglein() + baeckchen(20) + tl("M-2 7H2", 3) + SCHNUTE.froh, hut: "blatt", hals: "krawatte", schwanz: "duenn" },
  "🐘": { f: "#9db7c4", i: "#dfe5e2", o: "elefant", oi: "#ecc0b6", g: auglein(17, -4) + baeckchen(25, 6) + tw("M-7 0C-8 16-6 26 4 28C12 29 13 20 6 19C7 12 7 6 7 0", "#9db7c4") + tl("M-5 10H4", 2.500), hut: "kappe", hals: "krawatte" },
  "🐮": { f: "#f8f1e4", i: "#f8f1e4", oi: "#ecc0b6", o: "seite", h: paar(tw("M-22-28Q-30-44-20-48Q-20-36-10-32Z", "#d8b98a")), k: tw("M10-33C32-32 40-14 38 0C26 4 14-6 10-33Z", flecken, "") + to(0, 16, 24, 12, "#ecb5ab", U), g: auglein(15, -6) + paar(to(-7, 15, 2.500, 3, TINTE)), hut: "ohne", hals: "tuch", schwanz: "duenn", kb: to(20, 66, 9, 7, flecken) },
  "🐷": { f: "#eeb3ae", i: "#f7d3cb", o: "spitz", g: auglein(17) + baeckchen(27) + to(0, 9, 12, 8.500, "#e39a94", U) + paar(to(-4, 9, 1.800, 3, TINTE)) + tl("M-5 23Q0 26 5 23", 3), hut: "bluete", hals: "fliege", schwanz: "ohne" },
  "🐑": { f: "#f0d5b8", i: "#f6eee0", o: "seite", oi: "#ecc0b6", b: "#fff", h: "", k: `<g fill="#f8f1e4" ${U}>${[[-32, -14], [-22, -29], [22, -29], [32, -14], [-8, -35], [8, -35]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11"/>`).join("")}</g><g fill="#f8f1e4">${[[-24, -22], [24, -22], [-10, -27], [10, -27], [0, -27]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10"/>`).join("")}</g>`, hut: "ohne", hals: "schal", schwanz: "puschel" },
  "🐔": { f: "#f8f1e4", i: "#fff", h: tw("M-10-30Q-16-46-5-42Q0-54 6-42Q16-46 11-30Z", "#d9705f"), g: auglein(15) + baeckchen() + tw("M-8 4H8L0 14Z", "#e8a950") + tw("M0 16Q-7 26 0 27Q7 26 0 16Z", "#d9705f", ""), hut: "ohne", hals: "tuch" },
  "🦆": { f: "#f0d57a", i: "#f8ebb5", h: tl("M0-33Q-4-44 5-46", 5), g: auglein(16) + baeckchen(27) + tw("M-12 7Q0 0 12 7Q14 15 0 15T-12 7Z", "#e39a57"), hut: "bluete", hals: "schal", schwanz: "spitz" },
  "🐧": { f: "#66758f", i: "#fbf4e6", k: tw("M0-8C-10-22-32-14-29 4C-26 22-12 27 0 27C12 27 26 22 29 4C32-14 10-22 0-8Z", "#fbf4e6", ""), g: auglein() + baeckchen(21) + tw("M-6 7H6L0 14Z", "#e39a57"), hut: "muetze", hals: "schal" },
  "🦌": { f: "#c39265", i: "#f3dcc0", o: "seite", h: paar(tl("M-15-30L-20-52M-18-42L-30-50", 9) + tl("M-15-30L-20-52M-18-42L-30-50", 4, "#a9785a")), k: maul("#f3dcc0"), g: auglein() + baeckchen() + to(0, 6, 6, 5, "#d9705f") + SCHNUTE.w, hals: "schal", schwanz: "puschel" },
  "🦄": { f: "#fbf4ec", i: "#f0c4cd", b: "#fff", o: "spitz", k: tw("M-6-34C-34-36-44-14-38 14C-28 8-30-8-20-14C-12-18-8-24-6-34Z", "#c9b2de") + maul("#f5d9d6"), hut: "horn", schwanz: "buschig", hals: "ohne" },
  "🐉": { f: "#93bfa3", i: "#eef0cf", h: paar(tw("M-20-26L-28-48L-8-34Z", "#ecc987") + tw("M-34 2L-54-10L-50 6L-56 14L-36 16Z", "#b7a3cc")), k: maul("#dfe9c4"), g: auglein() + baeckchen() + paar(to(-5, 8, 1.800, 2.500, TINTE)) + tl("M-7 15Q0 20 7 15", 3), hals: "krawatte", schwanz: "spitz" },
  "🦕": { f: "#94b6cf", i: "#e3eef0", k: paar(to(-24, -18, 5, 4, "#7a9ebb")) + to(-8, -26, 4, 3, "#7a9ebb"), g: auglein(17) + baeckchen() + paar(to(-4, 5, 1.800, 2.500, TINTE)) + tl("M-10 12Q0 20 10 12", 3), hut: "bluete", hals: "tuch", schwanz: "spitz" },
  "🦖": { f: "#b2c27c", i: "#eff0cf", h: tw("M-24-26L-22-44L-10-34L-2-50L8-34L20-44L24-26Z", "#e0a35c"), g: auglein(17, -4) + baeckchen(26, 6) + paar(to(-4, 2, 1.800, 2.500, TINTE)) + tl("M-18 10Q0 20 18 10") + tw("M-10 14L-7 20L-4 16ZM10 14L7 20L4 16Z", "#fff", ""), hals: "fliege", schwanz: "spitz" },
  "🐪": { f: "#dcb380", i: "#f3dcb8", o: "rund", h: `<circle cy="-34" r="9" fill="#b98a5c" ${U}/>`, k: to(0, 14, 23, 13, "#f3dcb8"), g: auglein(16, -6) + tl("M-22-12L-12-13M22-12L12-13", 3) + paar(to(-5, 9, 1.800, 2.500, TINTE)) + tl("M-9 18Q0 23 9 18", 3), hals: "tuch", hut: "ohne" },
  "🦎": { f: "#9cc3ae", i: "#eef0cf", h: paar(`<circle cx="-24" cy="-26" r="11" fill="#9cc3ae" ${U}/>`), k: paar(to(-9, -20, 3, 3, "#76a48c")) + to(0, -26, 3, 3, "#76a48c"), g: paar(`<circle cx="-24" cy="-26" r="4" fill="${TINTE}"/>`) + baeckchen(24, 2) + tl("M-18 4Q0 16 18 4") + tw("M-3 11H4V20Q0 24-3 20Z", "#e39a94", `stroke="${TINTE}" stroke-width="2.500"`), hals: "fliege", schwanz: "spitz" },
  "🐍": { f: "#a6bf72", i: "#eef0cf", k: paar(to(-22, -18, 6, 4, "#83a052")) + to(0, -25, 6, 4, "#83a052"), g: auglein(17) + baeckchen(27) + tl("M-8 10Q0 15 8 10", 3) + tl("M0 13V22M0 22L-4 27M0 22L4 27", 3, "#d9705f"), hut: "zylinder" },
  "🦇": { f: "#8b7aa3", i: "#cbbbd8", o: "spitz", h: paar(tw("M-30 4C-44-16-58-8-58 14L-50 9L-44 18L-36 12Z", "#75658e")), g: auglein() + baeckchen() + SCHNUTE.froh + tw("M-4 13L-2 18L0 14L2 18L4 13Z", "#fff", "") },
  "🕷️": { f: "#6e6078", i: "#a99bb5", h: paar(tl("M-30-10L-48-26L-54-16M-34 4L-52 0L-56 12M-30 16L-46 20L-48 30", 5)), g: `<g class="blinzel">${paar(to(-12, -3, 8, 9, "#fff") + to(-11, -2, 4, 5, TINTE))}</g>` + baeckchen(26, 10) + tl("M-6 14Q0 19 6 14", 3, "#fff"), hut: "zylinder" },
  "👻": { f: "#fbf6ee", i: "#fff", form: tw("M-34 32V-4C-34-26-20-38 0-38C20-38 34-26 34-4V32Q25 24 17 32T0 32T-17 32T-34 32Z", "#fbf6ee") + auglein(12, -6) + baeckchen(22, 4) + to(0, 6, 4, 5, TINTE) },
  "👽": { f: "#b2cf94", i: "#e6efc6", h: paar(tl("M-14-30L-22-46", 4) + `<circle cx="-23" cy="-48" r="6" fill="#ecc987" ${U}/>`), g: `<g class="blinzel">${paar(`<ellipse cx="-15" cy="0" rx="8" ry="11" fill="#5b4a48" transform="rotate(-16 -15 0)"/><circle cx="-13" cy="-4" r="2.500" fill="#fff"/>`)}</g>` + baeckchen(27, 14) + tl("M-5 15Q0 19 5 15", 3) },
  "🐙": { f: "#d98a76", i: "#f3c0b0", form: `<g fill="#d98a76" ${U}>${[-26, -9, 9, 26].map(x => `<path d="M${x - 9} 8V28Q${x} 44 ${x + 9} 28V8Z"/>`).join("")}</g>` + tw("M-37-2C-37-28-20-40 0-40C20-40 37-28 37-2C37 14 28 20 0 20T-37-2Z", "#d98a76") + auglein(13, -8) + baeckchen(24, 1) + `<circle cy="3" r="5" fill="#f3c0b0" ${U}/>` },
  "🐠": { f: "#eab25f", i: "#fbf0de", form: tw("M20 0L46-22Q50 0 46 22Z", "#d9806c") + tw("M-10-26Q4-44 18-22Z", "#d9806c") + tw("M-42 0C-34-30 8-34 28 0C8 34-34 30-42 0Z", "#eab25f") + tl("M-8-24Q2 0-8 24M8-19Q16 0 8 19", 6, "#fbf0de") + to(-25, -5, 3.400, 5, TINTE) + to(-21, 7, 5, 3.500, "#ee8f7f", 'opacity=".5"') + tl("M-38 5Q-34 9-30 7", 3) },
  "🦀": { f: "#dc7f6c", i: "#f3c0b0", form: paar(tl("M-28 14L-42 24M-24 22L-34 34M-28-2Q-42-8-38-20", 5) + tw("M-40-18Q-54-24-48-40L-40-32L-32-42Q-26-24-40-18Z", "#dc7f6c")) + tw("M-35 6C-35-16-18-22 0-22C18-22 35-16 35 6C35 22 18 28 0 28T-35 6Z", "#dc7f6c") + auglein(13, -1) + baeckchen(23, 9) + SCHNUTE.froh },
  "🐳": { f: "#8fb0c9", i: "#f3efe2", form: tl("M-6-28Q-8-44-18-42M-6-28Q-4-44 6-42", 4, "#9cc6d8") + tw("M22 4Q40-2 36-22Q48-22 50-12Q56-22 58-10Q56 6 40 18Z", "#8fb0c9") + tw("M-44 6C-44-20-24-28-4-28C18-28 28-8 42 10C36 30 10 34-10 34C-34 34-44 24-44 6Z", "#8fb0c9") + tw("M-42 14Q-10 24 26 18C16 32-2 32-10 32C-30 32-40 24-42 14Z", "#f3efe2", "") + to(-24, 0, 3.400, 5, TINTE) + to(-14, 8, 5, 3.500, "#ee8f7f", 'opacity=".5"') + tl("M-34 7Q-30 11-26 8", 3) },
  "🐢": { f: "#a9c47f", i: "#e9efc6", form: tw("M-14 18H0V32H-14ZM18 18H32V32H18Z", "#a9c47f") + tw("M-22 20C-22-14-8-28 10-28C30-28 44-12 44 20Z", "#b98a62") + tl("M2-27L-4-6L-20 4M-4-6L16-4L20-26M16-4L26 18M16-4L42 2", 3) + tw("M-46 0C-46-14-36-18-27-18C-14-18-10-8-10 2C-10 14-18 18-28 18C-40 18-46 12-46 0Z", "#a9c47f") + to(-33, -2, 3, 4.500, TINTE) + to(-21, -2, 3, 4.500, TINTE) + tl("M-31 8Q-27 11-23 8", 3) },
  "🐌": { f: "#e8cfa5", i: "#fbf0de", form: tl("M-32-4L-38-20M-22-6L-20-22", 4) + tw("M-42 26C-46 4-36-6-26-6C-14-6-14 6-12 14H40Q50 26 38 30H-34Q-42 30-42 26Z", "#e8cfa5") + `<circle cx="12" cy="-4" r="26" fill="#d9907c" ${U}/>` + tl("M12-4q8-8 13 2t-9 14t-20-12t18-19", 4) + to(-33, 7, 2.800, 4, TINTE) + to(-23, 7, 2.800, 4, TINTE) + tl("M-31 15Q-28 18-25 15", 3) },
  "🦜": { f: "#d97b68", i: "#fbf0de", h: tw("M-8-32Q-10-48 2-46Q-2-40 8-34Z", "#7ea3c4"), k: paar(to(-16, -2, 13, 13, "#fbf0de")), g: auglein(15, -3) + baeckchen(28, 12) + tw("M-9 4Q0-6 9 4Q8 16 0 21Q-8 16-9 4Z", "#ecc05f"), hals: "krawatte", hut: "ohne", schwanz: "spitz" },
  "⛄": { f: "#fbf8f1", i: "#fff", g: auglein() + baeckchen() + tw("M-2 4L16 9L-2 12Z", "#e39a57", `stroke="${TINTE}" stroke-width="2.500"`) + tl("M-8 17Q0 22 8 17", 3), hut: "zylinder", hals: "schal" },
  "😺": katze("#e5b277", "#fbf0de", streifen), "😻": katze("#f8f1e4", "#fff", tw("M10-33C32-32 40-14 38 0C24 0 14-10 10-33Z", "#e0a35c", ""), "froh", "schleife"), "🙀": katze("#a5a9b4", "#eee9e4", streifen, "o"),
  "😹": katze("#6f6470", "#a99ba6", "", "froh"), "😼": katze("#d7bda3", "#fbf0de", tw("M-36 0Q-34-12-20-10Q-6-4-10 10Q-26 14-36 0ZM36 0Q34-12 20-10Q6-4 10 10Q26 14 36 0Z", "#8a6a58", 'opacity=".55"'), "strich"), "😽": katze("#eebfb4", "#fbeee6", "", "w", "bluete"),
  "🥔": { f: "#c39a72", i: "#ddbb96", o: "rund", k: to(0, 9, 21, 15, "#a67d5b"), g: auglein(19, -5) + paar(to(-6, 5, 2, 3, TINTE)) + tl("M-7 16Q0 20 7 16", 3), hut: "orange", hals: "krawatte" } }; // letztes: Capybara
HUT.horn = tw("M-7-32L0-60L7-32Z", "#ecc987") + tl("M-4-42L4-45", 2.500);
const teilTier = s => s.form || kopfTier(s);
const SCHLAF = { ...TIERE["😺"], g: tl("M-20-2Q-14 5-8-2M8-2Q14 5 20-2") + baeckchen() + nase("#d9806c", 7) + tl("M-6 11Q-3 15 0 11Q3 15 6 11", 3) }; // schlafender Kater, Maskottchen
// Macht gedeckte Farben kräftiger (ohne die braune Linie zu ändern), damit Tiere und Möbel neben den Bildern nicht blass wirken
const lebendig = t => t.replace(/#([0-9a-f]{6})\b/gi, (a, x) => {
  if (a === TINTE) return a; const c = [0, 2, 4].map(i => parseInt(x.slice(i, i + 2), 16)), m = c[0] * .3 + c[1] * .59 + c[2] * .11;
  return m < 90 ? a : "#" + c.map(z => Math.round(Math.min(255, Math.max(0, (m + (z - m) * 1.28) * 1.035))).toString(16).padStart(2, "0")).join("");
});
for (const l of [...Object.values(TIERE), SCHLAF, HUT]) for (const k in l) if (typeof l[k] === "string") l[k] = lebendig(l[k]);
