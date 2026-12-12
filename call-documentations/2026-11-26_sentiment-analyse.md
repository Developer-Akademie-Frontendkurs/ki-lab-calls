# Sentiment-Analyse

- [Was haben wir im Call gemacht?](#was-haben-wir-im-call-gemacht)
- [Die Aufgabe](#die-aufgabe)
- [Was ist eine Sentiment-Analyse?](#was-ist-eine-sentiment-analyse)
- [Ergebnis aus dem Call](#ergebnis-aus-dem-call)
- [So baust du den Workflow](#so-baust-du-den-workflow)
  - [1. Formular anlegen](#1-formular-anlegen)
  - [2. OpenRouter-Zugang einrichten](#2-openrouter-zugang-einrichten)
  - [3. Basic LLM Chain mit Sprachmodell hinzufügen](#3-basic-llm-chain-mit-sprachmodell-hinzuf%C3%BCgen)
  - [4. Formulardaten und KI-Antwort zusammenführen](#4-formulardaten-und-ki-antwort-zusammenf%C3%BChren)
  - [5. Ergebnis ins Google Sheet schreiben](#5-ergebnis-ins-google-sheet-schreiben)
  - [6. Testen](#6-testen)

## Was haben wir im Call gemacht?

1. **Abschluss von „Unser erster Workflow“:** Wir haben den Probeabo-Workflow aus dem letzten Call fertig gebaut: Pflichtfelder gesetzt, Form Trigger und Google Sheets Node verbunden, Sheet ausgewählt und die Spalten zugeordnet. Den fertigen Stand findest du in [`projekte-workflows/001_unser-erser-workflow/`](../projekte-workflows/001_unser-erser-workflow/).
2. **Unser erster Workflow mit KI:** Ein Feedback-Formular, dessen Nachrichten ein Sprachmodell als positiv, neutral oder negativ einstuft.

## Die Aufgabe

> [!NOTE] User Story
> *Purpose*: Zur Auswertung der Versandaktion der Probiersets für das neue Kaffee-Abo sollen alle Kunden nachträglich zu ihrer Meinung befragt werden.
>
> *Beschreibung*: Nach 10 Tagen wird eine E-Mail an die Kunden versandt, mit einem Link, um ein Review zum Probierset zu hinterlassen (der E-Mail-Versand ist nicht Teil der Story). Aus den übermittelten Texten soll ermittelt werden, ob der Kunde das Angebot positiv, neutral oder negativ bewertet. Das Ergebnis soll in einem Google Sheet festgehalten werden.

```text
                  ┌──────────────────────────────────────┐
[Form Trigger] ───┤                                      ├──► [Merge] ──► [Google Sheets: Append row]
                  └──► [Basic LLM Chain] ────────────────┘
                              ▲
                   [OpenRouter Chat Model]
```

## Was ist eine Sentiment-Analyse?

Bei einer **Sentiment-Analyse** (Stimmungsanalyse) wird ein Text danach eingeordnet, welche Haltung darin steckt, meist in die Kategorien *positiv*, *neutral* und *negativ*. Früher brauchte man dafür eigens trainierte Modelle. Heute reicht oft ein allgemeines Sprachmodell (LLM) mit einer klaren Anweisung:

- Die **System-Nachricht** legt fest, *wer* das Modell ist und *was* es tun soll („Du bist ein Spezialist für Sentiment-Analysen …“).
- Der **Prompt** ist der Text, den das Modell bewerten soll, hier die Nachricht aus dem Formular.
- Die Anweisung „Du gibst nur ein Wort zurück“ sorgt dafür, dass wir die Antwort direkt ins Sheet schreiben können.

> [!NOTE]
> Ein LLM antwortet nicht immer gleich. Auch mit klarer Anweisung kann mal `Positiv.` statt `positiv` zurückkommen. Für eine saubere Auswertung lohnt es sich, die Anweisung zu schärfen oder die Antwort nachträglich zu prüfen (siehe Ideen zum Weiterüben im Projektordner).

## Ergebnis aus dem Call

Den Stand vom Ende des Calls findest du im Projektordner, dort ist auch jeder Node genau beschrieben:

[`projekte-workflows/002_sentiment-analyse/`](../projekte-workflows/002_sentiment-analyse/)

Der Workflow ist vollständig gebaut, im Export aber noch nicht veröffentlicht.

## So baust du den Workflow

### 1. Formular anlegen

1. Neuen Workflow anlegen, z. B. `Schönröst Sentiment-Analyse`.
2. Als ersten Schritt **On form submission** (Form Trigger) wählen.
3. Form Title: `Wie hat dir das Probeabo gefallen?`
4. Zwei Pflichtfelder anlegen:
   - `Namen` (Text)
   - `Deine Nachricht` (Typ *Textarea*, also ein mehrzeiliges Textfeld)
5. Über die **Test URL** einmal ein Beispiel-Feedback abschicken, damit Testdaten vorhanden sind.

### 2. OpenRouter-Zugang einrichten

[OpenRouter](https://openrouter.ai) ist ein Vermittler für viele Sprachmodelle verschiedener Anbieter. Mit einem einzigen API-Key kannst du zwischen Modellen wechseln, und es gibt auch **kostenlose Modelle**, die für unsere Übung völlig ausreichen.

1. Auf [openrouter.ai](https://openrouter.ai) einen Account anlegen.
2. Unter **Keys** einen neuen API-Key erzeugen und kopieren. Er wird nur einmal angezeigt.

> [!IMPORTANT]
> Ein API-Key ist wie ein Passwort. Teile ihn nicht und lade ihn nirgends hoch. In n8n liegt er sicher im Credential und ist nicht im exportierten Workflow enthalten.

### 3. Basic LLM Chain mit Sprachmodell hinzufügen

1. Hinter dem Form Trigger den Node **Basic LLM Chain** einfügen.
2. Bei **Source for Prompt** *Define below* wählen und als Prompt die Nachricht aus dem Formular per Drag & Drop einsetzen: `{{ $json['Deine Nachricht'] }}`.
3. Unter **Chat Messages (if Using a Chat Model)** eine Nachricht vom Typ *System* anlegen und darin die Rolle festlegen:
   > Du bist ein Spezialist für Sentiment Analysen. Du findest aus dem Input heraus ob die Nachricht positiv, neutral oder negativ ist. Du gibst nur ein Wort zurück
4. Unten am Node beim Anschluss **Chat Model** auf `+` klicken und **OpenRouter Chat Model** wählen.
5. Ein neues Credential mit deinem API-Key anlegen und als Modell `openrouter/free` eintragen. Damit sucht OpenRouter automatisch ein kostenloses Modell aus.

Führst du den Node aus, siehst du in der Ausgabe ein Feld `text` mit der Bewertung.

### 4. Formulardaten und KI-Antwort zusammenführen

Die Basic LLM Chain gibt **nur** ihre Antwort (`text`) weiter. Name und Nachricht aus dem Formular sind in ihrer Ausgabe nicht mehr enthalten. Damit wir im Google Sheet alles zusammen haben, führen wir beide Wege wieder zusammen:

1. Einen **Merge** Node einfügen.
2. Den Form Trigger zusätzlich direkt mit **Input 1** des Merge Nodes verbinden, die Basic LLM Chain mit **Input 2**.
3. Mode: **Combine**, Combine By: **All Possible Combinations**.

> [!TIP]
> Statt mit dem Merge Node kannst du in späteren Nodes auch mit `$('On form submission')` direkt auf die Formulardaten zugreifen. Genau das machen wir im nächsten Schritt sogar zusätzlich. Der Merge Node macht den Datenfluss aber im Editor sichtbar, deshalb haben wir ihn hier bewusst eingesetzt.

### 5. Ergebnis ins Google Sheet schreiben

1. Neues Google Sheet mit den Spalten `Name`, `Nachricht` und `Bewertung` anlegen.
2. Hinter dem Merge Node **Google Sheets → Append row in sheet** einfügen und dein Credential aus [Unser erster Workflow](2026-11-12_unser-erster-workflow.md#4-n8n-bei-google-anmelden) wählen.
3. Sheet auswählen und die Spalten zuordnen:

| Spalte | Ausdruck |
| --- | --- |
| `Name` | `{{ $('On form submission').item.json.Namen }}` |
| `Nachricht` | `{{ $('On form submission').item.json['Deine Nachricht'] }}` |
| `Bewertung` | `{{ $('Basic LLM Chain').item.json.text }}` |

### 6. Testen

Klicke auf **Execute workflow** und schick über das Formular verschiedene Nachrichten ab, z. B. eine begeisterte, eine sachliche und eine verärgerte. Im Sheet sollte jeweils eine neue Zeile mit der passenden Bewertung erscheinen.

> [!TIP] Zum Weiterüben
> Ideen zum Weiterüben findest du in der [README des Projekts](../projekte-workflows/002_sentiment-analyse/README.md#ideen-zum-weiter%C3%BCben).
