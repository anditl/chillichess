# ChilliChess

Eine statische Schachwebsite für kleine private Spielrunden. Alle Dateien für den Betrieb sind bereits enthalten. Ein eigener Anwendungsserver, ein Login und eine zentrale Datenbank sind nicht erforderlich.

## Einfach starten

Die gesamte ZIP-Datei entpacken und anschließend `ChilliChess/index.html` doppelt anklicken. Alle Dateien im entpackten Ordner zusammenlassen. Name, Brett und Auswahlfelder erscheinen direkt im Browser. Bei lokal geöffneten Dateien wird der Partiecode kopiert. Für teilbare Links die Website online stellen.

## Alternativ lokal über HTTP starten

Im Ordner mit `index.html` ausführen:

```powershell
python -m http.server 8000
```

Danach [http://localhost:8000](http://localhost:8000) öffnen. Zum Testen zwei verschiedene Browser oder ein privates Fenster verwenden.

## Spielen

1. Im Feld „Dein Name“ einen Namen eingeben. Die zufällige Profil-ID und die Wertungen werden im Browser in IndexedDB gespeichert.
2. „Online“ oder „Computer“ wählen, Zeit und Farbe einstellen und die Partie starten.
3. Den Link oder den vierstelligen Code weitergeben. Der zweite Spieler tritt über das Codefeld oder den Link bei. Weitere Teilnehmer sehen zu.
4. Züge per Klick oder Ziehen ausführen. Auf dem eigenen Zug kann eine Umwandlungsfigur gewählt werden. Auf dem gegnerischen Zug lassen sich Vormerkzüge setzen. Doppelklick oder Doppeltipp auf ein Startfeld und danach ein Zielfeld zeichnet einen persönlichen Pfeil. Derselbe Pfeil wird dadurch wieder entfernt.
5. Über „Profil“ lassen sich Daten exportieren und importieren. „Partie analysieren“ öffnet nach dem Ende die Analyse. Über „Analyse“ auf der Startseite kann auch PGN importiert werden.

## Veröffentlichen

### GitHub Pages

1. Den Inhalt dieses Ordners in ein GitHub-Repository hochladen. `index.html` muss im Stammordner liegen.
2. Unter **Settings → Pages** bei **Build and deployment** die Veröffentlichung aus einem Branch wählen. Den Branch und `/ (root)` auswählen und speichern.
3. Nach der Veröffentlichung unter **Settings → Pages** die angezeigte Website öffnen und ihren Link teilen.

GitHub Pages ist öffentlich erreichbar, auch wenn ein unterstützter Tarif ein privates Repository erlaubt. Bei GitHub Free wird ein öffentliches Repository benötigt. Siehe die [GitHub-Anleitung](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site).

### Netlify

1. Den Ordner entpacken, falls du das ZIP verwendest.
2. In Netlify einen manuellen Deploy per Drag-and-drop erstellen und den Ordner mit `index.html` auswählen.
3. Die angezeigte HTTPS-Adresse teilen. Für spätere Änderungen den aktualisierten Ordner erneut bereitstellen.

Siehe die [Netlify-Anleitung](https://docs.netlify.com/deploy/create-deploys/).

## Verbindung und Grenzen

Trystero nutzt standardmäßig öffentliche Nostr-Relays zur Kontaktaufnahme und WebRTC für die Partie. Die Website benötigt Internetzugang. Die Erreichbarkeit hängt von den Relays und den beteiligten Netzen ab. Bei Verbindungsproblemen kann in `config.js` das Array `turnServers` mit einem TURN-Eintrag wie `{urls: 'turns:turn.example.org:5349', username: '…', credential: '…'}` gefüllt werden. Alles in dieser Datei ist für Besucher sichtbar. Keine privaten, dauerhaft gültigen Zugangsdaten veröffentlichen. Ohne konfigurierten TURN-Dienst können manche Netze keine direkte Verbindung herstellen.

Für eine eigene Veröffentlichung kannst du `appId` in `config.js` auf einen eindeutigen Namen ändern. Alle Spieler müssen dieselbe Website und denselben Wert verwenden.

Ein vierstelliger Code ist leicht zu erraten. Nur für ungezwungene Partien verwenden und den Link möglichst gezielt teilen. Die Codebelegung wird anhand erreichbarer Teilnehmer geprüft und kann bei verzögerter Erkennung kollidieren. Nach einem Neuladen wird der letzte lokal gespeicherte Stand geöffnet und die Verbindung erneut versucht. Wenn alle Teilnehmer offline sind, gibt es keinen zentralen Spielstand. Wertungen sind lokal und ohne Betrugsschutz. Die Zeitkorrektur verwendet eine geschätzte halbe Rundlaufzeit.

## Taktik und Analyse

Die 3000 Aufgaben stammen aus der [Lichess-Datenbank](https://database.lichess.org/) und stehen unter CC0. Der erste Zug jeder Aufgabe wird als gegnerischer Zug vorab ausgeführt. Die eigene Taktikwertung ist eine vereinfachte Elo-Wertung.

Stockfish 19 lite-single wird erst bei Bedarf als Web Worker geladen. Bewertungsbalken, Graph und Varianten stammen aus der Engine. Zugklassen, Opfererkennung, Buchzüge und Genauigkeit sind Näherungen mit lokalen Heuristiken. Sie können von anderen Schachportalen abweichen.

Weitere Aufgaben können aus einer lokal heruntergeladenen Lichess-CSV importiert werden. Für `.zst` zuerst `python -m pip install zstandard` ausführen, anschließend `python import_puzzles.py PFAD_ZUR_DATEI`. Das Skript ersetzt `puzzles.json` mit bis zu 3000 Einträgen. Danach `npm run build` ausführen, damit auch die lokale Startdatei aktualisiert wird.

## Dateien und Änderungen

- `index.html`, `style.css`, `config.js` – Oberfläche und Einstellungen
- `src/` – Quellcode für Brett, Partien, lokale Daten und Werkzeuge
- `app.js`, `assets/` – fertig gebaute Dateien einschließlich Engine und lokaler Startdateien
- `puzzles.json` – Aufgaben
- `licenses/` – Lizenztexte der Bibliotheken

Änderungen an `config.js`, CSS oder HTML wirken direkt. Nach Änderungen an `src/` mit Node.js 24 oder neuer `npm install` und `npm run build` ausführen. Danach die gebauten Dateien mit veröffentlichen.

## Getestet

Chrome und Firefox wurden direkt mit der lokalen HTML-Datei getestet. Codebeitritt, Zugübertragung, Zuschauer, Wiederaufnahme nach Neuladen, Aufgabe und Revanche funktionierten im Test. Auch Taktik, PGN-Analyse und eine Antwort des Computers wurden geprüft. Verbindungen zwischen unterschiedlichen Internetanschlüssen wurden nicht getestet.

## Lizenzen und Quellcode

Das Projekt wird unter GPL-3.0-or-later bereitgestellt. Chessground und Stockfish sind ebenfalls GPL-lizenziert. Die jeweiligen Lizenztexte liegen in `licenses/`. Weitere Quellen sind [Chessground](https://github.com/lichess-org/chessground), [chess.js](https://github.com/jhlywa/chess.js), [Trystero](https://github.com/dmotz/trystero) und [Stockfish.js 19.0.2](https://github.com/nmrugg/stockfish.js/tree/v19.0.2) einschließlich der dort verwendeten [Stockfish-Engine](https://github.com/official-stockfish/Stockfish/tree/sf_19).
