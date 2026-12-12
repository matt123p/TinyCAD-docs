---
layout: default
---
# Digitale Schaltungen simulieren
{: #simulate-digital-circuits}
{: #simulate-digital-and-mixed-signal-circuits}

Verwenden Sie XSPICE in TinyCAD Desktop, um Logikgatter, Taktgeber und Schaltungen zu testen, die analoge und digitale Signale kombinieren.

## Ein digitales Beispiel ausführen
{: #run-a-digital-example}
{: #run-the-digital-course}

1. Wählen Sie **Datei (File) → Beispiel öffnen (Open Example) → XSPICE and digital tutorial**.
2. Öffnen Sie **logic-hazard** und wählen Sie dessen Simulationsblatt aus.
3. Wählen Sie **Ausführen (Run)**. Vergleichen Sie den Ausgangsimpuls mit dem [Zeitbeispiel](../XSPICE-Tutorial-03/).

<aside class="manual-ai-callout" markdown="1">

**KI-Assistent · TinyCAD Desktop**

**Die Annahmen hinter einem digitalen Modell überprüfen**

Bitten Sie den Assistenten, die Gatterlaufzeiten und Brückenschwellenwerte in Ihrem Modell zu bestimmen. Falls Daten fehlen, bitten Sie um klar gekennzeichnete Schätzwerte und führen Sie die Schaltung mit unterschiedlichen Werten erneut aus.

**KI kann Fehler machen. Verlassen Sie sich bei kritischem Schaltungsdesign nicht auf KI.**
{: .manual-ai-warning}

[KI-Assistent verbinden](../AI-Setup/)
[XSPICE-Annahmen überprüfen](../AI-Tasks/#check-xspice-assumptions)

</aside>

**Verwenden Sie einen Browser?** Sie können gespeicherte XSPICE-Ergebnisse anzeigen. Um eine neue XSPICE-Simulation auszuführen, öffnen Sie die Zeichnung in Desktop.

## Das passende Logikmodell auswählen
{: #choose-the-right-logic-model}

| Ansatz | Funktionsweise | Einsatzbereich |
| --- | --- | --- |
| Mitgelieferte **Digitallogik** und **Funktionsblöcke** | Übertragbare analoge Verhaltens-SPICE-Modelle mit konfigurierten Versorgungsspannungen und Schwellenwerten | Systemuntersuchungen im Browser und in Desktop |
| XSPICE-Tutorialsymbole/-modelle | Ereignisgesteuerte Logik, Laufzeiten, Speicher und explizite Analog-Digital-Brücken | Native Mixed-Signal-Simulation in Desktop |

Ein optisch ähnliches Gatter kann daher eine andere Modellierungskonvention haben. Ersetzen Sie Modelle nicht allein aufgrund ihres Aussehens durch andere. Keiner der beiden Ansätze führt dazu, dass die Abbildung einer ESP32-, Raspberry-Pi- oder Arduino-Platine Firmware ausführt. Die TinyCAD-Integration ist keine allgemeine HDL- oder Umgebung zur Ausführung eingebetteter Software.

## Analoge und digitale Knoten
{: #analogue-and-digital-nodes}

Analoge Knoten führen kontinuierlich veränderliche Spannungen/Ströme. Digitale Ereignisknoten führen Zustände. Eine **ADC-Brücke** wendet Schwellenwerte an, um analoge Eingänge digitalen Zuständen zuzuordnen; eine **DAC-Brücke** bildet einen digitalen Zustand auf einen analogen Ausgangspegel ab. Diese Brücken beschreiben die Umwandlung zwischen Simulationsbereichen und sind nicht notwendigerweise vollständige physische ADC/DAC-Bausteine.

Überprüfen Sie Schwellenwerte, Versorgungsspannungen und Ausgangslast. Eine Spannung zwischen gültigen Logikschwellenwerten kann einen unbekannten Zustand ergeben. Ein Speicher kann unbekannt bleiben, bis Takt-/Reset-Bedingungen seinen Zustand festlegen. Ein unbekannter Zustand ist eine nützliche Diagnoseinformation; ihn durch eine angenommene 0 zu ersetzen, kann ein tatsächliches Timing- oder Initialisierungsproblem verschleiern.

Durch Laufzeiten spielt die Zeit eine Rolle. Gatter mit unterschiedlichen Pfadlaufzeiten können einen Hazard verursachen, obwohl eine statische Wahrheitstabelle korrekt aussieht. Wählen Sie eine maximale Schrittweite für die Transientenanalyse, die sowohl den analogen Verlauf als auch das zu messende Timing auflöst. Leiten Sie eine Ereignisverzögerung nicht allein aus einer groben Anzeige ab.

## Den Digitalkurs erkunden
{: #explore-the-digital-course}

Das [sechskapitelige XSPICE-Tutorial](../XSPICE-Tutorial/) behandelt Brücken und den ersten Lauf, Gatter und Wahrheitstabellen, Hazards, Flipflops, Zähler und Mixed-Signal-Filterung. Es enthält Schaltpläne, Solver-Diagramme und herunterladbare Begleitdateien.

Verwenden Sie **Ansicht (View) → Erklärung anzeigen (View Explanation)** für die Lernnotizen. Jedes Beispiel enthält die Code-Modelle und einen gespeicherten Simulationslauf. Speichern Sie eine Kopie, bevor Sie Schwellenwerte, Laufzeiten sowie Reset- oder Takt-Timing ändern.

## Referenz zum Upstream-Projekt
{: #upstream-reference}

XSPICE erweitert ngspice um Code-Modelle und ein ereignisgesteuertes Simulationssystem, das mit dem analogen Solver zusammenarbeitet. Es eignet sich für Gatter, Taktgeber, Speicher und gemischte Analog-Digital-Systeme. Einen Überblick über die Upstream-Architektur finden Sie in der offiziellen [XSPICE-Übersicht](https://ngspice.sourceforge.io/xspice.html).

Syntax für Code-Modelle und unterstützte Ports finden Sie in der offiziellen [ngspice-Dokumentation und im Handbuch](https://ngspice.sourceforge.io/docs.html). Das [XSPICE-HOWTO](https://ngspice.sourceforge.io/xspicehowto.html) behandelt die Entwicklung von Code-Modellen, und die [XSPICE-Anwendung](https://ngspice.sourceforge.io/xspiceusage.html) bietet weitere Beispiele und Hintergrundinformationen. Diese Ressourcen beschreiben ngspice als Ganzes. TinyCAD verwendet die mitgelieferten nativen Module; beliebige, vom Benutzer bereitgestellte kompilierte Code-Modelle werden nicht über einen Zeichnungsanhang geladen.
