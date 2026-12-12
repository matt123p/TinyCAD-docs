---
layout: default
---
# Beispielzeichnungen erkunden
{: #explore-example-drawings}

Die mitgelieferten Beispiele sind bearbeitbare Zeichnungen, die mit TinyCAD bereitgestellt werden. Sie zeigen, wie die Bibliotheken verwendet werden, erläutern Anschlussentscheidungen und enthalten Schaltungen für die [Simulations-Tutorials](../Simulation-Tutorials/). Sie müssen die Symbole nicht separat herunterladen.

## Ein Beispiel öffnen
{: #open-an-example}

<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Browser
{: #browser}

Wählen Sie rechts in der dunklen Titelleiste **Beispiel öffnen** (Open Example). Wenn Sie ein Beispiel mit Anweisungen geöffnet haben, wird daneben **Erläuterung** (Explanation) angezeigt. Mit dieser Schaltfläche können Sie den Erläuterungsbereich ein- oder ausblenden.

### Desktop-App
{: #desktop-app}

Wählen Sie **Datei → Beispiel öffnen** (File → Open Example). Mit **Ansicht → Erläuterung anzeigen** (View → View Explanation) können Sie die Anweisungen zum aktuellen Beispiel ein- oder ausblenden. Der Befehl ist nicht verfügbar, wenn der Zeichnung keine Erläuterung zugeordnet ist.

</div>

1. Wählen Sie **Elektronik**, **Schaltpläne**, **SPICE-Tutorial** oder **XSPICE- und Digital-Tutorial**.
2. Wählen Sie ein Beispiel aus, um dessen Vorschau und Beschreibung anzuzeigen.
3. Wählen Sie für einen einzelnen Schaltplan **Zeichnung öffnen** und beantworten Sie gegebenenfalls die Abfrage zu nicht gespeicherten Änderungen.
4. Lesen Sie die Erläuterung, prüfen Sie die Verbindungen und probieren Sie Änderungen aus. Verwenden Sie **Speichern unter**, um Ihre Version zu sichern.

Wählen Sie **Alle Gruppen**, um zur Gruppenliste zurückzukehren.

{% include video-player.html src="/v4/videos/simulation/examples.mp4" poster="/v4/videos/simulation/examples.jpg" caption="Öffnen Sie das Netzwerkbeispiel und zeigen Sie die Erläuterung neben der Zeichnung an." %}

## Beispiele für Geräte und Anordnungen
{: #equipment-and-layout-examples}

Öffnen Sie **Elektronik**, um den ursprünglichen Transistorverstärker und die ESP32-Station zu finden. Öffnen Sie **Schaltpläne** für die übrigen Zeichnungen in dieser Tabelle.

| Zeichnung | Was sie veranschaulicht | Was Sie ausprobieren können |
| --- | --- | --- |
| **Transistorverstärker** | Den ursprünglichen Schaltplan des Transistorverstärkers AMP.dsn | Verfolgen Sie die Bias- und Signalpfade. Eine modellierte, ausführbare Rekonstruktion finden Sie in [SPICE-Tutorial, Kapitel 7](../SPICE-Tutorial-07/). |
| **Kleines Büronetzwerk** | Router, PoE-Switch, Patchpanel und Blindpanel in einem Rack, mit ISP-Terminal, Access Point und Desktop-Switch | Verfolgen Sie die Rack-Uplink- und Bürokabelverbindungen; fügen Sie ein weiteres passendes 1U-Panel hinzu. |
| **ESP32-Klima- und Anzeigestation** | Verbindungen von Controller, Sensor und Anzeigemodul | Verfolgen Sie die beschrifteten Stromversorgungs- und Signalanschlüsse und passen Sie dann die ausgewählten Module an. |
| **Solar- und Batterieplanung für ein Haus** | Solarstromerzeugung, Speicherung und Energieausrüstung für ein Haus auf einer A3-Seite | Verfolgen Sie Strompfade getrennt von Überwachungs- und Steuerungsverbindungen. |
| **Podcast-Studio für zwei Personen** | Mikrofone, Mischpult/Interface, Aufnahmecomputer und Monitoring | Verfolgen Sie Mikrofoneingänge, Aufnahmekanäle und Kopfhörerleitungen. |
| **Prüfstand für DC-Lasten und Wellenformen** | Anschlüsse von Netzteil, Last, Funktionsgenerator, Oszilloskop und Messgerät | Unterscheiden Sie vollständige Messgerätekabel von einzelnen Leitern. |
| **Prüfstand für DC-Motor und Endlagensteuerung** | Motortreiber, Getriebemotor, Steueranschlüsse und Endschalter | Verfolgen Sie die Motorversorgung getrennt von PWM-/Richtungssignalen und Endlagensignalen. |

Die sechs Geräteanordnungen enthalten Erläuterungen zu ihren Verbindungen, Annahmen und möglichen Erweiterungen. Beim Büronetzwerk, der Solar- und Batterieplanung sowie dem Podcast-Studio werden außerdem bearbeitbare [Netzlistentypen](../Netlist-Editor/#what-you-can-do-in-netlist-types) verwendet, um Kabelgruppen anhand von Farbe und Stärke zu unterscheiden. Es handelt sich um physische/Systemzeichnungen ohne SPICE-Modelle. Der ursprüngliche Verstärker ist ebenfalls ein Zeichnungsbeispiel; durch Öffnen wird er nicht automatisch zu einer ausführbaren Simulation.

Offene Buchsen können absichtlich vorhanden sein. Drähte, die andere Endpunkte oder Buchsen berühren, bilden tatsächliche Verbindungen. Prüfen Sie diese daher sorgfältig, wenn Sie eine Anordnung anpassen. Eingebettete Grafiken und Pins machen diese Beispiele portabel, ersetzen jedoch nicht die Verdrahtungsdokumentation des tatsächlichen Geräts.

## Projekt: Stereo-Kopfhörerverstärker mit Transistoren
{: #stereo-transistor-headphone-amplifier-project}

Dieses Beispiel ist in TinyCAD Desktop und TinyCAD Web mit Google Drive, Microsoft OneDrive oder Dropbox sowie in der dateisystembasierten Workspace-Edition verfügbar. Speichern oder schließen Sie alle nicht gespeicherten Dateien und wählen Sie dann **Elektronik → Stereo-Kopfhörerverstärker mit Transistoren → Projekt öffnen**. Wählen Sie in Desktop ein Zielverzeichnis aus; TinyCAD erstellt dort einen Unterordner namens **Amplifier Example**. Wählen Sie im Browser einen Anbieter aus, wenn Sie das Beispiel als Projekt öffnen. Falls Sie sich anmelden müssen, bietet TinyCAD im Projektdialog eine Schaltfläche zum Verbinden an. Google Drive erstellt den Ordner direkt in **My Drive**; OneDrive und Dropbox erstellen ihn im App-Ordner von TinyCAD. Wenn Sie das Beispiel erneut öffnen, wird eine neue Kopie mit einem eindeutigen Ordnernamen erstellt.

Der Stereoschaltplan verweist auf zwei Instanzen derselben Monoschaltung und ein separates Netzteil. Verwenden Sie den [Hierarchie-Leitfaden](../Hierarchical-Designs/#try-the-stereo-amplifier-project), um die drei Zeichnungen zu erkunden.

## Simulationsbeispiele
{: #simulation-examples}

### SPICE-Tutorial
{: #spice-tutorial}

Diese Gruppe begleitet den [SPICE-Kurs mit elf Kapiteln](../SPICE-Tutorial/). Er beginnt mit einem Spannungsteiler und behandelt anschließend Quellen, das Aufladen eines RC-Glieds, AC-Filter, Gleichrichtung mit Dioden, einen rekonstruierten Transistorverstärker und Untersuchungen zum Schaltungsentwurf. Der Eintrag **Hier beginnen — Tutorials verwenden** öffnet den ersten Spannungsteiler und erläutert den Arbeitsablauf.

Die Zeichnungen enthalten eingebettete Symbole, Modelltext, Analyse-Einstellungen und gespeicherte Referenzergebnisse. Daher kann eine Kurve **bereits vor Ihrem ersten Simulationslauf** sichtbar sein. Wählen Sie **Ausführen**, um für die aktuelle Schaltung und deren Einstellungen eine neue Messung zu erstellen. Orientieren Sie sich an den erwarteten Werten im Kapitel und nehmen Sie die vorgeschlagenen Änderungen vor, um zu sehen, warum sich das Ergebnis ändert.

### XSPICE- und Digital-Tutorial
{: #xspice-and-digital-tutorial}

Verwenden Sie für diese Gruppe **TinyCAD Desktop**. Der [XSPICE-Kurs mit sechs Kapiteln](../XSPICE-Tutorial/) behandelt Wahrheitstabellen der Logik, Laufzeitverzögerung, Hazard-Effekte, Flipflops, Zähler, Analog-Digital-Brücken und unbekannte Zustände. XSPICE wird in Browserversionen nicht unterstützt. Ein Browser kann jedoch Zeichnungen mit gespeicherten XSPICE-Ergebnissen zum Anzeigen öffnen.

In den beiden Tutorialgruppen gibt es insgesamt 28 unterschiedliche Simulationszeichnungen. Der zusätzliche Eintrag „Hier beginnen“ verweist auf denselben Spannungsteiler, der im ersten SPICE-Kapitel verwendet wird. Jede Lektion enthält Links zu herunterladbaren `.dzn`-Zeichnungen und zugehörigen `.cir`-Netzlisten als Alternative zum Öffnen der mitgelieferten Kopie. Öffnen Sie `.dzn`-Dateien in TinyCAD; `.cir`-Dateien sind Textdateien, die Sie prüfen oder mit einem kompatiblen externen Simulator verwenden können.

## Experimente aufbewahren
{: #keep-your-experiments}

Das mitgelieferte Original bleibt unverändert, wenn Sie die geöffnete Kopie bearbeiten. Wenn Sie dasselbe mitgelieferte Beispiel erneut öffnen, erhalten Sie einen neuen Ausgangspunkt. Speichern Sie Ihre eigene Zeichnung unter einem neuen Namen, um Änderungen zu erhalten, und speichern Sie Simulationsergebnisse, wenn Sie numerische Nachweise behalten möchten.

Der Bereich **Erläuterung** und die **Simulationsdiagramme** sind unabhängig voneinander. Wenn Sie eines schließen, müssen Sie das andere nicht schließen. In Desktop sind Diagramme über **Ansicht → Diagramme anzeigen** (View → Show Charts) verfügbar; in beiden Produkten können Sie auf der Symbolleiste **Simulation → Diagramme anzeigen** verwenden.

Wenn Sie eine gespeicherte Zeichnung weitergeben, fügen Sie alle zusätzlichen Hinweise bei, die der Leser benötigt. Die mitgelieferte Erläuterung ist dem Öffnen des Beispiels zugeordnet. Verlassen Sie sich nicht darauf, dass sie wiederhergestellt wird, wenn eine gespeicherte Kopie unabhängig geöffnet wird. Textnotizen, die in die Zeichnung selbst eingebettet sind, bleiben Bestandteil der Datei.

Fahren Sie mit [Ihrer ersten Simulation](../Simulation/#run-your-first-simulation) oder [dem Leitfaden für den Einstieg ins Tutorial](../Tutorial-Start-Here/) fort.
