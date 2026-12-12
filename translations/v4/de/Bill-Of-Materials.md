---
layout: default
---
# Stückliste erstellen
{: #generate-a-bill-of-materials}
{: #generate-and-cost-a-bill-of-materials}

Erstellen Sie aus Ihrem Schaltplan eine Teileliste und speichern Sie sie als CSV-Datei. Fügen Sie Stückpreise hinzu, um die Gesamtkosten zu schätzen.

## Teileliste erstellen
{: #generate-the-parts-list}
{: #choose-columns-and-generate-the-bom}

1. Öffnen Sie Ihren Schaltplan und [prüfen Sie die Nummerierung](../Annotate-Symbols/). Öffnen Sie bei einem Projekt mit verknüpften Zeichnungen den **übergeordneten Schaltplan**, um dessen untergeordnete Komponenten einzubeziehen.
2. Wählen Sie in Desktop **Tools → Stückliste (Bill of Materials)** oder in TinyCAD Web und Workspace **File → Stückliste (Bill of Materials)**.
3. Wählen Sie **Spalte hinzufügen (Add column)**, um die benötigten Felder einzubeziehen. Ziehen Sie die Zeilen, um die Spalten anzuordnen.
4. Wählen Sie **Stückliste erstellen (Generate BOM)**. Prüfen Sie die Mengen anhand Ihrer Zeichnung.

<aside class="manual-ai-callout" markdown="1">

**KI-Assistent · TinyCAD Desktop**

**Teile und Preise für Ihre Stückliste suchen**

Aktivieren Sie die Websuche und bitten Sie den Assistenten, Lieferantennummern und Stückpreise zu finden. Überprüfen Sie die Treffer, bevor die Einkaufsfelder ausgefüllt werden.

[KI-Assistent verbinden](../AI-Setup/)
[Teile bepreisen und Stückliste erstellen](../AI-Tasks/#research-parts-for-a-bill-of-materials)

</aside>

![Dialogfeld „Stücklistenspalten auswählen“ mit ausgewählter Zeile „Hersteller-Teilenummer“ und sichtbaren Schaltflächen zum Verschieben und Entfernen](/v4/Images/bom/bom-columns.png)

Verwenden Sie die Pfeile nach oben und unten, um die Spalten neu anzuordnen, oder die Schaltfläche mit dem Papierkorb, um eine Spalte zu entfernen. Bewegen Sie den Mauszeiger über eine Zeile oder fokussieren Sie sie, um die Steuerelemente anzuzeigen. Speichern Sie Ihre Zeichnung, um die Spalteneinstellungen beizubehalten.

## CSV-Datei speichern
{: #save-the-csv}

### Eigenständige Zeichnung
{: #standalone-drawing}
{: #normal-mode-a-standalone-drawing}

Die Stückliste wird als zusätzliches Blatt **BOM** im Zeichnungsfenster geöffnet. Um eine separate CSV-Datei zu behalten, verwenden Sie in der Symbolleiste der Stückliste **Speichern unter (Save As)**. **Speichern (Save)** ist verfügbar, sobald TinyCAD einen Exportpfad gespeichert hat. Verwenden Sie im lokalen Dateimodus des Browsers **Stückliste herunterladen (Download BOM)**. Wählen Sie **Stückliste schließen (Close BOM)**, um zum Schaltplan zurückzukehren.

![Eigenständiges Stücklistenblatt mit R1 und R2, gruppiert mit einer Menge von zwei, Gesamtkosten von 0.16 und der Stücklisten-Symbolleiste](/v4/Images/bom/standalone-bom.png)

### Projektmodus
{: #project-mode}

Die Stückliste wird als separate, ungespeicherte Registerkarte mit einer **CSV**-Datei neben dem Schaltplan geöffnet. Der Punkt auf der Registerkarte weist auf ungespeicherte Änderungen hin. Verwenden Sie **Speichern (Save)** oder **Alle speichern (Save All)**, um die CSV-Datei im Projekt zu behalten. Schaltplan und CSV-Datei sind separate Dateien. Speichern Sie daher auch den Schaltplan, wenn Sie die Stücklisteneinstellungen beibehalten möchten.

![Projektarbeitsbereich mit einer ungespeicherten Registerkarte „Parts example CSV“ neben dem Quellschaltplan und der in der Tabellenansicht geöffneten Stückliste](/v4/Images/bom/project-bom.png)

#### CSV-Spalten anzeigen und Größe ändern
{: #view-and-resize-csv-columns}

CSV-Dateien werden standardmäßig in der Ansicht **Tabelle** geöffnet. Dabei bleiben die Spaltenüberschriften beim Scrollen sichtbar. Wechseln Sie zu **Text**, um den Inhalt der CSV-Datei zu bearbeiten.

Die Spalten beginnen mit einer inhaltsabhängigen Breite, die auf etwa 250 Pixel begrenzt ist. Ziehen Sie zum Ändern der Größe den rechten Rand einer Spaltenüberschrift, oder fokussieren Sie den Trenner und verwenden Sie die Pfeiltasten Links und Rechts. Ändern Sie bei einer erstellten Projektstückliste die Spaltenbreite, während der Quellschaltplan geöffnet ist, und speichern Sie dann den Schaltplan, damit diese Breiten bei der nächsten Erstellung einer Stückliste daraus wiederverwendet werden.

## Einkaufsinformationen zu einem Symbol hinzufügen
{: #add-purchasing-information-to-a-symbol}

Wählen Sie ein platziertes Symbol aus und öffnen Sie in **Symboleigenschaften (Symbol Properties)** die Option **Attribut hinzufügen (Add Attribute)**. Wählen Sie ein Feld aus dem Menü und geben Sie dann seinen Wert in die Eigenschaftentabelle ein. Jedes Feld ist optional.

| Symbolattribut | Einzugebender Wert |
| --- | --- |
| **Hersteller-Teilenummer** | Die vom Hersteller vergebene Teilenummer. |
| **Einkaufshinweise** | Bestellhinweise, beispielsweise eine Mindestbestellmenge oder ein zulässiger Ersatz. |
| **Lieferant** | Der Lieferant, bei dem Sie bestellen möchten. |
| **SKU** | Die Bestellnummer des Lieferanten. |
| **Preis** | Der Preis für ein Teil, mit einem Dezimalpunkt, z. B. `0.08`. Verwenden Sie im gesamten Entwurf dieselbe Währung. |
| **Weblink** | Ein Link zum Angebot des Lieferanten oder zur Produktseite des Herstellers. |

![Das Menü „Attribut hinzufügen“ in den Symboleigenschaften mit den Optionen „Einkaufshinweise“ und „Hersteller-Teilenummer“](/v4/Images/bom/symbol-attributes.png)

## Gesamtsumme prüfen
{: #check-the-total}

Verfügbare Spalten sind **Referenz**, **Menge**, **Name**, **Lieferant**, **SKU**, **Hersteller-Teilenummer**, **Einkaufshinweise**, **Stückkosten**, **Weblink** und **Gesamtkosten**. **Stückkosten** stammen aus dem Symbolattribut **Preis**. **Gesamtkosten** summiert die Preise aller Teile in der Zeile. Die **Gesamtsumme** am unteren Rand addiert alle verfügbaren Preise, auch die von Teilen, deren Spalte **Stückkosten** ausgeblendet ist. Fehlen Preise, bleiben die entsprechenden Kostenfelder leer.

Prüfen Sie, ob Preise fehlen, und erstellen Sie die Liste erneut, nachdem Sie die Einkaufsfelder aktualisiert haben.

## So gruppiert TinyCAD Teile
{: #how-tinycad-groups-parts}

Separate physische Teile werden in einer Zeile zusammengefasst, wenn ihre Werte in den ausgewählten Detailspalten übereinstimmen. **Referenz**, **Menge** und **Gesamtkosten** werden für die Gruppe berechnet. Zwei identische Widerstände werden beispielsweise als **R1, R2** mit einer Menge von **2** aufgeführt. Haben die Widerstände unterschiedliche Einkaufshinweise, erhält jeder Widerstand eine eigene Zeile, wenn **Einkaufshinweise** angezeigt wird. Wird diese Spalte ausgeblendet, können sie eine Zeile teilen, sofern die anderen ausgewählten Details übereinstimmen.

Bei einem mehrteiligen Symbol zählt TinyCAD das physische Gehäuse nur einmal. Wenn sich **U6A** und **U6B** nur durch ihre Einkaufshinweise unterscheiden, zeigt die Stückliste eine Zeile **U6** an und kennzeichnet die abweichenden Hinweise mit der jeweiligen Einheit, wenn **Einkaufshinweise** ausgewählt ist. Unterscheidet sich ein anderes ausgewähltes Detail, zeigt TinyCAD separate Zeilen in der Reihenfolge der Einheiten an, etwa **U6A** und dann **U6B**. Nur die erste Zeile enthält die Menge und die Kosten.
