---
layout: default
---
# VHDL-uitvoer
{: #vhdl-output}

TinyCAD gebruikt de connectiviteit van uw schema, de pindefinities van symbolen en VHDL-gerichte symbolen om een VHDL-beschrijving van het ontwerp te genereren.

VHDL-export is beschikbaar in Desktop en TinyCAD Web. Met Desktop, Workspace en verbonden cloudopslag kunt u kiezen waar u het bestand opslaat. In de modus voor lokale bestanden van de browser wordt het bestand gedownload.

## Waarvoor VHDL wordt gebruikt
{: #what-vhdl-is-used-for}

VHDL staat voor Very High Speed Integrated Circuit Hardware Description Language. Het wordt gebruikt om digitale hardware te beschrijven, zoals logische poorten, tellers, toestandsmachines, bussen en grotere herbruikbare blokken.

VHDL wordt vaak gebruikt voor:

- het simuleren van digitale logica voordat hardware wordt gebouwd
- het beschrijven van herbruikbare ontwerpblokken met gedefinieerde ingangen en uitgangen
- het opbouwen van hiërarchische FPGA- of ASIC-ontwerpen uit kleinere modules
- het doorgeven van een ontwerp aan downstream-synthese- of verificatietools

In de praktijk definieert een VHDL-ontwerp doorgaans:

- een **entity**: de externe poorten van het blok
- een **architecture**: de interne logica of structuur

De VHDL-ondersteuning van TinyCAD is vooral nuttig wanneer u de structuur van een digitaal ontwerp als schema wilt vastleggen en die structuur in VHDL-vorm wilt exporteren.

## Het schema voorbereiden
{: #preparing-the-schematic}

Gebruik symbolen uit de VHDL-bibliotheek om een schema te maken dat VHDL-uitvoer oplevert. Deze symbolen zijn zo ontworpen dat TinyCAD kan herkennen welke pinnen ingangen, uitgangen en benoemde verbindingen zijn.

U vindt ook VHDL-gerichte symbolen op [tinycad.net](https://www.tinycad.net/Search?key=%23vhdl).

Gebruik de symbolen zoals alle andere TinyCAD-symbolen, maar let vooral op de naamgeving:

- Gebruik voor ingangen en uitgangen op het hoogste niveau de symbolen uit de VHDL-bibliotheek en geef elk de vereiste signaalnaam.
- Geef interne draden overal dezelfde naam als hetzelfde signaal verbonden moet zijn.
- De pinnamen, richtingen en pinnummers van aangepaste symbolen moeten correct zijn.

TinyCAD kent automatisch namen toe aan verbonden draden, maar expliciete labels zijn nog steeds de duidelijkste manier om de geëxporteerde signaalnamen te bepalen.

## Hoe TinyCAD symbolen aan VHDL koppelt
{: #how-tinycad-pairs-symbols-with-vhdl}

TinyCAD kan worden gebruikt voor hiërarchisch VHDL-gericht ontwerp zonder gebruik te maken van TinyCADs functie voor schema's met meerdere bestanden.

De verwachte werkwijze is:

1. Maak de VHDL-bestanden die het gedrag van uw herbruikbare blokken definiëren, of verzamel deze.
2. Maak bijbehorende TinyCAD-symbolen voor die blokken in een projectbibliotheek.
3. Geef elk symbool dezelfde naam als het bijbehorende VHDL-bestand of de bijbehorende ontwerpeenheid.
4. Controleer of elke symboolpin de juiste pinnaam, richting en een uniek pinnummer heeft.

Elke keer dat u een van deze symbolen in het schema plaatst, kan TinyCAD de symboolinstantie koppelen aan het VHDL-blok met dezelfde naam.

Zo kunt u op praktische wijze grotere ontwerpen opbouwen uit kleinere, in VHDL gedefinieerde modules, terwijl u de structuur op het hoogste niveau als schema tekent.

## Werken met bussen
{: #working-with-buses}

Gebruik voor VHDL-uitvoer de BUS-tekenfunctie van TinyCAD niet om de bus logisch te definiëren. Definieer bussen in plaats daarvan door draden rechtstreeks een naam te geven.

Voorbeelden:

- `A(7:0)` definieert een 8-bits bus met de naam `A`
- `A(3)` verwijst naar één bit van die bus
- `A(7:4)` verwijst naar een deelbereik van die bus

Gebruik dezelfde naamgevingsstijl voor ingangs- en uitgangssymbolen wanneer deze bussen voorstellen.

Houd bij busbereiken in de vorm van `A(i:j)` `i` hoger dan `j`.

U kunt voor de leesbaarheid nog steeds een busverbinding tekenen, maar voor VHDL-export is de naamgeving van de draden van belang, niet de visuele busweergave.

## Het VHDL-bestand genereren
{: #generating-the-vhdl-file}

Wanneer het schema klaar is, kiest u **Tools → Create VHDL file** in Desktop of **File → Generate → Create VHDL file** op de browserwerkbalk. Voer eerst [Design Rules Check](../Design-Rules-Check/) uit om bedradings- of symboolproblemen op te sporen voordat u uitvoer genereert.

## Praktische checklist
{: #practical-checklist}

Controleer vóór het exporteren het volgende:

- ingangen en uitgangen op het hoogste niveau hebben precies de namen die u in VHDL wilt gebruiken
- aangepaste symbolen de juiste pindirections hebben
- pinnummers uniek zijn voor elk symbool
- gedeelde netten die verbonden moeten zijn daadwerkelijk dezelfde naam hebben
- bussen zijn benoemd met bereiken in VHDL-stijl, zoals `DATA(15:0)`

Als de gegenereerde VHDL niet is wat u verwachtte, ligt de oorzaak meestal bij een onjuiste pindefinitie, een ontbrekende draadnaam of inconsistente busnaamgeving.

## Voorbeeldontwerpen
{: #example-designs}

De TinyCAD-broncode bevat een klein VHDL-voorbeeld op basis van een 4-bits processorontwerp. Het bekijken van die bestanden is een handige manier om inzicht te krijgen in de verwachte symboolnaamgeving en projectstructuur.

Het voorbeeld is beschikbaar in de [TinyCAD VHDL examples repository folder](https://github.com/matt123p/TinyCAD/tree/master/examples/vhdl).

- Terug naar [Advanced](../Advanced/)
- Terug naar [v4 contents](../CONTENTS/)
