---
layout: default
---
# Stücklisten und Designdateien erstellen
{: #generating-parts-lists-and-design-files}

[Überprüfen Sie zuerst die Schaltung](../Checking/). Wählen Sie die Ausgabe entsprechend den Anforderungen des Empfängers aus.

| Empfänger oder Aufgabe | Zu erstellende Ausgabe |
| --- | --- |
| Teile bestellen oder Kosten schätzen | [Eine Stückliste erstellen](../Bill-Of-Materials/). Fügen Sie Felder für Lieferant, Teilenummer und Preis hinzu und speichern Sie anschließend die CSV-Datei. |
| Verbindungen an ein PCB-Tool übertragen | [Referenzen und Packages vorbereiten](../PCB-Preparation/) und anschließend [die Netzliste exportieren](../Generate-Netlist/) – und zwar im Format des Zieltools. |
| Einen externen Simulator ausführen | [Eine SPICE-Netzliste exportieren](../SPICE-output/#inspect-and-export-a-spice-netlist) und die Modellabhängigkeiten überprüfen. |
| Digitale Hardware beschreiben | [Symbole vorbereiten und VHDL generieren](../VHDL-output/). |
| Eine Schaltung in einen Bericht aufnehmen | [Drucken oder als PDF oder SVG exportieren](../Printing/). |

<aside class="manual-ai-callout" markdown="1">

**KI-Assistent · TinyCAD Desktop**

**Bauteile und Preise für Ihre Stückliste suchen**

Wenn die Websuche aktiviert ist, bitten Sie den Assistenten, Lieferantencodes und Stückpreise zu finden. Überprüfen Sie die Treffer, bevor er die Einkaufsfelder ausfüllt.

[Den KI-Assistenten verbinden](../AI-Setup/)
[Bauteile mit Preisen versehen und eine Stückliste erstellen](../AI-Tasks/#research-parts-for-a-bill-of-materials)

</aside>

Um beim Bearbeiten zu prüfen, welche Pins miteinander verbunden sind, verwenden Sie die [Live-Netzlistenansicht](../Netlist-Editor/). Sie können auch [eine Simulation direkt in TinyCAD ausführen](../Simulation/), ohne eine Datei zu exportieren.

Speichern Sie auch die Originalzeichnung. Eine Stückliste oder eine exportierte Netzliste kann die Anordnung Ihres Schaltplans nicht wiederherstellen.
