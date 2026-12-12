---
layout: default
---
# Komponenten suchen und platzieren
{: #find-and-place-components}

Symbole sind die grundlegenden Bausteine eines TinyCAD-Schaltplans. Sie platzieren Symbole aus Bibliotheken, legen ihre Attribute fest und verbinden anschließend ihre Pins, um einen elektrisch gültigen Entwurf zu erstellen.

Der Bibliotheksauswahldialog auf der linken Seite bietet drei Quellen: **Standard** für mitgelieferte Bibliotheken, **Online** für die Suche auf TinyCAD.net und **My Libraries** für Ihre eigenen Bibliotheksdateien.

## Ein Symbol suchen
{: #find-a-symbol}

### Mit den mitgelieferten Bibliotheken arbeiten
{: #use-the-bundled-libraries}

Wählen Sie **Standard** und anschließend eine Sammlung unter **Choose a standard library**. Durchsuchen Sie die Komponenten oder geben Sie unter **Search libraries...** einen Namen ein, um die ausgewählte Sammlung zu filtern. Sie können zwischen Sammlungen wechseln, ohne bereits in Ihrer Zeichnung platzierte Symbole zu entfernen.

Die [mitgelieferten Bibliotheken](../Bundled-Libraries/) enthalten sowohl modellierte Schaltungskomponenten als auch physische Geräte für Netzwerk-, Embedded-, Audio-, Labor-, Bewegungssteuerungs- und Solaranlagen-Layouts. Sie werden mit TinyCAD sowohl im Browser als auch in der Desktop-App bereitgestellt; weder ein Konto noch ein separater Download oder ein Bibliotheksimport ist erforderlich. Eine Übersicht über Inhalt und Zweck der einzelnen Sammlungen finden Sie im Bibliothekshandbuch.

### Online suchen
{: #search-online}

Wenn die mitgelieferten Sammlungen nicht das enthalten, was Sie benötigen, wählen Sie **Online** und geben Sie unter **Search libraries...** einen Komponentennamen oder eine Teilenummer ein. TinyCAD durchsucht die Symbolsammlung auf TinyCAD.net und zeigt passende Symbole mit Vorschaubildern an. Für die Online-Suche ist eine Internetverbindung erforderlich.

Wählen Sie ein Ergebnis aus, um die Vorschau und Beschreibung anzusehen, und ziehen Sie anschließend die Grafik in Ihre Zeichnung. Sie müssen nicht zuerst eine separate Bibliothek herunterladen. Prüfen Sie, ob Pin-Namen und -Nummern zur vorgesehenen Komponente und zum vorgesehenen Gehäuse passen.

### Wenn Sie das gewünschte Symbol nicht finden
{: #if-you-cannot-find-the-symbol-you-want}

<aside class="manual-ai-callout" markdown="1">

**KI-Assistent · TinyCAD Desktop**

**Komponentensymbol generieren**

Fügen Sie das Datenblatt an und geben Sie das genaue Gehäuse an. Bitten Sie den Assistenten, das Symbol zu zeichnen und seine Pins zu beschriften. Prüfen Sie anschließend die Pinbelegung, bevor Sie die Verbindungen herstellen.

[KI-Assistenten verbinden](../AI-Setup/)
[Ein Symbol aus einem Datenblatt erstellen](../AI-Tasks/#create-a-symbol-from-a-datasheet)

</aside>

Verwenden Sie [Benutzerdefinierte Symbolbibliotheken](../Custom-symbol-libraries/), um eine `.tclib`-Bibliothek zu erstellen oder eine vorhandene zu öffnen. Ihre Bibliotheken sind im Auswahldialog unter **My Libraries** verfügbar.

Sie können ein neues Symbol zeichnen oder eine geeignete vorhandene Vorlage kopieren und anpassen. Informationen zu Grafik, Pins und Eigenschaften finden Sie unter [Ein Symbol bearbeiten](../Editing-a-Symbol/). Sie können außerdem [Symbole aus KiCad importieren](../Importing-Symbols-from-KiCAD/) und in eine benutzerdefinierte Bibliothek übernehmen. Die mitgelieferten Bibliotheken sind schreibgeschützt. Legen Sie Ihre eigenen Definitionen daher in einer benutzerdefinierten Bibliothek ab.

## Das ausgewählte Symbol platzieren
{: #place-the-chosen-symbol}

1. Wählen Sie **Standard**, **Online** oder **My Libraries** und durchsuchen oder durchsuchen Sie anschließend diese Quelle.
2. Wählen Sie ein Ergebnis aus, um die vergrößerte Vorschau und die Beschreibung anzusehen.
3. Ziehen Sie die Grafik des Symbols aus der Liste oder Vorschau in die Zeichnung und positionieren Sie es anschließend auf dem Raster.
4. Drücken Sie **Escape** oder klicken Sie mit der rechten Maustaste, wenn Sie keine weiteren Kopien platzieren möchten.

Das folgende Video zeigt, wie Sie ein Symbol suchen und platzieren. Weitere Informationen zum Durchsuchen und Verwalten des Auswahldialogs finden Sie unter [Symbolbibliotheken verwenden](../Using-Symbol-Libraries/).

{% include video-player.html
	src="/v4/Images/video/Video 6.mp4"
	width=1280
	height=822
	caption="Videoanleitung zum Suchen und Platzieren eines Symbols."
%}

## Ausrichtung beim Platzieren
{: #orientation-while-placing}

Legen Sie beim Platzieren eines Symbols die Ausrichtung über die Dreh- und Spiegelungsschaltflächen in der Symbolleiste fest.

<img src="/v4/Images/media/image5.png" alt="Rotate and flip controls used to change symbol orientation" />

## Symboltext bearbeiten und verschieben
{: #editing-and-moving-symbol-text}

[Eine platzierte Komponente bearbeiten](../Component-properties/), um Felder unabhängig voneinander zu verschieben.

## Symbolattribute in einem Schaltplan
{: #symbol-attributes-in-a-schematic}

[Legen Sie Werte, Referenzkennzeichen und Gehäuseinformationen fest](../Component-properties/#symbol-attributes-in-a-schematic), bevor Sie eine Stückliste erstellen.

## Schriftart und Größe der Symbolattribute ändern
{: #change-the-font-and-size-of-symbol-attributes}

[Einzelne Textgrößen oder Standardwerte ändern](../Component-properties/#change-the-font-and-size-of-symbol-attributes).

## Verwandte Seiten
{: #related-pages}

- [Drähte](../Wires/)
- [Beschriftungen](../Labels/)
- [Keine Verbindungen](../No-Connects/)
- [Ein Symbol bearbeiten](../Editing-a-Symbol/)
