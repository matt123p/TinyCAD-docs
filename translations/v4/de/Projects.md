---
layout: default
---
# Projektordner öffnen
{: #open-a-project-folder}
{: #open-a-project-and-manage-files}

Bewahren Sie Zeichnungen, Bibliotheken und Datenblätter gemeinsam auf. Wenn Sie das Projekt erneut öffnen, werden die Dateien wiederhergestellt, an denen Sie gearbeitet haben.

<div id="open-switch-or-close-a-project" class="manual-tabset" data-tabset="product-mode" data-modes="browser desktop workspace" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Browser
{: #browser}
{: #browser-cloud-storage}

#### Cloud-Projekt öffnen
{: #open-a-cloud-project}

1. Wählen Sie **Datei (File) → Projekt öffnen… (Open project…)**.
2. Wählen Sie Google Drive, OneDrive oder Dropbox. Wenn Sie dazu aufgefordert werden, wählen Sie **Verbinden mit (Connect to)** und melden Sie sich an.
3. Wählen Sie einen Ordner und dann **Projekt öffnen (Open project)**. Wenn Sie ganz neu beginnen möchten, wählen Sie **Neues Projekt (New project)**, geben Sie einen Namen ein und wählen Sie **Erstellen und öffnen (Create and open)**.

<details markdown="1">
<summary>Welche Ordner kann TinyCAD sehen?</summary>

Der Dialog listet die geeigneten Ordner der obersten Ebene im zugänglichen Speicher des ausgewählten Anbieters auf: **Meine Ablage (My Drive)** für Google Drive oder den App-Ordner von TinyCAD für OneDrive und Dropbox. Ein Projekt kann Unterordner enthalten, die Sie nach dem Öffnen des Projekts unter **Dateien (Files)** durchsuchen können.

Drive gewährt TinyCAD Zugriff auf einzelne Elemente. Die Projektauswahl und der Dateibaum zeigen die Elemente, auf die TinyCAD zugreifen kann, einschließlich der von TinyCAD erstellten Dateien. Um eine vorhandene Sammlung von Zeichnungen in ein neues Drive-Projekt zu übernehmen, laden Sie die Dateien auf Ihren Computer herunter und ziehen Sie sie auf **Dateien (Files)**. Siehe [Einschränkungen des Cloud-Zugriffs](../Cloud-storage/#which-files-can-tinycad-access).

Für einzelne lokale Dateien verwenden Sie **Datei (File) → Öffnen (Open)**. Unter [Cloud-Speicher](../Cloud-storage/) finden Sie Informationen zu Kontoberechtigungen, Wechsel und Datenschutz.

</details>

<details markdown="1">
<summary>Cloud-Projekt in den Papierkorb verschieben</summary>

Schließen Sie zuerst das Projekt. Bewegen Sie den Mauszeiger über die Ordnerzeile oder markieren Sie sie mit der Tastatur und wählen Sie dann das Papierkorbsymbol. Die Bestätigung ersetzt die Ordnerliste. Geben Sie den Projektnamen exakt ein und wählen Sie **In den Papierkorb verschieben (Move to Trash)**, um den Ordner und seinen Inhalt in den Bereich für gelöschte Elemente des Anbieters zu verschieben. Wählen Sie **Zurück (Back)**, um zur Liste zurückzukehren.

</details>

### Desktop-App
{: #desktop-app}
{: #desktop}

#### Lokales Projekt öffnen
{: #open-a-local-project}

1. Erstellen Sie in Ihrem Dateimanager einen eigenen Ordner oder wählen Sie einen vorhandenen aus.
2. Wählen Sie in TinyCAD **Datei (File) → Projektordner öffnen… (Open Project Folder…)** und wählen Sie den Ordner aus.

Sie können auch eine vorhandene **.tcproject**-Datei in Ihrem Dateimanager öffnen. Die Desktop-Version unterstützt Projekte unter Windows, macOS und Linux.

### Workspace
{: #workspace}
{: #workspace-edition}

#### Workspace-Projekt öffnen
{: #open-a-workspace-project}

Workspace-Projekte verwenden das konfigurierte Serverdateisystem, nicht eine Verbindung zu Google Drive, OneDrive oder Dropbox. Öffnen oder erstellen Sie einen Projektordner mithilfe der Projektauswahl im Workspace.

Verwenden Sie das Menü **Einstellungen (Settings)** in der Symbolleiste, um **Beim Start das zuletzt verwendete Projekt erneut öffnen (At startup, reopen the recent project)** oder **Beim Start einen leeren Entwurf öffnen (At startup, open a blank design)** auszuwählen.

</div>

## Mit Projektdateien arbeiten
{: #work-with-project-files}
{: #the-project-workspace}

Verwenden Sie **Dateien (Files)**, um eine Zeichnung zu öffnen. Über die Registerkarten oberhalb des Editors wechseln Sie zwischen Dateien. Über die Registerkarten unterhalb der Zeichnung wechseln Sie zwischen Blättern.

![TinyCAD Desktop mit dem Projektdateibaum links und den Registerkarten für den Verstärker und die README-Datei oberhalb des Editors](/v4/Images/projects/workspace.png)

*Dateien listet alle Elemente im Projektordner auf. Die Registerkarten oben zeigen die aktuell geöffneten Dateien.*

Über die linke Symbolleiste wechseln Sie zwischen diesen Ansichten.

| Schaltfläche | Öffnet |
| --- | --- |
| **Dateien (Files)** | Den Projektordnerbaum |
| **Git** | [Versionsverwaltung](../Project-Source-Control/) in Desktop |
| **Bibliotheken (Libraries)** | Den Symbolbibliotheksbrowser, einschließlich projektspezifischer Bibliotheken |
| **Hierarchie (Hierarchy)** | Die [Hierarchie](../Hierarchical-Designs/) der aktiven Zeichnung und die Auswahl **Kindentwurfsdateien (Child Design files)**. Verwenden Sie **+** in der Kopfzeile der Auswahl, um [ein Symbolblatt hinzuzufügen](../Hierarchical-Designs/#create-a-child-drawing). |

Ein Punkt auf einer Dateiregisterkarte bedeutet, dass die Datei nicht gespeicherte Änderungen enthält. **Speichern (Save)** speichert die aktive Datei. Verwenden Sie **Alle speichern (Save All)** rechts neben den Dateiregisterkarten, um Änderungen in allen geöffneten Projektdateien zu speichern.

## Bereich „Dateien“
{: #files-panel}

Klappen Sie Ordner mit den Pfeilen neben ihren Namen auf. Klicken Sie auf eine Datei, um sie in der Vorschau anzuzeigen. Eine andere Vorschau kann diese ersetzen, bis Sie die Datei bearbeiten oder doppelklicken, um die Registerkarte dauerhaft zu öffnen. Klicken Sie mit der rechten Maustaste auf eine Registerkarte, um Befehle wie **Anheften (Pin)**, **Alle außer dieser schließen (Close All but This)** und **Alle schließen (Close All)** aufzurufen.

- **Neue Datei (New File)** erstellt einen Schaltplan, eine Symbolbibliothek, eine Textdatei oder einen anderen unterstützten Dateityp. **Neuer Ordner (New Folder)** erstellt einen Unterordner.
- Klicken Sie mit der rechten Maustaste auf eine Datei oder einen Ordner, um Befehle wie **Umbenennen (Rename)**, **Ausschneiden (Cut)**, **Kopieren (Copy)**, **Einfügen (Paste)** und **Löschen (Delete)** aufzurufen. Verwenden Sie in Desktop **Im Datei-Explorer anzeigen (Reveal in File Explorer)**, **Im Finder anzeigen (Reveal in Finder)** oder **Im Dateimanager anzeigen (Reveal in File Manager)**, um den Speicherort eines Elements zu öffnen. Klicken Sie im Cloud-Speicher des Browsers mit der rechten Maustaste auf eine Datei und wählen Sie **Herunterladen (Download)**, um eine lokale Kopie zu speichern.
- Öffnen Sie PDFs und Bilder neben Ihrer Zeichnung als Referenz. Markdown-Dateien verfügen über die Registerkarten **Vorschau (Preview)** und **Quelltext (Source)**. CSV-Dateien werden in der Ansicht **Tabelle (Table)** geöffnet und verfügen über eine Registerkarte **Text** zum Bearbeiten.
- Verwenden Sie **Dateien aktualisieren (Refresh files)**, wenn der Baum eine außerhalb von TinyCAD vorgenommene Änderung nicht übernommen hat.

### Dateien per Drag-and-drop hinzufügen
{: #add-files-by-dragging-and-dropping}

1. Öffnen Sie ein Projekt und wählen Sie in der linken Symbolleiste **Dateien (Files)**.
2. Wählen Sie im Dateimanager Ihres Computers eine oder mehrere Dateien aus.
3. Ziehen Sie sie auf eine Ordnerzeile, um sie in diesen Ordner zu kopieren, oder auf einen leeren Bereich im Bereich **Dateien (Files)**, um sie in den Projektordner der obersten Ebene zu kopieren. Das Ziel wird hervorgehoben, wenn Sie es beim Ziehen überfahren.

TinyCAD lässt die Originaldateien an ihrem Speicherort. Um den Inhalt eines lokalen Ordners zu kopieren, erstellen Sie zuerst das Ziel unter **Dateien (Files)**, öffnen Sie dann den lokalen Ordner und ziehen Sie dessen Dateien hinüber. Um eine bereits im Projekt befindliche Datei zu **verschieben**, ziehen Sie ihre Zeile im Bereich **Dateien (Files)** auf den Zielordner.

## Projekt wechseln, erneut öffnen oder schließen
{: #switch-reopen-or-close-a-project}
{: #return-to-a-project}

Wählen Sie unter **Dateien (Files)** eine vorhandene Zeichnung aus oder verwenden Sie **Neue Datei (New File) → Schaltplan (.dsn) (Schematic (.dsn))**, um eine neue zu beginnen. Verwenden Sie **Letzte Projekte (Recent projects)** auf der Willkommensseite oder im Menü **Datei (File)**, um ein Projekt erneut zu öffnen. Zeichnungen, die innerhalb eines Projekts geöffnet werden, werden in diesen Listen durch das Projekt dargestellt. Auf der Willkommensseite und im Menü „Datei“ werden außerdem zuletzt verwendete eigenständige Zeichnungen aufgelistet. Im Projektmodus können Sie über **Projektordner öffnen… (Open Project Folder…)** in der linken Symbolleiste zu einem anderen Projekt wechseln.

**Datei (File) → Öffnen (Open)** ist weiterhin verfügbar, während ein Projekt geöffnet ist. Dateien im Projekt werden mit dessen Registerkarten geöffnet; Dateien außerhalb des Projekts werden in einem separaten TinyCAD-Fenster oder einer separaten Browser-Registerkarte geöffnet, ohne das Projekt zu schließen. **Zuletzt verwendet öffnen (Open Recent)** funktioniert in den Browser-, Desktop- und Workspace-Versionen nach derselben Regel.

Bevor Sie einen anderen Projektordner öffnen, speichern oder schließen Sie Dateien mit nicht gespeicherten Änderungen. TinyCAD verhindert den Wechsel, solange nicht gespeicherte Arbeit geöffnet ist. Bei einem erfolgreichen Wechsel werden die vorherigen Dateien geschlossen und die Registerkarten des neuen Projekts wiederhergestellt, sofern Sie es zuvor schon geöffnet hatten.

Verwenden Sie **Projekt schließen (Close project)** in der linken Symbolleiste, um zum Editor für einzelne Zeichnungen zurückzukehren. Speichern Sie vor dem Schließen des Projekts die Dateien, die Sie behalten möchten.

### Videoanleitung
{: #video-walkthrough}

{% include video-player.html src="/v4/videos/projects/project-workspace.mp4" poster="/v4/Images/projects/workspace.png" caption="Öffnen Sie den mitgelieferten Verstärker als Projekt, wechseln Sie zwischen Schaltplan und README und schließen Sie anschließend das Projekt." %}

## Stückliste erstellen
{: #generate-a-bill-of-materials}

Erstellen Sie aus dem aktiven Schaltplan eine [Stückliste](../Bill-Of-Materials/#project-mode), um eine separate, nicht gespeicherte CSV-Registerkarte zu öffnen. Die Stückliste eines übergeordneten Schaltplans enthält auch Bauteile aus verknüpften Zeichnungen. Speichern Sie die CSV-Datei, um sie im Projekt zu behalten, und speichern Sie den Schaltplan, um seine Spalteneinstellungen beizubehalten.

<aside class="manual-ai-callout" markdown="1">

**KI-Assistent · TinyCAD Desktop**

**Bauteile und Preise für Ihre Stückliste suchen**

Öffnen Sie den Schaltplan mit den Bauteilen und bitten Sie den Assistenten, dort Preise zu recherchieren. Speichern Sie jede bearbeitete Zeichnung und erstellen Sie dann die zusammengeführte Stückliste aus dem übergeordneten Schaltplan.

[KI-Assistent verbinden](../AI-Setup/)
[Bauteilpreise ermitteln und Stückliste erstellen](../AI-Tasks/#research-parts-for-a-bill-of-materials)

</aside>

## Projektbibliotheken
{: #project-libraries}

Bewahren Sie gemeinsam verwendete `.tclib`-Dateien im Projektordner auf, damit sie zusammen mit den Zeichnungen weitergegeben werden können. Klicken Sie unter **Dateien (Files)** mit der rechten Maustaste auf eine Bibliothek und wählen Sie **Zu benutzerdefinierten Bibliotheken hinzufügen (Add to Custom Libraries)**. Sie können auch **Bibliotheken (Libraries) → Meine Bibliotheken (My Libraries)** öffnen und den Befehl zum Hinzufügen einer Bibliothek verwenden. Der Dateiauswahldialog beginnt im Projektordner.

TinyCAD speichert die Liste der benutzerdefinierten Projektbibliotheken in seiner Datei `.tcproject`. Die erste Liste wird beim ersten Bearbeiten des Projekts gespeichert; Änderungen werden übernommen, wenn Sie eine Bibliothek ausdrücklich hinzufügen oder entfernen. Bibliotheken innerhalb des Projekts werden mit relativen Pfaden gespeichert. Behalten Sie beim Teilen des Projekts daher dieselbe Ordnerstruktur bei. Siehe [Benutzerdefinierte Bibliotheken](../Custom-symbol-libraries/).

## Wann ein Projekt sinnvoll ist
{: #when-to-use-a-project}

- **Entwurf und Referenzmaterial zusammenhalten.** Legen Sie Schaltpläne, Datenblätter, Verdrahtungstabellen, Notizen und Exporte in einem Ordner ab. Öffnen Sie diese während der Arbeit neben der Zeichnung.
- **Eine Schaltung an mehreren Stellen wiederverwenden.** Legen Sie eine Schaltung, beispielsweise ein Netzteil oder einen Verstärkerkanal, in einer eigenen Zeichnung ab und fügen Sie sie dann als Block in einen übergeordneten Schaltplan ein. Siehe [Hierarchische Entwürfe](../Hierarchical-Designs/).
- **Einen vorhandenen Entwurf verschieben oder eine Kopie versenden.** [Sammeln Sie die Zeichnungen und Bibliotheken und testen Sie die Kopie](../Share-projects/).
- **Änderungen mit Git nachverfolgen.** Prüfen Sie geänderte Dateien, übernehmen Sie Revisionen und arbeiten Sie mit Branches im Bereich [Versionsverwaltung](../Project-Source-Control/). Git ist optional.

Für eine einzelne Zeichnung können Sie **Datei (File) → Öffnen (Open)** verwenden. Wenn Sie nur mehr Platz innerhalb dieser Zeichnung benötigen, fügen Sie derselben Datei [weitere Blätter](../Multiple-Sheet-Drawings/) hinzu.

[Einzelne Zeichnungen, Blätter und Projekte vergleichen](../Organising-designs/) oder [Editionen vergleichen](../Feature-Differences/).
