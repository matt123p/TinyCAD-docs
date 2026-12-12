---
layout: default
---
# VHDL genereren
{: #generate-vhdl}

TinyCAD gebruikt de connectiviteit van uw schema, de pindefinities van symbolen en VHDL-gerichte symbolen om een VHDL-beschrijving van het ontwerp te genereren.

VHDL-export is beschikbaar in Desktop en TinyCAD Web. In Desktop, Workspace en verbonden cloudopslag kunt u kiezen waar u het bestand opslaat. In de lokale-bestandsmodus van de browser wordt het bestand gedownload.

## Waarvoor VHDL wordt gebruikt
{: #what-vhdl-is-used-for}

VHDL staat voor Very High Speed Integrated Circuit Hardware Description Language. Het wordt gebruikt om digitale hardware te beschrijven, zoals logische poorten, tellers, toestandsmachines, bussen en grotere herbruikbare blokken.

VHDL wordt vaak gebruikt voor:

- het simuleren van digitale logica voordat hardware wordt gebouwd
- het beschrijven van herbruikbare ontwerpblokken met gedefinieerde in- en uitgangen
- het opbouwen van hiërarchische FPGA- of ASIC-ontwerpen uit kleinere modules
- het doorgeven van een ontwerp aan downstreamsynthese- of verificatietools

In de praktijk definieert een VHDL-ontwerp gewoonlijk:

- een **entity**: de externe poorten van het blok
- een **architecture**: de interne logica of structuur

De VHDL-ondersteuning van TinyCAD is vooral nuttig wanneer u de structuur van een digitaal ontwerp als schema wilt vastleggen en die structuur in VHDL-vorm wilt exporteren.

## Het schema voorbereiden
{: #preparing-the-schematic}

Gebruik symbolen uit de VHDL-bibliotheek om VHDL-uitvoer te maken. Deze symbolen zijn zo ontworpen dat TinyCAD kan herkennen welke pinnen ingangen, uitgangen en benoemde verbindingen zijn.

U vindt ook VHDL-gerichte symbolen op [tinycad.net](https://www.tinycad.net/Search?key=%23vhdl).

Gebruik de symbolen zoals u andere TinyCAD-symbolen zou gebruiken, maar let vooral op de naamgeving:

- Gebruik voor ingangen en uitgangen op het hoogste niveau de symbolen uit de VHDL-bibliotheek en geef elk ervan de vereiste signaalnaam.
- Geef interne draden overal dezelfde naam wanneer hetzelfde signaal verbonden moet zijn.
- Pin-namen, richtingen en pinnummers op aangepaste symbolen moeten correct zijn.

TinyCAD geeft verbonden draden automatisch een naam, maar expliciete labels zijn nog steeds de duidelijkste manier om de namen van geëxporteerde signalen te bepalen.

## Hoe TinyCAD symbolen aan VHDL koppelt
{: #how-tinycad-pairs-symbols-with-vhdl}

U kunt TinyCAD gebruiken voor hiërarchisch VHDL-gericht ontwerp zonder gebruik te maken van de functie voor schema's met meerdere bestanden van TinyCAD.

De verwachte werkwijze is:

1. Maak of verzamel de VHDL-bestanden die het gedrag van uw herbruikbare blokken definiëren.
2. Maak in een projectbibliotheek bijbehorende TinyCAD-symbolen voor die blokken.
3. Geef elk symbool dezelfde naam als het bijbehorende VHDL-bestand of de bijbehorende design unit.
4. Zorg ervoor dat elke symboolpin de juiste pinnaam, richting en een uniek pinnummer heeft.

Telkens wanneer u een van die symbolen in het schema plaatst, kan TinyCAD de symboolinstantie koppelen aan het VHDL-blok met dezelfde naam.

Zo kunt u grotere ontwerpen opbouwen uit kleinere, in VHDL gedefinieerde modules, terwijl u de structuur op het hoogste niveau als schema tekent.

## Werken met bussen
{: #working-with-buses}

Gebruik voor VHDL-uitvoer de BUS-tekenfunctie van TinyCAD niet als logische definitie van de bus. Definieer bussen in plaats daarvan door draden rechtstreeks een naam te geven.

Voorbeelden:

- `A(7:0)` definieert een 8-bits bus met de naam `A`
- `A(3)` verwijst naar één bit van die bus
- `A(7:4)` verwijst naar een deelbereik van die bus

Gebruik dezelfde naamgevingsstijl op ingangs- en uitgangssymbolen wanneer deze bussen voorstellen.

Houd bij busbereiken in de vorm van `A(i:j)` `i` hoger dan `j`.

U kunt nog steeds een busverbinding tekenen voor de leesbaarheid, maar voor VHDL-export is de naamgeving van de draden belangrijk, niet de visuele busweergave.

## Het VHDL-bestand genereren
{: #generating-the-vhdl-file}

Wanneer het schema klaar is, kiest u **Tools → Create VHDL file** in Desktop of **File → Generate → Create VHDL file** op de browserwerkbalk. Voer eerst [Design Rules Check](../Design-Rules-Check/) uit om bedradings- of symboolproblemen te vinden voordat u uitvoer genereert.

## Praktische controlelijst
{: #practical-checklist}

Controleer vóór het exporteren het volgende:

- de ingangen en uitgangen op het hoogste niveau hebben precies de namen die u in VHDL wilt gebruiken
- aangepaste symbolen hebben de juiste pinrichtingen
- de pinnummers zijn uniek voor elk symbool
- netten die verbonden moeten zijn, hebben daadwerkelijk dezelfde naam
- bussen zijn benoemd met bereiken in VHDL-stijl, zoals `DATA(15:0)`

Als de gegenereerde VHDL niet aan uw verwachtingen voldoet, is de oorzaak meestal een onjuiste pindefinitie, een ontbrekende draadnaam of inconsistente busnaamgeving.

## Voorbeeldontwerpen
{: #example-designs}

De TinyCAD-broncode bevat een klein VHDL-voorbeeld op basis van een 4-bits processorontwerp. Door die bestanden te bekijken, krijgt u goed inzicht in de verwachte symboolnaamgeving en projectstructuur.

Het voorbeeld is beschikbaar in de [map met TinyCAD VHDL-voorbeelden in de repository](https://github.com/matt123p/TinyCAD/tree/master/examples/vhdl).
