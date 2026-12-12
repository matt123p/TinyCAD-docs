---
layout: default
---
# Bauteile mit Leitungen verbinden
{: #connect-components-with-wires}

Leitungen sind die elektrisch aktiven Verbindungen in einem TinyCAD-Schaltplan.

Wenn Sie Konnektivität für DRC, Netlistenerstellung, den SPICE-/PCB-Export oder
blattübergreifende Verbindungen benötigen, verwenden Sie Leitungsobjekte (keine Anmerkungslinien).

## Warum Leitungen wichtig sind
{: #why-wires-matter}

- Leitungen definieren elektrische Netze.
- Leitungen rasten an Symbolanschlüssen und anderen gültigen Verbindungspunkten ein.
- TinyCAD verwendet die Leitungskonnektivität für die Regelprüfung und generierte Ausgaben.

Die Verwendung von Anmerkungslinien anstelle von Leitungen kann optisch korrekt aussehen, der
Schaltkreis ist für Werkzeuge jedoch elektrisch nicht verbunden.

## Leitungsführungsmodi
{: #wire-routing-modes}
{: #wire-routing-modes}

Wählen Sie in TinyCAD v4.0.11 über den Wahlschalter neben Leitung (Wire), wie neue Segmente gezeichnet werden.

| Modus | Verhalten |
|---|---|
| **90°** | Horizontale und vertikale Leitungsführung. |
| **45°** | Leitungsführung, beschränkt auf die 45°-Richtungen von TinyCAD. |
| **Frei** | Gerade Segmente in beliebigem Winkel. |

Bei Auswahl eines Modus wird das Werkzeug Leitung aktiviert und eine gegebenenfalls aktive Leitungsvorschau beibehalten. Sie können den Modus ändern, bevor Sie das nächste Segment platzieren. Das Einrasten am Raster ist eine separate Einstellung. Für die automatische Leitungsführung zwischen zwei Verbindungspunkten verwenden Sie das benachbarte [Punkt-zu-Punkt-Leitungswerkzeug](#auto-routing).

![Leitungssymbolleiste mit den Auswahlmöglichkeiten 90°, 45° und Frei.](../Images/wire-routing-modes.png)

## Leitungen platzieren
{: #placing-wires}
{: #placing-wires}

1. Wählen Sie das Werkzeug Leitung aus.
2. Klicken Sie auf einen gültigen Verbindungspunkt, um dort zu beginnen – zwingend erforderlich ist das allerdings nicht. Sie können eine Leitung an beliebiger Stelle platzieren. Ein roter Kreis zeigt an, ob der Verbindungspunkt gültig ist.
3. Klicken Sie, um nach Bedarf Ecken und Segmente zu platzieren.
4. Beenden Sie die Leitung an einem weiteren gültigen Verbindungspunkt ODER
5. Klicken Sie mit der rechten Maustaste, um den Leitungsmodus zu beenden.

{% include video-player.html
	src="/v4/Images/video/Video 4.mp4"
	width=1602
	height=696
	caption="Videoanleitung zum Platzieren von Leitungen."
%}

<p>
	<a href="/v4/examples/Simple%20Drawing.dsn" class="btn btn-primary" download>
		<i class="bi bi-download me-1" aria-hidden="true"></i>&nbsp;Herunterladen
	</a>
</p>

## Automatische Leitungsführung mit Punkt-zu-Punkt-Leitung
{: #auto-routing-with-point-to-point-wire}
{: #auto-routing}

**Punkt-zu-Punkt-Leitung** wählt eine Route zwischen zwei Verbindungspunkten aus und platziert
die Leitungssegmente für Sie. Das ist für die alltägliche Arbeit mit der Maus und besonders
auf einem Touchscreen praktisch, wo das Antippen zweier Endpunkte einfacher ist, als jede Ecke einzeln zu platzieren.

1. Wählen Sie in der Symbolleiste **Punkt-zu-Punkt-Leitung** neben dem Wahlschalter für den Leitungsmodus aus.
2. Klicken oder tippen Sie auf den Symbolanschluss oder eine vorhandene Leitung am Startpunkt. Ein roter Kreis markiert
einen gültigen Verbindungspunkt.
3. Bewegen Sie den Zeiger zum Zielanschluss oder zur Ziellinie, um eine Vorschau der automatischen Route anzuzeigen.
4. Klicken oder tippen Sie auf den Zielpunkt, um die vollständige Verbindung zu platzieren. TinyCAD wählt
die neuen Leitungssegmente aus und beendet das Leitungsführungswerkzeug. Wählen Sie erneut **Punkt-zu-Punkt-Leitung**,
um eine weitere Verbindung herzustellen.

Anders als beim gewöhnlichen Werkzeug Leitung müssen beide Endpunkte gültige Verbindungspunkte sein;
ein Klick auf eine leere Stelle platziert keine Ecke. Klicken Sie mit der rechten Maustaste, um eine nicht abgeschlossene
Route abzubrechen. Wenn Sie die Ecken selbst festlegen möchten, verwenden Sie [Leitung](#placing-wires).

Probieren Sie die [Beispielzeichnung zur automatischen Leitungsführung](../examples/Auto-route%20example.dsn) aus.
Der Widerstand und die LED liegen auf dem Raster; die Verbindung zwischen ihnen ist noch offen.

Wählen Sie zuerst Punkt-zu-Punkt-Leitung aus und klicken Sie auf den rechten Anschluss von R1.

![1. R1 und D1 sind zunächst nicht verbunden. Der rote Kreis markiert den Startanschluss von R1.](../Images/wire-auto-route-start.png){: width="435" style="max-width: 50%;"}

Zeigen Sie als Nächstes auf den oberen Anschluss von D1. Die Vorschau zeigt die Route und ihre Ecke, bevor
Sie sie bestätigen.

![2. Vorschau der automatischen Route zu D1. Der rote Kreis markiert den Zielanschluss.](../Images/wire-auto-route.png){: width="435" style="max-width: 50%;"}

Klicken oder tippen Sie abschließend auf den Anschluss von D1. TinyCAD platziert alle Segmente in einem Schritt.

![3. Bestätigen Sie den Zielpunkt, um die vollständige Verbindung einschließlich der Ecke zu platzieren.](../Images/wire-auto-route-complete.png){: width="435" style="max-width: 50%;"}

Auf einem Touchscreen können Sie die beiden Endpunkte direkt antippen. Bei kleinen oder dicht beieinanderliegenden
Anschlüssen verwenden Sie die [Lupe](../Touch-controls/#precise-placement-with-the-loupe): Zielen
Sie auf jeden Endpunkt und drücken Sie **Klicken**. Sie müssen weder entlang der Route ziehen noch
ihre Ecken antippen. Überprüfen Sie die fertige Verbindung und passen Sie bei Bedarf ihre Segmente an.

## Einrasten und Verbindungspunkte
{: #snapping-and-junctions}

- Leitungen rasten magnetisch an Anschlüssen und vorhandenen Leitungen ein.
- Verbindungspunkte werden bei Bedarf automatisch hinzugefügt.
- Sich kreuzende Leitungen sind nicht verbunden, sofern kein Verbindungspunkt vorhanden ist.

## Vorhandenes Layout aufräumen
{: #tidying-an-existing-layout}

Verwenden Sie [Layout aufräumen (Auto-Layout)](../Layout-Tidy-Up/), um vorhandene Bauteile, Leitungen und Beschriftungen auf einem ganzen Blatt oder innerhalb einer Auswahl neu anzuordnen. Punkt-zu-Punkt-Leitung erstellt eine neue Verbindung; Auto-Layout räumt bereits vorhandene Verbindungen auf.

## Leitungen bearbeiten
{: #editing-wires}

Um eine Leitung zu bearbeiten, klicken Sie einfach darauf. Nun können Sie entweder das ganze Leitungssegment verschieben, indem Sie es ziehen, oder die Enden der Leitung verschieben, indem Sie die Verschiebungsgriffe ziehen.

[Verbundene Anschlüsse überprüfen](../Netlist-Editor/) oder eine [fehlende Verbindung beheben](../Connection-problems/). Um Versorgungsleitungen hervorzuheben, [Netzfarbe und Linienstärke ändern](../Netlist-Editor/#how-to-assign-a-type-to-a-net).
