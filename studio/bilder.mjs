// Macht die Plumpaw-Bilder für die Entwicklerseite bei Google Play: node studio/bilder.mjs
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const { chromium } = createRequire(import.meta.url)("playwright");
const svg = readFileSync("studio/plumpaw.svg", "utf8"), schrift = readFileSync("node_modules/@fontsource/bricolage-grotesque/files/bricolage-grotesque-latin-800-normal.woff2").toString("base64");
const kopf = `<style>@font-face{font-family:T;src:url(data:font/woff2;base64,${schrift})}body{margin:0;height:100vh;display:flex;align-items:center;justify-content:center;background:#fbe9d6;font:800 150px/1 T;color:#6b4032;overflow:hidden}svg{display:block}</style>`;
const b = await chromium.launch();
async function bild(datei, width, height, inhalt, scale = 1, mehr = {}) {
  const p = await b.newPage({ viewport: { width, height }, deviceScaleFactor: scale }); await p.setContent(kopf + inhalt); await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: `studio/${datei}`, ...mehr }); await p.close();
}
const pfote = (g, x, y, d, a) => `<div style="position:absolute;left:${x}px;top:${y}px;width:${g}px;transform:rotate(${d}deg);opacity:${a}">${svg}</div>`;
await bild("logo-512.png", 512, 512, `<div style="width:430px">${svg}</div>`);
await bild("schriftzug.png", 1200, 420, `<div style="width:330px;margin-right:36px">${svg}</div>Plumpaw`, 2);
await bild("kopfbild-4096x2304.jpg", 1024, 576, `<style>body{background:linear-gradient(#fbe9d6,#e3d0ec)}</style>${pfote(120, 60, 60, -18, .35)}${pfote(90, 850, 80, 20, .35)}${pfote(100, 120, 420, 14, .35)}${pfote(130, 800, 390, -14, .35)}<div style="width:210px;margin-right:24px">${svg}</div><span style="font-size:120px">Plumpaw</span>`, 4, { type: "jpeg", quality: 88 });
// Profilbild: alles liegt innerhalb des Kreises, den Google, Instagram und TikTok ausschneiden
await bild("profilbild-1024.png", 512, 512, `<style>body{flex-direction:column;background:linear-gradient(#fbe9d6,#e3d0ec)}</style><span style="font-size:92px;margin-top:-6px">Plumpaw</span><div style="width:226px;margin-top:16px">${svg}</div>`, 2);
await b.close();
