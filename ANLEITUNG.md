# Cozy Sort: So kommt die App in den Play Store

## Was schon fertig ist
- Spiel mit 6 gemalten Welten, 4 Sprachen, Tipp, Neustart und gespeichertem Spielstand
- 3 Level frei, danach ein Belohnungsvideo für 3 weitere
- „No Ads“ als einmaliger Kauf für 1,99 €, mit Wiederherstellen und Rücknahme bei Erstattung
- Einwilligungsabfrage für Werbung (in der EU Pflicht)
- Schutzmaßnahmen (siehe unten) und automatische Tests

## Wie die Werbung funktioniert
Du musst keine Firmen ansprechen. Du meldest dich bei **Google AdMob** an, Google verkauft den Werbeplatz automatisch und überweist dir deinen Anteil. In der App ist bisher nur Googles Test-Werbung aktiv, sie bringt kein Geld.

Belohnungsvideos dürfen nur laufen, wenn der Spieler selbst auf „Video ansehen“ tippt. Deshalb startet das Video nicht von allein.

**Wichtig:** Klick nie auf deine eigene echte Werbung. Google kann dafür dein Konto sperren.

## Was nur du machen kannst
1. **Namen klären.** „Cozy Sort“ heißen schon mindestens zwei andere Spiele (Hitapps und Matchala Games). Such dir am besten einen eigenen Namen.
2. **Gewerbe anmelden** und das Finanzamt nach Kleinunternehmerregelung und USt-IdNr. fragen.
3. **Google Play Console** öffnen: einmalig 25 $. Für Geld brauchst du dort ein Zahlungsprofil. Bei Apps mit Verkäufen kann deine Anschrift öffentlich sichtbar sein.
4. **Produkt anlegen:** Einmaliges Produkt mit der ID `no_ads`, Preis 1,99 €.
5. **AdMob-Konto** öffnen, App anlegen und einen Anzeigenblock „Mit Prämie“ (Rewarded) erstellen. Unter „Datenschutz und Mitteilungen“ die DSGVO-Mitteilung einschalten.
6. Beide AdMob-IDs in `config.json` eintragen.
7. In `datenschutz.html`, `impressum.html` und `nutzung.html` alle `[BITTE …]`-Stellen ausfüllen. Die Datenschutzseite muss auch im Internet stehen, dazu die Datei `app-ads.txt` von AdMob. Eine kleine kostenlose Website reicht.
8. **Test mit 12 Personen**, 14 Tage am Stück. Das verlangt Google bei neuen privaten Konten.
9. Zielgruppe in der Play Console ehrlich angeben. Für Kinder unter 13 gelten viel strengere Werberegeln, die diese Fassung nicht abdeckt.

## Datenschutz, Impressum und Angaben bei Google
Im Spiel stehen Datenschutz, Impressum und Nutzungsbedingungen unter „Einstellungen“. Es sind Entwürfe: Lass sie vor dem Start kurz von einer Anwältin, einem Anwalt oder einem Rechtstexte-Dienst prüfen.

**Datensicherheit in der Play Console** (wegen AdMob, Vorschlag zum Übernehmen):

| Frage | Antwort |
|---|---|
| Erhebt oder teilt die App Daten? | Ja |
| Ungefährer Standort (über die IP-Adresse) | erhoben und geteilt |
| App-Interaktionen | erhoben und geteilt |
| Diagnosedaten | erhoben und geteilt |
| Geräte- oder andere IDs (Werbe-ID) | erhoben und geteilt |
| Zwecke | Werbung, Analyse, Betrugsprävention |
| Verschlüsselt übertragen? | Ja |
| Nutzerkonto in der App? | Nein |
| Zahlungsdaten | Nein, das macht Google Play |

Vergleiche das vor dem Absenden mit Googles aktueller AdMob-Hilfe zur Datensicherheit.

**Altersfreigabe:** Fragebogen für Spiele ausfüllen. Gewalt, Sexualität, Glücksspiel, Drogen, Chat und Standortfreigabe: Nein. Käufe in der App: Ja.
**Weitere Angaben:** Enthält Werbung: Ja. Nutzt Werbe-ID: Ja, für Werbung. Zielgruppe: ab 13 oder älter. Weil das Spiel niedlich aussieht, kann Google nachfragen, ob es Kinder anspricht.

## Lohnt sich 1,99 €?
Annahmen: Verkauf in Deutschland, Google Play, unter 1 Mio. $ Umsatz im Jahr.

| Pro Verkauf | Betrag |
|---|---|
| Spieler zahlt | 1,99 € |
| minus 19 % Mehrwertsteuer (führt Google ab) | 0,32 € |
| minus Google 15 % (10 % Service, 5 % Zahlung) | 0,25 € |
| **Auszahlung an dich** | **1,42 €** |
| nach 25 % Einkommensteuer | 1,07 € |
| nach 35 % Einkommensteuer | 0,92 € |
| nach 42 % Einkommensteuer | 0,82 € |

Berechnet Google die Gebühr auf den Preis mit Mehrwertsteuer, sind es 1,37 € statt 1,42 €. Dein Steuersatz hängt von deinem gesamten Einkommen ab. Bleibt es unter dem Grundfreibetrag, zahlst du keine Einkommensteuer.

**Vergleich mit Werbung:** Ein Video bringt nach Branchenwerten weltweit grob 0,8 bis 1,8 Cent, am Anfang oft weniger. Eine geprüfte Zahl für Deutschland habe ich nicht gefunden.

| Einnahme pro Video | So viele Videos ersetzt ein Kauf | Das sind Level |
|---|---|---|
| 0,3 Cent (vorsichtig) | 473 | rund 1.420 |
| 0,8 Cent | 178 | rund 530 |
| 1,8 Cent | 79 | rund 240 |

**Ergebnis:** Ja, 1,99 € lohnt sich. Kaum jemand spielt so viele Level, also bringt ein Käufer fast immer mehr als ein Werbe-Spieler.

**Beispiel mit 1.000 Spielern** (angenommen: 4 Videos pro Person, 1 % kauft): Werbung 12 bis 72 €, Käufe rund 14 €. Reich wird man erst mit sehr vielen Spielern. Bei 2,99 € bekämst du 2,14 € pro Verkauf, das kannst du später testen.

AdMob zahlt erst ab 70 € Guthaben aus. Diese Rechnung ersetzt keine Steuerberatung.

## Schutz
- Die App lädt keinen fremden Programmcode. Eingeschleuste Skripte werden gesperrt.
- Nur verschlüsselte Verbindungen.
- Ob jemand bezahlt hat, entscheidet Google Play, nicht der Speicher der App.
- Karten- und Kontodaten landen nie in der App. Es gibt keinen eigenen Server, den man hacken könnte.
- Die fertige Fassung wird verkleinert und mit deinem Schlüssel signiert.

Hundertprozentig sicher ist keine App. Auf gerooteten Handys können Bastler Werbung umgehen. Schalte dagegen in der Play Console den automatischen Schutz (App-Integrität) ein. Bewahre deinen Signaturschlüssel und dein Google-Konto gut auf, mit Zwei-Faktor-Anmeldung.

## Für die Person, die die App baut
Nötig: Node 22, JDK 21, Android SDK 36.

```
npm ci
npm run build && npm test     # Tests
npm run android:test          # Test-App mit Test-Werbung
npm run android:release       # Fassung für den Play Store
```

Die Release-Fassung bricht ab, solange IDs oder Datenschutz-Angaben fehlen. Zum Signieren `android/keystore.properties` mit `storeFile`, `storePassword`, `keyAlias` und `keyPassword` anlegen. Die App-ID `app.cozysort.puzzle` lässt sich nach der ersten Veröffentlichung nicht mehr ändern. Für iPhone braucht es zusätzlich einen Mac, 99 $ im Jahr und Anpassungen am Kauf-Code.

## Quellen
- [Google-Play-Gebühren im EWR](https://support.google.com/googleplay/android-developer/answer/14659200)
- [Mehrwertsteuer bei Google Play](https://support.google.com/googleplay/android-developer/answer/138000?hl=en)
- [Regeln für Belohnungsvideos](https://support.google.com/admob/answer/7313578)
- [Test mit 12 Personen](https://support.google.com/googleplay/android-developer/answer/14151465)
- [AdMob-Auszahlungsgrenze](https://support.google.com/admob/answer/2772208?hl=en)
- [app-ads.txt](https://support.google.com/admob/answer/14538460?hl=en)
- [Richtwerte für Werbeeinnahmen (Playwire)](https://www.playwire.com/blog/admob-ecpm-benchmarks-what-publishers-should-expect)
