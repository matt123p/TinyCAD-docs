---
layout: default
---
# Eine Designregelprüfung ausführen
{: #run-a-design-rules-check}

Verwenden Sie in TinyCAD Desktop **Design Rules Check (Designregelprüfung)**, um Verdrahtungs- und Pin-Typ-Probleme zu finden, bevor Sie Ausgaben wie Netzlisten oder VHDL erzeugen.

Dabei werden Verdrahtungen und Pin-Typ-Kombinationen auf häufige elektrische Fehler überprüft (zum Beispiel zusammengeschaltete, miteinander in Konflikt stehende Ausgänge). Die Prüfung garantiert **nicht**, dass die Schaltung funktional korrekt ist.

Überprüfen Sie jedes Ergebnis, bevor Sie Dateien für ein anderes Werkzeug erzeugen.

In TinyCAD Web können Sie [die aktuelle Netzliste prüfen](../Netlist-Editor/) und [unerwartete Verbindungen überprüfen](../Connection-problems/).

## Design Rules Check ausführen
{: #run-design-rules-check}

1. Öffnen Sie Ihren Entwurf.
2. Wählen Sie in Desktop **Tools → Check Design Rules (Extras → Designregeln prüfen)**.
3. Aktivieren oder deaktivieren Sie im Regeldialog die gewünschten Regelprüfungen.
4. Wählen Sie **OK**, um die Prüfung auszuführen.

{% include video-player.html
	src="/v4/Images/video/Video 8.mp4"
	width=1622
	height=952
	caption="Videoanleitung zum Ausführen und Verwenden der Designregelprüfung."
%}

## Ergebnisse lesen
{: #reading-the-results}

- Jeder erkannte Fehler ist im Schaltplan mit einem roten Kreis markiert.
- Neben dem Entwurf wird eine Fehlerliste angezeigt.
- Wenn Sie einen Fehler in der Liste auswählen, wird die entsprechende Stelle in der Zeichnung zentriert.
- Führen Sie die Prüfung in einem [hierarchischen Projekt](../Hierarchical-Designs/) vom übergeordneten Schaltplan aus. Sie folgt verknüpften Zeichnungen und meldet Hierarchiefehler, beispielsweise fehlende Dateien oder nicht übereinstimmende Ports. Die Spalte **File / instance** gibt die Quelle an. Wählen Sie ein Ergebnis aus, um die betroffene Zeichnung zu öffnen und zur gemeldeten Stelle zu wechseln.

## Einen Fehler beheben
{: #correct-an-error}

| Ergebnis | Vor der Bearbeitung prüfen |
| --- | --- |
| Ein Pin ist offen | Vergrößern Sie die Ansicht und verbinden Sie die Leitung wieder mit dem Pin. Fügen Sie bei einem absichtlich unbeschalteten Pin eine [No-Connect-Markierung hinzu](../No-Connects/). |
| Ausgänge stehen im Konflikt | [Heben Sie das Netz hervor](../Netlist-Editor/) und prüfen Sie, ob Beschriftungen versehentlich Verbindungen herstellen. Ist die Schaltung korrekt, überprüfen Sie die [Pin-Typen](../Symbol-pins/) des Symbols. |
| Eine Referenz fehlt oder ist doppelt vorhanden | [Überprüfen Sie die Nummerierung](../Annotate-Symbols/) in der gesamten Zeichnung. |
| Eine untergeordnete Datei oder ein Port fehlt | [Stellen Sie die Verknüpfung wieder her und vergleichen Sie die Portnamen](../Hierarchical-Designs/#update-symbols-and-repair-links). |

## Löschen und erneut prüfen
{: #clear-and-re-check}

- Wählen Sie in der Fehlerliste **Close (Schließen)**, um alle aktuellen Fehlermarkierungen zu entfernen.
- Fehlerkreise sind temporäre Prüfmarkierungen: Sie werden nicht mit dem
	Entwurf gespeichert.

Führen Sie nach der Korrektur der Zeichnung **Tools → Check Design Rules (Extras → Designregeln prüfen)** erneut mit denselben Regeln aus. Durch das Schließen der Liste werden lediglich die Markierungen entfernt. [Überprüfen Sie die reparierte Verbindung](../Netlist-Editor/), bevor Sie exportieren.
