// Spielt die gebaute App (www/) mit Sicherheitsregeln im echten Browser durch
import { test, before, after } from "node:test";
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
    try { a.setHeader("content-type", p.endsWith("js") ? "text/javascript" : p.endsWith("html") ? "text/html" : "font/woff2"); a.end(readFileSync("www" + p)) } catch { a.statusCode = 404; a.end() }
  }).listen(0);
  url = `http://localhost:${srv.address().port}/`; b = await chromium.launch();
});
after(async () => { await b.close(); srv.close() });
async function start(nativ) {
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, locale: "de-DE" }), p = await c.newPage(), fehler = [];
  p.on("pageerror", e => fehler.push(e.message)); p.on("console", m => m.type() === "error" && !/favicon/.test(m.text() + m.location().url) && fehler.push(m.text()));
  if (nativ) await p.addInitScript(nativ);
  await p.goto(url); await p.click("#los");
  return { p, fehler };
}
const NATIV = `window.CozyNativ={werbefrei:false,preis:"1,99 €",wahlNoetig:true,r:"belohnt",beiAenderung(f){this.f=f;f()},async video(){return this.r},
  async kaufe(){this.werbefrei=true;this.f();return "gekauft"},async wiederherstellen(){return false},async werbewahl(){}}`;
async function gewinne(p) {
  for (let i = 0; i < 150 && await p.locator("#weiter").isHidden(); i++) {
    await p.click("#hilfe"); await p.locator(".fach").nth(await p.evaluate(() => tippZug[1])).click();
  }
  assert.ok(await p.locator("#weiter").isVisible());
}
const level = p => p.evaluate(() => level);
async function drei(p) { for (let i = 0; i < 3; i++) { await gewinne(p); await p.click("#weiter") } }

test("3 Level frei, dann Sperre, Video gibt 3 weitere", async () => {
  const { p, fehler } = await start(NATIV);
  await drei(p); assert.equal(await level(p), 3); assert.ok(await p.locator("#laden").isVisible());
  for (const [r, l] of [["abbruch", 3], ["offline", 3]]) {
    await p.evaluate(r => { CozyNativ.r = r }, r); await p.click("#video"); assert.equal(await level(p), l); assert.notEqual(await p.innerText("#lmeldung"), "");
  }
  await p.click("#lzu"); await p.reload(); await p.click("#los"); await p.click("#weiter"); // Neustart umgeht die Sperre nicht
  assert.equal(await level(p), 3); await p.click("#video"); assert.equal(await level(p), 4); assert.equal(await p.evaluate(() => frei), 3);
  await drei(p); assert.equal(await level(p), 6);
  await p.evaluate(() => { CozyNativ.r = "keins" }); await p.click("#video"); assert.equal(await level(p), 7); assert.equal(await p.evaluate(() => frei), 1);
  assert.deepEqual(fehler, []);
});
test("No Ads: kaufen, Sperre verschwindet, alle Level offen", async () => {
  const { p, fehler } = await start(NATIV);
  await drei(p); await p.click("#kauf"); await p.click("#lzu"); await p.waitForFunction(() => level === 4, null, { timeout: 3000 }); // "close" kommt kurz verzögert
 
  await drei(p); await gewinne(p); await p.click("#weiter"); assert.equal(await level(p), 8);
  assert.equal(await p.innerText("#shop small"), "werbefrei"); assert.deepEqual(fehler, []);
});
test("Browser-Vorschau verkauft nichts", async () => {
  const { p, fehler } = await start();
  await p.click("#shop"); await p.click("#kauf"); assert.match(await p.innerText("#lmeldung"), /Vorschau/); assert.equal(await p.evaluate(() => werbefrei()), false);
  assert.deepEqual(fehler, []);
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
  const { p, fehler } = await start(`localStorage.stand='{"level":1,"f":[[99]],"alt":5}';localStorage.frei="999";localStorage.wlevel="abc"`);
  assert.equal(await p.evaluate(() => frei), 3); assert.equal(await level(p), 1); assert.deepEqual(fehler, []);
});
test("kein Überlauf auf kleinen Handys in allen Sprachen", async () => {
  const { p } = await start(NATIV);
  await p.setViewportSize({ width: 320, height: 640 });
  for (const l of ["de", "pl", "en", "fr"]) {
    await p.evaluate(l => { lang = l; zeig(); oeffneLaden(true) }, l);
    assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth && $("laden").scrollWidth <= $("laden").clientWidth + 1), l);
  }
});
test("Datenschutz, Impressum und Nutzungsbedingungen sind erreichbar", async () => {
  const { p, fehler } = await start(NATIV);
  for (const id of ["datenschutz", "impressum", "nutzung"]) {
    await p.click("#zahn"); await p.click("#" + id); await p.waitForURL("**/" + id + ".html");
    assert.ok(await p.locator("h1").isVisible()); await p.click("text=Zurück zum Spiel"); await p.click("#los");
  }
  assert.deepEqual(fehler, []);
});
