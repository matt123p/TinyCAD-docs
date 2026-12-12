---
layout: default
---
# Mehrteilige Bauteile erstellen
{: #create-multi-part-components}

## Mehrteilige Symbole (Teile pro Gehäuse)
{: #multi-part-symbols-parts-per-package}

TinyCAD unterstützt Bauteile mit mehreren logischen Einheiten in einem Gehäuse (zum
Beispiel Vierfachgatter).

Es werden zwei Arten mehrteiliger Symbole verwendet:

1. **Homogene** mehrteilige Symbole:
	 - Die Teile haben dieselbe Kontur,
	 - sie unterscheiden sich üblicherweise nur durch die Pinnummern.
2. **Heterogene** mehrteilige Symbole:
	 - Die Teile können unterschiedliche Konturen haben,
	 - die Teile können auch unterschiedliche Pinsätze/Funktionen haben.

Verwenden Sie homogene Symbole, wenn die Teile austauschbar sind; verwenden Sie heterogene Symbole, wenn jedes Teil
eine eigene Funktion hat.

### Arbeitsablauf für mehrteilige Symbole
{: #multi-part-workflow}

1. Legen Sie zuerst fest, ob das Symbol homogen oder heterogen sein soll.
2. Legen Sie die Anzahl der Teile pro Gehäuse fest.

Für homogene Teile:
- Das erste Teil definiert die Form des Symbols und die Anordnung der Pins

Für heterogene Teile:
- Sie können für jedes Teil eine andere Form zeichnen

## Gehäuse überprüfen
{: #check-the-package}

Zeichnen Sie für ein Vierfachgatter ein Gatter und verwenden Sie die Tabelle des Herstellers, um die Eingangs- und Ausgangsnummern für jedes der vier Teile zuzuweisen. Überprüfen Sie die [Versorgungspins](../Symbol-pins/#power-and-hidden-pins) anhand desselben Gehäuseplans.

<details markdown="1">
<summary>Zwei Gatter in einem 14-poligen Gehäuse vergleichen</summary>

Wählen Sie **Teil A** aus. Das erste Gatter verwendet die Pins 1 und 2 als Eingänge und Pin 3 als Ausgang.

![Teil A eines NAND-Vierfachgatters mit den Pins 1, 2 und 3 sowie den gemeinsamen Versorgungspins 7 und 14](/v4/Images/tasks/unit-a.png)

Wählen Sie **Teil B** aus. Das zweite Gatter verwendet die Pins 4 und 5 als Eingänge und Pin 6 als Ausgang. Beide Gatter gehören zum selben Bauteil.

![Teil B im selben Bibliotheksbauteil ausgewählt, mit den Pinnummern 4, 5 und 6](/v4/Images/tasks/unit-b.png)

</details>

Speichern Sie die Bibliothek. Platzieren Sie die Einheiten in einer Testzeichnung, [überprüfen Sie die Referenzen](../Annotate-Symbols/) und prüfen Sie die Pinnummern in der [Netzliste](../Netlist-Editor/). Vergewissern Sie sich, dass die [Stückliste](../Bill-Of-Materials/) das physische Gehäuse korrekt zählt.
