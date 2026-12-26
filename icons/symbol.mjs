// Zeichnet das App-Symbol in allen Android-Größen: node icons/symbol.mjs
import { createRequire } from "node:module";
import { mkdirSync, readFileSync } from "node:fs";
const { chromium } = createRequire(import.meta.url)("playwright");
const katze = `<g transform="translate(54 59) scale(.66)">${new Function(readFileSync("tiere.js", "utf8") + ";return kopfTier(SCHLAF)")()}</g>`;
const grund = `<defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="#f9dcc4"/><stop offset="1" stop-color="#eeb0a0"/></linearGradient></defs>`;
const b = await chromium.launch(), p = await b.newPage();
async function bild(datei, px, inhalt, box = "0 0 108 108") {
  await p.setViewportSize({ width: px, height: px });
  await p.setContent(`<style>*{margin:0}svg{display:block}</style><svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="${box}">${grund}${inhalt}</svg>`);
  await p.screenshot({ path: datei, omitBackground: true });
}
const res = "android/app/src/main/res/", innen = "18 18 72 72";
for (const [n, f] of [["mdpi", 1], ["hdpi", 1.5], ["xhdpi", 2], ["xxhdpi", 3], ["xxxhdpi", 4]]) {
  const d = `${res}mipmap-${n}/`; mkdirSync(d, { recursive: true });
  await bild(d + "ic_launcher_foreground.png", 108 * f, katze);
  await bild(d + "ic_launcher_background.png", 108 * f, `<rect width="108" height="108" fill="url(#g)"/>`);
  await bild(d + "ic_launcher.png", 48 * f, `<rect x="19" y="19" width="70" height="70" rx="17" fill="url(#g)"/>${katze}`, innen);
  await bild(d + "ic_launcher_round.png", 48 * f, `<circle cx="54" cy="54" r="35" fill="url(#g)"/>${katze}`, innen);
}
await bild("icons/play-store-512.png", 512, `<rect width="108" height="108" fill="url(#g)"/>${katze}`, innen);
await b.close();
