# n8n mit der Schönröst-Webseite verbinden

- [Was haben wir im Call gemacht?](#was-haben-wir-im-call-gemacht)
- [Die Aufgabe](#die-aufgabe)
- [Ergebnis aus dem Call](#ergebnis-aus-dem-call)
- [So baust du den Workflow](#so-baust-du-den-workflow)
  - [1. Workflow veröffentlichen und Production URL kopieren](#1-workflow-ver%C3%B6ffentlichen-und-production-url-kopieren)
  - [2. Formular auf der Webseite verlinken](#2-formular-auf-der-webseite-verlinken)
  - [3. Bestätigungs-E-Mail verschicken](#3-best%C3%A4tigungs-e-mail-verschicken)
  - [4. Formular gestalten](#4-formular-gestalten)
  - [5. E-Mail gestalten](#5-e-mail-gestalten)
- [Test URL oder Production URL?](#test-url-oder-production-url)

## Was haben wir im Call gemacht?

1. **Die Schönröst-Webseite vorgestellt:** Die Kaffeerösterei hat jetzt eine eigene Webseite im Ordner [`schoenroest/`](../schoenroest/), gebaut mit Vanilla HTML, CSS und JavaScript. Wie du sie öffnest, steht in der [README der Webseite](../schoenroest/README.md).
2. **Formular und Webseite verbunden:** Der Button *Probepaket kostenlos anfordern* auf der Abo-Seite öffnet jetzt unser Probeabo-Formular aus [Unser erster Workflow](2026-11-12_unser-erster-workflow.md).
3. **Bestätigungs-E-Mail eingebaut:** Nach dem Absenden schickt n8n eine E-Mail an die angegebene Adresse.

Nach dem Call (12.12.) wurden Formular und E-Mail noch ins Design der Webseite gebracht (Schritte 4 und 5).

## Die Aufgabe

> [!NOTE] User Story
> *Purpose*: Interessierte sollen das Probepaket direkt über die Schönröst-Webseite anfordern können und eine Bestätigung ihrer Bestellung bekommen.
>
> *Beschreibung*: Der Button *Probepaket kostenlos anfordern* auf der Abo-Seite führt zum n8n-Formular aus „Unser erster Workflow“. Nach dem Absenden werden die Daten wie bisher ins Google Sheet geschrieben. Zusätzlich erhält die Person eine E-Mail mit ihrer Bestellung und Lieferadresse. Formular und E-Mail sollen zum Design der Webseite passen.

```text
[Schönröst-Webseite: Button] ──► [Form Trigger] ──► [Google Sheets: Append row] ──► [Send Email (SMTP)]
```

## Ergebnis aus dem Call

Beide Stände (Ende des Calls und Nachbereitung) findest du im Projektordner, inklusive einer genauen Auflistung, was sich in den Nodes geändert hat:

[`projekte-workflows/003_n8n-mit-schoenroest-webseite-verbinden/`](../projekte-workflows/003_n8n-mit-schoenroest-webseite-verbinden/)

## So baust du den Workflow

Ausgangspunkt ist der fertige Probeabo-Workflow aus [`projekte-workflows/001_unser-erser-workflow/`](../projekte-workflows/001_unser-erser-workflow/).

### 1. Workflow veröffentlichen und Production URL kopieren

1. Öffne den Probeabo-Workflow in n8n.
2. Veröffentliche ihn oben rechts über **Publish** (in älteren n8n-Versionen der Schalter **Active**).
3. Öffne den Form Trigger und wechsle oben von *Test URL* auf **Production URL**. Kopiere die Adresse. Sie sieht ungefähr so aus:

   ```text
   http://localhost:5678/form/3377e93b-7939-410d-94fa-0dec661a5998
   ```

4. Optional: Unter **Options → Append n8n Attribution** den Hinweis „Form automated with n8n“ unter dem Formular ausschalten.

### 2. Formular auf der Webseite verlinken

1. Öffne [`schoenroest/pages/abo.html`](../schoenroest/pages/abo.html) in deinem Editor.
2. Suche den Kommentar `<!-- Hier die URL deines n8n-Formulars eintragen (siehe README) -->` über dem Button *Probepaket kostenlos anfordern*.
3. Ersetze die Beispiel-Adresse im `href` durch deine Production URL:

   ```html
   <a
     class="btn btn--dark btn--large btn--full"
     href="http://localhost:5678/form/DEINE-FORMULAR-ID"
     target="_blank"
     rel="noopener"
   >
     Probepaket kostenlos anfordern
   </a>
   ```

4. Öffne die Webseite (z. B. mit *Live Server*) und klicke auf den Button. Das Formular öffnet sich in einem neuen Tab.

> [!NOTE]
> `localhost:5678` funktioniert nur auf deinem eigenen Rechner, solange n8n läuft. Für eine echte Webseite müsste n8n öffentlich erreichbar sein, z. B. auf einem Server oder in der n8n Cloud. Zum Üben reicht die lokale Variante völlig aus.

### 3. Bestätigungs-E-Mail verschicken

**SMTP-Credential anlegen:** SMTP ist das Standardprotokoll zum Versenden von E-Mails. Fast jeder E-Mail-Anbieter stellt einen SMTP-Server bereit. Du brauchst dafür:

| Feld | Beispiel | Wo finde ich das? |
| --- | --- | --- |
| Host | `smtp.example.com` | In der Hilfe deines E-Mail-Anbieters unter „SMTP“ oder „E-Mail-Programm einrichten“ |
| Port | `465` (SSL/TLS) oder `587` (STARTTLS) | Ebenda |
| User | deine E-Mail-Adresse | |
| Password | dein Passwort oder ein **App-Passwort** | Bei Gmail und anderen Anbietern mit Zwei-Faktor-Anmeldung brauchst du ein eigenes App-Passwort |

Ausführliche Anleitung: [SMTP-Credentials in n8n (offizielle Doku)](https://docs.n8n.io/integrations/builtin/credentials/sendemail/)

**Node hinzufügen:**

1. Hinter dem Google Sheets Node den Node **Send Email** einfügen und dein SMTP-Credential wählen.
2. **From Email:** deine Absenderadresse.
3. **To Email:** die E-Mail-Adresse aus dem Formular, z. B. `{{ $('On form submission').item.json['E-Mail'] }}`.
4. **Subject:** `Deine Probeabo Bestellung bei Schönröst`
5. **Email Format:** *Both*. Dann gibt es ein Feld für die HTML-Version und eines für die reine Text-Version. E-Mail-Programme, die kein HTML anzeigen, nutzen die Text-Version.
6. Einen ersten, einfachen Text schreiben, z. B. `Hallo {{ $('On form submission').item.json.Vorname }}, vielen Dank für deine Bestellung!`
7. Workflow ausführen, Formular abschicken und das Postfach prüfen.

> [!TIP]
> Im Call haben wir für die E-Mail-Adresse zuerst `{{ $json.email }}` verwendet. Das funktioniert, weil der Google Sheets Node die geschriebene Zeile mit den **Spaltennamen** des Sheets weitergibt. Benennst du eine Spalte um, geht der Ausdruck aber kaputt. Mit `$('On form submission')` greifst du direkt auf die Formulardaten zu und bist davon unabhängig.

### 4. Formular gestalten

Das Formular von n8n lässt sich mit eigenem CSS anpassen:

1. Im Form Trigger unter **Options → Custom Form Styling** hinzufügen.
2. n8n zeigt dort schon alle verfügbaren **CSS-Variablen** mit ihren Standardwerten an. Du musst also kein eigenes Layout schreiben, sondern nur die Werte ändern.
3. Übernimm Farben und Schriften aus der Webseite. Die Design-Tokens findest du in [`schoenroest/style.css`](../schoenroest/style.css) unter `:root` und in der [README der Webseite](../schoenroest/README.md#gestaltung). Ein Ausschnitt aus unserer Version:

   ```css
   @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600&display=swap');

   :root {
     --font-family: 'Inter', system-ui, sans-serif;
     --color-background: #F5F3EF;      /* Milchschaum */
     --color-header: #1B1916;          /* Espresso */
     --color-submit-btn-bg: #B4471F;   /* Röst-Orange */
     --color-focus-border: #B4471F;
     --border-radius-card: 24px;
     --border-radius-input: 12px;
   }
   ```

4. Über die Test URL prüfen, wie das Formular aussieht.

Das komplette CSS findest du im Workflow [`2026-12-12_design-formular-email.json`](../projekte-workflows/003_n8n-mit-schoenroest-webseite-verbinden/2026-12-12_design-formular-email.json).

### 5. E-Mail gestalten

HTML-E-Mails sind ein Kapitel für sich: E-Mail-Programme wie Outlook oder Gmail unterstützen nur einen kleinen Teil von modernem HTML und CSS. Deshalb gelten ein paar besondere Regeln:

- **Layout mit Tabellen** (`<table role="presentation">`) statt mit Flexbox oder Grid.
- **Styles direkt am Element** (`style="..."`) statt in einer externen CSS-Datei.
- Feste maximale Breite von etwa **600 px**.
- **Schriften mit Fallback** angeben (`Inter, Arial, Helvetica, sans-serif`), weil nicht jedes Programm Webfonts lädt.
- Einen **Preheader** einbauen: einen versteckten Text, den viele Postfächer als Vorschau neben dem Betreff anzeigen.

Unsere E-Mail ist eine Bestellbestätigung mit Begrüßung, Button *Bestellung bestätigen*, Bestellübersicht, Lieferadresse und Impressum. Die Formulardaten werden mit n8n-Ausdrücken direkt ins HTML eingesetzt:

```html
<p>Hallo {{ $('On form submission').item.json.Vorname }},</p>
...
{{ $('On form submission').item.json['Straße'] }} {{ $('On form submission').item.json.Hausnummer }}<br>
{{ $('On form submission').item.json.Postleitzahl }} {{ $('On form submission').item.json.Ort }}
```

> [!TIP]
> Du musst so ein Template nicht von Hand schreiben. Lass dir von einer KI ein E-Mail-Template erstellen und gib ihr dabei die Farben und Schriften der Webseite, den gewünschten Inhalt und die n8n-Ausdrücke für die Formularfelder mit. Prüfe das Ergebnis danach mit einer Test-E-Mail an dich selbst.

> [!NOTE]
> Der Button *Bestellung bestätigen* zeigt noch auf die Startseite der Webseite. Ein echter Bestätigungslink (Double-Opt-in) braucht einen zweiten Workflow, der den Klick entgegennimmt und die Bestellung im Sheet als bestätigt markiert. Das ist ein mögliches Thema für einen der nächsten Calls.

## Test URL oder Production URL?

Der Form Trigger hat zwei Adressen, und das sorgt am Anfang oft für Verwirrung:

| | Test URL | Production URL |
| --- | --- | --- |
| Adresse | `.../form-test/...` | `.../form/...` |
| Funktioniert, wenn … | du im Editor auf **Execute workflow** geklickt hast, und nur für **eine** Ausführung | der Workflow **veröffentlicht** ist, dauerhaft |
| Ausführung sichtbar | direkt im Editor | unter **Executions** |
| Wofür? | Bauen und Testen | Verlinken auf der Webseite |

> [!IMPORTANT]
> Auf der Webseite immer die **Production URL** verlinken. Die Test URL funktioniert nur, solange du im Editor gerade auf eine Testausführung wartest.

> [!TIP] Zum Weiterüben
> Ideen zum Weiterüben findest du in der [README des Projekts](../projekte-workflows/003_n8n-mit-schoenroest-webseite-verbinden/README.md#ideen-zum-weiter%C3%BCben).
