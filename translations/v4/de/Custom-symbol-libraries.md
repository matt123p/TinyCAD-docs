---
layout: default
---
# Benutzerdefinierte Symbolbibliotheken
{: #custom-symbol-libraries}

<aside class="manual-ai-callout" markdown="1">

[Bibliothekssymbole mit KI hinzufügen](../AI-Assistant/#build-a-reusable-library)

Öffnen Sie eine benutzerdefinierte Bibliothek zum Bearbeiten und teilen Sie dem TinyCAD-Assistenten mit, welche Bauteile und Gehäuse hinzugefügt werden sollen. Laden Sie deren Datenblätter hoch oder bitten Sie den Assistenten, sie über eine ChatGPT-Verbindung mit Webzugriff zu suchen. Überprüfen Sie die erstellten Symbole und speichern Sie anschließend die Bibliothek.

</aside>

Diese Seite behandelt Aufgaben auf Bibliotheksebene: Bibliotheken zu TinyCAD hinzufügen, sie
zum Bearbeiten öffnen, neue Bibliotheksdateien erstellen und einfache Aufgaben zur
Symbolverwaltung wie Hinzufügen, Duplizieren, Umbenennen und Löschen ausführen.

Informationen zum Durchsuchen von Bibliotheken und Platzieren von Symbolen in einer Zeichnung finden Sie unter [Symbolbibliotheken verwenden](../Using-Symbol-Libraries/). Informationen zum Zeichnen oder Ändern des Symbols
selbst, einschließlich Pins und Symboleigenschaften, finden Sie unter [Ein
Symbol bearbeiten](../Editing-a-Symbol/).

Bibliotheksdateien verwenden die Erweiterung `.tclib` und können auf Ihrem Computer oder,
bei bestehender Cloud-Verbindung, in Google Drive, Microsoft OneDrive oder Dropbox gespeichert werden. Bibliotheken in OneDrive und Dropbox müssen sich im dedizierten App-Ordner von TinyCAD befinden. Sie sind zwischen der
Desktopversion und der Browserversion von TinyCAD kompatibel.

Sie können auch Bibliotheken laden, die mit der älteren Version v3 von TinyCAD erstellt wurden.

<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Browser
{: #browser}

#### Eine vorhandene Bibliothek aus einer lokalen Datei öffnen
{: #open-an-existing-library-from-a-local-file}

1. Öffnen Sie einen weiteren TinyCAD-Web-Tab bzw. ein weiteres Fenster.
2. Verwenden Sie **Öffnen (Open)**, um eine Bibliotheksdatei mit der Erweiterung `.tclib` zu öffnen.
3. Lassen Sie diesen Tab geöffnet, während Sie mit der Bibliothek arbeiten.

Sobald die Bibliothek geöffnet ist, können Sie die Symbole in diesem Fenster durchsuchen oder in
Ihre Zeichnung ziehen oder die Symboleinträge in der Bibliothek bearbeiten.

#### Eine OneDrive- oder Dropbox-Bibliothek verfügbar machen
{: #make-a-onedrive-or-dropbox-library-available}

Verbinden Sie den Anbieter über das Kontomenü. Kopieren Sie die Datei `.tclib` in den dedizierten App-Ordner von TinyCAD oder einen Projektunterordner und öffnen Sie sie anschließend mit **Datei → Öffnen (File → Open)**. Bibliotheken außerhalb des App-Ordners sind nicht zugänglich. Informationen zu projektspezifischen Bibliothekslisten finden Sie unter [Projekte](../Projects/).

#### Eine Google-Drive-Bibliothek verfügbar machen
{: #make-a-google-drive-library-available}

Wenn Sie bereits Bibliotheken mit TinyCAD für Desktop erstellt haben, gewähren Sie TinyCAD Web
Zugriff auf jede einzelne:

1. Klicken Sie in Google Drive mit der rechten Maustaste auf die Datei `.tclib`.
2. Wählen Sie **Öffnen mit (Open with) -> TinyCAD**.

<img src="/v4/Images/media2/image1.png" alt="Google Drive context menu showing Open with TinyCAD for a library file" style="width: 6.26806in; height: 4.54514in;" />

Wiederholen Sie dies für **jede** Bibliothek, die verfügbar sein soll.

Dadurch wird die Bibliothek zum Bearbeiten geöffnet. Wenn Sie lediglich Zugriff benötigen, können Sie
den Tab bzw. das Fenster anschließend schließen.

**Hinweis:** Bei Google Drive wird manchmal zwischen Groß- und Kleinschreibung unterschieden. Wenn `TinyCAD`
nicht unter **Öffnen mit (Open with)** erscheint, stellen Sie sicher, dass `.tclib` kleingeschrieben ist.

Kehren Sie zu Ihrer Zeichnungssitzung zurück:

1. Öffnen Sie **Meine Bibliotheken (My Libraries)**.
2. Klicken Sie neben **Meine Bibliotheken (My Libraries)** auf **Aktualisieren (Refresh)**.

<img src="/v4/Images/media2/image2.png" alt="My Libraries panel with the Refresh button used to reload available libraries" />

Nach der Aktualisierung werden die Bibliotheken aufgelistet:

<img src="/v4/Images/media2/image4.png" alt="My Libraries panel listing available custom symbol libraries"  />

Sie können Bibliotheken durchsuchen, indem Sie sie aufklappen:

<img src="/v4/Images/media2/image3.png" alt="Library browser showing symbol search results and a preview button"  />

#### Eine neue Bibliothek erstellen
{: #creating-a-new-library}

Verwenden Sie den Menüeintrag **Neue benutzerdefinierte Bibliothek (New Custom Library)**:

<img src="/v4/Images/media2/image5.png" alt="Menu with the New Custom Library command"/>

#### Eine Bibliothek bearbeiten
{: #edit-a-library}

Bearbeiten Sie eine vorhandene Bibliothek, indem Sie sie über die Schaltfläche **Bearbeiten (Edit)** der Bibliothek in TinyCAD Web öffnen.

### Desktop-App
{: #desktop-app}

#### Bibliotheken hinzufügen oder entfernen
{: #add-or-remove-libraries}

Bevor Symbole aus einer Bibliothek verwendet werden können, muss die Bibliothek zur
Liste der Bibliotheken unter **Meine Bibliotheken (My Libraries)** hinzugefügt werden.

![Seitenleiste „Meine Bibliotheken“](/v4/Images/media/image9.png)

Um eine Bibliothek zu dieser Liste hinzuzufügen, klicken Sie auf **Hinzufügen (Add)**. Ein Dateiauswahldialog wird
angezeigt. Wählen Sie eine Bibliotheksdatei mit der Erweiterung `.tclib` aus.

Um eine Bibliothek aus der Liste zu entfernen, klicken Sie auf das Bearbeitungssymbol der Bibliothek, um den
Bibliotheksdialog zu öffnen, und klicken Sie dann auf **Entfernen (Remove)**. Dadurch wird die Datei nicht gelöscht; sie
wird lediglich aus der Liste entfernt.

#### Eine Bibliothek bearbeiten
{: #edit-a-library-1}

Wählen Sie im Bibliotheks-Bearbeitungsdialog die Bibliothek aus und klicken Sie auf **Bearbeiten (Edit)**. Ein neues
Fenster mit einer Miniaturansicht der Bibliothek wird geöffnet.

![Bibliothekseditor mit Symbolminiaturen](/v4/Images/media/image10.png)

Im Bibliotheksbearbeitungsfenster können Sie:

- Miniaturansichten der Symbole in der Bibliothek anzeigen
- Der Bibliothek neue Symbole hinzufügen
- Symbole in der Bibliothek löschen, duplizieren und umbenennen
- Grafik, Pins, Namen und Attribute eines Symbols bearbeiten
- Symbole von einer Bibliothek in eine andere verschieben

Wählen Sie ein Symbol aus, indem Sie darauf klicken. Nach der Auswahl können Sie es im Hauptfenster
bearbeiten oder über die Steuerelemente duplizieren oder löschen.

Wenn Sie die Bibliothek fertig bearbeitet haben, speichern Sie sie mit den üblichen Befehlen **Speichern (Save)**
oder **Speichern unter (Save As)**.

Informationen zum Arbeitsablauf für die Bearbeitung einzelner Symbole finden Sie unter [Ein Symbol bearbeiten](../Editing-a-Symbol/).

#### Eine neue Symbolbibliothek erstellen
{: #creating-a-new-symbol-library}

Verwenden Sie die Schaltfläche **Neu (New)** im Bibliotheksbereich. Ein neues Fenster mit einer
leeren Bibliothek wird geöffnet.

</div>

- Zurück zu [Symbole und Bibliotheken](../Symbols-and-Libraries/)
- Zurück zu [Inhalt von v4](../CONTENTS/)
