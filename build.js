// Baut www/ für die Android-App. "test" nutzt Googles Test-Werbung, "release" deine echten IDs aus config.json.
import { build } from "esbuild";
import { readFileSync as lies, writeFileSync as schreib, mkdirSync, rmSync, copyFileSync, cpSync, existsSync } from "node:fs";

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

// Alles liegt in eigenen Dateien, damit die Sicherheitsregel (CSP) fremden Code komplett sperren kann
for (const d of ["osterei.js", "marke.js", "dank.js", "recht.js", "titel.woff2", "musik.js", "zauber.js", "schrift.css", "stil.css", ...["latin", "latin-ext"].flatMap(t => [600, 800].map(g => `nunito-${t}-${g}.woff2`))]) copyFileSync(d, "www/" + d);
for (const d of ["js", "bilder"]) cpSync(d, "www/" + d, { recursive: true });
if (existsSync("musik")) cpSync("musik", "www/musik", { recursive: true, filter: d => !/\.(md|mp3)$/.test(d) });
const CSP = "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; media-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'; object-src 'none'";
const html = lies("index.html", "utf8").replace('<script src="marke.js">', '<script src="nativ.js"></script><script src="marke.js">').replace('<link rel="artifact-thumbnail" href="titelbild.jpg">\n', "").replace(/<meta name="claude:search"[^>]*>\n/, "")
  .replace('<meta charset="utf-8">', () => `<meta charset="utf-8">\n<meta http-equiv="Content-Security-Policy" content="${CSP}">`);
if (/(src|href)="https?:|<script>/.test(html) || !html.includes("nativ.js")) throw new Error("index.html lädt etwas aus dem Internet oder enthält Skript");
schreib("www/index.html", html);
for (const s of RECHT) copyFileSync(s, "www/" + s);

await build({
  entryPoints: ["src/nativ.js"], outfile: "www/nativ.js", bundle: true, format: "iife", target: "chrome92", minify: release,
  define: {
    __PAKETE__: JSON.stringify(c.muenzpakete), __PRODUKT__: JSON.stringify(c.produkt), __TEST__: String(!release),
    __VIDEO_ID__: JSON.stringify(release ? c.admobVideoId : "ca-app-pub-3940256099942544/5224354917"),
  },
});
console.log("www/ fertig:", release ? "RELEASE mit echter Werbung" : "TEST mit Googles Test-Werbung");
