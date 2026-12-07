---
layout: default
---
# Gebundelde SPICE-modellen
{: #bundled-spice-models}

<aside class="manual-ai-callout" markdown="1">

[SPICE-modellen zoeken en koppelen met AI](../AI-Assistant/#find-or-attach-a-spice-model)

Vraag bij het voorbereiden van een circuit voor simulatie de TinyCAD-assistent om de onderdelen in uw ontwerp te koppelen aan gebundelde SPICE-modellen. De assistent kan de aansluitingstoewijzing controleren en de modellen aan uw symbolen koppelen. Vraag de assistent om onderdelen te markeren waarvoor nog een model nodig is.

</aside>

TinyCAD bevat een offlinecatalogus met SPICE-modellen. Gebruik een gebundeld model om een component met ngspice te simuleren, kandidaatapparaten te vergelijken of een aangepast model (Custom model) te starten op basis van een bekende, werkende definitie. Modellen zijn beschikbaar in zowel TinyCAD Web als de Desktop App. De modelkiezer werkt lokaal nadat de toepassing is geladen.

## Begin met een symbool met model
{: #start-with-a-modelled-symbol}

Open **Standard → SPICE essentials** in het zijpaneel, of gebruik **Simulation → SPICE components** op de werkbalk. Kies **More…** om de volledige symboolbibliotheek te doorzoeken. Alle 29 SPICE essentials-symbolen hebben een gebundeld model en een vooraf ingestelde pinaansluiting. De meeste gebruiken een **TinyCAD Basic**-model. De LM358 en LM324 gebruiken complete OpenJellyBean-pakketmodellen.

Plaats een symbool, selecteer het in de tekening en open **SPICE** in het onderste paneel **Symbol**. **Bundled** toont het gekoppelde model en de bron ervan. Gewone symboolvelden zoals **Value**, **Wiper** en **Initial Voltage** blijven van invloed op TinyCAD Basic-modellen die deze velden gebruiken. Stel bijvoorbeeld de **Value** van een weerstand in op `10k` om met het standaardmodel **Ideal resistor** 10 kΩ te simuleren.

![Op het tabblad SPICE van het geplaatste symbool is Bundled geselecteerd en wordt een koppeling naar het TinyCAD Basic-model voor een gele led getoond.](/v4/Images/simulation/bundled-spice-properties.png)

Kies **Open Example → SPICE tutorial → divider** en selecteer een van de weerstanden om dit in een volledig circuit uit te proberen. Op het tabblad **SPICE** staat de koppeling naar **Ideal resistor**. Wijzig de waarde van de weerstand en voer daarna de Operating Point-instelling van het voorbeeld opnieuw uit. Het bewaarde resultaat geeft het circuit van vóór uw wijziging weer.

## Een model kiezen en koppelen
{: #choose-and-attach-a-model}

1. Open het tabblad **SPICE** van het symbool. Selecteer **Bundled** en vervolgens **Find SPICE model…**.
2. Voer een onderdeelnummer, alias, model-ID of apparaatfamilie in. Wis het zoekveld om de beschikbare opties voor dat symbool te zien.
3. Selecteer een rij. De details onder de tabel tonen de modelbeschrijving, bron, aansluitvolgorde en eventuele aanpasbare parameters. Vouw **View SPICE definition** uit om de instantiëringssjabloon en eventuele modelkaarten of subcircuits te bekijken die het model gebruikt. Selecteer de bronkoppeling voor de oorspronkelijke definitie of het upstream-archief en de bestandsnaam van het onderdeel daarin.
4. Controleer de pinaansluiting en stel eventuele parameteroverschrijvingen in. Kies **Select SPICE model**. In een tekening wijzigt dit de geselecteerde plaatsing en kan deze wijziging ongedaan worden gemaakt.

![Het dialoogvenster Find SPICE model voor een gele led. Het geselecteerde circsim-model toont de bron en de geverifieerde pinnummers voor anode en kathode.](/v4/Images/simulation/bundled-spice-picker.png)

**SPICE essentials-symbolen** tonen alleen modellen met geverifieerde aansluitingen voor de pinindeling van dat symbool. Sommige symbolen hebben alleen het Basic-standaardmodel. Een gele led biedt bijvoorbeeld het Basic-model en de gele led van circsim. Een standaard-NPN-transistor kan het generieke model gebruiken of een alternatief zoals OpenJellyBeans `2N3904_OJ`, waarbij de collector, basis en emitter al zijn toegewezen aan pinnen 3, 1 en 2.

**Andere symbolen**, waaronder oudere plaatsingen zonder bibliotheekidentiteit, kunnen de volledige catalogus voor hun editie doorzoeken. Controleer de voorgestelde overeenkomsten en selecteer voor elke modelaansluiting een afzonderlijke fysieke pin. Neem voedingspinnen mee, ook als ze verborgen zijn in het schema. Gebruik de geverifieerde pinaansluiting van het symbool en de aansluitvolgorde van het model. Laat fysieke pinnen die het model niet bevat buiten de toewijzing. Een tijdelijk symbool met een verkeerd aantal of verkeerde functie van de pinnen moet worden gecorrigeerd voordat het apparaat kan worden weergegeven.

![Handmatige pinaansluiting voor een 741-symbool in een aangepaste bibliotheek, waarbij de vijf circsim-LM741-aansluitingen zijn toegewezen aan fysieke pinnen 3, 2, 6, 7 en 4.](/v4/Images/simulation/bundled-spice-pin-mapping.png)

In het voorbeeld wordt het circsim-model `LM741` toegewezen aan een 741-symbool met pinnen 3 (niet-inverterend), 2 (inverterend), 6 (uitgang), 7 (positieve voeding) en 4 (negatieve voeding). Het model laat de offset-null-pinnen weg. Bij een bibliotheeksymbool met meerdere onderdelen biedt TinyCAD de pinnummers die de onderdelen delen waarvoor de sjabloon wordt gebruikt. Kies een compleet pakketmodel wanneer uw symbool en simulatie het volledige pakket nodig hebben.

Als de modelkiezer **No models match this search** toont, wis dan de zoekopdracht of probeer een bredere zoekterm. Een getagd symbool kan alleen de geverifieerde opties aanbieden. Controleer de pinaansluiting van het apparaat en gebruik een geschikt [aangepast bibliotheeksymbool](../Custom-symbol-libraries/) of een Custom-definitie om een ander model te gebruiken.

## Kies het juiste detailniveau
{: #choose-the-right-level-of-detail}

| Wat u wilt weten | Met welk model begint u |
| --- | --- |
| Een spanningsdeler, een RC-tijdconstante of elementair circuitgedrag controleren | Gebruik TinyCAD Basic. Ideale modellen zijn nuttig wanneer parasitaire effecten en toleranties buiten de vraag vallen. |
| Bias, versterking, voorwaartse diodespanning of schakelen met een bepaald onderdeel onderzoeken | Zoek naar het exacte onderdeel of een gedocumenteerd equivalent. Bekijk de beschrijving en modelaannames bij uw spanning, stroom, temperatuur en frequentie. |
| Een vervanger onderzoeken wanneer een exact model niet beschikbaar is | Gebruik een gedocumenteerde directe vervanger of een generiek model voor de apparaatfamilie. Controleer de pinaansluitingen van de behuizing, de voedingspolariteit en de bedrijfsgrenzen afzonderlijk. Noteer welk gedrag u bij benadering weergeeft. |
| Een grenswaarde onderzoeken, zoals ruis, common-mode-ingangsbereik, thermische drift of een proceshoek | Controleer of het model het effect expliciet omvat. Gebruik zo nodig een geschikt fabrikants- of procesmodel als [Custom-definitie](../SPICE-output/#models-templates-and-pin-order). |

Gebundelde modellen beschrijven typisch gedrag. De circsim 741 geeft bijvoorbeeld nominale versterking, bandbreedte, slew rate, offset en voedingsstroom weer. Het model gebruikt een ingangstrap met hoge impedantie. De circsim-gele led modelleert elektrisch gedrag rond een fitsom van 2.10 V bij 20 mA. Voor lichtopbrengst, apparaatclassificaties en gedrag in het slechtste geval is afzonderlijk bewijs nodig.

## Een bibliotheekstandaard instellen of een Custom-kopie bewerken
{: #set-a-library-default-or-edit-a-custom-copy}

- **Voor toekomstige plaatsingen** opent u een bewerkbare `.tclib`-bibliotheek en selecteert u het symbool. Open het tabblad **SPICE** en gebruik dezelfde modelkiezer. Sla de bibliotheek op. De gekozen definitie wordt de standaard voor toekomstige plaatsingen vanuit dat item. Bestaande plaatsingen behouden hun opgeslagen definities.
- **Voor één plaatsing** selecteert u het symbool in uw schema en wijzigt u de **SPICE**-eigenschappen. Dit is handig om twee modellen naast elkaar in dezelfde tekening te vergelijken.
- **Om de modeltekst te bewerken** selecteert u **Custom** bij een gekoppeld symbool. TinyCAD kopieert de instantiëringssjabloon en eventuele vereiste definities naar bewerkbare velden met de toegewezen pinnen. Voor modellen met definities gebruikt de lokale kopie namen die aan de plaatsing zijn gekoppeld, zodat deze naast het oorspronkelijke gebundelde model kan worden uitgevoerd. Voor een ideale weerstand volstaat de instantiëringssjabloon.

Als u terugschakelt naar **Bundled**, wordt het gekoppelde model hersteld. Schakel opnieuw over naar **Custom** om uw bewerkingen terug te halen. De geselecteerde modus bepaalt welke definitie wordt gebruikt; beide instellingen blijven behouden na opslaan en opnieuw openen. Met **Remove attached model** verwijdert u de koppeling en herstelt u de vorige sjabloon, als die was opgeslagen.

Een ondersteunde [KiCad SPICE-import](../Importing-Symbols-from-KiCAD/#import-spice-models-with-symbols) verschijnt onder **Custom**. Als u die geïmporteerde definitie wilt behouden voor toekomstige plaatsingen, importeert u deze in een bewerkbare bibliotheek en slaat u die op.

## Uitvoeren, opslaan en delen
{: #run-save-and-share}

1. Verbind de toegewezen pinnen en voedingen, inclusief een verbinding met SPICE-aarde **0**.
2. Maak een [simulatieblad](../Simulation/) of open er een, selecteer de analyse in **Setup** en kies **Run**. De actieve gebundelde modellen worden automatisch opgelost. Gebruik **Setup → SPICE models** om extra bestanden te koppelen die een Custom-model vereist.
3. Open **Diagnostics → Generate circuit text** om de uitgebreide instantiëringsregels en modelverwijzingen te controleren. Controleer de pinaansluitvolgorde en voedingsnetten als een resultaat onjuist lijkt.

Tekeningen bewaren de revisie van elk model, de toegewezen pinnen en de parameterinstellingen, met één opgeslagen kopie van elk waarnaar verwezen pakket. Sla de tekening op om het circuit en de modeldefinities te delen. XSPICE-modellen die alleen op Desktop beschikbaar zijn, vereisen de Desktop-engine om ze uit te voeren. **Generate Spice NetList** neemt de definities van de gebruikte gebundelde modellen op in de SPICE-uitvoer. Zie [SPICE-modellen en netlistuitvoer](../SPICE-output/#inspect-and-export-a-spice-netlist) voor exportopties en het verschil tussen een simulatiebestand en een tekening.

## Catalogusinhoud en bronnen
{: #catalog-contents-and-sources}

TinyCAD Web bevat 97 catalogusmodellen. De Desktop App voegt drie definities toe waarvoor native XSPICE vereist is. Gebruik de koppeling bij de details van elk model voor de exacte modelbron. TinyCAD levert de licentiemeldingen bij de pakketten; deze meldingen zijn ook beschikbaar in **About TinyCAD**.

| Pakket | Modellen | Voorbeelden |
| --- | ---: | --- |
| TinyCAD Basic | 20 | Ideale weerstanden, condensatoren en spoelen, onafhankelijke bronnen, potentiometer- en transformatorsjablonen, generieke halfgeleiders, 741 en resonatoren |
| OpenJellyBean | 42 | BJT's, MOSFET's, JFET's, signaal- en Schottky-diodes, zenerdiodes, leds, opampkanalen en -pakketten, en een potentiometer |
| circsim | 15 | LM741, gele led, LM393, LM339, NE5532, NE555, optokoppelaars, spanningsregelaars en vermogens-MOSFET's |
| Spice_Files | 14 | Generieke diodes en leds, gelijkrichterbrug, optokoppelaars, schakelaar, relais, 16 MHz-kristal en 10:1-transformator |
| ngspice special models | 1 | ICL8038-golfvormgenerator |
| ngspice special models (Desktop) | 3 | LTC1044HV-spanningsomvormer, LR8-spanningsregelaar en de bijbehorende hulp-opamp |
| SkyWater SKY130 | 1 | Nominale geïntegreerde PNP-transistor met substraataansluiting |
| GlobalFoundries GF180MCU | 3 | Nominale MIM-condensatoren van 1.0, 1.5 en 2.0 fF/µm² |
| IHP SG13G2 | 1 | Nominale geïntegreerde pnpMPA-PNP-transistor |

De gieterijmodellen zijn geselecteerde nominale modellen. Volledige proceskits bevatten afzonderlijke modelstructuren, proceshoeken en simulatorinstellingen. Zie de [catalogusreferentie](https://github.com/matt123p/TinyCADv4/blob/main/docs/bundled-spice-models.md#catalog-sources) voor de broninventaris, licenties en geverifieerde alternatieven voor SPICE essentials.

## De Desktop AI-assistent vragen
{: #ask-the-desktop-ai-assistant}

Wanneer u expliciet om SPICE-ondersteuning vraagt, kan de [Desktop AI-assistent](../AI-Assistant/) de lokale catalogus doorzoeken, modeltekst en bronnen inspecteren en de aansluiting op uw symbool controleren. De assistent kan een model koppelen aan een geplaatst onderdeel of een model als standaard opslaan wanneer een nieuw bibliotheekonderdeel wordt toegevoegd. De assistent vraagt toestemming voordat een bestaande Custom-sjabloon wordt vervangen. Bij gewoon schema- of symboolwerk behoudt de assistent de opgegeven standaardinstellingen.

Probeer voor een alleen-lezen vergelijking: “Zoek een gebundeld SPICE-model voor Q1. Vergelijk de aansluitvolgorde en beperkingen met het bedoelde onderdeel. Laat de tekening ongewijzigd.”

Probeer voor een wijzigingsverzoek: “Koppel het gebundelde 2N3904-model aan Q1 nadat je de fysieke pinaansluiting hebt gecontroleerd. Laat me de bron en eventuele aannames zien.”
