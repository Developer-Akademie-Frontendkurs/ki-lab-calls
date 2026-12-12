# 003 – n8n mit der Schönröst-Webseite verbinden

Das Probeabo-Formular aus [001 – Unser erster Workflow](../001_unser-erser-workflow/) bekommt ein Zuhause: Der Button *Probepaket kostenlos anfordern* auf der [Schönröst-Webseite](../../schoenroest/) öffnet jetzt unser n8n-Formular. Nach dem Absenden landen die Daten wie gewohnt im Google Sheet, und zusätzlich bekommt die Kundin oder der Kunde eine **Bestätigungs-E-Mail**. Formular und E-Mail sind im Design der Webseite gestaltet.

```text
[Schönröst-Webseite: Button] ──► [Form Trigger] ──► [Google Sheets: Append row] ──► [Send Email (SMTP)]
```

Die Zusammenfassung des Calls findest du hier:
[n8n mit der Schönröst-Webseite verbinden (Call vom 10.12.2026)](../../call-documentations/2026-12-10_n8n-mit-schoenroest-webseite-verbinden.md)

## Inhalt des Ordners

| Datei | Inhalt |
| --- | --- |
| [`2026-12-10_n8n-form-ueber-webseite-aufrufen.json`](2026-12-10_n8n-form-ueber-webseite-aufrufen.json) | Stand am Ende des Calls vom 10.12.2026: Workflow veröffentlicht, Formular von der Webseite aus erreichbar, E-Mail-Versand eingebaut (E-Mail noch mit Beispieltext) |
| [`2026-12-12_design-formular-email.json`](2026-12-12_design-formular-email.json) | Nachbereitung vom 12.12.2026: Formular und E-Mail im Schönröst-Design, E-Mail als Bestellbestätigung mit Bestellübersicht |

> [!TIP]
> Willst du selbst gestalten, starte mit dem Stand vom 10.12. Die Version vom 12.12. kannst du danach zum Vergleich importieren.

## Was hat sich gegenüber 001 geändert?

Ausgangspunkt ist der fertige Workflow [`2026-11-26_schoenroest-probeabo.json`](../001_unser-erser-workflow/2026-11-26_schoenroest-probeabo.json) aus 001.

### Stand 10.12. (im Call)

| Node / Bereich | Änderung |
| --- | --- |
| Workflow | Ist jetzt **veröffentlicht** (aktiv). Nur dann funktioniert die Production URL, die wir auf der Webseite verlinken. |
| On form submission | Option **Append n8n Attribution** ausgeschaltet: Unter dem Formular steht nicht mehr „Form automated with n8n“. |
| **Send an Email** (neu) | Neuer Node hinter dem Google Sheets Node. Verschickt über ein **SMTP-Credential** eine E-Mail an die Adresse aus dem Formular. Format *Both*, also eine HTML- und eine Text-Version. |
| Webseite | In [`schoenroest/pages/abo.html`](../../schoenroest/pages/abo.html) zeigt der Button *Probepaket kostenlos anfordern* jetzt auf die Production URL des Formulars (`http://localhost:5678/form/...`). |

Die E-Mail war am Ende des Calls noch ein **Rohbau**: Die Text-Version enthält nur ein paar Stichworte, die HTML-Version ist eine allgemeine Vorlage mit Platzhaltern wie `{{ $json.headline || 'Deine Firma' }}`. Da es diese Felder in unseren Daten nicht gibt, erscheinen in der E-Mail nur die Ersatztexte hinter `||`.

### Stand 12.12. (Nachbereitung)

| Node / Bereich | Änderung |
| --- | --- |
| On form submission | Unter **Options → Custom Form Styling** eigenes CSS eingetragen. Es überschreibt die CSS-Variablen von n8n mit den Farben, Schriften und Radien der Webseite (Milchschaum-Hintergrund, Röst-Orange für Button und Fokus, Schrift *Inter*, runde Karten). |
| Append row in sheet | Im Google Sheet wurde das Tabellenblatt in `Bestellungen` und die Spalte `vornamen` in `vorname` umbenannt. Die Zuordnung im Node ist entsprechend angepasst. |
| Send an Email | Text- und HTML-Version komplett neu: eine **Bestellbestätigung** im Schönröst-Design mit Begrüßung, Button *Bestellung bestätigen*, Bestellübersicht (Probepaket, 0,00 €), Lieferadresse und Impressum im Footer. |
| Send an Email | Die Ausdrücke greifen jetzt mit `$('On form submission')` direkt auf die Formulardaten zu statt mit `$json` auf die Ausgabe des Google Sheets Nodes. |

> [!TIP]
> Warum `$('On form submission')`? Mit `$json` bekommst du immer die Ausgabe des **direkt vorherigen** Nodes, hier also die Zeile, die ins Sheet geschrieben wurde (mit den Spaltennamen `vorname`, `email`, ...). Mit `$('Node-Name')` greifst du gezielt auf einen beliebigen früheren Node zu. So bleibt die E-Mail auch dann korrekt, wenn du Spalten im Sheet umbenennst, wie hier `vornamen` → `vorname`.

## Spaltenzuordnung (Stand 12.12.)

Dein Google Sheet braucht in der ersten Zeile diese Spaltenüberschriften:

| Formularfeld | Spalte im Sheet |
| --- | --- |
| Vorname | `vorname` |
| Nachname | `name` |
| Straße + Hausnummer | `straße` (beide Felder zusammen, z. B. `Espressoweg 1`) |
| Postleitzahl | `plz` |
| Ort | `stadt` |
| Telefonnummer | `telefon` |
| E-Mail | `email` |
| – | `versendet` (wird vom Workflow noch nicht befüllt) |

> [!NOTE]
> Der Stand vom 10.12. nutzt noch die Spalte `vornamen`. Importierst du beide Versionen, passe entweder dein Sheet oder die Zuordnung im Node an.

## Stand

- [x] Workflow veröffentlicht, Formular über die Production URL erreichbar
- [x] Button auf der Abo-Seite verlinkt auf das Formular
- [x] n8n-Hinweis unter dem Formular ausgeblendet
- [x] Bestätigungs-E-Mail per SMTP verschicken
- [x] Formular im Design der Webseite (Custom CSS)
- [x] E-Mail im Design der Webseite mit Bestellübersicht und Lieferadresse
- [ ] Echter Bestätigungslink: Button und Links in der E-Mail zeigen noch auf `http://127.0.0.1:5500/index.html`, in der Text-Version steht noch `<Hier kommt der Bestätigungslink hin>`
- [ ] Spalte `versendet` im Sheet befüllen

## Workflow importieren

1. Lokale n8n-Instanz starten (siehe [Erste Schritte mit n8n](../../call-documentations/2026-10-29_erste-schritte-mit-n8n.md#n8n-starten)) und `http://localhost:5678` öffnen.
2. Einen neuen, leeren Workflow anlegen.
3. Oben rechts im Menü `...` den Punkt **Import from File** wählen und die JSON-Datei aus diesem Ordner auswählen.
   Alternativ: Inhalt der JSON-Datei kopieren und mit `Strg+V` / `Cmd+V` in den Editor einfügen.

> [!IMPORTANT]
> Zugangsdaten sind **nicht** im Export enthalten. Du brauchst zwei eigene Credentials:
>
> - **Google Sheets**: wie in der [Call-Dokumentation zu 001](../../call-documentations/2026-11-12_unser-erster-workflow.md#4-n8n-bei-google-anmelden) beschrieben.
> - **SMTP**: die Zugangsdaten deines E-Mail-Postfachs (Host, Port, Benutzer, Passwort). Wie das geht, steht in der [Call-Dokumentation](../../call-documentations/2026-12-10_n8n-mit-schoenroest-webseite-verbinden.md#3-best%C3%A4tigungs-e-mail-verschicken).
>
> Passe außerdem im Node *Send an Email* das Feld **From Email** an deine eigene Absenderadresse an und wähle im Google Sheets Node dein eigenes Sheet aus.

> [!WARNING]
> Die Formular-URL in `abo.html` enthält die ID des Formulars aus dem Call. Bei dir bekommt das Formular eine andere ID. Kopiere deshalb im Form Trigger deine eigene **Production URL** und trage sie in [`schoenroest/pages/abo.html`](../../schoenroest/pages/abo.html) ein (die Stelle ist mit einem Kommentar markiert).

## Ideen zum Weiterüben

- Gestalte das Formular weiter: Ändere im Custom CSS z. B. `--border-radius-input` oder `--color-background` und schau dir das Ergebnis über die Test URL an.
- Ergänze im Form Trigger unter **Options → Form Response** eine eigene Danke-Seite oder leite nach dem Absenden zurück auf die Schönröst-Webseite.
- Der Betreff der E-Mail lautet noch *„Deine Probeabo Bestellung bei Schönröst“*, die Text-Version beginnt aber mit einer eigenen Zeile `Betreff: ...`. Räume das auf, sodass Betreff und Inhalt zusammenpassen.
- Baue das zweite Formular für den Button *Abo abschließen* und verlinke es ebenfalls auf der Abo-Seite.
