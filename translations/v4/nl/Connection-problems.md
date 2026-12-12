---
layout: default
---
# Ontbrekende of onverwachte verbindingen oplossen
{: #fix-missing-or-unexpected-connections}

Kies twee pinnen die verbonden moeten zijn. [Open de netlistweergave (Netlist view)](../Netlist-Editor/), zoek naar de eerste componentreferentie en zoek de pin op in **Symbolen (Symbols)**. Beweeg de aanwijzer over die rij. Loopt de markering door tot de tweede pin?

## Een pin of draad ontbreekt
{: #a-pin-or-wire-is-missing}

| Wat je ziet | Wat je kunt proberen |
| --- | --- |
| Een lijn loopt tot aan een pin, maar de pin ontbreekt in het net | Zoom in. Teken het laatste segment opnieuw met [Draad (Wire)](../Wires/) en wacht tot de snapindicator bij de pin verschijnt. Grafische lijnen voeren geen signaal. |
| Een aftakking stopt vlak bij een draad | Controleer het knooppunt en de [rasterafstand](../Snap-to-Grid/). Verbind de aftakking opnieuw op het bedoelde punt. |
| Twee signalen met een naam blijven gescheiden | Controleer de spelling en aansluiting van beide [labels](../Labels/). Platte tekst heeft geen elektrisch effect. |
| Een bus lijkt doorlopend, maar er ontbreekt een signaal | Controleer de afzonderlijke gelabelde draden bij beide [busingangen](../Buses/). Een busnaam beschrijft de groep. |
| Een voeding ontbreekt | Controleer de [voedingsnaam en verborgen pinnen](../Power-symbols/). Controleer voor SPICE ook [knooppunt 0](../Simulation/#ground-connections-and-models). |
| Een blok toont een vraagteken of ontbrekende poort | [Herstel de koppeling met het child](../Hierarchical-Designs/#update-symbols-and-repair-links), stem de pinnamen af op de child-labels en laad het symbool opnieuw. |

## Niet-gerelateerde pinnen delen een net
{: #unrelated-pins-share-a-net}

1. Beweeg de aanwijzer over het net en zoek naar een draad die eindigt op een andere draad of pin. Verplaats de onbedoelde verbinding of leg deze opnieuw aan.
2. Controleer [alle bladen](../Multiple-Sheet-Drawings/) op herhaalde labels en voedingsnamen. Wijzig alleen de naam van het signaal dat gescheiden moet zijn.
3. Als de Desktop-controle conflicterende uitgangen meldt, vergelijk dan de pinfuncties met het gegevensblad voordat je [pintypen](../Symbol-pins/) wijzigt. Markeer een pin alleen als [ongebruikt](../No-Connects/) wanneer het ontwerp toestaat dat deze open blijft.

## Controleer de reparatie
{: #verify-the-repair}

Volg in dit voorbeeld de gemarkeerde draad vanaf R1.1. Deze stopt net boven de LED. Net 3 vermeldt alleen R1.1 en D1.1 staat op een aparte rij.

![Gemarkeerd net 3 stopt vóór D1.1 en vermeldt alleen R1.1](/v4/Images/tasks/missed.png)

Teken het laatste segment opnieuw zodat het op D1.1 vastklikt. Beweeg de aanwijzer opnieuw over net 3. De markering loopt nu door tot de LED en **Symbolen (Symbols)** vermeldt beide pinnen.

![Hetzelfde net loopt nu door tot de LED en vermeldt R1.1 en D1.1](/v4/Images/tasks/connected.png)

Controleer of er geen niet-gerelateerde pinnen meer zijn. Voer in Desktop opnieuw de [controle van de ontwerpregels uit](../Design-Rules-Check/). Genereer een geëxporteerde netlist opnieuw of voer een simulatie opnieuw uit om de wijziging in de resultaten te zien.
