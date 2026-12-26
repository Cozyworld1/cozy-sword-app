// Baut www/ für die Android-App. "test" nutzt Googles Test-Werbung, "release" deine echten IDs aus config.json.
import { build } from "esbuild";
import { readFileSync as lies, writeFileSync as schreib, mkdirSync, rmSync, copyFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

const RECHT = ["datenschutz.html", "impressum.html", "nutzung.html"];
const release = process.argv[2] === "release", c = JSON.parse(lies("config.json"));
if (release) {
  const fehler = [];
  if (!/^ca-app-pub-\d{16}~\d{10}$/.test(c.admobAppId)) fehler.push("admobAppId fehlt oder ist falsch (ca-app-pub-…~…)");
  if (!/^ca-app-pub-\d{16}\/\d{10}$/.test(c.admobVideoId)) fehler.push("admobVideoId fehlt oder ist falsch (ca-app-pub-…/…)");
  if ((c.admobAppId + c.admobVideoId).includes("3940256099942544")) fehler.push("Das sind Googles Test-IDs, keine echten");
  for (const s of RECHT) if (lies(s, "utf8").includes("[BITTE")) fehler.push(s + " hat noch [BITTE …]-Lücken");
  if (fehler.length) { console.error("Release gestoppt:\n- " + fehler.join("\n- ")); process.exit(1) }
}
rmSync("www", { recursive: true, force: true });
mkdirSync("www", { recursive: true });

const req = createRequire(import.meta.url);
const font = (paket, datei, name, gewicht) => {
  copyFileSync(join(dirname(req.resolve(paket + "/package.json")), "files", datei), join("www", datei));
  return `@font-face{font-family:"${name}";font-weight:${gewicht};font-display:swap;src:url(${datei}) format("woff2")}`;
};
const fonts = [
  ...["latin", "latin-ext"].flatMap(t => [[t, 600], [t, 800]].map(([t, g]) =>
    font("@fontsource/nunito", `nunito-${t}-${g}-normal.woff2`, `Nunito ${t}`, g))),
  font("@fontsource/bricolage-grotesque", "bricolage-grotesque-latin-800-normal.woff2", "Bricolage Grotesque", 800)].join("\n");

// Skript in eine eigene Datei, damit die Sicherheitsregel (CSP) fremden Code komplett sperren kann
let html = lies("index.html", "utf8");
const skript = html.match(/<script>\n([\s\S]*?)<\/script>/);
if (!skript) throw new Error("Skript in index.html nicht gefunden");
schreib("www/spiel.js", `"use strict";\n${skript[1]}`);
const CSP = "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'; object-src 'none'";
html = html.replace(skript[0], () => `<script src="nativ.js"></script>\n<script src="spiel.js"></script>`)
  .replace(/<link href="https:\/\/fonts[^>]*>\n/, "")
  .replace("<style>", () => `<style>\n${fonts}`)
  .replaceAll('"Nunito"', '"Nunito latin","Nunito latin-ext"')
  .replace('<meta charset="utf-8">', () => `<meta charset="utf-8">\n<meta http-equiv="Content-Security-Policy" content="${CSP}">`);
if (/(src|href)="https?:/.test(html)) throw new Error("index.html lädt noch etwas aus dem Internet");
schreib("www/index.html", html);
for (const s of RECHT) copyFileSync(s, "www/" + s);

await build({
  entryPoints: ["src/nativ.js"], outfile: "www/nativ.js", bundle: true, format: "iife", target: "chrome92", minify: release,
  define: {
    __PRODUKT__: JSON.stringify(c.produkt), __TEST__: String(!release),
    __VIDEO_ID__: JSON.stringify(release ? c.admobVideoId : "ca-app-pub-3940256099942544/5224354917"),
  },
});
console.log("www/ fertig:", release ? "RELEASE mit echter Werbung" : "TEST mit Googles Test-Werbung");
