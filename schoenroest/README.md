# Schönröst – Website

Die Website der (fiktiven) Kaffeerösterei **Schönröst**, um die sich unsere Projekte drehen. Sie besteht aus einer Startseite und einer Abo-Seite. Von der Abo-Seite aus geht es zu den Bestellformularen, die wir mit n8n bauen (siehe [`projekte-workflows/`](../projekte-workflows/)).

Die Seite ist bewusst mit **Vanilla HTML, CSS und JavaScript** gebaut: kein Framework, kein Build-Schritt, keine Installation.

## Seite öffnen

Öffne `index.html` direkt im Browser (Doppelklick). Komfortabler ist ein lokaler Server mit automatischem Neuladen, z. B. die VS-Code-Erweiterung *Live Server*.

> [!TIP]
> Öffnest du das ganze Repo in VS Code, startet *Live Server* im Hauptordner. Rufe die Seite dann über `http://127.0.0.1:5500/schoenroest/index.html` auf (oder per Rechtsklick auf `index.html` › *Open with Live Server*). Leitest du stattdessen nur die Adresse `/` auf `schoenroest/index.html` um (Einstellung `liveServer.settings.file`), findet der Browser `style.css` und `script.js` nicht, weil die relativen Pfade dann vom Hauptordner aus gesucht werden.

## Aufbau

| Datei / Ordner | Inhalt |
| --- | --- |
| `index.html` | Startseite: Hero, Rösterei, Sortiment, Abo-Teaser, Besuch, Newsletter |
| `pages/abo.html` | Abo-Seite: Probepaket und Kaffee-Abo mit Links zu den Bestellformularen, FAQ |
| `style.css` | Globale Styles für alle Seiten: Farben und Schriften als CSS-Variablen, Buttons, Header, Footer |
| `css/` | Seitenspezifische Styles, eine Datei pro Seite (`index.css`, `abo.css`) |
| `script.js` | JavaScript für alle Seiten: Warenkorb-Zähler und Newsletter-Formular |
| `assets/img/` | Bilder und Grafiken, z. B. das Logo |

Jede Seite bindet zuerst `style.css` und danach ihre eigene Datei aus `css/` ein. Neue Seiten kommen nach `pages/`. Denk dort an die Pfade mit `../`, z. B. `../style.css`.

## Gestaltung

| Farbe | Wert | Einsatz | CSS-Variable |
| --- | --- | --- | --- |
| Milchschaum | `#F5F3EF` | Hintergrund | `--color-milk` |
| Espresso | `#1B1916` | Text, dunkle Flächen | `--color-espresso` |
| Röst-Orange | `#B4471F` | Akzent, Buttons | `--color-roast` |
| Crema | `#EAD9CC` | Highlight-Flächen | `--color-crema` |
| Bohne | `#5E5850` | Sekundärtext | `--color-bean` |

Schriften: **Space Grotesk** für Überschriften, Preise und Logo, **Inter** für Fließtext, Navigation und Buttons (beide über Google Fonts).

Prinzipien: viel Weißraum, runde Formen (Pillen-Buttons, Karten mit großen Radien), ein einziger Akzent in Röst-Orange, dunkle Espresso-Flächen als Kontrast.

## Was funktioniert schon?

- [x] Startseite und Abo-Seite, auch auf dem Smartphone nutzbar
- [x] Warenkorb-Zähler: Klicks auf *In den Warenkorb* werden gezählt (im `localStorage`, bleibt beim Seitenwechsel erhalten)
- [x] Newsletter-Formular prüft die Pflichtfelder und zeigt eine Bestätigung (es wird noch nichts verschickt)
- [ ] Links zu den n8n-Bestellformularen eintragen
- [ ] Platzhalter in eckigen Klammern ersetzen, z. B. `[Preis]`, `[Bild: …]`, `[Straße Nr., PLZ Ort]`

## Bestellformulare aus n8n verlinken

Die Buttons *Probepaket kostenlos anfordern* und *Abo abschließen* in `pages/abo.html` zeigen noch auf Beispiel-Adressen (`https://n8n.example.com/form/...`). Ersetze sie durch die URL deines eigenen n8n-Formulars:

1. Öffne in n8n den Workflow mit dem Form Trigger, z. B. das Probeabo-Formular aus [001 – Unser erster Workflow](../projekte-workflows/001_unser-erser-workflow/).
2. Kopiere im Form Trigger die **Production URL** (funktioniert, sobald der Workflow veröffentlicht ist).
3. Trage sie in `pages/abo.html` im passenden `href` ein. Die Stellen sind mit einem Kommentar markiert.
