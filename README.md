# cozy-sword-app

Cozy Sort: ein gemütliches Sortier-Puzzle für Android und den Browser.

- `index.html`: das ganze Spiel, direkt im Browser spielbar
- `src/nativ.js`: Werbung (AdMob) und Kauf „No Ads“ in der Android-App
- `android/`: Android-Projekt (Capacitor)
- `test/`: automatische Tests

```
npm ci
npm run build && npm test
npm run android:test
```

Schritte bis zum Play Store, Kostenrechnung und Schutz stehen in [ANLEITUNG.md](ANLEITUNG.md).

Signaturschlüssel, Passwörter und `keystore.properties` gehören nie in dieses Repository.
