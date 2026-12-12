---
layout: default
---
# Je schakeling controleren
{: #checking-your-circuit}

Begin met een verbinding waarvan je de uitkomst uit de schakeling kunt afleiden. In het [voorbeeld met de spanningsdeler](../Bundled-Examples/) hoort het middelpunt **OUT** bijvoorbeeld pin 2 van R1 met pin 1 van R2 te verbinden.

1. [Nummer de componenten](../Annotate-Symbols/) zodat je vergelijkbare onderdelen in rapporten van elkaar kunt onderscheiden.
2. [Inspecteer het net](../Netlist-Editor/). Zoek naar **OUT**, beweeg de aanwijzer over de rij en vergelijk de gemarkeerde draden en pinlijst met de tekening. Herhaal dit voor voedingsaansluitingen en signalen die tussen bladen lopen.
3. Voer in TinyCAD Desktop de [ontwerpregelcontrole (Design Rules Check) uit](../Design-Rules-Check/). Selecteer een resultaat om de betreffende pin of gekoppelde tekening te vinden.
4. [Herstel ontbrekende of onverwachte verbindingen](../Connection-problems/) en herhaal de controles.

Een controle kan conflicterende pintypen opsporen. De controle kan niet bepalen of je twee signalen met hetzelfde label met elkaar wilde verbinden. Controleer de bedoelde schakeling voordat je [uitvoer genereert](../Advanced/) of [een simulatie uitvoert](../Prepare-simulation/).
