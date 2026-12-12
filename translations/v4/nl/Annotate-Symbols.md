---
layout: default
---
# Componenten nummeren
{: #number-components}
{: #number-components-automatically-with-annotate-symbols}

Twee weerstanden kunnen allebei **1 kΩ** zijn. Hun referenties, zoals **R1** en **R2**, onderscheiden ze in de tekening, onderdelenlijst en netlist. **R?** betekent dat een weerstand nog een nummer nodig heeft.

Gebruik **Symbolen annoteren** om [ontbrekende nummers in te vullen](#fill-in-missing-numbers) in een tekening, of [de referentiepenseel te gebruiken](#use-the-reference-painter) om zelf de volgorde te kiezen.

TinyCAD nummert componenten van boven naar beneden op elk blad. Als de middelpunten van symbolen op gelijke hoogte liggen, werkt het van links naar rechts. Elk voorvoegsel heeft een eigen reeks, dus R1 en R2 kunnen aan weerszijden van C1 staan.

## Ontbrekende nummers invullen
{: #fill-in-missing-numbers}

1. Sla een kopie op als de tekening al een onderdelenlijst of PCB-layout heeft.
2. Kies in TinyCAD Desktop **Tools → Annotate Symbols**. Kies in de browser **File → Annotate Symbols**.
3. Kies **Referenties toevoegen** en **On-genummerde referenties**. Laat **Startwaarde** op **0** staan om verder te gaan vanaf het hoogste bestaande nummer voor elk voorvoegsel.
4. Kies **Alle bladen** om rekening te houden met nummers in de hele tekening. **Dit blad** controleert alleen het actieve blad, waardoor nummers van andere bladen opnieuw kunnen worden gebruikt.
5. Selecteer **OK**. Controleer of de vraagtekens verdwenen zijn en de bestaande referenties ongewijzigd zijn.

![Symbolen annoteren met Add References, start value 0, Unnumbered references en All Sheets geselecteerd](/v4/Images/tasks/number-dialog.png)

<details markdown="1">
<summary>Bekijk hoe TinyCAD drie weerstanden nummert</summary>

De eerste weerstand heeft al een referentie. Bij de andere twee staat nog **R?**.

![Drie weerstanden met de aanduidingen R1, R? en R?](/v4/Images/tasks/number-before.png)

Met **On-genummerde referenties** blijft **R1** behouden en krijgen de andere twee de aanduidingen **R2** en **R3**.

![Dezelfde drie weerstanden met de aanduidingen R1, R2 en R3](/v4/Images/tasks/number-after.png)

</details>

## Het referentiepenseel gebruiken
{: #use-the-reference-painter}

Gebruik het penseel wanneer de nummering een pad door het circuit moet volgen. Je kunt onderdelen bijvoorbeeld van de ingang naar de uitgang nummeren, ook als je ze in een andere volgorde hebt geplaatst.

1. Open **Symbolen annoteren** via **Tools** in Desktop of **File** in de browser.
2. Stel **Startwaarde** in op het laagste nummer dat je wilt gebruiken. Laat dit op **0** staan om vanaf 1 te nummeren.
3. Selecteer **Referenties toewijzen met een klik**. De cursor verandert in een dradenkruis.
4. **Klik met de linkermuisknop** op elk symbool in de gewenste volgorde. TinyCAD wijst onmiddellijk een nummer toe, ook als het symbool er al een heeft. **Klik met de rechtermuisknop** op een symbool om het nummer te wissen, bijvoorbeeld van **R10** naar **R?**.
5. Druk op <kbd>Esc</kbd> of selecteer **Toewijzing beëindigen** op de werkbalk. Gebruik **Ongedaan maken** of **Opnieuw** om telkens één wijziging ongedaan te maken of opnieuw uit te voeren.

Het penseel controleert alleen het **huidige blad**. Voor elk voorvoegsel kijkt het naar de andere symbolen en gaat het verder na het hoogste nummer, waarbij de startwaarde als minimum wordt gebruikt. Als je unieke referenties op meerdere bladen nodig hebt, controleer dan op dubbele nummers voordat je exporteert.

In dit voorbeeld is de startwaarde **10**. Klik eerst op de rechterweerstand om **R10** toe te wijzen en daarna op de middelste om **R11** toe te wijzen. De linkerweerstand behoudt **R1**.

![Referentiepenseel actief met R1 links, R11 in het midden en R10 rechts](/v4/Images/tasks/reference-painter.png)

Voor [componenten met meerdere delen](../Multi-part-symbols/) kunnen verwisselbare poorten van hetzelfde component hetzelfde pakketnummer delen. Het penseel wijst de eerstvolgende beschikbare eenheid in het laatste pakket toe voordat het aan een nieuw pakket begint. Onderdelen met verschillende contouren behouden de geselecteerde eenheid.

## Bestaande nummers wijzigen
{: #change-existing-numbers}

Als je meerdere referenties tegelijk wilt wijzigen, open je **Symbolen annoteren**, kies je de actie en het bereik en selecteer je vervolgens **OK**.

| Doel | Keuze |
| --- | --- |
| Alle componenten binnen het bereik hernummeren | Kies **Referenties toevoegen** en **Alle referenties**. Bestaande nummers kunnen veranderen. |
| Eén componentfamilie hernummeren | Kies **Referenties toevoegen** en **Overeenkomende referenties**. Voer een voorvoegsel in, zoals **R?**. Controleer of er andere voorvoegsels zijn die ook met R beginnen. |
| Bij een gekozen nummer beginnen | Voer een **Startwaarde** in, bijvoorbeeld **101**. Controleer of dit conflicten oplevert met nummers die je behoudt. |
| Nummering wissen | Kies **Referenties verwijderen** en controleer het bereik voordat je bevestigt. Een referentie zoals **R12** wordt weer **R?**. |

Als je één specifiek nummer wilt toewijzen, [bewerk je het veld Ref van het component](../Component-properties/).

Na het hernummeren [controleer je de netten](../Netlist-Editor/) en genereer je de betreffende [onderdelenlijsten en ontwerpbestanden opnieuw](../Advanced/). Vergelijk de referenties met eventuele bestaande printplaten voordat je het ontwerp overdraagt.
