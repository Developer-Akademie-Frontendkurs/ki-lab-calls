# n8n lokal für mehrere Projekte einrichten

- [Vorüberlegungen](#vor%C3%BCberlegungen)
- [n8n one-line Setup](#n8n-one-line-setup)
  - [Voraussetzungen](#voraussetzungen)
  - [Anmerkung](#anmerkung)
  - [n8n Installation](#n8n-installation)
    - [1. Ordner in dem der n8n Ordner erstellt werden soll aufrufen](#1-ordner-in-dem-der-n8n-ordner-erstellt-werden-soll-aufrufen)
    - [2. n8n installieren](#2-n8n-installieren)
  - [n8n Assistenten einrichten](#n8n-assistenten-einrichten)
    - [1. API-Key besorgen](#1-api-key-besorgen)
    - [2. API-Key in der `.env` Datei eintragen](#2-api-key-in-der-env-datei-eintragen)
    - [3. n8n neu starten](#3-n8n-neu-starten)
    - [4. Einrichtung in n8n prüfen](#4-einrichtung-in-n8n-pr%C3%BCfen)
  - [Aliase für n8n anlegen](#aliase-f%C3%BCr-n8n-anlegen)
    - [Was ist ein Alias?](#was-ist-ein-alias)
    - [Die Aliase für n8n](#die-aliase-f%C3%BCr-n8n)
      - [Mac](#mac)
      - [Linux](#linux)
      - [Windows](#windows)
    - [Aliase testen](#aliase-testen)
- [Nützliche Befehle für die n8n Installation](#n%C3%BCtzliche-befehle-f%C3%BCr-die-n8n-installation)
- [Quellen](#quellen)

## Vorüberlegungen

Um n8n auf dem gesamten System sehr einfach in verschiedenen Projekten nutzen zu können, bietet es sich an
die Installation als eigenes "Projekt" anzulegen. Theoretisch ist das auch mit der bisher gezeigten Methode natürlich möglich. Die Handhabung ist aber nicht besonders benutzerfreundlich. Aus diesem Grund wird hier beschrieben, wie man n8n in einem komplett eigenen Ordner installiert und so einrichtet, dass man auch den KI Assistenten in n8n nutzen kann.

Ein weiterer "Vorteil" ist, dass man n8n dann in jedem anderen Projekt nutzen kann, ohne das Ausgangsprojekt öffnen zu müssen. Hierbei handelt es sich aber ausschließlich um zusätzlichen Komfort. Rein technisch gesehen spricht nichts gegen eine Nutzung wie sie [hier](call-documentations/2026-10-29_erste-schritte-mit-n8n.md) bereits beschrieben ist.

## n8n one-line Setup

### Voraussetzungen

- [Docker Desktop](https://docs.docker.com/get-docker/) muss installiert sein

### Anmerkung

Die Installation von n8n mit dem one-line Setup ist ausdrücklich nur für die lokale Nutzung empfohlen.

### n8n Installation

Um n8n zu installieren, ist nur ein einziger Befehl im Terminal notwendig. Wird dieser Befehl ausgeführt, wird n8n in einem neuen Ordner `n8n` installiert. Als Beispiel: Du hast in deinem Benutzerordner einen Unterordner `dev`, in dem du alle Projekte usw. gespeichert hast, die mit Entwicklung zu tun haben. In diesem Ordner möchtest du das "Projekt" `n8n` installieren. Je nach deinem verwendeten Betriebssystem können die Befehle abweichen. An dieser Stelle wurde mit einem Mac gearbeitet.

#### 1. Ordner in dem der n8n Ordner erstellt werden soll aufrufen

Terminal öffnen und in den `dev`-Ordner wechseln.

```bash
cd dev
```

#### 2. n8n installieren

>[!IMPORTANT] WICHTIG!
> Docker Desktop muss laufen, um diesen Befehl auszuführen.

```bash
curl -fsSL https://get.n8n.io | sh
```

Nun werden alle Images und Volumes in Docker angelegt, die zum Betrieb von n8n benötigt werden. Außerdem entsteht in dem `dev` Ordner ein neuer Ordner `n8n`. In diesem Ordner liegen Dateien, die zum Betrieb von n8n benötigt werden.

> [!NOTE]
> <details>
> <summary>Terminalausgabe Installationsprozess von n8n</summary>
>
> ```bash
>oliverjung@Mac dev % curl -fsSL https://get.n8n.io | sh
>✔ Docker found (29.7.2)
>✔ Docker Compose found (5.4.0)
>✔ Created ./n8n/compose.yml
>✔ Created ./n8n/searxng-settings.yml
>✔ Created ./n8n/.env (unique secrets generated)
>Pulling images (this can take a few minutes on first run)...
>[+] pull 67/67
> ✔ Image ghcr.io/searxng/searxng:latest                       Pulled       15.8s
> ✔ Image ghcr.io/n8n-io/n8n-sandbox-service-runner-dind:1.8.1 Pulled       30.0s
> ✔ Image ghcr.io/n8n-io/n8n-sandbox-service-api:1.8.1         Pulled       24.0s
> ✔ Image docker.io/n8nio/n8n:2.49.8                           Pulled       54.8s
> ✔ Image ghcr.io/n8n-io/runners:2.49.8                        Pulled       29.8s
>✔ Started n8n 2.49.8 and sandbox services
>Waiting for n8n to become ready (first boot pulls images and runs migrations) ... ✓
>
>n8n is running at: http://localhost:5678
>Data stored in:    ./n8n (Docker volume: n8n-data)
>Config files:      ./n8n/compose.yml, ./n8n/.env
>
>To stop:  docker compose -f ./n8n/compose.yml down
>To start: docker compose -f ./n8n/compose.yml up -d
>More everyday commands: https://docs.n8n.io/deploy/host-n8n/install-options/>one-line-setup#everyday-commands
>
>Security notes:
>  - Only port 5678 (n8n) should ever be reachable from the internet.
>  - The sandbox runner is privileged Docker-in-Docker — never publish its ports.
>
>This setup is meant to try n8n locally. For production (TLS, Postgres, queue
>mode) see https://docs.n8n.io/hosting/
>
>get-n8n.sh v1.4.0 — source: https://github.com/n8n-io/n8n/blob/master/docker/get-n8n.sh
>
>➜  All set! Open http://localhost:5678 in your browser to get started.
>oliverjung@Mac dev %
>```
>
> </details>

### n8n Assistenten einrichten

Der n8n Assistant ist ein KI-Assistent direkt in n8n. Du beschreibst in normaler Sprache, was du automatisieren möchtest, und der Assistent erstellt oder bearbeitet daraus Workflows.

Das One-line Setup hat bereits alles installiert, was der Assistent im Hintergrund braucht:

- **Sandbox** (`sandbox-api`, `sandbox-runner-1`): Eine abgeschottete Umgebung, in der der Assistent Code sicher ausführen und testen kann.
- **SearXNG** (`searxng`): Eine kostenlose, lokal laufende Suchmaschine, mit der der Assistent im Internet recherchieren kann (z. B. in Dokumentationen).

Was noch fehlt, ist das **Sprachmodell (LLM)**, also die eigentliche KI. n8n bringt kein eigenes Modell mit. Du verbindest den Assistenten deshalb über einen **API-Key** mit einem KI-Anbieter.

> [!IMPORTANT] WICHTIG!
> Die Nutzung der API wird vom KI-Anbieter **nach Verbrauch abgerechnet**. Das ist unabhängig von einem eventuellen Chat-Abo (z. B. Claude Pro oder ChatGPT Plus). Setze dir beim Anbieter am besten ein Ausgabenlimit.

#### 1. API-Key besorgen

Unterstützt werden unter anderem Anthropic, OpenAI, Google, Mistral, Groq, DeepSeek, xAI und OpenRouter. Standardmäßig verwendet n8n ein Modell von Anthropic. Den API-Key bekommst du in der Konsole des jeweiligen Anbieters, z. B.:

- Anthropic: [console.anthropic.com](https://console.anthropic.com/) → **API Keys**
- OpenAI: [platform.openai.com/api-keys](https://platform.openai.com/api-keys)
- openrouter [https://openrouter.ai/workspaces/default/keys](https://openrouter.ai/workspaces/default/keys)

> [!CAUTION]
> Ein API-Key ist wie ein Passwort. Er darf nicht weitergegeben oder in ein Git-Repository hochgeladen werden.

#### 2. API-Key in der `.env` Datei eintragen

Die Einstellungen von n8n stehen in der Datei `.env` im Ordner `n8n`. Da der Dateiname mit einem Punkt beginnt, ist sie im Finder bzw. Explorer standardmäßig versteckt. Am einfachsten öffnest du sie über das Terminal:

| Betriebssystem       | Befehl                        |
|----------------------|-------------------------------|
| Mac                  | `open -e ~/dev/n8n/.env`      |
| Linux                | `nano ~/dev/n8n/.env`         |
| Windows (Git Bash)   | `notepad ~/dev/n8n/.env`      |

Am Ende der Datei folgende zwei Zeilen ergänzen und speichern:

```bash
N8N_INSTANCE_AI_MODEL=anthropic/claude-opus-5-5
N8N_INSTANCE_AI_MODEL_API_KEY=dein-api-key
```

- `N8N_INSTANCE_AI_MODEL` legt Anbieter und Modell im Format `anbieter/modell` fest, z. B. `anthropic/claude-opus-5-5` oder `openai/gpt-5.5`.
- `N8N_INSTANCE_AI_MODEL_API_KEY` ist dein API-Key. Er muss zum gewählten Anbieter passen.

> [!NOTE]
> Die übrigen Einträge in der `.env` (Secrets, Sandbox, SearXNG) wurden bei der Installation automatisch erzeugt und sollten nicht verändert werden.

#### 3. n8n neu starten

Die `.env` wird nur beim Start von n8n gelesen. Damit die Änderung wirksam wird, n8n neu starten:

```bash
docker compose -f ~/dev/n8n/compose.yml up -d
```

Docker erkennt die geänderten Einstellungen und startet die betroffenen Container neu.

#### 4. Einrichtung in n8n prüfen

1. `http://localhost:5678` im Browser öffnen und anmelden.
2. Unter **Settings → Assistant** prüfen, ob das Modell, die Sandbox und die Websuche als eingerichtet angezeigt werden.

Hier kann man Modell und API-Key als Owner bzw. Admin auch direkt in der Oberfläche einstellen, statt sie in die `.env` einzutragen.

### Aliase für n8n anlegen

Um n8n jetzt zu starten oder zu stoppen, müsste man jedes Mal den entsprechenden Befehl, siehe unter "[Nützliche Befehle](#nützliche-befehle-für-die-n8n-installation)", im Terminal aufrufen. Dies kann man mit sogenannten Aliasen deutlich vereinfachen.

#### Was ist ein Alias?

Ein Alias ist ein **selbst festgelegter Kurzname für einen Terminal-Befehl**. Statt eines langen Befehls tippst du nur noch ein kurzes, leicht merkbares Wort. Das Terminal ersetzt den Kurznamen beim Ausführen automatisch durch den vollständigen Befehl.

Ein einfaches Beispiel:

```bash
alias n8n-start="docker compose -f ~/dev/n8n/compose.yml up -d"
```

Danach reicht im Terminal die Eingabe von

```bash
n8n-start
```

und es wird im Hintergrund `docker compose -f ~/dev/n8n/compose.yml up -d` ausgeführt.

Ein paar Punkte, die man über Aliase wissen sollte:

- **Aufbau:** `alias name="befehl"`. Rund um das `=` dürfen keine Leerzeichen stehen.
- **Unabhängig vom aktuellen Ordner:** Verwendet man im Alias einen absoluten Pfad (z. B. mit `~` für den Benutzerordner), funktioniert der Befehl aus jedem Ordner heraus. Genau das macht Aliase für n8n so praktisch: Du kannst n8n starten, egal in welchem Projekt du gerade arbeitest.
- **Nur temporär oder dauerhaft:** Wird ein Alias direkt im Terminal eingegeben, gilt er nur, solange dieses Terminalfenster offen ist. Damit er dauerhaft verfügbar ist, wird er in die Konfigurationsdatei der Shell eingetragen. Auf dem Mac ist das in der Regel die Datei `~/.zshrc`, unter Linux oder in Git Bash meist `~/.bashrc`.
- **Übersicht:** Mit dem Befehl `alias` (ohne weitere Angaben) werden alle aktuell angelegten Aliase angezeigt.

#### Die Aliase für n8n

Folgende Aliase werden angelegt:

| Alias        | Was passiert                                         |
|--------------|------------------------------------------------------|
| `n8n-start`  | Startet n8n im Hintergrund                           |
| `n8n-stop`   | Beendet n8n                                          |
| `n8n-logs`   | Zeigt die laufende Log-Ausgabe von n8n (beenden mit `Strg + C`) |
| `n8n-status` | Zeigt, welche n8n-Container gerade laufen            |

Die Aliase selbst sind auf allen Betriebssystemen gleich. Unterschiedlich ist nur, **in welche Datei** sie eingetragen werden. Das ist der Block, der eingetragen wird:

```bash
# n8n
alias n8n-start="docker compose -f ~/dev/n8n/compose.yml up -d"
alias n8n-stop="docker compose -f ~/dev/n8n/compose.yml down"
alias n8n-logs="docker compose -f ~/dev/n8n/compose.yml logs -f n8n"
alias n8n-status="docker compose -f ~/dev/n8n/compose.yml ps"
```

> [!IMPORTANT] WICHTIG!
> Der Pfad `~/dev/n8n` geht davon aus, dass der Ordner `n8n` in deinem Benutzerordner unter `dev` liegt (so wie oben bei der Installation). Liegt dein `n8n` Ordner woanders, musst du den Pfad in allen vier Zeilen anpassen.

##### Mac

Auf dem Mac wird standardmäßig die Shell `zsh` verwendet. Die Konfigurationsdatei ist `~/.zshrc`.

1. Terminal öffnen und die Datei im Texteditor öffnen. `touch` legt die Datei an, falls es sie noch nicht gibt:

   ```bash
   touch ~/.zshrc && open -e ~/.zshrc
   ```

2. Den Alias-Block von oben ans Ende der Datei kopieren und speichern.
3. Die Änderungen im aktuellen Terminal laden (alternativ das Terminal einfach neu öffnen):

   ```bash
   source ~/.zshrc
   ```

##### Linux

Unter Linux wird meistens die Shell `bash` verwendet. Die Konfigurationsdatei ist `~/.bashrc`.

1. Terminal öffnen und die Datei im Editor `nano` öffnen:

   ```bash
   nano ~/.bashrc
   ```

2. Den Alias-Block von oben ans Ende der Datei kopieren. Speichern mit `Strg + O` und `Enter`, beenden mit `Strg + X`.
3. Die Änderungen im aktuellen Terminal laden (alternativ das Terminal einfach neu öffnen):

   ```bash
   source ~/.bashrc
   ```

> [!TIP]
> Ob du `zsh` oder `bash` verwendest, kannst du mit `echo $SHELL` herausfinden. Endet die Ausgabe auf `zsh`, gehört der Block in `~/.zshrc`.

##### Windows

Unter Windows wird für das One-line Setup **Git Bash** verwendet. Die Aliase werden deshalb ebenfalls in Git Bash eingerichtet. Die Konfigurationsdatei ist `~/.bashrc` und liegt in deinem Benutzerordner (z. B. `C:\Users\DeinName\.bashrc`).

1. Git Bash öffnen und die Datei im Editor öffnen. `touch` legt die Datei an, falls es sie noch nicht gibt:

   ```bash
   touch ~/.bashrc && notepad ~/.bashrc
   ```

2. Den Alias-Block von oben ans Ende der Datei kopieren und speichern.
3. Die Änderungen im aktuellen Fenster laden (alternativ Git Bash einfach neu öffnen):

   ```bash
   source ~/.bashrc
   ```

> [!NOTE]
> Beim nächsten Start von Git Bash kann einmalig ein Hinweis erscheinen, dass eine Datei `~/.bash_profile` angelegt wurde. Das ist normal: Git Bash sorgt damit dafür, dass die `.bashrc` bei jedem Start geladen wird.
>
> Die Aliase funktionieren nur in Git Bash, **nicht** in PowerShell oder der Eingabeaufforderung (CMD).

#### Aliase testen

Docker Desktop starten und anschließend im Terminal (bzw. Git Bash) eingeben:

```bash
n8n-start
n8n-status
```

`n8n-status` sollte jetzt die laufenden Container anzeigen und n8n ist unter `http://localhost:5678` erreichbar. Mit `n8n-stop` wird n8n wieder beendet.

## Nützliche Befehle für die n8n Installation

Hier sind alle wichtigen Befehle für die n8n Installation zusammengefasst. Für die ersten vier Befehle wurde [oben](#die-aliase-für-n8n) bereits ein Alias eingerichtet. Die Pfade gehen davon aus, dass n8n unter `~/dev/n8n` installiert ist, und müssen ggf. angepasst werden.

| Aufgabe                                  | Alias        | Befehl                                                                           |
|------------------------------------------|--------------|----------------------------------------------------------------------------------|
| n8n starten                              | `n8n-start`  | `docker compose -f ~/dev/n8n/compose.yml up -d`                                  |
| n8n beenden                              | `n8n-stop`   | `docker compose -f ~/dev/n8n/compose.yml down`                                   |
| Log-Ausgabe anzeigen                     | `n8n-logs`   | `docker compose -f ~/dev/n8n/compose.yml logs -f n8n`                            |
| Laufende Container anzeigen              | `n8n-status` | `docker compose -f ~/dev/n8n/compose.yml ps`                                     |
| Auf die neueste Version aktualisieren    | –            | `cd ~/dev && curl -fsSL https://get.n8n.io \| sh -s -- --upgrade`                |
| n8n entfernen und alle Daten löschen     | –            | `docker compose -f ~/dev/n8n/compose.yml down -v && rm -rf ~/dev/n8n`            |

> [!CAUTION]
> Der letzte Befehl löscht n8n **inklusive aller Workflows und Zugangsdaten** endgültig. Vorher wichtige Workflows exportieren!

## Quellen

- [offizielle n8n one-line Setup Dokumentation](https://docs.n8n.io/deploy/host-n8n/install-options/one-line-setup)
- [Docker](https://docs.docker.com/get-docker/)
