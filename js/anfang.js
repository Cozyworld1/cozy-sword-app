// Der ruhige Anfang: zehn kleine Nächte ohne Menüs, danach kommt eins nach dem anderen dazu. Neue Regeln lernt man durch Mitmachen.
import { aufbau, ERSTE } from "./brett.js";
export { ERSTE };
// Ab welchem Level was da ist. sanft = 1 haben nur neue Spielstände, alte behalten alles
export const AB = { heim: 11, laden: 11, werbung: 11, gaeste: 12, tag: 14, arten: 16 }, KNOPF = { zurueck: 3, tipp: 5, neustart: 6, mischen: 7 };
export const offen = (S, k) => !S.sanft || S.lv >= AB[k], frueh = S => !!S.sanft && S.lv <= ERSTE;
// Nach welchem erreichten Level ein Kärtchen etwas Neues zeigt: [Level, Name, Bild]
export const NEUES = [[12, "gaeste"], [14, "tag"], [16, "arten"], [21, "dach"], [46, "kueche"], [76, "garten"]];
// Wer in welcher der ersten Nächte dabei ist: anfangs zwei, dann kommt immer wieder ein neues Gesicht dazu
export const REIHE = ["rubi", "zitra", "bluma", "stups", "raupi", "pflaumi"], NEULING = { 2: "bluma", 5: "stups", 9: "raupi", 10: "pflaumi" };
// Wer im Haus hinter welchem Fenster schläft
export const FENSTER = ["rubi", "bluma", "zitra", "hopsi", "stups", "quaki", "fips", "schuhu", "raupi", "pflaumi"];

// ---------- Neue Regeln zum Mitmachen: ein winziges Brett, zwei oder drei Handgriffe ----------
// f = Betten von unten nach oben, zu = verdeckte Gäste je Bett, s = Schritte [von, nach, Text, Gast im Text]
const VIER = [[1, 0], [0, 0, 0], [1, 1, 1]];
export const UEBUNG = {
  raetsel: { f: VIER, zu: [1, 0, 0], s: [[0, 1, "u_raetsel1", 0], [0, 2, "u_raetsel2", 1]] },
  schloss: { f: [...VIER, []], zu: [0, 0, 0, 0], r: { schloss: 3 }, s: [[0, 1, "u_schloss1", 0], [0, 2, "u_schloss2", 1]] },
  zuege: { f: VIER, zu: [0, 0, 0], r: { max: 2 }, s: [[0, 1, "u_zuege1", 0], [0, 2, "u_zuege2", 1]] },
  wecker: { f: VIER, zu: [0, 0, 0], r: { wecker: { sorte: 0, bis: 2 } }, s: [[0, 1, "u_wecker1", 0], [0, 2, "u_wecker2", 1]] },
  sofa: { f: [[0, 0, 0, 1], [1, 1, 1, 0], []], zu: [0, 0, 0], r: { sofa: 2 }, s: [[0, 2, "u_sofa1", 1], [1, 0, "u_sofa2", 0], [2, 1, "u_sofa3", 1]] },
  hoch: { f: [[1, 0], [0, 0, 0, 0], [1, 1, 1, 1]], zu: [0, 0, 0], s: [[0, 1, "u_hoch1", 0], [0, 2, "u_hoch2", 1]] }
};
export const KOMBI = { mond: ["raetsel", "wecker"], dunkel: ["raetsel", "schloss"], eile: ["wecker", "sofa"] };
export function uebungsbrett(art) { const u = UEBUNG[art], r = { ...aufbau("ruhe", 2), art, h: art === "hoch" ? 5 : 4, sofa: -1, schloss: -1, max: 0, wecker: null, ...u.r }; return { f: u.f.map(a => a.slice()), anfang: u.f.map(a => a.slice()), r, zu: u.zu.slice(), zuege: 0, extra: 0, alt: [], plan: null } }

// ---------- Texte: Deutsch, Englisch, Französisch, Polnisch ----------
export const ATEXT = {
  // Die ersten drei Nächte
  l_nimm: ["Hier liegen alle durcheinander. Tipp auf {x}.", "Everyone's in the wrong bed. Tap {x}.", "Tout le monde est mélangé. Touche {x}.", "Wszyscy leżą nie tam, gdzie trzeba. Dotknij: {x}."],
  l_leer: ["Und jetzt auf das leere Bett.", "And now tap the empty bed.", "Et maintenant, touche le lit vide.", "A teraz dotknij pustego łóżka."],
  l_freunde: ["{x} möchte zu den anderen. Tipp auf {x}.", "{x} wants to join the others. Tap {x}.", "{x} veut rejoindre les autres. Touche {x}.", "{x} chce do reszty. Dotknij: {x}."],
  l_dazu: ["Genau. Und jetzt auf das Bett der Freunde.", "That's it. Now tap the friends' bed.", "C'est ça. Touche le lit des copains.", "Dobrze. Teraz dotknij łóżka przyjaciół."],
  l_voll: ["Vier Gleiche, und schon schlafen sie! Hol noch {x} dazu.", "Four of a kind, and they're asleep! Now bring {x} over.", "Quatre pareils, et ils dorment déjà ! Ramène aussi {x}.", "Czterech takich samych i już śpią! Teraz jeszcze {x}."],
  l_regel: ["Nur Gleiche dürfen aufeinander. Ein leeres Bett ist immer frei.", "Only matching guests may lie together. An empty bed is always free.", "Seuls les pareils vont ensemble. Un lit vide est toujours libre.", "Razem mogą leżeć tylko tacy sami. Puste łóżko jest zawsze wolne."],
  l_gruppe: ["Siehst du? Gleiche Freunde wandern gemeinsam.", "See? Matching friends travel together.", "Tu vois ? Les copains pareils bougent ensemble.", "Widzisz? Tacy sami przyjaciele wędrują razem."],
  l_zurueck: ["Verlegt? „Zurück“ nimmt deinen letzten Zug zurück.", "Wrong bed? “Undo” takes back your last move.", "Mauvais lit ? « Annuler » reprend ton dernier coup.", "Nie to łóżko? „Cofnij” cofa twój ostatni ruch."],
  l_tipp: ["Neu: Dozys Laterne. Sie leuchtet dir einen guten Zug.", "New: Dozy's lantern. It lights up a good move.", "Nouveau : la lanterne de Dozy. Elle t'éclaire un bon coup.", "Nowość: latarnia Dozy'ego. Oświetli ci dobry ruch."],
  l_letztes: ["Das letzte Fenster. Heute sind sie zu sechst.", "The last window. There are six of them tonight.", "La dernière fenêtre. Ce soir, ils sont six.", "Ostatnie okno. Dziś jest ich sześcioro."],
  s_nimm: [["Hui!", "Ich komme ja schon.", "Nicht kitzeln!", "Oh, ich fliege!", "Bin hellwach … fast.", "Sachte, sachte."], ["Whee!", "I'm coming, I'm coming.", "No tickling!", "Oh, I'm flying!", "Wide awake … almost.", "Gently, please."], ["Ouh !", "J'arrive, j'arrive.", "Pas de chatouilles !", "Oh, je vole !", "Je ne dors pas… presque pas.", "Tout doux, tout doux."], ["Hop!", "Już idę, już idę.", "Bez łaskotek!", "O, lecę!", "Wcale nie śpię… prawie.", "Ostrożnie, proszę."]],
  s_schlaf: [["Gute Nacht …", "Endlich ein Kissen.", "Nur fünf Minuten …", "Mmh, kuschelig.", "Rutsch mal ein Stück."], ["Good night …", "A pillow at last.", "Just five minutes …", "Mmm, so cosy.", "Scoot over a bit."], ["Bonne nuit…", "Enfin un oreiller.", "Juste cinq minutes…", "Mmh, c'est douillet.", "Pousse-toi un peu."], ["Dobranoc…", "Nareszcie poduszka.", "Tylko pięć minutek…", "Mmm, jak miło.", "Posuń się troszkę."]],
  hallo: ["Hallo, ich bin {x}!", "Hello, I'm {x}!", "Coucou, moi c'est {x} !", "Cześć, tu {x}!"],
  // Regeln zum Mitmachen
  u_titel: ["Neue Regel", "New rule", "Nouvelle règle", "Nowa zasada"], u_weg: ["Kenn ich schon", "I know this one", "Je connais déjà", "Już to znam"], u_probier: ["Ausprobieren", "Try it out", "Essayer", "Wypróbuj"],
  u_gut: ["Genau so! Jetzt du.", "Just like that! Your turn.", "Exactement ! À toi.", "Właśnie tak! Teraz ty."], u_gut2: ["Genau so!", "Just like that!", "Exactement !", "Właśnie tak!"],
  u_raetsel1: ["Unter der Decke steckt jemand! Trag {x} weg, dann siehst du nach.", "Somebody's under the blanket! Carry {x} away and take a look.", "Quelqu'un est sous la couverture ! Emmène {x} et regarde.", "Ktoś jest pod kołdrą! {x} musi się przenieść, wtedy zobaczysz."],
  u_raetsel2: ["Kuckuck! Es ist {x}. Ab zu den anderen.", "Peekaboo! It's {x}. Off to the others.", "Coucou ! C'est {x}. Allez, avec les autres.", "A kuku! To {x}. Do reszty!"],
  u_schloss1: ["Ein Vorhang ist zu. Er geht auf, wenn ein Bett voll ist. Es fehlt nur {x}.", "One curtain is closed. It opens when a bed is full. Only {x} is missing.", "Un rideau est fermé. Il s'ouvre quand un lit est plein. Il manque {x}.", "Zasłona jest zamknięta. Otworzy się, gdy łóżko będzie pełne. Brakuje: {x}."],
  u_schloss2: ["Offen! Jetzt hast du ein Bett mehr. Bring noch {x} ins Bett.", "It's open! Now you have one more bed. Put {x} to bed, too.", "Ouvert ! Tu as un lit de plus. Couche encore {x}.", "Otwarte! Masz o jedno łóżko więcej. Jeszcze {x} do łóżka."],
  u_zuege1: ["Auf Zehenspitzen! Die Pfoten oben zählen deine Züge. Hier hast du zwei.", "On tiptoe! The paws at the top count your moves. You have two here.", "Sur la pointe des pieds ! Les pattes en haut comptent tes coups. Ici, tu en as deux.", "Na paluszkach! Łapki u góry liczą twoje ruchy. Tutaj masz dwa."],
  u_zuege2: ["Noch ein Zug, der reicht genau. Leg {x} dazu.", "One move left, just enough. Bring {x} over.", "Encore un coup, juste ce qu'il faut. Ajoute {x}.", "Został jeden ruch, w sam raz. Jeszcze {x}."],
  u_wecker1: ["Oh, {x} hat einen Wecker! Leg alle mit Wecker zuerst zusammen.", "Oh, {x} has an alarm clock! Put the ones with clocks together first.", "Oh, {x} a un réveil ! Couche d'abord ensemble ceux qui ont un réveil.", "Oj, {x} ma budzik! Najpierw połóż razem tych z budzikami."],
  u_wecker2: ["Puh, er klingelt nicht mehr. Jetzt in Ruhe {x}.", "Phew, it won't ring now. {x} next, nice and slow.", "Ouf, il ne sonnera plus. Maintenant {x}, tranquillement.", "Uff, już nie zadzwoni. Teraz spokojnie {x}."],
  u_sofa1: ["Auf dem Sofa ist Platz für zwei. {x} darf kurz dort sitzen.", "There's room for two on the sofa. {x} can sit there for a bit.", "Il y a deux places sur le canapé. {x} peut s'y asseoir un moment.", "Na sofie są dwa miejsca. {x} może tam chwilę posiedzieć."],
  u_sofa2: ["Jetzt ist im Bett Platz für {x}.", "Now there's room in the bed for {x}.", "Maintenant, il y a de la place au lit pour {x}.", "Teraz w łóżku jest miejsce. Kolej na: {x}."],
  u_sofa3: ["Und {x} darf vom Sofa ins Bett.", "And {x} can go from the sofa to bed.", "Et {x} peut quitter le canapé pour le lit.", "A {x} może przejść z sofy do łóżka."],
  u_hoch1: ["Hochbetten! Hier schlafen fünf zusammen, nicht vier.", "Bunk beds! Five sleep together here, not four.", "Des lits superposés ! Ici, on dort à cinq, pas à quatre.", "Piętrowe łóżka! Tu śpi razem pięciu, a nie czterech."],
  u_hoch2: ["Und der fünfte Platz hier ist für {x}.", "And the fifth place here is for {x}.", "Et la cinquième place, ici, est pour {x}.", "A piąte miejsce tutaj zajmie {x}."],
  u_kombi: ["Du kennst beides schon. Heute kommt es zusammen.", "You know both already. Tonight they come together.", "Tu connais déjà les deux. Ce soir, ils arrivent ensemble.", "Znasz już jedno i drugie. Dziś będą naraz."],
  // Das Haus mit zehn Fenstern
  fensterN: ["Fenster {n} von 10", "Window {n} of 10", "Fenêtre {n} sur 10", "Okno {n} z 10"], gute: ["Gute Nacht!", "Good night!", "Bonne nuit !", "Dobranoc!"],
  nochF: [["Jetzt sind alle Fenster dunkel.", "Nur ein Fenster ist noch hell.", "{n} Fenster sind noch hell."], ["Now every window is dark.", "Only one window is still lit.", "{n} windows are still lit."], ["Maintenant, toutes les fenêtres sont éteintes.", "Une seule fenêtre est encore allumée.", "Il reste {n} fenêtres allumées."], ["Teraz wszystkie okna są ciemne.", "Świeci się jeszcze tylko jedno okno.", "Okna, w których jeszcze się świeci: {n}."]],
  hausAria: ["Die Herberge: {n} von 10 Fenstern sind dunkel", "The inn: {n} of 10 windows are dark", "L'auberge : {n} fenêtres sur 10 sont éteintes", "Gospoda: ciemne okna: {n} z 10"],
  gesammelt: ["In diesen zehn Nächten gesammelt", "Collected over these ten nights", "Récolté pendant ces dix nuits", "Zebrane przez te dziesięć nocy"],
  // Eins nach dem anderen
  n_gaeste: ["Dozy schreibt alles über deine Gäste auf. Tipp sie an, dann antworten sie.", "Dozy writes down everything about your guests. Tap them and they'll answer.", "Dozy note tout sur tes invités. Touche-les, ils te répondent.", "Dozy zapisuje wszystko o twoich gościach. Dotknij ich, a odpowiedzą."],
  n_tag: ["Jeden Abend liegt eine Kleinigkeit auf deinem Kissen. Dazu gibt es drei kleine Aufgaben.", "Every evening there's a little something on your pillow. Plus three small tasks.", "Chaque soir, une petite surprise t'attend sur l'oreiller. Et trois petites missions.", "Co wieczór na poduszce czeka drobiazg. Do tego trzy małe zadania."],
  n_arten: ["Lust auf etwas anderes? Zähl Schafe, bau einen Kissenturm oder übernimm die Nachtschicht.", "Fancy a change? Count sheep, build a pillow tower or take the night shift.", "Envie de changer ? Compte les moutons, bâtis une tour de coussins ou prends le service de nuit.", "Masz ochotę na odmianę? Licz owce, buduj wieżę z poduszek albo weź nocną zmianę."],
  n_dach: ["Oben unterm Dach ist jetzt noch ein Zimmer frei. Da stehen Kisten für dich.", "There's a free room up in the attic now. Some boxes are waiting for you.", "Il y a maintenant une chambre libre sous le toit. Des cartons t'y attendent.", "Na poddaszu jest teraz wolny pokój. Czekają tam na ciebie pudła."],
  n_kueche: ["Die Küche ist fertig. Ein paar Kisten sind noch nicht ausgepackt.", "The kitchen is ready. A few boxes still need unpacking.", "La cuisine est prête. Il reste quelques cartons à ouvrir.", "Kuchnia jest gotowa. Kilka pudeł trzeba jeszcze rozpakować."],
  n_garten: ["Das Gartentor steht offen. Draußen warten Kisten auf dich.", "The garden gate is open. Boxes are waiting for you outside.", "La porte du jardin est ouverte. Des cartons t'attendent dehors.", "Furtka do ogrodu jest otwarta. Na zewnątrz czekają pudła."],
  ansehen: ["Ansehen", "Take a look", "Regarder", "Zobacz"], spaeter: ["Später", "Later", "Plus tard", "Później"],
  // Gästebuch
  geheim: ["{x} vertraut dir etwas an:", "{x} tells you a secret:", "{x} te confie un secret :", "{x} zdradza ci sekret:"], geheimZu: ["Das Geheimnis", "The secret", "Le secret", "Sekret"], vor: ["Nächster Gast", "Next guest", "Invité suivant", "Następny gość"], zur: ["Vorheriger Gast", "Previous guest", "Invité précédent", "Poprzedni gość"], tippGast: ["{x} antippen", "Tap {x}", "Toucher {x}", "Dotknij: {x}"], neuG: ["Neues im Gästebuch von {x}", "Something new in {x}'s page", "Du nouveau sur la page de {x}", "Coś nowego na stronie: {x}"],
  // Kisten in leeren Zimmern
  kisteDa: ["Da stehen noch Kisten. Tipp sie an!", "There are still some boxes here. Tap them!", "Il reste des cartons. Touche-les !", "Stoją tu jeszcze pudła. Dotknij ich!"], kisteAus: ["Ausgepackt: {x}", "Unpacked: {x}", "Déballé : {x}", "Z pudła: {x}"], kisteM: ["In der Kiste lagen {n} Münzen.", "There were {n} coins in the box.", "Il y avait {n} pièces dans le carton.", "W pudle były monety: {n}."],
  kisteFertig: ["Alles ausgepackt. Jetzt ist es dein Zimmer.", "All unpacked. Now it's your room.", "Tout est déballé. C'est ta chambre maintenant.", "Wszystko rozpakowane. Teraz to twój pokój."]
};
// Was Dozy nach der zehnten Nacht erzählt. Erst jetzt beginnt die Geschichte
export const NACHZEHN = [
  ["dozy", "Hör mal. Zehn Fenster, und hinter jedem schnarcht es leise. So still war es hier lange nicht mehr.", "Listen. Ten windows, and soft snoring behind every one. It hasn't been this quiet here for a long time.", "Écoute. Dix fenêtres, et derrière chacune, un petit ronflement. Ça faisait longtemps que ce n'était plus aussi calme.", "Posłuchaj. Dziesięć okien, a za każdym ktoś cicho chrapie. Dawno nie było tu tak spokojnie."],
  ["dozy", "Ich bin Dozy, und das ist die Herberge zum Schlummermond. Jede Nacht purzeln meine Gäste durcheinander. Allein schaffe ich das nicht mehr.", "I'm Dozy, and this is the Slumber Moon Inn. Every night my guests tumble into the wrong beds. I can't manage it alone any more.", "Je suis Dozy, et voici l'auberge de la Lune endormie. Chaque nuit, mes invités se mélangent. Je n'y arrive plus sans aide.", "Jestem Dozy, a to jest gospoda Pod Śpiącym Księżycem. Co noc moi goście mieszają się w łóżkach. Sam już nie daję rady."],
  ["dozy", "Bleibst du? Unten ist eine Stube frei. Ein bisschen leer noch. Aber sie gehört jetzt dir.", "Will you stay? There's a free room downstairs. It's still a little empty. But it's yours now.", "Tu restes ? En bas, il y a une chambre libre. Encore un peu vide. Mais elle est à toi maintenant.", "Zostaniesz? Na dole jest wolna izba. Jeszcze trochę pusta. Ale teraz jest twoja."]
];
