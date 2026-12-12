---
layout: default
---
# Een tekening voorbereiden voor PCB-layout
{: #prepare-a-drawing-for-pcb-layout}

Vraag welk netlijstformaat en welke footprintnamen de ontvangende PCB-tool verwacht. TinyCAD exporteert component- en verbindingsgegevens. Componenten plaatsen en sporen routeren gebeurt in het PCB-programma.

## Het schema controleren
{: #check-the-schematic}

1. Sla de tekening op. Open bij een [hiërarchisch project](../Hierarchical-Designs/) het bovenliggende schema en los eventuele ontbrekende onderliggende schema's op.
2. [Wijs referenties toe](../Annotate-Symbols/). Controleer op vraagtekens en dubbele identificaties op verschillende bladen. Behoud bestaande PCB-referenties wanneer u een ontwerp herziet.
3. [Selecteer elk geplaatst component](../Component-properties/) en controleer of het **Package** overeenkomt met de footprintbibliotheek van de bestemming. Vergelijk de fysieke pinnummers met de footprintpads, met inbegrip van verborgen voedingspinnen en onderdelen met meerdere eenheden.
4. [Controleer de netten](../Netlist-Editor/). Volg voedingslijnen, connectoren en signalen die grenzen tussen bladen overschrijden. Voer in Desktop de [ontwerpregelscontrole uit (Design Rules Check)](../Design-Rules-Check/) en bekijk elk resultaat.
5. [Genereer de PCB-netlijst](../Generate-Netlist/). Selecteer een ondersteund formaat dat door de ontvangende tool wordt geaccepteerd.

## De overdracht controleren
{: #verify-the-transfer}

Open het exportbestand in een teksteditor. Kies een bekend signaal en vergelijk de component- en pinparen met TinyCAD. In het voorbeeld met de spanningsdeler moet **OUT** verbinding maken met **R1.2** en **R2.1**.

<details markdown="1">
<summary>Vergelijk een geplaatste weerstand met de PADS-PCB-export</summary>

Selecteer R1. Het veld **Package** bevat in dit voorbeeld `R_0805_2012Metric`. Gebruik de footprintnaam die door uw eigen PCB-bibliotheek wordt vereist.

![R1 geselecteerd in het schema, met Package ingesteld op R_0805_2012Metric](/v4/Images/tasks/package.png)

Zoek R1 in de sectie `*PART*` van het geëxporteerde bestand. De naam ernaast moet exact overeenkomen met het veld Package.

![De PADS-PCB-export koppelt R1 aan R_0805_2012Metric](/v4/Images/tasks/pads.png)

</details>

Controleer na het importeren op ontbrekende footprints en niet-overeenkomende pads. Vergelijk de fysieke onderdelen met de [stuklijst](../Bill-Of-Materials/). Als een verbinding ontbreekt, [corrigeer die dan in de tekening](../Connection-problems/) en genereer het bestand opnieuw, zodat toekomstige exports de correctie behouden.
