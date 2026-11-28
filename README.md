# RTM – Road to Maschine

Private Fitness-App: Ernährung, Training, Körper und Plan. Installierbar als Web-App (PWA).

- App-Dateien: `index.html`, `manifest.webmanifest`, `sw.js`, `icons/`
- Datenverbindung: `apps-script/Code.gs` (wird in Google Apps Script eingefügt, nicht hier ausgeführt)
- Einrichtung: siehe `ANLEITUNG.md`

## Ernährung

Der Bereich Ernährung hat vier Teile: Tagebuch (ersetzt MyFitnessPal), Rezepte, Ideen und Verlauf.
Die Daten liegen in der Tabelle „Fitness-Cockpit Daten“ in den Blättern `Rezepte`, `Ideen`, `Favoriten` und `Tagebuch`.
Es wird nur angehängt, nie überschrieben: Pro ID gilt die jüngste Zeile, gelöschte Einträge stehen auf Status „gelöscht“.
Tage, die im Tagebuch erfasst sind, ersetzen die MyFitnessPal-Werte aus dem Blatt `Nutrition`.
Produktdaten beim Barcode-Scan kommen von Open Food Facts.
