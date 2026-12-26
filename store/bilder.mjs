// Macht die Bilder für die Store-Seite: node build.js test && node store/bilder.mjs
import { createRequire } from "node:module";
import { createServer } from "node:http";
import { readFileSync } from "node:fs";
const { chromium } = createRequire(import.meta.url)("playwright");
const ART = { js: "text/javascript", css: "text/css", html: "text/html" };
const srv = createServer((q, a) => { const d = q.url === "/" ? "/index.html" : q.url; try { const x = d === "/nativ.js" ? "" : readFileSync("www" + d); a.setHeader("content-type", ART[d.split(".").pop()] ?? "font/woff2"); a.end(x) } catch { a.statusCode = 404; a.end() } }).listen(0);
const url = `http://localhost:${srv.address().port}/`, b = await chromium.launch();
const TITEL = { de: ["Dein eigenes Zuhause", "Sortiere süße Tiere", "Style deine Figur", "20 gemalte Welten", "Sammle alle Sticker", "Täglich neue Aufgaben"], en: ["Your own cosy home", "Sort cute animals", "Dress up your avatar", "20 painted worlds", "Collect every sticker", "New tasks every day"] };
const ZIMMER = [["fenster", 75, 140], ["kerzen", 190, 62], ["uhr", 300, 100], ["bild", 185, 150], ["kamin", 290, 345], ["regal", 165, 335], ["bett", 90, 385], ["teppich", 205, 450], ["ich", 205, 456], ["🐰", 310, 470], ["🦊", 50, 478]];
const SZENEN = [
  zimmer => { raum = zimmer; bearbeite(null); zeigSeite(1, true) },
  () => { level = 4; mische(); zeigSeite(0, true) },
  () => { avatar = { ...avatar, kopf: "frosch" }; sKat = "kopf"; bearbeite("stil"); zeigSeite(1, true) },
  () => { bearbeite(null); level = 42; mische(); zeigSeite(0, true) },
  () => { $("albumauf").click() },
  () => { $("album").close(); level = 12; zaehle("siege", 3); zaehle("faecher", 9); zaehle("sterne", 5); zaehle("ohne", 1); zeigSeite(1, true); $("aufgabenauf").click() }];
for (const sprache of ["de", "en"]) {
  const c = await b.newContext({ viewport: { width: 390, height: 730 }, deviceScaleFactor: 2.2, locale: sprache, reducedMotion: "reduce" }), p = await c.newPage();
  await p.addInitScript(() => { const d = new Date(); localStorage.profil = 1; localStorage.gewischt = 1; localStorage.tag = `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; localStorage.name = "Mia" });
  await p.goto(url); await p.click("#los");
  await p.evaluate(() => { muenzen = 480; for (const k in MOEBEL) moebel.add(k); for (const z of ALLE.slice(0, 27)) sticker.add(z); level = 12; sterneGesamt = 31; tueten = 2; besitz.add("kopf:frosch"); $("tag").open && $("tag").close(); zeig() });
  const f = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const [i, s] of SZENEN.entries()) {
    await p.evaluate(s, ZIMMER); await p.waitForTimeout(350);
    await p.evaluate(() => $("ansage").classList.remove("an")); const bild = (await p.screenshot()).toString("base64");
    await f.setContent(`<style>@font-face{font-family:T;src:url(data:font/woff2;base64,${titelschrift()})}body{margin:0;height:1920px;background:linear-gradient(#fbe9d6,${["#f4b9aa", "#b7cf9c", "#c9b0db", "#a6cbdb", "#f3d58c", "#eeb0a8"][i]});text-align:center;overflow:hidden}h1{margin:64px 20px 44px;font:800 84px/1.08 T;color:#6b4032}img{width:836px;border:12px solid #6b4032;border-radius:64px;box-shadow:0 24px 60px #6b403266}</style><h1>${TITEL[sprache][i]}</h1><img src="data:image/png;base64,${bild}">`);
    await f.evaluate(() => document.fonts.ready); await f.screenshot({ path: `store/${sprache}-${i + 1}.png` });
  }
  await c.close(); await f.close();
}
// Großes Titelbild, 1024 x 500
const g = await b.newPage({ viewport: { width: 1024, height: 500 } }); await g.goto(url); await g.waitForTimeout(300);
await g.evaluate(() => { const logo = $("logo").innerHTML.replace('viewBox="0 0 400 372"', 'viewBox="30 0 350 186" width="560"').replace(/<g transform="translate\(70 290[^]*$/, "</svg>");
  document.body.innerHTML = `<div id="szene" style="z-index:0;inset:0"></div><div style="position:absolute;z-index:1;left:232px;top:8px">${logo}</div>`; male(1); document.querySelectorAll(".luft").forEach(e => e.remove()) });
await g.waitForTimeout(300); await g.screenshot({ path: "store/titelbild-1024x500.png" });
await b.close(); srv.close();
function titelschrift() { return readFileSync("node_modules/@fontsource/bricolage-grotesque/files/bricolage-grotesque-latin-800-normal.woff2").toString("base64") }
