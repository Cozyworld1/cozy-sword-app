# cozy-sword-app

Dozy Sort: ein gemütliches Sortier-Puzzle für Android und den Browser.

- `index.html`, `stil.css`: Seite und Aussehen, direkt im Browser spielbar
- `js/spiel.js`: Start, Level, Wischen, Belohnungen; `js/brett.js`: Regeln, Level und Löser; `js/nacht.js`: Zeichnung der Betten
- `js/gaeste.js`, `js/betten.js`, `js/moebel.js`, `js/bildchen.js`: gezeichnete Gäste, Betten, Möbel und Symbole
- `js/avatar.js` mit `figur.js`, `tiere.js`, `huete.js`, `sitz.js`, `mensch.js`, `gewand.js`: die eigene Figur
- `js/heim.js`: Zuhause mit vier Räumen; `js/menue.js`: alle Blätter; `js/spiele.js`: Nachtschicht, Schäfchen zählen, Kissenturm
- `js/geschichte.js`, `js/texte.js`: Geschichte und Texte in Deutsch, Englisch, Französisch und Polnisch
- `js/stand.js`: Spielstand, Münzen, Aufgaben; übernimmt Level und Münzen aus dem alten Spiel
- `bilder/`: gemalte Hintergründe, `werkzeug/bilder.py` bereitet sie vor, `werkzeug/titel.html` malt das Titelbild
- `store/`: Bilder und Texte für die Store-Seite (`node build.js test && node store/bilder.mjs`)
- `musik.js`: eigene Lieder und Klänge, `musik/`: gemeinfreie Stücke mit Quellen
- `src/nativ.js`: Werbung (AdMob) und Käufe in der Android-App
- `android/`: Android-Projekt (Capacitor)
- `test/`: automatische Tests

```
npm ci
npm run build && npm test
npm run android:test
```

Schritte bis zum Play Store, Kostenrechnung und Schutz stehen in [ANLEITUNG.md](ANLEITUNG.md).

Signaturschlüssel, Passwörter und `keystore.properties` gehören nie in dieses Repository.

## Bilder und Schrift

Figuren, Betten, Möbel und Symbole sind eigene Zeichnungen im Code. Der Strich kommt von perfect-freehand 1.2.3 (MIT-Lizenz, © 2021 Stephen Ruiz Ltd, Hinweis in `js/freihand.js`). Die Hintergründe sind eigene Entwürfe, gemalt mit FLUX.2 klein 4B (Black Forest Labs, Apache-2.0). Schriften: Nunito und DynaPuff (SIL Open Font License 1.1). Quellen der Musik stehen in `musik/`.
