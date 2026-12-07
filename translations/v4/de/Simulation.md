---
layout: default
---
# Simulation und SPICE
{: #simulation-and-spice}

<aside class="manual-ai-callout" markdown="1">

[Ein Design mit AI für SPICE vorbereiten](../AI-Assistant/#find-or-attach-a-spice-model)

Bitten Sie den TinyCAD-Assistenten, Ihren geöffneten Schaltplan in ein SPICE-fähiges Design umzuwandeln. Er kann Modelle finden und zuweisen, die Pin-Zuordnung zwischen Modell und Symbol überprüfen und fehlende Einstellungen wie Masse, Quellen oder Analyseparameter erkennen. Überprüfen Sie seine Änderungen und Vorschläge, bevor Sie die Simulation starten.

</aside>

TinyCAD kann elektronische Schaltungen simulieren, Ergebnisse darstellen und das Schaltungsverhalten messen, ohne die Zeichnung zu verlassen. Die integrierte Engine ist **ngspice**. Sowohl der Browser als auch die Desktop-App enthalten eine Engine; für den integrierten Arbeitsablauf benötigen Sie keine separate ngspice-Installation.

Neu bei der Simulation? Beginnen Sie mit dem [geführten SPICE-Kurs](../SPICE-Tutorial/). Für ein schnelles erstes Ergebnis folgen Sie den Schritten zum Spannungsteiler unten. Diese Referenz erläutert die Steuerelemente und die Interpretation ihrer Ergebnisse.

## Was ein Schaltungssimulator berechnet
{: #what-a-circuit-simulator-calculates}

SPICE steht für *Simulation Program with Integrated Circuit Emphasis*. Ein Simulator löst ein mathematisches Modell einer verbundenen Schaltung: Widerstände setzen Spannung und Strom in Beziehung, Kondensatoren und Induktivitäten speichern Energie, und Halbleitermodelle beschreiben nichtlineares Verhalten. Er kann den Gleichstromarbeitspunkt bestimmen, zeitabhängige Signalverläufe berechnen und das Kleinsignal-Frequenzverhalten untersuchen.

Ein Schaltplan stellt die **Verbindungen** bereit; ein SPICE-Modell beschreibt das **Verhalten**; eine Analyse legt fest, **was berechnet werden soll**. Alle drei müssen korrekt sein. Eine realistische Abbildung eines Verstärkers oder Prozessors bedeutet nicht, dass sie ein Simulationsmodell enthält. Umgekehrt kann ein einfaches Dreieck oder Rechteck ein nützliches Verhaltensmodell enthalten.

Simulationen sind hilfreich, um eine Idee zu überprüfen, Bauteilwerte zu vergleichen und ein unerwartetes Verhalten zu verstehen. Das Ergebnis hängt vom Modell und den vorgegebenen Bedingungen ab. Ideale Leitungen haben keinen unbeabsichtigten Widerstand oder keine Induktivität; ein generisches Transistormodell ist keine vollständige Spezifikation für jeden Transistor. Belastung, Versorgungsimpedanz, Toleranzen und Temperatur werden nur insoweit berücksichtigt, wie sie von den ausgewählten Modellen abgebildet werden.

## Browser- und Desktop-Engines
{: #browser-and-desktop-engines}

| Funktion | Browser | Desktop-App |
| --- | --- | --- |
| Analoge SPICE-Simulation, Diagramme, Messungen und Untersuchung | Mitgeliefertes WebAssembly-ngspice in einem Worker | Mitgeliefertes natives ngspice über einen Hilfsprozess |
| Portable Bibliotheken für modellierte digitale Logik / Funktionsblöcke / Sensoren und Schnittstellen | Ja | Ja |
| Ereignisgesteuerte XSPICE-Code-Modelle | Nicht unterstützt¹ | Ja, mitgelieferte native Code-Modellbibliotheken |
| Diagramme in separaten Fenstern | Ja | Ja |
| Virtuelle Messgeräte in separaten Fenstern | Nein | Ja |

¹ Browser-Versionen können eine Zeichnung mit gespeicherten XSPICE-Ergebnissen zur Anzeige öffnen. Für die Ausführung von XSPICE ist die Desktop-App erforderlich.

Die Berechnung erfolgt lokal in der Browser- oder Desktop-Engine. Die Online-Bibliothekssuche ist eine separate Funktion. Die aktuelle mitgelieferte Engine basiert auf ngspice 47; in der Ausführungsvergangenheit wird die bei einer Erfassung verwendete Engine/Build angegeben. Wenn Sie die Modellsyntax oder Unterschiede zwischen Engines überprüfen, verwenden Sie das passende Upstream-Handbuch.

## Erste Simulation ausführen
{: #run-your-first-simulation}

1. Öffnen Sie in der Titelleiste des Browsers **Open Example (Beispiel öffnen)** oder in der Desktop-App **File → Open Example (Datei → Beispiel öffnen)**.
2. Wählen Sie **SPICE tutorial → divider → Open drawing (SPICE-Tutorial → Spannungsteiler → Zeichnung öffnen)**.
3. Untersuchen Sie die Schaltung: Eine 5-V-Quelle speist zwei in Reihe geschaltete 1-kΩ-Widerstände. **OUT** ist ihr Mittelpunkt, und die untere Leitung ist Masse **0**.
4. Wählen Sie in der Blattregisterleiste das **divider Simulation sheet (Simulationsblatt „divider“)** aus. Das uhrähnliche Symbol unterscheidet es von einem Schaltplanblatt. Öffnen Sie **Setup (Einrichtung)** und lassen Sie **Operating Point (Arbeitspunkt)** ausgewählt.
5. Wählen Sie **Run (Ausführen)**. Öffnen Sie nach Abschluss **History (Verlauf)** und wählen Sie die neu abgeschlossene Erfassung aus.
6. Öffnen Sie **Data (Daten)**. Der Mittelpunkt hat **2.5 V**. Der Quellenstrom beträgt **−2.5 mA**, da die Referenzrichtung des Stroms einer ngspice-Spannungsquelle in deren positiven Anschluss hineinzeigt; eine in dieser Schaltung Strom liefernde Quelle hat einen negativen Strom.
7. Ändern Sie einen Widerstand und führen Sie die Simulation erneut aus. Vergleichen Sie das neue Ergebnis mit der ursprünglichen Erfassung.

{% include video-player.html src="/v4/videos/simulation/first-simulation.mp4" poster="/v4/videos/simulation/first-simulation.jpg" caption="Öffnen Sie den mitgelieferten Spannungsteiler, prüfen Sie seine Einrichtung und führen Sie eine neue ngspice-Erfassung im Browser aus. Die Datentabelle bestätigt 2.5 V an OUT und −2.5 mA durch die Quelle." %}

Das Beispiel enthält eine gespeicherte Referenzerfassung. Ein Ergebnis direkt nach dem Öffnen zu sehen bedeutet nicht, dass eine neue Berechnung ausgeführt wurde. **History (Verlauf)** trennt diese gespeicherten Nachweisdaten von der Erfassung, die Sie mit Run erstellen.

## Neue Simulation erstellen
{: #build-a-new-simulation}

1. Platzieren Sie modellierte Bauteile aus **Standard → SPICE essentials (SPICE-Grundelemente)** oder verwenden Sie das Untermenü **Simulation → SPICE components (Simulation → SPICE-Bauteile)** in der Werkzeugleiste. **More… (Mehr …)** öffnet die vollständige Sammlung der SPICE-Grundelemente. Die Symbole enthalten bereits ein [mitgeliefertes Modell und eine Pin-Zuordnung](../Bundled-SPICE-Models/).
2. Verbinden Sie die Pins mit Leitungen und versehen Sie wichtige Knoten mit aussagekräftigen Bezeichnungen. Stellen Sie eine tatsächliche Verbindung zu Masse **0** her: **Simulation → SPICE → Insert Ground (Simulation → SPICE → Masse einfügen)** fügt das richtige Masse-Symbol ein.
3. Fügen Sie mit **Simulation → SPICE → Insert Source (Simulation → SPICE → Quelle einfügen)** eine Anregung hinzu. Legen Sie Spannung/Strom und Signalform fest. Fügen Sie [Messsonden](../Simulation-Sources-and-Instruments/#probes-and-ground) hinzu, wenn Sie bequem Diagramme erstellen möchten.
4. Wählen Sie **Simulation → Simulate (Simulation → Simulieren)**, um ein **Simulation sheet (Simulationsblatt)** hinzuzufügen.
5. Wählen Sie unter **Setup (Einrichtung)** eine Analyse und ihre Einstellungen aus. Legen Sie Parameter fest oder fügen Sie benutzerdefinierten Modelltext hinzu, falls Ihre Schaltung dies erfordert.
6. Wählen Sie Signale aus, starten Sie die Simulation und prüfen Sie den Bereich **Simulation charts (Simulationsdiagramme)** sowie die Ansichten **Data (Daten)**, **History (Verlauf)** und **Diagnostics (Diagnose)** des Blatts. Beheben Sie gemeldete Verdrahtungs- oder Modellfehler, bevor Sie sich auf die Werte verlassen.

Auf einem Simulationsblatt befinden sich **Run (Ausführen)** und **Stop (Anhalten)** in der Hauptwerkzeugleiste. Das Blatt wird mit **Setup (Einrichtung)** geöffnet. **History (Verlauf)** und **Diagnostics (Diagnose)** werden nach einer Ausführung angezeigt; **Measurements (Messungen)** und **Data (Daten)** erscheinen, sobald numerische Daten verfügbar sind. Die Werkzeuge von Circuit Explorer befinden sich unterhalb der Analyseinstellungen in Setup; fügen Sie über **Add tools (Werkzeuge hinzufügen)** nur die benötigten hinzu.

Alle Schaltplanblätter einer Zeichnung bilden **eine Schaltung**. Jedes Simulationsblatt besitzt eine eigene Einrichtung: Analyse, Parameter, angehängte Modelle, Signalauswahl, Anweisungen und Ausführungsverlauf. Ein zweites Simulationsblatt hinzuzufügen erzeugt keine zweite, isolierte Schaltplanschaltung. Damit können Sie dieselbe Schaltung auf andere Weise untersuchen, zum Beispiel mit einer AC-Analyse neben einer Transientenanalyse.

Verwenden Sie für jede Untersuchung einen eindeutigen Einrichtungsnamen. Beim Duplizieren einer Einrichtung werden deren Definitionen kopiert, nicht jedoch ihre Erfassungen. Es läuft immer nur eine Erfassung gleichzeitig; Durchläufe und Studien führen ihre Fälle sequenziell aus.

## Masse, Verbindungen und Modelle
{: #ground-connections-and-models}

Der Spannungsbezugspunkt von SPICE ist Knoten **0**. Ein Masse-Symbol oder ein Netzname mit genau diesem Wert legt den Bezugspunkt fest. Das Wort **GND** allein ist ein gewöhnlicher Netzname, sofern es nicht ebenfalls mit Knoten 0 verbunden ist. Schwebende Schaltungen, nicht gespeiste Modellversorgungspins und nicht verbundene Quellenrückleitungen sind häufige Probleme beim ersten Ausführen.

Leitungen müssen an den Verbindungspunkten der Pins anliegen. Text in der Nähe stellt keine Verbindung her. Eine Leitung, die den Endpunkt einer anderen Leitung oder einen Bauteilanschluss berührt, kann eine Verzweigung bilden, auch wenn dies nicht beabsichtigt war. Verwenden Sie [Leitungsverbindungen](../Wires/) und die erzeugte Netzliste, um uneindeutige Zeichnungen zu klären.

Jedes simulierte Bauteil benötigt eine gültige Vorlage, ein Modell und eine Pin-Zuordnung. Prüfen Sie diese Angaben in den **SPICE**-Eigenschaften des platzierten Bauteils. Lesen Sie [SPICE-Modelle und Netlistenausgabe](../SPICE-output/), bevor Sie Herstellermodelle anhängen oder ein reines Zeichnungssymbol anpassen.

## Setup, Run und Stop
{: #setup-run-and-stop}

**Run (Ausführen)** startet eine neue Erfassung mit der aktuellen Schaltung und Einrichtung. Diagramme können aktualisiert werden, während Daten eintreffen. **Stop (Anhalten)** beendet die Erfassung und behält die bereits eingetroffenen Daten bei; der Status und die Verfügbarkeit des Durchlaufs geben an, was erhalten blieb. Es handelt sich nicht um eine Steuerung zum Anhalten und Fortsetzen. Starten Sie einen weiteren Durchlauf, um die Berechnung erneut auszuführen.

Änderungen an Schaltung, Modell oder Einrichtung machen das vorherige Ergebnis zu einem historischen Ergebnis. TinyCAD kennzeichnet Ergebnisse, die erneut berechnet werden müssen, statt alte Werte als Messungen der geänderten Schaltung darzustellen. Der Verlauf zeichnet die Identität von Schaltung und Einstellungen, das Backend, den Zeitpunkt und das Ergebnis auf. Wenn Sie eine frühere Erfassung auswählen, wählen Sie frühere Nachweisdaten aus; der alte Schaltplan wird dadurch nicht wie bei einem Rückgängigmachen wiederhergestellt.

## Ergebnisse speichern und teilen
{: #save-and-share-results}

Speichern Sie die Zeichnung, um Schaltung, Modelle, Einrichtungen und erfasste Ergebnisse beizubehalten. TinyCAD verwendet automatisch **`.dzn`**, wenn eine Zeichnung Simulationsbauteile, Einstellungen oder Ergebnisse enthält. **Save without results (Ohne Ergebnisse speichern)** behält die Simulationsdefinitionen und erfassten Skalar-/Berichtsmetadaten bei, lässt jedoch numerische Signalverlaufsarrays weg; für Diagramme, die diese Arrays benötigen, ist dann eine neue Erfassung erforderlich.

Die gespeicherten numerischen Daten sind auf 64 MiB pro Durchlauf und 256 MiB pro Zeichnung begrenzt; pro Einrichtung sind bis zu 1.000 Durchläufe möglich. Lange Studien mit feiner Zeitschrittweite können diese Grenzen erreichen. Exportieren Sie wichtige Diagramme und CSV-Daten und entfernen Sie nicht mehr benötigte Ergebnisse. Speichern Sie Modellanhänge zusammen mit der Zeichnung, damit Empfänger keine lokalen Dateipfade von Ihnen benötigen.

## `.dzn`-Simulationszeichnungen
{: #dzn-simulation-drawings}
{: #dzn-simulation-drawings}

**`.dzn` ist das komprimierte Zeichnungsformat von TinyCAD, das ab TinyCAD v4 unterstützt wird.** Es verpackt den Schaltplan, eingebettete Symbole, Simulationsblätter, Quelleneinstellungen, angehängten Modelltext und alle gespeicherten Erfassungen in einer einzigen ZIP-basierten Datei. Numerische Signalverlaufsdaten werden im Container effizient gespeichert, einschließlich komplexer AC-Ergebnisse. Sie öffnen und speichern die Datei über die üblichen Befehle **File → Open (Datei → Öffnen)**, **Save (Speichern)** und **Save As (Speichern unter)**; ein manuelles Entpacken ist nicht erforderlich.

Für gewöhnliche Zeichnungen wird das XML-Format **`.dsn`** verwendet. TinyCAD wählt automatisch `.dzn`, wenn Simulationsinhalte vorhanden sind, darunter Quellen, Messsonden, virtuelle Messgeräte, SPICE-Attribute, Masse mit der Bezeichnung `0`, Simulationsblätter oder Ergebnisse. **Save without results (Ohne Ergebnisse speichern)** verwendet weiterhin `.dzn`, wenn die Simulationseinrichtung erhalten bleibt: Es entfernt die großen Signalverlaufsarrays, nicht die Versuchsdefinitionen.

Verwenden Sie **Save without results (Ohne Ergebnisse speichern)** für eine kleinere Version zum Teilen, wenn der Empfänger die Simulation erneut ausführen kann. Behalten Sie die Ergebnisse bei, wenn der Empfänger Ihre Erfassung, Messungen und Engine-Details ansehen können soll, ohne sie erneut auszuführen. Eine gespeicherte Erfassung beschreibt die Schaltung zum Zeitpunkt ihrer Ausführung; sie ersetzt keine erneute Berechnung nach einer Änderung.

TinyCAD v3 kann keine `.dzn`-Dateien öffnen. Die Änderung der Erweiterung in `.dsn` wandelt das Format nicht um und macht neue Simulationsdatensätze nicht mit v3 kompatibel. Bewahren Sie beim Austausch eines Designs mit einer älteren TinyCAD-Version eine Originalkopie auf. Ein `.cir`-Export ist SPICE-Text für einen Simulator und unterscheidet sich von beiden TinyCAD-Zeichnungsformaten.

## Mit der Referenz fortfahren
{: #continue-with-the-reference}

- [Analysen und Einstellungen](../Simulation-Analyses/) — DC, Transientenanalyse, AC, Rauschen, Übertragungsfunktion und Pol-Nullstellen-Analyse.
- [Quellen, Messsonden und virtuelle Messgeräte](../Simulation-Sources-and-Instruments/) — Anregungen, Messanschlüsse und Belastung.
- [Diagramme, Messungen und Circuit Explorer](../Simulation-Charts-and-Measurements/) — Abstimmung, Durchläufe, Anforderungen und Studien.
- [Mitgelieferte SPICE-Modelle](../Bundled-SPICE-Models/) — Modelle finden, anhängen und anpassen.
- [SPICE-Modelle und Netlistenausgabe](../SPICE-output/) — Vorlagen, Modelldateien und externe Simulation.
- [XSPICE- und Digitalsimulation](../XSPICE/) — ereignisgesteuerte Modelle und Mixed-Signal-Modelle in der Desktop-App.
- [Fehlerbehebung](../Simulation-Troubleshooting/) — Verbindungen, Modelle und numerische Probleme untersuchen.
- [Tutorials](../Simulation-Tutorials/) — die vollständigen vorhandenen SPICE- und XSPICE-Kurse mit ausführbaren Zeichnungen.

Verwenden Sie als Referenz für die Sprache und Bauteile des Simulators die offizielle [ngspice-Dokumentation](https://ngspice.sourceforge.io/docs.html), das [Benutzerhandbuch im PDF-Format](https://ngspice.sourceforge.io/docs/ngspice-manual.pdf) und das [HTML-Handbuch](https://ngspice.sourceforge.io/docs/ngspice-html-manual/manual.xhtml). Das Handbuch beschreibt ngspice als Ganzes; TinyCAD stellt die hier beschriebenen unterstützten integrierten Arbeitsabläufe bereit, keine uneingeschränkte Befehlsshell.
