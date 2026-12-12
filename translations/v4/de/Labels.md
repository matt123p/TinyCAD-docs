---
layout: default
---
# Signale mit Bezeichnungen verbinden
{: #connect-signals-with-labels}

Bezeichnungen sind elektrisch aktive Netznamen. Alle Drähte mit derselben Bezeichnung
werden als verbunden behandelt, auch wenn keine physische Leitung zwischen ihnen gezeichnet ist.

Verwenden Sie Bezeichnungen, um:

- Punkte zu verbinden, die auf demselben Blatt weit auseinanderliegen,
- visuelle Unübersichtlichkeit in dichten Schaltplänen zu verringern,
- Netze zwischen Blättern derselben Zeichnung zu verbinden,
- hierarchische Symbolpins mit internen Netzen zu verbinden.

## Funktionsweise von Bezeichnungen
{: #how-labels-work}

- Eine Bezeichnung wird mit dem darunterliegenden Draht verbunden.
- Die Verbindung richtet sich nach dem **Bezeichnungstext**, nicht nach der Position.
- Die **Form** der Bezeichnung ist lediglich ein visueller Stil und ändert weder die Verbindung,
	noch die Netzlistenerstellung oder das DRC-Verhalten.
- Verwenden Sie überall denselben Namen, wenn Sie ein einziges elektrisches Netz meinen.

## Richtlinien für die Benennung von Bezeichnungen
{: #label-naming-guidelines}

- Verwenden Sie aussagekräftige Netznamen wie `RESET`, `SCL`, `+5V`, `ADC_IN0`.
- Achten Sie im gesamten Entwurf auf eine einheitliche Benennung.
- Vermeiden Sie versehentliche Abweichungen (`GND` gegenüber `GN D`, `CLK` gegenüber `Clk`), da dadurch
	unterschiedliche Netze entstehen.
- Wenn Ihre Benennung Zahlen enthält, können Sie bei wiederholtem Platzieren numerische Suffixe
	mit den Optionen für den Namen der Wiederholungsrichtung (Repeat Direction) erhöhen oder verringern.

## Bezeichnungsformen und ihre Verwendung
{: #label-shapes-and-why-to-use-them}

TinyCAD stellt in den Optionen des Bezeichnungswerkzeugs mehrere Bezeichnungsformen bereit. Wählen Sie die Form
nach Lesbarkeit und Zeichenstil aus; elektrisch sind alle Formen gleichwertig.

Typische Gründe für die Verwendung verschiedener Formen:

- häufig wiederverwendete Netze von einmalig verwendeten lokalen Netzen abzugrenzen,
- Verbindungen außerhalb des Blatts oder über Blockgrenzen hinweg visuell hervorzuheben,
- Signalrichtung oder -absicht für menschliche Leser kenntlich zu machen,
- den Schaltplanstil Ihres Teams oder Unternehmens einzuhalten.

Praktische Faustregel: Wählen Sie eine kleine Anzahl von Formen aus und verwenden Sie diese einheitlich, damit Leser
den Plan schnell überblicken können.

## Bezeichnungen platzieren und bearbeiten
{: #placing-and-editing-labels}

1. Wählen Sie das Bezeichnungswerkzeug (Label).
2. Geben Sie den Netznamen ein.
3. Wählen Sie bei Bedarf Ausrichtung und Form aus.
4. Platzieren Sie die Bezeichnung auf dem Zieldraht.
5. Wiederholen Sie den Vorgang für jede Stelle, die mit diesem Netz verbunden werden soll.

## Bezeichnungen in Zeichnungen mit mehreren Blättern
{: #labels-with-multi-sheet-drawings}

In einer Zeichnungsdatei mit mehreren Blättern werden Netze üblicherweise mithilfe von Bezeichnungen zwischen
Blättern verbunden. Unter [Zeichnungen mit mehreren Blättern](../Multiple-Sheet-Drawings/) finden Sie ein ausgearbeitetes Beispiel und ein Video zur Blattverwaltung und zu blattübergreifenden Bezeichnungen.

- Derselbe Bezeichnungsname auf verschiedenen Blättern bezeichnet dasselbe elektrische Netz.
- Diese blattübergreifende Verknüpfung wird beim Erstellen von Netzlisten verwendet.
- Verwenden Sie stabile, eindeutige Namen für gemeinsam genutzte Netze (`+3V3`, `GND`, `I2C_SDA`,
	`I2C_SCL` usw.).

Empfohlener Arbeitsablauf:

1. Legen Sie die gemeinsamen Netznamen vorab fest.
2. Verwenden Sie auf jedem Blatt exakt dieselben Namen.
3. [Prüfen Sie das Netz](../Netlist-Editor/) und vergleichen Sie die Pinliste mit den vorgesehenen Verbindungen.
