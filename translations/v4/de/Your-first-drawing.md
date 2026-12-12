---
layout: default
---
# Zeichnen Sie Ihre erste Schaltung
{: #draw-your-first-circuit}

Verbinden Sie eine Batterie, einen Widerstand und eine LED. Prüfen Sie anschließend die Verdrahtung und speichern Sie Ihre Zeichnung als PDF.

<div class="example-circuit" id="example-circuit">
  <img src="/v4/Images/media/image1.png" alt="Battery, resistor and LED connected in a loop" />
  <div><strong>Die fertige Schaltung</strong>
    <a href="/v4/examples/First%20Drawing.dsn" download><i class="bi bi-download" aria-hidden="true"></i> Beispiel herunterladen (.dsn)</a>
  </div>
</div>

## Komponenten platzieren
{: #place-the-components}
{: #symbol-libraries}

1. Wählen Sie auf der Willkommensseite **Neue Zeichnung**.
2. Suchen Sie in der Symbolauswahl nach **battery**. Ziehen Sie **Multi Cell Battery** auf das Blatt.
3. Suchen Sie nach **resistor** und **LED**. Platzieren Sie jeweils eine Komponente und drücken Sie dann <kbd>Esc</kbd>.

<details markdown="1">
<summary>Komponente drehen, spiegeln oder neu positionieren</summary>

Unter [Komponenten finden](../Symbols/) erfahren Sie, was zu tun ist, wenn ein Bauteil fehlt.

Verwenden Sie die Dreh- und Spiegelungssteuerungen in der Symbolleiste, um Symbole auszurichten:

<img src="/v4/Images/media/image5.png" alt="Rotate and flip controls used to change symbol orientation" />

Wenn Sie einen Fehler machen, verwenden Sie Rückgängig/Wiederholen (Undo/Redo):

<img src="/v4/Images/media/image6.png" alt="Undo and Redo toolbar buttons" />

Ihre Zeichnung sollte ungefähr so aussehen:

<img src="/v4/Images/media/image7.png" alt="Battery, resistor, and LED symbols placed on the drawing before wiring" style="width: 3.76042in; height: 2.52083in;" />

</details>

## Schaltung verdrahten
{: #wire-the-circuit}
{: #wiring-up-a-circuit}

1. Wählen Sie das Werkzeug **Draht** (Wire).
2. Klicken Sie auf einen Batterieanschluss, um einen Draht zu beginnen.
3. Bewegen Sie den Mauszeiger zum Widerstandsanschluss und klicken Sie erneut, um den Draht zu platzieren.
4. Verbinden Sie den anderen Widerstandsanschluss mit einem LED-Anschluss. Verbinden Sie den verbleibenden LED-Anschluss mit dem freien Batterieanschluss. Richten Sie sich nach der Ausrichtung im Beispiel.
5. Drücken Sie **Esc**, um die Verdrahtung abzuschließen.

Drähte rasten an gültigen Verbindungspunkten von Symbolen ein. Ein roter Kreis zeigt eine Einrastposition an.

Tipp: Drücken Sie `W` auf der Tastatur, um schnell wieder in den Drahtmodus zu wechseln.

Nach der Verdrahtung sollte die Schaltung ungefähr so aussehen:

<img src="/v4/Images/media/image8.png" alt="Example circuit after the battery, resistor, and LED have been wired together" style="width: 3.40625in; height: 2.38542in;" />

## Werte und Referenzbezeichnungen festlegen
{: #set-values-and-references}
{: #annotating-the-drawing}

Symbole benötigen Komponentenwerte und Referenzbezeichnungen. In TinyCAD sind dies typischerweise die Felder **Name** und **Ref** des Symbols.

1. Klicken Sie auf die Batterie.
2. Gehen Sie zum Bereich **Symbol** unten.
3. Ändern Sie `BATTERY_2` in `9V`.
4. Ändern Sie die Referenzbezeichnung in `B1`. Die Bibliothek Analog beginnt mit `B?`.

Wiederholen Sie dies für die anderen Bauteile:

- Widerstand: Name `1K`, Ref `R1`
- LED: Name `Red Led`, Ref `D1`

Wenn ein Name/eine Referenzbezeichnung ausgeblendet ist, können Sie den Text in der Zeichnung mit den Kontrollkästchen ein- oder ausblenden.

## Videoanleitung
{: #video-walkthrough}

Im Video wird die Bibliothek Analog verwendet. Mit [Draht von Punkt zu Punkt](../Wires/#auto-routing) wird jede Verbindung automatisch geführt. In Ihrer Bibliothek können andere Symbolnamen verwendet werden.

{% include video-player.html src="/v4/videos/tasks/first-circuit.mp4" poster="/v4/videos/tasks/first-circuit.jpg" width=1280 height=880 caption="Platzieren und verbinden Sie B1, R1 und D1, prüfen Sie alle drei Netze, öffnen Sie die heruntergeladene Zeichnung erneut und exportieren Sie eine PDF-Datei." %}

## Die drei Verbindungen prüfen
{: #check-the-three-connections}

Heben Sie die Auswahl auf. Wechseln Sie im unteren Bereich von **Symbole** zu [Netzliste](../Netlist-Editor/). Suchen Sie nach drei separaten Verbindungen. Bewegen Sie den Mauszeiger über die einzelnen Zeilen und verfolgen Sie die Hervorhebung.

| Verbindung | Erwartete Komponenten |
| --- | --- |
| Batterie zum Widerstand | B1 und R1 |
| Widerstand zur LED | R1 und D1 |
| LED zurück zur Batterie | D1 und B1 |

Wenn ein Verbindungspaar fehlt oder alle drei Bauteile an einem einzigen Draht hängen, [prüfen Sie die Drahtendpunkte](../Connection-problems/). In der Desktop-Version können Sie außerdem die [Konstruktionsregelprüfung (Design Rules Check) ausführen](../Design-Rules-Check/).

## Laden und Speichern
{: #loading-and-saving}

<div class="manual-tabset" data-tabset="product-mode" data-modes="browser browser-cloud desktop" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Lokale Dateien im Browser
{: #browser-local-files}

Wählen Sie in der Symbolleiste **Speichern unter** (Save As) oder **Speichern** (Save). Geben Sie bei entsprechender Aufforderung **First Drawing** ein und behalten Sie die von TinyCAD vorgeschlagene Dateierweiterung bei. Wenn der Browser eine Kopie herunterlädt, überprüfen Sie den Dateinamen im Ordner „Downloads“. Im Video wird die Kopie erneut als **First Drawing.dzn** geöffnet.

<img src="/v4/Images/media/image2.png" alt="The toolbar buttons for Save and Save As"  />

### Cloud-Speicher im Browser
{: #browser-cloud-storage}

Ihre erste Zeichnung ist fertig. So benennen Sie sie um:

1. Klicken Sie oben auf den Zeichnungsnamen (zum Beispiel `tCad1.dsn`).
2. Benennen Sie sie in `First Drawing.dsn` um.
3. Drücken Sie die Eingabetaste.

<img src="/v4/Images/media/image13.png" alt="Editable drawing title field used to rename the current design" style="width: 4.15625in; height: 0.92708in;" />

Verbinden Sie Google Drive, Microsoft OneDrive oder Dropbox über das Kontomenü und verwenden Sie anschließend das Symbol **Speichern** (Save). OneDrive und Dropbox speichern im App-Ordner von TinyCAD. Verwenden Sie **Datei → Öffnen** (File → Open) oder **Zuletzt geöffnet** (Open Recent), um eine Zeichnung erneut zu öffnen. Unter [Cloud-Speicher](../Cloud-storage/) finden Sie Informationen zu Berechtigungen und Projektordnern.

Nachdem Sie sich in TinyCAD bei Google Drive angemeldet und die Berechtigung für die Menüintegration erteilt haben, können Sie direkt in Drive **Mit TinyCAD öffnen** (Open with TinyCAD) verwenden.

So laden Sie die Zeichnung erneut aus Google Drive:

1. Öffnen Sie <https://drive.google.com/drive/>.
2. Suchen Sie die Zeichnung.
3. Klicken Sie mit der rechten Maustaste darauf und wählen Sie **Öffnen mit → TinyCAD** (Open with → TinyCAD).

<img src="/v4/Images/media/image14.png" alt="Google Drive context menu showing Open with TinyCAD for a drawing file" style="width: 5.09138in; height: 3.90625in;" />

Sie können TinyCAD-Entwürfe auch in Google Drive umbenennen und löschen.

### Desktop-App
{: #desktop-app}

Ihre erste Zeichnung ist fertig. So speichern Sie sie in der Desktop-App:

1. Öffnen Sie **Datei → Speichern unter** (File → Save As).
2. Wählen Sie einen Ordner auf Ihrem Computer.
3. Speichern Sie die Zeichnung unter `First Drawing.dsn`.

So laden Sie sie später erneut:

1. Öffnen Sie **Datei → Öffnen** (File → Open).
2. Navigieren Sie zu `First Drawing.dsn`.
3. Wählen Sie die Datei aus und öffnen Sie sie.

TinyCAD Desktop und TinyCAD Web können dieselbe .dsn-Datei öffnen. Sie können eine Kopie aus dem Cloud-Speicher herunterladen und auf Ihrem Computer öffnen.

</div>

## Zeichnung erneut öffnen und PDF erstellen
{: #reopen-the-drawing-and-make-a-pdf}

1. [Öffnen Sie die gespeicherte Kopie erneut](../Save-and-share/) und prüfen Sie, ob B1, R1 und D1 noch die festgelegten Werte haben.
2. Wählen Sie **Datei → Exportieren → Als PDF exportieren** (File → Export → Export to PDF). Speichern Sie im Browser mithilfe des PDF-Viewers eine Kopie.
3. Öffnen Sie die PDF-Datei. Prüfen Sie, ob alle drei Werte lesbar sind und die Schaltung auf die Seite passt. [Passen Sie bei Bedarf die Seitengröße an](../Page-Size/) und exportieren Sie die Datei erneut.

Bewahren Sie die Zeichnung zum Bearbeiten auf. Als Nächstes können Sie [eine größere Schaltung zeichnen](../User-guide/), [ein Projekt erkunden](../Organising-designs/) oder [eine Simulation mit einem vorbereiteten Spannungsteiler ausführen](../First-simulation/).
