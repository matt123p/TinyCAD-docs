---
layout: default
---
# Fehlende oder unerwartete Verbindungen beheben
{: #fix-missing-or-unexpected-connections}

Wählen Sie zwei Pins aus, die verbunden sein sollten. [Öffnen Sie die Netzlistenansicht](../Netlist-Editor/), suchen Sie nach der Referenz des ersten Bauteils und finden Sie dessen Pin unter **Symbole**. Bewegen Sie den Mauszeiger über diese Zeile. Reicht die Hervorhebung bis zum zweiten Pin?

## Ein Pin oder eine Leitung fehlt
{: #a-pin-or-wire-is-missing}

| Was Sie sehen | Was Sie versuchen können |
| --- | --- |
| Eine Linie reicht bis zu einem Pin, aber der Pin fehlt im Netz | Vergrößern Sie die Ansicht. Zeichnen Sie das letzte Segment mit [Leitung](../Wires/) neu und warten Sie, bis die Fangmarkierung am Pin erscheint. Grafische Linien übertragen keine Signale. |
| Ein Abzweig endet nahe an einer Leitung | Prüfen Sie den Verbindungspunkt und den [Rasterabstand](../Snap-to-Grid/). Verbinden Sie den Abzweig erneut am vorgesehenen Punkt. |
| Zwei benannte Signale bleiben getrennt | Prüfen Sie die Schreibweise und den Anschluss beider [Beschriftungen](../Labels/). Reiner Text hat keine elektrische Wirkung. |
| Ein Bus scheint durchgehend zu sein, aber ein Signal fehlt | Prüfen Sie die einzelnen beschrifteten Leitungen an beiden [Buseinträgen](../Buses/). Ein Busname bezeichnet die Gruppe. |
| Eine Versorgung fehlt | Prüfen Sie den [Versorgungsnamen und die ausgeblendeten Pins](../Power-symbols/). Prüfen Sie bei SPICE auch [Knoten 0](../Simulation/#ground-connections-and-models). |
| Ein Block zeigt ein Fragezeichen oder einen fehlenden Anschluss | [Reparieren Sie die Verknüpfung zum untergeordneten Blatt](../Hierarchical-Designs/#update-symbols-and-repair-links), gleichen Sie die Pinnamen mit den Beschriftungen des untergeordneten Blatts ab und laden Sie das Symbol neu. |

## Nicht zusammengehörige Pins teilen sich ein Netz
{: #unrelated-pins-share-a-net}

1. Bewegen Sie den Mauszeiger über das Netz und suchen Sie nach einer Leitung, die an einer anderen Leitung oder einem anderen Pin endet. Verschieben Sie die unbeabsichtigte Verbindung oder verlegen Sie sie neu.
2. Prüfen Sie [alle Blätter](../Multiple-Sheet-Drawings/) auf wiederholte Beschriftungen und Versorgungsnamen. Benennen Sie nur das Signal um, das getrennt bleiben soll.
3. Wenn die Desktop-Prüfung widersprüchliche Ausgänge meldet, vergleichen Sie die Pin-Funktionen mit dem Datenblatt, bevor Sie [Pin-Typen](../Symbol-pins/) ändern. Kennzeichnen Sie einen Pin nur dann als [unbenutzt](../No-Connects/), wenn das Design es zulässt, ihn offen zu lassen.

## Reparatur überprüfen
{: #verify-the-repair}

Folgen Sie in diesem Beispiel der hervorgehobenen Leitung von R1.1. Sie endet knapp oberhalb der LED. Netz 3 führt nur R1.1 auf, und D1.1 erscheint in einer separaten Zeile.

![Das hervorgehobene Netz 3 endet kurz vor D1.1 und führt nur R1.1 auf](/v4/Images/tasks/missed.png)

Zeichnen Sie das letzte Segment neu, sodass es an D1.1 einrastet. Bewegen Sie den Mauszeiger erneut über Netz 3. Die Hervorhebung reicht nun bis zur LED, und unter **Symbole** werden beide Pins aufgeführt.

![Dasselbe Netz reicht nun bis zur LED und führt R1.1 und D1.1 auf](/v4/Images/tasks/connected.png)

Prüfen Sie, dass keine nicht zusammengehörigen Pins mehr verbunden sind. Führen Sie in Desktop die [Designregelprüfung erneut aus](../Design-Rules-Check/). Erzeugen Sie eine exportierte Netzliste neu oder führen Sie eine Simulation erneut aus, um die Änderung in den Ergebnissen zu sehen.
