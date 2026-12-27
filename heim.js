"use strict";
// Zuhause zum Einrichten, Sticker-Album mit Überraschungstüten und tägliche Aufgaben
const HTEXTE = {
  de: { ansicht: "👀 Nur Ansicht: So sieht es bei dir aus. Du kannst es verschieben.", tabs: ["Spielen", "Zuhause"], wisch: "👈 Wische nach links zum Spielen", knoepfe: ["Album", "Aufgaben"], reiter: ["👗 Anziehen", "🛋️ Möbel", "🐻 Tiere"], hinweis: "Zieh alles dorthin, wo du es haben willst.", weg: "Wegräumen", leer: "Tierfreunde findest du in Überraschungstüten.", drin: "steht im Zimmer", voll: "Das Zimmer ist voll. Räum erst etwas weg.",
    album: "Sticker-Album", stand: (n, g) => `${n} von ${g} gesammelt`, oeffne: n => `Tüte öffnen (${n})`, keine: "Gerade keine Tüte da", regel: "Tüten bekommst du alle 3 Siege, für jeden Boss und für alle Tagesaufgaben. Man kann sie nicht kaufen.", neu: "Neuer Sticker!", doppelt: n => `Den hast du schon. Dafür gibt es ${n} Münzen.`, seite: n => `Seite voll! +${n} Münzen`, seiten: ["Kuscheltiere", "Bauernhof & Wald", "Am Wasser", "Dschungel & Wüste", "Fabelwesen & Dinos", "Katzenbande"],
    auf: "Aufgaben für heute", art: { siege: n => `Schaffe ${n} Level`, sterne: n => `Sammle ${n} Sterne`, faecher: n => `Fülle ${n} Fächer`, ohne: n => `Schaffe ${n} Level ohne „Zurück“`, serie: n => `Gewinne ${n}-mal hintereinander` }, holen: n => `+${n} 🪙 abholen`, fertig: "Erledigt", bonus: "Alle drei geschafft: 1 Überraschungstüte", morgen: "Morgen gibt es neue Aufgaben.", tuete: "+1 Überraschungstüte", zu: "Schließen", album2: "Ab ins Album" },
  pl: { ansicht: "👀 To tylko podgląd w Twoim pokoju. Możesz to przesuwać.", tabs: ["Graj", "Dom"], wisch: "👈 Przesuń w lewo, żeby grać", knoepfe: ["Album", "Zadania"], reiter: ["👗 Strój", "🛋️ Meble", "🐻 Zwierzaki"], hinweis: "Przeciągnij wszystko tam, gdzie chcesz.", weg: "Schowaj", leer: "Zwierzaki znajdziesz w torebkach niespodziankach.", drin: "stoi w pokoju", voll: "Pokój jest pełny. Najpierw coś schowaj.",
    album: "Album z naklejkami", stand: (n, g) => `Zebrane: ${n} z ${g}`, oeffne: n => `Otwórz torebkę (${n})`, keine: "Teraz nie masz torebki", regel: "Torebkę dostajesz co 3 wygrane, za każdego bossa i za wszystkie zadania dnia. Nie można ich kupić.", neu: "Nowa naklejka!", doppelt: n => `Tę już masz. Dostajesz monety: ${n}.`, seite: n => `Strona pełna! Monety: +${n}`, seiten: ["Przytulanki", "Farma i las", "Nad wodą", "Dżungla i pustynia", "Bajkowe i dinozaury", "Kocia banda"],
    auf: "Zadania na dziś", art: { siege: n => `Ukończ poziomy: ${n}`, sterne: n => `Zbierz gwiazdki: ${n}`, faecher: n => `Zapełnij przegródki: ${n}`, ohne: n => `Ukończ bez cofania: ${n}`, serie: n => `Wygraj z rzędu: ${n}` }, holen: n => `Odbierz +${n} 🪙`, fertig: "Zrobione", bonus: "Wszystkie trzy: 1 torebka niespodzianka", morgen: "Jutro będą nowe zadania.", tuete: "+1 torebka niespodzianka", zu: "Zamknij", album2: "Do albumu" },
  en: { ansicht: "👀 Just a preview in your room. You can move it around.", tabs: ["Play", "Home"], wisch: "👈 Swipe left to play", knoepfe: ["Album", "Tasks"], reiter: ["👗 Dress up", "🛋️ Furniture", "🐻 Animals"], hinweis: "Drag everything to where you like it.", weg: "Put away", leer: "You find animal friends in surprise bags.", drin: "in your room", voll: "Your room is full. Put something away first.",
    album: "Sticker album", stand: (n, g) => `${n} of ${g} collected`, oeffne: n => `Open a bag (${n})`, keine: "No bag right now", regel: "You get a bag every 3 wins, for every boss and for finishing all daily tasks. Bags can't be bought.", neu: "New sticker!", doppelt: n => `You already have this one. You get ${n} coins instead.`, seite: n => `Page complete! +${n} coins`, seiten: ["Cuddly friends", "Farm & forest", "By the water", "Jungle & desert", "Fantasy & dinos", "Cat gang"],
    auf: "Today's tasks", art: { siege: n => `Finish ${n} levels`, sterne: n => `Collect ${n} stars`, faecher: n => `Complete ${n} shelves`, ohne: n => `Finish ${n} levels without undo`, serie: n => `Win ${n} times in a row` }, holen: n => `Collect +${n} 🪙`, fertig: "Done", bonus: "Finish all three: 1 surprise bag", morgen: "New tasks tomorrow.", tuete: "+1 surprise bag", zu: "Close", album2: "Add to album" },
  fr: { ansicht: "👀 Simple aperçu dans ta chambre. Tu peux le déplacer.", tabs: ["Jouer", "Maison"], wisch: "👈 Glisse à gauche pour jouer", knoepfe: ["Album", "Missions"], reiter: ["👗 Tenue", "🛋️ Meubles", "🐻 Animaux"], hinweis: "Fais glisser chaque objet où tu veux.", weg: "Ranger", leer: "Tu trouves les animaux dans les pochettes surprises.", drin: "dans ta chambre", voll: "La chambre est pleine. Range d'abord quelque chose.",
    album: "Album d'autocollants", stand: (n, g) => `${n} sur ${g} trouvés`, oeffne: n => `Ouvrir une pochette (${n})`, keine: "Pas de pochette pour l'instant", regel: "Tu reçois une pochette toutes les 3 victoires, pour chaque boss et pour toutes les missions du jour. Elles ne s'achètent pas.", neu: "Nouvel autocollant !", doppelt: n => `Tu l'as déjà. Tu reçois ${n} pièces.`, seite: n => `Page complète ! +${n} pièces`, seiten: ["Peluches", "Ferme et forêt", "Au bord de l'eau", "Jungle et désert", "Fantastiques et dinos", "La bande des chats"],
    auf: "Missions du jour", art: { siege: n => `Réussis ${n} niveaux`, sterne: n => `Gagne ${n} étoiles`, faecher: n => `Remplis ${n} cases`, ohne: n => `Réussis ${n} niveaux sans annuler`, serie: n => `Gagne ${n} fois de suite` }, holen: n => `Récupérer +${n} 🪙`, fertig: "Terminé", bonus: "Les trois réussies : 1 pochette surprise", morgen: "Nouvelles missions demain.", tuete: "+1 pochette surprise", zu: "Fermer", album2: "Dans l'album" } };
const ht = () => HTEXTE[lang];
const liesJson = (k, sonst) => { try { return JSON.parse(lies(k)) ?? sonst } catch { return sonst } };

// ---------- Möbel: [Namen, Preis, Lage, Zeichnung] ----------
// Boden: 0,0 = Mitte der Unterkante. Wand: 0,0 = Mitte.
const kr = (x, y, r, f, e = U) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`, re = (x, y, w, h, f, r = 5, e = U) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`;
const MOEBEL = {
  teppich: ["Teppich|Dywan|Rug|Tapis", 0, "flach", `<ellipse rx="86" ry="22" fill="#eeb0a8" ${U}/><ellipse rx="66" ry="14" fill="none" stroke="#fbe3d6" stroke-width="4"/>`],
  pflanze: ["Topfpflanze|Roślinka|Potted plant|Plante", 0, "boden", tw("M0-34Q-30-64-34-40Q-24-24 0-30ZM0-34Q30-68 36-42Q24-24 0-30ZM0-32Q-10-78 6-82Q18-60 0-32Z", "#9fb67c") + tw("M-18-32H18L13 0H-13Z", "#d9907c")],
  bild: ["Katzenbild|Obraz z kotem|Cat picture|Tableau chat", 0, "wand", re(-28, -26, 56, 52, "#c79a6a", 4) + re(-21, -19, 42, 38, "#f3e6b8", 2, "") + `<g transform="translate(0 4) scale(.42)">${kopfTier(SCHLAF)}</g>`],
  fenster: ["Fenster|Okno|Window|Fenêtre", 60, "wand", re(-38, -46, 76, 92, "#cfe3ea", 10) + `<path d="M-36 24Q-14-4 10 18T36 14V38Q36 44 30 44H-30Q-36 44-36 38Z" fill="#b7c99a"/>` + kr(16, -24, 9, "#f3d58c", "") + tl("M0-46V46M-38 0H38", 4) + tl("M-44 48H44", 7)],
  sitzsack: ["Sitzsack|Pufa|Bean bag|Pouf", 80, "boden", tw("M-40-8Q-44-30-24-44Q-2-62 22-44Q44-30 40-8Q36 2 0 2T-40-8Z", "#a994c0") + tl("M-22-40Q0-26 20-42", 3)],
  kerzen: ["Lichterkette|Lampki|Fairy lights|Guirlande", 90, "wand", tl("M-80-10Q-40 18 0-4T80-10", 3.5) + [[-62, 4], [-34, 8], [-6, 2], [22, -8], [50, -8]].map(([x, y], i) => kr(x, y + 6, 7, ["#f3d58c", "#eeb0a8", "#b7cf9c", "#a6cbdb", "#c9b0db"][i], U + ' class="funkel"')).join("")],
  lampe: ["Stehlampe|Lampa|Floor lamp|Lampadaire", 110, "boden", tl("M0-6V-96", 5) + tw("M-16 0Q0-12 16 0Z", "#c79a6a") + tw("M-16-124H16L27-90H-27Z", "#f3d58c") + `<circle cy="-86" r="30" fill="#fff3c4" opacity=".28"/>`],
  uhr: ["Bärenuhr|Zegar miś|Bear clock|Horloge ours", 120, "wand", paar(kr(-19, -20, 9, "#b98a62")) + kr(0, 0, 27, "#b98a62") + kr(0, 0, 20, "#fbf4e6", "") + tl("M0-12V0L9 5", 3.5)],
  pilz: ["Pilzhocker|Pufa grzybek|Mushroom stool|Tabouret champignon", 130, "boden", tw("M-13-26H13L17 0H-17Z", "#fbf4e6") + tw("M-34-24C-32-60 32-60 34-24Q0-14-34-24Z", "#d9705f") + kr(-14, -36, 5, "#fbf4e6", "") + kr(5, -43, 6, "#fbf4e6", "") + kr(21, -31, 4, "#fbf4e6", "")],
  kissen: ["Sternkissen|Poduszka gwiazdka|Star cushion|Coussin étoile", 140, "boden", tw("M0-46L10-28L31-26L16-12L20 0Q0-8-20 0L-16-12L-31-26L-10-28Z", "#f3d58c") + `<g transform="translate(0 -20) scale(.6)">${auglein(11, 0) + SCHNUTE.w}</g>`],
  wimpel: ["Wimpel|Girlanda|Bunting|Fanions", 150, "wand", tl("M-80-12Q0 14 80-12", 3.5) + [-64, -32, 0, 32, 64].map((x, i) => { const y = 1 - Math.abs(x) / 9; return tw(`M${x - 12} ${y}H${x + 12}L${x} ${y + 24}Z`, ["#eeb0a8", "#f3d58c", "#b7cf9c", "#a6cbdb", "#c9b0db"][i]) }).join("")],
  tisch: ["Teetisch|Stolik z herbatą|Tea table|Table à thé", 180, "boden", tl("M-28-24L-34 0M28-24L34 0", 7) + re(-42, -34, 84, 11, "#c79a6a") + tw("M-22-52H-2V-40Q-4-35-12-35T-22-40Z", "#fbf4e6") + tl("M-2-49Q7-48 5-43T-3-40", 3) + tl("M-15-58Q-11-62-15-67", 2.5) + tw("M10-35L14-50H30L34-35Z", "#eeb0a8") + kr(22, -53, 5, "#d9705f")],
  regal: ["Bücherregal|Regał z książkami|Bookshelf|Bibliothèque", 220, "boden", re(-36, -110, 72, 110, "#c79a6a", 6) + re(-28, -102, 56, 40, "#8a6a58", 3, "") + re(-28, -54, 56, 42, "#8a6a58", 3, "") + [[-26, -94, "#d9907c"], [-15, -98, "#93b3bd"], [-4, -92, "#f3d58c"], [-26, -44, "#b7cf9c"], [-15, -48, "#c9b0db"]].map(([x, y, f]) => re(x, y, 10, (y < -60 ? -62 : -12) - y, f, 2, "")).join("") + `<g transform="translate(16 -26) scale(.3)">${kopfTier(TIERE["🐻"])}</g>`],
  spiegel: ["Wolkenspiegel|Lustro chmurka|Cloud mirror|Miroir nuage", 240, "wand", `<g fill="#fbf4e6" ${U}>${[[-20, 4], [20, 4], [-10, -14], [12, -14], [0, 12]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="18"/>`).join("")}</g><ellipse rx="25" ry="19" fill="#d3e4e2"/>` + tl("M-12-6L-2-13M-14 6L8-10", 3, "#fff")],
  katzenbaum: ["Katzenbaum|Drapak|Cat tree|Arbre à chat", 280, "boden", re(-6, -92, 12, 90, "#e8cfa5", 3) + re(-34, -8, 68, 9, "#d9907c") + re(-32, -58, 42, 9, "#d9907c") + re(-20, -98, 46, 9, "#d9907c") + `<g transform="translate(3 -119) scale(.62)">${kopfTier(TIERE["🙀"])}</g>` + tl("M-26-49V-36", 2.5) + kr(-26, -32, 5, "#f3d58c")],
  sofa: ["Kuschelsofa|Kanapa|Cosy sofa|Canapé douillet", 320, "boden", re(-62, -60, 124, 50, "#9dbac6", 18) + re(-54, -34, 108, 28, "#b5cfd8", 10) + paar(re(-72, -42, 22, 40, "#9dbac6", 10)) + re(-20, -46, 26, 24, "#f3d58c", 6)],
  bett: ["Wolkenbett|Łóżko chmurka|Cloud bed|Lit nuage", 380, "boden", re(-74, -76, 14, 76, "#c79a6a") + re(60, -48, 14, 48, "#c79a6a") + re(-64, -34, 128, 26, "#fbf4e6", 8) + re(-56, -50, 40, 20, "#fff", 9) + tw("M-22-40Q20-52 64-38V-10H-22Z", "#c9b0db") + [[0, -28], [24, -32], [44, -22], [10, -16]].map(([x, y]) => kr(x, y, 3, "#fbf4e6", "")).join("")],
  gitarre: ["Gitarre|Gitara|Guitar|Guitare", 420, "boden", `<g transform="rotate(10)">${re(-5, -104, 10, 60, "#8a6a58", 3)}${re(-9, -116, 18, 15, "#8a6a58", 4)}${kr(0, -44, 17, "#e0a35c")}${kr(0, -20, 23, "#e0a35c")}${kr(0, -36, 7, "#8a6a58", "")}${tl("M-8-14H8", 3)}</g>`],
  mond: ["Mondlampe|Lampka księżyc|Moon lamp|Lampe lune", 480, "wand", `<circle r="38" fill="#fff3c4" opacity=".4" class="funkel"/>` + tw("M8-28A28 28 0 1 0 26 14A23 23 0 0 1 8-28Z", "#f3d58c") + tl("M-14 2Q-10 6-6 2M-8 12Q-4 14-1 11", 2.5)],
  kamin: ["Kamin|Kominek|Fireplace|Cheminée", 600, "boden", re(-52, -84, 104, 84, "#d3b8a0", 6) + re(-60, -94, 120, 13, "#c79a6a") + tw("M-32 0V-40Q-32-62 0-62T32-40V0Z", "#5b4a48") + tw("M-20-2Q-26-26-8-42Q-6-28 2-36Q8-50 6-54Q28-34 20-2Z", "#e39a57", U + ' class="funkel"') + tw("M-9-2Q-10-16 2-24Q12-12 9-2Z", "#f3d58c", "") + tl("M-24-3H24", 7)],
  aquarium: ["Aquarium|Akwarium|Aquarium|Aquarium", 700, "boden", re(-46, -26, 92, 26, "#c79a6a") + re(-42, -84, 84, 58, "#b5dbe3", 8) + `<path d="M-40-34Q0-44 40-34V-30H-40Z" fill="#f3dcb8"/>` + `<g transform="translate(6 -62) scale(.4)"><g class="wipp">${TIERE["🐠"].form}</g></g>` + tl("M-26-36Q-32-48-26-58T-26-70", 5, "#9fb67c")],
  // Zweite Sammlung für alle, die länger spielen. Manches bewegt sich.
  schaukel: ["Schaukelpferd|Koń na biegunach|Rocking horse|Cheval à bascule", 720, "boden", `<g class="wippt">${tl("M-42-4Q0 12 42-4", 7, "#c79a6a") + tl("M-22-26L-28-3M22-26L28-3", 7, "#8a6a58") + tw("M-34-52Q-30-66-12-58H18Q36-58 34-36Q30-24 0-24T-34-36Z", "#fbf4e6") + tw("M-24-44Q-34-74-22-92Q-10-100-4-88L-48-70Q-52-78-40-84Q-34-94-22-92Q-4-84-8-52Z", "#fbf4e6") + tw("M-10-60H14L10-38H-6Z", "#d9907c") + kr(-28, -80, 2.6, TINTE, "") + tl("M32-50Q46-46 40-28", 6, "#d9907c")}</g>`],
  plattenspieler: ["Plattenspieler|Gramofon|Record player|Tourne-disque", 750, "boden", re(-36, -34, 72, 34, "#c79a6a", 6) + tl("M-26 0V6M26 0V6", 6) + `<g transform="translate(-6 -48) scale(1 .5)"><g class="dreht">${kr(0, 0, 27, "#5b4a48")}${kr(0, 0, 9, "#eeb0a8")}${tl("M-20 0A20 20 0 0 1 0-20", 3, "#8a6a58")}</g></g>` + tl("M28-40V-58L10-50", 4) + kr(-18, -16, 4, "#f3d58c") + kr(-4, -16, 4, "#b7cf9c")],
  teeservice: ["Kuchenwagen|Wózek z ciastem|Cake trolley|Chariot à gâteaux", 770, "boden", tl("M-34-6V-74M34-6V-74", 5) + re(-40, -46, 80, 8, "#eeb0a8", 4) + re(-40, -18, 80, 8, "#eeb0a8", 4) + kr(-34, -3, 6, "#c79a6a") + kr(34, -3, 6, "#c79a6a") + tw("M-26-46V-62Q-14-72-2-62V-46Z", "#fbf4e6") + tw("M-26-60Q-14-74-2-60Q-8-54-14-60T-26-60Z", "#d9907c") + kr(-14, -72, 5, "#d9705f") + tw("M10-46L12-60H28L30-46Z", "#b7cf9c") + tw("M-24-18Q-24-32-12-32T0-18Z", "#f3d58c") + tw("M8-18Q8-30 18-30T28-18Z", "#c9b0db")],
  zelt: ["Kuschelzelt|Namiot|Cosy tent|Tente douillette", 810, "boden", tl("M-8-122L4-106M8-122L-4-106", 4, "#8a6a58") + tw("M0-110L56 0H-56Z", "#fbf4e6") + tw("M0-110L20 0H-20Z", "#c9b0db") + tl("M0-110L-30 0M0-110L30 0", 3) + [[-36, -22], [38, -24], [-24, -48], [26, -52]].map(([x, y]) => kr(x, y, 4, "#f3d58c", "")).join("") + tw("M-14 0Q0-18 14 0Z", "#eeb0a8")],
  globus: ["Globus|Globus|Globe|Globe", 850, "boden", tw("M-22 0H22L14-10H-14Z", "#c79a6a") + tl("M0-10V-22", 6, "#c79a6a") + tl("M-26-72A32 32 0 1 0 22-82", 4.5, "#c79a6a") + kr(0, -50, 26, "#a6cbdb") + tw("M-18-60Q-8-72 2-64Q8-54-2-52Q-8-40-14-46ZM6-42Q16-50 22-42Q18-30 8-32Z", "#b7cf9c", "")],
  traumfaenger: ["Traumfänger|Łapacz snów|Dreamcatcher|Attrape-rêves", 860, "wand", `<g class="pendelt">${kr(0, -14, 27, "#fbf4e6") + kr(0, -14, 19, "#f7e3ea", "") + tl("M0-33V5M-19-14H19M-13-27L13-1M13-27L-13-1", 2) + kr(0, -14, 8, "#f7e3ea", `stroke="${TINTE}" stroke-width="2"`) + [[-18, 12, "#eeb0a8"], [0, 18, "#a6cbdb"], [18, 12, "#f3d58c"]].map(([x, y, c]) => tl(`M${x} ${y - 6}V${y + 8}`, 2.5) + tw(`M${x} ${y + 6}Q${x + 8} ${y + 18} ${x} ${y + 32}Q${x - 8} ${y + 18} ${x} ${y + 6}Z`, c)).join("")}</g>`],
  schaukelstuhl: ["Schaukelstuhl|Fotel bujany|Rocking chair|Fauteuil à bascule", 900, "boden", `<g class="wippt">${tl("M-40-2Q0 12 40-2", 7, "#c79a6a") + tl("M-24-30V-1M24-30V-1", 6, "#8a6a58") + re(-34, -100, 60, 66, "#c79a6a", 14) + re(-26, -92, 44, 52, "#b7cf9c", 10) + re(-32, -42, 66, 15, "#b7cf9c", 7) + tl("M-30-58H-38V-36M28-58H38V-36", 5, "#8a6a58")}</g>`],
  kuckuck: ["Kuckucksuhr|Zegar z kukułką|Cuckoo clock|Coucou suisse", 930, "wand", tw("M-34-14L0-46L34-14Z", "#b7805a") + re(-26, -16, 52, 44, "#c79a6a", 4) + kr(0, 10, 14, "#fbf4e6") + tl("M0 2V10L7 13", 3) + tw("M-7-16V-26Q0-34 7-26V-16Z", "#5b4a48") + kr(0, -20, 4.5, "#f3d58c", "") + `<g class="pendelt" style="transform-origin:0 28px">${tl("M0 28V46", 3) + kr(0, 48, 6, "#f3d58c")}</g>`],
  spielkueche: ["Mini-Küche|Mini kuchnia|Mini kitchen|Mini cuisine", 970, "boden", re(-46, -56, 92, 56, "#fbf4e6", 6) + re(-50, -64, 100, 11, "#c79a6a") + re(-38, -44, 36, 34, "#eeb0a8", 5) + re(-32, -36, 24, 16, "#5b4a48", 4, "") + re(8, -44, 30, 34, "#b7cf9c", 5) + kr(14, -28, 2.6, TINTE, "") + tw("M-34-64V-78H-6V-64Z", "#d9705f") + tl("M-38-72H-34M-6-72H-2", 4) + `<path class="dampft" d="M-26-84Q-30-92-24-98M-14-84Q-18-92-12-98" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>` + tl("M22-64V-82Q30-90 34-80", 4.5)],
  schlaufuchs: ["Fuchsteppich|Dywan lisek|Fox rug|Tapis renard", 1000, "flach", `<ellipse rx="80" ry="22" fill="#e39a57" ${U}/>` + tw("M-66-12L-78-32L-46-20ZM66-12L78-32L46-20Z", "#e39a57") + `<path d="M-80 2Q-40-8 0 14Q40-8 80 2Q70 22 0 22T-80 2Z" fill="#fbf4e6"/>` + kr(-26, -4, 4, TINTE, "") + kr(26, -4, 4, TINTE, "") + kr(0, 10, 5, TINTE, "")],
  popcorn: ["Popcornmaschine|Maszyna do popcornu|Popcorn machine|Machine à pop-corn", 1030, "boden", re(-32, -30, 64, 30, "#d9705f", 5) + re(-28, -84, 56, 56, "#fdf7e6", 4) + tw("M-36-84L0-108L36-84Z", "#d9705f") + kr(0, -90, 5, "#f3d58c") + `<g class="wipp">${[[-16, -38], [-4, -42], [9, -38], [18, -44], [-10, -52], [4, -54], [-18, -48]].map(([x, y]) => kr(x, y, 6, "#f3d58c", `stroke="${TINTE}" stroke-width="2"`)).join("")}</g>` + tl("M-18-15H18", 4, "#fbf4e6")],
  piano: ["Kleines Klavier|Pianino|Little piano|Petit piano", 1090, "boden", re(-52, -88, 104, 88, "#c79a6a", 8) + re(-44, -80, 88, 30, "#b7805a", 5, "") + re(-58, -46, 116, 16, "#fbf4e6", 4) + tl("M-42-46V-31M-28-46V-31M-14-46V-31M0-46V-31M14-46V-31M28-46V-31M42-46V-31", 2) + re(-20, -78, 40, 24, "#fbf4e6", 3) + tl("M-12-70H12M-12-62H8", 2.5) + tl("M-14-6H14", 5, "#8a6a58")],
  neonherz: ["Leuchtherz|Świecące serce|Glowing heart|Cœur lumineux", 1120, "wand", `<path class="funkel" d="M0 34C-60-6-30-52 0-24C30-52 60-6 0 34Z" fill="#f7c4cf" opacity=".5"/>` + tl("M0 26C-46-6-24-40 0-16C24-40 46-6 0 26Z", 8, "#e58a9d") + tl("M0 26C-46-6-24-40 0-16C24-40 46-6 0 26Z", 3, "#fff3f5")],
  riesenbaer: ["Riesenbär|Wielki miś|Giant bear|Ours géant", 1180, "boden", `<g transform="translate(0 -72) scale(1.18)">${ganzTier(TIERE["🐻"])}</g>`],
  tipi: ["Hängesessel|Fotel wiszący|Hanging chair|Fauteuil suspendu", 1220, "boden", tl("M-40-2H40", 7, "#8a6a58") + tl("M34-2Q56-110 0-118", 6, "#8a6a58") + `<g class="pendelt" style="transform-origin:0 -118px">${tl("M0-118V-98", 4) + tw("M-34-52Q-36-100 0-100T34-52Q30-20 0-20T-34-52Z", "#e8cfa5") + tw("M-24-54Q-24-88 0-88T24-54Q18-34 0-34T-24-54Z", "#8a6a58") + tw("M-26-46Q0-62 26-46Q24-24 0-24T-26-46Z", "#eeb0a8")}</g>`],
  eismaschine: ["Eiswagen|Wózek z lodami|Ice cream cart|Chariot de glaces", 1270, "boden", re(-46, -52, 92, 40, "#f7d3da", 7) + tl("M-34-52V-94M34-52V-94", 4) + tw("M-50-92Q0-126 50-92Z", "#eeb0a8") + tw("M-18-92Q0-122 18-92Z", "#fbf4e6") + kr(-26, -6, 11, "#c79a6a") + kr(26, -6, 11, "#c79a6a") + [["#f3d58c", -20], ["#eeb0a8", 0], ["#b7cf9c", 20]].map(([c, x]) => kr(x, -64, 9, c) + tw(`M${x - 8}-60H${x + 8}L${x}-44Z`, "#e8cfa5")).join("")],
  teleskop: ["Sternenteleskop|Teleskop|Star telescope|Télescope", 1350, "boden", tl("M0-58L-26 0M0-58L26 0M0-58V-4", 6, "#8a6a58") + `<g transform="rotate(-32 0 -64)">${re(-34, -76, 72, 24, "#93b3bd", 7) + re(30, -82, 15, 36, "#f3d58c", 5) + re(-44, -70, 13, 12, "#5b4a48", 3)}</g>`],
  springbrunnen: ["Zimmerbrunnen|Fontanna|Little fountain|Petite fontaine", 1440, "boden", tw("M-46-22H46Q40 0 0 0T-46-22Z", "#d3c6ba") + `<ellipse cy="-22" rx="46" ry="10" fill="#a6cbdb" ${U}/>` + re(-7, -58, 14, 36, "#d3c6ba", 4) + tw("M-26-60H26Q20-48 0-48T-26-60Z", "#d3c6ba") + `<g class="funkel">${tl("M0-62Q-4-86-22-62M0-62Q4-86 22-62M0-62V-86", 4, "#8fc0d8") + tl("M-24-54Q-30-40-28-26M24-54Q30-40 28-26", 4, "#8fc0d8")}</g>`],
  eisenbahn: ["Spielzeugbahn|Kolejka|Toy train|Petit train", 1530, "flach", `<ellipse cy="0" rx="80" ry="22" fill="none" stroke="#8a6a58" stroke-width="9"/><ellipse cy="0" rx="80" ry="22" fill="none" stroke="#e8cfa5" stroke-width="4" stroke-dasharray="6 7"/><g class="zug">${[["#d9705f", 0], ["#f3d58c", -30], ["#a6cbdb", -58]].map(([c, x], i) => re(x - 13, -26, 26, 20, c) + kr(x - 7, -5, 5, "#8a6a58") + kr(x + 7, -5, 5, "#8a6a58") + (i ? "" : re(x + 3, -36, 7, 12, "#8a6a58", 2))).join("")}</g>`],
  baumhaus: ["Baumhäuschen|Domek na drzewie|Tree house|Cabane dans l'arbre", 1640, "boden", re(-11, -60, 22, 60, "#b7805a", 5) + `<g fill="#9fb67c" ${U}>${[[-40, -92], [40, -92], [-22, -114], [22, -114], [0, -78]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="21"/>`).join("")}</g>` + re(-24, -92, 48, 38, "#e8cfa5", 4) + tw("M-32-90L0-116L32-90Z", "#d9705f") + re(-7, -76, 14, 22, "#8a6a58", 6) + kr(14, -78, 5, "#cfe3ea") + tl("M-22-54L-30 0M-34-54L-42 0M-24-40H-36M-26-26H-38M-28-12H-40", 3.5, "#8a6a58")],
  karussell: ["Karussell|Karuzela|Carousel|Carrousel", 1820, "boden", tw("M-50-12H50L44 0H-44Z", "#eeb0a8") + tl("M0-12V-88", 7, "#f3d58c") + `<g class="faehrt">${[["#fbf4e6", -30], ["#c9b0db", 0], ["#b7cf9c", 30]].map(([c, x], i) => tl(`M${x}-14V-84`, 3) + `<g transform="translate(${x} ${i % 2 ? -46 : -36})">${tw("M-11 4Q-12-6-2-6Q2-18 11-14L8-6Q10 4 4 6Z", c)}</g>`).join("")}</g>` + tw("M-56-84Q0-134 56-84Z", "#d9907c") + tw("M-20-84Q0-130 20-84Z", "#fbf4e6") + tl("M0-110V-122", 4) + kr(0, -124, 5, "#f3d58c")],
  rakete: ["Traumrakete|Rakieta marzeń|Dream rocket|Fusée des rêves", 2000, "boden", `<g class="schwebt">${tw("M-24-34L-42-6L-20-14ZM24-34L42-6L20-14Z", "#d9705f") + tw("M-12-12H12L6 4L0-2L-6 4Z", "#f3d58c", U + ' class="funkel"') + tw("M0-128Q34-92 24-14H-24Q-34-92 0-128Z", "#fbf4e6") + tw("M0-128Q18-110 23-92H-23Q-18-110 0-128Z", "#d9705f") + kr(0, -66, 14, "#a6cbdb") + tl("M-22-34H22", 4, "#d9907c")}</g>`],
};
for (const m of Object.values(MOEBEL)) m[3] = lebendig(m[3]);
// ---------- Sticker ----------
const SEITEN = ["🐻 🐼 🐰 🐨 🐶 🦊 🐸 🥔", "🐮 🐷 🐔 🐑 🦌 🐌", "🐙 🐠 🦀 🐳 🐢 🦆 🐧 ⛄", "🐯 🐒 🐘 🦜 🐍 🐪 🦎", "🦄 🐉 🦕 🦖 👽 👻 🦇 🕷️", "😺 😻 🙀 😹 😼 😽"].map(s => s.split(" ")), ALLE = SEITEN.flat();
const SEITE_LOHN = 100, DOPPELT = 5, HOECHSTENS = 40;
const moebel = new Set([].concat(liesJson("moebel", [])).filter(k => typeof k === "string" && Object.hasOwn(MOEBEL, k)));
const sticker = new Set([].concat(liesJson("sticker", [])).filter(z => ALLE.includes(z)));
let tueten = zahl("tueten", 1, 999), siegeGesamt = zahl("siege", 0);
const hatMoebel = k => MOEBEL[k][1] === 0 || moebel.has(k), istTier = id => ALLE.includes(id), lageVon = id => istTier(id) || id === "ich" ? "boden" : MOEBEL[id][2];
// Im Zimmer: [id, x, y]. Nur Bekanntes und Eigenes wird geladen, "ich" ist der Avatar.
const klemme = (id, x, y) => [Math.round(Math.min(340, Math.max(20, x))), Math.round(lageVon(id) === "wand" ? Math.min(285, Math.max(50, y)) : Math.min(490, Math.max(328, y)))];
const START_RAUM = [["bild", 262, 130], ["teppich", 180, 440], ["pflanze", 312, 352], ["ich", 180, 446]];
let altRaum = liesJson("raum", null);
// Das Zimmer war früher niedriger (400 statt 500): alte Plätze einmal umrechnen
if (Array.isArray(altRaum) && lies("raumart") !== "2") altRaum = altRaum.map(r => Array.isArray(r) && Number.isFinite(r[2]) ? [r[0], r[1], r[2] < 240 ? 50 + (r[2] - 40) * 1.27 : 328 + (r[2] - 262) * 1.24] : r);
let raum = [].concat(altRaum ?? START_RAUM).filter((r, i, a) => Array.isArray(r) && (r[0] === "ich" || (typeof r[0] === "string" && ((Object.hasOwn(MOEBEL, r[0]) && hatMoebel(r[0])) || sticker.has(r[0])))) && Number.isFinite(r[1]) && Number.isFinite(r[2]) && a.findIndex(q => q?.[0] === r[0]) === i).slice(0, HOECHSTENS).map(([id, x, y]) => [id, ...klemme(id, x, y)]);
if (!raum.some(r => r[0] === "ich")) raum.push(["ich", 180, 446]);
const sichereHeim = () => { merk("moebel", JSON.stringify([...moebel])); merk("sticker", JSON.stringify([...sticker])); merk("raum", JSON.stringify(raum)); merk("raumart", 2); merk("tueten", tueten); merk("siege", siegeGesamt) };

// ---------- Tagesaufgaben ----------
const AUFGABEN = [["siege", 3], ["sterne", 8], ["faecher", 15], ["ohne", 2], ["serie", 3]], TAG_LOHN = 15;
let heute = liesJson("heute", null);
function tagesstand() {
  const d = new Date(), t = tagText(d);
  if (heute?.tag !== t || typeof heute.n !== "object" || !heute.n || !Array.isArray(heute.geholt)) heute = { tag: t, n: {}, geholt: [] };
  const i = Math.floor(new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() / 864e5) % 4; // jeden Tag eine andere Mischung
  return [AUFGABEN[0], AUFGABEN[1 + i], AUFGABEN[1 + (i + 1) % 4]];
}
const stand = ([art, ziel]) => Math.min(ziel, Number(heute.n[art]) || 0), offeneLoehne = () => tagesstand().filter(a => stand(a) >= a[1] && !heute.geholt.includes(a[0])).length;
function zaehle(art, n = 1) { tagesstand(); heute.n[art] = (Number(heute.n[art]) || 0) + n; merk("heute", JSON.stringify(heute)) }
// Nach jedem Sieg: Aufgaben zählen, alle 3 Siege und bei jedem Boss eine Tüte
function siegZaehlen() {
  siegeGesamt++; zaehle("siege"); zaehle("sterne", sterne3()); if (zurueckRest === 5 && !gerettet) zaehle("ohne");
  tagesstand(); heute.n.serie = Math.max(Number(heute.n.serie) || 0, serie); merk("heute", JSON.stringify(heute));
  const neu = siegeGesamt % 3 === 0 || regel.art === "boss"; if (neu) tueten++;
  sichereHeim(); return neu;
}
// Alles, was sich beim Spielen ändert: Schilder, Münzen, Zähler
let gezeichnet = "";
function zeigHeimKnoepfe() {
  const t = ht(), n = offeneLoehne();
  ["albumauf", "aufgabenauf"].forEach((id, i) => { $(id).querySelector("b").textContent = t.knoepfe[i] });
  ["zumspiel", "heimauf"].forEach((id, i) => { $(id).querySelector("b").textContent = t.tabs[i] });
  $("albumauf").querySelector("small").textContent = tueten || ""; $("aufgabenauf").querySelector("small").textContent = n || ""; $("heimauf").querySelector("small").textContent = tueten + n || "";
  $("wischtipp").textContent = t.wisch; $("wischtipp").hidden = !seite || !!hModus || !!lies("gewischt");
  $("hboerse").textContent = "🪙 " + muenzen; $("hboerse").setAttribute("aria-label", pt().markt + ", " + pt().stand(muenzen));
  zeigIch(); if (gezeichnet !== zustand()) zeigHeim();
}
function zeigAufgaben() {
  const t = ht(), liste = tagesstand(), alle = liste.every(a => heute.geholt.includes(a[0]));
  $("atitel").textContent = "📋 " + t.auf; $("azu").textContent = t.zu; $("abonus").textContent = alle ? "🎒 " + t.tuete + " · " + t.morgen : "🎒 " + t.bonus;
  $("aliste").replaceChildren(...liste.map(a => {
    const z = document.createElement("div"), n = document.createElement("b"), l = document.createElement("div"), i = document.createElement("i"), s = stand(a), b = document.createElement("button"), geholt = heute.geholt.includes(a[0]);
    z.className = "aufgabe"; n.textContent = t.art[a[0]](a[1]); l.className = "balken"; i.style.width = s / a[1] * 100 + "%"; l.append(i);
    b.className = "knopf gold"; b.disabled = geholt || s < a[1]; b.textContent = geholt ? "✓ " + t.fertig : s < a[1] ? `${s}/${a[1]} · ${TAG_LOHN} 🪙` : t.holen(TAG_LOHN);
    b.onclick = () => {
      if (heute.geholt.includes(a[0])) return;
      heute.geholt.push(a[0]); if (tagesstand().every(x => heute.geholt.includes(x[0]))) tueten++;
      merk("heute", JSON.stringify(heute)); sichereHeim(); gibMuenzen(TAG_LOHN); zeigAufgaben();
    };
    z.append(n, l, b); return z;
  }));
}
$("aufgabenauf").onclick = () => { zeigAufgaben(); $("aufgaben").showModal() };
$("azu").onclick = () => $("aufgaben").close();

// ---------- Album ----------
const TUETE = `<svg viewBox="-60 -70 120 130">${tw("M-38-34L-30-44L-20-34L-10-44L0-34L10-44L20-34L30-44L38-34V44Q38 52 30 52H-30Q-38 52-38 44Z", "#f4b9aa")}${tw("M-38-10H38V22H-38Z", "#fbf4e6")}<g transform="translate(0 6) scale(.5)">${auglein() + baeckchen() + SCHNUTE.w}</g>${paar(tw("M0-46L-20-58V-36Z", "#f3d58c"))}</svg>`;
const bildVon = z => `<svg class="tierbild" viewBox="-62 -64 124 148" aria-hidden="true">${TIERE[z].form ? `<g transform="translate(0 10)">${TIERE[z].form}</g>` : ganzTier(TIERE[z])}</svg>`;
function zeigAlbum() {
  const t = ht();
  $("btitel").textContent = "📖 " + t.album; $("bstand").textContent = t.stand(sticker.size, ALLE.length); $("bregel").textContent = t.regel; $("bzu").textContent = t.zu;
  $("bauf").textContent = tueten ? "🎒 " + t.oeffne(tueten) : t.keine; $("bauf").disabled = !tueten;
  $("bliste").replaceChildren(...SEITEN.flatMap((s, i) => {
    const h = document.createElement("h3"), g = document.createElement("div"), n = s.filter(z => sticker.has(z)).length;
    h.textContent = `${t.seiten[i]} ${n}/${s.length}${n === s.length ? " 🏅" : ""}`; g.className = "seite";
    g.append(...s.map(z => { const e = document.createElement("div"); e.className = "sticker" + (sticker.has(z) ? "" : " fehlt"); e.innerHTML = bildVon(z); return e }));
    return [h, g];
  }));
}
let oeffnet = false;
async function oeffneTuete() {
  if (oeffnet || !tueten) return;
  oeffnet = true; tueten--;
  // Meist etwas Neues, manchmal ein doppelter Sticker
  const fehlt = ALLE.filter(z => !sticker.has(z)), aus = fehlt.length && Math.random() < .8 ? fehlt : ALLE, z = aus[Math.random() * aus.length | 0], neu = !sticker.has(z), t = ht();
  let text = t.neu, plus = 0;
  if (neu) { sticker.add(z); const s = SEITEN.find(s => s.includes(z)); if (s.every(x => sticker.has(x))) { plus = SEITE_LOHN; text += " " + t.seite(plus) } } else { plus = DOPPELT; text = t.doppelt(plus) }
  muenzen += plus; sichere(); sichereHeim(); // sofort sichern, die Animation ist nur Schau
  $("ubild").className = "tuete"; $("ubild").innerHTML = TUETE; $("utext").textContent = "…"; $("uok").textContent = t.album2; $("uok").disabled = true; $("ueberraschung").showModal(); Musik.klang("wirbel"); brumm([20, 60, 20, 60, 30]);
  await new Promise(r => setTimeout(r, ruhig() ? 50 : 1100));
  $("ubild").className = "treffer"; $("ubild").innerHTML = bildVon(z); $("utext").textContent = text; $("uok").disabled = false; Musik.klang(neu ? "sieg" : "geschenk"); regen(neu ? 26 : 8, neu ? ["✨", "🎀", "⭐"] : ["🪙"]);
  oeffnet = false; zeigAlbum(); zeig();
}
$("albumauf").onclick = () => { zeigAlbum(); $("album").showModal(); $("album").scrollTop = 0 };
$("bauf").onclick = oeffneTuete; $("bzu").onclick = () => $("album").close(); $("uok").onclick = () => $("ueberraschung").close();
$("ueberraschung").addEventListener("cancel", e => { if (oeffnet) e.preventDefault() });

// ---------- Seiten wechseln ----------
// Zuhause liegt links und kommt zuerst, das Spiel liegt rechts. seite: 0 = Spiel, 1 = Zuhause
let seite = 1, seitenUhr = 0;
function zeigSeite(n, sofort = ruhig()) { $("seiten").scrollTo({ left: n ? 0 : $("seiten").clientWidth, behavior: sofort ? "instant" : "smooth" }) }
function seiteDa() {
  const n = Math.round($("seiten").scrollLeft / $("seiten").clientWidth) ? 0 : 1;
  if (n !== seite) {
    seite = n; $("menue").hidden = true; $("zahn").setAttribute("aria-expanded", false); $("ansage").classList.remove("an");
    if (!n) merk("gewischt", 1);
    $("wischtipp").hidden = !n || !!lies("gewischt"); seitenLage();
  }
  // Erst wenn das Wischen fertig ist, das Zimmer wieder aufräumen
  clearTimeout(seitenUhr); seitenUhr = setTimeout(() => { document.body.classList.toggle("daheim", seite === 1); if (!seite) { if (hModus) bearbeite(null); if ($("start").hidden) spielDa() } }, 150);
}
function seitenLage() {
  $("spiel").inert = seite === 1; $("heim").inert = seite === 0;
  ["zumspiel", "heimauf"].forEach((id, i) => i === seite ? $(id).setAttribute("aria-current", "page") : $(id).removeAttribute("aria-current"));
}
$("seiten").addEventListener("scroll", seiteDa, { passive: true });
$("zumspiel").onclick = () => zeigSeite(0); $("heimauf").onclick = () => zeigSeite(1);
seitenLage(); document.body.classList.add("daheim"); zeigSeite(1, true);
// Beim ersten Blick aufs Spiel: Level ansagen und ein offenes Ergebnis zeigen
let angesagt = false;
function spielDa() { if (angesagt) return; angesagt = true; zeigAnfang(); if (tippZug) zeig(); else sageAn(); pruefeEnde(300) }
// Zurück-Taste am Handy: erst Fenster schließen, dann Bearbeiten beenden, dann nach Hause. false = App verlassen
window.DozyZurueck = () => {
  const d = [...document.querySelectorAll("dialog[open]")].at(-1);
  if (d) { if (d.dispatchEvent(new Event("cancel", { cancelable: true }))) d.close(); return true }
  if (!$("menue").hidden) { $("menue").hidden = true; return true }
  if (hModus) { bearbeite(null); return true }
  if (!seite && $("start").hidden) { zeigSeite(1); return true }
  return false;
};

// ---------- Zuhause ----------
const MODI = ["stil", "moebel", "tiere"];
let hModus = null, sKat = "frisur", hWahl = null, hGewaehlt = null, hNotiz = ""; // hModus: null = nur ansehen
// Noch nicht gekauft, aber schon zur Ansicht im Zimmer: [id, x, y]. Wird nie gespeichert.
let hProbe = null;
const mitProbe = () => hProbe && hProbe[0] === hWahl ? [...raum, hProbe] : raum;
// Dort hin, wo am meisten Platz ist
function freierPlatz(id) {
  const l = lageVon(id), y = l === "wand" ? [110, 210] : l === "flach" ? [430] : [365, 430], da = raum.filter(r => (lageVon(r[0]) === "wand") === (l === "wand") && lageVon(r[0]) !== "flach");
  const frei = ([x, y]) => Math.min(999, ...da.map(r => Math.hypot(r[1] - x, (r[2] - y) * 1.3)));
  return [id, ...y.flatMap(y => [85, 180, 275].map(x => [x, y])).sort((a, b) => frei(b) - frei(a))[0]];
}
const zustand = () => JSON.stringify([avatar, raum, lang, muenzen, level, hModus]);
const GROESSE = id => id === "ich" ? 1.5 : lageVon(id) === "flach" ? 1.35 : 1.2;
const zeichne = id => id === "ich" ? avatarSvg(hModus === "stil" ? probe : avatar, "figur").replace("<svg ", '<svg x="-62" y="-170" width="124" height="176" ').replace(/^/, '<g class="atmet" style="transform-origin:0 0">') + "</g>" : istTier(id) ? `<g transform="translate(0 ${TIERE[id].form ? -26 : -59}) scale(.76)"><g class="atmet">${TIERE[id].form ?? ganzTier(TIERE[id])}</g></g>` : MOEBEL[id][3];
const ebene = r => lageVon(r[0]) === "wand" ? r[2] - 1000 : lageVon(r[0]) === "flach" ? r[2] - 500 : r[2];
const lage = r => `translate(${r[1]} ${r[2]}) scale(${GROESSE(r[0])})`;
// Das Zimmer ist 360 x 500 groß. Ist mehr Platz da, sieht man mehr Wand und Boden. Beim Anziehen rückt die Figur näher.
function ausschnitt() {
  const s = $("hraum").firstElementChild, w = $("hraum").clientWidth || 390, h = $("hraum").clientHeight || 600; if (!s) return;
  const [, x, y] = raum.find(r => r[0] === "ich");
  if (hModus === "stil") { const hoch = Math.max(370, 250 * h / w), breit = hoch * w / h; return s.setAttribute("viewBox", `${x - breit / 2} ${y - 140 - hoch / 2} ${breit} ${hoch}`) }
  const breit = Math.max(360, 500 * w / h), hoch = breit * h / w;
  s.setAttribute("viewBox", `${180 - breit / 2} ${(500 - hoch) * .55} ${breit} ${hoch}`);
}
function zeigRaum() {
  const [wand, holz] = ding("grund", (hModus === "stil" ? probe : avatar).grund)[2], reihen = [...Array(14).keys()];
  $("hraum").innerHTML = `<svg viewBox="0 0 360 500" preserveAspectRatio="xMidYMid slice"><rect x="-900" y="-700" width="2160" height="1022" fill="${wand}"/><path d="${[...Array(36).keys()].map(i => `M${i * 60 - 880}-700h24V320h-24Z`).join("")}" fill="#fff" opacity=".25"/><rect x="-900" y="320" width="2160" height="900" fill="${holz}"/><path d="${reihen.map(i => `M-900 ${320 + i * 54}H1260` + [...Array(14).keys()].map(k => `M${k * 160 - 850 + i % 3 * 55} ${320 + i * 54}v54`).join("")).join("")}" fill="none" stroke="${TINTE}" stroke-opacity=".2" stroke-width="3"/><rect x="-900" y="310" width="2160" height="12" fill="#fff" opacity=".45"/>${[...mitProbe()].sort((a, b) => ebene(a) - ebene(b)).map(r => `<g class="ding${hGewaehlt === r[0] || r === hProbe ? " an" : ""}" data-id="${r[0]}" transform="${lage(r)}">${zeichne(r[0])}</g>`).join("")}</svg>`;
  ausschnitt();
}
new ResizeObserver(ausschnitt).observe($("hraum"));
const sprachTeil = x => x.split("|")[SPRACHEN.indexOf(lang)];
function zeigHeim() {
  const t = ht(), stil = hModus === "stil", tiere = hModus === "tiere";
  knopfReihe($("hreiter"), t.reiter, MODI.indexOf(hModus), i => bearbeite(hModus === MODI[i] ? null : MODI[i]));
  $("hraum").classList.toggle("zieh", !!hModus && !stil);
  $("hauswahl").hidden = !hModus; $("skat").hidden = !stil; $("extras").hidden = !!hModus; $("hfertig").hidden = !hModus; $("hfertig").textContent = "✓ " + pt().fertig;
  zeigRaum();
  if (stil) {
    knopfReihe($("skat"), pt().kat, KATS.indexOf(sKat), i => { sKat = KATS[i]; probe = { ...avatar }; hNotiz = ""; zeigHeim(); $("hliste").scrollLeft = 0 });
    $("hliste").replaceChildren(...DINGE[sKat].filter(d => d[4] !== -1 || hat(sKat, d)).map(d => {
      const da = hat(sKat, d);
      return karte(sKat, d, probe[sKat] === d[0], da ? "" : d[3] ? pt().ab(d[3]) : "🪙 " + d[4], !da, () => {
        probe = { ...avatar, [sKat]: d[0] }; hNotiz = da ? "" : pt().probe;
        if (da) { avatar = { ...probe }; sicherAvatar(); Musik.klang("nimm") }
        zeigHeim();
      }, probe);
    }));
  } else if (hModus) {
    const ids = tiere ? ALLE.filter(z => sticker.has(z)) : Object.keys(MOEBEL).sort((a, b) => MOEBEL[a][1] - MOEBEL[b][1]);
    $("hliste").replaceChildren(...ids.map(id => {
      const b = document.createElement("button"), n = document.createElement("b"), s = document.createElement("small"), da = tiere || hatMoebel(id), drin = raum.some(r => r[0] === id);
      b.className = "sache" + (hWahl === id || (drin && da) ? " wahl" : ""); b.setAttribute("aria-pressed", drin);
      b.innerHTML = tiere ? bildVon(id) : `<svg viewBox="${MOEBEL[id][2] === "boden" ? "-76 -128 152 134" : "-90 -58 180 116"}" aria-hidden="true">${MOEBEL[id][3]}</svg>`;
      if (!tiere) n.textContent = sprachTeil(MOEBEL[id][0]); else b.setAttribute("aria-label", id === "🥔" ? "Capybara" : id);
      s.textContent = da ? (drin ? "✓" : "") : "🪙 " + MOEBEL[id][1]; b.append(n, s);
      b.onclick = () => { hNotiz = ""; if (!da) { hWahl = id; hGewaehlt = null; hProbe = freierPlatz(id); Musik.klang("leg"); return zeigHeim() } hWahl = null; drin ? raeumeWeg(id) : stelleHin(id) };
      return b;
    }));
  }
  $("hhinweis").textContent = !hModus || stil ? "" : tiere && !sticker.size ? t.leer : hWahl ? t.ansicht : t.hinweis;
  const zu = stil && gesperrteWahl();
  $("hkauf").hidden = !zu && !hWahl; if (zu) $("hkauf").textContent = pt().kaufe(dingName(zu[1]), zu[1][4]); else if (hWahl) $("hkauf").textContent = pt().kaufe(sprachTeil(MOEBEL[hWahl][0]), MOEBEL[hWahl][1]);
  $("hweg").hidden = !hModus || stil || !hGewaehlt || hWahl || hGewaehlt === "ich"; $("hweg").textContent = t.weg; $("hmeldung").textContent = hNotiz;
  $("wischtipp").hidden = !seite || !!hModus || !!lies("gewischt");
  gezeichnet = zustand();
}
// Öffnet das Pult zum Anziehen, für Möbel oder Tiere. null = nur ansehen
function bearbeite(modus, id = null) { hModus = modus; hWahl = null; hGewaehlt = id; hNotiz = ""; probe = { ...avatar }; zeigHeim(); $("hliste").scrollLeft = 0 }
function stelleHin(id, platz = null) {
  if (raum.length >= HOECHSTENS) { hNotiz = ht().voll; return zeigHeim() }
  const l = lageVon(id); raum.push(platz ?? [id, ...klemme(id, 60 + Math.random() * 240, l === "wand" ? 80 + Math.random() * 150 : l === "flach" ? 440 : 350 + Math.random() * 120)]);
  hGewaehlt = id; Musik.klang("leg"); sichereHeim(); zeigHeim();
}
function raeumeWeg(id) { raum = raum.filter(r => r[0] !== id); hGewaehlt = null; Musik.klang("nimm"); sichereHeim(); zeigHeim() }
$("hkauf").onclick = () => {
  const zu = hModus === "stil" && gesperrteWahl();
  if (zu) { const [k, d] = zu; hNotiz = kaufeDing(k, d) ? pt().gekauft(dingName(d)) : pt().zuwenig(d[4] - muenzen); return zeigHeim() }
  const id = hWahl; if (!id || hatMoebel(id)) return;
  const preis = MOEBEL[id][1];
  if (muenzen < preis) { hNotiz = pt().zuwenig(preis - muenzen); return zeigHeim() }
  muenzen -= preis; moebel.add(id); hWahl = null; sichere(); Musik.klang("geschenk"); regen(14, ["🪙", "✨"]); stelleHin(id, hProbe?.[0] === id ? hProbe : null); hProbe = null; sichereHeim(); zeig();
};
// Beim Ansehen hüpft ab und zu jemand im Zimmer
setInterval(() => {
  if (!seite || hModus || document.hidden || document.querySelector("dialog[open]")) return;
  const l = $("hraum").querySelectorAll(".atmet"), g = l[Math.random() * l.length | 0]?.parentElement; if (!g || g.classList.contains("hopst")) return;
  const h = document.createElementNS("http://www.w3.org/2000/svg", "g"); h.setAttribute("class", "hopst"); while (g.firstChild) h.append(g.firstChild); g.append(h); h.onanimationend = e => { if (e.target !== h) return; while (h.firstChild) g.insertBefore(h.firstChild, h); h.remove() };
}, 2600);
$("hweg").onclick = () => hGewaehlt && raeumeWeg(hGewaehlt);
$("hfertig").onclick = () => bearbeite(null);
// Beim Ansehen: Figur antippen zum Anziehen, Sachen antippen zum Umstellen
$("hraum").addEventListener("click", e => {
  const id = e.target.closest(".ding")?.dataset.id;
  if (!id || hModus) return;
  Musik.klang("kicher"); id === "ich" ? bearbeite("stil") : bearbeite(istTier(id) ? "tiere" : "moebel", id);
});
// Ziehen mit Finger oder Maus, nur bei Möbeln und Tieren. Sonst gehört das Wischen dem Seitenwechsel.
let zug = null;
const imRaum = e => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform($("hraum").firstElementChild.getScreenCTM().inverse()); return [p.x, p.y] };
$("hraum").addEventListener("pointerdown", e => {
  if (!hModus || hModus === "stil" || zug) return;
  const g = e.target.closest(".ding"); if (!g) { if (hGewaehlt) { hGewaehlt = null; zeigHeim() } return }
  const r = mitProbe().find(r => r[0] === g.dataset.id), [x, y] = imRaum(e);
  zug = { g, r, dx: r[1] - x, dy: r[2] - y, weit: false, id: e.pointerId }; $("hraum").setPointerCapture(e.pointerId); g.classList.add("an"); Musik.klang("nimm");
});
$("hraum").addEventListener("pointermove", e => {
  if (!zug || e.pointerId !== zug.id) return;
  const [x, y] = imRaum(e), n = klemme(zug.r[0], x + zug.dx, y + zug.dy);
  zug.r[1] = n[0]; zug.r[2] = n[1]; zug.weit = true; zug.g.setAttribute("transform", lage(zug.r));
});
for (const art of ["pointerup", "pointercancel"]) $("hraum").addEventListener(art, e => {
  if (!zug || e.pointerId !== zug.id) return;
  hGewaehlt = zug.r[0]; if (zug.weit) Musik.klang("leg"); zug = null; sichereHeim(); zeigHeim();
});

// ---------- Figuren im Hintergrund kitzeln ----------
document.addEventListener("pointerdown", e => {
  if (!$("start").hidden || e.target.closest("button,dialog,#menue,.fach,#heim,#leiste") || document.querySelector("dialog[open]")) return;
  const w = [...document.querySelectorAll("#szene .unten .wipp .wipp")].reverse().find(w => { const r = w.getBoundingClientRect(); return e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom });
  if (!w) return;
  Musik.klang("kicher"); brumm(15);
  if (ruhig()) return;
  w.closest("svg").animate([{ transform: "none" }, { transform: "scale(1.12,.86)", offset: .15 }, { transform: "translateY(-30px) rotate(-8deg) scale(.95,1.08)", offset: .4 }, { transform: "translateY(0) scale(1.1,.9)", offset: .7 }, { transform: "none" }], { duration: 650, easing: "ease-out" });
  const luft = WELTEN[welt()].luft.filter(l => l.length <= 3).concat("💛");
  for (let i = 0; i < 5; i++) {
    const s = document.createElement("div"); s.className = "funke"; s.textContent = luft[i % luft.length]; s.style.cssText = `left:${e.clientX - 10}px;top:${e.clientY - 20}px`; document.body.append(s);
    s.animate([{ transform: "scale(.3)" }, { transform: `translate(${(i - 2) * 26}px,${-50 - i % 2 * 26}px) scale(1.1)`, opacity: 1, offset: .6 }, { transform: `translate(${(i - 2) * 32}px,-100px) scale(.6)`, opacity: 0 }], { duration: 900, easing: "ease-out" }).onfinish = () => s.remove();
  }
});

// Leben im Bild: ab und zu blinzelt jemand, im Zimmer hüpft ein Tierfreund. Nur kurze Bewegungen, damit das Handy dazwischen Pause hat.
setInterval(() => {
  if (document.hidden || ruhig() || zug) return;
  const offen = [...document.querySelectorAll("dialog[open]")].at(-1), wer = q => { const a = (offen ?? $(seite ? "heim" : "spiel")).querySelectorAll(q); return a[Math.random() * a.length | 0] };
  for (let i = 0; i < 2; i++) wer(".blinzel,.blinzel2")?.animate([{ transform: "scaleY(1)" }, { transform: "scaleY(.1)" }, { transform: "scaleY(1)" }], 180);
  if (!offen && seite) wer("#hraum .atmet")?.animate([{ transform: "scale(1)" }, { transform: "scale(1.06,.9)", offset: .25 }, { transform: "translateY(-12px) scale(.97,1.05)", offset: .55 }, { transform: "scale(1.04,.95)", offset: .85 }, { transform: "scale(1)" }], { duration: 550, easing: "ease-in-out" });
}, 1100);
