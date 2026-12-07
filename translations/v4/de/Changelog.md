---
layout: default
---
# Änderungsprotokoll von TinyCAD
{: #tinycad-changelog}


## Unveröffentlicht
{: #unreleased}

- Verbinden Sie [Google Drive, Microsoft OneDrive oder Dropbox](../Cloud-storage/) über das Kontomenü. OneDrive und Dropbox verwenden einen dedizierten TinyCAD-App-Ordner; Google Drive verwendet dateibezugriff. TinyCAD fordert Sie zur Anmeldung auf, wenn Sie eine Cloud-Datei eines nicht verbundenen Anbieters öffnen. Sie können sich auch direkt über die Projektauswahl anmelden. Es kann jeweils nur ein Anbieter verbunden sein. Eine dezente Aktivitätsanzeige weist auf ausstehende Cloud-Vorgänge hin.
- **Datei → Öffnen** und **Zuletzt geöffnet** bleiben innerhalb eines Projekts verfügbar. Dateien außerhalb des Projekts werden in einer separaten Fenster- oder Registerkarte in den Editionen Browser, Desktop und Workspace geöffnet.
- Die Oberflächenübersetzungen umfassen alle neun unterstützten Sprachen, einschließlich Quellcodeverwaltung für Projekte, Simulation und Steuerelemente für KI-Verbindungen.

- [Der Projektmodus](../Projects/) ist in Desktop und Workspace sowie mit Google Drive, Microsoft OneDrive oder Dropbox verfügbar. Ziehen Sie lokale Dateien in den Projekt-Explorer, um sie in das Projekt oder einen Unterordner zu kopieren. Verwenden Sie in browserbasiertem Cloud-Speicher **Projekt öffnen**, um ein Projekt zu öffnen, zu erstellen oder in den Papierkorb zu verschieben.
- Die [Willkommensseite](../Getting-started/#welcome-page) und die Menüs „Datei“ zeigen aktuelle Projekte getrennt von eigenständigen Zeichnungen an. Die Willkommensseite enthält außerdem Anleitungen und Hilfe aus der Community.
- [Hierarchische Designs](../Hierarchical-Designs/) können mit Zeichnungen innerhalb eines Projekts verknüpft werden. Durchsuchen Sie den Bereich **Hierarchie** und verwenden Sie die [Entwurfsregelprüfung](../Design-Rules-Check/), um Fehler in verknüpften Dateien zu finden. Erkunden Sie eine funktionierende Hierarchie im [Beispiel eines Stereoverstärkers](../Bundled-Examples/#stereo-transistor-headphone-amplifier-project).
- Die Desktop-[Quellcodeverwaltung](../Project-Source-Control/) umfasst ein Zweigdiagramm und Steuerelemente zum Erstellen, Wechseln und Zusammenführen von Zweigen.
- Ändern Sie [Schriftart und Schriftgröße von Symbolattributen](../Symbols/#change-the-font-and-size-of-symbol-attributes) für ausgewählte Symbole oder legen Sie zeichnungsweite Standardeinstellungen fest. Verwenden Sie [Drahteigenschaften](../Netlist-Editor/), um den Typ des verbundenen Netzes zu ändern.
- Verwenden Sie **Speichern unter**, um auszuwählen, wo [Stücklisten](../Bill-Of-Materials/), [Netzlisten](../Generate-Netlist/) und [VHDL-Dateien](../VHDL-output/) in Desktop, Workspace und verbundenem Cloud-Speicher gespeichert werden. Desktop-Projekte speichern für jedes Schaltbild die Exportziele. In der Browser-Symbolleiste sind SVG und PDF unter **Exportieren** sowie Netzlisten-, SPICE- und VHDL-Ausgabe unter **Generieren** gruppiert.

## v4.1.2 — 24. November 2026
{: #v412--24-november-2026}
{: #v412}

Diese Version stellt das direkte Drucken unter Windows wieder her, verbessert die Namen der Symbole in der Standardbibliothek und erweitert den mitgelieferten SPICE-Modellkatalog.

### Drucken und Seiteneinrichtung
{: #printing-and-page-setup}

- Die [Desktop-Druckvorschau](../Printing/) ermöglicht die Auswahl von Blättern und das Speichern von Drucker, Papierformat, Ausrichtung, Kopien, Farbmodus und Einstellungen für beidseitigen Druck. **Drucken** sendet die ausgewählten Blätter direkt an den gewählten Drucker oder den Systemstandarddrucker.
- **Erweitert drucken…** öffnet eine PDF-Datei der ausgewählten Blätter. Unter Linux öffnet TinyCAD außerdem den Systemdruckdialog und lässt die PDF-Datei geöffnet, wenn Sie abbrechen. Direktes Drucken funktioniert auch, wenn TinyCAD über Werkzeuge wie VS Code Snap unter GNOME Wayland gestartet wird.
- [Seitengröße](../Page-Size/) akzeptiert Maße in Millimetern oder Zoll.

### Symbole und Beispiele
{: #symbols-and-examples}

- Neu platzierte Symbole aus der Standardbibliothek zeigen standardmäßig ihr bearbeitbares Feld **Name** an. Doppelte Namensbeschriftungen wurden aus ihren Grafiken entfernt.
- Mitgelieferte Geräte- und Netzwerkzeichnungen veranschaulichen Markdown-Formatierung in ihren Notizen.

### Simulation
{: #simulation}

- Durchsuchen Sie [mitgelieferte SPICE-Modelle](../Bundled-SPICE-Models/) offline im Symboleditor oder auf einer platzierten Komponente. Alle 29 Symbole der SPICE Essentials verfügen über verknüpfte Modelle und vordefinierte Pin-Zuordnungen, einschließlich OpenJellyBean-Modellen für den LM358 und LM324.
- Wenn Sie um SPICE-Unterstützung bitten, kann der Desktop-[KI-Assistent](../AI-Assistant/) den Katalog durchsuchen, Modelltext und Pin-Zuordnungen prüfen und ein Modell anhängen oder festlegen.
- Der [KiCad-Symbolimport](../Importing-Symbols-from-KiCAD/) erhält unterstützte eingebettete oder mitgelieferte SPICE-Modelle als bearbeitbare benutzerdefinierte Definitionen, einschließlich Pin-Zuordnungen und Parameterüberschreibungen.
- Bauteile aus den SPICE- und XSPICE-Tutorials verwenden verknüpfte Modelle und behalten ihre ursprünglichen Simulationsergebnisse bei.

[Versionsdownloads](https://github.com/matt123p/TinyCADv4/releases/tag/v4.1.2)

## v4.1.1 — 20. November 2026
{: #v411--20-november-2026}
{: #v411}

- Linux-Snap-Startproblem behoben, indem die Electron-Laufzeitbibliotheken mitgeliefert und unter Wayland-Desktops XWayland verwendet wird.

[Versionsdownloads](https://github.com/matt123p/TinyCADv4/releases/tag/v4.1.1)

## v4.1.0 — 18. November 2026
{: #v410--18-november-2026}
{: #v410}

### Hinzugefügt
{: #added}

- [KI-gestützte Bearbeitung von Symbolen, Bibliotheken und Schaltungen](../AI-Assistant/), einschließlich angehängter Datenblätter/Bilder, mitgelieferter und Online-Symbolsuche, direkter Änderungen am aktiven Dokument, rückgängig machbarer Änderungen, Anbieter-/Modelleinstellungen und lokaler Ollama-Verbindungen.

- [Integrierte Simulation](../Simulation/) mit lokalem ngspice im Browser und unter Desktop, mit Arbeitspunkt-, Transienten-, AC-, DC-Sweep-, Rausch-, Übertragungsfunktions- und Pol-Nullstellen-Analysen. [Ereignisgesteuertes XSPICE](../XSPICE/) wird unter Desktop unterstützt.
- [Quellen, Tastköpfe und virtuelle Messgeräte](../Simulation-Sources-and-Instruments/), darunter Oszilloskope, Multimeter, Funktionsgeneratoren und Labornetzgeräte.
- [Circuit Explorer](../Simulation-Charts-and-Measurements/) zum Abstimmen, für Sweeps, benannte Messungen, Anforderungen, DC-Überlagerungen, Toleranzstudien, Testfälle und Untersuchungen von Leistung und Belastung.
- [Komprimierte `.dzn` Zeichnungen](../Simulation/#dzn-simulation-drawings), in denen Schaltung, Modelle, Simulationseinstellungen und optionale Ergebnisse zusammenbleiben. Ausführungshistorie und Ergebnisausgaben unterstützen Vergleiche und den Austausch; mit „Ohne Ergebnisse speichern“ wird eine kleinere Kopie erstellt.
- [Mitgelieferte Bibliotheken](../Bundled-Libraries/) für Netzwerklayouts, Embedded-Boards und Smart-Home-Module, Audio, Laborgeräte, Motoren/Bewegungssteuerung und Solar-/Batterieplanung sowie modellierte SPICE-, Logik-, Funktions- und Sensorkollektionen. Wählen Sie sie im Register „Standard“ der Bibliotheksauswahl aus.
- [Sieben bearbeitbare Zeichnungsbeispiele](../Bundled-Examples/) zu den Themen ursprünglicher Transistorverstärker, Büronetzwerk, ESP32-Klima-/Anzeigestation, Solar-/Batteriehaus, Podcaststudio, Laborarbeitsplatz und Motorsteuerungsarbeitsplatz, mit eingebetteten Symbolen und Erläuterungen.
- [SPICE- und XSPICE-Tutorials](../Simulation-Tutorials/): elf analoge und sechs digitale Kapitel mit 28 verschiedenen ausführbaren Zeichnungen, Modelldefinitionen, Analyseeinstellungen und beibehaltenen Referenzaufzeichnungen.
- [Aufräumen des Layouts](../Layout-Tidy-Up/) für ganze Blätter oder ausgewählte Elemente, mit geringer/mittlerer/hoher Stärke, Abbrechen, Verbindungsprüfung und einstufigem Rückgängigmachen.

### Geändert
{: #changed}

- „Beispiel öffnen“ und „Erläuterung“ befinden sich in der Browser-Titelleiste. Desktop bietet „Datei → Beispiel öffnen“ und „Ansicht → Erläuterung anzeigen“.
- Das Menü „Ansicht“ von Desktop enthält „Diagramme anzeigen“; das Menü „Simulation“ der Symbolleiste behält seinen Diagrammschalter.
- „Automatisches Layout“ befindet sich neben „Simulation“ in der Symbolleiste und ist auch im Menü „Werkzeuge“ von Desktop verfügbar.

### Behoben
{: #fixed}

- Ziehbare Vorschauen der Komponentengrafiken in den Ergebnissen der Auswahlbereiche „Standard“, „Meine Bibliotheken“ und „Online“ wiederhergestellt.
- Grafiken von Embedded-Controllern, Sensoren und Displays auf praxisgerechte Seitengrößen verkleinert, wobei Pin-Identitäten und Verdrahtungspositionen erhalten bleiben.
- Verhindert, dass Layoutänderungen unerwünschte Verbindungen an Drahtenden, Knicken oder Buchsen erzeugen; Pin-Ausgänge verbessert und unnötige Umwege entfernt.
- Kleine Anschlussbeschriftungsfelder entfernt, die Text in Labor- und Bewegungssteuerungssymbolen überlagern, und die betroffenen Beispiele aktualisiert.
- Simulationsfehlermeldungen und Diagnosen, Verstärkerläufe im Browser, herausgelöste Diagramme und unabhängige Beispiel-Erläuterungsfenster verbessert.
- Seitenhintergrundfarbe angewendet, wenn Lineale ausgeblendet sind, und Absturz bei Auswahl eines verborgenen Pins behoben.

### Handbuch
{: #manual}

- Einen [Leitfaden zu Bildern](../Images/) hinzufügen, der Kopieren und Einfügen, Dateiimport und Formatkonvertierung, festes Seitenverhältnis, Pixelbeschneidung und das Speichern von Bildern mit der Zeichnung behandelt.

- Einen vollständigen [Leitfaden zum KI-Assistenten](../AI-Assistant/) hinzufügen, der Symbol-/Bibliotheks- und Schaltungserstellung, Anbietereinrichtung mit Screenshots, lokales Ollama, Dokumentanhänge, Beispielaufforderungen und die Überprüfung generierter Ergebnisse behandelt.

- Anleitungen zum Finden und Verwenden mitgelieferter Bibliotheken und Beispiele hinzufügen und die ausschließlich auf den Export bezogene SPICE-Beschreibung durch den Ablauf der integrierten Simulation ersetzen.
- Referenzen zu Analysen, Modellen, Messgeräten, Diagrammen, Messungen und Fehlerbehebung mit Links zur offiziellen ngspice- und XSPICE-Dokumentation hinzufügen.
- Die vollständigen vorhandenen Kurse, herunterladbare Zeichnungen/Netzlisten und zehn Videoanleitungen zu Bibliotheken, Beispielen, Layout-Aufräumen, Mehrblattverbindungen und SPICE aufnehmen.
- [Funktionsunterschiede](../Feature-Differences/) erläutern, darunter `.dzn` die Kompatibilität von Markdown-Textfeldern und die XSPICE-Unterstützung im Browser.
- Das Handbuch in allen acht unterstützten Sprachen aktualisieren, einschließlich Navigation, neuer Referenzseiten, Tutorialtexten und Videountertiteln.

[Versionsdownloads](https://github.com/matt123p/TinyCADv4/releases/tag/v4.1.0)

## v4.0.11
{: #v4011}
{: #v4011}

Diese Version ergänzt formatierte Markdown-Notizen, eine vektorbasierte SVG-Ausgabe und Steuerelemente für die Drahtführung.

- [Markdown-Textfelder](../Text/#markdown-text-boxes): formatierte Notizen mit Listen, Aufgabenlisten und Codeblöcken; derselbe Vektorrenderer für die Zeichnung, den SVG-Export und PDF.
- Live-Quelltextformatierung lässt bearbeitbare Markierungen sichtbar und berücksichtigt die gewählte Grundschrift, mit entsprechender Positionierung des Textcursors, Auswahl und Zeilenumbruch.
- [Drahtführungsmodi](../Wires/#wire-routing-modes): kompakte Auswahl für 90°, 45° und freie Führung, die eine aktive Vorschau beibehält.
- Die Lupenschaltfläche wird erst nach einer Touch-Eingabe auf der Zeichenfläche angezeigt.

## v4.0.10 — 6. November 2026
{: #v4010--6-november-2026}
{: #v4010}

- Die Editor-Symbolleiste bleibt sichtbar, wenn Bibliotheks- oder Schaltbildbereiche mehr vertikalen Platz benötigen.

## v4.0.9 — 4. November 2026
{: #v409--4-november-2026}

### Hinzugefügt
{: #added-1}

- [Touch-Steuerelemente](../Touch-controls/), einschließlich direkter Bearbeitung, Verschieben mit zwei Fingern
  und Zoom per Pinch-Geste sowie einer Lupenfunktion mit den Steuerelementen „Klicken“, „Ziehen/Ablegen“, „Menü“ und „Schließen“ zur präzisen Platzierung.
- [Größenveränderbarer Bibliotheksbereich und Symbolsortierung](../Using-Symbol-Libraries/),
  einschließlich alphabetischer Sortierung der Suchergebnisse.
- [Vorübergehendes Ausblenden ausgewählter Objekte](../User-guide/#temporarily-hiding-objects)
  und ein Befehl zum Wiederherstellen aller ausgeblendeten Objekte auf dem aktuellen Blatt.
- Polnische Oberflächenübersetzung und übersetzter Text im Dialogfeld „Symbol ersetzen“.

### Behoben
{: #fixed-1}

- [Rasteranzeige und Einrasten](../Snap-to-Grid/) funktionieren unabhängig voneinander, und
  Tastaturbewegungen berücksichtigen die deaktivierte Einrastfunktion.
- Bitmap-Bilder werden in platzierten Bibliothekssymbolen gerendert.
- [Esc bricht Zeichen- und Platzierungsaktionen ab](../Shortcuts/), auch wenn
  Steuerelemente der Symbolleiste den Fokus haben.
- Beim Abbrechen der Abfrage zu nicht gespeicherten Änderungen in Desktop wird die ausstehende Beendigung aufgehoben.
- Pinch-Zoom auf der Zeichenfläche verstärkt den Browser-Seitenzoom nicht mehr.
- Positionierung der Touch-Lupe, Zeigerrückmeldung, Gestensteuerung und Ziehen verbessert.
- Verhalten des Info-Dialogs unter Desktop und macOS verbessert.

### Paketierung und Wartung
{: #packaging-and-maintenance}

- Abhängigkeiten aktualisiert, um Sicherheitslücken zu schließen.
- Linux-ARMv7-Pakete entfernt, da die Electron-Laufzeit Linux x64 und ARM64 unterstützt. Snap-Pakete sind für x64 vorgesehen; Debian-Pakete für x64 und ARM64.

[Versionsdownloads](https://github.com/matt123p/TinyCADv4/releases/tag/v4.0.9)
· [Quellcodeänderungen](https://github.com/matt123p/TinyCADv4/compare/v4.0.8...v4.0.9)

## v4.0.8 — 3. Mai 2026
{: #v408--3-may-2026}

- Drehung von Stromversorgungssymbolen beim Speichern und erneuten Öffnen einer Zeichnung behoben.
- Netztypen von Drähten beim Speichern und Laden erhalten, sodass Drahtfarben konsistent bleiben.

[Versionsdownloads](https://github.com/matt123p/TinyCADv4/releases/tag/v4.0.8)
· [Quellcodeänderungen](https://github.com/matt123p/TinyCADv4/compare/v4.0.7...v4.0.8)

## v4.0.7 — 13. April 2026
{: #v407--13-april-2026}

- Drucken in der Desktop-Anwendung behoben.
- Verhalten des Pinch-Zooms verbessert, um unkontrolliertes Zoomen zu verhindern.
- Serverseitiges Rendern von Bibliothekssymbolen hinzugefügt.
- Automatisches Markieren von Produktions-Builds und Erstellen von GitHub-Releases eingerichtet.

[Versionsdownloads](https://github.com/matt123p/TinyCADv4/releases/tag/v4.0.7)
· [Quellcodeänderungen](https://github.com/matt123p/TinyCADv4/compare/4.0.6...v4.0.7)

## v4.0.6 — 29. März 2026
{: #v406--29-march-2026}

Diese Version enthält die Entwicklungsänderungen unter Version 4.0.5; es gibt
kein separates 4.0.5-Tag und kein veröffentlichtes GitHub-Release.

### Hinzugefügt
{: #added-2}

- Automatische Drahtführung.
- „Symbol ersetzen“ zum Ändern einer vorhandenen Komponente in ein anderes Bibliothekssymbol.
- Automatisches Scrollen beim Ziehen in der Nähe des Zeichenflächenrands.
- Doppelklick wählt einen vollständigen Draht aus, Dreifachklick wählt über
  Knoten und T-Stellen hinaus aus.
- Eine Option zum Deaktivieren der Beschriftungs-Verbindungsanzeige.

### Behoben und verbessert
{: #fixed-and-improved}

- Bibliotheksordner sind standardmäßig geöffnet und werden bei einer Suche aufgeklappt.
- Textbearbeitung, Zwischenablage-Tastenkombinationen, Navigationstasten und Tastaturbefehle verbessert, wenn die Zeichnung den Fokus hat.
- Auswahl mit Strg-Klick, Ziehen mehrerer ausgewählter Objekte und Drehregler behoben.
- Zeichnungs- und Auswahlrechtecke können in beide Richtungen gezogen werden.
- Beenden unter macOS behoben und mehrfaches Laden von Bibliotheken unter macOS reduziert.
- Beschriftungspositionierung, Übersetzung der Farbauswahl und Hintergrundverarbeitung von Netzlisten behoben.
- Namen der Windows-Installer- und AppX-Builds korrigiert.

[Versionsdownloads](https://github.com/matt123p/TinyCADv4/releases/tag/4.0.6)
· [Quellcodeänderungen](https://github.com/matt123p/TinyCADv4/compare/4.0.4...4.0.6)

## v4.0.4 — Quellcode-Tag, 19. März 2026
{: #v404--source-tag-19-march-2026}

- [Bibliotheksordner](../Library-Folders/) zum Organisieren von Symbolbibliotheken hinzugefügt.
- Niederländische Oberflächenübersetzung hinzugefügt.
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

- Dialogfeld zu nicht gespeicherten Änderungen beim Schließen unter Linux behoben.
- x64-Debian-Pakete zusätzlich zu den vorhandenen ARM-Builds hinzugefügt.
- Build-Werkzeuge und Paketierungskonfiguration aktualisiert.

[Versionsdownloads](https://github.com/matt123p/TinyCADv4/releases/tag/4.0.2)
· [Quellcodeänderungen](https://github.com/matt123p/TinyCADv4/compare/4.0.1...4.0.2)

## v4.0.1 — erstes Quellcode-Tag, 13. März 2026
{: #v401--initial-source-tag-13-march-2026}

Der erste Quellcode-Snapshot enthält bereits die Neufassung von TinyCAD für Browser- und
Desktop-Nutzung mit Schaltplanbearbeitung, Symbolbibliotheken, Unterstützung vorhandener
`.dsn` und `.tclib` Dateien sowie Exportabläufen. Frühere Entwicklungsarbeiten sind in diesem Repository nicht
verzeichnet.

[Erster Quellcode-Snapshot](https://github.com/matt123p/TinyCADv4/tree/4.0.1)

- Zurück zu [Inhalt von v4](../CONTENTS/)
