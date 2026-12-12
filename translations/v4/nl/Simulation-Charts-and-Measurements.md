---
layout: default
---
# Resultaten plotten, meten en vergelijken
{: #plot-measure-and-compare-results}

Gebruik na een [simulatierun](../Simulation/) grafieken om de golfvorm te verkennen en benoemde metingen om herhaalbare grootheden vast te leggen. Circuit Explorer voegt tijdelijke afstemming, herhaalde runs, vereisten en studierapporten toe.

Open **Simulatieblad (Simulation sheet) → Instellingen (Setup)** en scrol vervolgens naar **Circuit Explorer**. Gebruik **Hulpmiddelen toevoegen (Add tools)** om zo nodig Metingen, Afstemmen / sweep, Vereisten, DC-overlay of Analysis lab toe te voegen. Geconfigureerde hulpmiddelen verschijnen in de lijst links. Met **Hulpmiddel verbergen (Hide tool)** verbergt u de bedieningselementen, maar blijven de opgeslagen instellingen behouden. Grafieken blijven in het afzonderlijke paneel rechts.

## Grafieken weergeven en rangschikken
{: #show-and-arrange-charts}

Kies in zowel de browser als Desktop **Simulatie → Grafieken weergeven (Show charts)** op de werkbalk. Desktop biedt ook **Beeld → Grafieken weergeven (Show Charts)**. Sleep de linkerrand van het rechterpaneel **Simulatiegrafieken (Simulation charts)** om het formaat aan te passen. Selecteer een instelling en acquisitie; gebruik **Uitvoeren (Run)** of **Stoppen (Stop)** zonder het schema te verlaten.

Probegrafieken worden automatisch toegevoegd. Zonder probes krijgt een instelling een uitgangsgrafiek. Gebruik **Grafiek toevoegen (Add chart)** voor een andere probe of een aangepaste weergave en kies vervolgens **Signalen kiezen (Choose signals)**. Grafiektitels kunnen worden bewerkt. Een analyse met meerdere plots, zoals ruis, heeft een resultaatplotkiezer.

Klik op legenda-items om traces te verbergen. Spanning, stroom en andere eenheden gebruiken gelabelde assen; lees geen stroom af op de spanningsschaal. Complexe AC-gegevens kunnen de reële/imaginaire delen, magnitude, dB of fase weergeven. Uitgangsmagnitude in dB is niet automatisch een overdrachtsversterking, tenzij de ingang passend is genormaliseerd.

Gebruik het muiswiel/knijpen om te zoomen, sleep om te pannen, **Shift-slepen** voor een gebied en **Passend (Fit)** om de weergave te herstellen. Met numerieke cursors inspecteert u sampleposities. Grote resultaten gebruiken gereduceerde weergavegegevens voor een responsief overzicht; bij inzoomen wordt die weergave verfijnd. Compatibele vastgezette basislijnen worden als stippellijnen weergegeven.

### Loskoppelen en exporteren
{: #pop-out-and-export}

Met **Grafiek loskoppelen (Pop out chart)** opent u in beide producten een afzonderlijk venster. U kunt meerdere grafieken loskoppelen. Als u een losgekoppelde grafiek sluit, keert deze terug naar het paneel; met × op een vastgezette grafiek verwijdert u de grafiek. Losgekoppelde grafieken delen de huidige resultaatgegevens en starten geen afzonderlijke simulaties.

Met **CSV downloaden (Download CSV)** exporteert u alle bewaarde samples voor de geselecteerde signalen en hun schaal, inclusief imaginaire waarden. De export is onafhankelijk van de zoom- of sample-instellingen van de weergave. Hoofdgrafieken bieden ook een **PNG**-download. Neem de geselecteerde instelling, acquisitie en eenheden op in een rapport, zodat andere lezers weten op welk experiment de gegevens betrekking hebben.

## De voorbereide RC-analyse uitproberen
{: #try-the-prepared-rc-investigation}

Download [RC low-pass.dzn](../examples/simulation/rc-low-pass.dzn), open het via **Bestand → Openen (File → Open)** en voer het uit. Dit begeleidende bestand staat los van het meegeleverde tutorialvoorbeeld met de naam **rc-ac**. Het bevat voorbereide definities voor metingen, vereisten en afstemming.

Met R1 = 1 kΩ en C = 1 µF is de nominale afsnijfrequentie ongeveer 159,15 Hz. **Metingen** bevat de afsnijfrequentie, versterking bij 100 Hz en fase bij de ideale afsnijfrequentie; **Vereisten** controleert of de afsnijfrequentie binnen 150–170 Hz valt.

![Afstemknoppen van Circuit Explorer in de begeleidende RC-tekening](../Images/simulation/explorer-tuning.png)

## Afstemmen zonder het opgeslagen circuit te wijzigen
{: #tune-without-changing-the-saved-circuit}

Selecteer in **Afstemmen / sweep (Tune / sweep)** een component en een numerieke eigenschap en kies vervolgens **Afstemknop toevoegen (Add tuning control)**. Als u een component in het schema selecteert, wordt deze vooraf geselecteerd in de keuzelijst. U kunt ook ondersteunde bron-/instrumentinstellingen en benoemde instellingsparameters koppelen. Willekeurige tekst, expressies en inhoud van modelbestanden zijn geen schuifregelaarinstellingen.

Knoppen ondersteunen eenheden, grenswaarden, lineaire/logaritmische schalen en afronding op voorkeurswaarden uit de reeksen E12/E24/E96. Na een wijziging wordt na ongeveer 500 ms een run ingepland. Tijdelijke waarden staan los van de opgeslagen componentwaarden.

- **Afstemming ongedaan maken (Undo tuning)** keert terug naar de vorige tijdelijke overschrijving.
- **Opnieuw instellen (Reset)** herstelt de oorspronkelijke waarden en acquisitie.
- **Toepassen (Apply)** schrijft de overschrijvingen als één bewerking die ongedaan kan worden gemaakt naar de tekening.

Een numerieke eigenschap heeft alleen invloed op het circuit als de SPICE-template van de component deze daadwerkelijk gebruikt. Ga er niet van uit dat een wijziging van een ongebruikt attribuut het model verandert.

### Sweeps met één variabele
{: #one-variable-sweeps}

Vouw **Sweep met één variabele (One-variable sweep)** uit en kies een knop. Gebruik 2–100 lineaire/logaritmische punten of 1–100 expliciete waarden, gescheiden door spaties of puntkomma's. Met **Sweep uitvoeren (Run sweep)** wordt de geselecteerde analyse voor elke waarde uitgevoerd. Met **Annuleren (Cancel)** stopt u het inplannen van nieuwe gevallen en behoudt u de voltooide resultaten.

De begeleidende RC-tekening bevat de waarden 1 kΩ, 2,2 kΩ, 4,7 kΩ, 6,8 kΩ en 10 kΩ. De ideale afsnijfrequenties daarvan zijn ongeveer 159,15, 72,34, 33,86, 23,41 en 15,92 Hz. Vergelijk overlays of een benoemde meetwaarde met de parameterwaarde. Dit verschilt van de [DC-sweepanalyse](../Simulation-Analyses/#dc-sweep), waarbij een onafhankelijke bron binnen een DC-analyse wordt gevarieerd.

Sweepdefinities, waarden, eenheden, runstatus en vastgelegde meetwaarden worden opgeslagen in `.dzn`. Met **Opgeslagen sweep (Saved sweep)** kunt u een groep opnieuw bekijken. Als ruwe resultaten worden verwijderd, verdwijnen golfvormoverlays, maar vastgelegde scalairentabellen en rapportmetadata kunnen behouden blijven. Er worden maximaal 100 sweepgroepen bewaard, met inachtneming van de normale acquisitie- en gegevenslimieten.

## Benoemde metingen definiëren
{: #define-named-measurements}

Voeg bij **Metingen** een naam toe, selecteer een signaal/component en vouw de instellingen uit. Stel een betekenisvol tijd-/frequentievenster in, evenals eventuele vereiste niveaus of referenties. Component-/probetoewijzingen gebruiken de bladidentiteit plus de referentie, zodat ze na het opnieuw openen behouden kunnen blijven.

![Voorbereide metingen van afsnijfrequentie, versterking en fase](../Images/simulation/explorer-measurements.png)

| Meting | Interpretatie |
| --- | --- |
| Waarde, minimum, maximum, piek-piek | Een signaalwaarde op een positie, of extremen binnen het gekozen venster |
| Gemiddelde, RMS, rimpel-RMS | Tijdgewogen transiënte grootheden; bij rimpel-RMS wordt het gemiddelde verwijderd |
| Integraal | Oppervlakte over de tijd; integratie van watt levert joule op |
| Stijg-/daaltijd | Eerste volledige overgang van 10–90% tussen de opgegeven lage/hoge niveaus |
| Periode, frequentie, dutycycle, pulsbreedte | Eerste volledige cyclus/puls met een expliciete drempel of het middelniveau van het venster |
| Vertraging | Eerste stijgende flank van de uitgang minus de eerste flank van de referentie, bij dezelfde drempel |
| Overshoot/undershoot | Uitschieter ten opzichte van opgegeven begin-/eindniveaus en stapgrootte |
| Insteltijd | Laatste keer dat het signaal binnen de tolerantieband voor de eindwaarde komt, gemeten vanaf het begin van het venster |
| Tijdconstante | Eerste kruising van beginwaarde + (eindwaarde − beginwaarde) × (1 − 1/e), gemeten vanaf het begin van het venster |
| AC-versterking/fase | Complexe verhouding uitgang/ingang bij de gekozen frequentie |
| Afsnijfrequentie/bandbreedte | Halfvermogenskruisingen, −3,0103 dB ten opzichte van de gekozen versterkingsreferentie |
| Resonantie | Grootste interne magnitudepiek; een maximum op de grens is geen vastgestelde resonantie |
| Aanvullende responsmetingen | Doorlaatbandrimpel, stopbandverzwakking, magnitude van de poortimpedantie en groepsvertraging |

Transiënte integratie houdt rekening met ongelijke tijdstappen en geïnterpoleerde venstereindpunten. RMS omvat DC; bij rimpel-RMS wordt dit verwijderd. De vertraging kan negatief zijn als de flank van de uitgang eerder optreedt dan die van de referentie. Voor tijdmetingen moet voldoende van de betreffende overgang of cyclus binnen het venster vallen.

Geef begin-/eindniveaus op voor stapmetingen. Een onjuist eindniveau maakt insteltijd en overshoot misleidend. Een niet-uitgeklaarde laatste sample, ontbrekende kruising, onduidelijke toewijzing, niet-overeenkomende eenheid of ongeldig venster levert **niet beschikbaar** op, geen verzonnen nulwaarde.

Gebruik voor de afsnijfrequentie een expliciete lineaire referentieversterking of **piek (peak)**. Een referentie van één is geschikt voor het eenvoudige RC-filter, maar een versterker met versterking 20 vereist een andere referentie. Voor de bandbreedte zijn twee geldige kruisingen vereist; de frequentie-interpolatie is logaritmisch. Een willekeurige piek aan de rand van de sweep duidt niet op een resonantie.

## Vereisten en DC-overlays
{: #requirements-and-dc-overlays}

Gebruik **Vereisten** om een benoemde meting te toetsen aan **ten minste**, **ten hoogste** of een inclusief bereik **tussen**. Eenheden moeten overeenkomen. De resultaten zijn **geslaagd**, **mislukt** of **niet beschikbaar**; een niet-beschikbare meetwaarde betekent niet dat aan de vereiste is voldaan.

![De RC-afsnijfrequentie-eis met een expliciet acceptabel bereik](../Images/simulation/explorer-requirements.png)

Selecteer een beschikbare meting om het bijbehorende bewijs en de relevante markering in het schema te bekijken. Bewaar meetdefinities, vensters en drempels bij geëxporteerde resultaten. Algemene tweerichtingsmarkering van probes is niet volledig geïmplementeerd voor elk type signaal of model.

Voor de DC-schematische overlay is een nieuwe, voltooide acquisitie van het werkpunt nodig. Spanning is relatief ten opzichte van 0; de stroomrichting volgt de geconfigureerde volgorde van de aansluitingen. Opgenomen vermogen is positief, dus het vermogen van een leverende bron kan negatief zijn. De ideale weerstandsstroom kan worden afgeleid uit V/R; niet-ondersteunde apparaatstromen worden weggelaten in plaats van verzonnen.

## Analysis lab
{: #analysis-lab}

![Werkstromen van Analysis lab in Circuit Explorer](../Images/simulation/analysis-lab.png)

### Frequentie- en versterkerrespons
{: #frequency-and-amplifier-response}

Kies de in-/uitgang, het frequentiebereik en de uitleesfrequentie. Voer AC uit om versterking, fase, afsnijfrequentie, bandbreedte, resonantie, Q van de banddoorlaat en groepsvertraging te inspecteren. Q van de banddoorlaat betekent `f₀ / half-power bandwidth`. Berekeningen van de overdrachtsfunctie gebruiken een expliciet benoemd stimulussignaal. Voor poortimpedantie is een doelbewuste spannings-/stroomtestconfiguratie nodig; een willekeurige knooppuntverhouding is geen lusversterkingsmeting.

### Toleranties en hoekgevallen
{: #tolerance-and-corners}

Een Monte Carlo-onderzoek herhaalt runs met geconfigureerde componentverdelingen: begrensd uniform met ± tolerantie, of een onbegrensde normale verdeling die wordt opgegeven met de standaardafwijking. Stel een niet-ondertekende random seed en 2–100 gevallen in. Door dezelfde seed en instelling opnieuw te gebruiken, zijn de samples reproduceerbaar. Volledig positief gecorreleerde groepen delen een gestandaardiseerde trekking en moeten hetzelfde verdelingstype gebruiken.

Niet-positieve gesamplede fysieke weerstands-, capaciteits-, inductantie- of frequentiewaarden zijn mislukte gevallen. Inspecteer fouten in plaats van ze stilzwijgend uit te sluiten. Gemiddelde, steekproefstandaardafwijking en histogrammen beschrijven de gesamplede resultaten, niet elk mogelijk geproduceerd onderdeel.

Bij het zoeken naar hoekgevallen worden maximaal zes onafhankelijke variabelen, oftewel 64 hoekgevallen, opgesomd. Monte Carlo-correlatiegroepen worden genegeerd. Het gerapporteerde slechtste waargenomen resultaat bewijst niet dat dit tussen de hoekgevallen het globale slechtste geval is. De opbrengst is indicatief en gebaseerd op de ingevoerde model-/verdelingsaannames; een onderzoek zonder evalueerbare vereisten levert geen opbrengstschatting op.

### Testgevallen
{: #test-cases}

Leg een analyse, parameters en definities en toewijzingen van traces/meting/vereisten vast als geval. Geef gevallen verschillende temperatuur- of parameter-, stimulus- en belastingoverschrijvingen en voer vervolgens de suite uit. Gevallen delen het **huidige schema en de huidige modellen**; het zijn geen onafhankelijke historische revisies van het circuit. Elke run registreert de identiteit van de invoer.

JSON-rapporten bevatten omstandigheden, resultaten en onderzoeksgeschiedenis. Onderzoeken worden sequentieel uitgevoerd en kunnen worden geannuleerd; mislukte of niet-geconvergeerde gevallen blijven zichtbaar. Definities, seed, gevalsomstandigheden en groepsverwijzingen blijven behouden in `.dzn`. De laatste 100 onderzoeksgroepen worden bewaard binnen de normale resultaatlimieten.

### Vermogen, rendement en belasting
{: #power-efficiency-and-stress}

Kies ondersteunde vermogenssignalen van componenten en expliciete limieten voor piekspanning, stroom of vermogen. Metingen van gemiddelde/RMS/integraal leveren gemiddeld vermogen, RMS-stroom en energie. Voor het rendement zijn een correct ondertekende grens voor de voedingsingang en een grens voor de verbruikende nuttige belasting nodig. Niet-ondersteunde of onduidelijke apparaatstromen maken het resultaat niet beschikbaar.

Kleinsignaal-AC is geen test van belasting bij grote signalen. Een numerieke limiet die in TinyCAD is ingevoerd, voegt geen thermisch model van de behuizing, pulswaarde of beschermingsmechanisme toe. Gebruik transiënte omstandigheden en modellen die geschikt zijn voor de vraag, en vermeld de aannames in het rapport.

## Huidige beperkingen
{: #current-limits}

De geïmplementeerde werkstromen omvatten geen FFT-/harmonische-vervormingsanalyse, automatische foutinjectie, onbeperkte multidimensionale sweeps, automatische optimalisatie of gezamenlijk gebruik van Live/Pause. Houd bij het beoordelen van resultaten rekening met de status van de run (voltooid/gestopt/mislukt) en de daadwerkelijke beschikbaarheid van gegevens. Zie [probleemoplossing](../Simulation-Troubleshooting/) als een meetwaarde of acquisitie niet beschikbaar is.
