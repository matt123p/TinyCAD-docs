---
layout: default
---
# Eine PCB-Netzliste exportieren
{: #export-a-pcb-netlist}

TinyCAD kann eine Netzlistendatei für das PCB-Layout und andere nachgelagerte Werkzeuge erstellen.

Eine Netzliste ist eine Textbeschreibung von zwei wichtigen Dingen:

- welche Bauteilinstanzen im Entwurf vorhanden sind
- welche Pins in jedem Netz miteinander verbunden sind

TinyCAD liest die elektrische Verbindung aus Ihrer Zeichnung aus und schreibt diese Informationen in das von Ihnen gewählte Ausgabeformat.

## Wozu eine generierte Netzliste dient
{: #what-a-generated-netlist-is-for}

Die generierte Netzliste wird hauptsächlich dazu verwendet, einen fertigen Schaltplan in ein anderes Werkzeug zu übertragen, insbesondere in ein PCB-Layoutprogramm.

Typische Verwendungszwecke sind:

- die Schaltung in ein PCB-Werkzeug zu importieren
- zu prüfen, ob die Verbindungen auf der PCB mit dem Schaltplan übereinstimmen
- Bauteilreferenzen und Netznamen in einem Nur-Text-Format zu überprüfen

TinyCAD erstellt nicht das PCB-Layout für Sie. Es exportiert die Verbindungsdaten, damit ein anderes Werkzeug sie verwenden kann.

## Vor dem Erstellen der Netzliste
{: #before-generating-the-netlist}

[Prüfen Sie Bauteilreferenzen, Footprints und Pinzuordnungen](../PCB-Preparation/) für das Ziel-PCB-Werkzeug.

Der Netzlistenexport setzt voraus, dass der Schaltplan elektrisch so verbunden ist, wie TinyCAD es erwartet. Es empfiehlt sich, zuerst eine [Design Rule Check](../Design-Rules-Check/) auszuführen.

## Das Attribut `Package`
{: #the-package-attribute}

Für den PCB-Export benötigen viele Zielwerkzeuge für jedes Bauteil den Namen eines Footprints oder Gehäuses.

In TinyCAD wird dieser normalerweise als Symbolattribut mit dem Namen `Package` gespeichert.

Beim Export der Netzliste schreibt TinyCAD dieses Attribut in die Ausgabe, damit das PCB-Programm das Schaltplansymbol dem richtigen Footprint zuordnen kann.

Dasselbe Symbol kann in verschiedenen Teilen eines Entwurfs unterschiedliche Gehäusewerte verwenden. Prüfen Sie daher das Attribut am platzierten Bauteil und nicht nur den Bibliotheksstandardwert.

## So erstellen Sie die Netzliste
{: #how-to-generate-the-netlist}

1. Öffnen Sie den Entwurf, den Sie exportieren möchten.
2. Wählen Sie in Desktop **Tools → Generate Netlist** oder in der Browsersymbolleiste **File → Generate → Generate Netlist**.
3. Wählen Sie das für Ihr Zielwerkzeug erforderliche Ausgabeformat.
4. Verwenden Sie **Save As**, um in Desktop den Dateinamen und Speicherort unter Desktop, Workspace oder verbundenem Cloud-Speicher auszuwählen. Im lokalen Dateimodus des Browsers wählen Sie **Download**.

## Formate im Dialogfeld „Generate Netlist“
{: #formats-in-the-generate-netlist-dialog}

Das Dialogfeld bietet derzeit die folgenden Formate:

- `PADS-PCB`
- `PADS-PCB-WITH-VALUE`
- `Eagle SCR`
- `Protel`
- `gEDA PCB`

## Bedeutung der Formate
{: #what-the-formats-mean}

### PADS-PCB
{: #pads-pcb}

Erstellt eine Netzlistendatei im PADS-Stil.

### PADS-PCB-WITH-VALUE
{: #pads-pcb-with-value}

Erstellt eine Netzlistendatei im PADS-Stil und fügt außerdem, sofern verfügbar, den Bauteilwert ein.

### Eagle SCR
{: #eagle-scr}

Erstellt eine Eagle-Skriptdatei.

### Protel
{: #protel}

Erstellt eine Netzlistendatei im Protel-Stil.

### gEDA PCB
{: #geda-pcb}

Erstellt eine gEDA-PCB-Netzlistendatei.

## SPICE und VHDL
{: #spice-and-vhdl}

SPICE- und VHDL-Exporte werden getrennt vom Hauptdialog `Generate Netlist` verarbeitet.

Verwenden Sie bei Bedarf folgende Befehle:

- [Generate Spice NetList](../SPICE-output/#inspect-and-export-a-spice-netlist)
- [Create VHDL File](../VHDL-output/)

Diese Befehle erzeugen weiterhin zunächst die Netzdaten, verwenden jedoch eigene, dafür vorgesehene Exportfunktionen.

## Welcher Dateiname verwendet wird
{: #what-file-name-is-used}

TinyCAD verwendet den Namen der aktuellen Zeichnung und ändert die Dateierweiterung passend zum Exportformat.

Beispiele:

- `.net`
- `.scr`
- `.cir`
- `.vhdl`

## Was nach dem Export zu prüfen ist
{: #what-to-check-after-export}

Da Netzlisten Textdateien sind, lassen sie sich einfach in einem Texteditor prüfen.

Überprüfen Sie mindestens die folgenden Punkte:

- Bauteilreferenzen sind vorhanden und eindeutig
- die erwarteten Netznamen sind in der Datei enthalten
- erforderliche Gehäuse- oder Footprint-Werte sind vorhanden
- es fehlen offensichtlich keine Bauteile oder Verbindungen

Wenn das Ergebnis fehlerhaft aussieht, liegt die Ursache meist in den Schaltplandaten und nicht im Exportschritt selbst.

## Häufige Ursachen für fehlerhafte Netzlisten
{: #common-causes-of-incorrect-netlists}

- statt einer Leitung wurde eine Zeichnungslinie verwendet
- eine Leitung endet nahe an einem Pin, ist aber nicht tatsächlich daran eingerastet
- einem Bauteil fehlt eine Referenz
- ein erforderliches Attribut `Package` fehlt oder ist uneinheitlich
- Bezeichnungen, die verbunden sein sollten, stimmen nicht exakt überein

## Verwandte Seiten
{: #related-pages}

- [Netlist Editor](../Netlist-Editor/)
- [Design Rules Check](../Design-Rules-Check/)
- [SPICE output](../SPICE-output/)
