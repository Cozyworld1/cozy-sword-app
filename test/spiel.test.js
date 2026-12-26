// Spielt die gebaute App (www/) mit Sicherheitsregeln im echten Browser durch
import { test as t, describe, before, after } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
let b, srv, url;
before(async () => {
  srv = createServer((q, a) => {
    const p = q.url === "/" ? "/index.html" : q.url;
    if (p === "/nativ.js") return a.setHeader("content-type", "text/javascript"), a.end("");
    try { a.setHeader("content-type", p.endsWith("js") ? "text/javascript" : p.endsWith("html") ? "text/html" : p.endsWith("css") ? "text/css" : "font/woff2"); a.end(readFileSync("www" + p)) } catch { a.statusCode = 404; a.end() }
  }).listen(0);
  url = `http://localhost:${srv.address().port}/`; b = await chromium.launch();
});
after(async () => { await b.close(); srv.close() });

// neu = true: allererster Start mit Avatar-Fenster und Tagesgeschenk
async function start(nativ, { neu = false, bewegt = false, breite = 390, vorher = "" } = {}) {
  const c = await b.newContext({ viewport: { width: breite, height: breite === 390 ? 844 : 640 }, locale: "de-DE", reducedMotion: bewegt ? "no-preference" : "reduce" }), p = await c.newPage(), fehler = [];
  p.setDefaultTimeout(8000);
  p.on("pageerror", e => fehler.push(e.message)); p.on("console", m => m.type() === "error" && !/favicon/.test(m.text() + m.location().url) && fehler.push(m.text()));
  if (!neu) await p.addInitScript(() => { const d = new Date(); localStorage.profil ??= "1"; localStorage.tag ??= `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`; localStorage.tipps ??= "900" });
  await p.addInitScript(vorher + ";" + (nativ ?? ""));
  await p.goto(url); await p.click("#los", { force: bewegt });
  if (!neu) await p.evaluate(() => { if ($("tag").open) $("tholen").click() });
  return { p, c, fehler };
}
const NATIV = `window.CozyNativ={werbefrei:false,preis:"1,99 €",preise:{muenzen_200:"1,99 €"},wahlNoetig:true,r:"belohnt",beiAenderung(f){this.f=f;f()},beiMuenzen(f){this.m=f},async video(){return this.r},
  async kaufe(){this.werbefrei=true;this.f();return "gekauft"},async kaufeMuenzen(){this.m(200);return "gekauft"},async wiederherstellen(){return false},async werbewahl(){}}`;
// Löst das Level mit den Tipps des Spiels
async function gewinne(p) {
  const ok = await p.evaluate(async () => {
    for (let i = 0; i < 250 && !fertig(f); i++) { $("hilfe").click(); if (!tippZug) return "kein Tipp: " + ende(); const [von, nach] = tippZug; wahl = null; tippe(von); tippe(nach); if (ende() && !fertig(f)) return "verloren: " + ende() }
    return fertig(f);
  });
  assert.equal(ok, true); await p.locator("#weiter").waitFor();
}
const wert = (p, a) => p.evaluate(a), level = p => wert(p, "level");
async function drei(p) { for (let i = 0; i < 3; i++) { await gewinne(p); await p.click("#weiter") } }

describe("Spiel", { concurrency: 4 }, () => {
const test = t;
test("3 Level frei, dann Sperre, Video gibt 3 weitere", async () => {
  const { p, fehler } = await start(NATIV);
  await drei(p); assert.equal(await level(p), 3); assert.ok(await p.locator("#laden").isVisible());
  for (const r of ["abbruch", "offline"]) {
    await wert(p, `CozyNativ.r="${r}"`); await p.click("#video"); assert.equal(await level(p), 3); assert.notEqual(await p.innerText("#lmeldung"), "");
  }
  await p.click("#lzu"); await p.reload(); await p.click("#los"); await p.click("#weiter"); // Neustart umgeht die Sperre nicht
  assert.equal(await level(p), 3); await p.click("#video"); await p.waitForFunction(() => level===4); assert.equal(await wert(p, "frei"), 3);
  await drei(p); assert.equal(await level(p), 6);
  await wert(p, 'CozyNativ.r="keins"'); await p.click("#video"); await p.waitForFunction(() => level===7); assert.equal(await wert(p, "frei"), 1);
  assert.deepEqual(fehler, []);
});
test("No Ads: kaufen, Sperre verschwindet, alle Level offen", async () => {
  const { p, fehler } = await start(NATIV);
  await drei(p); await p.click("#kauf"); await p.click("#lzu"); await p.waitForFunction(() => level===4);
  await drei(p); await gewinne(p); await p.click("#weiter"); assert.equal(await level(p), 8);
  assert.equal(await p.innerText("#shop small"), "werbefrei"); assert.deepEqual(fehler, []);
});
test("Browser-Vorschau verkauft nichts, auch keine Münzen", async () => {
  const { p, fehler } = await start();
  await p.click("#shop"); await p.click("#kauf"); assert.match(await p.innerText("#lmeldung"), /Vorschau/); assert.equal(await wert(p, "werbefrei()"), false); await p.click("#lzu");
  await p.click("#boerse"); await p.locator("#mreiter button").nth(2).click(); await p.locator(".paket").nth(1).click();
  assert.match(await p.innerText("#mmeldung"), /Vorschau/); assert.equal(await wert(p, "muenzen"), 50); assert.deepEqual(fehler, []);
});
test("Alle freien Lieder laden, fehlende werden ersetzt", async () => {
  const { p, fehler } = await start(NATIV);
  const lauf = async k => { await p.evaluate(k => Musik.lied(k), k); await p.waitForFunction(k => { const [l, d] = Musik.laeuft(); return d ? l === k : l === STUECKE[k].sonst }, k, { timeout: 15000 }); return p.evaluate(() => Musik.laeuft()) };
  for (const k of await wert(p, "Object.keys(STUECKE)")) assert.deepEqual(await lauf(k), [k, true]);
  assert.deepEqual(fehler, []); assert.equal(await wert(p, "WELTEN.every(w => STUECKE[w.lied] || LIEDER[w.lied])"), true);
  await wert(p, 'STUECKE.morgensonne.datei="musik/fehlt.ogg"'); assert.deepEqual(await lauf("morgensonne"), ["sonne", false]);
});
test("Schnelles Tippen beim Laden friert nichts ein", async () => {
  const { p, c, fehler } = await start(NATIV);
  await c.route("**/profil.js", async r => { await new Promise(f => setTimeout(f, 600)); await r.continue() });
  p.reload({ waitUntil: "commit" }); await p.waitForFunction(() => typeof zeig === "function" && $("los") && !$("los").hidden && typeof KATS === "undefined"); await p.evaluate(() => $("los").click());
  await p.click("#los"); await p.click("#zahn"); assert.ok(await p.locator("#menue").isVisible()); assert.deepEqual(fehler, []);
});
test("Zuhause: kaufen, ziehen, wegräumen, bleibt gespeichert", async () => {
  const { p, fehler } = await start(NATIV, { vorher: 'localStorage.muenzen??="100"' });
  await p.click("#heimauf"); const nr = id => p.evaluate(id => Object.keys(MOEBEL).sort((a, b) => MOEBEL[a][1] - MOEBEL[b][1]).indexOf(id), id);
  await p.locator("#hliste button").nth(await nr("kamin")).click(); await p.click("#hkauf"); assert.match(await p.innerText("#hmeldung"), /500/); assert.equal(await wert(p, "muenzen"), 100);
  await p.locator("#hliste button").nth(await nr("fenster")).click(); await p.click("#hkauf"); assert.equal(await wert(p, "muenzen"), 40);
  await p.evaluate(() => { $("heim").scrollTop = 0 }); const k = await p.locator('.ding[data-id="bild"]').boundingBox();
  await p.mouse.move(k.x + k.width / 2, k.y + k.height / 2); await p.mouse.down(); await p.mouse.move(k.x - 60, k.y + 300, { steps: 4 }); await p.mouse.up();
  const [, x, y] = await wert(p, 'raum.find(r=>r[0]==="bild")'); assert.ok(x < 230 && y === 225, x + " " + y); // Wandsachen bleiben an der Wand
  await p.click("#hweg"); await p.reload(); await p.click("#los"); assert.equal(await wert(p, 'raum.some(r=>r[0]==="bild")'), false); assert.equal(await wert(p, 'raum.some(r=>r[0]==="fenster")+""+muenzen'), "true40"); assert.deepEqual(fehler, []);
});
test("Album: Tüten nur durchs Spielen, Seite voll gibt Münzen, Doppelte auch", async () => {
  const { p, fehler } = await start(NATIV, { vorher: 'localStorage.tueten??="60"' });
  assert.equal(await wert(p, "ALLE.length === new Set(ALLE).size && ALLE.every(z => TIERE[z]) && Object.keys(TIERE).every(z => ALLE.includes(z))"), true);
  await p.click("#albumauf"); await p.click("#bauf"); await p.click("#uok"); assert.equal(await wert(p, "sticker.size + ' ' + tueten"), "1 59");
  const r = await p.evaluate(() => { Math.random = () => .5; const vor = muenzen; for (const z of SEITEN[5]) sticker.add(z); for (const z of ALLE) sticker.add(z); sticker.delete("😺"); return vor });
  await p.click("#bauf"); await p.click("#uok"); assert.equal(await wert(p, "muenzen"), r + 100); await p.click("#bauf"); await p.click("#uok"); assert.equal(await wert(p, "muenzen"), r + 105);
  await wert(p, "tueten=0;zeigAlbum()"); assert.ok(await p.locator("#bauf").isDisabled()); assert.deepEqual(fehler, []);
});
test("Aufgaben: Lohn nur einmal, alle drei geben eine Tüte, morgen neu", async () => {
  const { p, fehler } = await start(NATIV);
  await drei(p); await p.click("#lzu"); await p.locator("#weiter").waitFor(); await wert(p, "$('ergebnis').close();AUFGABEN.forEach(([a,n])=>zaehle(a,n));zeig()"); assert.equal(await wert(p, "siegeGesamt+' '+tueten"), "3 2");
  const vor = await wert(p, "muenzen"); await wert(p, "$('aufgabenauf').click()"); for (let i = 0; i < 3; i++) await p.locator("#aliste button").nth(i).click();
  assert.equal(await wert(p, "muenzen"), vor + 45); assert.equal(await wert(p, "tueten"), 3); assert.equal(await p.locator("#aliste button:enabled").count(), 0);
  assert.equal(await wert(p, "heute.tag='2020-1-1';offeneLoehne()+''+heute.geholt.length"), "00"); assert.deepEqual(fehler, []);
});
test("läuft flüssig: nichts bewegt sich dauerhaft innerhalb eines Bildes, Tiere reagieren aufs Antippen", async () => {
  const { p, fehler } = await start(NATIV, { bewegt: true });
  await wert(p, "raum.push(['aquarium',90,330],['kamin',250,300])");
  for (const auf of ["1", "$('heimauf').click()", "$('heim').close();oeffneProfil(1)", "$('profil').close();level=80;mische()"]) {
    await wert(p, auf);
    assert.equal(await wert(p, "document.getAnimations().filter(a=>a.effect.getTiming().iterations===Infinity&&a.effect.target.ownerSVGElement).length"), 0, auf);
  }
  assert.ok(await wert(p, "document.querySelectorAll('#szene svg.wipp').length") >= 3);
  const r = await wert(p, "(()=>{const r=document.querySelector('#szene .unten .wipp .wipp').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]})()");
  await p.mouse.click(...r); assert.ok(await wert(p, "document.querySelectorAll('.funke').length") > 0); assert.deepEqual(fehler, []);
});
test("fremder Code wird gesperrt", async () => {
  const { p } = await start();
  const r = await p.evaluate(async () => {
    const s = document.createElement("script"); s.textContent = "window.boese=1"; document.body.append(s);
    const d = document.createElement("div"); d.innerHTML = "<img src=x onerror='window.boese=2'>"; document.body.append(d);
    let netz = "offen"; try { await fetch("https://example.com") } catch { netz = "zu" }
    await new Promise(r => setTimeout(r, 200)); return [window.boese, netz];
  });
  assert.deepEqual(r, [undefined, "zu"]);
});
test("kaputter Spielstand stürzt nicht ab", async () => {
  const { p, fehler } = await start("", { vorher: `localStorage.stand='{"level":1,"f":[[99]],"alt":5}';localStorage.frei="999";localStorage.wlevel="abc";localStorage.muenzen="-5";localStorage.besitz="{";localStorage.raum='[["<img>",1,2],["kamin",5,5],7]';localStorage.heute="5";localStorage.sticker='{"a":1}';localStorage.avatar='{"haut":"<img>","kopf":"krone","frisur":{}}'` });
  assert.equal(await wert(p, "frei"), 3); assert.equal(await level(p), 1); assert.ok(await wert(p, "muenzen") >= 0);
  assert.equal(await wert(p, "avatar.kopf"), "schleife", "nicht freigeschaltet"); assert.equal(await wert(p, "avatar.haut"), "h2"); assert.deepEqual(fehler, []);
});
test("Neuer Spieler: Avatar, Name, Geschenk, dann Level 1", async () => {
  const { p, fehler } = await start("", { neu: true });
  await p.fill("#pname", "<b>x"); assert.notEqual(await p.innerText("#pmeldung"), ""); assert.equal(await wert(p, "name"), "");
  await p.fill("#pname", "Mia 20"); await p.locator("#ptyp button").nth(1).click(); assert.equal(await wert(p, "avatar.typ"), "m");
  await p.locator("#preiter button").nth(2).click(); assert.match(await p.innerText("#rliste"), /Mia 20/);
  await p.click("#pfertig"); await p.click("#tholen"); assert.equal(await wert(p, "tipps"), 6);
  await p.reload(); await p.click("#los"); assert.equal(await wert(p, "name + avatar.typ"), "Mia 20m"); assert.equal(await p.locator("dialog[open]").count(), 0); assert.deepEqual(fehler, []);
});
test("Avatar: gesperrte Sachen nur Anprobe, Kauf mit Münzen, Freischaltung nach Level", async () => {
  const { p, fehler } = await start("", { vorher: 'localStorage.muenzen??="300"' });
  await wert(p, 'sKat="kopf";oeffneProfil(1)'); const nr = id => wert(p, `DINGE.kopf.findIndex(d=>d[0]==="${id}")`);
  await p.locator("#sliste button").nth(await nr("frosch")).click(); assert.equal(await wert(p, "avatar.kopf"), "schleife");
  await p.click("#pkauf"); assert.match(await p.innerText("#pmeldung"), /80/); assert.equal(await wert(p, "muenzen"), 300);
  await wert(p, "gibMuenzen(100);zeigProfil()"); await p.click("#pkauf"); assert.equal(await wert(p, "avatar.kopf + muenzen"), "frosch20");
  assert.equal(await wert(p, 'hat("kopf", ding("kopf","katzenohren"))'), false); await wert(p, "level=50"); assert.equal(await wert(p, 'hat("kopf", ding("kopf","katzenohren"))'), true);
  await p.reload(); await p.click("#los"); assert.equal(await wert(p, "avatar.kopf + muenzen"), "frosch20"); assert.deepEqual(fehler, []);
});
test("Natürliche Hautfarben sind alle kostenlos", async () => {
  const { p } = await start(); assert.equal(await wert(p, 'DINGE.haut.filter(d=>/^h\\d/.test(d[0])).every(d=>hat("haut",d))'), true);
  assert.equal(await wert(p, "Object.values(DINGE).flat().every(d => d[1].split('|').length===4 && (d[3]===0 || d[4]>0))"), true);
});
test("Münzen: Lohn pro Level, Video und Paket", async () => {
  const { p, fehler } = await start(NATIV);
  await gewinne(p); const nach = await wert(p, "muenzen"); assert.ok(nach >= 57 && nach <= 61, "" + nach); await p.click("#weiter");
  await p.click("#boerse"); await p.locator("#mreiter button").nth(2).click();
  await p.locator(".paket").nth(0).click(); await p.waitForFunction(n => muenzen === n + 15, nach);
  await wert(p, 'CozyNativ.r="keins"'); await p.locator(".paket").nth(0).click(); await p.waitForTimeout(100); assert.equal(await wert(p, "muenzen"), nach + 15);
  await p.locator(".paket").nth(1).click(); await p.waitForFunction(n => muenzen === n + 215, nach); assert.ok(await p.locator(".paket").nth(2).isDisabled(), "ohne Preis von Google kein Kauf");
  assert.deepEqual(fehler, []);
});
test("Verlieren: Züge aus, Rettung einmal, danach Serie weg", async () => {
  const { p, fehler } = await start(NATIV, { vorher: 'localStorage.serie??="4"' });
  await wert(p, `level=[...Array(60).keys()].slice(4).find(l=>levelArt(l)==="zuege");mische();zuege=maxZuege();sichere();zeig();pruefeEnde(0)`);
  await p.locator("#rettung").waitFor(); assert.ok(await p.locator("#weiter").isHidden()); await p.click("#rettung"); await p.waitForFunction(() => extra===5); assert.equal(await wert(p, "serie"), 4);
  await wert(p, "zuege=maxZuege();sichere();zeig();pruefeEnde(0)"); await p.locator("#versuch").waitFor(); assert.ok(await p.locator("#rettung").isHidden());
  await p.click("#versuch"); assert.equal(await wert(p, "serie+zuege"), 0); assert.deepEqual(fehler, []);
});
test("Mischen mit Animation: neues Brett, danach wieder spielbar", async () => {
  const { p, fehler } = await start(NATIV, { bewegt: true });
  const alt = await wert(p, "JSON.stringify(f)"); await p.click("#neu"); await p.waitForFunction(() => tanzt); assert.equal(await p.locator(".helfer svg").count(), 1);
  await p.waitForFunction(() => !tanzt); assert.notEqual(await wert(p, "JSON.stringify(f)"), alt); await p.click("#hilfe"); assert.ok(await wert(p, "tippZug")); await p.waitForTimeout(1500); assert.equal(await p.locator(".helfer").count(), 0);
  await gewinne(p); assert.deepEqual(fehler, []);
});
for (const teil of [0, 1, 2, 3]) test(`Level ${teil}, ${teil + 4}, … bis 60 und weit darüber sind lösbar`, async () => {
  const { p, fehler } = await start(NATIV.replace("werbefrei:false", "werbefrei:true"));
  const r = await p.evaluate(async teil => {
    const aus = []; let langsam = 0;
    for (const l of [...Array(60).keys()].map(x => x + 1).concat(99, 250, 1000, 5000)) {
      if (l % 4 !== teil) continue;
      level = l; let t = performance.now(); mische(); langsam = Math.max(langsam, performance.now() - t); await new Promise(r => setTimeout(r));
      for (let i = 0; i < 250 && !fertig(f) && !ende(); i++) { tipps = 9; $("hilfe").click(); if (!tippZug) break; const [a, b] = tippZug; wahl = null; tippe(a); tippe(b) }
      if (!fertig(f)) aus.push(l + " " + regel.art + " " + ende()); document.querySelectorAll("dialog[open]").forEach(d => d.close());
    }
    return { aus, langsam: Math.round(langsam) };
  }, teil);
  assert.deepEqual(r.aus, []); assert.ok(r.langsam < 2500, "Mischen dauert " + r.langsam + " ms"); assert.deepEqual(fehler, []);
});
test("kein Überlauf auf kleinen Handys in allen Sprachen", async () => {
  const { p } = await start(NATIV, { breite: 320 });
  const eng = await p.evaluate(async () => {
    const aus = [], prf = wo => { if (document.documentElement.scrollWidth > innerWidth) aus.push(wo + " Seite"); for (const d of document.querySelectorAll("dialog[open]")) { if (d.scrollWidth > d.clientWidth + 1) aus.push(wo + " " + d.id); for (const e of d.querySelectorAll(".knopf,.sache,.welt")) if (e.scrollWidth > e.clientWidth + 1) aus.push(wo + " " + d.id + ": " + e.textContent) }
      for (const e of document.querySelectorAll("header .knopf,#knoepfe b,#extras b")) if (e.scrollWidth > e.clientWidth + 1) aus.push(wo + " Knopf: " + e.textContent) };
    for (const l of SPRACHEN) {
      lang = l; muenzen = 12345; level = 100; mische(); prf(l); oeffneLaden("tipp"); prf(l); $("laden").close(); $("info").click(); prf(l); $("welten").close();
      for (let i = 0; i < 3; i++) { mTab = i; mWahl = null; zeigMarkt(); if (!$("markt").open) $("markt").showModal(); prf(l + i) } $("markt").close();
      for (const k of KATS) { sKat = k; oeffneProfil(1); prf(l + k) } for (const z of ALLE) sticker.add(z); for (const [a, d] of [["heimauf", "heim"], ["albumauf", "album"], ["aufgabenauf", "aufgaben"]]) { $(a).click(); prf(l); $(d).close() } oeffneProfil(0); prf(l); oeffneProfil(2); prf(l); $("profil").close();
      zeigErgebnis?.("");
    }
    return aus;
  });
  assert.deepEqual(eng, []);
});
test("Datenschutz, Impressum und Nutzungsbedingungen sind erreichbar", async () => {
  const { p, fehler } = await start(NATIV);
  for (const id of ["datenschutz", "impressum", "nutzung"]) {
    await p.click("#zahn"); await p.click("#" + id); await p.waitForURL("**/" + id + ".html");
    assert.ok(await p.locator("h1").isVisible()); await p.click("text=Zurück zum Spiel"); await p.click("#los");
  }
  assert.deepEqual(fehler, []);
});
});
