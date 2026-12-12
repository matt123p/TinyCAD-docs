---
layout: default
---
# Überprüfen Ihrer Schaltung
{: #checking-your-circuit}

Beginnen Sie mit einer Verbindung, die Sie anhand der Schaltung nachvollziehen können. Im [Beispiel eines Spannungsteilers](../Bundled-Examples/) sollte beispielsweise der Mittelpunkt **OUT** Pin 2 von R1 mit Pin 1 von R2 verbinden.

1. [Nummerieren Sie die Bauteile](../Annotate-Symbols/), damit Sie ähnliche Bauteile in Berichten unterscheiden können.
2. [Überprüfen Sie das Netz](../Netlist-Editor/). Suchen Sie nach **OUT**, bewegen Sie den Mauszeiger über die Zeile und vergleichen Sie die hervorgehobenen Leitungen und die Pinliste mit der Zeichnung. Wiederholen Sie dies für Versorgungsspannungen und Signale, die blattübergreifend verbunden sind.
3. Führen Sie in TinyCAD Desktop die [Design Rule Check (Entwurfsregelprüfung)](../Design-Rules-Check/) aus. Wählen Sie ein Ergebnis aus, um den betroffenen Pin oder die verknüpfte Zeichnung zu finden.
4. [Beheben Sie fehlende oder unerwartete Verbindungen](../Connection-problems/) und wiederholen Sie die Prüfungen.

Eine Prüfung kann widersprüchliche Pin-Typen finden. Sie kann jedoch nicht feststellen, ob zwei Signale mit derselben Bezeichnung absichtlich verbunden sein sollen. Überprüfen Sie die beabsichtigte Schaltung, bevor Sie eine [Ausgabe erzeugen](../Advanced/) oder eine [Simulation ausführen](../Prepare-simulation/).
