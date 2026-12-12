---
layout: default
title: Simulation tutorial downloads and resources
---
# Tutorial-Downloads und Ressourcen
{: #tutorial-downloads-and-resources}

Auf dieser Seite finden Sie eine Aufzeichnung oder eine bestimmte Zeichnung samt SPICE-Text. Für Lektionen in der richtigen Reihenfolge [wählen Sie einen Kurs](../Tutorial-Start-Here/) und folgen Sie der Kapitelübersicht zu [SPICE](../SPICE-Tutorial/) oder [XSPICE](../XSPICE-Tutorial/).

Alle diese Beispiele sind im Paket enthalten. Verwenden Sie **Beispiel öffnen** im Browser oder **Datei → Beispiel öffnen** in Desktop, wählen Sie den Kurs und die Zeichnung und klicken Sie anschließend auf **Zeichnung öffnen**. Verwenden Sie **Speichern unter**, um Ihre Änderungen zu behalten.

- [Videoanleitungen](#video-walkthroughs)
- [Analoge Zeichnungen und Netzlisten](#analogue-drawing-downloads)
- [Digitale Zeichnungen und Netzlisten](#xspice-drawing-downloads)

## Videoanleitungen
{: #video-walkthroughs}

Fünf kurze Videos zeigen die Schritte, bei denen es besonders hilfreich ist, die Bedienelemente zu sehen.
Die Videos verwenden TinyCAD im Browser mit dem mitgelieferten ngspice. Spielen Sie sie im
integrierten Player der Lektion ab oder verwenden Sie diese Links in einem Markdown-Viewer:

| Lektion | Demonstration |
| --- | --- |
| 1 | [Teiler öffnen, simulieren und ändern](/v4/videos/simulation-tutorials/spice/first-run.mp4) |
| 3 | [Quelleneinstellungen und Vorschau der Wellenform](/v4/videos/simulation-tutorials/spice/source-settings.mp4) |
| 4 | [Aufladen des RC-Glieds, Zeitschritt und Zeitkonstante](/v4/videos/simulation-tutorials/spice/rc-transient.mp4) |
| 5 | [AC-Betrag, dB, Phase und Grenzfrequenz](/v4/videos/simulation-tutorials/spice/ac-response.mp4) |
| 6 | [Eingeschwungene Restwelligkeit des Gleichrichters messen](/v4/videos/simulation-tutorials/spice/rectifier-ripple.mp4) |

Die Videos ergänzen die schriftlichen Anleitungen und Abbildungen. Verwenden Sie den Kapiteltext
für Gleichungen, Annahmen und erwartete Werte. Die Desktop-Menüs unterscheiden sich vom Browser; verwenden Sie dort Datei → Beispiel öffnen.

## Digitale Beispiele
{: #digital-examples}
{: #xspice-and-digital-simulation}

XSPICE-Beispiele erfordern die native Engine von TinyCAD Desktop. Die gewöhnlichen SPICE-
Beispiele verwenden analoge Modelle, doch die numerische Qualifizierung dieses Pakets wurde
mit dem mitgelieferten nativen ngspice 47 durchgeführt. Eine erfolgreiche native Simulation ist keine
Behauptung, dass jede Browser-/Versionskombination getestet wurde.

Schaltungsabbildungen werden aus erneut geöffneten TinyCAD-Zeichnungen gerendert. Ergebnisabbildungen
sind Diagramme tatsächlicher Solverdaten und keine handgezeichneten erwarteten Wellenformen. Bildunterschriften
kennzeichnen Anwendungs-Screenshots gesondert. Kleine numerische Abweichungen von den gedruckten Werten sind normal, wenn sich Modell, Temperatur, Zeitschritt oder Engine-Version ändern.

## Handbuchreferenz
{: #manual-reference}

Informationen zu aktuellen Bedienelementen, Modellen, Analyseinstellungen, Diagrammen und zur Fehlerbehebung finden Sie unter [Simulation](/v4/Simulation/) und [Mitgelieferte Beispiele](/v4/Bundled-Examples/). Der Zugriff in Desktop erfolgt über **Datei → Beispiel öffnen** und **Ansicht → Erklärung anzeigen**.

## Downloads analoger Zeichnungen
{: #analogue-drawing-downloads}

Verwenden Sie den mitgelieferten Beispielbrowser oder laden Sie hier eine Zeichnung herunter und öffnen Sie sie in TinyCAD. Netzlisten werden separat als Text bereitgestellt.

| Beispiel | Zeichnung | Netzliste |
| --- | --- | --- |
| amp-ac | [TinyCAD-Zeichnung](/v4/examples/simulation-tutorials/spice/amp-ac.dzn) | [SPICE-Text](/v4/examples/simulation-tutorials/spice/amp-ac.cir) |
| amp-bias | [TinyCAD-Zeichnung](/v4/examples/simulation-tutorials/spice/amp-bias.dzn) | [SPICE-Text](/v4/examples/simulation-tutorials/spice/amp-bias.cir) |
| amp-clipping | [TinyCAD-Zeichnung](/v4/examples/simulation-tutorials/spice/amp-clipping.dzn) | [SPICE-Text](/v4/examples/simulation-tutorials/spice/amp-clipping.cir) |
| amp-small-signal | [TinyCAD-Zeichnung](/v4/examples/simulation-tutorials/spice/amp-small-signal.dzn) | [SPICE-Text](/v4/examples/simulation-tutorials/spice/amp-small-signal.cir) |
| controlled-source | [TinyCAD-Zeichnung](/v4/examples/simulation-tutorials/spice/controlled-source.dzn) | [SPICE-Text](/v4/examples/simulation-tutorials/spice/controlled-source.cir) |
| dc-sweep | [TinyCAD-Zeichnung](/v4/examples/simulation-tutorials/spice/dc-sweep.dzn) | [SPICE-Text](/v4/examples/simulation-tutorials/spice/dc-sweep.cir) |
| divider | [TinyCAD-Zeichnung](/v4/examples/simulation-tutorials/spice/divider.dzn) | [SPICE-Text](/v4/examples/simulation-tutorials/spice/divider.cir) |
| rc-ac | [TinyCAD-Zeichnung](/v4/examples/simulation-tutorials/spice/rc-ac.dzn) | [SPICE-Text](/v4/examples/simulation-tutorials/spice/rc-ac.cir) |
| rc-noise | [TinyCAD-Zeichnung](/v4/examples/simulation-tutorials/spice/rc-noise.dzn) | [SPICE-Text](/v4/examples/simulation-tutorials/spice/rc-noise.cir) |
| rc-pz | [TinyCAD-Zeichnung](/v4/examples/simulation-tutorials/spice/rc-pz.dzn) | [SPICE-Text](/v4/examples/simulation-tutorials/spice/rc-pz.cir) |
| rc-step | [TinyCAD-Zeichnung](/v4/examples/simulation-tutorials/spice/rc-step.dzn) | [SPICE-Text](/v4/examples/simulation-tutorials/spice/rc-step.cir) |
| rc-tf | [TinyCAD-Zeichnung](/v4/examples/simulation-tutorials/spice/rc-tf.dzn) | [SPICE-Text](/v4/examples/simulation-tutorials/spice/rc-tf.cir) |
| rectifier | [TinyCAD-Zeichnung](/v4/examples/simulation-tutorials/spice/rectifier.dzn) | [SPICE-Text](/v4/examples/simulation-tutorials/spice/rectifier.cir) |
| source-current | [TinyCAD-Zeichnung](/v4/examples/simulation-tutorials/spice/source-current.dzn) | [SPICE-Text](/v4/examples/simulation-tutorials/spice/source-current.cir) |
| source-dc | [TinyCAD-Zeichnung](/v4/examples/simulation-tutorials/spice/source-dc.dzn) | [SPICE-Text](/v4/examples/simulation-tutorials/spice/source-dc.cir) |
| source-exponential | [TinyCAD-Zeichnung](/v4/examples/simulation-tutorials/spice/source-exponential.dzn) | [SPICE-Text](/v4/examples/simulation-tutorials/spice/source-exponential.cir) |
| source-fm | [TinyCAD-Zeichnung](/v4/examples/simulation-tutorials/spice/source-fm.dzn) | [SPICE-Text](/v4/examples/simulation-tutorials/spice/source-fm.cir) |
| source-pulse | [TinyCAD-Zeichnung](/v4/examples/simulation-tutorials/spice/source-pulse.dzn) | [SPICE-Text](/v4/examples/simulation-tutorials/spice/source-pulse.cir) |
| source-pwl | [TinyCAD-Zeichnung](/v4/examples/simulation-tutorials/spice/source-pwl.dzn) | [SPICE-Text](/v4/examples/simulation-tutorials/spice/source-pwl.cir) |
| source-sine | [TinyCAD-Zeichnung](/v4/examples/simulation-tutorials/spice/source-sine.dzn) | [SPICE-Text](/v4/examples/simulation-tutorials/spice/source-sine.cir) |
| source-triangle | [TinyCAD-Zeichnung](/v4/examples/simulation-tutorials/spice/source-triangle.dzn) | [SPICE-Text](/v4/examples/simulation-tutorials/spice/source-triangle.cir) |

## Downloads von XSPICE-Zeichnungen
{: #xspice-drawing-downloads}

Verwenden Sie den mitgelieferten Beispielbrowser oder laden Sie hier eine Zeichnung herunter und öffnen Sie sie in TinyCAD. Netzlisten werden separat als Text bereitgestellt.

| Beispiel | Zeichnung | Netzliste |
| --- | --- | --- |
| logic-buffer | [TinyCAD-Zeichnung](/v4/examples/simulation-tutorials/xspice/logic-buffer.dzn) | [SPICE-Text](/v4/examples/simulation-tutorials/xspice/logic-buffer.cir) |
| logic-counter | [TinyCAD-Zeichnung](/v4/examples/simulation-tutorials/xspice/logic-counter.dzn) | [SPICE-Text](/v4/examples/simulation-tutorials/xspice/logic-counter.cir) |
| logic-dff | [TinyCAD-Zeichnung](/v4/examples/simulation-tutorials/xspice/logic-dff.dzn) | [SPICE-Text](/v4/examples/simulation-tutorials/xspice/logic-dff.cir) |
| logic-filter | [TinyCAD-Zeichnung](/v4/examples/simulation-tutorials/xspice/logic-filter.dzn) | [SPICE-Text](/v4/examples/simulation-tutorials/xspice/logic-filter.cir) |
| logic-hazard | [TinyCAD-Zeichnung](/v4/examples/simulation-tutorials/xspice/logic-hazard.dzn) | [SPICE-Text](/v4/examples/simulation-tutorials/xspice/logic-hazard.cir) |
| logic-nand | [TinyCAD-Zeichnung](/v4/examples/simulation-tutorials/xspice/logic-nand.dzn) | [SPICE-Text](/v4/examples/simulation-tutorials/xspice/logic-nand.cir) |
| logic-unknown | [TinyCAD-Zeichnung](/v4/examples/simulation-tutorials/xspice/logic-unknown.dzn) | [SPICE-Text](/v4/examples/simulation-tutorials/xspice/logic-unknown.cir) |
