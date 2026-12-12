---
layout: default
---
# Werte, Referenzen und Attribute ändern
{: #change-values-references-and-attributes}

Wählen Sie ein Bauteil im Schaltplan aus. Änderungen hier gelten für diese Platzierung. Wenn Sie ändern möchten, was Sie künftig in Zeichnungen platzieren können, [bearbeiten Sie das Bibliothekssymbol](../Editing-a-Symbol/).

## Einen Widerstand ändern
{: #change-one-resistor}

1. Wählen Sie den Widerstand aus und suchen Sie **Name** und **Ref** im unteren Bereich **Symbol**.
2. Setzen Sie **Name** auf `10k` und **Ref** auf eine noch nicht verwendete Referenz, z. B. `R3`. Verwenden Sie die Sichtbarkeitsoptionen, um sie anzuzeigen.
3. Heben Sie die Auswahl auf. Prüfen Sie, ob der Text gut lesbar ist, und [suchen Sie nach R3](../Searching-your-Drawing/), um das Bauteil wiederzufinden.

![Ausgewählter Widerstand mit Ref R3, Name 10k, Package und den Kontrollkästchen Show in den Symboleigenschaften](/v4/Images/tasks/resistor.png)

## Symboltext bearbeiten und verschieben
{: #editing-and-moving-symbol-text}

Nach dem Platzieren können Sie das gesamte Symbol durch Ziehen verschieben.

Sie können außerdem Symboltextfelder (z. B. Wert/Name/Referenz) unabhängig voneinander verschieben, indem Sie das Symbol auswählen und jedes Feld an eine passendere Position ziehen.

Sie können den Text bearbeiten, indem Sie darauf klicken.

{% include video-player.html
	src="/v4/Images/video/Video 1.mp4"
	width=284
	height=248
	caption="Videoanleitung zum Bearbeiten und Neupositionieren von Symboltext."
%}

## Symbolattribute in einem Schaltplan
{: #symbol-attributes-in-a-schematic}

Platzierte Symbole enthalten üblicherweise diese wichtigen Attribute:

- **Name/Wert**: um welches Bauteil es sich handelt (z. B. `10k`, `100nF`, Bauteiltyp)
- **Referenz**: eindeutige Kennzeichnung im Blatt/Projekt (z. B. `R1`, `U3`)
- **Package** (optional): Footprint-/Gehäusekennung für nachgelagerte Exportabläufe

[Fehlende Referenzen](../Annotate-Symbols/#fill-in-missing-numbers) in der gesamten Zeichnung ausfüllen oder [den Referenzpinsel](../Annotate-Symbols/#use-the-reference-painter) verwenden, um Bauteile in der Reihenfolge ihrer Auswahl zu nummerieren. Prüfen Sie **Package** bei jedem platzierten Bauteil, bevor Sie einen [PCB-Export](../PCB-Preparation/) durchführen.

Verwenden Sie **Attribut hinzufügen (Add Attribute)** in **Symboleigenschaften (Symbol Properties)**, um Einkaufsfelder wie **Einkaufshinweise (Purchasing Notes)** und **Hersteller-Teilenummer (Manufacturer Part Number)** hinzuzufügen. Der [Leitfaden zur Stückliste](../Bill-Of-Materials/#add-purchasing-information-to-a-symbol) erläutert die verfügbaren Felder und wie sie in die Ausgabe aufgenommen werden.

## Schriftart und Größe von Symbolattributen ändern
{: #change-the-font-and-size-of-symbol-attributes}

Wählen Sie ein oder mehrere Symbole aus und öffnen Sie **Textgröße (Text Size)** unter **Symboleigenschaften (Symbol Properties)**. Legen Sie Schriftart oder Größe für ein sichtbares Attribut wie **Ref**, **Name** oder ein benutzerdefiniertes Attribut fest. **Zurücksetzen (Reset)** stellt die Standardeinstellung der Zeichnung für das Attribut wieder her. Beim Ändern der Schriftart oder Größe bleiben Textinhalt und Position erhalten.

Wählen Sie auf derselben Registerkarte **Standardeinstellungen (Defaults)**, um Schriftart und Größe als Standardwerte für alle Blätter der Zeichnung festzulegen. Vorhandene und neu platzierte Symbole übernehmen diese Einstellungen, sofern sie nicht individuell überschrieben werden.
