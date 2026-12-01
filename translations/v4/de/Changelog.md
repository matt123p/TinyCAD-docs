---
layout: default
---

# TinyCAD-Änderungsprotokoll
{: #tinycad-changelog}


## v4.1.3 — 1. Dezember 2026
{: #v413--1-december-2026}
{: #v413}

Diese Version bietet eine Willkommensseite mit lokalisierter Hilfe, mehr Kontrolle über Symbolbeschriftungen und eine einfachere Bearbeitung von Leitungsstilen.

- Die [Willkommensseite](../Getting-started/#welcome-page) zeigt die TinyCAD-Version an und bietet Verknüpfungen zum Starten einer Zeichnung, Öffnen von Dateien und Zurückkehren zu zuletzt bearbeiteten Zeichnungen. Legen Sie fest, ob die Seite beim Start angezeigt werden soll.
- Öffnen Sie die ersten Anleitungen zu Zeichnungen, Simulationen und KI-Assistenten in Ihrer [ausgewählten Sprache](../Language-translation/). TinyCAD startet in der ersten unterstützten System- oder Browsersprache und merkt sich Ihre Auswahl.
- Legen Sie [Schriftarten und Schriftgrößen für Symbolattribute](../Symbols/) zeichnungsweit fest und überschreiben Sie diese Einstellungen für ein oder mehrere ausgewählte Symbole.
- Verwenden Sie [Leitungseigenschaften (Wire Properties)](../Wires/#wire-netlist-type), um den Typ des verbundenen Netzes festzulegen. Legen Sie die Farben von Leitungen, Beschriftungen und Stromversorgungssymbolen im [Editor für Netzlistentypen (Netlist Types editor)](../Netlist-Editor/) mithilfe von Farbfeldern, Hexadezimal- und RGB-Feldern oder Steuerelementen für Farbton, Sättigung und Helligkeit fest.
- [Mitgelieferte Beispiele](../Bundled-Examples/) sind in **Elektronik**, **Schaltpläne**, **SPICE-Tutorial** und **XSPICE- und Digital-Tutorial** gegliedert. In den Netzwerk-, Solar- und Podcast-Beispielen werden Kabelgruppen durch bearbeitbare Leitungsfarben und -breiten unterschieden.
- [Fett und kursiv formatierte Zeichnungsnotizen](../Text/#editable-markdown-source) werden sowohl im Anzeige- als auch im Bearbeitungsmodus innerhalb ihrer Textfelder umbrochen.
- Im Dialogfeld „Info“ wird **TinyCAD** als Titel verwendet.

[Versionsdownloads](https://github.com/matt123p/TinyCADv4/releases/tag/v4.1.3)

## v4.1.2 — 24. November 2026
{: #v412--24-november-2026}
{: #v412}

Diese Version ermöglicht unter Windows wieder das direkte Drucken, verbessert die Symbolnamen der Standardbibliothek und erweitert den mitgelieferten SPICE-Modellkatalog.

### Drucken und Seiteneinrichtung
{: #printing-and-page-setup}

- In der [Druckvorschau der Desktop-Version (Desktop Print Preview)](../Printing/) können Sie Blätter auswählen und Drucker, Papierformat, Ausrichtung, Anzahl der Exemplare, Farbmodus und beidseitigen Druck festlegen. Mit **Drucken** werden die ausgewählten Blätter direkt an den gewählten Drucker oder den Systemstandarddrucker gesendet.
- **Erweitert drucken…** öffnet eine PDF-Datei der ausgewählten Blätter. Unter Linux öffnet TinyCAD außerdem den Systemdruckdialog und lässt die PDF-Datei geöffnet, wenn Sie den Vorgang abbrechen. Direktes Drucken funktioniert auch, wenn TinyCAD über Werkzeuge wie VS Code Snap unter GNOME Wayland gestartet wird.
- [Papierformat (Page Size)](../Page-Size/) akzeptiert Abmessungen in Millimetern oder Zoll.

### Symbole und Beispiele
{: #symbols-and-examples}

- Neu platzierte Symbole aus der Standardbibliothek zeigen standardmäßig ihr bearbeitbares Feld **Name** an. Doppelte Namensbeschriftungen wurden aus ihrer Grafik entfernt.
- Die mitgelieferten Geräte- und Netzwerkzeichnungen veranschaulichen die Markdown-Formatierung in ihren Notizen.

### Simulation
{: #simulation}

- Durchsuchen Sie [mitgelieferte SPICE-Modelle](../Bundled-SPICE-Models/) offline im Symboleditor oder bei einer platzierten Komponente. Alle 29 Symbole der SPICE-Essentials-Sammlung verfügen über verknüpfte Modelle und voreingestellte Pin-Zuordnungen, einschließlich OpenJellyBean-Modellen für den LM358 und LM324.
- Wenn SPICE-Unterstützung angefordert wird, kann der [KI-Assistent](../AI-Assistant/) der Desktop-Version den Katalog durchsuchen, Modelltext und Pin-Zuordnungen prüfen sowie ein Modell anhängen oder festlegen.
- Beim [Import von KiCad-Symbolen](../Importing-Symbols-from-KiCAD/) bleiben unterstützte eingebettete oder mitgelieferte SPICE-Modelle als bearbeitbare benutzerdefinierte Definitionen erhalten, einschließlich Pin-Zuordnungen und Parameterüberschreibungen.
- Standardbauteile in den SPICE- und XSPICE-Tutorials verwenden verknüpfte Modelle und behalten ihre ursprünglichen Simulationsergebnisse bei.

[Versionsdownloads](https://github.com/matt123p/TinyCADv4/releases/tag/v4.1.2)

## v4.1.1 — 20. November 2026
{: #v411--20-november-2026}
{: #v411}

- Der Start des Linux-Snap-Pakets wurde korrigiert: Die Electron-Laufzeitbibliotheken werden mitgeliefert und auf Wayland-Desktops wird XWayland verwendet.

[Versionsdownloads](https://github.com/matt123p/TinyCADv4/releases/tag/v4.1.1)

## v4.1.0 — 18. November 2026
{: #v410--18-november-2026}
{: #v410}

### Hinzugefügt
{: #added}

- [KI-gestützte Bearbeitung von Symbolen, Bibliotheken und Schaltungen](../AI-Assistant/), einschließlich angehängter Datenblätter/Bilder, integrierter und Online-Symbolsuche, direkter Änderungen am aktiven Dokument, rückgängig machbarer Änderungen, Anbieter-/Modelleinstellungen und lokaler Ollama-Verbindungen.

- [Integrierte Simulation](../Simulation/) mit lokalem ngspice im Browser und in der Desktop-Version, einschließlich Arbeitspunkt-, Transienten-, AC-, DC-Sweep-, Rausch-, Übertragungsfunktions- und Pol-Nullstellen-Analysen. [Ereignisgesteuertes XSPICE](../XSPICE/) wird in der Desktop-Version unterstützt.
- [Quellen, Tastköpfe und virtuelle Messgeräte](../Simulation-Sources-and-Instruments/), darunter Oszilloskope, Multimeter, Funktionsgeneratoren und Labornetzteile.
- [Schaltungsexplorer (Circuit Explorer)](../Simulation-Charts-and-Measurements/) zum Optimieren, Durchführen von Sweeps, Definieren benannter Messungen und Anforderungen, Anzeigen von DC-Überlagerungen, Untersuchen von Toleranzen, Testfällen sowie Leistungs- und Belastungsanalysen.
- [Komprimierte `.dzn` Zeichnungen](../Simulation/#dzn-simulation-drawings), die Schaltung, Modelle, Simulationseinstellungen und optional auch Ergebnisse zusammenhalten. Ausführungsverlauf und Ergebnisausgaben ermöglichen Vergleiche und den Austausch; mit „Ohne Ergebnisse speichern“ wird eine kleinere Kopie erstellt.
- [Mitgelieferte Bibliotheken](../Bundled-Libraries/) für Netzwerklayouts, Embedded-Boards und Smart-Home-Module, Audio, Laborgeräte, Motoren/Bewegungssteuerung sowie Solar-/Batterieplanung, ergänzt durch modellierte SPICE-, Logik-, Funktions- und Sensorsammlungen. Wählen Sie sie im Register „Standard“ der Bibliotheksauswahl aus.
- [Sieben bearbeitbare Zeichnungsbeispiele](../Bundled-Examples/) zum ursprünglichen Transistorverstärker, Büronetzwerk, ESP32-Klima-/Anzeigestation, Solar-/Batteriehaus, Podcast-Studio, Laborarbeitsplatz und Motorsteuerungs-Arbeitsplatz, mit eingebetteten Symbolen und Erläuterungen.
- [SPICE- und XSPICE-Tutorials](../Simulation-Tutorials/): elf Analog- und sechs Digitalkapitel mit 28 unterschiedlichen ausführbaren Zeichnungen, Modelldefinitionen, Analyseeinstellungen und gespeicherten Referenzmessungen.
- [Layout aufräumen](../Layout-Tidy-Up/) für ganze Blätter oder ausgewählte Elemente, mit niedriger/mittlerer/hoher Stärke, Abbruchmöglichkeit, Verbindungsprüfung und einstufigem Rückgängigmachen.

### Geändert
{: #changed}

- „Beispiel öffnen“ und „Erläuterung anzeigen“ befinden sich in der Titelleiste des Browsers. In der Desktop-Version stehen „Datei“ → „Beispiel öffnen“ und „Ansicht“ → „Erläuterung anzeigen“ zur Verfügung.
- Das Menü „Ansicht“ der Desktop-Version enthält „Diagramme anzeigen“; im Menü „Simulation“ der Symbolleiste bleibt der Umschalter für Diagramme erhalten.
- „Automatisches Layout“ befindet sich neben „Simulation“ in der Symbolleiste und ist auch im Menü „Werkzeuge“ der Desktop-Version verfügbar.

### Behoben
{: #fixed}

- Ziehbare Vorschauen der Komponentengrafiken in den Ergebnissen der Auswahldialoge „Standard“, „Meine Bibliotheken“ und „Online“ wiederhergestellt.
- Grafiken eingebetteter Controller, Sensoren und Displays auf praxisgerechte Größen für das Seitenlayout verkleinert, wobei Pin-Identitäten und Verdrahtungspositionen erhalten bleiben.
- Verhindert, dass Layoutänderungen unerwünschte Verbindungen an Drahtenden, Knicken oder Buchsen erzeugen; Pin-Ausgänge verbessert und unnötige Umwege entfernt.
- Kleine Kästchen für Anschlussbeschriftungen entfernt, die Text in Labor- und Bewegungssteuerungssymbolen überlagern, und die betroffenen Beispiele aktualisiert.
- Fehlerberichte und Diagnosemeldungen der Simulation, Verstärkerläufe im Browser, ausgekoppelte Diagramme und unabhängige Beispielerklärungsfenster verbessert.

- Die Seitenhintergrundfarbe wird auch bei ausgeblendeten Linealen angewendet; außerdem wurde ein Absturz bei der Auswahl ausgeblendeter Pins behoben.

### Handbuch
{: #manual}

- Einen [Leitfaden zu Bildern](../Images/) hinzugefügt, der Kopieren und Einfügen, Dateiimport und Formatkonvertierung, festes Seitenverhältnis, Pixelbeschneidung und das Speichern von Bildern zusammen mit der Zeichnung behandelt.

- Einen vollständigen [Leitfaden zum KI-Assistenten](../AI-Assistant/) hinzugefügt, der die Erstellung von Symbolen/Bibliotheken und Schaltungen, die Anbietereinrichtung mit Screenshots, lokales Ollama, Dokumentanhänge, Beispiel-Prompts und die Überprüfung generierter Ergebnisse behandelt.

- Leitfäden zum Auffinden und Verwenden gebündelter Bibliotheken und Beispiele hinzugefügt und die ausschließlich den Export beschreibende SPICE-Darstellung durch den integrierten Simulationsablauf ersetzt.
- Referenzen zu Analysen, Modellen, Instrumenten, Diagrammen, Messungen und Fehlerbehebung hinzugefügt, mit Links zur offiziellen ngspice- und XSPICE-Dokumentation.
- Die vollständigen vorhandenen Kurse, herunterladbare Zeichnungen/Netzlisten und zehn Videoanleitungen zu Bibliotheken, Beispielen, Layout-Aufräumen, blattübergreifenden Verbindungen und SPICE aufgenommen.
- [Funktionsunterschiede](../Feature-Differences/) verdeutlicht, einschließlich `.dzn` und der Kompatibilität von Markdown-Textfeldern sowie der XSPICE-Unterstützung im Browser.
- Das Handbuch in allen acht unterstützten Sprachen aktualisiert, einschließlich Navigation, neuen Referenzseiten, Tutorialtext und Videountertiteln.

[Release-Downloads](https://github.com/matt123p/TinyCADv4/releases/tag/v4.1.0)

## v4.0.11
{: #v4011}
{: #v4011}

Diese Version ergänzt formatierte Markdown-Notizen, vektorielle SVG-Ausgabe und Steuerelemente für die Drahtführung.

- [Markdown-Textfelder](../Text/#markdown-text-boxes): formatierte Notizen mit Listen, Aufgabenlisten und Codeblöcken; derselbe Vektorrenderer für die Zeichnung, den SVG-Export und PDF.
- Live-Quelltextformatierung lässt bearbeitbare Markierungen sichtbar und richtet sich nach der gewählten Grundschrift, mit entsprechender Cursorposition, Auswahl und Zeilenumbruch.
- [Drahtführungsmodi](../Wires/#wire-routing-modes): kompakte Auswahl für 90°-, 45°- und freie Führung, wobei eine aktive Vorschau erhalten bleibt.
- Die Lupenschaltfläche wird erst nach Touch-Eingabe auf der Zeichenfläche angezeigt.

## v4.0.10 — 6. November 2026
{: #v4010--6-november-2026}
{: #v4010}

- Die Editor-Symbolleiste bleibt sichtbar, wenn Bibliotheks- oder Schaltplanbereiche mehr vertikalen Platz benötigen.

## v4.0.9 — 4. November 2026
{: #v409--4-november-2026}

### Hinzugefügt
{: #added-1}

- [Touch-Steuerung](../Touch-controls/), einschließlich direkter Bearbeitung, Verschieben mit zwei Fingern
  und Pinch-Zoom sowie einer Lupe mit den Steuerelementen Klicken, Ziehen/Ablegen, Menü und Schließen
  für die präzise Platzierung.
- [Größenveränderbarer Bibliotheksbereich und Symbolsortierung](../Using-Symbol-Libraries/),
  einschließlich alphabetischer Sortierung der Suchergebnisse.
- [Vorübergehendes Ausblenden ausgewählter Objekte](../User-guide/#temporarily-hiding-objects)
  und ein Befehl zum Wiederherstellen aller ausgeblendeten Objekte auf dem aktuellen Blatt.
- Polnische Benutzeroberflächenübersetzung und übersetzter Text im Dialogfeld „Symbol ersetzen“.

### Behoben
{: #fixed-1}

- [Rasteranzeige und Einrasten](../Snap-to-Grid/) funktionieren unabhängig voneinander, und
  die Bewegung per Tastatur berücksichtigt deaktiviertes Einrasten.
- Bitmap-Bilder werden in platzierten Bibliothekssymbolen dargestellt.
- [Escape bricht Zeichnungs- und Platzierungsvorgänge ab](../Shortcuts/), auch wenn
  Steuerelemente der Symbolleiste den Fokus haben.
- Beim Abbrechen der Desktop-Abfrage zu nicht gespeicherten Änderungen wird das ausstehende Beenden aufgehoben.
- Pinch-Zoom auf der Zeichenfläche wird nicht mehr mit dem Browser-Seitenzoom kombiniert.
- Positionierung der Touch-Lupe, Zeigerrückmeldung, Gestenverarbeitung und Ziehen verbessert.
- Verhalten des Info-Dialogs auf Desktop und macOS verbessert.

### Paketierung und Wartung
{: #packaging-and-maintenance}

- Abhängigkeiten aktualisiert, um Sicherheitslücken zu beheben.
- Linux-ARMv7-Pakete entfernt, da die Electron-Laufzeit Linux x64 und ARM64 unterstützt. Snap-Pakete richten sich an x64; Debian-Pakete an x64 und ARM64.

[Release-Downloads](https://github.com/matt123p/TinyCADv4/releases/tag/v4.0.9)
· [Quellcodeänderungen](https://github.com/matt123p/TinyCADv4/compare/v4.0.8...v4.0.9)

## v4.0.8 — 3. Mai 2026
{: #v408--3-may-2026}

- Drehung von Stromversorgungssymbolen beim Speichern und erneuten Öffnen einer Zeichnung behoben.
- Netztypen von Drähten beim Speichern und Laden beibehalten, sodass die Drahtfarben konsistent bleiben.

[Release-Downloads](https://github.com/matt123p/TinyCADv4/releases/tag/v4.0.8)
· [Quellcodeänderungen](https://github.com/matt123p/TinyCADv4/compare/v4.0.7...v4.0.8)

## v4.0.7 — 13. April 2026
{: #v407--13-april-2026}

- Drucken in der Desktop-Anwendung behoben.
- Pinch-Zoom-Verhalten verbessert, um unkontrolliertes Zoomen zu verhindern.
- Serverseitiges Rendern von Bibliothekssymbolen hinzugefügt.
- Automatisierte Kennzeichnung von Produktions-Builds und Erstellung von GitHub-Releases.

[Release-Downloads](https://github.com/matt123p/TinyCADv4/releases/tag/v4.0.7)
· [Quellcodeänderungen](https://github.com/matt123p/TinyCADv4/compare/4.0.6...v4.0.7)

## v4.0.6 — 29. März 2026
{: #v406--29-march-2026}

Diese Version umfasst die unter Version 4.0.5 vorgenommenen Entwicklungsänderungen; es gibt kein separates Tag 4.0.5 und kein veröffentlichtes GitHub-Release.

### Hinzugefügt
{: #added-2}

- Automatische Leitungsführung.
- „Symbol ersetzen“ zum Ändern eines vorhandenen Bauteils in ein anderes Bibliothekssymbol.
- Automatisches Scrollen beim Ziehen in der Nähe des Randes der Zeichnung.
- Doppelklick zum Auswählen einer vollständigen Leitung und Dreifachklick zum Auswählen über
  Abzweigungen und T-Verbindungen hinaus.
- Eine Option zum Ausschalten der Verbindungsanzeige für Beschriftungen.

### Behoben und verbessert
{: #fixed-and-improved}

- Bibliotheksordner sind standardmäßig geöffnet und werden bei der Suche aufgeklappt.
- Textbearbeitung, Zwischenablage-Tastenkürzel, Navigationstasten und Tastaturbeschleuniger verbessert, wenn die Zeichnung den Fokus hat.
- Auswahl mit Strg-Klick, Ziehen mehrerer ausgewählter Objekte und Drehregler behoben.
- Zeichnungs- und Auswahlrechtecke können in beide Richtungen gezogen werden.
- Beenden unter macOS behoben und mehrfaches Laden von Bibliotheken unter macOS reduziert.
- Positionierung von Beschriftungen, Übersetzung der Farbauswahl und Hintergrundverarbeitung der Netzliste behoben.
- Bezeichnungen von Windows-Installationsprogrammen und AppX-Builds korrigiert.

[Release-Downloads](https://github.com/matt123p/TinyCADv4/releases/tag/4.0.6)
· [Quellcodeänderungen](https://github.com/matt123p/TinyCADv4/compare/4.0.4...4.0.6)

## v4.0.4 — Quellcode-Tag, 19. März 2026
{: #v404--source-tag-19-march-2026}

- [Bibliotheksordner](../Library-Folders/) zum Organisieren von Symbolbibliotheken hinzugefügt.
- Niederländische Benutzeroberflächenübersetzung hinzugefügt.
- Build-Artefakte für den Browser und Bereitstellung auf GitHub Pages hinzugefügt.
- Snap-Paketierung behoben.

[Quellcodeänderungen](https://github.com/matt123p/TinyCADv4/compare/4.0.3...4.0.4)

## v4.0.3 — Quellcode-Tag, 15. März 2026
{: #v403--source-tag-15-march-2026}

- Handhabung des macOS-Starts angepasst, um ein Startproblem zu beheben.

Das Quellcode-Tag lautet 4.0.3, obwohl die Paketmetadaten weiterhin 4.0.2 angeben.

[Quellcodeänderungen](https://github.com/matt123p/TinyCADv4/compare/4.0.2...4.0.3)

## v4.0.2 — 14. März 2026
{: #v402--14-march-2026}

- Dialog zum Schließen bei nicht gespeicherten Änderungen unter Linux behoben.
- Zusätzlich zu den vorhandenen ARM-Builds x64-Debian-Pakete hinzugefügt.
- Build-Werkzeuge und Paketierungskonfiguration aktualisiert.

[Release-Downloads](https://github.com/matt123p/TinyCADv4/releases/tag/4.0.2)
· [Quellcodeänderungen](https://github.com/matt123p/TinyCADv4/compare/4.0.1...4.0.2)

## v4.0.1 — erstes Quellcode-Tag, 13. März 2026
{: #v401--initial-source-tag-13-march-2026}

Der erste Quellcode-Snapshot enthält bereits die TinyCAD-Neuentwicklung für Browser und Desktop, mit Schaltplanbearbeitung, Symbolbibliotheken, Unterstützung für vorhandene `.dsn`- und `.tclib`-Dateien sowie Exportabläufen. Frühere Entwicklungsarbeiten sind in diesem Repository nicht dokumentiert.

[Erster Quellcode-Snapshot](https://github.com/matt123p/TinyCADv4/tree/4.0.1)

- Zurück zu den [Inhalten von v4](../CONTENTS/)
