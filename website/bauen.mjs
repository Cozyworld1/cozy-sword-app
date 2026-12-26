// Baut die Plumpaw-Website nach website/fertig: node website/bauen.mjs
// Persönliche Angaben stehen nur in website/angaben.json (wird nie zu GitHub hochgeladen).
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync } from "node:fs";
const datei = process.env.ANGABEN ?? "website/angaben.json", ziel = process.env.ZIEL ?? "website/fertig/";
const a = { ...JSON.parse(readFileSync("website/angaben.beispiel.json")), ...(existsSync(datei) ? JSON.parse(readFileSync(datei)) : {}) };
const e = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
mkdirSync(ziel, { recursive: true });
if (a.playStoreLink && !a.playStoreLink.startsWith("https://play.google.com/")) throw Error("playStoreLink muss mit https://play.google.com/ anfangen");
if (a.admobPublisherId && !/^pub-\d{16}$/.test(a.admobPublisherId)) throw Error("admobPublisherId muss so aussehen: pub-1234567890123456");
const pfote = readFileSync("studio/plumpaw.svg", "utf8").replace("<svg ", '<svg aria-hidden="true" ');
const seite = (titel, info, inhalt, sprache = "de") => `<!doctype html>
<html lang="${sprache}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${titel}</title><meta name="description" content="${info}"><link rel="icon" href="plumpaw.svg"><link rel="stylesheet" href="seite.css"></head><body>
<header><a class="marke" href="index.html">${pfote}Plumpaw</a></header>
<main>${inhalt}</main>
<footer><a href="datenschutz.html">Datenschutz</a><a href="privacy.html" lang="en">Privacy</a><a href="nutzung.html">Nutzungsbedingungen</a><a href="impressum.html">Impressum</a></footer>
</body></html>
`;
const mail = a.email.includes("@") ? `<a href="mailto:${e(a.email)}">${e(a.email)}</a>` : e(a.email), adresse = `${e(a.name)}<br>${e(a.strasse)}<br>${e(a.ort)}`;
const ladeKnopf = a.playStoreLink ? `<a class="laden" href="${e(a.playStoreLink)}">Bei Google Play laden</a>` : `<span class="bald">Bald bei Google Play</span>`;
const raus = (n, t) => writeFileSync(ziel + n, t);
raus("index.html", seite("Plumpaw: gemütliche Spiele", "Plumpaw macht süße, gemütliche Spiele fürs Handy.", `
<section class="held">${pfote}<h1>Süße Spiele zum Kuscheln</h1><p>Plumpaw macht kleine, gemütliche Spiele fürs Handy.</p></section>
<section class="spiel"><div class="breit"><div><h2>Dozy Sort</h2><p>Sortiere süße Tiere und Leckereien, bis jedes Fach nur eine Sorte hat. Mit den Münzen richtest du dein eigenes kleines Zimmer ein.</p>
<ul><li>🧩 Endlose Level</li><li>🏠 Dein Zimmer mit Möbeln und Tierfreunden</li><li>👗 Eine Figur, die du selbst gestaltest</li><li>🎵 20 gemalte Welten mit Musik</li></ul>
<p>Kostenlos, mit Werbung und freiwilligen Käufen.</p>${ladeKnopf}</div>
<div class="bilder"><img src="bild-1.png" width="540" height="960" alt="Das Zimmer in Dozy Sort mit Figur, Möbeln und Tieren"><img src="bild-2.png" width="540" height="960" alt="Ein Level in Dozy Sort mit süßen Tieren in Fächern"></div></div></section>
<section class="mail"><h2>Schreib uns</h2><p>Fragen, Ideen oder ein Fehler im Spiel? ${mail}</p></section>`));
// Die Rechtstexte kommen aus der App, damit beide Stellen immer gleich sind
const fuell = t => t.replace("[BITTE VOR- UND NACHNAMEN ODER FIRMA EINTRAGEN]<br>[BITTE STRASSE UND HAUSNUMMER EINTRAGEN, KEIN POSTFACH]<br>[BITTE PLZ, ORT UND LAND EINTRAGEN]", adresse).replace("[BITTE NAMEN ODER FIRMA EINTRAGEN]<br>[BITTE ANSCHRIFT EINTRAGEN]", adresse)
  .replaceAll("[BITTE E-MAIL EINTRAGEN]", mail).replace("<br>Telefon oder zweiter schneller Kontaktweg: [BITTE EINTRAGEN]", a.kontakt2 ? "<br>Zweiter Kontaktweg: " + e(a.kontakt2) : "").replaceAll("[BITTE DATUM EINTRAGEN]", e(a.stand))
  .replace(/<h2>Umsatzsteuer<\/h2>\n<p>[^\n]*<\/p>\n/, a.ustId ? `<h2>Umsatzsteuer</h2>\n<p>Umsatzsteuer-Identifikationsnummer: ${e(a.ustId)}</p>\n` : "");
const website = `<h2>Diese Website</h2>\n<p>Diese Website setzt keine Cookies und nutzt keine Analyse-Dienste. Sie liegt bei ${e(a.hoster)}. Beim Aufruf verarbeitet der Anbieter technisch nötige Daten wie deine IP-Adresse, um die Seite auszuliefern und vor Angriffen zu schützen (Art. 6 Abs. 1 f DSGVO). Daten können dabei auch in die USA übertragen werden.</p>\n<p>Wenn du uns eine E-Mail schreibst, nutzen wir deine Angaben nur, um dir zu antworten.</p>\n`;
for (const [n, titel] of [["datenschutz", "Datenschutz"], ["impressum", "Impressum"], ["nutzung", "Nutzungsbedingungen"]]) {
  let t = readFileSync(n + ".html", "utf8"); t = fuell(t.slice(t.indexOf("<h1>"), t.indexOf("</body>")));
  if (n === "datenschutz") { if (!t.includes("<h2>Deine Rechte</h2>")) throw Error("Abschnitt fehlt"); t = t.replace("<h2>Deine Rechte</h2>", website + "<h2>Deine Rechte</h2>") }
  raus(n + ".html", seite(titel + " | Plumpaw", titel + " für Plumpaw und Dozy Sort", `<div class="text">${t}</div>`));
}
raus("privacy.html", seite("Privacy | Plumpaw", "Privacy policy for Plumpaw and Dozy Sort", `<div class="text"><h1>Privacy policy for Dozy Sort</h1><p>Last updated: ${e(a.stand)}</p>
<h2>Who is responsible</h2><p>${adresse}<br>Email: ${mail}</p>
<h2>Game progress</h2><p>Levels, moves, coins, settings, your player name, avatar, room and stickers are stored on your device. We run no server of our own and do not receive this data. If Android backup is on, Android may back up your progress to your Google account. It is deleted when you delete the app data.</p>
<h2>Ads</h2><p>The free version shows video ads through Google AdMob (Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Ireland). Google may process your IP address, advertising ID, device details, approximate location and how you interact with ads. Data may also be transferred to the USA.</p><p>Where the law requires it, we ask for your consent first. You can withdraw it at any time in the game settings. Read more in <a href="https://policies.google.com/privacy">Google's privacy policy</a>.</p>
<h2>Purchases</h2><p>Google Play handles all payments. We never see card or bank details. The app only asks Google Play whether a purchase exists.</p>
<h2>This website</h2><p>This website sets no cookies and uses no analytics. It is hosted by ${e(a.hoster)}. The host processes technical data such as your IP address to deliver and protect the site. If you email us, we use your details only to reply.</p>
<h2>Your rights</h2><p>You have the right to access, correct, delete, restrict and transfer your data, and to object to its use. You can also complain to a data protection authority.</p></div>`, "en"));
if (a.domain) raus("CNAME", a.domain + "\n"); // sagt GitHub, unter welcher Adresse die Seite läuft
if (a.admobPublisherId) raus("app-ads.txt", `google.com, ${a.admobPublisherId}, DIRECT, f08c47fec0942fa0\n`);
for (const [von, nach] of [["website/seite.css", "seite.css"], ["studio/plumpaw.svg", "plumpaw.svg"], ["store/de-1.png", "bild-1.png"], ["store/de-2.png", "bild-2.png"], ["node_modules/@fontsource/bricolage-grotesque/files/bricolage-grotesque-latin-800-normal.woff2", "titel.woff2"], ["node_modules/@fontsource/nunito/files/nunito-latin-600-normal.woff2", "text.woff2"]]) copyFileSync(von, ziel + nach);
const offen = ["index", "datenschutz", "impressum", "nutzung", "privacy"].filter(n => readFileSync(ziel + n + ".html", "utf8").includes("[BITTE"));
console.log(offen.length ? "Vorschau fertig. NOCH NICHT online stellen, Angaben fehlen in: " + offen.join(", ") : "Fertig zum Hochladen: " + ziel);
