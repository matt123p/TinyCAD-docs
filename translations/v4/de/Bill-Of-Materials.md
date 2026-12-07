---
layout: default
---
# Stückliste
{: #bill-of-materials}

<aside class="manual-ai-callout" markdown="1">

[Stücklistenattribute mit AI ausfüllen](../AI-Assistant/#attach-datasheets-and-circuit-images)

Stelle bei einer ChatGPT-Verbindung mit Webzugriff den TinyCAD-Assistenten so ein, dass er Bauteile recherchiert und die Stücklistenattribute in deinem geöffneten Schaltplan aktualisiert. Nenne die Website deines bevorzugten Händlers, damit er dort nach Artikelnummern, Stückpreisen und Produktlinks suchen kann.

</aside>

Die Stückliste (BOM) führt die Bauteile in einem Schaltplan auf, fasst gleiche Bauteile zusammen und summiert die von dir eingegebenen Preise. Im [Projektmodus](../Projects/) enthält eine aus einem übergeordneten Schaltplan erstellte Stückliste auch Bauteile aus den damit verknüpften Zeichnungen.

## Einkaufsinformationen zu einem Symbol hinzufügen
{: #add-purchasing-information-to-a-symbol}

Wähle ein platziertes Symbol aus und öffne **Attribut hinzufügen** in **Symboleigenschaften**. Wähle im Menü ein Feld aus und gib dann seinen Wert in der Eigenschaftentabelle ein. Jedes Feld ist optional.

| Symbolattribut | Einzugebender Wert |
| --- | --- |
| **Hersteller-Teilenummer** | Die vom Hersteller vergebene Teilenummer. |
| **Einkaufshinweise** | Bestellhinweise, beispielsweise eine Mindestbestellmenge oder ein zulässiger Ersatz. |
| **Händler** | Der Lieferant, bei dem du bestellen möchtest. |
| **Artikelnummer** | Der Bestellcode des Lieferanten. |
| **Preis** | Der Preis für ein Bauteil, mit Dezimalpunkt, zum Beispiel `0.08`. Verwende im gesamten Entwurf dieselbe Währung. |
| **Weblink** | Ein Link zum Angebot des Lieferanten oder zur Produktseite des Herstellers. |

![Das Menü „Attribut hinzufügen“ in den Symboleigenschaften mit den Einträgen „Einkaufshinweise“ und „Hersteller-Teilenummer“](/v4/Images/bom/symbol-attributes.png)

## Spalten auswählen und Stückliste erstellen
{: #choose-columns-and-generate-the-bom}

1. Wähle in TinyCAD Desktop im Anwendungsmenü **Werkzeuge → Stückliste**. Wähle in TinyCAD Web oder Workspace in der Editor-Symbolleiste **Datei → Stückliste**.
2. Verwende unter **Stücklistenspalten auswählen** die Option **Spalte hinzufügen**, um ein Feld aufzunehmen. Ziehe eine Zeile am Griff links, um die Ausgabereihenfolge zu ändern. Du kannst auch die Aufwärts- und Abwärtspfeile verwenden. Zeige auf eine Zeile oder wähle sie aus, damit die Pfeile und die Schaltfläche mit dem Papierkorbsymbol angezeigt werden, mit der sich die Spalte entfernen lässt.
3. Wähle **Stückliste erstellen**. Speichere den Schaltplan, damit Spaltenauswahl und Reihenfolge in seiner `.dsn`- oder `.dzn`-Datei gespeichert bleiben.

![Dialog „Stücklistenspalten auswählen“ mit ausgewählter Zeile „Hersteller-Teilenummer“ und sichtbaren Schaltflächen zum Verschieben und Entfernen](/v4/Images/bom/bom-columns.png)

Verfügbare Spalten sind **Referenz**, **Anzahl**, **Name**, **Händler**, **Artikelnummer**, **Hersteller-Teilenummer**, **Einkaufshinweise**, **Stückpreis**, **Weblink** und **Gesamtpreis**. **Stückpreis** stammt aus dem Symbolattribut **Preis**. **Gesamtpreis** summiert die Preise aller Bauteile in der Zeile. Die **Gesamtsumme** unten addiert alle verfügbaren Preise, einschließlich der Preise von Bauteilen, deren Spalte **Stückpreis** ausgeblendet ist. Bei fehlenden Preisen bleiben die entsprechenden Preiszellen leer.

### So fasst TinyCAD Bauteile zusammen
{: #how-tinycad-groups-parts}

Separate physische Bauteile werden in einer Zeile zusammengefasst, wenn ihre Werte in den ausgewählten Detailspalten übereinstimmen. **Referenz**, **Anzahl** und **Gesamtpreis** werden für die Gruppe berechnet. Zwei gleiche Widerstände werden beispielsweise als **R1, R2** mit einer Anzahl von **2** aufgeführt. Haben die Widerstände unterschiedliche Einkaufshinweise, erhält jeder Widerstand eine eigene Zeile, wenn **Einkaufshinweise** angezeigt wird. Wird diese Spalte ausgeblendet, können sie eine Zeile teilen, sofern die übrigen ausgewählten Details übereinstimmen.

Bei einem mehrteiligen Symbol zählt TinyCAD das physische Bauteilgehäuse nur einmal. Unterscheiden sich **U6A** und **U6B** nur durch die Einkaufshinweise, zeigt die Stückliste eine Zeile **U6** an und kennzeichnet bei ausgewähltem **Einkaufshinweise** die abweichenden Hinweise mit der jeweiligen Einheit. Unterscheidet sich ein weiteres ausgewähltes Detail, zeigt TinyCAD separate Zeilen in der Reihenfolge der Einheiten an, zum Beispiel zuerst **U6A**, dann **U6B**. Nur die erste Zeile enthält die Anzahl und den Preis.

## Normalmodus (eine eigenständige Zeichnung)
{: #normal-mode-a-standalone-drawing}

Die Stückliste wird als zusätzliches Blatt **BOM** im Zeichnungsfenster geöffnet. Um eine separate CSV-Datei zu speichern, verwende **Speichern unter** in der BOM-Symbolleiste. **Speichern** ist verfügbar, sobald TinyCAD einen Exportpfad gespeichert hat. Verwende im lokalen Dateimodus des Browsers **BOM herunterladen**. Wähle **BOM schließen**, um zum Schaltplan zurückzukehren.

![Eigenständiges BOM-Blatt mit R1 und R2, zusammengefasst zu einer Anzahl von zwei, einem Gesamtpreis von 0.16 und der BOM-Symbolleiste](/v4/Images/bom/standalone-bom.png)

## Projektmodus
{: #project-mode}

Die Stückliste wird als separate, ungespeicherte Registerkarte mit einer **CSV**-Datei neben dem Schaltplan geöffnet. Der Punkt auf der Registerkarte zeigt ungespeicherte Änderungen an. Verwende **Speichern** oder **Alle speichern**, um die CSV-Datei im Projekt zu speichern. Schaltplan und CSV-Datei sind separate Dateien. Speichere daher auch den Schaltplan, wenn du die Stücklisteneinstellungen beibehalten möchtest.

![Projektarbeitsbereich mit einer ungespeicherten CSV-Registerkarte „Parts example“ neben dem Quellschaltplan und der in der Tabellenansicht geöffneten Stückliste](/v4/Images/bom/project-bom.png)

### CSV-Spalten anzeigen und ihre Größe ändern
{: #view-and-resize-csv-columns}

CSV-Dateien werden standardmäßig in der Ansicht **Tabelle** geöffnet. Dabei bleiben die Spaltenüberschriften beim Scrollen sichtbar. Wechsle zu **Text**, um den Inhalt der CSV-Datei zu bearbeiten.

Die Spaltenbreite richtet sich zunächst nach dem Inhalt und ist auf etwa 250 Pixel begrenzt. Ziehe zum Ändern der Breite den rechten Rand einer Spaltenüberschrift, oder fokussiere die Trennlinie und verwende die Pfeiltasten Links und Rechts. Ändere bei einer erstellten Projektstückliste die Spaltenbreite, während der Quellschaltplan geöffnet ist, und speichere anschließend den Schaltplan, damit die Breiten beim nächsten Erstellen einer Stückliste daraus wiederverwendet werden.

- Zurück zu [Zeichnung](../User-guide/)
- Zurück zu [v4-Inhaltsverzeichnis](../CONTENTS/)
