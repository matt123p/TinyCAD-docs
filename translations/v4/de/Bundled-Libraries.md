---
layout: default
---
# Die mitgelieferten Bibliotheken erkunden
{: #explore-the-supplied-libraries}

Mitgelieferte Bibliotheken sind Sammlungen sofort platzierbarer Symbole, die TinyCAD sowohl im Browser als auch in der Desktop-App bereitstellt. Sie decken sowohl Geräteanordnungen als auch elektronische Schaltungen ab. Sie können sie verwenden, ohne sich anzumelden, eine Bibliotheksdatei herunterzuladen oder einen Bibliotheksordner einzurichten.

## Eine Komponente finden und platzieren
{: #find-and-place-a-component}

1. Öffnen Sie den Bibliotheksbereich auf der linken Seite. Ist er eingeklappt, verwenden Sie die Schaltfläche zum Ausklappen.
2. Wählen Sie **Standard**. Mit **Online** wird die Online-Sammlung durchsucht; **Meine Bibliotheken** enthält Ihre eigenen Bibliotheksdateien.
3. Verwenden Sie **Standardbibliothek auswählen** (Choose a standard library), um eine Sammlung auszuwählen. TinyCAD lädt jeweils eine Standardbibliothek und merkt sich Ihre Auswahl auf diesem Gerät.
4. Durchsuchen Sie die Liste oder geben Sie einen Namen oder eine Beschreibung in **Bibliotheken durchsuchen...** (Search libraries...) ein. Für jedes Ergebnis gibt es eine Vorschau der Grafik. Wählen Sie ein Ergebnis aus, um eine größere Vorschau und die Beschreibung anzusehen.
5. Ziehen Sie die Vorschau der Komponente auf die Zeichnung. Positionieren Sie sie auf dem Raster; drücken Sie **Escape** oder klicken Sie mit der rechten Maustaste, wenn Sie mit dem Platzieren von Kopien fertig sind.

Wenn Sie die ausgewählte Bibliothek ändern, werden bereits platzierte Komponenten nicht entfernt. Ihre Definitionen sind in die Zeichnung eingebettet, sodass jemand, der sie öffnet, nicht dieselben Bibliotheken laden muss. Standardbibliotheken sind schreibgeschützt; verwenden Sie [benutzerdefinierte Bibliotheken](../Custom-symbol-libraries/), wenn Sie Ihre eigenen Symbole verwalten möchten.

{% include video-player.html src="/v4/videos/simulation/libraries.mp4" poster="/v4/videos/simulation/libraries.jpg" caption="Wählen Sie eine mitgelieferte Bibliothek aus, suchen Sie nach einem Switch mit acht Ports und ziehen Sie ihn auf eine Zeichnung." %}

## Bibliotheken für Geräte und Anordnungen
{: #equipment-and-layout-libraries}

Diese Bibliotheken zeigen die physische Anordnung von Geräten, Platinen, Klemmen und Buchsen. Sie helfen Ihnen zu erläutern, **was womit verbunden ist**. Sie enthalten keine ausführbare Firmware, mechanische Simulation oder SPICE-Modelle.

| Bibliothek | Inhalt | Typische Verwendung |
| --- | --- | --- |
| **Netzwerkanordnung** — 47 Symbole | Router, Switches und Access Points für Verbraucher; entsprechende 19-Zoll-Rack-Switches, Router, Firewalls, Patchfelder und Blindplatten | Büroverkabelung, Heimnetzwerke und Rackpläne |
| **Eingebettete Prozessoren und Smart Home** — 44 Symbole | Zehn Controllerplatinen, 26 Sensor-/Aktormodule und acht Displays | Prototyping einer Sensorstation, Heimautomatisierung oder eines eingebetteten Projekts |
| **Audio & Musik** — 99 Symbole | Mikrofone, Mischpulte, Schnittstellen, Instrumente, MIDI, Computer, Steckverbinder, Kopfhörer, Lautsprecher, Verstärker und Bühnentechnik | Konzerte, Studios, Podcasts, Heimaufnahmen, Kirchen und Schulen |
| **Test & Messtechnik** — 78 Symbole | Netzgeräte, Lasten, Oszilloskope, Messgeräte, HF-Instrumente, Tastköpfe, Datenerfassung, Heizgeräte, Relais, Steuerungen, Pumpen und Prüfstandsgeräte | Laborverbindungen und Versuchsaufbauten |
| **Motoren & Bewegung** — 66 Symbole | Gleichstrom- und bürstenlose Motoren, Schrittmotoren, Servos, Treiberplatinen, Encoder, Endschalter, Solenoide, elektrische/pneumatische Aktoren und mechanische Teile | Robotik, Automatisierung und Bewegungssteuerungsverdrahtung |
| **Solarenergie und Batterien** — 52 Symbole | Solarmodule, Arrays, Wechselrichter, Batterien, EV-Ladegeräte, Notstromgeräte, Schutz, Überwachung und Verbraucher im Haus | Konzeptionelles Hausenergiesystem und dessen Strom-/Steuerungsverbindungen |

### Netzwerkanordnung
{: #network-layout}

Ethernet-Anschlusspunkte befinden sich jeweils in der Mitte der Buchsen. Ein Punkt steht für **ein vollständiges Kabel** und nicht für acht einzelne Ethernet-Leiter. Desktop-Switches umfassen 4, 5, 8, 16 und 24 Kupferports, einschließlich PoE- und gemischter Kupfer-/Glasfaseroptionen. Racklayouts umfassen Anordnungen mit 8/16/24/48 Ports und SFP+-Uplinks mit zwei oder vier Käfigen sowie zusätzliche allgemeine Planungsanordnungen mit 10 und 32 Kupferports. Betrachten Sie diese als verfügbare Symboloptionen, nicht als Aussage, dass alle Anordnungen gleichermaßen üblich sind. Lesen Sie den Symbolnamen und die Beschriftungen der Frontplatte, um die benötigte Portanzahl und Uplink-Anordnung auszuwählen.

Die 19-Zoll-1U-Panels haben dieselbe Größe. Behalten Sie ihren Standardskalierungsfaktor bei und stapeln Sie sie vertikal im Abstand von **120 Zeichnungseinheiten**, um ein Rack zu bilden. Das [Beispiel eines kleinen Büronetzwerks](../Bundled-Examples/#equipment-and-layout-examples) zeigt vier passende Panels und längere Leitungen zu einem Access Point und einem Switch auf dem Schreibtisch. Zeichnen Sie jedes Patchkabel bis zum Anschlusspunkt seiner Buchse; die Grafik des Panels verbindet unterschiedliche Buchsen nicht automatisch intern.

### Eingebettete Prozessoren und Smart Home
{: #embedded-processors-and-smart-home}

Zu den Controllerplatinen gehören ESP32 DevKitC V4, ESP32-S3 DevKitC-1, NodeMCU ESP8266, LOLIN D1 mini, Raspberry Pi 3/4/5 sowie Varianten von Arduino Uno/Nano/Mega. Die Sensormodule umfassen Temperatur-, Feuchtigkeits-, Licht-, Druck-, Berührungs- und Passiv-Infrarot-Sensoren sowie Ausgänge wie Summer. Die PCB, die Header-Pads und die Pinbeschriftungen bleiben sichtbar; ein kleines Funktionssymbol kennzeichnet den Sensor anstelle eines anonymen Chip-Rechtecks.

Zu den Displayoptionen gehören ein I2C LCD1602 und ein 128×64-OLED, ein Waveshare 1.8-inch SPI LCD und ein 2.8-inch capacitive touch LCD, ein Nextion 2.8-inch UART touch display sowie Waveshare 2.13/2.9/4.2-inch e-paper assemblies. Jedes Symbol vereint zwei Ansichten **eines Geräts**: die Bildschirmseite links und die rückseitigen Kontakte/Header rechts. Nur die rückseitigen Kontakte sind elektrische Anschlusspunkte. Wiederholte Header können dieselben Hardwaresignale bereitstellen; sie sind keine zusätzlichen unabhängigen Kanäle. Beachten Sie die Beschriftungen und die angegebene Revision.

Prüfen Sie vor dem Verdrahten die angegebene Platinenrevision. Bei Raspberry Pi-Headern sind **physische Pinnummern und BCM-GPIO-Namen unterschiedliche Nummerierungssysteme**. Die Pinpositionen der Platine helfen bei einem Verdrahtungsplan, aber die Grafik ist weder ein PCB-Footprint noch eine Fertigungszeichnung. Versorgungsschienen, Logikpegel, Stromgrenzwerte und Pull-ups müssen weiterhin anhand der Dokumentation des tatsächlichen Moduls geprüft werden.

### Audio-, Labor- und Bewegungsanschlüsse
{: #audio-laboratory-and-motion-connections}

Bei Audiodiagrammen stehen die meisten Buchsen für vollständige Kabel. Beschriften Sie Mikrofon-, Line-, Lautsprecher-, Kopfhörer- und MIDI-Verbindungen, damit ihr Zweck klar ist. Ein eingezeichneter Steckverbinder stellt nicht sicher, dass zwei Geräte kompatible Pegel, symmetrische Verdrahtung oder passende Phantomspeisungsanforderungen haben.

Labor- und Bewegungssymbole unterscheiden zwischen einzelnen elektrischen Leitern, vollständigen Kabeln und Flüssigkeitsschläuchen. BNC-/USB-Verbindungen stehen beispielsweise für Kabel, während die Stromversorgungs-, Logik- und Motoranschlüsse eines Motortreibers separate Leiter sind. Rein mechanische Teile können ohne elektrische Klemmen auskommen. Verwenden Sie die Pinbeschriftungen und die Symbolbeschreibung, statt anzunehmen, dass jedes sichtbare Merkmal ein Anschluss ist.

**Symbole für Test- und Messtechnikgeräte sind Abbildungen für einen Aufbauplan.** Verwenden Sie für Instrumente, die simulierte Signale erfassen, **Simulation → Laborgeräte** (Lab Equipment); siehe [Quellen und virtuelle Instrumente](../Simulation-Sources-and-Instruments/).

Solarsymbole stehen für vollständige Kabel oder logische Verbindungen. Sie beschreiben die Systemarchitektur; sie legen keine einzelnen Installationsklemmen, Kabelbemessungswerte oder ein vollständiges Schutzkonzept fest.

## Bibliotheken mit Simulationsmodellen
{: #libraries-with-simulation-models}

Verwenden Sie diese Sammlungen, wenn Sie eine [Schaltungssimulation ausführen](../Simulation/) möchten.

| Bibliothek | Inhalt | Modellierungszweck |
| --- | --- | --- |
| **SPICE-Grundlagen** — 29 Symbole | Passive Bauelemente, Quellen, Dioden, LEDs, Transistoren, Transformator, Resonatoren, 741, LM358 und LM324 | Analoge Komponenten mit einem [mitgelieferten Modell und voreingestellter Pinzuordnung](../Bundled-SPICE-Models/) |
| **Digitallogik** — 28 Symbole | Gatter, Zähler und Speicher | Konfigurierbares Logikverhalten, implementiert mithilfe portabler analoger SPICE-Modelle |
| **Funktionsblöcke** — 17 Symbole | ADC/DAC, Kommunikationsschnittstellen, Zustandsautomaten und programmierbare I/O-Blöcke | Verhalten auf Systemebene erkunden, ohne einen vollständigen Chip zu implementieren |
| **Sensoren und Schnittstellen** — 10 Symbole | Modellierte Sensoren, ein Testpunkt, ein Analogschalter und ein AM-Modulator | Einen konfigurierten Anregungsreiz mit dem elektrischen Ausgang in Beziehung setzen |

Diese Modelle sind Näherungen zur Erkundung des Verhaltens. Sie garantieren nicht die Leistungsmerkmale eines Geräts eines bestimmten Herstellers. Die funktionalen Mikrocontroller-, PLC- oder FPGA-Blöcke führen weder Firmware noch HDL aus. Die Bibliothek **Digitallogik** verwendet analoge Verhaltensmodelle und kann im Browser ausgeführt werden; der separate [XSPICE-Kurs](../XSPICE-Tutorial/) verwendet die ereignisgesteuerte Engine der Desktop-Version.

Lesen Sie die Eigenschaften, Einheiten und Pinzuordnung jedes Modells. Logikmodelle können verborgene Versorgungspins namens **VCC** und **VSS** haben. Stellen Sie die entsprechenden Versorgungsnetze bereit und verbinden Sie **VSS** mit der SPICE-Masse **0**. Ein Label mit dem Wort GND erzeugt nicht von selbst den Knoten 0.

## Verdrahtung eindeutig gestalten
{: #make-wiring-unambiguous}

Lassen Sie das Raster eingeschaltet und schließen Sie Leitungen an den tatsächlichen Anschlusspunkten ab. Eine Leitung, die eine nicht zugehörige Buchse oder den Endpunkt einer anderen Leitung berührt, kann eine elektrische Verbindung herstellen. Führen Sie die Leitung um solche Punkte herum; eine scheinbar ordentliche Linie reicht nicht aus, um die beabsichtigte Netzliste sicherzustellen.

Nicht verwendete Gerätebuchsen können offen bleiben. Einige Hinweise der Schaltungsprüfung zu Leitungen, die in die Umrisse physischer Panels hineinlaufen, sind bei diesen Zeichnungen zu erwarten; unbeabsichtigte Kurzschlüsse und Knoten müssen jedoch korrigiert werden. Siehe [Leitungen](../Wires/) für elektrische Verbindungen und [Mitgelieferte Beispiele](../Bundled-Examples/) für ausgearbeitete Anordnungen mit diesen Sammlungen.
