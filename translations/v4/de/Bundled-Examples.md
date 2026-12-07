---
layout: default
---
# Mitgelieferte Beispiele
{: #bundled-examples}

Mit TinyCAD mitgelieferte Beispiele sind bearbeitbare Zeichnungen. Sie zeigen die Verwendung der Bibliotheken, erläutern Anschlussmöglichkeiten und enthalten Schaltungen für die [Simulationstutorials](../Simulation-Tutorials/). Sie müssen die Symbole nicht separat herunterladen.

## Ein Beispiel öffnen
{: #open-an-example}

<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Browser
{: #browser}

Wählen Sie rechts in der dunklen Titelleiste **Beispiel öffnen**. Wenn Sie ein Beispiel mit Anleitungen geöffnet haben, wird daneben **Erläuterung** angezeigt. Über diese Schaltfläche können Sie den Erläuterungsbereich ein- oder ausblenden.

### Desktop-App
{: #desktop-app}

Wählen Sie **Datei → Beispiel öffnen**. Mit **Ansicht → Erläuterung anzeigen** können Sie die Anleitungen zum aktuellen Beispiel ein- oder ausblenden. Der Befehl ist nicht verfügbar, wenn der Zeichnung keine Erläuterung zugeordnet ist.

</div>

1. Wählen Sie **Elektronik**, **Schaltpläne**, **SPICE-Tutorial** oder **XSPICE- und Digital-Tutorial**.
2. Wählen Sie ein Beispiel aus, um die Vorschau und Beschreibung anzuzeigen.
3. Wählen Sie bei einem einzelnen Schaltplan **Zeichnung öffnen** und bestätigen Sie gegebenenfalls die Meldung zu nicht gespeicherten Änderungen.
4. Lesen Sie die Erläuterung, prüfen Sie die Verbindungen und probieren Sie Änderungen aus. Verwenden Sie **Speichern unter**, um Ihre Version zu speichern.

Wählen Sie **Alle Gruppen**, um zur Gruppenliste zurückzukehren.

{% include video-player.html src="/v4/videos/simulation/examples.mp4" poster="/v4/videos/simulation/examples.jpg" caption="Öffnen Sie das Netzwerkbeispiel und zeigen Sie die Erläuterung neben der Zeichnung an." %}

## Beispiele für Geräte und Anordnungen
{: #equipment-and-layout-examples}

Öffnen Sie **Elektronik**, um den ursprünglichen Transistorverstärker und die ESP32-Station anzuzeigen. Die übrigen Zeichnungen in dieser Tabelle finden Sie unter **Schaltpläne**.

| Zeichnung | Was sie veranschaulicht | Vorschläge zum Ausprobieren |
| --- | --- | --- |
| **Transistorverstärker** | Den ursprünglichen Transistorverstärker-Schaltplan AMP.dsn | Verfolgen Sie die Vorspannungs- und Signalpfade. Eine modellierte, ausführbare Rekonstruktion finden Sie in [Kapitel 7 des SPICE-Tutorials](../SPICE-Tutorial-07/). |
| **Netzwerk für ein kleines Büro** | Router, PoE-Switch, Patchpanel und Blindpanel in einem Rack sowie ein ISP-Terminal, Access Point und Desktop-Switch | Verfolgen Sie die Uplink-Verbindung des Racks und die Kabelwege im Büro; fügen Sie ein weiteres passendes 1U-Panel hinzu. |
| **ESP32-Klima- und Anzeigestation** | Verbindungen zwischen Controller, Sensor und Anzeigemodul | Verfolgen Sie die beschrifteten Stromversorgungs- und Signalanschlüsse und passen Sie anschließend die gewählten Module an. |
| **Solar- und Batterieplanung für ein Haus** | Solarstromerzeugung, Speicherung und Energieanlagen eines Hauses auf einer A3-Seite | Verfolgen Sie die Strompfade getrennt von den Überwachungs- und Steuerungsverbindungen. |
| **Podcaststudio für zwei Personen** | Mikrofone, Mischpult/Audiointerface, Aufnahmecomputer und Abhöranlage | Verfolgen Sie die Mikrofoneingänge, den Aufnahmeausgang und die Kopfhörerleitungen. |
| **Prüfstand für Gleichstromlast und Wellenform** | Anschlüsse von Netzteil, Last, Signalgenerator, Oszilloskop und Messgerät | Unterscheiden Sie vollständige Instrumentenkabel von einzelnen Leitern. |
| **Prüfstand für Gleichstrommotor und Endlagensteuerung** | Motortreiber, Getriebemotor, Steuerungsanschlüsse und Endschalter | Verfolgen Sie die Motorversorgung getrennt von den PWM-/Richtungssignalen und den Endlagensignalen. |

Die sechs Geräteanordnungen enthalten Erläuterungen zu ihren Verbindungen, Annahmen und möglichen Erweiterungen. Beim Büronetzwerk, der Solar- und Batterieplanung sowie dem Podcaststudio werden außerdem bearbeitbare [Netzlistentypen](../Netlist-Editor/#what-you-can-do-in-netlist-types) verwendet, um Kabelgruppen anhand von Farbe und Stärke zu unterscheiden. Es handelt sich um physische/Systemzeichnungen ohne SPICE-Modelle. Der ursprüngliche Verstärker ist ebenfalls ein Zeichnungsbeispiel; durch das Öffnen wird er nicht automatisch zu einer ausführbaren Simulation.

Offene Buchsen können beabsichtigt sein. Drähte, die andere Anschlusspunkte oder Buchsen berühren, bilden tatsächliche Verbindungen. Prüfen Sie diese daher sorgfältig, wenn Sie eine Anordnung anpassen. Eingebettete Grafiken und Pins machen diese Beispiele portabel, ersetzen aber nicht die Anschlussdokumentation des tatsächlichen Geräts.

## Projekt: Stereo-Kopfhörerverstärker mit Transistoren
{: #stereo-transistor-headphone-amplifier-project}

Dieses Beispiel ist in TinyCAD Desktop und TinyCAD Web mit Google Drive, Microsoft OneDrive oder Dropbox sowie in der Dateisystem-Edition Workspace verfügbar. Speichern oder schließen Sie alle ungespeicherten Dateien und wählen Sie dann **Elektronik → Stereo-Kopfhörerverstärker mit Transistoren → Projekt öffnen**. In Desktop wählen Sie einen Speicherort aus; TinyCAD erstellt dort einen Unterordner namens **Amplifier Example**. Im Browser wählen Sie beim Öffnen des Beispiels als Projekt einen Anbieter aus. Wenn Sie sich anmelden müssen, bietet TinyCAD im Projektdialog eine Verbindungsschaltfläche an. Google Drive erstellt den Ordner direkt in **Meine Ablage**; OneDrive und Dropbox erstellen ihn im App-Ordner von TinyCAD. Wenn Sie das Beispiel erneut öffnen, wird eine neue Kopie mit einem eindeutigen Ordnernamen erstellt.

Der Stereoschaltplan ist mit zwei Instanzen derselben Monoschaltung und einem separaten Netzteil verknüpft. Nutzen Sie den [Rundgang durch die Hierarchie](../Hierarchical-Designs/#try-the-stereo-amplifier-project), um die drei Zeichnungen zu erkunden.

## Simulationsbeispiele
{: #simulation-examples}

### SPICE-Tutorial
{: #spice-tutorial}

Diese Gruppe folgt dem [SPICE-Kurs mit elf Kapiteln](../SPICE-Tutorial/). Er beginnt mit einem Spannungsteiler und behandelt anschließend Quellen, RC-Ladevorgänge, Wechselstromfilter, Gleichrichtung mit Dioden, einen rekonstruierten Transistorverstärker und Untersuchungen zum Schaltungsentwurf. Der Eintrag **Hier beginnen — Tutorials verwenden** öffnet den ersten Spannungsteiler und erläutert den Arbeitsablauf.

Die Zeichnungen enthalten eingebettete Symbole, Modelltext, Analyseeinstellungen und gespeicherte Referenzergebnisse. Daher kann eine Kurve **schon vor Ihrem ersten Lauf** sichtbar sein. Wählen Sie **Ausführen**, um eine neue Datenerfassung für Ihre aktuelle Schaltung und deren Einstellungen durchzuführen. Folgen Sie den im Kapitel angegebenen Sollwerten und nehmen Sie die vorgeschlagenen Änderungen vor, um zu sehen, warum sich das Ergebnis ändert.

### XSPICE- und Digital-Tutorial
{: #xspice-and-digital-tutorial}

Verwenden Sie für diese Gruppe **TinyCAD Desktop**. Der [sechsteilige XSPICE-Kurs](../XSPICE-Tutorial/) behandelt logische Wahrheitstabellen, Ausbreitungsverzögerung, Hazards, Flipflops, Zähler, Analog-Digital-Brücken und unbekannte Zustände. XSPICE wird in Browser-Versionen nicht unterstützt. Ein Browser kann Zeichnungen mit gespeicherten XSPICE-Ergebnissen weiterhin zur Ansicht öffnen.

In den beiden Tutorialgruppen gibt es insgesamt 28 verschiedene Simulationszeichnungen. Der zusätzliche Eintrag „Hier beginnen“ verweist auf denselben Spannungsteiler wie das erste SPICE-Kapitel. Jede Lektion enthält Links zu herunterladbaren `.dzn`-Zeichnungen und zugehörigen `.cir`-Netzlisten als Alternative zum Öffnen der mitgelieferten Kopie. Öffnen Sie `.dzn`-Dateien in TinyCAD; `.cir`-Dateien enthalten Text zum Prüfen oder zur Verwendung mit einem kompatiblen externen Simulator.

## Eigene Versuche behalten
{: #keep-your-experiments}

Das mitgelieferte Original bleibt unverändert, wenn Sie seine geöffnete Kopie bearbeiten. Wenn Sie dasselbe mitgelieferte Beispiel erneut öffnen, erhalten Sie einen neuen Ausgangspunkt. Speichern Sie Ihre Zeichnung unter einem neuen Namen, um Änderungen beizubehalten, und speichern Sie Simulationsergebnisse, wenn Sie numerische Nachweise festhalten möchten.

Der Bereich **Erläuterung** und die **Simulationsdiagramme** sind unabhängig voneinander. Sie müssen nicht beide schließen. In Desktop sind Diagramme über **Ansicht → Diagramme anzeigen** verfügbar; in beiden Produkten können Sie auf der Symbolleiste **Simulation → Diagramme anzeigen** verwenden.

Wenn Sie eine gespeicherte Zeichnung weitergeben, fügen Sie alle zusätzlichen Hinweise hinzu, die Ihre Leser benötigen. Die mitgelieferte Erläuterung ist dem Öffnen des Beispiels zugeordnet. Verlassen Sie sich nicht darauf, dass sie wiederhergestellt wird, wenn eine gespeicherte Kopie unabhängig geöffnet wird. Die in die Zeichnung selbst eingebetteten Textnotizen bleiben Bestandteil der Datei.

Fahren Sie mit [Ihrer ersten Simulation](../Simulation/#run-your-first-simulation) oder dem [Leitfaden zum Einstieg ins Tutorial](../Tutorial-Start-Here/) fort.
