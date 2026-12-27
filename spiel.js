"use strict";
const $ = id => document.getElementById(id);
const HOEHE = 4; // Figuren pro Fach
const NAME = "Dozy Sort";
const KATZEN = "😺 😻 🙀 😹 😼 😽".split(" ");
const BUNT = ["#ffb3ab", "#ffcd8f", "#ffe48c", "#bfe39a", "#a8dbf2", "#d9bdf2"];

// ---------- Texte ----------
const TEXTE = {
  de: {los:"Spielen", zurueck:"Zurück", hilfe:"Tipp", nochmal:"Von vorn", neu:"Mischen", weiter:"Weiter", level:"Level", zuege:"Züge",
    nacht:"🦉 Noch wach? Nur ein Level, ja?", fest:"Sackgasse! Nimm einen Zug zurück.", super:["Super!", "Toll!", "Schnurr!", "Klasse!", "Wow!"],
    katzen:"Miau-Modus", einst:"Einstellungen", fach:"Fach", leer:"leer", verdeckt:"verdeckt", zu:"gesperrt", sprache:"Sprache", musik:"Musik", klaenge:"Klänge", vibration:"Vibration", liedwahl:"Lied", passend:"passend zur Welt",
    ansage:{ruhe:"😌 Entspannt: beliebig viele Züge", zuege:n => `👣 Schaff es in ${n} Zügen`, raetsel:"❓ Einige Figuren sind verdeckt", schloss:"🔒 Fülle ein Fach, dann öffnet sich das Schloss", bombe:(x, n) => `💣 Sortiere alle ${x} in ${n} Zügen!`, boss:(x, n) => `👑 Boss-Level! 💣 ${x} in ${n} Zügen`},
    siegwort:["Der müde Kater gähnt zufrieden. Er mag es, wenn alles seinen Platz hat.", "Alle liegen jetzt neben ihren Freunden. Hör mal, wie leise es ist.", "Einer hat noch „danke“ gemurmelt. Dann ist er eingeschlafen.", "Du hast ganz vorsichtig getragen. Keiner ist aufgewacht.", "Zugedeckt, sortiert, geliebt. In dieser Reihenfolge.", "Jetzt träumen sie. Bestimmt auch von dir."], auswort:["Das war knapp. Der müde Kater hat schon alles neu aufgeschüttelt.", "Durcheinander gehört dazu. Noch ein Versuch, ganz in Ruhe."], sieg:"Geschafft!", rekord:n => `${n} Züge`, serie:n => `Siegesserie: ${n}`, plustipp:"+1 Tipp geschenkt", neuewelt:n => `Neue Welt: ${n}`,
    aus:{zuege:"Keine Züge mehr!", bombe:"Bumm! 💥", fest:"Festgefahren!"}, austext:"So knapp! Rette das Level oder versuch es noch einmal.", serieweg:n => `Deine Serie von ${n} Siegen endet, wenn du neu startest.`, versuch:"Noch mal versuchen", rettung:"+5 Züge", rettgratis:"Gratis retten: +5 Züge",
    sicher:n => `Neu starten? Deine Serie von ${n} Siegen geht dann verloren.`, ja:"Neu starten", nein:"Weiterspielen",
    tag:"Tagesgeschenk", tagtext:(n, t) => `Tag ${n} in Folge! Du bekommst ${t} ${t === 1 ? "Tipp" : "Tipps"}.`, tagmorgen:"Komm morgen wieder, dann geht deine Tagesserie weiter.", holen:"Abholen",
    welten:"Welten", auto:"Automatisch wechseln", ab:n => "ab Level " + n, statistik:(s, b, t) => `⭐ ${s}   🔥 Rekord ${b}   📅 ${t}`,
    frei:n => n + " Level frei", werbefrei:"werbefrei", ltitel:"Weiter geht's!", ltext:"Ein kurzes Video ansehen und 3 weitere Level spielen. Oder einmal zahlen und für immer ohne Werbung spielen.", ltitel2:"Ohne Werbung spielen", ltext2:"Einmal zahlen, für immer werbefrei. Alle Level sind offen, Tipps und Rettungen gibt es ohne Video.", ltitel3:"Keine Tipps mehr", ltext3:"Ein kurzes Video ansehen und 3 neue Tipps bekommen.",
    danke:NAME + " ist jetzt werbefrei. Danke!", video:"🎬 Video ansehen: +3 Level", video3:"🎬 Video ansehen: +3 Tipps", kauf:p => "No Ads für " + p, restore:"Kauf wiederherstellen", lzu:"Schließen", laedt:"Einen Moment …", abbruch:"Das Video wurde nicht zu Ende geschaut. Versuch es noch einmal.", offline:"Für das Video brauchst du Internet.", keins:"Gerade ist kein Video da. Das hier geht aufs Haus!", offen:"Die Zahlung läuft noch. Sobald sie bestätigt ist, verschwindet die Werbung.", kauffehler:"Der Kauf hat nicht geklappt. Es wurde nichts freigeschaltet.", nichts:"Auf diesem Konto wurde kein Kauf gefunden.", keinshop:"Der Shop ist gerade nicht erreichbar.", vorschau:"Vorschau: In der fertigen App läuft hier ein Werbevideo.", vorschaukauf:"Vorschau: Kaufen geht erst in der fertigen App.", werbewahl:"Werbe-Einwilligung ändern", datenschutz:"Datenschutz", impressum:"Impressum", nutzung:"Nutzungsbedingungen"},
  pl: {los:"Graj", zurueck:"Cofnij", hilfe:"Rada", nochmal:"Od nowa", neu:"Mieszaj", weiter:"Dalej", level:"Poziom", zuege:"Ruchy",
    nacht:"🦉 Jeszcze nie śpisz? Tylko jeden poziom?", fest:"Ślepy zaułek! Cofnij ruch.", super:["Super!", "Pięknie!", "Mrrr!", "Brawo!", "Wow!"],
    katzen:"Tryb miau", einst:"Ustawienia", fach:"Przegródka", leer:"pusta", verdeckt:"zakryte", zu:"zamknięta", sprache:"Język", musik:"Muzyka", klaenge:"Dźwięki", vibration:"Wibracje", liedwahl:"Piosenka", passend:"pasująca do świata",
    ansage:{ruhe:"😌 Na luzie: ruchy bez limitu", zuege:n => `👣 Limit ruchów: ${n}`, raetsel:"❓ Niektóre figurki są zakryte", schloss:"🔒 Zapełnij przegródkę, a zamek się otworzy", bombe:(x, n) => `💣 Ułóż wszystkie ${x}. Limit ruchów: ${n}`, boss:(x, n) => `👑 Boss! 💣 ${x}, limit ruchów: ${n}`},
    siegwort:["Śpiący kot ziewa z zadowoleniem. Lubi, gdy wszystko ma swoje miejsce.", "Wszyscy leżą już obok przyjaciół. Posłuchaj, jak cicho.", "Ktoś jeszcze mruknął „dziękuję”. A potem zasnął.", "Tak delikatnie, że nikt się nie obudził.", "Otuleni, ułożeni, kochani. W tej kolejności.", "Teraz śnią. Na pewno też o tobie."], auswort:["Było blisko. Śpiący kot już wszystko od nowa wytrzepał.", "Bałagan też się zdarza. Jeszcze raz, bez pośpiechu."], sieg:"Udało się!", rekord:n => `Ruchy: ${n}`, serie:n => `Seria zwycięstw: ${n}`, plustipp:"+1 rada w prezencie", neuewelt:n => `Nowy świat: ${n}`,
    aus:{zuege:"Koniec ruchów!", bombe:"Bum! 💥", fest:"Ani w tę, ani w tamtą!"}, austext:"Tak blisko! Uratuj poziom albo spróbuj jeszcze raz.", serieweg:n => `Nowa próba kończy serię zwycięstw (${n}).`, versuch:"Spróbuj ponownie", rettung:"+5 ruchów", rettgratis:"Ratuj gratis: +5 ruchów",
    sicher:n => `Zacząć od nowa? Stracisz serię zwycięstw (${n}).`, ja:"Od nowa", nein:"Graj dalej",
    tag:"Prezent dnia", tagtext:(n, t) => `Dni z rzędu: ${n}! Rady w prezencie: ${t}.`, tagmorgen:"Wróć jutro, żeby przedłużyć serię dni.", holen:"Odbierz",
    welten:"Światy", auto:"Zmieniaj automatycznie", ab:n => "od poziomu " + n, statistik:(s, b, t) => `⭐ ${s}   🔥 Rekord ${b}   📅 ${t}`,
    frei:n => "Wolne: " + n, werbefrei:"bez reklam", ltitel:"Gramy dalej!", ltext:"Obejrzyj krótki film i zagraj w 3 kolejne poziomy. Albo zapłać raz i graj zawsze bez reklam.", ltitel2:"Graj bez reklam", ltext2:"Płacisz raz i już nigdy nie widzisz reklam. Wszystkie poziomy są otwarte, a rady i ratunek dostajesz bez filmu.", ltitel3:"Koniec rad", ltext3:"Obejrzyj krótki film i odbierz 3 nowe rady.",
    danke:NAME + " jest teraz bez reklam. Dziękujemy!", video:"🎬 Obejrzyj film: +3 poziomy", video3:"🎬 Obejrzyj film: +3 rady", kauf:p => "No Ads za " + p, restore:"Przywróć zakup", lzu:"Zamknij", laedt:"Chwileczkę …", abbruch:"Film nie został obejrzany do końca. Spróbuj jeszcze raz.", offline:"Do obejrzenia filmu potrzebny jest internet.", keins:"Teraz nie ma filmu. Tym razem masz to w prezencie!", offen:"Płatność jest w toku. Po potwierdzeniu reklamy znikną.", kauffehler:"Zakup się nie udał. Nic nie zostało odblokowane.", nichts:"Na tym koncie nie znaleziono zakupu.", keinshop:"Sklep jest teraz niedostępny.", vorschau:"Podgląd: w gotowej aplikacji pojawi się tu film reklamowy.", vorschaukauf:"Podgląd: zakup zadziała dopiero w gotowej aplikacji.", werbewahl:"Zmień zgodę na reklamy", datenschutz:"Prywatność", impressum:"Dane wydawcy", nutzung:"Warunki korzystania"},
  en: {los:"Play", zurueck:"Undo", hilfe:"Hint", nochmal:"Restart", neu:"Shuffle", weiter:"Next", level:"Level", zuege:"Moves",
    nacht:"🦉 Still up? Just one level, okay?", fest:"Dead end! Undo a move.", super:["Super!", "Lovely!", "Purrfect!", "Great!", "Wow!"],
    katzen:"Meow mode", einst:"Settings", fach:"Shelf", leer:"empty", verdeckt:"hidden", zu:"locked", sprache:"Language", musik:"Music", klaenge:"Sounds", vibration:"Vibration", liedwahl:"Song", passend:"matches the world",
    ansage:{ruhe:"😌 Relaxed: unlimited moves", zuege:n => `👣 Finish within ${n} moves`, raetsel:"❓ Some pieces are hidden", schloss:"🔒 Complete a shelf to open the lock", bombe:(x, n) => `💣 Sort every ${x} within ${n} moves!`, boss:(x, n) => `👑 Boss level! 💣 ${x} within ${n} moves`},
    siegwort:["The sleepy cat gives a happy yawn. He likes it when everything has its place.", "Everyone is lying next to their friends now. Listen, how quiet it is.", "One of them mumbled “thank you”. Then he fell asleep.", "You carried them so gently. Nobody woke up.", "Tucked in, sorted, loved. In that order.", "Now they're dreaming. Surely about you, too."], auswort:["That was close. The sleepy cat has already fluffed everything up again.", "A little mess is part of it. Try again, no rush."], sieg:"You did it!", rekord:n => `${n} moves`, serie:n => `Win streak: ${n}`, plustipp:"+1 free hint", neuewelt:n => `New world: ${n}`,
    aus:{zuege:"Out of moves!", bombe:"Boom! 💥", fest:"You're stuck!"}, austext:"So close! Rescue the level or try again.", serieweg:n => `Trying again ends your streak of ${n} wins.`, versuch:"Try again", rettung:"+5 moves", rettgratis:"Free rescue: +5 moves",
    sicher:n => `Restart? You will lose your streak of ${n} wins.`, ja:"Restart", nein:"Keep playing",
    tag:"Daily gift", tagtext:(n, t) => `Day ${n} in a row! You get ${t} ${t === 1 ? "hint" : "hints"}.`, tagmorgen:"Come back tomorrow to keep your daily streak.", holen:"Collect",
    welten:"Worlds", auto:"Change automatically", ab:n => "from level " + n, statistik:(s, b, t) => `⭐ ${s}   🔥 Best ${b}   📅 ${t}`,
    frei:n => n + " free", werbefrei:"ad-free", ltitel:"Keep playing!", ltext:"Watch a short video to play 3 more levels. Or pay once and play without ads forever.", ltitel2:"Play without ads", ltext2:"Pay once and never see ads again. All levels are open, and hints and rescues need no video.", ltitel3:"Out of hints", ltext3:"Watch a short video to get 3 new hints.",
    danke:NAME + " is now ad-free. Thank you!", video:"🎬 Watch video: +3 levels", video3:"🎬 Watch video: +3 hints", kauf:p => "No Ads for " + p, restore:"Restore purchase", lzu:"Close", laedt:"One moment …", abbruch:"The video wasn't watched to the end. Please try again.", offline:"You need internet for the video.", keins:"No video available right now. This one is on us!", offen:"Your payment is pending. Ads disappear once it is confirmed.", kauffehler:"The purchase didn't work. Nothing was unlocked.", nichts:"No purchase was found on this account.", keinshop:"The shop can't be reached right now.", vorschau:"Preview: a video ad plays here in the finished app.", vorschaukauf:"Preview: buying only works in the finished app.", werbewahl:"Change ad consent", datenschutz:"Privacy", impressum:"Legal notice", nutzung:"Terms of use"},
  fr: {los:"Jouer", zurueck:"Annuler", hilfe:"Indice", nochmal:"Rejouer", neu:"Mélanger", weiter:"Suivant", level:"Niveau", zuege:"Coups",
    nacht:"🦉 Encore debout ? Juste un niveau ?", fest:"Impasse ! Annule un coup.", super:["Super !", "Joli !", "Ronron !", "Bravo !", "Waouh !"],
    katzen:"Mode miaou", einst:"Paramètres", fach:"Case", leer:"vide", verdeckt:"caché", zu:"verrouillée", sprache:"Langue", musik:"Musique", klaenge:"Sons", vibration:"Vibration", liedwahl:"Chanson", passend:"assortie au monde",
    ansage:{ruhe:"😌 Détente : coups illimités", zuege:n => `👣 Réussis en ${n} coups`, raetsel:"❓ Certaines figurines sont cachées", schloss:"🔒 Remplis une case pour ouvrir le cadenas", bombe:(x, n) => `💣 Range tous les ${x} en ${n} coups !`, boss:(x, n) => `👑 Niveau boss ! 💣 ${x} en ${n} coups`},
    siegwort:["Le chat fatigué bâille de bonheur. Il aime quand chaque chose a sa place.", "Chacun est couché à côté de ses amis. Écoute, quel calme.", "L'un d'eux a murmuré « merci ». Puis il s'est endormi.", "Tu les as portés tout doucement. Personne ne s'est réveillé.", "Bordés, rangés, aimés. Dans cet ordre.", "Maintenant, ils rêvent. De toi aussi, sûrement."], auswort:["C'était tout près. Le chat fatigué a déjà tout remis en place.", "Le désordre, ça arrive. Encore un essai, sans se presser."], sieg:"Réussi !", rekord:n => `${n} coups`, serie:n => `Série de victoires : ${n}`, plustipp:"+1 indice offert", neuewelt:n => `Nouveau monde : ${n}`,
    aus:{zuege:"Plus de coups !", bombe:"Boum ! 💥", fest:"Bloqué !"}, austext:"Si près du but ! Sauve le niveau ou réessaie.", serieweg:n => `Réessayer met fin à ta série de ${n} victoires.`, versuch:"Réessayer", rettung:"+5 coups", rettgratis:"Sauvetage gratuit : +5 coups",
    sicher:n => `Recommencer ? Tu perdras ta série de ${n} victoires.`, ja:"Recommencer", nein:"Continuer",
    tag:"Cadeau du jour", tagtext:(n, t) => `Jour ${n} d'affilée ! Tu reçois ${t} ${t === 1 ? "indice" : "indices"}.`, tagmorgen:"Reviens demain pour continuer ta série.", holen:"Récupérer",
    welten:"Mondes", auto:"Changer automatiquement", ab:n => "dès le niveau " + n, statistik:(s, b, t) => `⭐ ${s}   🔥 Record ${b}   📅 ${t}`,
    frei:n => "Reste " + n, werbefrei:"sans pub", ltitel:"On continue !", ltext:"Regarde une courte vidéo pour jouer 3 niveaux de plus. Ou paie une fois et joue sans pub pour toujours.", ltitel2:"Jouer sans pub", ltext2:"Paie une seule fois et ne vois plus jamais de pub. Tous les niveaux sont ouverts, indices et sauvetages sans vidéo.", ltitel3:"Plus d'indices", ltext3:"Regarde une courte vidéo pour recevoir 3 nouveaux indices.",
    danke:NAME + " est maintenant sans pub. Merci !", video:"🎬 Regarder la vidéo : +3 niveaux", video3:"🎬 Regarder la vidéo : +3 indices", kauf:p => "No Ads pour " + p, restore:"Restaurer l'achat", lzu:"Fermer", laedt:"Un instant …", abbruch:"La vidéo n'a pas été vue jusqu'au bout. Réessaie.", offline:"Il faut internet pour la vidéo.", keins:"Pas de vidéo pour le moment. C'est cadeau !", offen:"Le paiement est en cours. La pub disparaît dès sa confirmation.", kauffehler:"L'achat n'a pas fonctionné. Rien n'a été débloqué.", nichts:"Aucun achat trouvé sur ce compte.", keinshop:"La boutique est injoignable pour le moment.", vorschau:"Aperçu : une vidéo publicitaire passera ici dans l'appli finale.", vorschaukauf:"Aperçu : l'achat ne fonctionne que dans l'appli finale.", werbewahl:"Modifier le consentement pub", datenschutz:"Confidentialité", impressum:"Mentions légales", nutzung:"Conditions d'utilisation"}};
const SPRACHEN = Object.keys(TEXTE);

// ---------- Speicher ----------
const lies = k => { try { return localStorage.getItem(k) } catch { return null } };
let geloescht = false; const merk = (k, v) => { if (geloescht) return; try { localStorage.setItem(k, v) } catch {} };
const zahl = (k, sonst, max = 1e6) => { const n = parseInt(lies(k)); return n >= 0 && n <= max ? n : sonst };
let lang = lies("lang") || (navigator.language || "en").slice(0, 2);
if (!Object.hasOwn(TEXTE, lang)) lang = "en";
const anteil = (k, s) => { const n = parseFloat(lies(k)); return n >= 0 && n <= 1 ? n : s };
let vm = anteil("vm", .7), vt = anteil("vt", .8), vib = lies("vib") !== "0", liedWahl = lies("lied") || "auto";

// ---------- Spielregeln ----------
// Ein Brett s ist eine Liste von Fächern. Ist ein Schloss im Spiel, ist das letzte Fach bis zum ersten vollen Fach gesperrt.
const kopie = s => s.map(a => [...a]);
const sortiert = a => a.length === HOEHE && a.every(x => x === a[0]);
const fertig = s => s.every(a => !a.length || sortiert(a));
const gesperrtesFach = (s, schloss) => schloss && !s.some(sortiert) ? s.length - 1 : -1;
const geht = (s, i, j, schloss = regel.schloss) => i !== j && j !== gesperrtesFach(s, schloss) && s[i].length > 0 && s[j].length < HOEHE && (!s[j].length || s[j].at(-1) === s[i].at(-1));
// Verschiebt alle gleichen Figuren, die oben liegen und noch Platz haben. Verdeckte bleiben liegen.
function zieh(s, i, j, zu = 0) {
  const t = kopie(s), x = t[i].at(-1);
  do t[j].push(t[i].pop()); while (t[i].at(-1) === x && t[j].length < HOEHE && t[i].length > zu);
  return t;
}
// Züge, die etwas bringen: fertige oder einfarbige Fächer nicht in leere umräumen
function zuegeVon(s, schloss = regel.schloss) {
  const z = [], zu = gesperrtesFach(s, schloss), leer = s.findIndex((a, i) => !a.length && i !== zu);
  s.forEach((a, i) => {
    if (!a.length || sortiert(a)) return;
    const rein = a.every(x => x === a[0]);
    s.forEach((b, j) => { if (geht(s, i, j, schloss) && (b.length || (!rein && j === leer))) z.push([i, j]) });
  });
  return z;
}
const schluessel = s => s.map(a => a.join("")).sort().join("|");
// Strahlsuche: findet kurze Lösungen. "bombe" = { sorte, bis }: diese Sorte muss nach höchstens "bis" Zügen fertig sein.
// Zusammenhängende Gruppen zählen: weniger ist besser, volle und leere Fächer geben einen Bonus
const wertung = a => { let n = 0; for (let i = 0; i < a.length; i++) if (a[i] !== a[i - 1]) n++; return n - (sortiert(a) ? .4 : 0) - (a.length ? 0 : .3) };
function loese(start, schloss = regel.schloss, bombe = null, breite = 90) {
  if (fertig(start)) return [];
  let strahl = [{ s: start, n: start.map(a => a.join("")), r: 0, vor: null, zug: null }];
  const gesehen = new Set([schluessel(start)]);
  for (let tiefe = 1; tiefe <= 60 && strahl.length; tiefe++) {
    const neu = [];
    for (const vor of strahl) for (const zug of zuegeVon(vor.s, schloss)) {
      // Nur die zwei veränderten Fächer neu berechnen
      const [i, j] = zug, s = vor.s.slice(), n = vor.n.slice(), a = s[i] = s[i].slice(), b = s[j] = s[j].slice(), x = a.at(-1);
      do b.push(a.pop()); while (a.at(-1) === x && b.length < HOEHE);
      n[i] = a.join(""); n[j] = b.join("");
      const k = n.slice().sort().join("|");
      if (gesehen.has(k)) continue;
      gesehen.add(k);
      if (bombe && tiefe >= bombe.bis && !s.some(a => sortiert(a) && a[0] === bombe.sorte)) continue;
      const z = { s, n, vor, zug, r: vor.r + wertung(a) + wertung(b) - wertung(vor.s[i]) - wertung(vor.s[j]) };
      if (fertig(s)) { const weg = []; for (let q = z; q.vor; q = q.vor) weg.unshift(q.zug); return weg }
      neu.push(z);
    }
    strahl = neu.sort((a, b) => a.r - b.r).slice(0, breite);
  }
  return null;
}

// ---------- Level ----------
// Endlos: Alle 10 Level ein Boss, alle 5 eines zum Ausruhen, dazwischen wechseln die Gefahren und die Züge werden knapper.
const sorten = l => Math.min(3 + Math.floor((l - 1) / 2), 6);
function levelArt(l) {
  if (l < 4) return "ruhe";
  if (l % 10 === 0) return "boss";
  if (l % 5 === 0) return "ruhe";
  return ["zuege", "raetsel", "bombe", "schloss"][(l - 4 - Math.floor(l / 5)) % 4];
}
const RUHE = () => ({ art: "ruhe", max: 0, par: 0, bombe: null, schloss: false });
let level = 1, f = [], anfang = [], alt = [], zuege = 0, zu = [], regel = RUHE(), extra = 0, zurueckRest = 5, gerettet = false;
let wahl = null, tippZug = null, plan = null, meldung = "", katzen = false, klicks = 0, neuFach = -1, neuAb = 0;
let tipps = zahl("tipps", 5, 999), serie = zahl("serie", 0), besteSerie = zahl("beste", 0), sterneGesamt = zahl("sterne", 0), muenzen = zahl("muenzen", 50, 1e7), weltWahl = zahl("welt", -1, WELTEN.length - 1);

const freiAb = i => 1 + i * 2; // Level, ab dem Welt i offen ist
const welt = () => weltWahl >= 0 && level >= freiAb(weltWahl) ? weltWahl : Math.floor((level - 1) / 2) % WELTEN.length;
const figuren = () => katzen ? KATZEN : WELTEN[welt()].figuren;
const maxZuege = () => regel.max ? regel.max + extra : 0;
const bombeRest = () => regel.bombe && !f.some(a => sortiert(a) && a[0] === regel.bombe.sorte) ? regel.bombe.bis + extra - zuege : null;
function ende() {
  if (fertig(f)) return "sieg";
  if (bombeRest() !== null && bombeRest() <= 0) return "bombe";
  if (maxZuege() && zuege >= maxZuege()) return "zuege";
  if (!zuegeVon(f).length && (!zurueckRest || !alt.length)) return "fest";
  return null;
}
const sterne3 = () => !regel.par || zuege <= regel.par + 1 ? 3 : zuege <= regel.par + 4 ? 2 : 1;

function sichere() {
  merk("wlevel", level); merk("frei", frei); merk("tipps", tipps); merk("serie", serie); merk("beste", besteSerie); merk("sterne", sterneGesamt); merk("muenzen", muenzen);
  merk("stand", JSON.stringify({ level, f, anfang, alt, zuege, zu, regel, extra, zurueckRest, gerettet }));
}
function lade() {
  level = Math.max(1, zahl("wlevel", 1));
  try {
    const s = JSON.parse(lies("stand")), ganz = n => Number.isInteger(n) && n >= 0 && n < 1000;
    const gut = b => Array.isArray(b) && b.length > 2 && b.length <= 8 && b.every(a => Array.isArray(a) && a.length <= HOEHE && a.every(x => Number.isInteger(x) && x in BUNT));
    const r = s?.regel, b = r?.bombe;
    if (s && s.level === level && gut(s.f) && gut(s.anfang) && Array.isArray(s.alt) && s.alt.every(gut) && r && Object.hasOwn(TEXTE.de.ansage, r.art) && ganz(r.max) && ganz(r.par)
      && (!b || (ganz(b.sorte) && b.sorte in BUNT && ganz(b.bis))) && Array.isArray(s.zu) && s.zu.length === s.f.length && s.zu.every(ganz) && [s.zuege, s.extra, s.zurueckRest].every(ganz)) {
      ({ f, anfang, alt, zuege, zu, extra, zurueckRest } = s); gerettet = !!s.gerettet;
      regel = { art: r.art, max: r.max, par: r.par, bombe: b ? { sorte: b.sorte, bis: b.bis } : null, schloss: !!r.schloss };
      return true;
    }
  } catch {}
  return false;
}
// Startet das Brett von vorn. Schon aufgedeckte Figuren bleiben offen.
function stelle() {
  f = kopie(anfang); alt = []; zuege = extra = 0; zurueckRest = 5; gerettet = false; wahl = tippZug = null; plan = null; meldung = "";
  sichere(); zeig(); sageAn();
}
// Level werden in einer ruhigen Sekunde vorbereitet, damit beim Wechsel nichts hakt
const vorrat = new Map();
const bereite = l => (window.requestIdleCallback ?? (f => setTimeout(f, 300)))(() => { if (!vorrat.has(l)) { if (vorrat.size > 3) vorrat.clear(); vorrat.set(l, baue(l)) } });
function baue(level) {
  const n = sorten(level), art = levelArt(level);
  let b, p, schloss = art === "schloss";
  for (let versuch = 0; ; versuch++) {
    if (versuch > 60) schloss = false;
    const x = Array.from({ length: n * HOEHE }, (_, i) => i % n);
    for (let i = x.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [x[i], x[j]] = [x[j], x[i]] }
    b = Array.from({ length: n }, (_, i) => x.slice(i * HOEHE, (i + 1) * HOEHE)); b.push([], []);
    if (!b.some(sortiert) && (p = loese(b, schloss, null, versuch > 20 ? 40 : 90))) return { b, p, schloss };
  }
}
function mische() {
  const art = levelArt(level), { b, p, schloss } = vorrat.get(level) ?? baue(level);
  vorrat.delete(level);
  const luft = Math.max(3, 8 - Math.floor(level / 15)); // mit der Zeit immer knapper
  regel = { ...RUHE(), art, par: p.length, schloss };
  const versteckt = art === "raetsel" || art === "boss";
  zu = b.map(a => versteckt && a.length ? 2 : 0);
  if (art !== "ruhe") regel.max = p.length + luft + (versteckt ? 5 : 0) + (art === "bombe" || art === "schloss" ? 2 : 0);
  if (art === "bombe" || art === "boss") {
    // Die Bombe liegt auf der Sorte, die im Lösungsweg zuerst fertig wird
    let s = b, k = 0; for (; !s.some(sortiert); k++) s = zieh(s, ...p[k]);
    regel.bombe = { sorte: s.find(sortiert)[0], bis: k + Math.max(3, luft - 2) + (versteckt ? 3 : 0) };
  }
  anfang = b; stelle(); plan = p;
  setTimeout(() => bereite(level), 1500);
}
// Allererstes Level: die ersten drei Züge zeigt das Spiel kostenlos vor
const ANFANG = { de: "Tippe erst auf das eine, dann auf das andere markierte Fach. Gleiche kommen zusammen!", pl: "Dotknij najpierw jednej, potem drugiej zaznaczonej przegródki. Łącz takie same!", en: "Tap one marked shelf, then the other. Put matching ones together!", fr: "Touche une case marquée, puis l'autre. Mets ensemble les mêmes !" };
for (const l in ANFANG) TEXTE[l].anfang = ANFANG[l];
function zeigAnfang() { if (level === 1 && zuege < 3 && !ende() && (plan ??= loese(f))?.length) { tippZug = plan[0]; meldung = "anfang" } }
const ansageText = () => {
  const t = TEXTE[lang].ansage[regel.art], x = regel.bombe && figuren()[regel.bombe.sorte];
  return typeof t !== "function" ? t : regel.bombe ? t(x, regel.bombe.bis + extra) : t(maxZuege());
};
function sageAn() {
  if (!$("start").hidden || seite) return;
  const a = $("ansage"); a.textContent = ansageText(); a.classList.remove("an"); void a.offsetWidth; a.classList.add("an");
}

// ---------- Freie Level, Werbung und Kauf ----------
// Die App liefert window.CozyNativ (siehe src/nativ.js). Im Browser fehlt es: dann läuft eine Vorschau ohne Werbung und Kauf.
const PAKET = 3; // so viele Level gibt es am Anfang und pro Video
const nativ = window.CozyNativ ?? null;
let frei = zahl("frei", PAKET, PAKET), beschaeftigt = false, ladenText = "", grund = null; // grund: level, tipp oder null
const werbefrei = () => !!nativ?.werbefrei;

// Zeigt ein Video und liefert, ob es die Belohnung gibt. "notiz" bekommt den Schlüssel der Meldung.
async function holeVideo(notiz) {
  if (werbefrei()) return true;
  if (!nativ) { notiz("vorschau"); return true }
  Musik.pause();
  let r;
  try { r = await nativ.video() } catch { r = "keinshop" } finally { Musik.weiter() }
  if (r !== "belohnt") notiz(r); // abbruch, offline, keins
  return r === "belohnt" || r === "keins";
}
function oeffneLaden(g) { grund = g; ladenText = ""; zeigLaden(); if (!$("laden").open) $("laden").showModal() }
function zeigLaden() {
  const t = TEXTE[lang], wf = werbefrei(), preis = nativ ? nativ.preis : "1,99 €";
  $("ltitel").textContent = grund === "level" ? t.ltitel : grund === "tipp" ? t.ltitel3 : t.ltitel2;
  $("ltext").textContent = wf ? t.danke : grund === "level" ? t.ltext : grund === "tipp" ? t.ltext3 : t.ltext2;
  $("video").textContent = grund === "tipp" ? t.video3 : t.video; $("video").hidden = wf || !grund;
  $("kauf").textContent = preis ? t.kauf(preis) : t.keinshop; $("kauf").hidden = wf;
  $("restore").textContent = t.restore; $("restore").hidden = wf || !nativ;
  $("lzu").textContent = t.lzu; $("lkaufinfo").textContent = Recht.kauf(lang); $("lkaufinfo").hidden = wf;
  $("lmeldung").textContent = ladenText && t[ladenText];
  for (const id of ["video", "restore", "lzu"]) $(id).disabled = beschaeftigt;
  $("kauf").disabled = beschaeftigt || !preis;
  $("shop").lastChild.textContent = wf ? t.werbefrei : t.frei(frei);
}
// Führt eine Shop-Aktion aus und sperrt solange die Knöpfe, damit nichts doppelt läuft
async function imLaden(aktion) {
  if (beschaeftigt) return;
  beschaeftigt = true; ladenText = "laedt"; zeigLaden();
  let text = "";
  try { text = await aktion() } catch { text = "keinshop" }
  beschaeftigt = false; ladenText = text || ""; zeigLaden();
}
$("video").onclick = () => imLaden(async () => {
  let text = "";
  const g = grund, ok = await holeVideo(t => { text = t });
  if (!ok) return text;
  const geschenk = text === "keins"; // kein Video da: etwas weniger, dafür muss niemand warten
  if (g === "tipp") { tipps += geschenk ? 1 : 3; Musik.klang("geschenk") } else frei = geschenk ? 1 : PAKET;
  sichere(); grund = null; g === "level" ? naechstes() : zeig();
  if (!text) $("laden").close();
  return text;
});
$("kauf").onclick = () => imLaden(async () => {
  if (!nativ) return "vorschaukauf";
  const r = await nativ.kaufe(); // gekauft, abgebrochen, offen oder kauffehler
  return r === "gekauft" || r === "abgebrochen" ? "" : r;
});
$("restore").onclick = () => imLaden(async () => await nativ.wiederherstellen() ? "" : "nichts");
$("lzu").onclick = () => $("laden").close();
$("laden").addEventListener("cancel", e => { if (beschaeftigt) e.preventDefault() });
$("laden").addEventListener("close", () => {
  if (grund === "level") werbefrei() ? naechstes() : pruefeEnde(0);
  grund = null;
});
$("shop").onclick = () => oeffneLaden(null);
$("werbewahl").onclick = () => nativ?.werbewahl().catch(() => {});

// ---------- Sieg und Niederlage ----------
function naechstes() { if (fertig(f)) { level++; mische(); purzeln() } }
let ergebnisUhr = 0, lohn = [];
// Öffnet nach kurzer Pause das passende Fenster, damit man die Animation noch sieht
function pruefeEnde(ms = 900) {
  clearTimeout(ergebnisUhr);
  if (ende() && $("start").hidden) ergebnisUhr = setTimeout(() => { if (ende() && seite) angesagt = false; else if (ende()) { zeigErgebnis(); if (!$("ergebnis").open) $("ergebnis").showModal() } }, ms);
}
function zeigErgebnis(notiz = "") {
  const e = ende(), t = TEXTE[lang], sieg = e === "sieg", wf = werbefrei();
  if (!e) return;
  $("ergebnis").className = sieg ? "sieg" : "verloren";
  $("esterne").replaceChildren(...(sieg ? [0, 1, 2] : []).map(i => { const s = document.createElement("span"); s.textContent = "⭐"; s.className = i < sterne3() ? "an" : ""; s.style.setProperty("--i", i); return s }));
  $("etitel").textContent = sieg ? t.sieg : t.aus[e];
  $("etext").textContent = sieg ? `${t.siegwort[(level * 7 + zuege) % 6]} ${t.level} ${level}, ${t.rekord(zuege)}.` : (Math.random() < .5 ? t.austext : t.auswort[Math.random() * 2 | 0]);
  $("elohn").replaceChildren(...(sieg ? [["🔥", t.serie(serie)], ...lohn.map(l => l.m ? ["🪙", pt().muenzenplus(l.m)] : l.d ? ["🎀", pt().frei(dingName(l.d))] : l === "tuete" ? ["🎒", ht().tuete] : l === "tipp" ? ["💡", t.plustipp] : ["🗺️", t.neuewelt(WELTEN[l].namen[SPRACHEN.indexOf(lang)])])] : serie ? [["🔥", t.serieweg(serie)]] : [])
    .map(([i, x]) => { const p = document.createElement("p"); p.textContent = i + " " + x; return p }));
  $("emeldung").textContent = notiz && t[notiz];
  $("weiter").textContent = t.weiter; $("weiter").hidden = !sieg;
  $("rettung").textContent = wf ? t.rettgratis : "🎬 " + t.rettung; $("rettung").hidden = sieg || gerettet; $("rettung").disabled = $("versuch").disabled = beschaeftigt;
  $("versuch").textContent = t.versuch; $("versuch").hidden = sieg;
}
$("ergebnis").addEventListener("cancel", e => e.preventDefault());
$("weiter").onclick = () => { $("ergebnis").close(); lohn = []; if (werbefrei() || frei > 0) naechstes(); else oeffneLaden("level") };
$("versuch").onclick = () => { $("ergebnis").close(); serie = 0; stelle(); purzeln() };
$("rettung").onclick = async () => {
  if (beschaeftigt || gerettet) return;
  beschaeftigt = true; zeigErgebnis("laedt");
  let text = "";
  const ok = await holeVideo(t => { text = t });
  beschaeftigt = false;
  if (!ok) return zeigErgebnis(text);
  // Neben den Zügen gibt es auch Rücknahmen, damit man aus einer Sackgasse herauskommt
  gerettet = true; extra += 5; zurueckRest = Math.max(zurueckRest, 3); plan = null; meldung = text;
  $("ergebnis").close(); sichere(); zeig(); Musik.klang("geschenk");
};
// Neustart mitten im Level kostet die Serie, sonst wäre sie nichts wert
let danach = null;
function neustart(aktion) {
  if (serie && alt.length && !fertig(f)) {
    danach = aktion; const t = TEXTE[lang];
    $("ftext").textContent = "🔥 " + t.sicher(serie); $("fja").textContent = t.ja; $("fnein").textContent = t.nein; $("frage").showModal();
  } else aktion();
}
$("fja").onclick = () => { $("frage").close(); serie = 0; danach?.() };
$("fnein").onclick = () => $("frage").close();

// ---------- Tagesgeschenk ----------
const tagText = d => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
let tagSerie = zahl("tagserie", 0);
function pruefeTag() {
  const heute = new Date(), gestern = new Date(heute.getFullYear(), heute.getMonth(), heute.getDate() - 1), letzter = lies("tag");
  if (letzter === tagText(heute)) return;
  const n = letzter === tagText(gestern) ? tagSerie + 1 : 1, geschenk = Math.min(1 + Math.floor((n - 1) % 7 / 2), 3), t = TEXTE[lang];
  $("ttitel").textContent = "🎁 " + t.tag; $("ttext").textContent = t.tagtext(n, geschenk); $("tmorgen").textContent = t.tagmorgen; $("tholen").textContent = t.holen;
  $("ttage").replaceChildren(...Array.from({ length: 7 }, (_, i) => { const e = document.createElement("span"); e.textContent = i < (n - 1) % 7 + 1 ? "😺" : i === 6 ? "🎁" : i + 1; e.className = i < (n - 1) % 7 + 1 ? "an" : ""; return e }));
  $("tholen").onclick = () => {
    tagSerie = n; tipps += geschenk; merk("tag", tagText(heute)); merk("tagserie", n); sichere();
    $("tag").close(); Musik.klang("geschenk"); regen(14, ["💡", "🎁", "✨"]); zeig();
  };
  $("tag").showModal();
}

// ---------- Welten ----------
function zeigWelten() {
  const t = TEXTE[lang], sp = SPRACHEN.indexOf(lang);
  $("wtitel").textContent = t.welten; $("wstat").textContent = t.statistik(sterneGesamt, besteSerie, tagSerie); $("wzu").textContent = t.lzu;
  const knopf = (i, bild, name, zusatz, offen) => {
    const b = document.createElement("button"), e = document.createElement("i"), n = document.createElement("b"), s = document.createElement("small");
    b.className = "welt" + (weltWahl === i ? " wahl" : ""); b.disabled = !offen; setzeFigur(e, offen ? bild : "🔒"); n.textContent = name; s.textContent = zusatz;
    if (i >= 0) b.style.background = WELTEN[i].himmel;
    b.setAttribute("aria-pressed", weltWahl === i); b.append(e, n, s);
    b.onclick = () => { weltWahl = i; merk("welt", i); $("welten").close(); zeig() };
    return b;
  };
  $("wliste").replaceChildren(knopf(-1, "🔀", t.auto, "", true), ...WELTEN.map((w, i) => { const offen = level >= freiAb(i); return knopf(i, w.figuren[0], w.namen[sp], offen ? "" : t.ab(freiAb(i)), offen) }));
}
$("info").onclick = () => { zeigWelten(); $("welten").showModal() };
$("wzu").onclick = () => $("welten").close();

// ---------- Anzeige ----------
function zeig() {
  const t = TEXTE[lang], w = welt(), fig = figuren(), e = ende(), sperre = gesperrtesFach(f, regel.schloss), bombe = bombeRest();
  male(w); $("szene").classList.toggle("jubel", e === "sieg");
  Musik.lied(liedWahl === "auto" ? WELTEN[w].lied : liedWahl, WELTEN[w].lied);
  document.documentElement.lang = lang;

  const fokus = [...$("brett").children].indexOf(document.activeElement);
  $("brett").replaceChildren(...f.map((a, i) => {
    const b = document.createElement("button"), voll = sortiert(a) && !(zu[i] > 0);
    b.className = "fach" + (wahl === i ? " wahl" : "") + (voll ? " voll" : "") + (tippZug?.includes(i) ? " tipp" : "") + (i === sperre ? " zu" : "") + (voll && i === neuFach ? " feier" : "");
    b.setAttribute("aria-label", `${t.fach} ${i + 1}: ${i === sperre ? t.zu : a.map((x, k) => k < zu[i] ? t.verdeckt : fig[x]).join(" ") || t.leer}`);
    b.setAttribute("aria-pressed", wahl === i);
    a.forEach((x, k) => {
      const s = document.createElement("span"), blind = k < zu[i];
      setzeFigur(s, blind ? "❓" : fig[x]); s.style.setProperty("--f", blind ? "#f0dcc2" : BUNT[x]); s.style.setProperty("--i", k);
      if (!blind && bombe !== null && x === regel.bombe.sorte) { const m = document.createElement("i"); m.className = "marke"; setzeFigur(m, "💣"); s.append(m) }
      if (i === neuFach && k >= neuAb) s.classList.add("neu");
      b.append(s);
    });
    if (i === sperre) { const m = document.createElement("i"); m.className = "schloss"; setzeFigur(m, "🔒"); b.append(m) }
    b.onclick = () => tippe(i);
    return b;
  }));
  $("brett").style.setProperty("--spalten", f.length <= 6 ? 3 : 4);
  if (fokus >= 0) $("brett").children[fokus]?.focus({ preventScroll: true });
  neuFach = -1;

  $("los").textContent = t.los;
  for (const id of ["zurueck", "hilfe", "nochmal", "neu"]) $(id).querySelector("b").textContent = t[id];
  $("zurueck").querySelector("small").textContent = zurueckRest; $("hilfe").querySelector("small").textContent = tipps || "+";
  document.querySelectorAll("[data-t]").forEach(x => { x.textContent = t[x.dataset.t] });
  $("lied").options[0].textContent = t.passend;
  $("zahn").setAttribute("aria-label", t.einst);
  $("werbewahl").textContent = t.werbewahl; $("werbewahl").hidden = !nativ?.wahlNoetig || werbefrei();
  for (const id of ["datenschutz", "impressum", "nutzung"]) $(id).textContent = t[id];
  $("recht").hidden = !nativ; $("rechtwahl").textContent = Recht.wort(lang);
  $("info").textContent = `🗺️ ${katzen ? t.katzen : WELTEN[w].namen[SPRACHEN.indexOf(lang)]}, ${t.level} ${level}`;
  const knapp = maxZuege() && maxZuege() - zuege <= 3;
  $("status").replaceChildren(...[[`👣 ${t.zuege}: ${zuege}${maxZuege() ? "/" + maxZuege() : ""}`, knapp], bombe !== null && [`💣 ${fig[regel.bombe.sorte]} ${Math.max(0, bombe)}`, bombe <= 3], serie > 0 && [`🔥 ${serie}`]].filter(Boolean)
    .map(([x, eng]) => { const s = document.createElement("span"); const z = bombe !== null && x.startsWith("💣"); if (z) { const e = document.createElement("i"); setzeFigur(e, fig[regel.bombe.sorte]); s.append("💣 ", e, " " + Math.max(0, bombe)) } else s.textContent = x; if (eng) s.className = "eng"; return s }));
  $("meldung").textContent = meldung ? t[meldung] : "";
  $("zurueck").disabled = !alt.length || !zurueckRest || !!e; $("nochmal").disabled = !alt.length; $("hilfe").disabled = !!e;
  $("muenzen").textContent = "🪙 " + muenzen; $("boerse").setAttribute("aria-label", pt().markt + ", " + pt().stand(muenzen));
  zeigLaden(); zeigHeimKnoepfe();
  if ($("ergebnis").open) zeigErgebnis();
}
// Lässt die verschobenen Figuren im Bogen von Fach zu Fach hüpfen
const ruhig = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
function huepfe(von) {
  if (ruhig()) return;
  document.querySelectorAll(".fach span.neu").forEach((e, i) => {
    const z = e.getBoundingClientRect(), dx = von.left - z.left, dy = von.top - z.top;
    e.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: `translate(${dx / 2}px,${Math.min(dy, 0) - 46}px) rotate(${dx > 0 ? 10 : -10}deg) scale(1.12)`, offset: .5 }, { transform: "translateY(0) scale(1.08,.88)", offset: .85 }, { transform: "none" }],
      { duration: 340, delay: i * 45, easing: "ease-out", fill: "backwards" });
  });
}

// Kleiner Kater, der das Brett durcheinanderwirbelt
const KATER = `<svg viewBox="-60 -62 120 110">${kopfTier(TIERE["😺"])}${paar(tw("M-52 32Q-60 10-42 8Q-24 10-28 30Q-40 42-52 32Z", "#e5b277"))}</svg>`;
let tanzt = false;
function helfer(inhalt, svg = false) { const e = document.createElement("div"); e.className = "helfer"; if (svg) e.innerHTML = inhalt; else e.textContent = inhalt; document.body.append(e); return e }
// Figuren purzeln von oben in ihre Fächer
function purzeln() {
  if (ruhig()) return;
  document.querySelectorAll(".fach").forEach((b, i) => [...b.children].forEach((e, k) => e.animate([{ transform: `translateY(${-160 - k * 30}px) rotate(${i % 2 ? 40 : -40}deg)`, opacity: 0 }, { transform: "translateY(0) scale(1.14,.8)", opacity: 1, offset: .7 }, { transform: "translateY(-7px) scale(.96,1.05)", offset: .85 }, { transform: "none" }],
    { duration: 520, delay: i * 45 + k * 70, easing: "ease-in", fill: "backwards" })));
}
// Mischen: alles wirbelt um den Kater herum, dann purzelt das neue Brett herein
async function wirbel(aktion) {
  if (tanzt) return;
  if (ruhig()) return aktion();
  tanzt = true; Musik.klang("wirbel"); brumm([20, 40, 20, 40, 20]);
  const r = $("brett").getBoundingClientRect(), mx = r.left + r.width / 2, my = r.top + r.height / 2, k = helfer(KATER, true);
  k.animate([[0, 0, .2], [.18, 0, 1.15], [.35, -14, 1], [.55, 14, 1.05], [.75, -14, 1], [.9, 0, 1.2], [1, 0, 0]].map(([offset, w, s]) => ({ offset, transform: `translate(${mx - 65}px,${my - 60}px) rotate(${w}deg) scale(${s})` })), { duration: 1050, fill: "forwards" });
  const tanz = [...document.querySelectorAll(".fach span")].map((e, i) => {
    const q = e.getBoundingClientRect(), dx = q.left + q.width / 2 - mx, dy = q.top + q.height / 2 - my, w = Math.atan2(dy, dx), d = Math.hypot(dx, dy);
    return e.animate([0, .25, .5, .75, 1].map(x => { const a = w + x * 5, n = d * (1 - x) + 62 * x; return { transform: `translate(${Math.cos(a) * n - dx}px,${Math.sin(a) * n - dy}px) rotate(${x * 540}deg) scale(${1 - x * .75})`, opacity: x === 1 ? 0 : 1 } }), { duration: 820, delay: i * 9, easing: "ease-in", fill: "forwards" }).finished;
  });
  await Promise.all(tanz).catch(() => {});
  setTimeout(() => k.remove(), 250);
  tanzt = false; aktion(); purzeln();
}
// Tipp: eine Pfote zeigt den Zug
function pfote(i, j) {
  if (ruhig()) return;
  const [a, b] = [i, j].map(n => { const r = $("brett").children[n].getBoundingClientRect(); return [r.left + r.width / 2 - 20, r.top + r.height * .55] }), e = helfer("🐾");
  const an = (p, dy, s) => ({ transform: `translate(${p[0]}px,${p[1] + dy}px) scale(${s}) rotate(${b[0] > a[0] ? 18 : -18}deg)` });
  e.animate([{ ...an(a, 60, .3), opacity: 0 }, { ...an(a, 0, 1.1), opacity: 1, offset: .15 }, { ...an(a, 6, .85), offset: .25 }, { ...an([(a[0] + b[0]) / 2, Math.min(a[1], b[1]) - 70], 0, 1.15), offset: .5 }, { ...an(b, 0, 1.1), offset: .72 }, { ...an(b, 6, .85), opacity: 1, offset: .84 }, { ...an(b, 0, 1.3), opacity: 0 }], { duration: 1300, easing: "ease-in-out" }).onfinish = () => e.remove();
  const l = $("hilfe").getBoundingClientRect(); for (let n = 0; n < 6; n++) {
    const s = document.createElement("div"); s.className = "funke"; s.textContent = n % 2 ? "✨" : "💡"; s.style.cssText = `left:${l.left + l.width / 2 - 10}px;top:${l.top}px`; document.body.append(s);
    s.animate([{ transform: "scale(.3)" }, { transform: `translate(${(n - 2.5) * 22}px,-56px) scale(1.1)`, opacity: 1, offset: .6 }, { transform: `translate(${(n - 2.5) * 28}px,-30px) scale(.5)`, opacity: 0 }], { duration: 800, delay: n * 40, easing: "ease-out" }).onfinish = () => s.remove();
  }
}

// ---------- Eingaben ----------
function tippe(i) {
  if (tanzt) return;
  if (ende()) return pruefeEnde(0);
  meldung = "";
  if (wahl === null) {
    if (f[i].length && !sortiert(f[i])) { wahl = i; Musik.klang("nimm") }
    return zeig();
  }
  if (!geht(f, wahl, i)) { wahl = i !== wahl && f[i].length && !sortiert(f[i]) ? i : null; return zeig() }
  const von = $("brett").children[wahl].lastElementChild.getBoundingClientRect(), sperreVorher = gesperrtesFach(f, regel.schloss);
  plan = plan?.[0]?.[0] === wahl && plan[0][1] === i ? plan.slice(1) : null;
  alt.push(kopie(f)); neuFach = i; neuAb = f[i].length;
  const quelle = wahl;
  const nach = zieh(f, wahl, i, zu[wahl]);
  if (zieh(f, wahl, i)[wahl].length !== nach[wahl].length) plan = null; // verdeckte blieben liegen: Plan passt nicht mehr
  f = nach; zuege++; wahl = tippZug = null;
  if (zu[quelle] >= f[quelle].length) zu[quelle] = Math.max(0, f[quelle].length - 1); // oberste Figur aufdecken
  const e = ende(), x = f[i][0], voll = sortiert(f[i]), luft = WELTEN[welt()].luft.filter(l => l.length <= 3);
  if (voll) zaehle("faecher");
  if (e === "sieg") gewonnen(luft);
  else if (e) { Musik.klang(e === "bombe" ? "bumm" : "aus"); brumm([120, 60, 200]); wackle(e === "bombe") }
  else if (voll) { Musik.klang("fach"); brumm(40) }
  else { Musik.klang("leg"); brumm(15) }
  if (!e && !zuegeVon(f).length) meldung = "fest";
  zeigAnfang(); sichere(); zeig(); huepfe(von);
  if (voll) { const r = $("brett").children[i].getBoundingClientRect(); lobe(r, figuren()[x]) }
  if (sperreVorher >= 0 && gesperrtesFach(f, regel.schloss) < 0) { $("brett").lastElementChild.classList.add("auf"); Musik.klang("geschenk") }
  pruefeEnde(e === "sieg" ? 1300 : 900);
}
function gewonnen(luft) {
  frei = Math.max(0, frei - 1); serie++; besteSerie = Math.max(besteSerie, serie); sterneGesamt += sterne3(); lohn = [];
  // Münzen: 5 pro Level, 2 je Stern, 15 extra für einen Boss
  const m = 5 + 2 * sterne3() + (regel.art === "boss" ? 15 : 0); muenzen += m; lohn.push({ m });
  if (siegZaehlen()) lohn.push("tuete");
  if (serie % 3 === 0) { tipps++; lohn.push("tipp") }
  neuFrei(level + 1).forEach(d => lohn.push({ d }));
  const n = WELTEN.findIndex((_, i) => freiAb(i) === level + 1); if (n > 0) lohn.push(n);
  Musik.klang("sieg"); brumm([60, 50, 60]); setTimeout(() => bereite(level + 1), 1400); regen(24, [...luft, ...figuren()]);
}
$("zurueck").onclick = () => {
  if (!alt.length || !zurueckRest || ende() || tanzt) return;
  const jetzt = f; f = alt.pop(); zuege--; zurueckRest--; wahl = tippZug = plan = null; meldung = "";
  const her = jetzt.findIndex((a, i) => a.length > f[i].length), von = $("brett").children[her].lastElementChild.getBoundingClientRect();
  neuFach = f.findIndex((a, i) => a.length > jetzt[i].length); neuAb = jetzt[neuFach].length;
  Musik.klang("nimm"); sichere(); zeig(); huepfe(von);
};
$("hilfe").onclick = () => {
  if (ende() || tanzt) return;
  if (tippZug) { wahl = tippZug[0]; return zeig() } // derselbe Tipp kostet nicht doppelt
  if (!tipps) { if (!werbefrei()) return oeffneLaden("tipp"); tipps = 3 }
  const b = bombeRest();
  plan ??= loese(f, regel.schloss, b === null ? null : { sorte: regel.bombe.sorte, bis: b - 1 }) ?? loese(f);
  wahl = null;
  if (plan?.length) { tippZug = plan[0]; wahl = tippZug[0]; meldung = ""; tipps--; Musik.klang("tipp"); sichere() } else meldung = "fest";
  zeig(); if (tippZug) pfote(...tippZug);
};
$("nochmal").onclick = () => neustart(() => { if (tanzt) return; stelle(); purzeln(); Musik.klang("leg") });
$("neu").onclick = () => neustart(() => wirbel(mische));
$("status").onclick = () => { if (++klicks % 5 === 0) { katzen = !katzen; zeig() } };

function menue(auf) { $("menue").hidden = !auf; $("zahn").setAttribute("aria-expanded", auf) }
$("zahn").onclick = () => menue($("menue").hidden);
document.addEventListener("pointerdown", e => { if (!e.target.closest("#menue,#zahn")) menue(false) });
document.addEventListener("keydown", e => { if (e.key === "Escape") menue(false) });
$("sprache").value = lang;
$("sprache").onchange = e => { lang = e.target.value; merk("lang", lang); zeig() };
for (const [k, l] of Object.entries({ ...STUECKE, ...LIEDER })) $("lied").add(new Option("♪ " + l.name, k));
if (![...$("lied").options].some(o => o.value === liedWahl)) liedWahl = "auto";
$("lied").value = liedWahl;
$("lied").onchange = e => { liedWahl = e.target.value; merk("lied", liedWahl); zeig() };
Musik.laut(vm, vt);
$("vm").value = vm; $("vm").oninput = e => { vm = +e.target.value; merk("vm", vm); Musik.laut(vm, vt) };
$("vt").value = vt; $("vt").oninput = e => { vt = +e.target.value; merk("vt", vt); Musik.laut(vm, vt) };
$("vt").onchange = () => Musik.klang("leg");
$("vib").checked = vib; $("vib").onchange = e => { vib = e.target.checked; merk("vib", +vib); brumm(30) };

// ---------- Effekte ----------
function brumm(m) { if (vib && navigator.vibrate) navigator.vibrate(m) }
function regen(n, was) {
  if (ruhig()) return;
  // In kleinen Portionen, damit nicht alle auf einmal gezeichnet werden müssen
  for (let i = 0; i < n; i++) setTimeout(() => {
    const e = document.createElement("div");
    e.className = "flug"; setzeFigur(e, was[i % was.length]);
    e.style.cssText = `left:${Math.random() * 94}vw;font-size:${1.1 + Math.random()}rem;--x:${Math.random() * 120 - 60}px`;
    e.onanimationend = () => e.remove();
    document.body.append(e);
  }, i * 36);
}
// Volles Fach: Lob und Figuren, die herausspringen
function lobe(r, figur) {
  const w = TEXTE[lang].super, l = document.createElement("div");
  l.className = "lob"; l.textContent = w[Math.random() * w.length | 0]; l.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top}px`;
  l.onanimationend = () => l.remove(); document.body.append(l);
  if (ruhig()) return;
  for (let i = 0; i < 9; i++) {
    const e = document.createElement("div"), a = Math.PI * (1.1 + .8 * i / 8), d = 60 + Math.random() * 50;
    e.className = "funke"; setzeFigur(e, i % 3 ? "✨" : figur); e.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top + 30}px`;
    document.body.append(e);
    e.animate([{ transform: "translate(-50%,0) scale(.4)", opacity: 1 }, { transform: `translate(calc(-50% + ${Math.cos(a) * d}px),${Math.sin(a) * d}px) scale(1.2)`, opacity: 1, offset: .6 }, { transform: `translate(calc(-50% + ${Math.cos(a) * d * 1.2}px),${Math.sin(a) * d * .5}px) scale(.6)`, opacity: 0 }], { duration: 850, easing: "ease-out" }).onfinish = () => e.remove();
  }
}
function wackle(knall) {
  if (ruhig()) return;
  document.querySelector("main").animate([0, -9, 8, -6, 4, 0].map(x => ({ transform: `translateX(${x}px)` })), 420);
  if (knall) regen(16, ["💥", "💨", "🔥"]);
}

// ---------- Start (der Aufruf steht am Ende von profil.js) ----------
$("los").onclick = () => {
  $("start").hidden = true; document.querySelector("main").inert = false;
  Musik.start();
  const h = new Date().getHours();
  if (h >= 22 || h < 5) meldung = "nacht";
  zeig();
  const los = pruefeTag; // Level-Ansage und Ergebnis kommen, sobald man zum Spiel wischt
  if (lies("profil")) los(); else { nachProfil = los; oeffneProfil() }
};
document.addEventListener("visibilitychange", () => document.hidden ? Musik.pause() : Musik.weiter());
