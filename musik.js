// Eigene, live gespielte Lieder. Niemand außer dir hat Rechte daran.
// Melodie: 4 Takte zu 8 Achteln. 1-7 = Tonleiterstufe, a-e = Stufe 8-12, v-z = tiefe Stufen 3-7, "-" hält, "." ist Pause.
const LEITER = { dur: [0, 2, 4, 5, 7, 9, 11], moll: [0, 2, 3, 5, 7, 8, 10], dorisch: [0, 2, 3, 5, 7, 9, 10], lydisch: [0, 2, 4, 6, 7, 9, 11], orient: [0, 1, 4, 5, 7, 8, 10], spuk: [0, 2, 3, 5, 7, 8, 11] };
const LIEDER = {
  sonne:     { name: "Sonnenkorb", bpm: 108, grund: 60, leiter: "dur", akk: ["1564", "4536"], a: "3.5.5-65|7.5.2.5.|a.6.3.56|6.4.4---", b: "a.a.b.a.|7.b.7.5.|7.5.3.5.|6---5.4.", lead: "zupf", zwei: "glocke", begl: "zupf", drum: "locker" },
  wiese:     { name: "Pfotentanz", bpm: 122, grund: 65, leiter: "dur", akk: ["1451", "6425"], a: "5.355.3.|6.466.4.|5.722.7.|5.3.1---", b: "a.6.3.6.|a.6.4.6.|b.a.6.4.|7.5.2---", lead: "floete", zwei: "marimba", begl: "marimba", drum: "huepf" },
  zucker:    { name: "Bonbonregen", bpm: 126, grund: 67, leiter: "dur", akk: ["4536", "2514"], a: "a.a6a.c.|b.7.5.7.|c.7.5.7.|a.6.3---", b: "4.6.a.6.|5.7.b.7.|c.5.3.5.|6.6.a---", lead: "glocke", zwei: "chip", begl: "chip", drum: "tanz" },
  ozean:     { name: "Blaue Tiefe", bpm: 76, grund: 62, leiter: "lydisch", akk: ["1526", "4615"], a: "5---3---|b---7---|6---4-3-|a---6---", b: "4-6-a---|c---a-6-|5---3---|b---7---", lead: "floete", zwei: "glocke", begl: "harfe", drum: "aus", hall: .5 },
  abend:     { name: "Abendrot", bpm: 84, grund: 64, leiter: "dur", akk: ["6415", "4163"], a: "3---a-7-|6---4-6-|5---3-1-|2---5---", b: "a---b-a-|c---5-3-|6---a-6-|7---5---", lead: "klavier", zwei: "streicher", begl: "harfe", drum: "sanft", hall: .35 },
  lofi:      { name: "Milchschaum", bpm: 80, grund: 60, leiter: "dur", akk: ["2536", "4365"], sept: 1, a: "4.6.a--6|7.5.2---|5.7.3--5|6-3.1---", b: "a.6.4---|7.5.3---|a.6.3.6.|5---2---", lead: "epiano", zwei: "zupf", begl: "epiano", drum: "lofi", swing: .16 },
  sterne:    { name: "Sternenstaub", bpm: 92, grund: 57, leiter: "moll", akk: ["1637", "4163"], a: "5---3-5-|6---a---|7-5-3---|b---7---", b: "6-a---6-|5---3---|a-6-3---|5---7---", lead: "chip", zwei: "glocke", begl: "harfe", drum: "sanft", hall: .5 },
  schnee:    { name: "Erste Flocke", bpm: 88, grund: 69, leiter: "dur", akk: ["1345", "6345"], a: "5-3-a---|7-5-3---|6-4-a---|b---7-5-", b: "c-a-6---|7-5-3---|4-6-a-c-|b-----5-", lead: "glocke", zwei: "klavier", begl: "harfe", drum: "schelle", hall: .45 },
  strand:    { name: "Kokosnuss-Disco", bpm: 112, grund: 62, leiter: "dur", akk: ["1645", "4165"], a: "3.5.a..5|6.a.6..3|4.6.a..6|7.5.2---", b: "a.a.6..4|5.5.3..1|6.a.c..a|b.7.5---", lead: "marimba", zwei: "floete", begl: "zupf", drum: "strand" },
  geister:   { name: "Gruselkatzen-Walzer", bpm: 104, grund: 57, leiter: "spuk", akk: ["1415", "6415"], a: "1.3.5.3.|4.6.4---|5.3.1.3.|5.7.5---", b: "a.6.3.6.|4.6.a---|5.3.a.5.|7.5.2---", lead: "orgel", zwei: "glocke", begl: "zupf", drum: "huepf" },
  trommel:   { name: "Lianenschwung", bpm: 116, grund: 60, leiter: "dorisch", akk: ["1414", "3714"], a: "1.35.53.|4.6a.a6.|5.3.1.35|6.4.4---", b: "5.7.7.5.|b.7.4.7.|5.a.5.3.|6.a.6---", lead: "marimba", zwei: "floete", begl: "marimba", drum: "trommel" },
  regen:     { name: "Regen am Fenster", bpm: 72, grund: 60, leiter: "moll", akk: ["1637", "6715"], a: "5---3-1-|3---a---|7---5-3-|4---2---", b: "a---6-3-|b---7---|5-3-a---|7---5---", lead: "klavier", zwei: "streicher", begl: "epiano", drum: "lofi", swing: .12, hall: .35 },
  wueste:    { name: "Karawane", bpm: 96, grund: 62, leiter: "orient", akk: ["1121", "4121"], a: "1.123-21|5-3.1---|2.4.6-42|3-2.1---", b: "4.6.a-64|5-3.1.3.|6.4.2.4.|5---1---", lead: "floete", zwei: "zupf", begl: "zupf", drum: "trommel", hall: .3 },
  zauber:    { name: "Feenlicht", bpm: 90, grund: 66, leiter: "lydisch", akk: ["1265", "6215"], a: "3-5-a-c-|b-6-4---|a-6-3-6-|7---5---", b: "c---a-6-|b---6-4-|5-a-c---|d-b-7---", lead: "glocke", zwei: "floete", begl: "harfe", drum: "sanft", hall: .5 },
  jahrmarkt: { name: "Karussell", bpm: 132, grund: 60, leiter: "dur", akk: ["1254", "1564"], a: "5.3.5.a.|6.4.2.4.|7.5.7.b.|a.6.4---", b: "c.c.a.5.|b.b.7.5.|a.6.3.6.|a.a.6---", lead: "orgel", zwei: "glocke", begl: "chip", drum: "tanz" },
};
// Gemeinfreie Stücke (CC0), Urheber siehe musik/QUELLEN.md. "sonst" ist das eigene Lied, falls die Datei nicht lädt.
const STUECKE = {
  morgensonne: { name: "Morgensonne", datei: "musik/morgensonne.ogg", sonst: "sonne" },
  werkbank: { name: "Kleine Werkbank", datei: "musik/werkbank.ogg", sonst: "lofi" },
  zuckerwatte: { name: "Zuckerwatte", datei: "musik/zuckerwatte.ogg", sonst: "zucker" },
  katzenpause: { name: "Katzenpause", datei: "musik/katzenpause.ogg", sonst: "lofi" },
  melodie: { name: "Kuschelmelodie", datei: "musik/melodie.ogg", sonst: "jahrmarkt" },
  schneeweg: { name: "Schneeweg", datei: "musik/schneeweg.ogg", sonst: "schnee" },
  wintertraum: { name: "Wintertraum", datei: "musik/wintertraum.ogg", sonst: "schnee" },
  sternenflug: { name: "Sternenflug", datei: "musik/sternenflug.ogg", sonst: "sterne" },
  tiefsee: { name: "Tiefsee", datei: "musik/tiefsee.ogg", sonst: "ozean" },
  geisterstunde: { name: "Geisterstunde", datei: "musik/geisterstunde.ogg", sonst: "geister" },
};

const OGG = !!new Audio().canPlayType('audio/ogg; codecs="vorbis"');
const Musik = (() => {
  let ac, aus, musikBus, tonBus, hall, rauschen, lied = null, laut = .7, tonLaut = .8, schritt = 0, zeit = 0, uhr = 0, quelle = null, bus = null, wunsch = null;
  const puffer = {};

  // ctx und Ziel lassen sich zum Testen austauschen
  function baue(ctx) {
    ac = ctx;
    aus = ac.createDynamicsCompressor(); aus.threshold.value = -14; aus.ratio.value = 4; aus.connect(ac.destination);
    musikBus = ac.createGain(); musikBus.gain.value = laut; musikBus.connect(aus);
    tonBus = ac.createGain(); tonBus.gain.value = tonLaut; tonBus.connect(aus);
    const n = ac.sampleRate * 2.4, ir = ac.createBuffer(2, n, ac.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 3.2 }
    hall = ac.createConvolver(); hall.buffer = ir; hall.connect(musikBus);
    rauschen = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
    const r = rauschen.getChannelData(0); for (let i = 0; i < r.length; i++) r[i] = Math.random() * 2 - 1;
  }
  const hz = m => 440 * 2 ** ((m - 69) / 12);
  function neuerBus(anteil) {
    const g = ac.createGain(), h = ac.createGain(); h.gain.value = anteil;
    g.connect(musikBus); g.connect(h).connect(hall);
    return g;
  }
  function welle(ziel, art, f, t, d, l, { an = .008, halten = 0, filter = 0, vibrato = 0 } = {}) {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = art; o.frequency.value = f;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(l, t + an);
    if (halten) g.gain.setValueAtTime(l, t + Math.max(an, halten));
    g.gain.exponentialRampToValueAtTime(.0005, t + d);
    let e = o;
    if (filter) { const b = ac.createBiquadFilter(); b.type = "lowpass"; b.frequency.setValueAtTime(filter, t); b.frequency.exponentialRampToValueAtTime(Math.max(200, filter / 4), t + d); o.connect(b); e = b }
    if (vibrato) { const v = ac.createOscillator(), vg = ac.createGain(); v.frequency.value = 5.2; vg.gain.value = f * vibrato; v.connect(vg).connect(o.frequency); v.start(t + .12); v.stop(t + d) }
    e.connect(g).connect(ziel); o.start(t); o.stop(t + d + .02);
    return o;
  }
  // Spielt Ton m zur Zeit t, d Sekunden lang
  const SPIEL = {
    zupf: (z, m, t, d, l) => { welle(z, "triangle", hz(m), t, .7, l, { an: .004 }); welle(z, "sawtooth", hz(m), t, .3, l * .22, { an: .003, filter: 2600 }) },
    glocke: (z, m, t, d, l) => { welle(z, "sine", hz(m), t, 1.6, l * .8); welle(z, "sine", hz(m) * 3.01, t, .6, l * .18); welle(z, "sine", hz(m) * 5.4, t, .2, l * .07) },
    marimba: (z, m, t, d, l) => { welle(z, "sine", hz(m), t, .55, l * 1.1, { an: .003 }); welle(z, "sine", hz(m) * 4, t, .09, l * .3, { an: .002 }) },
    floete: (z, m, t, d, l) => { welle(z, "triangle", hz(m), t, d + .18, l * .75, { an: .05, halten: d * .8, vibrato: .006 }); welle(z, "sine", hz(m) * 2, t, d + .1, l * .12, { an: .06, halten: d * .7 }) },
    chip: (z, m, t, d, l) => welle(z, "square", hz(m), t, Math.min(d, .5) + .15, l * .3, { an: .005, filter: 3800, vibrato: .003 }),
    orgel: (z, m, t, d, l) => [1, 2, 3].forEach((n, i) => welle(z, "sine", hz(m) * n, t, d + .12, l * [.55, .3, .14][i], { an: .015, halten: d * .85, vibrato: .005 })),
    klavier: (z, m, t, d, l) => [1, 2, 3, 4].forEach((n, i) => welle(z, i ? "sine" : "triangle", hz(m) * n * (1 + i * .0006), t, [2.2, 1.3, .7, .4][i], l * [.7, .24, .1, .05][i], { an: .005 })),
    epiano: (z, m, t, d, l) => { welle(z, "sine", hz(m), t, 1.5, l * .85); welle(z, "sine", hz(m) * 2.003, t, .9, l * .2); welle(z, "triangle", hz(m) * 7, t, .08, l * .06) },
    streicher: (z, m, t, d, l) => [-.004, .004].forEach(v => welle(z, "sawtooth", hz(m) * (1 + v), t, d + .6, l * .16, { an: .25, halten: d * .8, filter: 1500 })),
    harfe: (z, m, t, d, l) => { welle(z, "triangle", hz(m), t, 1.3, l * .7, { an: .004 }); welle(z, "sine", hz(m) * 2, t, .6, l * .18) },
  };
  function schlag(z, art, t, l) {
    if (art === "kick" || art === "tom") {
      const o = ac.createOscillator(), g = ac.createGain(), [von, bis, d] = art === "kick" ? [130, 45, .26] : [230, 110, .22];
      o.frequency.setValueAtTime(von, t); o.frequency.exponentialRampToValueAtTime(bis, t + .1);
      g.gain.setValueAtTime(l, t); g.gain.exponentialRampToValueAtTime(.001, t + d);
      o.connect(g).connect(z); o.start(t); o.stop(t + d); return;
    }
    const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(), [typ, f, d] = { snare: ["bandpass", 1900, .16], hat: ["highpass", 7500, .05], schelle: ["highpass", 9000, .13], rassel: ["bandpass", 5200, .07] }[art];
    s.buffer = rauschen; b.type = typ; b.frequency.value = f;
    g.gain.setValueAtTime(l, t); g.gain.exponentialRampToValueAtTime(.001, t + d);
    s.connect(b).connect(g).connect(z); s.start(t, Math.random() * .5, d + .02);
  }
  // Je 8 Achtel: x = laut, o = leise
  const DRUMS = {
    aus: {}, locker: { kick: "x...x...", snare: "..x...x.", rassel: "oxoxoxox" }, huepf: { kick: "x...x...", snare: "..o...o.", hat: "..x...x." },
    tanz: { kick: "x.x.x.x.", snare: "..x...x.", hat: ".x.x.x.x" }, sanft: { kick: "o...o...", rassel: "..o...o." }, lofi: { kick: "x..x.x..", snare: "..x...x.", hat: "oooxooox" },
    schelle: { kick: "o...o...", schelle: "x.o.x.o." }, strand: { kick: "x..x..x.", snare: "...o...x", rassel: "xoxoxoxo" }, trommel: { kick: "x...x.x.", tom: "..xo.x.x", rassel: "oxoxoxox" } };

  const stufe = c => c >= "a" && c <= "e" ? c.charCodeAt(0) - 89 : c >= "v" && c <= "z" ? c.charCodeAt(0) - 122 : +c; // a = 8. Stufe, z = 0
  const ton = (L, s) => { const i = s - 1, l = LEITER[L.leiter]; return L.grund + l[(i % 7 + 7) % 7] + 12 * Math.floor(i / 7) };
  // Ein Achtel des Liedes: Form A A B A B A, die Instrumente steigen nach und nach ein
  function spieleSchritt(L, n, t, z) {
    const achtel = 30 / L.bpm, takt = Math.floor(n / 8), teil = Math.floor(takt / 4) % 6, i = n % 8;
    const inB = teil === 2 || teil === 4, akkorde = L.akk[inB ? 1 : 0], ak = +akkorde[takt % 4], voll = teil > 0 || n >= 192;
    if (i % 2 && L.swing) t += achtel * L.swing * 2;
    const f = (inB ? L.b : L.a).replaceAll("|", ""), k = takt % 4 * 8 + i, c = f[k];
    if (/[1-9a-ev-z]/.test(c)) {
      let d = 1; while (f[k + d] === "-") d++;
      const instr = inB || teil === 5 ? L.zwei : L.lead, m = ton(L, stufe(c));
      SPIEL[instr](z, m, t, d * achtel, .2);
      if (teil === 3) SPIEL[L.zwei](z, m + 12, t, d * achtel, .06); // Echo in der Oktave
    }
    // Begleitung: gebrochener Akkord, darunter Fläche und Bass
    const st = [ak, ak + 2, ak + 4].concat(L.sept ? ak + 6 : ak + 7), muster = [0, 2, 1, 3, 2, 1, 3, 2][i];
    if (L.begl === "epiano") { if (i === 0 || i === 3) st.slice(0, L.sept ? 4 : 3).forEach((s, j) => SPIEL.epiano(z, ton(L, s) - 12, t + j * .012, achtel * 3, i ? .045 : .075)) }
    else if (voll || i % 2 === 0) SPIEL[L.begl](z, ton(L, st[muster]) - 12, t, achtel, .07);
    if (i === 0) st.slice(0, 3).forEach(s => SPIEL.streicher(z, ton(L, s) - 12, t, achtel * 7, teil === 0 && n < 192 ? .12 : .2));
    if (voll && (i === 0 || i === 4 || (i === 6 && L.bpm > 100))) welle(z, "triangle", hz(ton(L, i === 4 ? ak + 4 : ak) - 24), t, achtel * 1.9, .26, { an: .01, halten: achtel, filter: 700 });
    if (voll) for (const [art, m] of Object.entries(DRUMS[L.drum])) if (m[i] !== ".") schlag(z, art, t, { kick: .5, tom: .26, snare: .13, hat: .05, schelle: .07, rassel: .045 }[art] * (m[i] === "o" ? .5 : 1));
  }

  function stopp() {
    clearInterval(uhr); uhr = 0;
    if (!bus) return;
    const alt = bus, q = quelle; bus = quelle = null;
    alt.gain.setTargetAtTime(0, ac.currentTime, .25); // weich ausblenden
    setTimeout(() => { q?.stop(); alt.disconnect() }, 1500);
  }
  function plane() {
    const L = LIEDER[lied];
    if (ac.state !== "running") return;
    if (zeit < ac.currentTime) zeit = ac.currentTime + .05; // nach einer Pause nicht alles nachholen
    while (zeit < ac.currentTime + .35) { if (laut > 0) spieleSchritt(L, schritt, zeit, bus); schritt++; zeit += 30 / L.bpm }
  }
  function eigenes(k) { lied = k; schritt = 0; zeit = ac.currentTime + .25; bus = neuerBus(LIEDER[k].hall ?? .18); uhr = setInterval(plane, 90) }
  async function stueck(k) {
    lied = k;
    try {
      const hol = u => fetch(u).then(r => { if (!r.ok) throw Error(r.status); return r.arrayBuffer() }).then(b => new OfflineAudioContext(2, 1, 32000).decodeAudioData(b)); // 32 kHz spart auf kleinen Handys Speicher
      puffer[k] ??= (OGG ? hol(STUECKE[k].datei) : Promise.reject()).catch(() => hol(STUECKE[k].datei.replace(/ogg$/, "mp3"))); // ältere iPhones kennen kein Ogg
      const b = await puffer[k];
      if (lied !== k || bus) return;
      bus = ac.createGain(); bus.gain.value = STUECKE[k].laut ?? .8; bus.connect(musikBus);
      quelle = ac.createBufferSource(); quelle.buffer = b; quelle.loop = true; quelle.connect(bus); quelle.start();
      for (const a of Object.keys(puffer)) if (a !== k) delete puffer[a]; // nur ein Stück im Speicher halten
    } catch { delete puffer[k]; if (lied === k && !bus) eigenes(STUECKE[k].sonst) }
  }
  return {
    start() { const A = window.AudioContext || window.webkitAudioContext; if (!ac && A) { baue(new A()); if (wunsch) this.lied(...wunsch) } },
    lied(k, ersatz = "sonne") {
      wunsch = [k, ersatz];
      if (!ac || k === lied) return;
      stopp(); if (!STUECKE[k] && !LIEDER[k]) k = ersatz;
      STUECKE[k] ? stueck(k) : eigenes(k);
    },
    laut(m, t) { laut = m; tonLaut = t; if (ac) { musikBus.gain.setTargetAtTime(m, ac.currentTime, .05); tonBus.gain.setTargetAtTime(t, ac.currentTime, .05) } },
    pause() { ac?.suspend() }, weiter() { ac?.resume() },
    // Kurze Klänge, passend zur Tonleiter des laufenden Liedes
    klang(art) {
      if (!ac || !tonLaut) return;
      const L = LIEDER[lied] ?? LIEDER[STUECKE[lied]?.sonst] ?? LIEDER.sonne, t = ac.currentTime, s = (st, d, l = .2, i = "marimba", v = 0) => SPIEL[i](tonBus, ton(L, st) + 12, t + d, .2, l, v);
      ({ nimm: () => s(3, 0, .14), leg: () => { s(1, 0, .14); s(5, .07, .16) }, fach: () => [1, 3, 5, 8].forEach((x, i) => s(x, i * .07, .2, "glocke")),
        sieg: () => { [1, 3, 5, 8, 5, 8, 10].forEach((x, i) => s(x, i * .11, .22, "glocke")); [1, 3, 5].forEach(x => s(x, .8, .12, "klavier")) },
        tipp: () => { s(8, 0, .12, "glocke"); s(10, .08, .12, "glocke") }, geschenk: () => [5, 8, 10, 12].forEach((x, i) => s(x, i * .09, .16, "glocke")),
        kicher: () => { s(8, 0, .13, "glocke"); s(10, .07, .13, "glocke"); s(9, .14, .1, "glocke") },
        wirbel: () => { for (let i = 0; i < 12; i++) s(1 + [0, 2, 4, 7, 4, 2][i % 6] + (i > 5 ? 3 : 0), i * .075, .13, "zupf") },
        aus: () => [5, 4, 3, 1].forEach((x, i) => SPIEL.klavier(tonBus, ton(L, x) - 7, t + i * .2, .3, .22)),
        bumm: () => { schlag(tonBus, "kick", t, .9); schlag(tonBus, "snare", t, .5); schlag(tonBus, "tom", t + .06, .6) } })[art]?.();
    },
    laeuft: () => [lied, !!quelle],
    // Für Tests: rendert ein Lied ohne Lautsprecher
    async probe(k, sek = 20) {
      const o = new OfflineAudioContext(2, 24000 * sek, 24000), alt = [ac, aus, musikBus, tonBus, hall, rauschen];
      baue(o); const L = LIEDER[k], z = neuerBus(L.hall ?? .18);
      for (let n = 0, t = .05; t < sek - 1; n++, t += 30 / L.bpm) spieleSchritt(L, n, t, z);
      const b = await o.startRendering(); [ac, aus, musikBus, tonBus, hall, rauschen] = alt;
      return b;
    },
  };
})();
