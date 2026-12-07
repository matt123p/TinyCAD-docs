---
layout: default
---
# Projekte
{: #projects}

Der Projektmodus hält Ihre Zeichnungen, Symbolbibliotheken und unterstützenden Dateien in einem Ordner zusammen. Verwenden Sie den Bereich **Dateien (Files)**, um darin zu navigieren, die Dateireiter, um zwischen geöffneten Dateien zu wechseln, und **Hierarchie (Hierarchy)**, um mit verknüpften Schaltplänen zu arbeiten.

Der Projektmodus ist in **TinyCAD v4 Desktop** für Windows, macOS und Linux verfügbar, in **TinyCAD Web mit Google Drive, Microsoft OneDrive oder Dropbox** sowie in der Workspace-Edition mit Dateisystemzugriff. Desktop umfasst außerdem die [Git-Quellcodeverwaltung](../Project-Source-Control/). Die lokale Dateiedition im Browser öffnet einzelne Zeichnungen. Siehe [Funktionsunterschiede](../Feature-Differences/).

## Wann ein Projekt verwendet werden sollte
{: #when-to-use-a-project}

- **Ein Design und seine Referenzen zusammenhalten.** Legen Sie Schaltpläne, Datenblätter, Verdrahtungstabellen, Notizen und Exporte in einem Ordner ab. Öffnen Sie diese während der Arbeit neben der Zeichnung.
- **Eine Schaltung an mehreren Stellen wiederverwenden.** Legen Sie eine Schaltung, etwa ein Netzteil oder einen Verstärkerkanal, in einer eigenen Zeichnung ab und platzieren Sie sie dann als Block in einem übergeordneten Schaltplan. Siehe [Hierarchische Designs](../Hierarchical-Designs/).
- **Änderungen mit Git nachverfolgen.** Prüfen Sie geänderte Dateien, erstellen Sie Commits und arbeiten Sie mit Branches über den Bereich [Quellcodeverwaltung](../Project-Source-Control/). Git ist optional.

Für eine einzelne Zeichnung können Sie **Datei → Öffnen (File → Open)** verwenden. Wenn Sie innerhalb dieser Zeichnung lediglich mehr Platz benötigen, fügen Sie derselben Datei [weitere Blätter](../Multiple-Sheet-Drawings/) hinzu.

## Ein Projekt öffnen, wechseln oder schließen
{: #open-switch-or-close-a-project}

### Desktop
{: #desktop}

Erstellen Sie in Ihrem Dateimanager einen eigenen Ordner oder wählen Sie einen vorhandenen Ordner aus. Wählen Sie in TinyCAD **Datei → Projektordner öffnen… (File → Open Project Folder…)** und wählen Sie dann den Ordner aus. Wenn das Projekt bereits eine `.tcproject`-Datei enthält, können Sie diese auch über Ihren Dateimanager öffnen.

### Cloudspeicher im Browser
{: #browser-cloud-storage}

Wählen Sie **Datei → Projekt öffnen… (File → Open project…)** und wählen Sie im Projektauswahldialog einen Anbieter aus. Wenn Sie sich anmelden müssen, verwenden Sie im Auswahldialog die Schaltfläche **Verbinden mit (Connect to)** des Anbieters. Informationen zu Kontoberechtigungen, zum Wechseln und zum Datenschutz finden Sie unter [Cloudspeicher](../Cloud-storage/).

Der Dialog führt berechtigte Ordner der obersten Ebene im zugänglichen Speicher des ausgewählten Anbieters auf: **Meine Ablage (My Drive)** für Google Drive oder den App-Ordner von TinyCAD für OneDrive und Dropbox. Ein Projekt kann Unterordner enthalten, in denen Sie nach dem Öffnen des Projekts über **Dateien (Files)** navigieren können.

- **Ein vorhandenes Projekt öffnen.** Wählen Sie einen Ordner aus und wählen Sie **Projekt öffnen (Open project)**, oder doppelklicken Sie auf den Ordner.
- **Ein Projekt erstellen.** Wählen Sie **Neues Projekt (New project)**, geben Sie einen Namen ein und wählen Sie **Erstellen und öffnen (Create and open)**. TinyCAD erstellt den Ordner direkt im zugänglichen Stammverzeichnis des ausgewählten Anbieters.
- **Ein Projekt löschen.** Bewegen Sie den Mauszeiger über die Ordnerzeile oder wählen Sie sie mit der Tastatur aus und wählen Sie dann das Papierkorbsymbol. Die Bestätigung ersetzt die Ordnerliste. Geben Sie den Projektnamen exakt ein und wählen Sie **In den Papierkorb verschieben (Move to Trash)**, um den Ordner und seinen Inhalt in den Bereich für gelöschte Elemente des Anbieters zu verschieben. Wählen Sie **Zurück (Back)**, um zur Liste zurückzukehren. Schließen Sie das aktuelle Projekt, bevor Sie es löschen.

Drive gewährt TinyCAD Zugriff auf einzelne Elemente. Der Projektauswahldialog und die Dateiansicht zeigen Elemente, auf die TinyCAD zugreifen kann, einschließlich der von TinyCAD erstellten Dateien. Um vorhandene Zeichnungen in ein neues Drive-Projekt zu übernehmen, laden Sie die Dateien auf Ihren Computer herunter und ziehen Sie sie in **Dateien (Files)**. Siehe [Einschränkungen des Cloudzugriffs](../Cloud-storage/#which-files-can-tinycad-access).

### Workspace-Edition
{: #workspace-edition}

Workspace-Projekte verwenden das konfigurierte Serverdateisystem und keine Verbindung zu Google Drive, OneDrive oder Dropbox. Öffnen oder erstellen Sie einen Projektordner über den Projektauswahldialog des Workspace.

Verwenden Sie im Menü **Einstellungen (Settings)** der Symbolleiste die Option **Beim Start das zuletzt verwendete Projekt erneut öffnen (At startup, reopen the recent project)** oder **Beim Start ein leeres Design öffnen (At startup, open a blank design)**.

### Zu einem Projekt zurückkehren
{: #return-to-a-project}

Wählen Sie in **Dateien (Files)** eine vorhandene Zeichnung aus oder verwenden Sie **Neue Datei → Schaltplan (.dsn) (New File → Schematic (.dsn))**, um eine neue zu beginnen. Verwenden Sie **Zuletzt verwendete Projekte (Recent projects)** auf der Willkommensseite oder im Menü **Datei (File)**, um ein Projekt erneut zu öffnen. Zeichnungen, die innerhalb eines Projekts geöffnet wurden, werden in diesen Listen durch das Projekt dargestellt. Auf der Willkommensseite und im Menü Datei werden außerdem zuletzt verwendete eigenständige Zeichnungen aufgeführt. Im Projektmodus können Sie über **Projektordner öffnen… (Open Project Folder…)** in der linken Symbolleiste zu einem anderen Projekt wechseln.

**Datei → Öffnen (File → Open)** bleibt verfügbar, solange ein Projekt geöffnet ist. Dateien innerhalb des Projekts werden mit dessen Reitern geöffnet; Dateien außerhalb davon werden in einem separaten TinyCAD-Fenster oder Browser-Tab geöffnet, ohne das Projekt zu schließen. **Zuletzt verwendet öffnen (Open Recent)** folgt im Browser, in der Desktop- und in der Workspace-Edition derselben Regel.

Bevor Sie einen anderen Projektordner öffnen, speichern oder schließen Sie Dateien mit nicht gespeicherten Änderungen. TinyCAD verhindert den Wechsel, solange nicht gespeicherte Arbeit geöffnet ist. Bei einem erfolgreichen Wechsel werden die vorherigen Dateien geschlossen und die Reiter des neuen Projekts wiederhergestellt, sofern Sie es zuvor bereits geöffnet hatten.

Verwenden Sie **Projekt schließen (Close project)** in der linken Symbolleiste, um zum Einzelzeichnungseditor zurückzukehren. Speichern Sie die Dateien, die Sie behalten möchten, bevor Sie das Projekt schließen.

### Videoanleitung
{: #video-walkthrough}

{% include video-player.html src="/v4/videos/projects/project-workspace.mp4" poster="/v4/Images/projects/workspace.png" caption="Öffnen Sie den mitgelieferten Verstärker als Projekt, wechseln Sie zwischen seinem Schaltplan und der README-Datei und schließen Sie anschließend das Projekt." %}


## Der Projektarbeitsbereich
{: #the-project-workspace}

![TinyCAD Desktop mit dem Projektdateibaum links und den Dateireitern für den Verstärker und die README-Datei über dem Editor](/v4/Images/projects/workspace.png)

*Dateien führt alles im Projektordner auf. Die Reiter oben zeigen die derzeit geöffneten Dateien.*

Über die linke Symbolleiste können Sie zwischen diesen Ansichten wechseln.

| Schaltfläche | Geöffneter Bereich |
| --- | --- |
| **Dateien (Files)** | Der Projektordnerbaum |
| **Git** | [Quellcodeverwaltung](../Project-Source-Control/) in Desktop |
| **Bibliotheken (Libraries)** | Der Symbolbibliotheks-Browser einschließlich benutzerdefinierter Projektbibliotheken |
| **Hierarchie (Hierarchy)** | Die [Hierarchie](../Hierarchical-Designs/) der aktiven Zeichnung und die Auswahl **Untergeordnete Designdateien (Child Design files)**. Verwenden Sie **+** in der Kopfzeile der Auswahl, um [ein Symbolblatt hinzuzufügen](../Hierarchical-Designs/#create-a-child-drawing). |

Über die Dateireiter oberhalb des Editors können Sie zwischen geöffneten Dateien wechseln. Über die Blattreiter unterhalb eines Schaltplans können Sie zwischen den Blättern innerhalb dieser Datei wechseln. Ein Punkt auf einem Dateireiter bedeutet, dass die Datei nicht gespeicherte Änderungen enthält. **Speichern (Save)** speichert die aktive Datei. Verwenden Sie **Alle speichern (Save All)** rechts neben den Dateireitern, um Änderungen in allen geöffneten Projektdateien zu speichern.

## Bereich „Dateien“
{: #files-panel}

Klappen Sie Ordner über die Pfeile neben ihren Namen auf. Klicken Sie auf eine Datei, um eine Vorschau anzuzeigen. Diese Vorschau kann durch eine andere ersetzt werden, bis Sie die Datei bearbeiten oder durch Doppelklicken den Reiter dauerhaft geöffnet lassen. Klicken Sie mit der rechten Maustaste auf einen Reiter, um Befehle wie **Anheften (Pin)**, **Alle außer dieser schließen (Close All but This)** und **Alle schließen (Close All)** aufzurufen.

- **Neue Datei (New File)** erstellt einen Schaltplan, eine Symbolbibliothek, eine Textdatei oder einen anderen unterstützten Dateityp. **Neuer Ordner (New Folder)** erstellt einen Unterordner.
- Klicken Sie mit der rechten Maustaste auf eine Datei oder einen Ordner, um Befehle wie **Umbenennen (Rename)**, **Ausschneiden (Cut)**, **Kopieren (Copy)**, **Einfügen (Paste)** und **Löschen (Delete)** aufzurufen. Verwenden Sie in Desktop **Im Datei-Explorer anzeigen (Reveal in File Explorer)**, **Im Finder anzeigen (Reveal in Finder)** oder **Im Dateimanager anzeigen (Reveal in File Manager)**, um den Speicherort eines Elements zu öffnen. Klicken Sie im Cloudspeicher des Browsers mit der rechten Maustaste auf eine Datei und wählen Sie **Herunterladen (Download)**, um eine lokale Kopie zu speichern.
- Öffnen Sie PDFs und Bilder neben Ihrer Zeichnung als Referenz. Markdown-Dateien besitzen die Reiter **Vorschau (Preview)** und **Quelltext (Source)**. CSV-Dateien werden in der Ansicht **Tabelle (Table)** geöffnet und besitzen zum Bearbeiten einen Reiter **Text**.
- Verwenden Sie **Dateien aktualisieren (Refresh files)**, wenn der Baum eine außerhalb von TinyCAD vorgenommene Änderung nicht übernommen hat.

### Dateien durch Ziehen und Ablegen hinzufügen
{: #add-files-by-dragging-and-dropping}

1. Öffnen Sie ein Projekt und wählen Sie in der linken Symbolleiste **Dateien (Files)** aus.
2. Wählen Sie im Dateimanager Ihres Computers eine oder mehrere Dateien aus.
3. Legen Sie sie auf einer Ordnerzeile ab, um sie in diesen Ordner zu kopieren, oder auf einer freien Stelle im Bereich **Dateien (Files)**, um sie in den Projektordner der obersten Ebene zu kopieren. Während Sie die Datei ziehen, wird das Ziel hervorgehoben.

TinyCAD lässt die Originaldateien an ihrem Speicherort. Um den Inhalt eines lokalen Ordners zu kopieren, erstellen Sie zuerst das Ziel in **Dateien (Files)**, öffnen Sie dann den lokalen Ordner und ziehen Sie dessen Dateien dorthin. Um eine Datei **zu verschieben**, die sich bereits im Projekt befindet, ziehen Sie ihre Zeile im Bereich **Dateien (Files)** auf den Zielordner.

## Eine Stückliste erstellen
{: #generate-a-bill-of-materials}

Erstellen Sie aus dem aktiven Schaltplan eine [Stückliste](../Bill-Of-Materials/#project-mode), um einen separaten, nicht gespeicherten CSV-Reiter zu öffnen. Die Stückliste eines übergeordneten Schaltplans enthält Bauteile aus verknüpften Zeichnungen. Speichern Sie die CSV-Datei, damit sie im Projekt erhalten bleibt, und speichern Sie den Schaltplan, damit seine Spalteneinstellungen erhalten bleiben.

## Projektbibliotheken
{: #project-libraries}

Bewahren Sie gemeinsam genutzte `.tclib`-Dateien im Projektordner auf, damit sie mit den Zeichnungen weitergegeben werden können. Klicken Sie in **Dateien (Files)** mit der rechten Maustaste auf eine Bibliothek und wählen Sie **Zu benutzerdefinierten Bibliotheken hinzufügen (Add to Custom Libraries)**. Sie können auch **Bibliotheken → Meine Bibliotheken (Libraries → My Libraries)** öffnen und den Befehl zum Hinzufügen einer Bibliothek verwenden. Der Dateiauswahldialog beginnt im Projektordner.

TinyCAD speichert die Liste der benutzerdefinierten Bibliotheken des Projekts in dessen `.tcproject`-Datei. Die erste Liste wird beim erstmaligen Bearbeiten des Projekts gespeichert; Änderungen werden übernommen, wenn Sie eine Bibliothek ausdrücklich hinzufügen oder entfernen. Bibliotheken innerhalb des Projekts werden mit relativen Pfaden gespeichert. Behalten Sie daher beim Teilen des Projekts dieselbe Ordnerstruktur bei. Siehe [Benutzerdefinierte Bibliotheken](../Custom-symbol-libraries/).
