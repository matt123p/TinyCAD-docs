---
layout: default
---
# Symbole
{: #symbols}

<aside class="manual-ai-callout" markdown="1">

[Symbol mit KI erstellen](../AI-Assistant/#create-a-symbol-from-a-datasheet)

Bitten Sie den TinyCAD-Assistenten, ein bearbeitbares Symbol für ein bestimmtes Bauteil und Gehäuse zu erstellen und zu platzieren. Laden Sie ein Datenblatt hoch oder verwenden Sie eine ChatGPT-Verbindung mit Webzugriff, um nach dem Datenblatt des Herstellers suchen zu lassen. Prüfen Sie die Pinbelegung, bevor Sie das Symbol verdrahten.

</aside>

Symbole sind die grundlegenden Bausteine eines TinyCAD-Schaltplans. Sie platzieren Symbole aus Bibliotheken, legen ihre Attribute fest und verbinden dann ihre Pins, um einen elektrisch gültigen Entwurf zu erstellen.

Der Bibliotheksauswahldialog auf der linken Seite bietet drei Quellen: **Standard** für mitgelieferte Bibliotheken, **Online** für die Suche auf TinyCAD.net und **My Libraries** für Ihre eigenen Bibliotheksdateien.

## Ein Symbol suchen
{: #find-a-symbol}

### Mitgelieferte Bibliotheken verwenden
{: #use-the-bundled-libraries}

Wählen Sie **Standard** und anschließend eine Sammlung unter **Choose a standard library**. Durchsuchen Sie die Bauteile oder geben Sie einen Namen in **Search libraries...** ein, um die ausgewählte Sammlung zu filtern. Sie können zwischen Sammlungen wechseln, ohne bereits in Ihrer Zeichnung platzierte Symbole zu entfernen.

Die [mitgelieferten Bibliotheken](../Bundled-Libraries/) enthalten modellierte Schaltungsbauteile sowie physische Geräte für Netzwerk-, Embedded-, Audio-, Labor-, Bewegungssteuerungs- und Solaranlagenpläne. Sie werden mit TinyCAD sowohl im Browser als auch in der Desktop App bereitgestellt; ein Konto, ein separater Download oder ein Bibliotheksimport ist nicht erforderlich. Im Bibliotheksleitfaden finden Sie Informationen zu Inhalt und Zweck der einzelnen Sammlungen.

### Online suchen
{: #search-online}

Wenn die mitgelieferten Sammlungen nicht das enthalten, was Sie benötigen, wählen Sie **Online** und geben Sie in **Search libraries...** einen Bauteilnamen oder eine Teilenummer ein. TinyCAD durchsucht die Symbolsammlung auf TinyCAD.net und zeigt passende Symbole mit Grafikvorschau an. Für die Online-Suche ist eine Internetverbindung erforderlich.

Wählen Sie ein Ergebnis aus, um dessen Vorschau und Beschreibung anzusehen, und ziehen Sie dann die Grafik in Ihre Zeichnung. Sie müssen zuvor keine separate Bibliothek herunterladen. Prüfen Sie, ob die Pinnamen und -nummern zum Bauteil und Gehäuse passen, das Sie verwenden möchten.

### Wenn Sie das gewünschte Symbol nicht finden
{: #if-you-cannot-find-the-symbol-you-want}

Verwenden Sie [Benutzerdefinierte Symbolbibliotheken](../Custom-symbol-libraries/), um eine `.tclib`-Bibliothek zu erstellen oder eine vorhandene zu öffnen. Ihre Bibliotheken sind über **My Libraries** im Auswahldialog verfügbar.

Sie können ein neues Symbol zeichnen oder eine Kopie eines geeigneten vorhandenen Symbols anpassen. Informationen zu Grafiken, Pins und Eigenschaften finden Sie unter [Ein Symbol bearbeiten](../Editing-a-Symbol/). Sie können auch [Symbole aus KiCad importieren](../Importing-Symbols-from-KiCAD/) und in eine benutzerdefinierte Bibliothek übernehmen. Mitgelieferte Bibliotheken sind schreibgeschützt. Speichern Sie daher Ihre eigenen Definitionen in einer benutzerdefinierten Bibliothek.

## Das ausgewählte Symbol platzieren
{: #place-the-chosen-symbol}

1. Wählen Sie **Standard**, **Online** oder **My Libraries** und durchsuchen oder durchsuchen Sie die entsprechende Quelle.
2. Wählen Sie ein Ergebnis aus, um dessen größere Vorschau und Beschreibung anzusehen.
3. Ziehen Sie die Grafik des Symbols aus der Liste oder Vorschau in die Zeichnung und positionieren Sie es anschließend am Raster.
4. Drücken Sie **Escape** oder klicken Sie mit der rechten Maustaste, wenn Sie mit dem Platzieren von Kopien fertig sind.

Das folgende Video zeigt, wie Sie ein Symbol suchen und platzieren. Weitere Informationen zum Durchsuchen und Verwalten des Auswahldialogs finden Sie unter [Symbolbibliotheken verwenden](../Using-Symbol-Libraries/).

{% include video-player.html
	src="/v4/Images/video/Video 6.mp4"
	width=1280
	height=822
	caption="Videoanleitung zum Suchen und Platzieren eines Symbols."
%}



## Ausrichtung beim Platzieren
{: #orientation-while-placing}

Legen Sie beim Platzieren eines Symbols die Ausrichtung über die Schaltflächen zum Drehen und Spiegeln in der Symbolleiste fest.

<img src="/v4/Images/media/image5.png" alt="Rotate and flip controls used to change symbol orientation" />


## Symboltext bearbeiten und verschieben
{: #editing-and-moving-symbol-text}

Nach dem Platzieren können Sie das gesamte Symbol verschieben, indem Sie es ziehen.

Sie können außerdem Textfelder des Symbols (zum Beispiel Wert, Name oder Referenz) unabhängig voneinander verschieben, indem Sie das Symbol auswählen und die einzelnen Felder an eine geeignete Stelle ziehen.

Sie können den Text bearbeiten, indem Sie darauf klicken.

{% include video-player.html
	src="/v4/Images/video/Video 1.mp4"
	width=284
	height=248
	caption="Videoanleitung zum Bearbeiten und Neupositionieren von Symboltext."
%}

## Symbolattribute im Schaltplan
{: #symbol-attributes-in-a-schematic}

Platzierte Symbole enthalten üblicherweise die folgenden wichtigen Attribute:

- **Name/Value**: Bezeichnung des Bauteils (zum Beispiel `10k`, `100nF`, Bauteiltyp)
- **Reference**: eindeutige Kennzeichnung im Blatt/Projekt (zum Beispiel `R1`, `U3`)
- **Package** (optional): Footprint-/Gehäusekennung für nachgelagerte Exportabläufe

Referenzfelder müssen eindeutig bleiben. Bei Bedarf können TinyCAD-Werkzeuge Referenzen automatisch generieren oder neu annotieren.

Verwenden Sie **Add Attribute** in **Symbol Properties**, um Felder für den Einkauf hinzuzufügen, beispielsweise **Purchasing Notes** und **Manufacturer Part Number**. Im [Leitfaden zur Stückliste](../Bill-Of-Materials/#add-purchasing-information-to-a-symbol) werden die verfügbaren Felder und ihre Einbindung in die Ausgabe erläutert.

## Schriftart und Größe von Symbolattributen ändern
{: #change-the-font-and-size-of-symbol-attributes}

Wählen Sie ein oder mehrere Symbole aus und öffnen Sie **Text Size** in **Symbol Properties**. Legen Sie die Schriftart oder Größe für ein sichtbares Attribut wie **Ref**, **Name** oder ein benutzerdefiniertes Attribut fest. **Reset** setzt das Attribut auf den Standardwert der Zeichnung zurück. Beim Ändern der Schriftart oder Größe bleiben Textinhalt und Position erhalten.

Wählen Sie auf derselben Registerkarte **Defaults**, um Schriftart und Größe als Standardwerte für alle Blätter der Zeichnung festzulegen. Vorhandene und neu platzierte Symbole übernehmen diese Einstellungen, sofern sie keine individuelle Überschreibung haben.

## Verwandte Seiten
{: #related-pages}

- [Drähte](../Wires/)
- [Beschriftungen](../Labels/)
- [Keine Verbindungen](../No-Connects/)
- [Ein Symbol bearbeiten](../Editing-a-Symbol/)

- Zurück zu [Zeichnen](../User-guide/)
- Zurück zu [v4-Inhaltsverzeichnis](../CONTENTS/)
