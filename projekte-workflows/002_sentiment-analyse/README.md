# 002 – Sentiment-Analyse

Ein Feedback-Formular für das Probeabo der Kaffeerösterei "Schönröst": Kundinnen und Kunden schreiben, wie ihnen das Probeabo gefallen hat. Ein KI-Modell stuft die Nachricht als **positiv**, **neutral** oder **negativ** ein, und n8n schreibt Name, Nachricht und Bewertung in ein Google Sheet. Es ist unser **erster Workflow mit KI**.

```text
                  ┌──────────────────────────────────────┐
[Form Trigger] ───┤                                      ├──► [Merge] ──► [Google Sheets: Append row]
                  └──► [Basic LLM Chain] ────────────────┘
                              ▲
                   [OpenRouter Chat Model]
```

Der Workflow baut auf [001 – Unser erster Workflow](../001_unser-erser-workflow/) auf: Formular und Google Sheets Node kennst du schon, neu sind der KI-Teil und der Merge Node.

## Inhalt des Ordners

| Datei | Inhalt |
| --- | --- |
| [`2026-11-26_schoenroest_sentiment_analyse.json`](2026-11-26_schoenroest_sentiment_analyse.json) | Stand des Workflows am Ende des Calls vom 26.11.2026 (n8n-Export) |

## So funktioniert der Workflow

1. **On form submission** (Form Trigger): Formular *„Wie hat dir das Probeabo gefallen?“* mit zwei Pflichtfeldern, *Namen* und *Deine Nachricht* (mehrzeiliges Textfeld).
2. **Basic LLM Chain**: Bekommt den Text aus *Deine Nachricht* als Prompt. Die System-Nachricht legt die Rolle fest:
   > Du bist ein Spezialist für Sentiment Analysen. Du findest aus dem Input heraus ob die Nachricht positiv, neutral oder negativ ist. Du gibst nur ein Wort zurück
3. **OpenRouter Chat Model**: Das Sprachmodell hinter der LLM Chain. Eingestellt ist `openrouter/free`, damit leitet OpenRouter die Anfrage an ein kostenloses Modell weiter.
4. **Merge** (*Combine → All Possible Combinations*): Die LLM Chain gibt nur ihre Antwort (`text`) zurück, die Formulardaten sind danach weg. Der Merge Node führt beide Zweige wieder zusammen, damit im nächsten Schritt alles verfügbar ist.
5. **Append row in sheet** (Google Sheets): Schreibt eine neue Zeile ins Sheet.

## Spaltenzuordnung

Dein Google Sheet braucht in der ersten Zeile diese Spaltenüberschriften:

| Spalte im Sheet | Wert | Ausdruck im Node |
| --- | --- | --- |
| `Name` | Feld *Namen* aus dem Formular | `{{ $('On form submission').item.json.Namen }}` |
| `Nachricht` | Feld *Deine Nachricht* aus dem Formular | `{{ $('On form submission').item.json['Deine Nachricht'] }}` |
| `Bewertung` | Antwort des KI-Modells | `{{ $('Basic LLM Chain').item.json.text }}` |

> [!TIP]
> Die Ausdrücke greifen mit `$('Node-Name')` direkt auf die Ausgabe eines bestimmten Nodes zu. Wenn du einen Node umbenennst, musst du den Namen auch in den Ausdrücken anpassen.

## Stand

- [x] Form Trigger mit Pflichtfeldern *Namen* und *Deine Nachricht* angelegt
- [x] Basic LLM Chain mit System-Nachricht für die Sentiment-Analyse
- [x] OpenRouter Chat Model als Sprachmodell angebunden
- [x] Formular- und KI-Daten mit dem Merge Node zusammengeführt
- [x] Google Sheets Node angelegt und Spalten zugeordnet
- [ ] Workflow veröffentlichen (im Export noch nicht aktiv)

## Workflow importieren

1. Lokale n8n-Instanz starten (siehe [Erste Schritte mit n8n](../../call-documentations/2026-10-29_erste-schritte-mit-n8n.md#n8n-starten)) und `http://localhost:5678` öffnen.
2. Einen neuen, leeren Workflow anlegen.
3. Oben rechts im Menü `...` den Punkt **Import from File** wählen und die JSON-Datei aus diesem Ordner auswählen.
   Alternativ: Inhalt der JSON-Datei kopieren und mit `Strg+V` / `Cmd+V` in den Editor einfügen.

> [!IMPORTANT]
> Zugangsdaten sind **nicht** im Export enthalten. Du brauchst zwei eigene Credentials:
>
> - **Google Sheets**: wie in [001](../001_unser-erser-workflow/) beziehungsweise der [Call-Dokumentation](../../call-documentations/2026-11-12_unser-erster-workflow.md#4-n8n-bei-google-anmelden) beschrieben.
> - **OpenRouter**: Lege auf [openrouter.ai](https://openrouter.ai) einen Account an, erzeuge unter *Keys* einen API-Key und trage ihn im OpenRouter Chat Model Node als neues Credential ein.
>
> Der Workflow verweist außerdem auf das Google Sheet aus dem Call, auf das du keinen Zugriff hast. Wähle im Google Sheets Node dein eigenes Sheet und Tabellenblatt aus (mit den Spaltenüberschriften von oben).

## Ideen zum Weiterüben

- Das Modell antwortet manchmal mit Großbuchstaben, Punkt oder ganzen Sätzen. Formuliere die System-Nachricht so, dass immer genau eines der Wörter `positiv`, `neutral` oder `negativ` zurückkommt.
- Probiere ein anderes Modell bei OpenRouter aus und vergleiche die Ergebnisse.
- Benachrichtige das Team per E-Mail, wenn eine Nachricht als `negativ` eingestuft wird (Tipp: If Node).
