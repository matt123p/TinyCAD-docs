---
layout: default
---
# Eine Schaltung automatisch aufräumen
{: #tidy-up-a-circuit-automatically}

**Automatisches Layout (Auto-layout)** räumt einen vorhandenen Schaltplan auf, indem es Bauteilpositionen, Leitungen und Beschriftungen anpasst. Verwenden Sie es, um eine überladene Schaltung leichter lesbar zu machen, unnötige Knicke zu reduzieren oder den Abstand zwischen Referenzen und Werten zu verbessern.

Es funktioniert auf dem **aktuellen Schaltplanblatt**, sowohl im Browser als auch in der Desktop-App. Die vorhandenen elektrischen Verbindungen bleiben erhalten; das Tool leitet nicht ab, welche Verbindungen Sie zeichnen wollten, und erstellt keine Schaltung von Grund auf neu.

## Automatisches Layout öffnen
{: #open-auto-layout}

Wählen Sie in beiden Produkten in der Werkzeugleiste **Automatisches Layout (Auto-layout)** direkt neben **Simulation**. In der Desktop-App können Sie auch **Werkzeuge → Automatisches Layout (Auto-layout)** wählen.

Wählen Sie zuerst ein Schaltplanblatt aus. Das Tool ist beim Bearbeiten einer Bibliothek oder beim Anzeigen eines Simulationsblatts nicht verfügbar.

## Auswählen, was aufgeräumt werden soll
{: #choose-what-to-tidy}

Die Einstellung **Anwenden auf** im Dialog bietet folgende Optionen:

- **Ganzes Blatt** — räumt die unterstützten Schaltungselemente auf dem aktuellen Blatt auf.
- **Ausgewählte Elemente** — räumt nur die ausgewählten Schaltungselemente auf. Elemente außerhalb der Auswahl bleiben unverändert, und Verbindungen an deren Grenzen bleiben erhalten.

Um einen kleinen Bereich zu bearbeiten, wählen Sie vor dem Öffnen des Dialogs die zugehörigen Bauteile sowie die Leitungen und Beschriftungen aus, die angepasst werden sollen. „Ausgewählte Elemente“ ist die Standardeinstellung, wenn die Auswahl ein unterstütztes Schaltungselement enthält. Die Option ist deaktiviert, wenn die Auswahl nur nicht unterstützte Objekte wie Notizfelder oder Zeichnungsformen enthält oder wenn nichts ausgewählt ist.

Eine Auswahl kann Symbole, Leitungen, Netzbeschriftungen, Stromversorgungssymbole, Nicht-verbinden-Markierungen und Knoten enthalten. Ein Bauteil außerhalb der Auswahl wird nicht allein deshalb verschoben, weil es mit einem ausgewählten Bauteil verbunden ist.

## Stärke auswählen
{: #choose-the-strength}

**Stärke** bestimmt, wie stark sich die Bauteilplatzierung ändern darf:

| Stärke | Was sich ändern kann |
| --- | --- |
| **Niedrig** | Große Bauteile bleiben an ihrer Position; kleinere Bauteile, Leitungen und Beschriftungen können dennoch verschoben werden. |
| **Mittel** | Bis zu zwei große Bauteile dürfen verschoben werden, ebenso kleinere Bauteile, Leitungen und Beschriftungen. Dies ist die Standardeinstellung. |
| **Hoch** | Alle dafür geeigneten Bauteile dürfen zusammen mit Leitungen und Beschriftungen verschoben werden. |

Beginnen Sie mit „Niedrig“, wenn Sie die Hauptanordnung beibehalten möchten. Verwenden Sie „Mittel“ oder „Hoch“, wenn die Schaltung mehr Platz zum Umorganisieren benötigt. „Niedrig“ beschränkt sich nicht auf Beschriftungen: Auch Positionen kleiner Bauteile und Leitungsführungen können sich ändern.

Ob ein Bauteil als „groß“ gilt, wird anhand der Symbolgeometrie und der Anzahl der Pins bestimmt, nicht anhand seiner elektrischen Bedeutung. Eine Änderung der Stärke dreht oder skaliert Bauteile nicht, ersetzt sie nicht und ändert weder ihre Referenzen und Werte noch ihre Modelleinstellungen.

## Ausführen und Ergebnis überprüfen
{: #run-and-review-the-result}

1. Öffnen Sie eine Zeichnung oder eine bearbeitbare Kopie eines [mitgelieferten Beispiels](../Bundled-Examples/).
2. Wählen Sie den aufzuräumenden Bereich aus, wenn Sie den Vorgang einschränken möchten.
3. Öffnen Sie **Automatisches Layout (Auto-layout)**, wählen Sie **Anwenden auf** und **Stärke** und klicken Sie dann auf **Anwenden**.
4. Warten Sie, solange **Layout wird angeordnet…** angezeigt wird. Bei erfolgreicher Ausführung wird das Ergebnis sofort übernommen und der Dialog geschlossen.
5. Überprüfen Sie das Ergebnis. Mit **Rückgängig** können Sie den gesamten Aufräumvorgang in einem Schritt rückgängig machen, wenn Sie die ursprüngliche Anordnung bevorzugen.

[Laden Sie die unaufgeräumte Widerstandskette herunter](/v4/examples/Resistor-chain.dsn), um dieselben Schritte auszuprobieren. Wählen Sie **Ganzes Blatt** und **Hoch**. Vergleichen Sie vor und nach dem Aufräumen der Leitungen die Pinpaare im Netlist-Bereich.

{% include video-player.html src="/v4/videos/tasks/auto-layout.mp4" poster="/v4/videos/tasks/auto-layout.jpg" width=1280 height=880 caption="Verkürzen Sie die Umwege der Leitungen zwischen den sechs Widerständen. Verwenden Sie Rückgängig und Wiederholen, um die Leitungsführung bei gleichem Zoomfaktor zu vergleichen." %}

**Abbrechen** stoppt die Berechnung und schließt den Dialog, ohne Änderungen zu übernehmen. Wenn sich das Blatt während der Ausführung des Tools ändert, wird das Ergebnis verworfen; führen Sie das Tool für das aktuelle Blatt erneut aus.

**Es wurden keine Layoutverbesserungen gefunden** bedeutet, dass das Tool im gewählten Bereich und mit der gewählten Stärke keine geeigneten Änderungen gefunden hat. Die Zeichnung bleibt unverändert. Sie können den Dialog schließen, einen anderen Bereich auswählen, eine andere Stärke ausprobieren oder eine manuelle Anpassung vornehmen.

## Was das Tool verbessert
{: #what-the-tool-improves}

Das automatische Layout sucht nach verschiedenen Verbesserungsmöglichkeiten:

- Besser lesbare Positionen für Bauteilreferenz- und Werttexte, wobei Felder zusammenbleiben und ausreichend Abstand zu benachbarten Grafikelementen, Leitungen und anderen Texten haben.
- Bessere Positionen für einfache Netzbeschriftungen entlang ihrer zugehörigen Leitungen; zusammengehörige Beschriftungen werden nach Möglichkeit ausgerichtet.
- Einfachere orthogonale Leitungsführungen, kürzere unnötige Umwege und übersichtlichere Abgänge von Bauteilpins.
- Kompaktere Platzierung verbundener Bauteile und regelmäßige Abstände zwischen wiederholten Bauteilen.
- Geordnete parallele Leitungsführungen für zusammengehörige Leitungen, sofern deren Verbindungen und der verfügbare Platz dies zulassen.

Notizfelder, Busse, geformte Portkennzeichnungen, Bibliotheksgrafiken oder Seitenelemente werden nicht neu gestaltet. Bei einigen dichten oder ungewöhnlichen Symbolen sind weiterhin manuelle Anpassungen erforderlich. Eine längere Leitung kann das bessere Ergebnis sein, wenn sie Platz für eine Beschriftung schafft oder eine Verbindung übersichtlich hält.

## Verbindungen vor dem Aufräumen überprüfen
{: #check-connections-before-tidying}

Das automatische Layout behandelt die **vorhandene elektrische Verbindung im Schaltplan als Ausgangspunkt**. Bevor Änderungen übernommen werden, prüft es sowohl die Zugehörigkeit zu elektrischen Netzen als auch die physischen Leitungsverbindungen. Benannte Netzbeschriftungen können bei diesen Prüfungen eine unterbrochene physische Leitung nicht verbergen.

Eine Leitung, die durch den Endpunkt einer anderen Leitung oder durch eine Anschlussbuchse verläuft, kann auch ohne sichtbaren Verbindungspunkt eine elektrische Verbindung herstellen. Wenn dieser Kontakt unbeabsichtigt ist, korrigieren Sie ihn vor dem Ausführen des automatischen Layouts: Das Tool kann nicht entscheiden, ob eine bestehende Verbindung ein Zeichenfehler war. Es verschiebt keine mehrdeutigen Verbindungspunkte, um zuvor getrennte Netze miteinander zu verbinden.

Überprüfen Sie nach dem Aufräumen Verzweigungen, Pinverbindungen und Leitungsführungen um unbenutzte Anschlussbuchsen. Verwenden Sie bei Bedarf die [Entwurfsregelprüfung](../Design-Rules-Check/) und vergleichen Sie die Schaltung mit den beabsichtigten Verbindungen. Wenn eine Simulationszeichnung als geändert markiert ist, [führen Sie die Simulation erneut aus](../Simulation/), bevor Sie alte Ergebnisse als Messwerte der aktuellen Zeichnung betrachten.

## Automatisches Layout oder Leitung von Punkt zu Punkt?
{: #auto-layout-or-point-to-point-wire}

Verwenden Sie das **automatische Layout**, um die Geometrie bereits im Schaltplan vorhandener Elemente aufzuräumen. Verwenden Sie [Leitung von Punkt zu Punkt](../Wires/#auto-routing), wenn Sie eine neue Leitungsverbindung zwischen zwei Endpunkten erstellen möchten. Mit dem normalen [Leitungswerkzeug](../Wires/#placing-wires) können Sie die einzelnen Knickpunkte selbst festlegen.

Siehe auch [Am Raster ausrichten](../Snap-to-Grid/), [Beschriftungen](../Labels/) und [Seitengröße](../Page-Size/).
