---
layout: default
---
# Verbindungen mit dem Netzlisten-Editor prüfen
{: #inspect-connections-with-the-netlist-editor}

Verwenden Sie **Netzlisten-Editor**, um beim Zeichnen zu prüfen, welche Pins eine Verbindung teilen. Um eine Datei für PCB-Software zu erstellen, [exportieren Sie eine PCB-Netzliste](../Generate-Netlist/).

- [Ein Signal suchen und seine Leitungen hervorheben](#find-a-net).
- [Leitungsfarbe und -stärke für alle Netze eines Typs ändern](#how-to-assign-a-type-to-a-net).
- [Attribute für einen Netztyp speichern](#how-to-add-attributes).

## Was die Netzlistenansicht ist
{: #what-the-netlist-view-is}

Der `Netlist Editor` ist eine aktuelle Liste der Netze in Ihrer Zeichnung.

Ein Netz ist eine elektrische Verbindung. TinyCAD ermittelt dies anhand Ihrer:

- Leitungen
- Pins
- Beschriftungen
- Stromversorgungssymbole

Die Liste ist aktuell und wird beim Bearbeiten des Schaltplans automatisch aktualisiert.

## So öffnen Sie die Ansicht
{: #how-to-open-it}

1. Sehen Sie sich den unteren Bereich des Editors an.
2. Wenn `Symbols` angezeigt wird, verwenden Sie die Modusschaltfläche und wechseln Sie zu `Netlist`.

Falls ein anderes Bedienfeld geöffnet ist, weil etwas ausgewählt ist, heben Sie zuerst die Auswahl auf.

![Netzlistenansicht unter dem Spannungsteiler-Schaltplan, wobei die Zeile OUT hervorgehoben ist](../Images/netlist-editor/netlist-overview.png)

In diesem mitgelieferten Spannungsteiler-Beispiel verbindet die Zeile `OUT` `R1.2` mit `R2.1`.
Wenn Sie den Mauszeiger über diese Zeile bewegen, wird die Verbindung in der Zeichnung hervorgehoben.

## Bedeutung der einzelnen Spalten
{: #what-each-column-means}

- `Net`: der Netzname oder die interne Netznummer
- `Sheet`: das Blatt, auf dem das Hauptelement für diese Zeile gefunden wurde
- `Connections`: Anzahl der Pinverbindungen in diesem Netz
- `Labels`: Beschriftungen in diesem Netz
- `Type`: der diesem Netz zugewiesene Netzlistentyp
- `Symbols`: verbundene Bauteile und Pins in diesem Netz

## So verwenden Sie die Netzlistenansicht
{: #how-to-use-the-netlist-view}

### Ein Netz suchen
{: #find-a-net}

Verwenden Sie das Suchfeld, um die Liste zu filtern.

Sie können suchen nach:

- Netzname
- Blattname
- Beschriftungstext
- Symbolreferenz
- Typname

### Ein Netz in der Zeichnung hervorheben
{: #highlight-a-net-in-the-drawing}

Bewegen Sie den Mauszeiger über eine Zeile.

TinyCAD hebt die entsprechenden Netzelemente im Schaltplan hervor, sodass Sie sehen können, wo sich das Netz befindet.

### Zu einem Netz in der Zeichnung springen
{: #jump-to-a-net-in-the-drawing}

Klicken Sie auf eine Zeile.

TinyCAD springt zum zugehörigen Element auf dem richtigen Blatt.

Wenn ein Pin fehlt oder eine nicht zugehörige Leitung hervorgehoben wird, [verfolgen Sie das Problem](../Connection-problems/), bevor Sie den Stil ändern.

## Darstellung verbundener Leitungen ändern
{: #change-the-appearance-of-connected-wires}
{: #how-to-assign-a-type-to-a-net}

Wählen Sie eine Leitung im Schaltplan aus und verwenden Sie **Leitungseigenschaften → Netzlistentyp**, um den Typ des verbundenen Netzes zu ändern. Sie können auch die Ansicht **Netzliste** öffnen und die Liste **Typ** in der hervorgehobenen Zeile verwenden. Um einen Typ mit eigenem Leitungsstil zu erstellen, öffnen Sie **Netlistentypen** und legen Sie zuerst den Stil fest.

Ein Netztyp ist eine wiederverwendbare Sammlung von Zeichenstilen. Weisen Sie mehreren Netzen denselben Typ zu, damit sie gleich aussehen. Wenn Sie den Typ bearbeiten, werden alle Netze aktualisiert, die ihn verwenden. Sie können Netzen eines Typs auch eigene Farben für Beschriftungen und Stromversorgungssymbole zuweisen oder Notizen als Attribute speichern. Eine Stiländerung verändert die Darstellung der Zeichnung, lässt aber die elektrischen Verbindungen unverändert.

## Beispiel – Die OUT-Leitung des Spannungsteilers grün und dicker machen
{: #example--make-the-dividers-out-wire-green-and-thicker}

Öffnen Sie die mitgelieferte Zeichnung `divider` über **Beispiel öffnen** → **SPICE-Lernprogramm** und vergrößern Sie die Schaltung. Wechseln Sie im unteren Bereich von **Symbole** zu **Netzliste**. Die Beschriftung **OUT** kennzeichnet das Netz zwischen den Pins **R1.2** und **R2.1**. Es verwendet zunächst den Typ `default` und eine normale Leitungsstärke.

![Spannungsteiler vor der Formatierung mit der dünnen blauen OUT-Leitung zwischen R1 und R2](../Images/netlist-editor/netlist-wire-before.png)

### Leitungsstil erstellen
{: #create-the-wire-style}

1. Klicken Sie auf **Netlistentypen**, dann auf **Hinzufügen** und geben Sie dem neuen Typ den Namen `control`.
2. Legen Sie in der Zeile `control` für **Leitungsstärke** den Wert `4` fest. Der Wert `1` entspricht der normalen Linienstärke. Drücken Sie **Registerkarte**, um den Wert zu übernehmen.
3. Klicken Sie in derselben Zeile auf die Zelle **Leitungsfarbe**. Aktivieren Sie **Farbe überschreiben** und geben Sie für Grün den Wert `007F5F` im Feld **Hex** ein. In der Vorschau wird die Leitung mit beiden Einstellungen angezeigt.
4. Klicken Sie in der Farbauswahl auf **OK**. Überprüfen Sie das grüne Farbfeld und den Stärkewert in der Zeile `control` und klicken Sie dann in **Netlistentypen** auf **OK**, um den Typ zu speichern.

![Farbauswahl für die Leitung „control“ mit aktivierter Option „Farbe überschreiben“ und grüner Leitung in der Vorschau](../Images/netlist-editor/netlist-wire-colour.png)

![Netlistentypen mit grünem Farbfeld für die Leitungsfarbe und Leitungsstärke 4 in der Zeile „control“](../Images/netlist-editor/netlist-wire-type.png)

### Stil auf OUT anwenden
{: #apply-the-style-to-out}

1. Klicken Sie im Schaltplan auf die Leitung direkt oberhalb von **R2**. TinyCAD hebt die Zeile **OUT** im Bedienfeld **Netzliste** hervor.
2. Öffnen Sie die Liste **Typ** in der hervorgehobenen Zeile und wählen Sie `control`.
3. Klicken Sie auf einen leeren Bereich des Schaltplans, um die Auswahl aufzuheben. Die Leitung zwischen **R1.2** und **R2.1** ist nun grün und dicker. Wählen Sie die Option `default` in der Liste **Typ**, um den normalen Leitungsstil wiederherzustellen.

![Ausgewählte OUT-Leitung im Schaltplan und ihre hervorgehobene Netzlistenzeile mit ausgewähltem control](../Images/netlist-editor/netlist-wire-assignment.png)

![Spannungsteiler nach der Formatierung mit der dickeren grünen OUT-Leitung zwischen R1 und R2](../Images/netlist-editor/netlist-wire-after.png)

Verwenden Sie **Speichern unter**, um Ihre bearbeitete Kopie des Beispiels zu behalten.

### Videoanleitung ansehen
{: #watch-the-walkthrough}

{% include video-player.html src="/v4/videos/netlist-editor/netlist-editor.webm" type="video/webm" poster="/v4/Images/netlist-editor/netlist-walkthrough-start.png" caption="Zur Netzliste wechseln, einen grünen Leitungsstil erstellen und dann auf die OUT-Leitung klicken, um ihre Zeile zu finden und den Stil anzuwenden." %}

## Was Sie mit Netlistentypen tun können
{: #what-you-can-do-in-netlist-types}

Im Fenster `Netlist Types` können Sie:

- einen neuen Typ hinzufügen
- einen vorhandenen Typ duplizieren
- einen Typ umbenennen
- einen Typ löschen
- die Leitungsfarbe ändern
- die Beschriftungsfarbe ändern
- die Farbe des Stromversorgungssymbols ändern
- die Leitungsstärke ändern
- eigene Attribute hinzufügen
- das Ergebnis vor dem Speichern in der Vorschau anzeigen

## Der Standardtyp
{: #the-default-type}

Der Typ `default` hat einen festen Namen und eine Leitungsstärke von `1`. TinyCAD verwendet die Farben in dieser Zeile als normale Netzfarben der Zeichnung. Netze ohne Typzuweisung verwenden `default`.

## Einen Typ duplizieren
{: #how-to-duplicate-a-type}

Dies ist nützlich, wenn Sie etwas Ähnliches wie einen vorhandenen Typ benötigen.

1. Wählen Sie die Typzeile aus.
2. Klicken Sie auf `Duplicate`.
3. Benennen Sie die Kopie um und passen Sie ihre Farben oder Stärke an.
4. Klicken Sie auf `OK`.

## Farben von Beschriftungen und Stromversorgungssymbolen
{: #label-and-power-symbol-colours}

Verwenden Sie die Registerkarten **Leitung**, **Beschriftung** und **Stromversorgung** in der Farbauswahl, um jede Farbe unabhängig zu bearbeiten. Aktivieren Sie bei einem benutzerdefinierten Typ auf jeder Registerkarte, die Sie anpassen möchten, die Option **Farbe überschreiben**. Ist die Überschreibung auf einer Registerkarte deaktiviert, wird für dieses Element die Standardfarbe der Zeichnung verwendet.

## Attribute hinzufügen
{: #how-to-add-attributes}

Attribute sind einfache Name-Wert-Einträge, die mit dem Typ gespeichert werden.

So fügen Sie sie hinzu:

1. Klicken Sie auf die Zelle `Attributes` des Typs.
2. Klicken Sie auf `Add Attribute` und geben Sie anschließend Attributname und -wert ein. Wiederholen Sie dies für weitere Einträge.
3. Speichern Sie die Attribute.
4. Klicken Sie im Hauptdialogfeld auf `OK`.

![Attributeditor mit Einträgen für Zweck und Notizen beim Typ „control“](../Images/netlist-editor/netlist-attributes.png)

Diese Beispieleinträge beschreiben den Zweck des Typs und fügen einen Verdrahtungshinweis hinzu. Sie gehören zum Typ und können von jedem ihm zugewiesenen Netz gemeinsam verwendet werden.

Derzeit werden diese Attribute hauptsächlich mit der Zeichnung gespeichert. Sie sind nützlich, um zusätzliche Typinformationen festzuhalten, auch wenn sie noch nicht von allen Ausgabeformaten verwendet werden.

## Verwandte Seiten
{: #related-pages}

- [Netzliste erzeugen](../Generate-Netlist/)
- [Stückliste](../Bill-Of-Materials/)
- [Entwurfsregelprüfung](../Design-Rules-Check/)
- [SPICE-Ausgabe](../SPICE-output/)
- [VHDL-Ausgabe](../VHDL-output/)
