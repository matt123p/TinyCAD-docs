---
layout: default
---
# Eine Schaltung simulieren
{: #simulating-a-circuit}

TinyCAD kann elektronische Schaltungssimulationen ausführen, die Ergebnisse darstellen und das Schaltungsverhalten messen, ohne dass Sie die Zeichnung verlassen müssen. Die integrierte Engine ist **ngspice**. Sowohl der Browser als auch die Desktop-App enthalten eine Engine; für den integrierten Arbeitsablauf ist keine separate ngspice-Installation erforderlich.

## Einen Ausgangspunkt wählen
{: #choose-a-starting-point}

- **Ein funktionierendes Beispiel ausprobieren.** [Den Spannungsteiler ausführen](../First-simulation/) und am Mittelpunkt 2.5 V überprüfen.
- **Ihr eigenes Design testen.** [Einen vorhandenen Schaltplan vorbereiten](../Prepare-simulation/) oder [eine neue Simulation erstellen](#build-a-new-simulation).
- **Schritt für Schritt lernen.** Folgen Sie dem [SPICE-Kurs für Analogschaltungen](../SPICE-Tutorial/) oder dem [XSPICE-Kurs für Digitalschaltungen](../XSPICE-Tutorial/).

Für ein vorhandenes Experiment können Sie [eine Analyse auswählen](../Simulation-Analyses/), [Messungen vergleichen](../Simulation-Charts-and-Measurements/) oder [Ergebnisse speichern und teilen](#save-and-share-results).

<aside class="manual-ai-callout" markdown="1">

**KI-Assistent · TinyCAD Desktop**

**SPICE-Modelle für Ihre Schaltung finden**

Bitten Sie den Assistenten, den mitgelieferten Katalog zu durchsuchen, Pin-Zuordnungen zu überprüfen und auf fehlende Modelle hinzuweisen. Wenn er einen Ersatz vorschlägt, fragen Sie, welches Verhalten damit angenähert wird und was weiterhin unbekannt bleibt.

**KI kann Fehler machen. Verlassen Sie sich bei kritischen Schaltungsentwürfen nicht auf KI.**
{: .manual-ai-warning}

[Den KI-Assistenten verbinden](../AI-Setup/)
[Ein SPICE-Modell finden und prüfen](../AI-Tasks/#find-or-attach-a-spice-model)

</aside>

## Was ein Schaltungssimulator berechnet
{: #what-a-circuit-simulator-calculates}

SPICE steht für *Simulation Program with Integrated Circuit Emphasis* (Simulationsprogramm mit Schwerpunkt auf integrierten Schaltungen). Ein Simulator löst ein mathematisches Modell einer verbundenen Schaltung: Widerstände setzen Spannung und Strom in Beziehung, Kondensatoren und Induktivitäten speichern Energie, und Halbleitermodelle beschreiben nichtlineares Verhalten. Damit lassen sich Gleichstrom-Arbeitspunkte ermitteln, zeitliche Signalverläufe berechnen und Kleinsignal-Frequenzgänge untersuchen.

Ein Schaltplan liefert die **Verbindungen**; ein SPICE-Modell liefert das **Verhalten**; eine Analyse legt fest, **was berechnet werden soll**. Alle drei müssen korrekt sein. Eine realistische Darstellung eines Verstärkers oder Prozessors bedeutet nicht, dass ein Simulationsmodell enthalten ist. Umgekehrt kann ein einfaches Dreieck oder Rechteck ein nützliches Verhaltensmodell enthalten.

Simulationen eignen sich dazu, eine Idee zu überprüfen, Bauteilwerte zu vergleichen und unerwartetes Verhalten zu verstehen. Das Ergebnis hängt vom Modell und den vorgegebenen Bedingungen ab. Ideale Drähte haben keinen unbeabsichtigten Widerstand oder keine unbeabsichtigte Induktivität; ein generisches Transistormodell ist keine vollständige Spezifikation für jeden Transistor. Belastung, Versorgungsimpedanz, Toleranzen und Temperatur werden nur insoweit berücksichtigt, wie sie von den gewählten Modellen abgebildet werden.

## Browser- und Desktop-Engines
{: #browser-and-desktop-engines}

| Funktion | Browser | Desktop-App |
| --- | --- | --- |
| Analog-SPICE, Diagramme, Messungen und Untersuchung | Mitgeliefertes WebAssembly-ngspice in einem Worker | Mitgeliefertes natives ngspice über einen Hilfsprozess |
| Portable Bibliotheken für modellierte Digitallogik / Funktionsblöcke / Sensoren und Schnittstellen | Ja | Ja |
| Ereignisgesteuerte XSPICE-Code-Modelle | Nicht unterstützt¹ | Ja, mitgelieferte native Code-Modellbibliotheken |
| Diagramme in separaten Fenstern | Ja | Ja |
| Virtuelle Messgeräte in separaten Fenstern | Nein | Ja |

¹ Browser-Versionen können eine Zeichnung mit gespeicherten XSPICE-Ergebnissen zur Anzeige öffnen. Für die Ausführung von XSPICE ist die Desktop-App erforderlich.

Die Berechnung läuft lokal in der Browser- oder Desktop-Engine. Die Online-Bibliothekssuche ist eine separate Funktion. Die aktuelle mitgelieferte Engine basiert auf ngspice 47; im Ausführungsverlauf wird die bei einer Erfassung verwendete Engine bzw. der verwendete Build angegeben. Verwenden Sie beim Prüfen der Modellsyntax oder von Unterschieden zwischen Engines das passende Handbuch des Upstream-Projekts.

## Ihre erste Simulation ausführen
{: #run-your-first-simulation}

[Den Spannungsteiler öffnen und OUT messen](../First-simulation/) – ein durchgearbeitetes Beispiel mit Video.

## Eine neue Simulation erstellen
{: #build-a-new-simulation}

1. Platzieren Sie modellierte Bauteile aus **Standard → SPICE essentials** oder verwenden Sie das Untermenü **Simulation → SPICE components** in der Werkzeugleiste. **More…** öffnet die vollständige Sammlung SPICE essentials. Die Symbole enthalten bereits ein [mitgeliefertes Modell und eine Pin-Zuordnung](../Bundled-SPICE-Models/).
2. Verbinden Sie die Pins mit Drähten und versehen Sie wichtige Knoten mit aussagekräftigen Bezeichnungen. Stellen Sie eine tatsächliche Verbindung zur Masse **0** her: **Simulation → SPICE → Insert Ground** fügt das passende Masse-Symbol ein.
3. Fügen Sie mit **Simulation → SPICE → Insert Source** eine Anregungsquelle ein. Legen Sie Spannung oder Strom sowie die Signalform fest. Fügen Sie bei Bedarf [Messpunkte](../Simulation-Sources-and-Instruments/#probes-and-ground) hinzu, um Diagramme einfacher erstellen zu können.
4. Wählen Sie **Simulation → Simulate**, um ein **Simulationsblatt** hinzuzufügen.
5. Wählen Sie unter **Setup** eine Analyse und deren Einstellungen aus. Legen Sie Parameter fest oder fügen Sie benutzerdefinierten Modelltext hinzu, wenn Ihre Schaltung dies erfordert.
6. Wählen Sie Signale aus, starten Sie die Simulation und prüfen Sie den Bereich **Simulation charts** sowie die Ansichten **Data**, **History** und **Diagnostics** des Blatts. Beheben Sie gemeldete Verdrahtungs- oder Modellfehler, bevor Sie sich auf die Werte verlassen.

Auf einem Simulationsblatt werden **Run** und **Stop** in der Hauptwerkzeugleiste angezeigt. Das Blatt beginnt mit **Setup**. **History** und **Diagnostics** werden angezeigt, sobald eine Ausführung vorliegt; **Measurements** und **Data** erscheinen, sobald numerische Daten verfügbar sind. Die Werkzeuge des Circuit Explorers befinden sich in Setup unterhalb der Analyseeinstellungen; fügen Sie über **Add tools** nur die benötigten Werkzeuge hinzu.

Alle Schaltplanblätter einer Zeichnung bilden **eine Schaltung**. Jedes Simulationsblatt besitzt ein eigenes Setup: Analyse, Parameter, angehängte Modelle, Signalauswahl, Anweisungen und Ausführungsverlauf. Ein zweites Simulationsblatt hinzuzufügen, erstellt keine separate zweite Schaltplan-Schaltung. Es ermöglicht Ihnen, dieselbe Schaltung auf andere Weise zu untersuchen, etwa mit einer AC-Analyse neben einer Transientenanalyse.

Verwenden Sie für jede Untersuchung einen eigenen Setup-Namen. Beim Duplizieren eines Setups werden dessen Definitionen kopiert, nicht aber die Erfassungen. Es kann jeweils nur eine Erfassung ausgeführt werden; Sweeps und Untersuchungen führen ihre Fälle nacheinander aus.

## Masse, Verbindungen und Modelle
{: #ground-connections-and-models}

Der Spannungsbezugspunkt von SPICE ist Knoten **0**. Ein Masse-Symbol oder eine Netzbezeichnung mit genau diesem Wert legt den Bezugspunkt fest. Das Wort **GND** allein ist ein gewöhnlicher Netzname, sofern es nicht ebenfalls mit Knoten 0 verbunden ist. Schwebende Schaltungen, unversorgte Modell-Versorgungspins und nicht angeschlossene Rückleitungen von Quellen sind häufige Ursachen für Probleme beim ersten Start.

Drähte müssen an den Verbindungspunkten der Pins ansetzen. Text in der Nähe stellt keine Verbindung her. Ein Draht, der das Ende eines anderen Drahts oder einen Bauteilanschluss berührt, kann eine Verzweigung erzeugen, auch wenn dies nicht beabsichtigt war. Verwenden Sie die [Drahtverbindungen](../Wires/) und die erzeugte Netzliste, um mehrdeutige Zeichnungen zu überprüfen.

Jedes simulierte Bauteil benötigt eine gültige Vorlage, ein Modell und eine Pin-Zuordnung. Überprüfen Sie diese Eigenschaften in den **SPICE**-Eigenschaften des platzierten Bauteils. Lesen Sie [SPICE-Modelle und Netlist-Ausgabe](../SPICE-output/), bevor Sie Herstellermodelle anhängen oder ein Symbol anpassen, das nur der Zeichnung dient.

## Setup, Run und Stop
{: #setup-run-and-stop}

**Run** startet eine neue Erfassung mit der aktuellen Schaltung und dem aktuellen Setup. Diagramme können aktualisiert werden, während Daten eintreffen. **Stop** beendet die Erfassung und behält bereits eingetroffene Daten bei; der Status und die Verfügbarkeit der Ausführung geben an, was erhalten wurde. Die Funktion dient nicht zum Anhalten und Fortsetzen. Starten Sie eine weitere Ausführung, um erneut zu rechnen.

Änderungen an der Schaltung, am Modell oder am Setup machen das vorherige Ergebnis zu einem historischen Ergebnis. TinyCAD kennzeichnet Ergebnisse, die erneut berechnet werden müssen, statt alte Werte als Messungen der geänderten Schaltung darzustellen. Der Verlauf speichert die Identität von Schaltung und Einstellungen, Backend, Zeitpunkt und Ergebnis. Wenn Sie eine frühere Erfassung auswählen, wählen Sie frühere Ergebnisse aus; dadurch wird nicht wie bei einem Rückgängigmachen der alte Schaltplan wiederhergestellt.

## Ergebnisse speichern und teilen
{: #save-and-share-results}

Speichern Sie die Zeichnung, um Schaltung, Modelle, Setups und erfasste Ergebnisse zu behalten. TinyCAD verwendet automatisch **`.dzn`**, wenn eine Zeichnung Simulationsbauteile, Einstellungen oder Ergebnisse enthält. **Save without results** behält die Simulationsdefinitionen und die erfassten skalaren Daten bzw. Berichtsmetadaten bei, lässt jedoch numerische Signalverlaufsarrays weg; für Diagramme, die diese Arrays benötigen, ist dann eine neue Erfassung erforderlich.

Die gespeicherten numerischen Daten sind auf 64 MiB pro Ausführung und 256 MiB pro Zeichnung begrenzt; pro Setup sind bis zu 1,000 Ausführungen möglich. Bei langen Untersuchungen mit kleinen Zeitschritten können diese Grenzen erreicht werden. Exportieren Sie wichtige Diagramme und CSV-Daten und entfernen Sie nicht mehr benötigte Ergebnisse. Speichern Sie Modellanhänge zusammen mit der Zeichnung, damit der Empfänger keine lokalen Dateipfade benötigt.

## `.dzn`-Simulationszeichnungen
{: #dzn-simulation-drawings}
{: #dzn-simulation-drawings}

**`.dzn` ist das komprimierte Zeichnungsformat von TinyCAD, das von TinyCAD v4 an unterstützt wird.** Es enthält den Schaltplan, eingebettete Symbole, Simulationsblätter, Quelleinstellungen, angehängten Modelltext und alle gespeicherten Erfassungen in einer einzigen ZIP-basierten Datei. Numerische Signalverlaufsdaten werden im Container effizient gespeichert, einschließlich komplexer AC-Ergebnisse. Das Öffnen und Speichern erfolgt über die üblichen Befehle **File → Open**, **Save** und **Save As**; ein manuelles Entpacken ist nicht erforderlich.

Für gewöhnliche Zeichnungen wird das XML-Format **`.dsn`** verwendet. TinyCAD wählt automatisch `.dzn`, wenn Simulationsinhalte vorhanden sind, darunter Quellen, Messpunkte, virtuelle Messgeräte, SPICE-Attribute, eine mit `0` bezeichnete Masse, Simulationsblätter oder Ergebnisse. **Save without results** verwendet weiterhin `.dzn`, wenn das Simulationssetup erhalten bleibt: Es entfernt die umfangreichen Signalverlaufsarrays, nicht die Experimentdefinitionen.

Verwenden Sie **Save without results**, um eine kleinere Kopie zum Teilen zu erstellen, wenn der Empfänger die Simulation erneut ausführen kann. Behalten Sie die Ergebnisse bei, wenn der Empfänger Ihre Erfassung, Messungen und Engine-Details prüfen können soll, ohne die Simulation erneut auszuführen. Eine gespeicherte Erfassung beschreibt die Schaltung zum Zeitpunkt ihrer Ausführung; nach einer Änderung ersetzt sie keine erneute Ausführung.

TinyCAD v3 kann `.dzn`-Dateien nicht öffnen. Das Ändern der Erweiterung in `.dsn` konvertiert weder das Format noch macht es neue Simulationsdatensätze mit v3 kompatibel. Bewahren Sie beim Austausch eines Designs mit einer älteren TinyCAD-Version eine Originalkopie auf. Ein `.cir`-Export enthält SPICE-Text für einen Simulator; er unterscheidet sich von beiden TinyCAD-Zeichnungsformaten.

## Mit der Referenz fortfahren
{: #continue-with-the-reference}

- [Analysen und Einstellungen](../Simulation-Analyses/) — DC, transient, AC, Rauschen, Übertragungsfunktion und Pol-Nullstellen-Analyse.
- [Quellen, Messpunkte und virtuelle Messgeräte](../Simulation-Sources-and-Instruments/) — Anregungen, Messanschlüsse und Belastung.
- [Diagramme, Messungen und Circuit Explorer](../Simulation-Charts-and-Measurements/) — Optimierung, Sweeps, Anforderungen und Untersuchungen.
- [Mitgelieferte SPICE-Modelle](../Bundled-SPICE-Models/) — ein Modell finden, anhängen und anpassen.
- [SPICE-Modelle und Netlist-Ausgabe](../SPICE-output/) — Vorlagen, Modelldateien und externe Simulation.
- [XSPICE- und Digitalsimulation](../XSPICE/) — ereignisgesteuerte und gemischtsignalige Modelle in der Desktop-App.
- [Fehlerbehebung](../Simulation-Troubleshooting/) — Verbindungen, Modelle und numerische Probleme diagnostizieren.
- [Tutorials](../Simulation-Tutorials/) — die vollständigen bestehenden SPICE- und XSPICE-Kurse mit ausführbaren Zeichnungen.

Informationen zur Sprache und Geräte-Referenz des Simulators selbst finden Sie in der offiziellen [ngspice-Dokumentation](https://ngspice.sourceforge.io/docs.html), im [PDF-Benutzerhandbuch](https://ngspice.sourceforge.io/docs/ngspice-manual.pdf) und im [HTML-Handbuch](https://ngspice.sourceforge.io/docs/ngspice-html-manual/manual.xhtml). Das Handbuch beschreibt ngspice insgesamt; TinyCAD stellt die hier beschriebenen unterstützten integrierten Arbeitsabläufe bereit, nicht jedoch eine uneingeschränkte Befehlsshell.
