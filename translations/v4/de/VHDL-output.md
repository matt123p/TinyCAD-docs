---
layout: default
---
# VHDL erzeugen
{: #generate-vhdl}

TinyCAD verwendet die Verbindungen in Ihrem Schaltplan, die Pin-Definitionen der Symbole und VHDL-orientierte Symbole, um eine VHDL-Beschreibung des Entwurfs zu erzeugen.

Der VHDL-Export ist in Desktop und TinyCAD Web verfügbar. In Desktop, Workspace und verbundenem Cloud-Speicher können Sie auswählen, wo die Datei gespeichert werden soll. Im lokalen Dateimodus des Browsers wird sie heruntergeladen.

## Wofür VHDL verwendet wird
{: #what-vhdl-is-used-for}

VHDL steht für Very High Speed Integrated Circuit Hardware Description Language. Damit wird digitale Hardware wie Logikgatter, Zähler, Zustandsautomaten, Busse und größere wiederverwendbare Blöcke beschrieben.

VHDL wird häufig verwendet für:

- die Simulation digitaler Logik vor dem Aufbau der Hardware
- die Beschreibung wiederverwendbarer Entwurfsblöcke mit festgelegten Ein- und Ausgängen
- den Aufbau hierarchischer FPGA- oder ASIC-Entwürfe aus kleineren Modulen
- die Übergabe eines Entwurfs an nachgelagerte Synthese- oder Verifikationswerkzeuge

In der Praxis definiert ein VHDL-Entwurf in der Regel:

- eine **Entity**: die externen Ports des Blocks
- eine **Architecture**: die interne Logik oder Struktur

Die VHDL-Unterstützung von TinyCAD ist besonders nützlich, wenn Sie die Struktur eines digitalen Entwurfs als Schaltplan erfassen und diese Struktur im VHDL-Format exportieren möchten.

## Schaltplan vorbereiten
{: #preparing-the-schematic}

Um eine VHDL-Ausgabe zu erstellen, erstellen Sie den Schaltplan mit Symbolen aus der VHDL-Bibliothek. Diese Symbole sind so ausgelegt, dass TinyCAD erkennen kann, welche Pins Eingänge, Ausgänge und benannte Verbindungen sind.

VHDL-orientierte Symbole finden Sie auch auf [tinycad.net](https://www.tinycad.net/Search?key=%23vhdl).

Verwenden Sie die Symbole wie alle anderen TinyCAD-Symbole, achten Sie jedoch besonders auf die Benennung:

- Verwenden Sie für Ein- und Ausgänge auf oberster Ebene die Symbole aus der VHDL-Bibliothek und geben Sie jedem den erforderlichen Signalnamen.
- Interne Leitungen sollten überall einheitlich benannt werden, wo dasselbe Signal verbunden werden muss.
- Bei benutzerdefinierten Symbolen müssen Pin-Namen, Richtungen und Pinnummern korrekt sein.

TinyCAD benennt verbundene Leitungen automatisch, aber explizite Beschriftungen sind nach wie vor die eindeutigste Möglichkeit, die exportierten Signalnamen festzulegen.

## Wie TinyCAD Symbole und VHDL einander zuordnet
{: #how-tinycad-pairs-symbols-with-vhdl}

TinyCAD kann für hierarchische VHDL-orientierte Entwürfe verwendet werden, ohne auf TinyCADs Funktion für hierarchische Schaltpläne mit mehreren Dateien angewiesen zu sein.

Der vorgesehene Arbeitsablauf lautet:

1. Erstellen oder sammeln Sie die VHDL-Dateien, die das Verhalten Ihrer wiederverwendbaren Blöcke definieren.
2. Erstellen Sie passende TinyCAD-Symbole für diese Blöcke in einer Projektbibliothek.
3. Geben Sie jedem Symbol denselben Namen wie der entsprechenden VHDL-Datei oder Entwurfseinheit.
4. Stellen Sie sicher, dass jeder Symbol-Pin den richtigen Pin-Namen und die richtige Richtung sowie eine eindeutige Pinnummer hat.

Jedes Mal, wenn Sie eines dieser Symbole im Schaltplan platzieren, kann TinyCAD die Symbolinstanz dem gleichnamigen VHDL-Block zuordnen.

So lassen sich größere Entwürfe praktisch aus kleineren, in VHDL definierten Modulen aufbauen, während die Struktur auf oberster Ebene weiterhin als Schaltplan gezeichnet wird.

## Mit Bussen arbeiten
{: #working-with-buses}

Verwenden Sie für die VHDL-Ausgabe die BUS-Zeichenfunktion von TinyCAD nicht, um den Bus logisch zu definieren. Definieren Sie Busse stattdessen durch die direkte Benennung von Leitungen.

Beispiele:

- `A(7:0)` definiert einen 8-Bit-Bus namens `A`
- `A(3)` verweist auf ein Bit dieses Busses
- `A(7:4)` verweist auf einen Ausschnitt dieses Busses

Verwenden Sie bei Eingangs- und Ausgangssymbolen denselben Benennungsstil, wenn sie Busse darstellen.

Bei Busbereichen der Form `A(i:j)` muss `i` größer als `j` bleiben.

Sie können zur besseren Lesbarkeit weiterhin einen Busabzweig zeichnen. Für den VHDL-Export ist jedoch die Benennung der Leitungen entscheidend, nicht die grafische Darstellung des Busses.

## VHDL-Datei erzeugen
{: #generating-the-vhdl-file}

Wenn der Schaltplan fertig ist, wählen Sie in Desktop **Werkzeuge → VHDL-Datei erstellen (Create VHDL file)** oder in der Browser-Symbolleiste **Datei → Erzeugen → VHDL-Datei erstellen (Create VHDL file)**. Führen Sie zuerst die [Designregelnprüfung (Design Rules Check)](../Design-Rules-Check/) aus, um Verdrahtungs- oder Symbolprobleme vor dem Erzeugen der Ausgabe zu finden.

## Praktische Checkliste
{: #practical-checklist}

Prüfen Sie vor dem Export Folgendes:

- Die Ein- und Ausgänge auf oberster Ebene sind genau so benannt, wie sie in VHDL erscheinen sollen.
- Benutzerdefinierte Symbole haben die korrekten Pin-Richtungen.
- Die Pinnummern sind bei jedem Symbol eindeutig.
- Gemeinsame Netze, die verbunden sein sollen, haben tatsächlich denselben Namen.
- Busse sind mit VHDL-typischen Bereichen benannt, zum Beispiel `DATA(15:0)`

Wenn die erzeugte VHDL-Datei nicht Ihren Erwartungen entspricht, liegt die Ursache meist in einer falschen Pin-Definition, einem fehlenden Leitungsnamen oder einer uneinheitlichen Busbenennung.

## Beispielentwürfe
{: #example-designs}

Der TinyCAD-Quellbaum enthält ein kleines VHDL-Beispiel, das auf einem 4-Bit-Prozessorentwurf basiert. Die Dateien bieten einen guten Einblick in die erwartete Symbolbenennung und Projektstruktur.

Das Beispiel ist im [Repository-Ordner mit TinyCAD-VHDL-Beispielen](https://github.com/matt123p/TinyCAD/tree/master/examples/vhdl) verfügbar.
