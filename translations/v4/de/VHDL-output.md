---
layout: default
---
# VHDL-Ausgabe
{: #vhdl-output}

TinyCAD verwendet die Konnektivität Ihres Schaltplans, die Symbol-Pindefinitionen und VHDL-orientierte Symbole, um eine VHDL-Beschreibung des Entwurfs zu erzeugen.

Der VHDL-Export ist in TinyCAD Desktop und TinyCAD Web verfügbar. In Desktop, Workspace und verbundenem Cloud-Speicher können Sie auswählen, wo die Datei gespeichert werden soll. Im lokalen Dateimodus des Browsers wird sie heruntergeladen.

## Wofür VHDL verwendet wird
{: #what-vhdl-is-used-for}

VHDL steht für Very High Speed Integrated Circuit Hardware Description Language. Es dient zur Beschreibung digitaler Hardware wie Logikgattern, Zählern, Zustandsautomaten, Bussen und größeren wiederverwendbaren Blöcken.

VHDL wird häufig verwendet, um:

- digitale Logik vor dem Bau der Hardware zu simulieren
- wiederverwendbare Entwurfsblöcke mit definierten Ein- und Ausgängen zu beschreiben
- hierarchische FPGA- oder ASIC-Entwürfe aus kleineren Modulen aufzubauen
- einen Entwurf an nachgelagerte Synthese- oder Verifikationswerkzeuge zu übergeben

In der Praxis definiert ein VHDL-Entwurf üblicherweise:

- eine **Entity**: die externen Ports des Blocks
- eine **Architecture**: die interne Logik oder Struktur

Die VHDL-Unterstützung von TinyCAD ist besonders nützlich, wenn Sie die Struktur eines digitalen Entwurfs als Schaltplan erfassen und diese Struktur in VHDL-Form exportieren möchten.

## Vorbereiten des Schaltplans
{: #preparing-the-schematic}

Um eine VHDL-Ausgabe zu erzeugen, erstellen Sie den Schaltplan mit Symbolen aus der VHDL-Bibliothek. Diese Symbole sind so gestaltet, dass TinyCAD erkennen kann, welche Pins Eingänge, Ausgänge und benannte Verbindungen sind.

VHDL-orientierte Symbole finden Sie auch auf [tinycad.net](https://www.tinycad.net/Search?key=%23vhdl).

Verwenden Sie die Symbole wie alle anderen TinyCAD-Symbole, achten Sie dabei aber besonders auf die Benennung:

- Verwenden Sie für Ein- und Ausgänge der obersten Ebene die Symbole der VHDL-Bibliothek und weisen Sie jedem den erforderlichen Signalnamen zu.
- Interne Leitungen sollten überall einheitlich benannt werden, wenn dasselbe Signal verbunden werden soll.
- Pinnamen, Richtungen und Pinnummern benutzerdefinierter Symbole müssen korrekt sein.

TinyCAD benennt verbundene Leitungen automatisch. Explizite Beschriftungen sind jedoch weiterhin die eindeutigste Möglichkeit, die exportierten Signalnamen festzulegen.

## Wie TinyCAD Symbole VHDL-Blöcken zuordnet
{: #how-tinycad-pairs-symbols-with-vhdl}

Mit TinyCAD lassen sich hierarchische VHDL-orientierte Entwürfe erstellen, ohne die mehrteilige hierarchische Schaltplanfunktion von TinyCAD zu verwenden.

Der vorgesehene Arbeitsablauf sieht folgendermaßen aus:

1. Erstellen oder sammeln Sie die VHDL-Dateien, die das Verhalten Ihrer wiederverwendbaren Blöcke definieren.
2. Erstellen Sie in einer Projektbibliothek passende TinyCAD-Symbole für diese Blöcke.
3. Benennen Sie jedes Symbol genauso wie die zugehörige VHDL-Datei oder Entwurfseinheit.
4. Stellen Sie sicher, dass jeder Symbol-Pin den korrekten Pinnamen, die korrekte Richtung und eine eindeutige Pinnummer hat.

Jedes Mal, wenn Sie eines dieser Symbole im Schaltplan platzieren, kann TinyCAD die Symbolinstanz dem gleichnamigen VHDL-Block zuordnen.

So lassen sich größere Entwürfe praktisch aus kleineren VHDL-definierten Modulen aufbauen, während die Struktur der obersten Ebene weiterhin als Schaltplan gezeichnet wird.

## Arbeiten mit Bussen
{: #working-with-buses}

Verwenden Sie für die VHDL-Ausgabe die BUS-Zeichenfunktion von TinyCAD nicht zur logischen Definition des Busses. Definieren Sie Busse stattdessen, indem Sie Leitungen direkt benennen.

Beispiele:

- `A(7:0)` definiert einen 8-Bit-Bus namens `A`
- `A(3)` bezeichnet ein Bit dieses Busses
- `A(7:4)` bezeichnet einen Ausschnitt dieses Busses

Verwenden Sie bei Ein- und Ausgangssymbolen dieselbe Benennungsweise, wenn sie Busse darstellen.

Bei Busbereichen der Form `A(i:j)` muss `i` größer als `j` sein.

Sie können zur besseren Lesbarkeit weiterhin einen Busabzweig zeichnen. Für den VHDL-Export ist jedoch die Benennung der Leitungen entscheidend, nicht die grafische Darstellung des Busses.

## Erzeugen der VHDL-Datei
{: #generating-the-vhdl-file}

Wenn der Schaltplan fertig ist, wählen Sie in Desktop **Tools → Create VHDL file (VHDL-Datei erstellen)** oder in der Browsersymbolleiste **File → Generate → Create VHDL file (Datei → Erzeugen → VHDL-Datei erstellen)**. Führen Sie zuvor den [Design Rules Check](../Design-Rules-Check/) aus, um Verdrahtungs- oder Symbolprobleme zu finden, bevor Sie die Ausgabe erzeugen.

## Praktische Checkliste
{: #practical-checklist}

Überprüfen Sie vor dem Export Folgendes:

- Ein- und Ausgänge der obersten Ebene sind genau so benannt, wie sie in VHDL erscheinen sollen
- benutzerdefinierte Symbole haben die richtigen Pinrichtungen
- Pinnummern sind bei jedem Symbol eindeutig
- gemeinsam genutzte Netze, die verbunden sein sollen, haben tatsächlich denselben Namen
- Busse sind mit VHDL-typischen Bereichen wie `DATA(15:0)` benannt

Wenn die erzeugte VHDL-Datei nicht Ihren Erwartungen entspricht, liegt die Ursache meist an einer falschen Pindefinition, einer fehlenden Leitungsbezeichnung oder einer uneinheitlichen Busbenennung.

## Beispielentwürfe
{: #example-designs}

Der TinyCAD-Quellbaum enthält ein kleines VHDL-Beispiel, das auf einem 4-Bit-Prozessorentwurf basiert. Die Durchsicht dieser Dateien ist hilfreich, um die erwartete Symbolbenennung und Projektstruktur zu verstehen.

Das Beispiel ist im [VHDL-Beispielordner des TinyCAD-Repository](https://github.com/matt123p/TinyCAD/tree/master/examples/vhdl) verfügbar.

- Zurück zu [Erweitert](../Advanced/)
- Zurück zum [Inhaltsverzeichnis v4](../CONTENTS/)
