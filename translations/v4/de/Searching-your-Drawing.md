---
layout: default
---
# Objekte suchen und bearbeiten
{: #find-and-edit-objects}

1. Öffnen Sie **Search** (Suchen) im unteren Bedienfeld oder drücken Sie **Ctrl+F**, während die Zeichnung den Fokus hat.
2. Geben Sie Text wie **R1** ein. Wählen Sie ein Ergebnis aus und prüfen Sie, welches Element hervorgehoben wird.
3. Wählen Sie das Bauteil auf dem Blatt aus, um [seinen Wert oder seine Referenz zu bearbeiten](../Component-properties/). Suchen Sie erneut, um den neuen Text zu überprüfen.

Um ein Signal durch mehrere Bauteile zu verfolgen, verwenden Sie stattdessen die [Netlist-Ansicht](../Netlist-Editor/#find-a-net). Verwenden Sie bei einer verknüpften Zeichnung [Search hierarchy](../Hierarchical-Designs/#browse-the-hierarchy).

Versuchen Sie, eine Referenz im folgenden herunterladbaren Beispiel zu finden.

{% include video-player.html
	src="/v4/Images/video/Video 3.mp4"
	width=1330
	height=888
	caption="Videoanleitung zur Suche in einer Zeichnung."
%}

<p>
	<a href="/v4/examples/Simple%20Drawing.dsn" class="btn btn-primary" download>
		<i class="bi bi-download me-1" aria-hidden="true"></i>&nbsp;Herunterladen
	</a>
</p>

## Objekte vorübergehend ausblenden
{: #temporarily-hiding-objects}

So erreichen Sie Objekte unter einem dicht belegten Bereich einer Zeichnung:

1. Wählen Sie die Objekte aus, die Sie aus dem Weg räumen möchten.
2. Öffnen Sie das Kontextmenü der Zeichnung (Rechtsklick oder langes Drücken auf einem Touchscreen)
   und wählen Sie **Hide selected** (Auswahl ausblenden).
3. Öffnen Sie anschließend das Kontextmenü und wählen Sie **Show all hidden objects**
   (Alle ausgeblendeten Objekte anzeigen), um alle ausgeblendeten Objekte auf dem aktuellen Blatt wieder einzublenden.

Ausgeblendete Objekte können auf der Zeichenfläche nicht ausgewählt werden, solange sie ausgeblendet sind. Das Ausblenden ist eine
vorübergehende Ansichtseinstellung: Es löscht keine Objekte und speichert im
Zeichnungsdokument keine Ausblenden-Markierung. Ausgeblendete Objekte bleiben Teil der elektrischen Verbindungen und
Netzlisten und erscheinen weiterhin in gedruckten Ausgaben und PDF-Ausgaben.
