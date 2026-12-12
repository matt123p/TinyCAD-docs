---
layout: default
---
# Führen Sie Ihre erste Simulation aus
{: #run-your-first-simulation}

Verwenden Sie den vorbereiteten Spannungsteiler in TinyCAD Web oder Desktop. Zwei gleiche Widerstände teilen die 5-V-Versorgung gleichmäßig auf. Erwarten Sie **2,5 V** an OUT.

## Messen Sie den Mittelpunkt
{: #measure-the-midpoint}

1. Wählen Sie **Open Example (Beispiel öffnen)** in der Titelleiste des Browsers oder **File → Open Example (Datei → Beispiel öffnen)** in Desktop.
2. Wählen Sie **SPICE tutorial → divider → Open drawing (SPICE-Tutorial → Spannungsteiler → Zeichnung öffnen)**.
3. Untersuchen Sie die Schaltung: Eine 5-V-Quelle speist zwei in Reihe geschaltete 1-kΩ-Widerstände. **OUT** ist ihr Mittelpunkt, und die untere Leitung ist Masse **0**.
4. Wählen Sie in der Blatt-Leiste das **divider Simulation sheet (Simulationsblatt „divider“)** aus. Das uhrenähnliche Symbol unterscheidet es von einem Schaltplanblatt. Öffnen Sie **Setup (Einrichtung)** und lassen Sie **Operating Point (Arbeitspunkt)** ausgewählt.
5. Wählen Sie **Run (Ausführen)**. Wenn der Vorgang abgeschlossen ist, öffnen Sie **History (Verlauf)** und wählen Sie die neue abgeschlossene Messung aus.
6. Öffnen Sie **Data (Daten)**. Der Mittelpunkt liegt bei **2,5 V**. Der Quellenstrom beträgt **−2,5 mA**, weil sich die Referenzrichtung des Stroms einer Spannungsquelle in ngspice auf ihren positiven Anschluss hin richtet; eine Strom liefernde Quelle hat in dieser Schaltung einen negativen Strom.
7. Legen Sie auf dem Schaltungsblatt für R2 den **Value (Wert)** auf **2k** fest und belassen Sie R1 bei **1k**. Kehren Sie zum Simulationsblatt zurück. Führen Sie die Simulation erneut aus und wählen Sie die neue Messung aus. OUT sollte auf etwa **3,33 V** ansteigen (5 × 2 / 3).

{% include video-player.html src="/v4/videos/simulation/first-simulation.mp4" poster="/v4/videos/simulation/first-simulation.jpg" caption="Öffnen Sie den mitgelieferten Spannungsteiler, überprüfen Sie seine Einrichtung und führen Sie eine neue ngspice-Messung im Browser aus. Die Datentabelle bestätigt 2,5 V an OUT und −2,5 mA durch die Quelle." %}

Das Beispiel enthält eine gespeicherte Referenzmessung. Wenn direkt nach dem Öffnen ein Ergebnis angezeigt wird, bedeutet das nicht, dass eine neue Berechnung ausgeführt wurde. **History (Verlauf)** unterscheidet den gespeicherten Nachweis von der Messung, die Sie mit Run erstellen.

Wenn sich der Wert nicht ändert, überprüfen Sie die ausgewählte Ausführung in **History (Verlauf)** und den Widerstandswert. Informationen finden Sie unter [Simulation: Fehlerbehebung](../Simulation-Troubleshooting/), wenn die Ausführung fehlgeschlagen ist.

Verwenden Sie **Save As (Speichern unter)**, um [Ihre Ergebnisse zu behalten](../Simulation/#save-and-share-results). Fahren Sie mit [der ersten SPICE-Lektion](../SPICE-Tutorial-01/) fort, um die Berechnung nachzuvollziehen, oder [bereiten Sie Ihre eigene Schaltung vor](../Prepare-simulation/).
