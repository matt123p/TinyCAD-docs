---
layout: default
---
# Symbole erstellen und verwalten
{: #creating-and-managing-symbols}

Um den Wert nur eines Widerstands zu ändern, [bearbeiten Sie die platzierte Komponente](../Component-properties/). Wenn Sie in späteren Zeichnungen andere Grafiken, Pins oder Standardattribute wiederverwenden möchten, bearbeiten Sie eine Bibliothek.

## Woher bekomme ich ein Symbol?
{: #where-can-i-get-a-symbol}

- [Wählen Sie eine Bibliothek](../Using-Symbol-Libraries/) oder [durchsuchen Sie die bereitgestellten Sammlungen](../Bundled-Libraries/). Wenn Sie das Bauteil finden, [platzieren Sie es in Ihrer Zeichnung](../Symbols/).
- Sie haben bereits eine Datei? [Öffnen Sie eine TinyCAD-Bibliothek](../Custom-symbol-libraries/) oder [importieren Sie ein KiCad-Symbol](../Importing-Symbols-from-KiCAD/). Wählen Sie eine Bibliothek als Importziel für die Wiederverwendung aus.
- Arbeiten Sie mit einem Datenblatt? [Erstellen Sie ein Symbol](../Editing-a-Symbol/), [definieren Sie seine Pins](../Symbol-pins/) und, falls mehrere Gatter ein Gehäuse gemeinsam nutzen, [definieren Sie die Bauteile](../Multi-part-symbols/).

<aside class="manual-ai-callout" markdown="1">

**KI-Assistent · TinyCAD Desktop**

**Ein Bauteilsymbol generieren**

Fügen Sie das Datenblatt bei und geben Sie das genaue Gehäuse an. Bitten Sie den Assistenten, das Symbol zu zeichnen und seine Pins zu beschriften. Überprüfen Sie anschließend die Pinbelegung, bevor Sie die Verdrahtung vornehmen.

[KI-Assistenten verbinden](../AI-Setup/)
[Ein Symbol aus einem Datenblatt erstellen](../AI-Tasks/#create-a-symbol-from-a-datasheet)

</aside>

## Halten Sie Ihre Bibliothek verfügbar
{: #keep-your-library-available}

[Erstellen Sie eine benutzerdefinierte Bibliothek](../Custom-symbol-libraries/) und speichern Sie Ihre Arbeit. Platzieren Sie eine Testkopie in einer Zeichnung und vergleichen Sie ihre Pinnummern mit dem Gehäuseplan des Herstellers. Für die Simulation [prüfen Sie die Modellzuordnung](../Bundled-SPICE-Models/).

In Desktop können Sie [Ihre Bibliotheksliste in Ordnern organisieren](../Library-Folders/). Um die eigentliche Bibliothek zusammen mit einem Entwurf weiterzugeben, [fügen Sie ihre Datei zum Projekt hinzu](../Projects/#project-libraries) und [geben Sie den Ordner frei](../Share-projects/).
