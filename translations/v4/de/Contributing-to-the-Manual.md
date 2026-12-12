---
layout: default
---
# Zum TinyCAD-Handbuch beitragen
{: #contributing-to-the-tinycad-manual}

Dieses Handbuch wird mit GitHub Pages veröffentlicht. Wenn Ihnen ein Fehler, ein fehlender Schritt, ein unklarer
Screenshot oder veraltete Informationen auffallen, können Sie eine Korrektur per Pull Request (PR) vorschlagen.

Diese Anleitung beschreibt zwei Vorgehensweisen:

- **Schnelle Bearbeitung im Browser** (am besten für kleine Textkorrekturen)
- **Lokale Bearbeitung und Vorschau** (am besten für größere Änderungen)

## Bevor Sie beginnen
{: #before-you-start}

Sie benötigen:

- Ein GitHub-Konto
- Für die lokale Bearbeitung: Git, Node.js, Ruby und Bundler

Repository-Details:

- **Quell-Repository:** `https://github.com/matt123p/TinyCAD-docs`
- **Veröffentlichte Website:** GitHub-Pages-Ausgabe dieses Repositorys
- **Quellordner der Dokumentation:** `docs/`
- **v4-Seiten:** `docs/v4/`

## Option A: Schnelle Bearbeitung auf GitHub (ohne lokale Einrichtung)
{: #option-a-quick-edit-in-github-no-local-setup}

Verwenden Sie diese Methode für Tippfehlerkorrekturen, kurze Erläuterungen oder Linkaktualisierungen.

### 1) Quellseite auf GitHub öffnen
{: #open-the-page-source-on-github}

1. Öffnen Sie das TinyCAD-Dokumentations-Repository:
   `https://github.com/matt123p/TinyCAD-docs`
2. Navigieren Sie zu der Seite, die Sie in `docs/v4/` bearbeiten möchten.
3. Öffnen Sie die Markdown-Datei (zum Beispiel `Rulers.md`).

### 2) Bearbeitung beginnen
{: #start-editing}

1. Klicken Sie auf das Stiftsymbol (**Diese Datei bearbeiten**).
2. Falls Sie dazu aufgefordert werden, hilft Ihnen GitHub automatisch beim Erstellen eines Forks.
3. Nehmen Sie Ihre Änderungen in Markdown vor.

### 3) Änderung committen
{: #commit-your-change}

1. Scrollen Sie zu **Änderungen committen**.
2. Verwenden Sie eine aussagekräftige Commit-Nachricht, zum Beispiel:
  `docs(v4): clarify ruler units in Rulers`
3. Wählen Sie **Einen neuen Branch für diesen Commit erstellen**.
4. Klicken Sie auf **Änderungen vorschlagen**.

### 4) Pull Request öffnen
{: #open-a-pull-request}

1. Klicken Sie auf **Vergleichen und Pull Request erstellen**.
2. Legen Sie als Basis-Repository `matt123p/TinyCAD-docs` und als Basis-Branch `main` fest.
3. Geben Sie den Titel und die Beschreibung des PR ein (Vorlage unten).
4. Senden Sie den PR ab.

## Option B: Lokale Bearbeitung und Vorschau (für größere Änderungen empfohlen)
{: #option-b-local-edit--preview-recommended-for-bigger-changes}

Verwenden Sie diese Methode, wenn Sie mehrere Dateien bearbeiten, Links prüfen oder die Formatierung in der Vorschau kontrollieren müssen.

### 1) Fork erstellen und klonen
{: #fork-and-clone}

1. Erstellen Sie auf GitHub einen Fork von `matt123p/TinyCAD-docs`.
2. Klonen Sie Ihren Fork:

```bash
git clone https://github.com/<your-username>/TinyCAD-docs.git
cd TinyCAD-docs
```

3. Fügen Sie das Upstream-Remote hinzu:

```bash
git remote add upstream https://github.com/matt123p/TinyCAD-docs.git
```

### 2) Abhängigkeiten installieren
{: #install-dependencies}

Dieses Repository stellt npm-Skripte bereit, die Bundler und Jekyll für Sie ausführen:

```bash
npm install
npm run bundle:install
```

### 3) Branch für Ihre Änderung erstellen
{: #create-a-branch-for-your-change}

```bash
git checkout -b docs/v4-fix-rulers
```

Vorschläge für Branch-Namen:

- `docs/fix-typo-...`
- `docs/v4-update-...`
- `docs/add-...`

### 4) Änderungen vornehmen
{: #make-your-edits}

Die meisten Seiten für Benutzer befinden sich unter:

- `docs/v4/*.md` (Handbuchseiten für v4)
- `docs/v3/*.md` (Handbuchseiten für v3)
- `docs/_data/navigation.yml` (linke Navigation)

Wenn Sie eine neue Seite hinzufügen, aktualisieren Sie auch die Navigation, damit Benutzer sie finden können.

### 5) Website lokal in der Vorschau anzeigen
{: #preview-site-locally}

```bash
npm run serve
```

Öffnen Sie anschließend die im Terminal angezeigte lokale URL (üblicherweise `http://127.0.0.1:4000`).

Prüfen Sie Folgendes:

- Die Überschriftenstruktur ist gut lesbar
- Interne Links funktionieren
- Die Navigation enthält Ihre neue oder umbenannte Seite
- Bilder werden korrekt geladen

### 6) Committen und pushen
{: #commit-and-push}

```bash
git add .
git commit -m "docs(v4): improve Rulers instructions"
git push -u origin docs/v4-fix-rulers
```

### 7) PR erstellen
{: #create-the-pr}

1. Öffnen Sie Ihren Fork auf GitHub.
2. Klicken Sie für Ihren Branch auf **Vergleichen und Pull Request erstellen**.
3. Wählen Sie `matt123p/TinyCAD-docs:main` als Ziel.
4. Vervollständigen Sie Titel und Beschreibung des PR und senden Sie ihn ab.

## Checkliste für die Qualität der Texte
{: #writing-quality-checklist}

Prüfen Sie vor dem Öffnen eines PR kurz Folgendes:

- Der Umfang ist klar eingegrenzt (ein Thema/ein Problem pro PR)
- Die Anweisungen entsprechen dem aktuellen Verhalten von TinyCAD
- Die Sprache ist klar und prägnant
- Linkziele sind erreichbar
- Die Seite ist bei Bedarf in der Navigation verlinkt
- Vorhandener Stil und bestehende Terminologie bleiben erhalten

## Wiederverwendbare Tabsets für Browser und Desktop
{: #reusable-browserdesktop-tabsets}

Wenn eine Seite unterschiedliche Anweisungen für TinyCAD im Browser und in der
Desktop-App benötigt, verwenden Sie statt eigens für die Seite erstelltem Markup
die gemeinsame Tabset-Komponente.

```md
<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Browser

Browser-specific content.

### Desktop App

Desktop-specific content.

</div>
```

Hinweise:

- Verwenden Sie `product-mode` für Anweisungen für Browser und Desktop-App. Setzen Sie Browser an die erste
  und Desktop-App an die letzte Stelle. Für separate Anweisungen zur Speicherung im Browser verwenden Sie in dieser
  Reihenfolge Browser Local Files, Browser cloud storage und Desktop App.
- Das Layout fügt einen Versionshinweis hinzu und merkt sich die Auswahl des Lesers über
  mehrere Seiten hinweg. Ein einzelner Browser-Tab deckt auch Leser ab, die Cloud-Speicherung gewählt haben.
- `data-default-tab` gilt, wenn der Leser keine gespeicherte Auswahl hat.
- Verwenden Sie für alle Tab-Überschriften dieselbe Ebene (im obigen Beispiel `###`).

## Vorgeschlagene PR-Vorlage
{: #suggested-pr-template}

Kopieren Sie diese Vorlage in die Beschreibung Ihres PR:

```md
## Summary
-

## What changed
-

## Why
-

## Validation
- [ ] Previewed locally with `npm run serve`
- [ ] Checked navigation and links
- [ ] Confirmed formatting on rendered page

## Screenshots (if relevant)
-
```

## Ihren Fork aktuell halten
{: #keeping-your-fork-up-to-date}

Wenn Ihr PR eine Weile offen bleibt, gleichen Sie Ihren Branch mit dem aktuellen `main` ab:

```bash
git fetch upstream
git checkout main
git merge upstream/main
git push origin main

git checkout docs/v4-fix-rulers
git merge main
git push
```

## Häufige Probleme und Lösungen
{: #common-issues-and-fixes}

- **Der PR zeigt nicht zugehörige Dateiänderungen an**
  - Erstellen Sie einen neuen Branch aus dem aktualisierten `main` und übernehmen Sie ausschließlich Ihre Commits per Cherry-Pick.
- **Navigationseintrag fehlt**
  - Aktualisieren Sie `docs/_data/navigation.yml` und stellen Sie sicher, dass die URL mit dem Permalink-Pfad der Seite übereinstimmt.
- **Seite wird fehlerhaft dargestellt**
  - Prüfen Sie Überschriftenebenen, Listeneinrückungen und Markierungen für Codeblöcke.
- **Link funktioniert lokal, aber nicht auf Pages**
  - Bevorzugen Sie relative Links, wie sie an anderer Stelle in diesem Repository verwendet werden, und achten Sie auf einheitliche Seitennamen.

## Nach dem Einreichen
{: #after-submission}

Die Betreuer bitten Sie möglicherweise um Änderungen. Fügen Sie weitere Commits zum selben Branch/PR hinzu;
der PR wird automatisch aktualisiert. Sobald die Änderungen genehmigt und zusammengeführt wurden, erscheinen sie
im veröffentlichten Handbuch, sobald GitHub Pages neu erstellt wurde.

Vielen Dank, dass Sie die TinyCAD-Dokumentation verbessern.
