---
layout: default
---
# Eine Zeichnung für das PCB-Layout vorbereiten
{: #prepare-a-drawing-for-pcb-layout}

Fragen Sie, welches Netzlistenformat und welche Footprint-Namen das PCB-Programm erwartet, in das die Daten importiert werden. TinyCAD exportiert Bauteil- und Verbindungsdaten. Die Platzierung der Bauteile und das Verlegen der Leiterbahnen erfolgen im PCB-Programm.

## Schaltplan überprüfen
{: #check-the-schematic}

1. Speichern Sie die Zeichnung. Öffnen Sie in einem [hierarchischen Projekt](../Hierarchical-Designs/) das übergeordnete Dokument und beheben Sie alle Verweise auf fehlende untergeordnete Dokumente.
2. [Referenzkennzeichen zuweisen](../Annotate-Symbols/). Achten Sie auf Fragezeichen und doppelte Kennzeichen über alle Blätter hinweg. Behalten Sie bei Überarbeitungen eines Designs vorhandene Referenzkennzeichen auf der Leiterplatte bei.
3. [Wählen Sie jedes platzierte Bauteil aus](../Component-properties/) und überprüfen Sie, ob sein Feld **Package** zur Footprint-Bibliothek des Zielprogramms passt. Vergleichen Sie die physischen Pinnummern mit den Pads des Footprints, einschließlich ausgeblendeter Versorgungspins und Einheiten mit mehreren Bauteilen.
4. [Netze überprüfen](../Netlist-Editor/). Verfolgen Sie Versorgungen, Steckverbinder und Signale, die Blattgrenzen überschreiten. Führen Sie in Desktop die [Designregelprüfung (Design Rules Check) aus](../Design-Rules-Check/) und überprüfen Sie alle Ergebnisse.
5. [PCB-Netzliste erstellen](../Generate-Netlist/). Wählen Sie ein unterstütztes Format, das vom Zielprogramm akzeptiert wird.

## Übertragung überprüfen
{: #verify-the-transfer}

Öffnen Sie den Export in einem Texteditor. Wählen Sie ein bekanntes Signal aus und vergleichen Sie die Bauteil- und Pinpaare mit TinyCAD. Im Beispiel des Spannungsteilers sollte **OUT** die Pins **R1.2** und **R2.1** verbinden.

<details markdown="1">
<summary>Einen platzierten Widerstand mit seinem PADS-PCB-Export vergleichen</summary>

Wählen Sie R1 aus. Das Feld **Package** enthält in diesem Beispiel `R_0805_2012Metric`. Verwenden Sie den Footprint-Namen, den Ihre eigene PCB-Bibliothek erfordert.

![R1 im Schaltplan ausgewählt, mit Package auf R_0805_2012Metric gesetzt](/v4/Images/tasks/package.png)

Suchen Sie R1 im Abschnitt `*PART*` der exportierten Datei. Der daneben angezeigte Name sollte genau mit dem Feld Package übereinstimmen.

![Der PADS-PCB-Export ordnet R1 dem Footprint R_0805_2012Metric zu](/v4/Images/tasks/pads.png)

</details>

Überprüfen Sie nach dem Import fehlende Footprints und nicht zugeordnete Pads. Vergleichen Sie die physischen Bauteile mit der [Stückliste](../Bill-Of-Materials/). Falls eine Verbindung fehlt, [korrigieren Sie sie in der Zeichnung](../Connection-problems/) und erstellen Sie die Datei erneut, damit die Korrektur auch in künftigen Exporten enthalten ist.
