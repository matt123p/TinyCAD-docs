---
layout: default
---
# Netzliste erzeugen
{: #generate-netlist}

TinyCAD kann eine Netzlistendatei zur Verwendung beim PCB-Layout und in anderen nachgelagerten Werkzeugen erzeugen.

Eine Netzliste ist eine Textbeschreibung zweier Hauptaspekte:

- welche Komponenteninstanzen im Entwurf enthalten sind
- welche Pins auf jedem Netz miteinander verbunden sind

TinyCAD liest die elektrische Verbindung aus Ihrer Zeichnung und schreibt diese Informationen im von Ihnen gewählten Ausgabeformat.

## Wozu eine erzeugte Netzliste dient
{: #what-a-generated-netlist-is-for}

Die erzeugte Netzliste wird hauptsächlich verwendet, um einen fertigen Schaltplan in ein anderes Werkzeug zu übertragen, insbesondere in ein PCB-Layoutprogramm.

Typische Anwendungen sind:

- Importieren der Schaltung in ein PCB-Werkzeug
- Prüfen, ob die Verbindungen im PCB mit dem Schaltplan übereinstimmen
- Überprüfen von Bauteilbezeichnungen und Netznamen in einem Klartextformat

TinyCAD übernimmt nicht das Platzieren der Bauteile auf der PCB. Es exportiert die Verbindungsdaten, damit ein anderes Werkzeug sie verwenden kann.

## Vor dem Erzeugen der Netzliste
{: #before-generating-the-netlist}

Der Netzlistenexport setzt voraus, dass der Schaltplan elektrisch so verbunden ist, wie TinyCAD es erwartet. Es empfiehlt sich, zuvor die [Design Rules Check](../Design-Rules-Check/) auszuführen.

## Das Attribut `Package`
{: #the-package-attribute}

Für den PCB-Export benötigen viele Zielwerkzeuge für jedes Bauteil einen Footprint- oder Gehäusenamen.

In TinyCAD wird dieser üblicherweise in einem Symbolattribut namens `Package` gespeichert.

Beim Export der Netzliste schreibt TinyCAD dieses Attribut in die Ausgabe, sodass das PCB-Programm das Schaltplansymbol dem passenden Footprint zuordnen kann.

Dasselbe Symbol kann in verschiedenen Teilen eines Entwurfs unterschiedliche Gehäusewerte verwenden. Prüfen Sie daher das Attribut am platzierten Bauteil und nicht nur den Standardwert in der Bibliothek.

## So erzeugen Sie die Netzliste
{: #how-to-generate-the-netlist}

1. Öffnen Sie den Entwurf, den Sie exportieren möchten.
2. Wählen Sie **Tools → Generate Netlist** in der Desktop-Version oder **File → Generate → Generate Netlist** in der Browser-Symbolleiste.
3. Wählen Sie das vom Zielwerkzeug benötigte Ausgabeformat.
4. Wählen Sie mit **Save As** in der Desktop-Version einen Dateinamen und Speicherort auf dem Desktop, im Workspace oder im verbundenen Cloud-Speicher. Im lokalen Dateimodus des Browsers wählen Sie **Download**.


## Formate im Dialogfeld „Netzliste erzeugen“
{: #formats-in-the-generate-netlist-dialog}

Das Dialogfeld bietet derzeit folgende Formate:

- `PADS-PCB`
- `PADS-PCB-WITH-VALUE`
- `Eagle SCR`
- `Protel`
- `gEDA PCB`

## Bedeutung der Formate
{: #what-the-formats-mean}

### PADS-PCB
{: #pads-pcb}

Erzeugt eine Netzlistendatei im PADS-Format.

### PADS-PCB-WITH-VALUE
{: #pads-pcb-with-value}

Erzeugt eine Netzlistendatei im PADS-Format und nimmt, sofern verfügbar, auch den Bauteilwert auf.

### Eagle SCR
{: #eagle-scr}

Erzeugt eine Eagle-Skriptdatei.

### Protel
{: #protel}

Erzeugt eine Netzlistendatei im Protel-Format.

### gEDA PCB
{: #geda-pcb}

Erzeugt eine gEDA-PCB-Netzlistendatei.

## SPICE und VHDL
{: #spice-and-vhdl}

SPICE- und VHDL-Exporte werden separat vom Hauptdialog `Generate Netlist` behandelt.

Verwenden Sie dafür bei Bedarf:

- `Generate Spice NetList`
- `Create VHDL File`

Diese Befehle erzeugen weiterhin zuerst die Netzdaten, verwenden dafür jedoch eigene, speziell dafür vorgesehene Exportfunktionen.

## Verwendeter Dateiname
{: #what-file-name-is-used}

TinyCAD verwendet den Namen der aktuellen Zeichnung und ändert die Dateierweiterung passend zum Exportformat.

Beispiele:

- `.net`
- `.scr`
- `.cir`
- `.vhdl`


## Was nach dem Export zu prüfen ist
{: #what-to-check-after-export}

Da Netzlisten Textdateien sind, lassen sie sich leicht in einem Texteditor prüfen.

Überprüfen Sie mindestens folgende Punkte:

- Bauteilbezeichnungen sind vorhanden und eindeutig
- erwartete Netznamen erscheinen in der Datei
- erforderliche Gehäuse- oder Footprint-Werte sind vorhanden
- es fehlen offensichtlich keine Bauteile oder Verbindungen

Wenn das Ergebnis falsch aussieht, liegt die Ursache üblicherweise in den Schaltplandaten und nicht im Exportschritt selbst.

## Häufige Ursachen für fehlerhafte Netzlisten
{: #common-causes-of-incorrect-netlists}

- Es wurde eine Zeichnungslinie statt eines Drahts verwendet.
- Ein Draht endet nahe an einem Pin, ist aber nicht tatsächlich mit ihm verbunden.
- Ein Bauteil hat keine Bezeichnung.
- Ein erforderliches Attribut `Package` fehlt oder ist uneinheitlich.
- Bezeichnungen, die verbunden sein sollten, stimmen nicht exakt überein.

## Verwandte Seiten
{: #related-pages}

- [Netzlisten-Editor](../Netlist-Editor/)
- [Design Rules Check](../Design-Rules-Check/)
- [SPICE-Ausgabe](../SPICE-output/)

- Zurück zu [Erweitert](../Advanced/)
- Zurück zu [Inhalt von v4](../CONTENTS/)
