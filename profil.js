"use strict";
// Avatar-Fenster, Name, Rangliste, Shop und Münzen
const PTEXTE = {
  de: { name: "Dein Name", spieler: "Spieler", tabs: ["Profil", "Rangliste"], typ: ["👧 Mädchen", "👦 Junge"], kat: ["Haut", "Frisur", "Haarfarbe", "Augen", "Mund", "Gesicht", "Kopf", "Outfit", "Schuhe", "Begleiter", "Zimmer"],
    nummer: "Deine Spielernummer # bekommst du, sobald die Online-Rangliste startet.", ziel: (n, x) => `Noch ${n} Level bis: ${x}`, alles: "Du hast alles freigespielt!", stat: (l, s, b) => `Level ${l} · ⭐ ${s} · 🔥 Rekord ${b}`, fertig: "Fertig", ab: l => "🔒 Level " + l, meins: "✓",
    rang: "Hier siehst du bald, wie weit andere Spieler sind. Die Online-Rangliste ist noch nicht gestartet.", kaufe: (x, p) => `${x} für 🪙 ${p}`, zuwenig: n => `Dir fehlen noch ${n} Münzen.`, gekauft: x => `${x} gehört jetzt dir!`, frei: x => "Freigeschaltet: " + x, probe: "Nur Anprobe. Zum Behalten freischalten oder kaufen.",
    markt: "Shop", mtabs: ["Nur für Münzen", "Früher haben", "Münzen"], mtext: ["Diese Sachen gibt es nur hier.", "Die schaltest du auch beim Spielen frei. Wer nicht warten will, nimmt Münzen.", "Münzen bekommst du für jedes geschaffte Level. Hier gibt es mehr:"], stand: n => `Du hast 🪙 ${n}`, video: "Video ansehen", paket: n => `${n} Münzen`, mehr: p => `${p} % mehr`, anprobe: "Anziehen", muenzenplus: n => `+${n} Münzen`, namefehler: "Bitte 3 bis 16 Buchstaben oder Zahlen." },
  pl: { name: "Twoja nazwa", spieler: "Gracz", tabs: ["Profil", "Ranking"], typ: ["👧 Dziewczyna", "👦 Chłopak"], kat: ["Skóra", "Fryzura", "Kolor włosów", "Oczy", "Usta", "Twarz", "Głowa", "Strój", "Buty", "Zwierzak", "Pokój"],
    nummer: "Numer gracza # dostaniesz, gdy ruszy ranking online.", ziel: (n, x) => `Do nagrody „${x}” brakuje poziomów: ${n}`, alles: "Masz już wszystkie nagrody!", stat: (l, s, b) => `Poziom ${l} · ⭐ ${s} · 🔥 Rekord ${b}`, fertig: "Gotowe", ab: l => "🔒 Poziom " + l, meins: "✓",
    rang: "Wkrótce zobaczysz tu postępy innych graczy. Ranking online jeszcze nie działa.", kaufe: (x, p) => `${x} za 🪙 ${p}`, zuwenig: n => `Brakuje Ci monet: ${n}.`, gekauft: x => `${x}: teraz to Twoje!`, frei: x => "Odblokowano: " + x, probe: "To tylko przymiarka. Odblokuj lub kup, żeby zatrzymać.",
    markt: "Sklep", mtabs: ["Tylko za monety", "Mieć wcześniej", "Monety"], mtext: ["Te rzeczy są tylko tutaj.", "Te rzeczy odblokujesz też podczas gry. Jeśli nie chcesz czekać, użyj monet.", "Monety dostajesz za każdy ukończony poziom. Tutaj znajdziesz więcej:"], stand: n => `Masz 🪙 ${n}`, video: "Obejrzyj film", paket: n => `Monety: ${n}`, mehr: p => `${p}% więcej`, anprobe: "Załóż", muenzenplus: n => `Monety: +${n}`, namefehler: "Wpisz od 3 do 16 liter lub cyfr." },
  en: { name: "Your name", spieler: "Player", tabs: ["Profile", "Ranking"], typ: ["👧 Girl", "👦 Boy"], kat: ["Skin", "Hairstyle", "Hair colour", "Eyes", "Mouth", "Face", "Head", "Outfit", "Shoes", "Pet", "Room"],
    nummer: "You'll get your player number # when the online ranking starts.", ziel: (n, x) => `${n} more ${n === 1 ? "level" : "levels"} until: ${x}`, alles: "You've unlocked everything!", stat: (l, s, b) => `Level ${l} · ⭐ ${s} · 🔥 Best ${b}`, fertig: "Done", ab: l => "🔒 Level " + l, meins: "✓",
    rang: "Soon you'll see how far other players are. The online ranking hasn't started yet.", kaufe: (x, p) => `${x} for 🪙 ${p}`, zuwenig: n => `You need ${n} more coins.`, gekauft: x => `${x} is now yours!`, frei: x => "Unlocked: " + x, probe: "Just trying it on. Unlock or buy it to keep it.",
    markt: "Shop", mtabs: ["Coins only", "Get it early", "Coins"], mtext: ["You can only get these here.", "You also unlock these by playing. Don't want to wait? Use coins.", "You earn coins for every level you finish. Get more here:"], stand: n => `You have 🪙 ${n}`, video: "Watch video", paket: n => `${n} coins`, mehr: p => `${p}% more`, anprobe: "Wear", muenzenplus: n => `+${n} coins`, namefehler: "Please use 3 to 16 letters or numbers." },
  fr: { name: "Ton nom", spieler: "Joueur", tabs: ["Profil", "Classement"], typ: ["👧 Fille", "👦 Garçon"], kat: ["Peau", "Coiffure", "Couleur", "Yeux", "Bouche", "Visage", "Tête", "Tenue", "Chaussures", "Compagnon", "Chambre"],
    nummer: "Tu recevras ton numéro de joueur # au lancement du classement en ligne.", ziel: (n, x) => `Encore ${n} ${n === 1 ? "niveau" : "niveaux"} avant : ${x}`, alles: "Tu as tout débloqué !", stat: (l, s, b) => `Niveau ${l} · ⭐ ${s} · 🔥 Record ${b}`, fertig: "Terminé", ab: l => "🔒 Niveau " + l, meins: "✓",
    rang: "Bientôt, tu verras ici où en sont les autres. Le classement en ligne n'est pas encore lancé.", kaufe: (x, p) => `${x} pour 🪙 ${p}`, zuwenig: n => `Il te manque ${n} pièces.`, gekauft: x => `${x} est à toi !`, frei: x => "Débloqué : " + x, probe: "Simple essayage. Débloque ou achète pour garder.",
    markt: "Boutique", mtabs: ["Pièces seulement", "Avant l'heure", "Pièces"], mtext: ["Ces objets n'existent qu'ici.", "Tu les débloques aussi en jouant. Pas envie d'attendre ? Utilise des pièces.", "Tu gagnes des pièces à chaque niveau réussi. En voici plus :"], stand: n => `Tu as 🪙 ${n}`, video: "Regarder la vidéo", paket: n => `${n} pièces`, mehr: p => `${p} % en plus`, anprobe: "Porter", muenzenplus: n => `+${n} pièces`, namefehler: "Entre 3 et 16 lettres ou chiffres." } };
for (const l of SPRACHEN) TEXTE[l].name = PTEXTE[l].name;
const pt = () => PTEXTE[lang], dingName = d => d[1].split("|")[SPRACHEN.indexOf(lang)], KATS = Object.keys(DINGE);

// ---------- Besitz ----------
const jsonAus = (k, sonst) => { try { return JSON.parse(lies(k)) ?? sonst } catch { return sonst } };
const besitz = new Set([].concat(jsonAus("besitz", [])).filter(x => typeof x === "string"));
let name = (lies("name") || "").slice(0, 16);
const hat = (kat, d) => d[3] === 0 || (d[3] !== null && level >= d[3]) || besitz.has(kat + ":" + d[0]);
// Trägt der Avatar etwas, das nicht (mehr) freigeschaltet ist, fällt es auf den Standard zurück
const erlaubt = a => { const r = pruefeAvatar(a), s = STANDARD[r.typ]; for (const k of KATS) if (!hat(k, ding(k, r[k]))) r[k] = s[k]; return r };
let avatar = erlaubt(jsonAus("avatar", null)), probe = { ...avatar };
const sicherAvatar = () => merk("avatar", JSON.stringify(avatar));
// Was wird mit diesem Level neu frei?
const neuFrei = l => KATS.flatMap(k => DINGE[k].filter(d => d[3] === l && !besitz.has(k + ":" + d[0])).map(d => d));

function kaufeDing(kat, d) {
  if (hat(kat, d) || !(d[4] >= 0) || muenzen < d[4]) return false;
  muenzen -= d[4]; besitz.add(kat + ":" + d[0]); merk("besitz", JSON.stringify([...besitz])); sichere();
  avatar = { ...avatar, [kat]: d[0] }; probe = { ...avatar }; sicherAvatar();
  Musik.klang("geschenk"); regen(18, ["🪙", "✨", "💖"]); zeig();
  return true;
}

// ---------- Profil ----------
let pTab = 0, pNotiz = "";
const knopfReihe = (el, texte, an, f) => el.replaceChildren(...texte.map((x, i) => { const b = document.createElement("button"); b.textContent = x; b.setAttribute("aria-pressed", i === an); b.onclick = () => f(i); return b }));
function karte(kat, d, an, zusatz, fern, f, basis = avatar) {
  const b = document.createElement("button"), n = document.createElement("b"), s = document.createElement("small");
  b.className = "sache" + (an ? " wahl" : "") + (fern ? " fern" : ""); b.innerHTML = avatarSvg({ ...basis, [kat]: d[0] }, ["outfit", "schuhe", "freund", "grund"].includes(kat) ? "ganz" : "kopf"); // nur geprüfte Werte, siehe pruefeAvatar
  n.textContent = dingName(d); s.textContent = zusatz; b.append(n, s); b.onclick = f; b.setAttribute("aria-pressed", an);
  return b;
}
const gesperrteWahl = () => { const k = KATS.find(k => !hat(k, ding(k, probe[k]))); return k && [k, ding(k, probe[k])] };
function zeigProfil() {
  const t = pt();
  knopfReihe($("preiter"), t.tabs, pTab, i => { pTab = i; pNotiz = ""; zeigProfil() });
  $("pich").hidden = pTab !== 0; $("prang").hidden = pTab !== 1;
  $("pbild").innerHTML = avatarSvg(avatar, "ganz");
  if (document.activeElement !== $("pname")) $("pname").value = name; $("pname").placeholder = t.spieler; $("pnummer").textContent = t.nummer;
  knopfReihe($("ptyp"), t.typ, avatar.typ === "m" ? 1 : 0, i => {
    const alt = STANDARD[avatar.typ], neu = STANDARD[i ? "m" : "w"], r = { ...avatar, typ: neu.typ };
    for (const k of ["frisur", "kopf", "outfit", "schuhe", "grund", "augen"]) if (r[k] === alt[k]) r[k] = neu[k]; // eigene Auswahl bleibt
    avatar = r; probe = { ...r }; sicherAvatar(); zeigProfil(); zeigIch();
  });
  const naechste = KATS.flatMap(k => DINGE[k].filter(d => d[3] > level && !hat(k, d))).sort((a, b) => a[3] - b[3])[0], z = $("pziel");
  z.textContent = naechste ? "🎯 " + t.ziel(naechste[3] - level, dingName(naechste)) : "🎉 " + t.alles;
  if (naechste) { const b = document.createElement("div"), i = document.createElement("i"); b.className = "balken"; i.style.width = Math.round(level / naechste[3] * 100) + "%"; b.append(i); z.append(b) }
  $("pstat").textContent = t.stat(level, sterneGesamt, besteSerie);
  if (pTab === 1) {
    const r = document.createElement("div"), x = document.createElement("div"), n = document.createElement("b"), s = document.createElement("small");
    r.className = "rang"; r.innerHTML = avatarSvg(avatar); n.textContent = name || t.spieler; s.textContent = t.stat(level, sterneGesamt, besteSerie); x.append(n, s); r.append(x);
    $("rliste").replaceChildren(r); $("rtext").textContent = "🌍 " + t.rang;
  }
  $("pmeldung").textContent = pNotiz; $("pfertig").textContent = t.fertig;
}
$("pname").oninput = e => { const w = e.target.value; const ok = /^[\p{L}\p{N}_ -]{3,16}$/u.test(w.trim()); pNotiz = !w || ok ? "" : pt().namefehler; if (ok || !w) { name = w.trim(); merk("name", name) } $("pmeldung").textContent = pNotiz };
function oeffneProfil(tab = 0) { pTab = tab; pNotiz = ""; probe = { ...avatar }; zeigProfil(); if (!$("profil").open) $("profil").showModal(); $("profil").scrollTop = 0 }
$("ich").onclick = () => oeffneProfil();
$("pfertig").onclick = () => $("profil").close();
let nachProfil = null;
$("profil").addEventListener("close", () => { merk("profil", 1); zeig(); const f = nachProfil; nachProfil = null; f?.() });
function zeigIch() { // Namensschild im Zimmer
  const n = document.createElement("b"), s = document.createElement("small"); n.textContent = "✏️ " + (name || pt().spieler); s.textContent = `${TEXTE[lang].level} ${level} · ⭐ ${sterneGesamt}`; $("ich").replaceChildren(n, s);
}

// ---------- Shop ----------
// Vorschau-Preise. In der App kommen die echten Preise von Google Play.
const PAKETE = [["muenzen_200", 200, "1,99 €"], ["muenzen_600", 600, "3,99 €"], ["muenzen_1300", 1300, "6,99 €"], ["muenzen_2800", 2800, "11,99 €"]];
const VIDEO_MUENZEN = 15;
let mTab = 0, mWahl = null, mNotiz = "";
function zeigMarkt() {
  const t = pt();
  $("mtitel").textContent = "🛍️ " + t.markt; $("mstand").textContent = t.stand(muenzen); $("mzu").textContent = TEXTE[lang].lzu; $("mtext").textContent = t.mtext[mTab]; $("mkaufinfo").textContent = Recht.kauf(lang); $("mkaufinfo").hidden = mTab !== 2;
  knopfReihe($("mreiter"), t.mtabs, mTab, i => { mTab = i; mWahl = null; mNotiz = ""; zeigMarkt() });
  if (mTab < 2) {
    const liste = KATS.flatMap(k => DINGE[k].filter(d => mTab ? d[3] > 0 : d[3] === null && d[4] >= 0).map(d => [k, d])).sort((a, b) => a[1][4] - b[1][4]);
    $("mliste").replaceChildren(...liste.map(([k, d]) => karte(k, d, mWahl?.[1] === d, hat(k, d) ? t.meins : (d[3] ? `🪙 ${d[4]} · Lv ${d[3]}` : "🪙 " + d[4]), false, () => { mWahl = [k, d]; mNotiz = ""; zeigMarkt() })));
  } else {
    const paket = (bild, titel, preis, zusatz, f, aus) => { const b = document.createElement("button"); b.className = "sache paket"; b.disabled = aus || beschaeftigt; for (const [e, x] of [["i", bild], ["b", titel], ["small", zusatz], ["small", preis]]) { const n = document.createElement(e); n.textContent = x; b.append(n) } b.onclick = f; return b };
    $("mliste").replaceChildren(...(werbefrei() ? [] : [paket("🎬", t.paket(VIDEO_MUENZEN), t.video, "", muenzVideo)]),
      ...PAKETE.map(([id, n, p], i) => { const preis = nativ ? nativ.preise?.[id] : p; return paket(["🪙", "💰", "🎁", "👑"][i], t.paket(n), preis || "–", i ? t.mehr([0, 50, 85, 130][i]) : "", () => kaufePaket(id), !preis) }));
  }
  const g = mTab < 2 && mWahl; $("mbild").hidden = !g; $("mbild").innerHTML = g ? avatarSvg({ ...avatar, [g[0]]: g[1][0] }, "ganz") : ""; $("mkauf").hidden = !g;
  if (g) $("mkauf").textContent = hat(...g) ? t.anprobe : t.kaufe(dingName(g[1]), g[1][4]);
  $("mmeldung").textContent = mNotiz;
}
$("mkauf").onclick = () => {
  const [k, d] = mWahl;
  if (hat(k, d)) { avatar = { ...avatar, [k]: d[0] }; sicherAvatar(); zeigIch(); $("markt").close(); zeigSeite(1); return bearbeite("stil") }
  mNotiz = kaufeDing(k, d) ? pt().gekauft(dingName(d)) : pt().zuwenig(d[4] - muenzen); zeigMarkt();
};
async function imMarkt(aktion) {
  if (beschaeftigt) return;
  beschaeftigt = true; mNotiz = TEXTE[lang].laedt; zeigMarkt();
  let n = ""; try { n = await aktion() } catch { n = TEXTE[lang].keinshop }
  beschaeftigt = false; mNotiz = n; zeigMarkt();
}
const muenzVideo = () => imMarkt(async () => {
  let text = ""; if (!await holeVideo(t => { text = t })) return TEXTE[lang][text];
  if (text === "keins") return TEXTE[lang].keinshop; // ohne Video keine Münzen, sonst gäbe es sie offline endlos
  gibMuenzen(VIDEO_MUENZEN); return (text ? TEXTE[lang][text] + " " : "") + pt().muenzenplus(VIDEO_MUENZEN);
});
const kaufePaket = id => imMarkt(async () => {
  if (!nativ) return TEXTE[lang].vorschaukauf;
  const r = await nativ.kaufeMuenzen(id); // die Gutschrift kommt über beiMuenzen
  return r === "gekauft" ? pt().muenzenplus(PAKETE.find(p => p[0] === id)[1]) : r === "abgebrochen" ? "" : TEXTE[lang][r];
});
function gibMuenzen(n) { muenzen += n; sichere(); Musik.klang("geschenk"); regen(20, ["🪙", "✨"]); zeig() }
$("boerse").onclick = $("hboerse").onclick = () => { mTab = 0; mWahl = null; mNotiz = ""; zeigMarkt(); $("markt").showModal() };
$("mzu").onclick = () => $("markt").close();
$("markt").addEventListener("cancel", e => { if (beschaeftigt) e.preventDefault() });

// ---------- Die Überraschung für alle, die wirklich alles geschafft haben ----------
const DANK = {
  de: { brief: "Der müde Kater ist extra für dich wach geblieben. Alle Tiere aus deinem Album sind gekommen, leise auf Zehenspitzen. Du hast so viel Ordnung in ihre Träume gebracht, dass jetzt alle gut schlafen.", p: (l, s, m) => [`Level ${l} erreicht`, `${s} Mal gewonnen`, `${m} Möbel gesammelt`], g: "Der Traumkranz für deinen Avatar. Den kann man nicht kaufen." },
  en: { brief: "The sleepy cat stayed awake just for you. Every animal from your album has come, quietly on tiptoe. You brought so much order into their dreams that everyone sleeps well now.", p: (l, s, m) => [`Reached level ${l}`, `Won ${s} times`, `Collected ${m} pieces of furniture`], g: "The dream wreath for your avatar. Nobody can buy it." },
  fr: { brief: "Le chat endormi est resté éveillé rien que pour toi. Tous les animaux de ton album sont venus, sur la pointe des pattes. Tu as si bien rangé leurs rêves que tout le monde dort bien maintenant.", p: (l, s, m) => [`Niveau atteint : ${l}`, `Victoires : ${s}`, `Meubles réunis : ${m}`], g: "La couronne de rêve pour ton avatar. Elle ne s'achète pas." },
  pl: { brief: "Senny kot nie zasnął specjalnie dla Ciebie. Przyszły wszystkie zwierzęta z Twojego albumu, cichutko na paluszkach. W ich snach jest teraz taki porządek, że wszyscy śpią spokojnie.", p: (l, s, m) => [`Poziom: ${l}`, `Wygrane: ${s}`, `Zebrane meble: ${m}`], g: "Senny wianek dla Twojego awatara. Nie można go kupić." }
};
const wirklichAlles = () => level >= freiAb(WELTEN.length - 1) && sticker.size === ALLE.length && Object.keys(MOEBEL).every(hatMoebel) && KATS.every(k => DINGE[k].every(d => d[4] === -1 || hat(k, d)));
function dank() {
  besitz.add("kopf:traumkranz"); merk("besitz", JSON.stringify([...besitz])); merk("dank", 1); const t = DANK[lang], n = x => x.toLocaleString(lang), freunde = [...sticker], wahl = [3, 11, 24, 37, 48].map(i => bildVon(freunde[i % freunde.length]));
  Dank.zeig({ sprache: lang, name, setzName: x => { name = x; merk("name", x) }, spiel: "Dozy Sort", brief: t.brief, punkte: t.p(n(level), n(siegeGesamt), n(Object.keys(MOEBEL).length)), wer: [...wahl.slice(0, 3), avatarSvg({ ...avatar, kopf: "traumkranz" }, "figur"), `<svg viewBox="-62 -64 124 148" aria-hidden="true">${ganzTier({ ...SCHLAF, hut: "muetze" })}</svg>`, ...wahl.slice(3)], geschenk: { bild: avatarSvg({ ...avatar, kopf: "traumkranz" }, "kopf"), text: t.g }, farben: { oben: "#3d3560", unten: "#c78f9c", papier: "#fffaf0", tinte: "#6b4a4e", knopf: "#ffd978", knopftext: "#6b4a4e" }, ton: k => Musik.klang(k === "auf" ? "kicher" : "sieg"), zu: () => zeig() });
}
$("briefwahl").onclick = dank;
$("rechtwahl").onclick = () => Recht.zeig({ sprache: lang, spiel: "Dozy Sort", admob: !!nativ, farben: { papier: "#fffaf0", tinte: "#6b4032" }, quellen: ["Musik: OpenGameArt.org, CC0. MintoDog (Cozy Puzzle), CleytonKauffman (Snow Theme, Underwater Theme II), yd (Short Loop: winter theme, Space Music: Out There), epb9000 (Creepy Ambient Loop)", "DynaPuff, Nunito: SIL Open Font License 1.1", "Fluent Emoji (Microsoft): MIT"], loeschen() {
  geloescht = true; // Was bei Google Play bezahlt wurde, bleibt erhalten
  try { for (const k of Object.keys(localStorage)) if (k !== "werbefrei" && k !== "eingeloest") localStorage.removeItem(k) } catch {}
  location.reload();
} });
setInterval(() => { $("briefwahl").hidden = !lies("dank"); $("briefwahl").textContent = Dank.wort(lang); if (!lies("dank") && !document.hidden && !document.querySelector("dialog[open],.dank") && !tanzt && !hModus && wirklichAlles()) dank() }, 2500);

// ---------- Los geht's ----------
$("logo").innerHTML = `<svg viewBox="0 0 400 372" aria-hidden="true"><g font-family="'Dozy Titel','Nunito',system-ui,sans-serif" font-weight="800" text-anchor="middle" fill="#fffaf0" stroke="${TINTE}" stroke-width="16" stroke-linejoin="round" paint-order="stroke"><text x="200" y="84" font-size="88">Dozy</text><text x="200" y="164" font-size="88" fill="#ffb1ab">Sort</text></g>
${tw("M322 112A26 26 0 1 0 346 148A22 22 0 1 1 322 112Z", "#ffd978")}<g transform="translate(70 290)">${ganzTier(TIERE["🐼"])}</g><g transform="translate(330 290)">${ganzTier(TIERE["🦊"])}</g><g transform="translate(135 296)">${ganzTier(TIERE["🐰"])}</g><g transform="translate(266 296)">${ganzTier(TIERE["🐸"])}</g>
<g transform="translate(200 284)"><g transform="scale(1.12)">${ganzTier({ ...SCHLAF, hut: "muetze" })}</g><g fill="${TINTE}" font-family="Nunito,sans-serif" font-weight="800" class="funkel"><text x="44" y="-34" font-size="20">z</text><text x="56" y="-50" font-size="26">z</text></g></g></svg>`;
if (lade()) zeig(); else mische();
nativ?.beiAenderung(() => { zeig(); if ($("markt").open) zeigMarkt() });
nativ?.beiMuenzen?.(gibMuenzen);
$("los").disabled = false; // erst jetzt ist alles geladen
