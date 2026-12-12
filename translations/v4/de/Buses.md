---
layout: default
---
# Signale mit Bussen gruppieren
{: #group-signals-with-buses}

Ein Bus ist eine Zeichenhilfe im Schaltplan, mit der Gruppen zusammengehöriger Signale dargestellt werden. Busse verbessern die Lesbarkeit, insbesondere wenn viele ähnliche Leitungen zusammen verlaufen.

In TinyCAD wird die tatsächliche elektrische Verbindung weiterhin durch **Leitungen und Netznamen** hergestellt. Ein Bus allein verbindet Signale nicht elektrisch.

## Beispielzeichnung
{: #example-drawing}

<img src="/v4/Images/Image 1.svg" alt="A example of using Buses" />

<p>
	<a href="/v4/examples/Bus%20Example.dsn" class="btn btn-primary" download>
		<i class="bi bi-download me-1" aria-hidden="true"></i>&nbsp;Herunterladen
	</a>
</p>

## Bus-Arbeitsablauf
{: #bus-workflow}

1. Zeichnen Sie die Buslinie dort, wo die gruppierten Signale verlaufen sollen.
2. Platzieren Sie Buseintritte an den Stellen, an denen einzelne Signale abzweigen.
3. Zeichnen Sie Leitungen von jedem Buseintritt zu Symbolanschlüssen oder Verbindungspunkten.
4. Platzieren Sie Netznamen auf diesen Leitungen (zum Beispiel `D0`, `D1`, `D2`...).
5. Wiederholen Sie Netznamen und Leitungen am Zielbus mit denselben Namen.

Wenn die Netznamen übereinstimmen, sind diese Netze verbunden.

## Busobjekte in TinyCAD
{: #bus-objects-in-tinycad}

- **Bus**: Hauptpfad für die Gruppe; nützlich, um viele Verbindungen zu ordnen.
- **Buseintritt**: Visueller Ein- oder Austritt vom Bus zu einer einzelnen Leitung.
- **Busname**: Text über einem Bus (zum Beispiel `Data Bus` oder die Anzahl der Leiter).

Busnamen beschreiben die Absicht für den Menschen; Netznamen auf Leitungen legen die elektrische Netzidentität für Werkzeuge fest.

## Tipps zur Benennung und Wiederholung
{: #naming-and-repeat-tips}

- Achten Sie darauf, dass die Netznamen der Bussignale durchgängig übereinstimmen (`A0..A15`, `D0..D7` usw.).
- Verwenden Sie Wiederholungsoptionen, um das Platzieren von Einträgen und fortlaufenden Netznamen zu beschleunigen.
- Die Reihenfolge der Signalnamen kann an jedem Ende unterschiedlich sein, solange die Namen übereinstimmen.

## Verbindungen
{: #junctions}

Busse benötigen keine Verbindungspunkte auf der Buslinie selbst.

## Busse und mehrseitige Zeichnungen
{: #buses-and-multi-sheet-drawings}

Verwenden Sie auf mehreren Seiten dieselben Signalnamen, um entsprechende Netze zu verbinden.
Busgrafiken und -namen verbessern die Lesbarkeit, während die Namen der Netze die Konnektivität für die Netznamenliste/DRC definieren.

[Prüfen Sie die Signalnamen](../Labels/) auf jedem [Blatt](../Multiple-Sheet-Drawings/), und [heben Sie dann jedes Netz hervor](../Netlist-Editor/), um die Endpunkte zu überprüfen.
