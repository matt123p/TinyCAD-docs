---
layout: default
---
# Benutzerdefinierte Bibliotheken hinzufügen und erstellen
{: #add-and-create-custom-libraries}

Auf dieser Seite werden Aufgaben auf Bibliotheksebene behandelt: Bibliotheken zu TinyCAD hinzufügen, sie zum Bearbeiten öffnen, neue Bibliotheksdateien erstellen und einfache Aktionen zur Symbolverwaltung wie Hinzufügen, Duplizieren, Umbenennen und Löschen ausführen.

Informationen zum Durchsuchen von Bibliotheken und zum Platzieren von Symbolen in einer Zeichnung finden Sie unter [Symbolbibliotheken verwenden](../Using-Symbol-Libraries/). Informationen zum Zeichnen oder Ändern des Symbols selbst, einschließlich Anschlüssen und Symboleigenschaften, finden Sie unter [Ein Symbol bearbeiten](../Editing-a-Symbol/).

Bibliotheksdateien verwenden die Erweiterung `.tclib` und können auf Ihrem Computer oder, mit einer Cloud-Verbindung, in Google Drive, Microsoft OneDrive oder Dropbox gespeichert werden. Bibliotheken in OneDrive und Dropbox müssen sich im dafür vorgesehenen App-Ordner von TinyCAD befinden. Sie sind sowohl mit der Desktop-Version von TinyCAD als auch mit der Browserversion kompatibel.

Sie können auch Bibliotheken laden, die mit der älteren Version v3 von TinyCAD erstellt wurden.

<aside class="manual-ai-callout" markdown="1">

**KI-Assistent · TinyCAD Desktop**

**Symbole für Ihre Bibliothek generieren**

Öffnen Sie eine benutzerdefinierte Bibliothek und fügen Sie die Komponentendatenblätter hinzu. Bitten Sie den Assistenten, in kleinen Gruppen bearbeitbare Symbole hinzuzufügen, damit Sie jedes Gehäuse und jede Anschlussnummer überprüfen können.

[KI-Assistenten verbinden](../AI-Setup/)
[Symbole zu einer Bibliothek hinzufügen](../AI-Tasks/#build-a-reusable-library)

</aside>

<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Browser
{: #browser}

#### Eine vorhandene Bibliothek aus einer lokalen Datei öffnen
{: #open-an-existing-library-from-a-local-file}

1. Öffnen Sie einen weiteren TinyCAD-Webbrowser-Tab bzw. ein weiteres Fenster.
2. Öffnen Sie über **Öffnen** eine Bibliotheksdatei mit der Erweiterung `.tclib`.
3. Lassen Sie diesen Tab geöffnet, während Sie mit der Bibliothek arbeiten.

Sobald die Bibliothek geöffnet ist, können Sie in diesem Fenster Symbole durchsuchen oder in Ihre Zeichnung ziehen oder die Symbold Definitionen in der Bibliothek bearbeiten.

#### Eine OneDrive- oder Dropbox-Bibliothek verfügbar machen
{: #make-a-onedrive-or-dropbox-library-available}

Verbinden Sie den Anbieter über das Kontomenü. Kopieren Sie die Datei `.tclib` in den dafür vorgesehenen App-Ordner von TinyCAD oder in einen Projektunterordner und öffnen Sie sie anschließend mit **Datei → Öffnen**. Auf Bibliotheken außerhalb des App-Ordners kann nicht zugegriffen werden. Informationen zu projektspezifischen Bibliothekslisten finden Sie unter [Projekte](../Projects/).

#### Eine Google-Drive-Bibliothek verfügbar machen
{: #make-a-google-drive-library-available}

Wenn Sie bereits mit TinyCAD Desktop erstellte Bibliotheken haben, gewähren Sie TinyCAD Web Zugriff auf jede einzelne:

1. Klicken Sie in Google Drive mit der rechten Maustaste auf die Datei `.tclib`.
2. Wählen Sie **Öffnen mit -> TinyCAD**.

<img src="/v4/Images/media2/image1.png" alt="Google Drive context menu showing Open with TinyCAD for a library file" style="width: 6.26806in; height: 4.54514in;" />

Wiederholen Sie diesen Vorgang für **jede** Bibliothek, die verfügbar sein soll.

Dadurch wird die Bibliothek zum Bearbeiten geöffnet. Wenn Sie lediglich Zugriff benötigen, können Sie den Tab bzw. das Fenster anschließend schließen.

**Hinweis:** Google Drive unterscheidet möglicherweise zwischen Groß- und Kleinschreibung. Wenn `TinyCAD` nicht unter **Öffnen mit** angezeigt wird, stellen Sie sicher, dass `.tclib` kleingeschrieben ist.

Kehren Sie zu Ihrer Zeichnungssitzung zurück:

1. Öffnen Sie **Meine Bibliotheken**.
2. Klicken Sie neben **Meine Bibliotheken** auf **Aktualisieren**.

<img src="/v4/Images/media2/image2.png" alt="My Libraries panel with the Refresh button used to reload available libraries" />

Nach der Aktualisierung werden die Bibliotheken aufgelistet:

<img src="/v4/Images/media2/image4.png" alt="My Libraries panel listing available custom symbol libraries"  />

Sie können Bibliotheken durchsuchen, indem Sie sie aufklappen:

<img src="/v4/Images/media2/image3.png" alt="Library browser showing symbol search results and a preview button"  />

#### Eine neue Bibliothek erstellen
{: #creating-a-new-library}

Verwenden Sie den Menüeintrag **Neue benutzerdefinierte Bibliothek**:

<img src="/v4/Images/media2/image5.png" alt="Menu with the New Custom Library command"/>

#### Eine Bibliothek bearbeiten
{: #edit-a-library}

Bearbeiten Sie eine vorhandene Bibliothek, indem Sie sie in TinyCAD Web über die Schaltfläche **Bearbeiten** der Bibliothek öffnen.

### Desktop-App
{: #desktop-app}

#### Bibliotheken hinzufügen oder entfernen
{: #add-or-remove-libraries}

Bevor Symbole aus einer Bibliothek verwendet werden können, muss die Bibliothek zur Liste der Bibliotheken unter **Meine Bibliotheken** hinzugefügt werden.

![Seitenleiste „Meine Bibliotheken“](/v4/Images/media/image9.png)

Um eine Bibliothek zu dieser Liste hinzuzufügen, klicken Sie auf **Hinzufügen**. Ein Dateiauswahldialog wird angezeigt. Wählen Sie eine Bibliotheksdatei mit der Erweiterung `.tclib` aus.

Um eine Bibliothek aus der Liste zu entfernen, klicken Sie auf das Bearbeitungssymbol der Bibliothek, um den Bibliotheksdialog zu öffnen, und klicken Sie dann auf **Entfernen**. Dadurch wird die Datei nicht gelöscht, sondern lediglich aus der Liste entfernt.

#### Eine Bibliothek bearbeiten
{: #edit-a-library-1}

Wählen Sie im Bibliotheksbearbeitungsdialog die Bibliothek aus und klicken Sie auf **Bearbeiten**. Ein neues Fenster mit einer Miniaturansicht der Bibliothek wird geöffnet.

![Bibliothekseditor mit Symbolminiaturen](/v4/Images/media/image10.png)

Verwenden Sie das Bibliotheksbearbeitungsfenster, um:

- Miniaturansichten der Symbole in der Bibliothek anzuzeigen
- Der Bibliothek neue Symbole hinzuzufügen
- Symbole in der Bibliothek zu löschen, zu duplizieren und umzubenennen
- Grafik, Anschlüsse, Namen und Attribute eines Symbols zu bearbeiten
- Symbole von einer Bibliothek in eine andere zu verschieben

Wählen Sie ein Symbol aus, indem Sie darauf klicken. Nach der Auswahl können Sie es im Hauptfenster bearbeiten oder über die Steuerelemente duplizieren oder löschen.

Wenn Sie die Bearbeitung der Bibliothek abgeschlossen haben, speichern Sie sie mit den üblichen Befehlen **Speichern** oder **Speichern unter**.

Informationen zum Bearbeitungsablauf auf Symbolebene finden Sie unter [Ein Symbol bearbeiten](../Editing-a-Symbol/).

#### Eine neue Symbolbibliothek erstellen
{: #creating-a-new-symbol-library}

Verwenden Sie die Schaltfläche **Neu** im Bibliotheksbereich. Ein neues Fenster mit einer leeren Bibliothek wird geöffnet.

</div>

[Fügen Sie die Bibliothek einem Projekt hinzu](../Projects/#project-libraries), um sie für die Zeichnung freizugeben. Unter Desktop können Sie [die Bibliotheksliste in Ordnern organisieren](../Library-Folders/).
