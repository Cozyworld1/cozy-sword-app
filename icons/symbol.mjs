// Zeichnet das App-Symbol in allen Android-Größen: node icons/symbol.mjs
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
const { chromium } = createRequire(import.meta.url)("playwright");
const katze = `<g transform="translate(54 57)"><g fill="#ffc98b"><path d="M-25-4L-24-28L-6-18ZM25-4L24-28L6-18Z" stroke="#ffc98b" stroke-width="3" stroke-linejoin="round"/><ellipse rx="28" ry="23"/></g><path d="M-20-11L-20-22L-11-17ZM20-11L20-22L11-17Z" fill="#ff9fb0"/><path d="M-4-22v7M4-22v7" stroke="#f0a65e" stroke-width="3" stroke-linecap="round"/><g fill="none" stroke="#5a3550" stroke-width="2.600" stroke-linecap="round"><path d="M-16-2q4.500 5 9 0M7-2q4.500 5 9 0M-5 6q2.500 4 5 0q2.500 4 5 0"/></g><g fill="#ff7fa5" opacity=".6"><ellipse cx="-19" cy="6" rx="4.500" ry="3"/><ellipse cx="19" cy="6" rx="4.500" ry="3"/></g></g>`;
const grund = `<defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="#ffb8d9"/><stop offset="1" stop-color="#cfa8ff"/></linearGradient></defs>`;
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
