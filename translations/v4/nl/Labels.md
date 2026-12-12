---
layout: default
---
# Signalen verbinden met labels
{: #connect-signals-with-labels}

Labels zijn elektrisch actieve netnamen. Draden met dezelfde labelnaam worden
als verbonden beschouwd, ook wanneer er geen fysieke draad tussen is getekend.

Gebruik labels om:

- punten die ver uit elkaar liggen op hetzelfde blad te verbinden,
- visuele drukte in dichte schema's te verminderen,
- netten op verschillende bladen in dezelfde tekening te verbinden,
- pinnen van hiërarchische symbolen met interne netten te verbinden.

## Hoe labels werken
{: #how-labels-work}

- Een label wordt verbonden met de draad eronder.
- De verbinding wordt bepaald door de **labeltekst**, niet door de locatie.
- De **vorm** van een label is alleen een visuele stijl en verandert niets aan de verbinding,
	netlijstgeneratie of het gedrag van DRC.
- Gebruik overal dezelfde naam voor hetzelfde elektrische net.

## Richtlijnen voor labelnamen
{: #label-naming-guidelines}

- Gebruik duidelijke netnamen, zoals `RESET`, `SCL`, `+5V`, `ADC_IN0`.
- Houd de naamgeving consistent in het hele ontwerp.
- Vermijd onbedoelde variaties (`GND` versus `GN D`, `CLK` versus `Clk`), omdat deze
	verschillende netten opleveren.
- Als uw naamgeving getallen bevat, kan herhaald plaatsen numerieke achtervoegsels verhogen/verlagen met de opties voor Repeat Direction name.

## Labelvormen en waarom u ze gebruikt
{: #label-shapes-and-why-to-use-them}

TinyCAD biedt meerdere labelvormen in de opties van het labelgereedschap. Kies een vorm
op basis van leesbaarheid en tekenstijl; alle vormen zijn elektrisch gelijkwaardig.

Typische redenen om verschillende vormen te gebruiken:

- vaak hergebruikte netten onderscheiden van eenmalige lokale netten,
- verbindingen buiten het blad of tussen blokken visueel laten opvallen,
- de signaalrichting of -bedoeling aangeven voor menselijke lezers,
- aansluiten bij de schemastijl van uw team of bedrijf.

Praktische regel: kies een kleine set vormen en gebruik die consistent, zodat lezers
de tekening snel kunnen overzien.

## Labels plaatsen en bewerken
{: #placing-and-editing-labels}

1. Selecteer het gereedschap Label.
2. Voer de netnaam in.
3. Kies indien nodig de oriëntatie/vorm.
4. Plaats het label op de betreffende draad.
5. Herhaal dit op elke locatie die met dat net moet worden verbonden.

## Labels in tekeningen met meerdere bladen
{: #labels-with-multi-sheet-drawings}

In een tekeningbestand met meerdere bladen zijn labels de gebruikelijke manier om netten tussen
bladen te verbinden. Zie [Tekeningen met meerdere bladen](../Multiple-Sheet-Drawings/) voor een uitgewerkt voorbeeld en een video over bladbeheer en labels voor verbindingen tussen bladen.

- Dezelfde labelnaam op verschillende bladen staat voor hetzelfde elektrische net.
- Deze verbinding tussen bladen wordt gebruikt bij het genereren van netlijsten.
- Gebruik stabiele, ondubbelzinnige namen voor gedeelde netten (`+3V3`, `GND`, `I2C_SDA`,
	`I2C_SCL`, enz.).

Aanbevolen werkwijze:

1. Bepaal vooraf de gemeenschappelijke netnamen.
2. Gebruik op elk blad exact dezelfde namen.
3. [Inspecteer het net](../Netlist-Editor/) en vergelijk de pinlijst met de beoogde verbindingen.
