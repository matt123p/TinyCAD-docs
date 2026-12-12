---
layout: default
---
# SPICE exporteren en modellen aanpassen
{: #export-spice-and-customise-models}

TinyCAD ondersteunt zowel [geïntegreerde ngspice-simulatie](../Simulation/) als het exporteren van SPICE-netlists voor een externe simulator. Beide zijn afhankelijk van de SPICE-sjablonen en pinmapping van het component. Alleen het uiterlijk van een symbool beschrijft niet het elektrische gedrag ervan.

Als u een model wilt kiezen dat al in TinyCAD is opgenomen, begint u bij [Gebundelde SPICE-modellen](../Bundled-SPICE-Models/).

<aside class="manual-ai-callout" markdown="1">

**AI-assistent · TinyCAD Desktop**

**Controleer een model vóór het exporteren**

Vraag de assistent om een geschikt SPICE-model te vinden en de aansluitvolgorde ervan te vergelijken met de symboolpinnen. Controleer elke voorgestelde mapping en laat aannames markeren voordat u exporteert.

**AI kan fouten maken. Vertrouw niet op AI voor kritieke circuitontwerpen.**
{: .manual-ai-warning}

[De AI-assistent verbinden](../AI-Setup/)
[Een SPICE-model zoeken en controleren](../AI-Tasks/#find-or-attach-a-spice-model)

</aside>

## Modellen, sjablonen en pinvolgorde
{: #models-templates-and-pin-order}

Een weerstand kan een native SPICE-element gebruiken. Voor een transistor kan een `.model` nodig zijn; voor een complexer apparaat kan een `.subckt` worden gebruikt. De SPICE-instellingen van een geplaatst symbool verbinden de fysieke pinnummers met de aansluitingen die het model verwacht. Bekijk het tabblad **SPICE** in de symbooleigenschappen; instantieattributen kunnen de standaardwaarden van het symbool overschrijven.

Sjablonen gebruiken:

- **`%(pin)`** voor het verbonden net van het opgegeven TinyCAD-pinnummer.
- **`$(attribute)`** voor een componentattribuut.
- **`refnum`** als een speciaal behandelde referentieachtervoegsel, zodat het SPICE-apparaatvoorvoegsel van de sjabloon behouden blijft.

Een weerstandsjabloon kan bijvoorbeeld als volgt zijn:

```text
R$(refnum) %(1) %(2) $(Value)
```

Voor referentie R3, netten 7 en 9, en waarde `10k` levert dit op:

```spice
R3 7 9 10k
```

Het onderliggende model-sjabloonattribuut is **`$$SPICE`**; proloogtekst is **`$$SPICE_PROLOG`**. Een sjabloon kan pinnen herschikken: ga er niet van uit dat schema-pin 1 de eerste SPICE-aansluiting is. Een BJT-element verwacht **collector, basis, emitter**. Als een symbool de basis als 1, de emitter als 2 en de collector als 3 nummert, moet de sjabloon in die volgorde `%(3) %(1) %(2)` vervangen. Een subcircuit gebruikt de volgorde die op de regel `.subckt` is gedeclareerd; die kan afwijken van die van een apparaatbehuizing.

Lees het daadwerkelijke symbool en model samen. Voedingspinnen, verborgen pinnen, transistorvarianten en op-ampmodellen zijn veelvoorkomende bronnen van afwijkingen. Een generiek gedragsmodel in 741-stijl is geen volledig, door de fabrikant gekwalificeerd 741-macro-model.

## Een model gebruiken in geïntegreerde simulatie
{: #use-a-model-in-integrated-simulation}

1. Begin met een [gebundeld model](../Bundled-SPICE-Models/) of voeg een passend aangepast sjabloon (Custom) toe aan uw symbool. Controleer of de pinmapping overeenkomt met de aansluitvolgorde van het model.
2. TinyCAD zoekt gekoppelde gebundelde modellen automatisch op. Als een Custom-model externe tekst nodig heeft, gebruikt u **Setup → SPICE models** om deze toe te voegen met een logische bestandsnaam, zoals `part.lib`, `part.cir` of `part.mod`.
3. Los afhankelijkheden van `.include` en `.lib` op via deze bijlagen. Sla de tekening op om de vereiste definities erbij te bewaren.
4. Verbind massa **0**, stel de analyse in via **Setup** en voer deze vervolgens uit; bekijk daarna de diagnostische meldingen.

De beheerde engine haalt geen model op van een website en leest geen willekeurig absoluut pad op uw computer. Lever de afhankelijkheden expliciet aan. De engine voert ook geen willekeurige shellopdrachten, `.control`-scripts, opstartbestanden, extern aangeleverde native modules of bestandsafhankelijke apparaatdefinities uit. Een leveranciersmodel met simulatorspecifieke syntaxis moet mogelijk worden aangepast; “SPICE-compatibel” garandeert geen identieke dialecten.

Het geïntegreerde Simulation-sheet van TinyCAD beheert de analyseopdrachten en de uiteindelijke `.end`. **Een verouderd RUN-symbool is niet vereist.** Verplaats de oude analyse-instellingen naar Setup en verwijder een verouderd RUN-symbool wanneer u een tekening aanpast die op export is gericht. Verwijder analyse-instructies en `.end` uit eventuele resterende componentattributen; deze opdrachten worden geweigerd in het geïntegreerde pad voor componentsjablonen.

Controleer de licentie van een leveranciersmodel voordat u het verder verspreidt. Bekijk de gedocumenteerde pinvolgorde, eenheden, modelaannames en ondersteunde simulator. Bewaar de documentatie van de fabrikant bij uw modelleerantekeningen.

## Een SPICE-netlist bekijken en exporteren
{: #inspect-and-export-a-spice-netlist}

Een netlist is een tekstuele beschrijving van apparaten en de knooppunten die ze verbinden. Massa heet `0`. Typische inhoud bestaat uit model-/setupdefinities, componentregels, analyse-instructies en een afsluitende `.end`. Handige controles zijn onder andere:

- Verwijst elk component naar het bedoelde model en de juiste waarde?
- Hebben verbonden pinnen de verwachte netnamen?
- Zijn de voedings-/retournetten aanwezig, inclusief 0?
- Is de aansluitvolgorde van de halfgeleider of het subcircuit correct?
- Zijn alle modeldefinities en opgenomen tekst beschikbaar voor de geselecteerde engine?

Open voor de geïntegreerde setup **Simulation sheet → Diagnostics → Generate circuit text**, bekijk de uitgebreide deck en kies vervolgens **Export circuit** om `simulation.cir` op te slaan. Dit bevat de beheerde analyse en kan naar afzonderlijke modelbestanden verwijzen met `.include`. Een externe simulator heeft kopieën van die bestanden nodig op de opgegeven locaties.

Voor export op basis van verouderde sjablonen gebruikt u de aparte opdracht **Generate Spice NetList** in het menu File van de browser of het menu Tools van Desktop. Deze staat los van het PCB-gerichte dialoogvenster [Generate Netlist](../Generate-Netlist/). Deze opdracht neemt de verwijzingen naar gebundelde definities op. Lever eventuele externe afhankelijkheden aan die door Custom-sjablonen worden gebruikt en controleer of de analyse- en uitvoeringsinstructies geschikt zijn voor de externe engine. Een bijbehorend `.cir`-bestand van de zelfstudie kan ook rechtstreeks worden bekeken. **Open een `.dzn`-tekening in TinyCAD; een `.cir`-netlist is geen TinyCAD-tekeningbestand.**

### Verouderde exportsjablonen
{: #legacy-export-templates}

Het op export gerichte sjabloonsysteem ondersteunt een modeltekst per instantie en een proloog en epiloog per symbool. Identieke prologen/epilogen worden ontdubbeld. De prioriteiten lopen van 0 tot 9: prologen worden uitgevoerd van laag naar hoog; epilogen worden gerangschikt met prioriteit 0 als laatste.

Oudere tekeningen kunnen een symbool **RUN** zonder pinnen gebruiken waarvan de proloog/epiloog analyse- en afsluitinstructies voor een geëxporteerde deck bevat. Dit is een exportconventie, geen instructie om RUN toe te voegen aan een geïntegreerd Simulation-sheet. Controleer deze instructies voordat u het geëxporteerde bestand in een afzonderlijke simulator uitvoert.

### Voorwaardelijke sjablonen
{: #conditional-templates}

Voor exportgerichte/aangepaste sjablonen zijn onder andere de volgende voorwaardelijke vormen beschikbaar:

```text
?( defined(attribute), true text, false text )
?( not_defined(attribute), true text, false text )
?( empty(attribute), true text, false text )
?( not_empty(attribute), true text, false text )
?( connected(pin), true text, false text )
?( not_connected(pin), true text, false text )
```

Voorwaardelijke constructies kunnen genest worden. Bekijk de uitgebreide deck in plaats van een complexe sjabloon alleen op basis van de brontekst te beoordelen.

## Numerieke notatie en overdraagbaarheid
{: #numerical-notation-and-portability}

In SPICE-tekst betekent **`M` milli**, net als `m`; gebruik **`Meg`** voor mega. `1k`, `100n` en `10u` zijn gangbare waarden. Gebruik expliciete modelparameters en verwijzingen in plaats van te vertrouwen op niet-gespecificeerde standaardwaarden van een simulator.

De opdrachtregel-documentatie van externe ngspice-installaties behandelt een bredere omgeving dan de geïntegreerde engine van TinyCAD. Zie voor de volledige syntaxis van elementen, modellen, analyses en compatibiliteitsopmerkingen de officiële [ngspice-documentatie](https://ngspice.sourceforge.io/docs.html) en [gebruikershandleiding](https://ngspice.sourceforge.io/docs/ngspice-manual.pdf). Ga verder met [hoe TinyCAD SPICE implementeert](../SPICE-Tutorial-11/) voor een uitgewerkte uitleg over engines, symbolen en netlists.

Voor geïntegreerde simulatie [bereidt u een tekening voor](../Prepare-simulation/). Als u een simulatie naar een andere TinyCAD-gebruiker wilt sturen, [slaat u het .dzn-bestand op](../Simulation/#save-and-share-results).
