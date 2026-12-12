---
layout: default
---
# Raster und Einrasten verwenden
{: #use-the-grid-and-snapping}

Bei aktiviertem Einrasten am Raster wird die Mausposition beim Zeichnen oder Platzieren von Elementen auf den nächstgelegenen Rasterpunkt gesetzt. Dadurch bleiben Symbole und Leitungen ausgerichtet, und Verbindungen treffen genau auf gültige Anschlusspunkte.

## Warum das wichtig ist
{: #why-it-matters}

- Leitungsenden und Symbolanschlüsse bleiben verbunden – wenn Sie das Einrasten am Raster nicht verwenden, besteht die Gefahr, dass Leitungen nicht mit Anschlüssen verbunden sind.
- Es verhindert sichtbare Fehlausrichtungen, die korrekt aussehen können, aber in den TinyCAD-Werkzeugen elektrisch nicht verbunden sind.

Bei der normalen Schaltplanarbeit sollte das Einrasten am Raster aktiviert bleiben.

## Raster anzeigen und Einrasten aktivieren
{: #showing-the-grid-and-enabling-snapping}

Öffnen Sie das Symbolleistenmenü **Settings** (Einstellungen) und wählen Sie anschließend **Settings** (Einstellungen), um diese unabhängigen Optionen zu ändern:

- **Show the grid** (Raster anzeigen) steuert die sichtbaren Rasterpunkte. Wenn Sie die Option deaktivieren, wird das Einrasten nicht ausgeschaltet.
- **Snap to grid** (Am Raster einrasten) steuert die Ausrichtung beim Platzieren und Verschieben von Objekten. Wenn Sie die Option deaktivieren, wird das Raster nicht ausgeblendet.

Bei zu stark verkleinerter Ansicht werden die Rasterpunkte möglicherweise unterdrückt, damit sie klar dargestellt werden können.

![Einstellungen-Dialog mit separaten Kontrollkästchen für „Show the grid“ und „Snap to grid“.](../Images/grid-settings.png)

Wenn Objekte ausgewählt sind und das Einrasten aktiviert ist, werden sie mit den Pfeiltasten um den Rasterabstand verschoben. Bei deaktiviertem Einrasten werden sie in kleinen Schritten verschoben, ohne auf das Raster zurückgesetzt zu werden. Halten Sie **Ctrl** gedrückt, um unabhängig von der Einrasteinstellung kleine Schritte zu verwenden. Wenn nichts ausgewählt ist, verschieben die Pfeiltasten die Ansicht.

## Rasterabstand
{: #grid-spacing}

TinyCAD unterstützt 3 Rasterabstandsmodi:

- **Normal grid spacing** (Normaler Rasterabstand): am besten für die meisten Schaltplanbearbeitungen geeignet.
- **Fine grid spacing** (Feiner Rasterabstand): höhere Punktdichte (doppelt so viele Punkte), nützlich für Anmerkungen und das Zeichnen von Symbolen.
- **User grid spacing** (Benutzerdefinierter Rasterabstand): ein im Einstellungsdialog eingegebener benutzerdefinierter Abstandswert, je nach aktuellen Einheiten in mm oder Zoll.

Es wird empfohlen, für alle Zeichnungen **Fine grid** (Feines Raster) zu verwenden.

Versuchen Sie, [zwei Anschlüsse zu verbinden](../Wires/). Wenn eine Leitung nur verbunden aussieht, [prüfen Sie ihre Endpunkte](../Connection-problems/).
