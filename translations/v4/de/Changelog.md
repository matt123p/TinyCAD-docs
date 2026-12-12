---
layout: default
---
# TinyCAD-Änderungsprotokoll
{: #tinycad-changelog}

## Unveröffentlicht
{: #unreleased}

- Verbinden Sie [Google Drive, Microsoft OneDrive oder Dropbox](../Cloud-storage/) über das Kontomenü. OneDrive und Dropbox verwenden einen dedizierten TinyCAD-App-Ordner; Google Drive verwendet dateibasierten Zugriff. TinyCAD fordert Sie zur Anmeldung auf, wenn Sie eine Cloud-Datei eines nicht verbundenen Anbieters öffnen. Sie können sich auch direkt über die Projektauswahl anmelden. Es kann jeweils nur ein Anbieter verbunden sein. Eine dezente Aktivitätsanzeige weist auf ausstehende Cloud-Vorgänge hin.
- **Datei → Öffnen** und **Zuletzt geöffnet** bleiben innerhalb eines Projekts verfügbar. Dateien außerhalb des Projekts werden in einer separaten Ansicht oder einem separaten Tab in den Editionen Browser, Desktop und Workspace geöffnet.
- Die Benutzeroberflächenübersetzungen umfassen alle neun unterstützten Sprachen, einschließlich Projektquellcodeverwaltung, Simulation und Bedienelementen für KI-Verbindungen.

- [Der Projektmodus](../Projects/) ist in Desktop und Workspace sowie mit Google Drive, Microsoft OneDrive oder Dropbox verfügbar. Ziehen Sie lokale Dateien in den Projektexplorer, um sie in das Projekt oder einen Unterordner zu kopieren. Verwenden Sie im Cloud-Speicher des Browsers **Projekt öffnen**, um ein Projekt zu öffnen, zu erstellen oder in den Papierkorb zu verschieben.
- Die [Willkommensseite](../Getting-started/#welcome-page) und die Dateimenüs zeigen zuletzt verwendete Projekte getrennt von eigenständigen Zeichnungen an. Die Willkommensseite enthält außerdem Anleitungen und Hilfe aus der Community.
- [Hierarchische Entwürfe](../Hierarchical-Designs/) können auf Zeichnungen innerhalb eines Projekts verweisen. Durchsuchen Sie das **Hierarchie**-Panel und verwenden Sie die [Design Rule Check](../Design-Rules-Check/), um Fehler in verknüpften Dateien zu finden. Entdecken Sie eine funktionierende Hierarchie im [Beispiel eines Stereo-Verstärkers](../Bundled-Examples/#stereo-transistor-headphone-amplifier-project).
- Die Desktop-[Quellcodeverwaltung](../Project-Source-Control/) umfasst einen Branch-Graphen und Bedienelemente zum Erstellen, Wechseln und Zusammenführen von Branches.
- Ändern Sie [Schriftart und Größe von Symbolattributen](../Component-properties/#change-the-font-and-size-of-symbol-attributes) für ausgewählte Symbole oder legen Sie zeichnungsweite Standardwerte fest. Verwenden Sie [Drahteigenschaften](../Netlist-Editor/), um den Typ des verbundenen Netzes zu ändern.
- Verwenden Sie **Speichern unter**, um festzulegen, wo [Stücklisten](../Bill-Of-Materials/), [Netzlisten](../Generate-Netlist/) und [VHDL-Dateien](../VHDL-output/) in Desktop, Workspace und verbundenem Cloud-Speicher gespeichert werden. Desktop-Projekte merken sich die Exportziele für jedes Schaltbild. Die Browsersymbolleiste gruppiert SVG und PDF unter **Exportieren** und die Ausgabe von Netzlisten, SPICE und VHDL unter **Generieren**.

## v4.1.2 — 24. November 2026
{: #v412--24-november-2026}
{: #v412}

Diese Version stellt das direkte Drucken unter Windows wieder her, verbessert die Namen von Standardsymbolen und erweitert den mitgelieferten SPICE-Modellkatalog.

### Drucken und Seiteneinrichtung
{: #printing-and-page-setup}

- Die [Desktop-Druckvorschau](../Printing/) ermöglicht die Auswahl von Blättern und das Speichern von Drucker, Papierformat, Ausrichtung, Anzahl der Exemplare, Farbmodus und Einstellungen für beidseitigen Druck. **Drucken** sendet die ausgewählten Blätter direkt an den gewählten Drucker oder den Systemstandarddrucker.
- **Erweitert drucken…** öffnet ein PDF der ausgewählten Blätter. Unter Linux öffnet TinyCAD außerdem den Systemdruckdialog und lässt das PDF geöffnet, wenn Sie abbrechen. Direktes Drucken funktioniert auch, wenn TinyCAD über Werkzeuge wie den VS Code Snap unter GNOME Wayland gestartet wird.
- [Papierformat](../Page-Size/) akzeptiert Maße in Millimetern oder Zoll.

### Symbole und Beispiele
{: #symbols-and-examples}

- Neu platzierte Symbole aus der Standardbibliothek zeigen standardmäßig ihr bearbeitbares Feld **Name** an. Doppelte Namensbeschriftungen wurden aus ihrer Grafik entfernt.
- Die mitgelieferten Geräte- und Netzwerkzeichnungen veranschaulichen Markdown-Formatierung in ihren Notizen.

### Simulation
{: #simulation}

- Durchsuchen Sie [mitgelieferte SPICE-Modelle](../Bundled-SPICE-Models/) offline im Symboleditor oder an einer platzierten Komponente. Alle 29 Symbole aus SPICE Essentials verfügen über verknüpfte Modelle und voreingestellte Pin-Zuordnungen, darunter OpenJellyBean-Modelle für den LM358 und LM324.
- Wenn SPICE-Unterstützung angefragt wird, kann der Desktop-[KI-Assistent](../AI-Assistant/) den Katalog durchsuchen, Modelltext und Pin-Zuordnungen prüfen sowie ein Modell zuweisen oder festlegen.
- Der [KiCad-Symbolimport](../Importing-Symbols-from-KiCAD/) bewahrt unterstützte eingebettete oder zugehörige SPICE-Modelle als bearbeitbare Custom-Definitionen auf, einschließlich Pin-Zuordnungen und Parameterüberschreibungen.
- Standardbauteile in den SPICE- und XSPICE-Tutorials verwenden verknüpfte Modelle und behalten ihre ursprünglichen Simulationsergebnisse bei.

[Versionsdownloads](https://github.com/matt123p/TinyCADv4/releases/tag/v4.1.2)

## v4.1.1 — 20. November 2026
{: #v411--20-november-2026}
{: #v411}

- Der Linux-Snap-Start wurde behoben, indem die Electron-Laufzeitbibliotheken mitgeliefert und XWayland auf Wayland-Desktops verwendet werden.

[Versionsdownloads](https://github.com/matt123p/TinyCADv4/releases/tag/v4.1.1)

## v4.1.0 — 18. November 2026
{: #v410--18-november-2026}
{: #v410}

### Hinzugefügt
{: #added}

- [KI-gestützte Bearbeitung von Symbolen, Bibliotheken und Schaltungen](../AI-Assistant/), einschließlich angehängter Datenblätter/Bilder, mitgelieferter und Online-Symbolsuche, direkter Änderungen am aktiven Dokument, rückgängig machbarer Änderungen, Anbieter-/Modelleinstellungen und lokaler Ollama-Verbindungen.

- [Integrierte Simulation](../Simulation/) mit lokalem ngspice im Browser und in Desktop, einschließlich Arbeitspunkt-, Transienten-, AC-, DC-Sweep-, Rausch-, Übertragungsfunktions- und Pol-Nullstellen-Analysen. [Ereignisgesteuertes XSPICE](../XSPICE/) wird in Desktop unterstützt.
- [Quellen, Messsonden und virtuelle Messgeräte](../Simulation-Sources-and-Instruments/), darunter Oszilloskope, Multimeter, Funktionsgeneratoren und Labornetzteile.
- [Circuit Explorer](../Simulation-Charts-and-Measurements/) zum Abstimmen, für Sweeps, benannte Messungen, Anforderungen, DC-Überlagerungen, Toleranzanalysen, Testfälle sowie Leistungs- und Belastungsuntersuchungen.
- [Komprimierte `.dzn`-Zeichnungen](../Simulation/#dzn-simulation-drawings), in denen Schaltung, Modelle, Simulationseinstellungen und optionale Ergebnisse zusammengefasst sind. Verlauf und Ergebnise können verglichen und geteilt werden; beim Speichern ohne Ergebnisse entsteht eine kleinere Kopie.
- [Mitgelieferte Bibliotheken](../Bundled-Libraries/) für Netzwerklayouts, Embedded-Boards und Smart-Home-Module, Audio, Laborgeräte, Motoren/Bewegung und Solar-/Batterieplanung sowie modellierte SPICE-, Logik-, Funktions- und Sensorkollektionen. Wählen Sie diese im Bibliotheksauswahldialog auf der Registerkarte Standard aus.
- [Sieben bearbeitbare Zeichnungsbeispiele](../Bundled-Examples/) zu den Themen ursprünglicher Transistorverstärker, Büronetzwerk, ESP32-Klima-/Anzeigestation, Solar-/Batteriehaus, Podcast-Studio, Laborarbeitsplatz und Motorsteuerungsarbeitsplatz, mit eingebetteten Symbolen und Erläuterungen.
- [SPICE- und XSPICE-Tutorials](../Simulation-Tutorials/): elf analoge und sechs digitale Kapitel mit 28 unterschiedlichen ausführbaren Zeichnungen, Modelldefinitionen, Analyseeinstellungen und gespeicherten Referenzaufnahmen.
- [Aufräumen des Layouts](../Layout-Tidy-Up/) für ganze Blätter oder ausgewählte Elemente, mit niedriger/mittlerer/hoher Stärke, Abbruchmöglichkeit, Verbindungsprüfungen und einmaligem Rückgängigmachen.

### Geändert
{: #changed}

- Beispiel öffnen und Erklärung befinden sich in der Browser-Titelleiste. Desktop bietet Datei → Beispiel öffnen und Ansicht → Erklärung anzeigen.
- Das Menü Ansicht in Desktop enthält Diagramme anzeigen; der Simulationsschalter in der Symbolleiste behält seinen Diagrammschalter bei.
- Automatisches Layout befindet sich neben Simulation in der Symbolleiste und ist auch im Menü Werkzeuge von Desktop verfügbar.

### Behoben
{: #fixed}

- Ziehbare Vorschauen der Komponentengrafiken in den Ergebnissen der Auswahldialoge Standard, Meine Bibliotheken und Online wiederhergestellt.
- Grafiken von Embedded-Controllern, Sensoren und Displays auf praxistaugliche Seitengrößen verkleinert, wobei Pin-Identitäten und Verdrahtungspositionen erhalten bleiben.
- Verhindert, dass Layoutänderungen unerwünschte Verbindungen an Drahtenden, Knicken oder Buchsen erzeugen; Pin-Ausgänge verbessert und unnötige Umwege entfernt.
- Kleine Klemmenbeschriftungsfelder, die Text in Labor- und Bewegungssteuerungssymbolen überlagern, entfernt und die betroffenen Beispiele aktualisiert.
- Fehlerberichte und Diagnosen der Simulation, Verstärkerläufe im Browser, Diagramm-Pop-outs und unabhängige Beispiel-Erklärungsfenster verbessert.
- Seitenhintergrundfarbe auch bei ausgeblendeten Linealen angewendet und einen Absturz bei der Auswahl ausgeblendeter Pins behoben.

### Handbuch
{: #manual}

- Eine [Anleitung zu Bildern](../Images/) hinzugefügt, die Kopieren und Einfügen, Dateiimport und Formatkonvertierung, festes Seitenverhältnis, Pixelbeschneidung und das Speichern von Bildern mit der Zeichnung behandelt.

- Eine vollständige [Anleitung zum KI-Assistenten](../AI-Assistant/) hinzugefügt, die das Erstellen von Symbolen/Bibliotheken und Schaltungen, die Einrichtung von Anbietern mit Screenshots, lokales Ollama, Dokumentanhänge, Beispiel-Prompts und die Prüfung generierter Ergebnisse behandelt.

- Anleitungen zum Auffinden und Verwenden mitgelieferter Bibliotheken und Beispiele hinzugefügt und die ausschließlich auf den Export ausgerichtete SPICE-Beschreibung durch den Ablauf der integrierten Simulation ersetzt.
- Referenzen zu Analysen, Modellen, Messgeräten, Diagrammen, Messungen und Fehlerbehebung sowie Links zur offiziellen ngspice- und XSPICE-Dokumentation hinzugefügt.
- Die vollständigen vorhandenen Kurse, herunterladbaren Zeichnungen/Netzlisten und zehn Videoanleitungen zu Bibliotheken, Beispielen, Layoutbereinigung, Mehrblattverbindungen und SPICE aufgenommen.
- [Funktionsunterschiede](../Feature-Differences/) klargestellt, darunter `.dzn` und die Markdown-Textfeldkompatibilität sowie die XSPICE-Unterstützung im Browser.
- Das Handbuch in allen acht unterstützten Sprachen aktualisiert, einschließlich Navigation, neuer Referenzseiten, Tutorialtexten und Videountertiteln.

[Versionsdownloads](https://github.com/matt123p/TinyCADv4/releases/tag/v4.1.0)

## v4.0.11
{: #v4011}
{: #v4011}

Diese Version ergänzt formatierte Markdown-Notizen, Vektorausgabe im SVG-Format und Steuerelemente für die Drahtführung.

- [Markdown-Textfelder](../Text/#markdown-text-boxes): formatierte Notizen mit Listen, Aufgabenlisten und Codeblöcken; derselbe Vektorrenderer für die Zeichnung, den SVG-Export und PDF.
- Die Live-Quelltextformatierung lässt bearbeitbare Markierungen sichtbar und folgt der gewählten Grundschriftart, mit entsprechender Cursorposition, Auswahl und Zeilenumbruch.
- [Drahtführungsmodi](../Wires/#wire-routing-modes): eine kompakte Auswahl für 90°-, 45°- und freie Führung, die eine aktive Vorschau beibehält.
- Die Lupentaste wird erst nach einer Touch-Eingabe auf der Zeichenfläche angezeigt.

## v4.0.10 — 6. November 2026
{: #v4010--6-november-2026}
{: #v4010}

- Die Editor-Symbolleiste bleibt sichtbar, wenn Bibliotheks- oder Schaltbildbereiche mehr vertikalen Platz benötigen.

## v4.0.9 — 4. November 2026
{: #v409--4-november-2026}

### Hinzugefügt
{: #added-1}

- [Touch-Steuerung](../Touch-controls/), einschließlich direkter Bearbeitung, Schwenken mit zwei Fingern
  und Pinch-Zoom sowie einer Vergrößerungslupe mit Steuerelementen für Klicken, Ziehen/Ablegen, Menü und Schließen
  zur präzisen Platzierung.
- [Größenveränderbarer Bibliotheksbereich und Symbolsortierung](../Using-Symbol-Libraries/),
  einschließlich alphabetischer Sortierung der Suchergebnisse.
- [Vorübergehendes Ausblenden ausgewählter Objekte](../Searching-your-Drawing/#temporarily-hiding-objects)
  und ein Befehl zum Wiederherstellen aller ausgeblendeten Objekte auf dem aktuellen Blatt.
- Polnische Benutzeroberflächenübersetzung und übersetzter Text im Dialogfeld Symbol ersetzen.

### Behoben
{: #fixed-1}

- [Rasteranzeige und Einrasten](../Snap-to-Grid/) funktionieren unabhängig voneinander, und
  die Tastaturbewegung berücksichtigt deaktiviertes Einrasten.
- Bitmapbilder werden in platzierten Bibliothekssymbolen dargestellt.
- [Esc bricht Zeichen- und Platzierungsvorgänge ab](../Shortcuts/), auch wenn
  Steuerelemente der Symbolleiste den Fokus haben.
- Beim Abbrechen der Desktop-Abfrage zu nicht gespeicherten Änderungen wird das ausstehende Beenden aufgehoben.
- Pinch-Zoom auf der Zeichenfläche verstärkt den Browser-Seitenzoom nicht mehr.
- Positionierung der Touch-Lupe, Zeigerrückmeldung, Gestenverarbeitung und Ziehen verbessert.
- Verhalten der Info-Dialogfelder unter Desktop und macOS verbessert.

### Paketierung und Wartung
{: #packaging-and-maintenance}

- Abhängigkeiten aktualisiert, um Sicherheitslücken zu beheben.
- Linux-ARMv7-Pakete entfernt, da die Electron-Laufzeit Linux x64 und ARM64 unterstützt. Snap-Pakete zielen auf x64, Debian-Pakete auf x64 und ARM64.

[Versionsdownloads](https://github.com/matt123p/TinyCADv4/releases/tag/v4.0.9)
· [Quellcodeänderungen](https://github.com/matt123p/TinyCADv4/compare/v4.0.8...v4.0.9)

## v4.0.8 — 3. Mai 2026
{: #v408--3-may-2026}

- Drehung von Stromversorgungssymbolen beim Speichern und erneuten Öffnen einer Zeichnung behoben.
- Drahtnetztypen beim Speichern und Laden beibehalten, damit Drahtfarben konsistent bleiben.

[Versionsdownloads](https://github.com/matt123p/TinyCADv4/releases/tag/v4.0.8)
· [Quellcodeänderungen](https://github.com/matt123p/TinyCADv4/compare/v4.0.7...v4.0.8)

## v4.0.7 — 13. April 2026
{: #v407--13-april-2026}

- Drucken in der Desktop-Anwendung behoben.
- Pinch-Zoom-Verhalten verbessert, um unkontrolliertes Zoomen zu verhindern.
- Serverseitiges Rendern von Bibliothekssymbolen hinzugefügt.
- Tagging von Produktions-Builds und Erstellung von GitHub-Releases automatisiert.

[Versionsdownloads](https://github.com/matt123p/TinyCADv4/releases/tag/v4.0.7)
· [Quellcodeänderungen](https://github.com/matt123p/TinyCADv4/compare/4.0.6...v4.0.7)

## v4.0.6 — 29. März 2026
{: #v406--29-march-2026}

Diese Version umfasst die Entwicklungsänderungen unter Version 4.0.5; es gibt
kein separates Tag 4.0.5 und kein veröffentlichtes GitHub-Release.

### Hinzugefügt
{: #added-2}

- Automatische Drahtführung.
- Symbol ersetzen zum Umwandeln einer vorhandenen Komponente in ein anderes Bibliothekssymbol.
- Automatisches Scrollen beim Ziehen nahe dem Rand der Zeichnung.
- Doppelklicken wählt einen vollständigen Draht aus; dreimaliges Klicken wählt über
  Verbindungspunkte und T-Verzweigungen hinaus.
- Eine Option zum Deaktivieren der Verbindungsanzeige von Beschriftungen.

### Behoben und verbessert
{: #fixed-and-improved}

- Bibliotheksordner sind standardmäßig geöffnet und werden bei der Suche aufgeklappt.
- Textbearbeitung, Zwischenablage-Tastenkürzel, Navigationstasten und Tastaturbefehle verbessert, wenn die Zeichnung den Fokus hat.
- Auswahl per Strg-Klick, Ziehen mehrerer ausgewählter Objekte und Drehregler behoben.
- Zeichnungs- und Auswahlrahmen können in beide Richtungen gezogen werden.
- Beenden unter macOS behoben und doppeltes Laden von Bibliotheken unter macOS verringert.
- Beschriftungspositionierung, Übersetzung der Farbauswahl und Hintergrundverarbeitung der Netzliste behoben.
- Namen des Windows-Installationsprogramms und der AppX-Builds korrigiert.

[Versionsdownloads](https://github.com/matt123p/TinyCADv4/releases/tag/4.0.6)
· [Quellcodeänderungen](https://github.com/matt123p/TinyCADv4/compare/4.0.4...4.0.6)

## v4.0.4 — Quellcode-Tag, 19. März 2026
{: #v404--source-tag-19-march-2026}

- [Bibliotheksordner](../Library-Folders/) zum Organisieren von Symbolbibliotheken hinzugefügt.
- Niederländische Benutzeroberflächenübersetzung hinzugefügt.
- Browser-Build-Artefakte und Bereitstellung auf GitHub Pages hinzugefügt.
- Snap-Paketierung behoben.

[Quellcodeänderungen](https://github.com/matt123p/TinyCADv4/compare/4.0.3...4.0.4)

## v4.0.3 — Quellcode-Tag, 15. März 2026
{: #v403--source-tag-15-march-2026}

- Startverarbeitung unter macOS angepasst, um ein Startproblem zu beheben.

Das Quellcode-Tag lautet 4.0.3, obwohl die Paketmetadaten weiterhin 4.0.2 angeben.

[Quellcodeänderungen](https://github.com/matt123p/TinyCADv4/compare/4.0.2...4.0.3)

## v4.0.2 — 14. März 2026
{: #v402--14-march-2026}

- Dialogfeld für nicht gespeicherte Änderungen beim Schließen unter Linux behoben.
- x64-Debian-Pakete zusätzlich zu den vorhandenen ARM-Builds hinzugefügt.
- Build-Werkzeuge und Paketierungskonfiguration aktualisiert.

[Versionsdownloads](https://github.com/matt123p/TinyCADv4/releases/tag/4.0.2)
· [Quellcodeänderungen](https://github.com/matt123p/TinyCADv4/compare/4.0.1...4.0.2)

## v4.0.1 — erstes Quellcode-Tag, 13. März 2026
{: #v401--initial-source-tag-13-march-2026}

Der erste Quellcode-Snapshot enthält bereits die TinyCAD-Neuentwicklung für Browser- und
Desktopverwendung mit Schaltbildbearbeitung, Symbolbibliotheken, Unterstützung für vorhandene
`.dsn`- und `.tclib`-Dateien sowie Exportabläufen. Frühere Entwicklungsarbeiten sind in diesem Repository nicht
dokumentiert.

[Erster Quellcode-Snapshot](https://github.com/matt123p/TinyCADv4/tree/4.0.1)
