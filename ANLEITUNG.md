# RTM als App einrichten

Du brauchst etwa 10 Minuten, am besten am Laptop. Danach läuft RTM auf dem Handy als eigene App mit Icon, im Vollbild und ohne claude.ai.

## Teil 1: Die Datenverbindung (Google Apps Script)

1. Öffne die Tabelle **„Fitness-Cockpit Daten“** in Google Sheets.
2. Klicke oben auf **Erweiterungen → Apps Script**.
3. Lösche den Beispielcode und füge den kompletten Inhalt von **Code.gs** ein. Klicke auf das Speichern-Symbol.
4. Wähle oben in der Liste die Funktion **setup** aus und klicke auf **Ausführen**.
   - Google fragt nach Berechtigungen. Wähle dein Konto aus. Bei „Google hat diese App nicht überprüft“ klickst du auf **Erweitert**, dann auf **Zu RTM wechseln (unsicher)** und dann auf **Zulassen**. Das ist normal, weil das Script von dir selbst stammt.
5. Unten im **Ausführungsprotokoll** steht jetzt „Dein RTM-Zugangsschlüssel: …“. Kopiere diesen Schlüssel.
6. Klicke oben rechts auf **Bereitstellen → Neue Bereitstellung**.
   - Klicke beim Zahnrad auf **Web-App**.
   - **Ausführen als:** Ich
   - **Zugriff:** Jeder
   - Klicke auf **Bereitstellen** und kopiere die **Web-App-URL**. Sie endet auf `/exec`.

Der Zugriff steht auf „Jeder“, damit die App die Daten ohne Google-Anmeldung abrufen kann. Geschützt ist sie durch deinen Zugangsschlüssel. Gib den Schlüssel deshalb an niemanden weiter.

## Teil 2: Die App-Dateien online stellen (GitHub Pages, kostenlos)

1. Leg auf github.com ein Konto an, falls du noch keins hast.
2. Leg ein neues Repository an, zum Beispiel **rtm**, und stell es auf **Public**. In den Dateien stehen keine Daten und kein Schlüssel, nur der App-Code.
3. Lade diese Dateien hoch: `index.html`, `manifest.webmanifest`, `sw.js` und den Ordner `icons`. Code.gs und diese Anleitung brauchst du dort nicht.
   - Alternativ verbindest du das Repository mit Claude, dann lädt Claude die Dateien hoch.
4. Gehe im Repository auf **Settings → Pages**, wähle bei Branch **main** und **/ (root)** und klicke auf **Save**.
5. Nach etwa einer Minute ist die App erreichbar unter `https://DEIN-NAME.github.io/rtm/`.

## Teil 3: Auf dem Handy installieren

1. Öffne `https://DEIN-NAME.github.io/rtm/` in **Chrome**.
2. Tippe auf **⋮ → App installieren** (oder „Zum Startbildschirm hinzufügen“ und dann „Installieren“).
3. Öffne RTM über das neue Icon.
4. Trag beim ersten Start die **Web-App-URL** aus Teil 1 und deinen **Zugangsschlüssel** ein und tippe auf **Verbinden**.

Fertig. Neue Versionen lädt die App automatisch, sobald neue Dateien online sind. Die Verbindung änderst du in der App unter **Plan → Verbindung ändern**.

## Wenn etwas nicht klappt

- **„Der Zugangsschlüssel stimmt nicht“:** Schlüssel erneut aus dem Protokoll kopieren. Wenn du `setup` nochmal ausführst, gibt es einen neuen Schlüssel, und der alte gilt nicht mehr.
- **„Unter dieser Adresse antwortet kein RTM-Script“:** Prüfe, ob die URL auf `/exec` endet und der Zugriff auf „Jeder“ steht.
- **Änderst du später Code.gs**, musst du unter **Bereitstellen → Bereitstellungen verwalten** eine neue Version der bestehenden Bereitstellung anlegen. Dann bleibt die URL gleich.
