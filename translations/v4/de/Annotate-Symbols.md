---
layout: default
---
# Komponenten nummerieren
{: #number-components}
{: #number-components-automatically-with-annotate-symbols}

Zwei Widerstände können beide **1 kΩ** haben. Ihre Referenzkennzeichen, etwa **R1** und **R2**, unterscheiden sie in der Zeichnung, der Stückliste und der Netzliste. **R?** bedeutet, dass ein Widerstand noch eine Nummer benötigt.

Verwenden Sie **Symbole annotieren**, um [fehlende Nummern in einer Zeichnung zu ergänzen](#fill-in-missing-numbers), oder [den Referenzpinsel zu verwenden](#use-the-reference-painter), um die Reihenfolge selbst festzulegen.

TinyCAD nummeriert Komponenten auf jedem Blatt von oben nach unten. Wenn die Symbolmittelpunkte auf gleicher Höhe liegen, erfolgt die Nummerierung von links nach rechts. Jedes Präfix hat eine eigene Nummernfolge, daher können R1 und R2 auf beiden Seiten von C1 liegen.

## Fehlende Nummern ergänzen
{: #fill-in-missing-numbers}

1. Speichern Sie eine Kopie, falls die Zeichnung bereits eine Stückliste oder ein PCB-Layout enthält.
2. Wählen Sie in TinyCAD Desktop **Werkzeuge → Symbole annotieren (Tools → Annotate Symbols)**. Im Browser wählen Sie **Datei → Symbole annotieren (File → Annotate Symbols)**.
3. Wählen Sie **Referenzen hinzufügen** und **Unnummerierte Referenzen**. Belassen Sie **Startwert** bei **0**, um für jedes Präfix bei der höchsten vorhandenen Nummer fortzufahren.
4. Wählen Sie **Alle Blätter**, damit die Nummern in der gesamten Zeichnung berücksichtigt werden. **Dieses Blatt** prüft nur das aktive Blatt; dadurch können Nummern von anderen Blättern wiederverwendet werden.
5. Wählen Sie **OK**. Prüfen Sie, ob die Fragezeichen verschwunden sind und die vorhandenen Referenzkennzeichen unverändert geblieben sind.

![Dialog „Symbole annotieren“ mit ausgewählten Optionen „Referenzen hinzufügen“, Startwert 0, „Unnummerierte Referenzen“ und „Alle Blätter“](/v4/Images/tasks/number-dialog.png)

<details markdown="1">
<summary>Sehen Sie, wie TinyCAD drei Widerstände nummeriert</summary>

Der erste Widerstand hat bereits ein Referenzkennzeichen. Bei den beiden anderen steht noch **R?**.

![Drei Widerstände mit den Kennzeichnungen R1, R? und R?](/v4/Images/tasks/number-before.png)

Mit **Unnummerierte Referenzen** bleibt **R1** erhalten; den beiden anderen Widerständen werden **R2** und **R3** zugewiesen.

![Dieselben drei Widerstände mit den Kennzeichnungen R1, R2 und R3](/v4/Images/tasks/number-after.png)

</details>

## Den Referenzpinsel verwenden
{: #use-the-reference-painter}

Verwenden Sie den Pinsel, wenn die Nummerierung einem Verlauf durch die Schaltung folgen soll. Sie können beispielsweise Bauteile vom Eingang zum Ausgang nummerieren, auch wenn Sie sie in einer anderen Reihenfolge platziert haben.

1. Öffnen Sie **Symbole annotieren** über **Werkzeuge (Tools)** in Desktop oder **Datei (File)** im Browser.
2. Legen Sie als **Startwert** die niedrigste Nummer fest, die Sie verwenden möchten. Belassen Sie den Wert bei **0**, um mit der Nummerierung ab 1 zu beginnen.
3. Wählen Sie **Referenzen per Klick vergeben**. Der Cursor wird zu einem Fadenkreuz.
4. Klicken Sie mit der **linken Maustaste** nacheinander auf die Symbole in der gewünschten Reihenfolge. TinyCAD weist sofort eine Nummer zu, auch wenn das Symbol bereits eine hat. Klicken Sie mit der **rechten Maustaste** auf ein Symbol, um seine Nummer zu löschen, beispielsweise von **R10** zu **R?**.
5. Drücken Sie <kbd>Esc</kbd> oder wählen Sie auf der Symbolleiste **Referenzvergabe beenden**. Verwenden Sie **Rückgängig (Undo)** oder **Wiederholen (Redo)**, um jeweils eine Änderung rückgängig zu machen oder zu wiederholen.

Der Pinsel prüft nur das **aktuelle Blatt**. Für jedes Präfix ermittelt er die anderen Symbole und setzt die Nummerierung nach der höchsten Nummer fort; dabei dient der Startwert als Untergrenze. Wenn Sie eindeutige Referenzkennzeichen über mehrere Blätter hinweg benötigen, prüfen Sie vor dem Export, ob Duplikate vorhanden sind.

In diesem Beispiel ist der Startwert **10**. Klicken Sie zuerst auf den rechten Widerstand, um **R10** zuzuweisen, und dann auf den mittleren, um **R11** zuzuweisen. Der Widerstand links behält **R1**.

![Aktiver Referenzpinsel mit R1 links, R11 in der Mitte und R10 rechts](/v4/Images/tasks/reference-painter.png)

Bei [mehrteiligen Bauteilen](../Multi-part-symbols/) können austauschbare Gatter desselben Bauteils eine gemeinsame Gehäusenummer haben. Der Pinsel weist die nächste verfügbare Einheit im letzten Gehäuse zu, bevor er ein weiteres beginnt. Bauteile mit unterschiedlichen Umrissen behalten die ausgewählte Einheit.

## Vorhandene Nummern ändern
{: #change-existing-numbers}

Um mehrere Referenzkennzeichen auf einmal zu ändern, öffnen Sie **Symbole annotieren**, wählen Sie die Aktion und den Geltungsbereich und wählen Sie anschließend **OK**.

| Ziel | Auswahl |
| --- | --- |
| Alle Komponenten im Geltungsbereich neu nummerieren | Wählen Sie **Referenzen hinzufügen** und **Alle Referenzen**. Vorhandene Nummern können sich ändern. |
| Eine Bauteilfamilie neu nummerieren | Wählen Sie **Referenzen hinzufügen** und **Passende Referenzen**. Geben Sie ein Präfix wie **R?** ein. Prüfen Sie, ob es weitere Präfixe gibt, die ebenfalls mit R beginnen. |
| Mit einer bestimmten Nummer beginnen | Geben Sie einen **Startwert** wie **101** ein. Prüfen Sie, ob dadurch Nummern kollidieren, die Sie beibehalten möchten. |
| Nummerierung löschen | Wählen Sie **Referenzen entfernen** und prüfen Sie den Geltungsbereich, bevor Sie bestätigen. Ein Referenzkennzeichen wie **R12** wird wieder zu **R?**. |

Um eine bestimmte Nummer zuzuweisen, [bearbeiten Sie das Feld Ref der Komponente](../Component-properties/).

Prüfen Sie nach dem Neunummerieren [die Netze](../Netlist-Editor/) und erstellen Sie betroffene [Stücklisten und Designdateien neu](../Advanced/). Vergleichen Sie die Referenzkennzeichen mit einer vorhandenen Platine, bevor Sie das Design weitergeben.
