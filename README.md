# cozy-sword-app

Snoozy Sort: ein gemütliches Sortier-Puzzle für Android und den Browser.

- `index.html`, `stil.css`: Seite und Aussehen, direkt im Browser spielbar
- `spiel.js`: Level, Regeln, Serien, Tipps
- `tiere.js`, `welten.js`: gezeichnete Tiere und die 20 Welten
- `avatar.js`, `profil.js`: Avatar, Profil, Münzen, Shop
- `heim.js`: Seitenwechsel, Zimmer mit Figur, Sticker-Album, Tagesaufgaben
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
