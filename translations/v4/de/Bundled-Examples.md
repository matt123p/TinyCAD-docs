---
layout: default
---

# Mitgelieferte Beispiele
{: #bundled-examples}

Mitgelieferte Beispiele sind bearbeitbare Zeichnungen, die mit TinyCAD geliefert werden. Sie zeigen, wie die Bibliotheken verwendet werden, erläutern Anschlussmöglichkeiten und enthalten Schaltungen für die [Simulationstutorials](../Simulation-Tutorials/). Sie müssen die Symbole nicht separat herunterladen.

## Ein Beispiel öffnen
{: #open-an-example}

<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Browser
{: #browser}

Wählen Sie rechts in der dunklen Titelleiste **Beispiel öffnen** (Open Example), um die Willkommensseite zu öffnen. Nachdem Sie ein Beispiel mit Anleitungen geöffnet haben, erscheint daneben **Erklärung** (Explanation). Mit dieser Schaltfläche können Sie den Erklärungbereich ein- und ausblenden.

### Desktop-App
{: #desktop-app}

Wählen Sie **Datei → Beispiel öffnen** (File → Open Example) unterhalb von **Zuletzt geöffnet** (Open Recent), um die Willkommensseite zu öffnen. Mit **Ansicht → Erklärung anzeigen** (View → View Explanation) können Sie die Anleitungen zum aktuellen Beispiel ein- und ausblenden. Dieser Befehl ist nicht verfügbar, wenn der Zeichnung keine Erklärung zugeordnet ist.

</div>

1. Wählen Sie unter **Beispiele erkunden** (Explore examples) die Option **Electronics**, **Schematics**, **SPICE tutorial** oder **XSPICE and digital tutorial**.
2. Wählen Sie eine Zeichnung aus, um ihre Vorschau und Beschreibung anzuzeigen. Ihre aktuelle Zeichnung wird durch diese Auswahl noch nicht ersetzt.
3. Wählen Sie **Zeichnung öffnen** (Open drawing). Wenn Sie nicht gespeicherte Änderungen haben, beantworten Sie zunächst die Speicherabfrage.
4. Lesen Sie die Erklärung, untersuchen Sie die Verbindungen und ändern Sie die bearbeitbare Kopie. Verwenden Sie **Speichern unter** (Save As), um Ihre Version zu behalten.

Um eine andere Gruppe zu durchsuchen, verwenden Sie die Zurück-Schaltfläche mit dem Namen der aktuellen Gruppe und wählen Sie anschließend **Alle Gruppen** (All groups).

{% include video-player.html src="/v4/videos/simulation/examples.mp4" poster="/v4/videos/simulation/examples.jpg" caption="Sehen Sie, wie eine Gerätezeichnung und ihre Erklärung zusammenwirken. Um dieses Beispiel in v4.1.3 zu öffnen, wählen Sie auf der Willkommensseite „Schematics“." %}

## Beispiele für Geräte und Layouts
{: #equipment-and-layout-examples}

Wählen Sie **Electronics** für den Transistorverstärker und die ESP32-Klimastation. Wählen Sie **Schematics** für die übrigen fünf Zeichnungen.

| Zeichnung | Was sie veranschaulicht | Was Sie ausprobieren können |
| --- | --- | --- |
| **Transistorverstärker** | Den ursprünglichen Transistorverstärker-Schaltplan AMP.dsn | Verfolgen Sie die Arbeitspunkteinstellung und Signalpfade. Eine rekonstruierte, modellierte und ausführbare Version finden Sie in [SPICE-Tutorial, Kapitel 7](../SPICE-Tutorial-07/). |
| **Kleines Büronetzwerk** | Router, PoE-Switch, Patchpanel und Blindpanel in einem Rack sowie ein ISP-Terminal, ein Access Point und ein Desktop-Switch | Verfolgen Sie den Rack-Uplink und die Kabelwege im Büro. Versuchen Sie anschließend, ein weiteres passendes 1U-Panel hinzuzufügen. |
| **ESP32-Klima- und Anzeigestation** | Verbindungen von Controller, Sensor und Anzeigemodul | Folgen Sie den beschrifteten Stromversorgungs- und Signalpins und passen Sie anschließend die ausgewählten Module an. |
| **Solar- und Batteriesystem für zu Hause** | Solarstromerzeugung, Speicher und Energieausrüstung für das Haus auf einer A3-Seite | Verfolgen Sie die Strompfade getrennt von den Überwachungs- und Steuerverbindungen. |
| **Podcast-Studio für zwei Personen** | Mikrofone, Mischpult/Interface, Aufnahmecomputer und Abhörgeräte | Verfolgen Sie die Mikrofoneingänge, den Aufnahmeausgang und die Kopfhörerleitungen. |
| **Prüfstand für Gleichstromlast und Wellenformen** | Anschlüsse von Netzteil, Last, Funktionsgenerator, Oszilloskop und Messgerät | Unterscheiden Sie vollständige Instrumentenkabel von einzelnen Leitern. |
| **Prüfstand für Gleichstrommotor und Endlagensteuerung** | Motortreiber, Getriebemotor, Steueranschlüsse und Endschalter | Verfolgen Sie die Motorversorgung getrennt von den PWM-/Richtungssignalen und den Endlagensignalen. |

Die sechs Geräte-Layouts enthalten Erläuterungen zu ihren Verbindungen, Annahmen und möglichen Erweiterungen. Es handelt sich um physische/Systemzeichnungen ohne SPICE-Modelle. Auch der ursprüngliche Verstärker ist ein Zeichnungsbeispiel; durch Öffnen wird er nicht automatisch zu einer ausführbaren Simulation.

Das kleine Büronetzwerk, das Solar- und Batteriesystem sowie das Podcast-Studio verwenden [Netzlistentypen](../Netlist-Editor/), um Kabelgruppen anhand von Farbe und Linienstärke zu unterscheiden. Wählen Sie einen Draht aus und öffnen Sie **Netzlistentypen** (Netlist Types), um das Erscheinungsbild seines Typs zu bearbeiten.

Offene Buchsen können beabsichtigt sein. Drähte, die andere Endpunkte oder Buchsen berühren, stellen echte Verbindungen her. Prüfen Sie diese daher beim Anpassen eines Layouts sorgfältig. Eingebettete Grafiken und Pins machen diese Beispiele portabel, ersetzen jedoch nicht die Verdrahtungsdokumentation des tatsächlichen Geräts.

## Simulationsbeispiele
{: #simulation-examples}

### SPICE-Tutorial
{: #spice-tutorial}

Diese Gruppe folgt dem [SPICE-Kurs mit elf Kapiteln](../SPICE-Tutorial/). Er beginnt mit einem Spannungsteiler und behandelt dann Quellen, das Aufladen eines RC-Glieds, AC-Filter, Gleichrichtung mit Dioden, einen rekonstruierten Transistorverstärker und Untersuchungen zu Entwurfsfragen. Der Eintrag **Start here — using the tutorials** öffnet den ersten Spannungsteiler und erläutert den Arbeitsablauf.

Die Zeichnungen enthalten eingebettete Symbole, Modelltexte, Analyseeinstellungen und gespeicherte Referenzergebnisse. Daher kann eine Kurve **bereits vor Ihrem ersten Lauf** sichtbar sein. Wählen Sie **Run**, um eine neue Erfassung für Ihre aktuelle Schaltung und Einstellungen durchzuführen. Orientieren Sie sich an den für das Kapitel erwarteten Werten und nehmen Sie die vorgeschlagenen Änderungen vor, um zu sehen, warum sich das Ergebnis ändert.

### XSPICE- und Digital-Tutorial
{: #xspice-and-digital-tutorial}

Verwenden Sie für diese Gruppe **TinyCAD Desktop**. Der [XSPICE-Kurs mit sechs Kapiteln](../XSPICE-Tutorial/) behandelt logische Wahrheitstabellen, Ausbreitungsverzögerung, Hazards, Flipflops, Zähler, Analog/Digital-Brücken und unbekannte Zustände. XSPICE wird in Browser-Versionen nicht unterstützt. Ein Browser kann dennoch Zeichnungen mit gespeicherten XSPICE-Ergebnissen zur Ansicht öffnen.

In den beiden Tutorialgruppen gibt es 28 verschiedene Simulationszeichnungen. Der zusätzliche Eintrag „Start here“ verweist auf denselben Spannungsteiler wie im ersten SPICE-Kapitel. Jede Lektion enthält Links zu herunterladbaren `.dzn`-Zeichnungen und den zugehörigen `.cir`-Netzlisten als Alternative zum Öffnen der mitgelieferten Kopie. Öffnen Sie `.dzn`-Dateien in TinyCAD; `.cir`-Dateien sind Textdateien, die Sie mit einem kompatiblen externen Simulator prüfen oder verwenden können.

## Experimente aufbewahren
{: #keep-your-experiments}

Das mitgelieferte Original bleibt unverändert, wenn Sie die geöffnete Kopie bearbeiten. Wenn Sie dasselbe mitgelieferte Beispiel erneut öffnen, erhalten Sie einen neuen Ausgangszustand. Speichern Sie Ihre eigene Zeichnung unter einem neuen Namen, um Änderungen aufzubewahren, und speichern Sie Simulationsergebnisse, wenn Sie numerische Nachweise behalten möchten.

Der Bereich **Explanation** und die **Simulation charts** sind unabhängig voneinander. Wenn Sie einen schließen, müssen Sie den anderen nicht ebenfalls schließen. In der Desktop-App sind Diagramme über **View → Show Charts** verfügbar; in beiden Produkten können Sie in der Symbolleiste **Simulation → Show charts** verwenden.

Wenn Sie eine gespeicherte Zeichnung weitergeben, fügen Sie alle zusätzlichen Hinweise bei, die der Leser benötigt. Die mitgelieferte Erläuterung ist mit dem Öffnen des Beispiels verknüpft. Verlassen Sie sich nicht darauf, dass sie wiederhergestellt wird, wenn eine gespeicherte Kopie unabhängig geöffnet wird. Die in die Zeichnung selbst eingebetteten Textnotizen bleiben Teil der Datei.

Fahren Sie mit [Ihrer ersten Simulation](../Simulation/#run-your-first-simulation) oder [der Anleitung zum Einstieg in das Tutorial](../Tutorial-Start-Here/) fort.
