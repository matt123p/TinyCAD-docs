---
layout: default
---
# SPICE-modellen zoeken en koppelen
{: #find-and-attach-spice-models}

TinyCAD bevat een offlinecatalogus met SPICE-modellen. Gebruik een meegeleverd model om een component met ngspice te simuleren, kandidaatonderdelen te vergelijken of een aangepast model te starten vanuit een bekende, werkende definitie. Modellen zijn beschikbaar in zowel TinyCAD Web als de Desktop App. De modelkiezer werkt lokaal zodra de toepassing is geladen.

<aside class="manual-ai-callout" markdown="1">

**AI-assistent · TinyCAD Desktop**

**SPICE-modellen vergelijken met AI**

Geef de assistent een componentreferentie en onderdeelnummer. Vraag naar de modelbron, aansluitvolgorde en beperkingen. Vergelijk de voorgestelde toewijzing met het datablad van het exacte pakket.

**AI kan fouten maken. Vertrouw niet op AI voor kritisch circuitontwerp.**
{: .manual-ai-warning}

[De AI-assistent verbinden](../AI-Setup/)
[Een SPICE-model zoeken en controleren](../AI-Tasks/#find-or-attach-a-spice-model)

</aside>

## Begin met een gemodelleerd symbool
{: #start-with-a-modelled-symbol}

Open **Standaard → SPICE-essentials** in het zijpaneel, of gebruik **Simulatie → SPICE-componenten** op de werkbalk. Kies **Meer…** om de volledige symboolbibliotheek te doorzoeken. Alle 29 SPICE-essentials-symbolen hebben een meegeleverd model en een vooraf ingestelde pinaansluiting. De meeste gebruiken een model van **TinyCAD Basic**. De LM358 en LM324 gebruiken volledige OpenJellyBean-pakketmodellen.

Plaats een symbool, selecteer het in de tekening en open **SPICE** in het onderste paneel **Symbool**. **Meegeleverd** toont het gekoppelde model en de bron ervan. Gewone symboolvelden zoals **Waarde**, **Wiper** en **Initiële spanning** blijven van invloed op TinyCAD Basic-modellen die deze velden gebruiken. Stel bijvoorbeeld **Waarde** van een weerstand in op `10k` om 10 kΩ te simuleren met het standaardmodel **Ideale weerstand**.

![Het SPICE-tabblad van het geplaatste symbool toont Meegeleverd geselecteerd en links naar het TinyCAD Basic-model voor een gele LED.](/v4/Images/simulation/bundled-spice-properties.png)

Als u dit in een volledig circuit wilt proberen, kiest u **Voorbeeld openen → SPICE-zelfstudie → spanningsdeler** en selecteert u een van de weerstanden. Het tabblad **SPICE** toont de koppeling **Ideale weerstand**. Wijzig de weerstandswaarde en voer de instelling Bedrijfspunt van het voorbeeld opnieuw uit. Het bewaarde resultaat geeft het circuit van vóór uw wijziging weer.

## Een model kiezen en koppelen
{: #choose-and-attach-a-model}

1. Open het tabblad **SPICE** van het symbool. Selecteer **Meegeleverd** en vervolgens **SPICE-model zoeken…**.
2. Voer een onderdeelnummer, alias, model-ID of apparaatfamilie in. Wis het zoekveld om de beschikbare opties voor dat symbool te zien.
3. Selecteer een rij. De details onder de tabel tonen de modelbeschrijving, bron, aansluitvolgorde en eventuele instelbare parameters. Vouw **SPICE-definitie weergeven** uit om de instantiatiesjabloon en eventuele modelkaarten of subcircuits te bekijken die het model gebruikt. Selecteer de bronkoppeling voor de oorspronkelijke definitie of het upstream-archief en de bestandsnaam van het onderdeel daarin.
4. Controleer de pinaansluiting en stel eventuele parameteroverschrijvingen in. Kies **SPICE-model selecteren**. In een tekening wijzigt dit de geselecteerde plaatsing en kan de handeling ongedaan worden gemaakt.

![Dialoogvenster SPICE-model zoeken voor een gele LED. Het geselecteerde circsim-model toont de bron en de geverifieerde pinnummers van anode en kathode.](/v4/Images/simulation/bundled-spice-picker.png)

**SPICE-essentials-symbolen** tonen alleen modellen met geverifieerde aansluitingen voor de pinindeling van dat symbool. Sommige symbolen hebben alleen het Basic-standaardmodel. Een gele LED biedt bijvoorbeeld het Basic-model en de gele LED van circsim. Een standaard NPN-transistor kan het generieke model gebruiken of een alternatief zoals OpenJellyBean's `2N3904_OJ`, waarbij collector, basis en emitter al zijn toegewezen aan respectievelijk pin 3, 1 en 2.

**Andere symbolen**, waaronder oudere plaatsingen zonder de bibliotheekidentiteit, kunnen de volledige catalogus voor hun editie doorzoeken. Controleer de voorgestelde overeenkomsten en selecteer voor elke modelaansluiting een afzonderlijke fysieke pin. Neem voedingspinnen mee, ook als ze verborgen zijn in het schema. Gebruik de geverifieerde pinaansluiting van het symboolpakket en de aansluitvolgorde van het model. Laat fysieke pinnen die het model niet bevat buiten de toewijzing. Een tijdelijk symbool met een verkeerd aantal pinnen of verkeerde pinfuncties moet worden gecorrigeerd voordat het apparaat kan worden weergegeven.

![Handmatige pinaansluiting voor een 741-symbool in een aangepaste bibliotheek, met de vijf circsim LM741-aansluitingen toegewezen aan fysieke pinnen 3, 2, 6, 7 en 4.](/v4/Images/simulation/bundled-spice-pin-mapping.png)

Het voorbeeld wijst het circsim `LM741`-model toe aan een 741-symbool met pinnen 3 (niet-inverterend), 2 (inverterend), 6 (uitgang), 7 (positieve voeding) en 4 (negatieve voeding). Het model bevat geen offset-null-pinnen. Voor een bibliotheeksymbool met meerdere onderdelen biedt TinyCAD de pinnummers aan die de onderdelen delen waarvoor de sjabloon wordt gebruikt. Kies een volledig pakketmodel als uw symbool en simulatie het volledige pakket nodig hebben.

Als de modelkiezer **Geen modellen komen overeen met deze zoekopdracht** toont, wis dan de zoekopdracht of probeer een bredere zoekterm. Een symbool met tags biedt mogelijk alleen de geverifieerde opties. Als u een ander model wilt gebruiken, controleert u de pinaansluiting van het apparaat en gebruikt u een passend [aangepast bibliotheeksymbool](../Custom-symbol-libraries/) of een aangepaste definitie.

## Het juiste detailniveau kiezen
{: #choose-the-right-level-of-detail}

| Wat u wilt onderzoeken | Met welk model begint u |
| --- | --- |
| Een spanningsdeler, een RC-tijdconstante of elementair circuitgedrag controleren | Gebruik TinyCAD Basic. Ideale modellen zijn nuttig wanneer parasitaire effecten en toleranties niet relevant zijn voor de vraag. |
| Bias, versterking, doorlaatspanning van een diode of schakelen met een bepaald onderdeel onderzoeken | Zoek naar het exacte onderdeel of een gedocumenteerd equivalent. Controleer de beschrijving en modelaannames bij uw spanning, stroom, temperatuur en frequentie. |
| Een vervangend onderdeel onderzoeken wanneer er geen exact model beschikbaar is | Gebruik een gedocumenteerde drop-in-kandidaat of een generiek model voor de apparaatfamilie. Controleer afzonderlijk de pakketpinfuncties, voedingspolariteit en bedrijfsgrenzen. Leg vast welk gedrag u benadert. |
| Een grenswaarde onderzoeken, zoals ruis, common-mode-ingangsbereik, thermische drift of een proceshoek | Controleer of het model het effect expliciet omvat. Gebruik indien nodig een geschikt fabrikant- of procesmodel als [aangepaste definitie](../SPICE-output/#models-templates-and-pin-order). |

Meegeleverde modellen beschrijven typisch gedrag. De circsim 741 geeft bijvoorbeeld nominale versterking, bandbreedte, slew rate, offset en voedingsstroom weer. Het model gebruikt een hoogohmige ingangstrap. De circsim gele LED modelleert elektrisch gedrag rond een fit van 2.10 V bij 20 mA. Voor lichtopbrengst, apparaatclassificaties en gedrag onder uiterste omstandigheden is afzonderlijke onderbouwing nodig.

## Een standaardmodel instellen voor een bibliotheek of een aangepaste kopie bewerken
{: #set-a-library-default-or-edit-a-custom-copy}

- **Voor toekomstige plaatsingen** opent u een bewerkbare `.tclib`-bibliotheek en selecteert u het symbool. Open het tabblad **SPICE** en gebruik dezelfde modelkiezer. Sla de bibliotheek op. De gekozen definitie wordt het standaardmodel voor toekomstige plaatsingen vanuit die vermelding. Bestaande plaatsingen behouden hun opgeslagen definities.
- **Voor één plaatsing** selecteert u het symbool in uw schema en wijzigt u de **SPICE**-eigenschappen. Dit is handig om twee modellen naast elkaar in dezelfde tekening te vergelijken.
- **Als u de modeltekst wilt bewerken**, selecteert u **Aangepast** bij een gekoppeld symbool. TinyCAD kopieert de instantiatiesjabloon en eventuele benodigde definities naar bewerkbare velden met de toegewezen pinnen. Bij modellen met definities gebruikt de lokale kopie namen die aan de plaatsing zijn gebonden, zodat deze naast het oorspronkelijke meegeleverde model kan worden uitgevoerd. Voor een ideale weerstand volstaat de instantiatiesjabloon op zichzelf.

Als u terugschakelt naar **Meegeleverd**, wordt het gekoppelde model hersteld. Schakel opnieuw naar **Aangepast** om uw bewerkingen terug te halen. De geselecteerde modus bepaalt welke definitie wordt gebruikt; beide instellingen blijven behouden na opslaan en opnieuw openen. **Gekoppeld model verwijderen** verwijdert de koppeling en herstelt de vorige sjabloon als die was opgeslagen.

Een ondersteunde [KiCad SPICE-import](../Importing-Symbols-from-KiCAD/#import-spice-models-with-symbols) verschijnt onder **Aangepast**. Als u die geïmporteerde definitie wilt behouden voor toekomstige plaatsingen, importeert u deze in een bewerkbare bibliotheek en slaat u die op.

## Uitvoeren, opslaan en delen
{: #run-save-and-share}

1. Verbind de toegewezen pinnen en voedingen, inclusief een verbinding met SPICE-aarde **0**.
2. Maak een [simulatieblad](../Simulation/) of open er een, selecteer de analyse bij **Instellen** en kies **Uitvoeren**. De actieve meegeleverde modellen worden automatisch gevonden. Gebruik **Instellen → SPICE-modellen** om extra bestanden te koppelen die een aangepast model nodig heeft.
3. Open **Diagnostiek → Circuitttekst genereren** om de uitgebreide instantiatieregels en modelverwijzingen te inspecteren. Controleer de pinaansluitvolgorde en voedingsnetten als een resultaat er verkeerd uitziet.

Tekeningen bewaren de revisie, toegewezen pinnen en parameterinstellingen van elk model, met één opgeslagen kopie van elk pack waarnaar wordt verwezen. Sla de tekening op om het circuit en de modeldefinities te delen. XSPICE-modellen die alleen voor Desktop beschikbaar zijn, vereisen de Desktop-engine om te worden uitgevoerd. **SPICE-netlijst genereren** voegt de meegeleverde definities waarnaar wordt verwezen in de SPICE-uitvoer in. Zie [SPICE-modellen en netlijstuitvoer](../SPICE-output/#inspect-and-export-a-spice-netlist) voor exportopties en het verschil tussen een simulatiebestand en een tekening.

## Inhoud en bronnen van de catalogus
{: #catalog-contents-and-sources}

TinyCAD Web bevat 97 catalogusmodellen. De Desktop App voegt drie definities toe waarvoor native XSPICE nodig is. Gebruik de koppeling op de modeldetails voor de exacte modelbron. TinyCAD levert de licentievermeldingen mee met de packs; deze vermeldingen zijn ook beschikbaar in **Over TinyCAD**.

| Pack | Modellen | Voorbeelden |
| --- | ---: | --- |
| TinyCAD Basic | 20 | Ideale weerstanden, condensatoren en spoelen, onafhankelijke bronnen, potentiometer- en transformatorsjablonen, generieke halfgeleiders, 741 en resonatoren |
| OpenJellyBean | 42 | BJT's, MOSFET's, JFET's, signaal- en Schottky-diodes, zenerdiodes, LED's, opampkanalen en -pakketten, en een potentiometer |
| circsim | 15 | LM741, gele LED, LM393, LM339, NE5532, NE555, optocouplers, spanningsregelaars en vermogens-MOSFET's |
| Spice_Files | 14 | Generieke diodes en LED's, bruggelijkrichter, optocouplers, schakelaar, relais, kristal van 16 MHz en transformator van 10:1 |
| ngspice-speciale modellen | 1 | ICL8038-golfvormgenerator |
| ngspice-speciale modellen (Desktop) | 3 | LTC1044HV-spanningsinverter, LR8-spanningsregelaar en de bijbehorende hulp-opamp |
| SkyWater SKY130 | 1 | Nominale geïntegreerde PNP-transistor met een substraataansluiting |
| GlobalFoundries GF180MCU | 3 | Nominale MIM-condensatoren van 1.0, 1.5 en 2.0 fF/µm² |
| IHP SG13G2 | 1 | Nominale geïntegreerde pnpMPA-transistor |

De foundry-vermeldingen zijn geselecteerde nominale modellen. Volledige proceskits bieden afzonderlijke modelstructuren, hoeken en simulatorinstellingen. Zie de [catalogusreferentie](https://github.com/matt123p/TinyCADv4/blob/main/docs/bundled-spice-models.md#catalog-sources) voor de broninventaris, licenties en geverifieerde alternatieven voor SPICE-essentials.

## De Desktop AI-assistent gebruiken
{: #ask-the-desktop-ai-assistant}

Wanneer u expliciet om SPICE-ondersteuning vraagt, kan de [Desktop AI-assistent](../AI-Assistant/) de lokale catalogus doorzoeken, modeltekst en bronnen inspecteren en de toewijzing aan uw symbool controleren. De assistent kan een model koppelen aan een geplaatst component of een model als standaard opslaan bij het toevoegen van een nieuw bibliotheekonderdeel. Voordat een bestaande aangepaste sjabloon wordt vervangen, vraagt de assistent om bevestiging. Voor gewone schema- of symboolbewerkingen behoudt de assistent de opgegeven standaardinstellingen.

Probeer voor een vergelijking zonder wijzigingen: “Zoek een meegeleverd SPICE-model voor Q1. Vergelijk de aansluitvolgorde en beperkingen met het bedoelde onderdeel. Laat de tekening ongewijzigd.”

Probeer voor een bewerking: “Koppel het meegeleverde 2N3904-model aan Q1 nadat je de fysieke pinaansluiting hebt gecontroleerd. Toon me de bron en eventuele aannames.”
