---
layout: default
---
# Ontwerpen maken en inspecteren met AI
{: #create-and-inspect-designs-with-ai}

[Verbind een provider](../AI-Setup/) in TinyCAD Desktop. Open de te wijzigen tekening of bibliotheek. Sla voor een eerste poging een werkkopie op en vraag de assistent de schakeling te beschrijven voordat je deze laat bewerken.

## De assistent gebruiken tijdens het tekenen
{: #use-the-assistant-while-drawing}

Typ een verzoek in het berichtvak en klik op **Send**, of druk op **Enter**. Gebruik **Shift+Enter** voor een nieuwe regel. Begin met een afgebakende taak, inspecteer het resultaat en vraag daarna om de volgende wijziging.

![Verbonden chatvenster met een voorbeeldverzoek dat klaarstaat om te verzenden](../Images/ai-assistant/chat-ready.png)

Wees specifiek over het doelschema, de referenties, waarden en verbindingen. “Verbind de bovenkant van R2 met OUT op het schema Control” is eenvoudiger te controleren dan “repareer de draad”. Geef aan wat ongewijzigd moet blijven wanneer een bestaande schakeling wordt uitgebreid.

De assistent kan niet-opgeslagen inhoud in de editor inspecteren. Sla de tekening of bibliotheek na controle van het werk op de gebruikelijke manier op. Tekeningen bevatten hun symbolen; sla herbruikbare definities op in een aangepaste bibliotheek als je ze opnieuw in andere projecten wilt gebruiken.

**Working** groepeert gereedschapsactiviteiten en tussentijdse updates in een inklapbare rij. Open deze voor voortgangsdetails, gereedschapsresultaten en eventuele afbeeldingen die het model heeft geïnspecteerd. Het definitieve antwoord wordt afzonderlijk weergegeven. Wanneer de verbinding dit ondersteunt, kan de assistent door de provider geleverde denksamenvattingen tonen; dit is geen instelling waarmee elke interne redeneerstap zichtbaar wordt.

Gebruik **Stop** om het huidige verzoek te annuleren. Wijzigingen die al zijn toegepast, blijven in het document staan. **Undo** en **Redo** werken met AI-bewerkingen net als bij normale bewerkingen; een verzoek met meerdere stappen kan verschillende wijzigingen opleveren die afzonderlijk ongedaan kunnen worden gemaakt. Als je de tekening bewerkt terwijl de assistent bezig is, kan een latere schrijfbewerking worden geweigerd omdat de bron verouderd is. Vraag de assistent de tekening opnieuw te lezen en verder te gaan.

Met het pictogram **New chat** in de koptekst worden het gesprek, het concept en de bijlagen gewist. Wijzigingen in de tekening worden hiermee niet ongedaan gemaakt. Als je van model wisselt, blijft het gesprek behouden; als je een andere provider of sleutel verbindt, wordt een nieuwe chat gestart.

### Gegevensbladen en afbeeldingen van schakelingen bijvoegen
{: #attach-datasheets-and-circuit-images}

Gebruik **Import PDF/image** naast de berichtknoppen om PDF-, PNG-, JPEG- of WebP-bestanden bij te voegen. Je kunt maximaal **zes bestanden met samen 10 MiB** bijvoegen; ook de limieten van de provider zijn van toepassing. Vraag naar de exacte componentvariant, behuizing en relevante PDF-pagina's, en vermeld of een pinafbeelding van bovenaf of van onderaf is bekeken.

Voor compatibele eindpunten en Ollama kun je met **PDF pages** pagina's selecteren die lokaal worden gerenderd, bijvoorbeeld `1-4,12`; laat dit leeg voor alle pagina's binnen de conversielimiet van 20 pagina's. Selecteer minder pagina's als de geconverteerde afbeeldingen groter zijn dan 10 MiB. ChatGPT/OpenAI, Claude en Gemini ontvangen PDF's rechtstreeks. Of diagrammen kunnen worden gelezen, hangt nog steeds af van het gekozen model.

Zoeken in de openbare symbolenbibliotheek van TinyCAD is onafhankelijk beschikbaar van algemeen webzoeken. Native webonderzoek is beschikbaar voor in aanmerking komende verbindingen via **Sign in with ChatGPT**, wanneer het beleid van het model/account dit toestaat; verwijzingen verschijnen als koppelingen in het antwoord. Verbindingen met een API-sleutel en de andere providers krijgen momenteel geen algemeen webzoeken via TinyCAD. Voeg het gegevensblad of de relevante afbeelding bij wanneer de assistent de website van een fabrikant niet kan openen.

## Voorbeeldprompts
{: #example-prompts}

Gebruik deze voorbeelden als uitgangspunt. Vervang de component, behuizing, pinnummers en voedingsvereisten door de gegevens voor je project.

### Een symbool maken op basis van een gegevensblad
{: #create-a-symbol-from-a-datasheet}

1. Open de tekening in TinyCAD Desktop en selecteer **Chat**. Voor een herbruikbare definitie [open je een bibliotheek om deze te bewerken](../Custom-symbol-libraries/).
2. Gebruik **Import PDF/image** om [het gegevensblad bij te voegen](#attach-datasheets-and-circuit-images). Vermeld het exacte onderdeelnummer, de behuizing en de pagina met het pinaanzicht.
3. Vraag om een bewerkbaar symbool. Probeer bijvoorbeeld dit in een tekening.

> Maak op basis van dit gegevensblad een compact symbool voor de NE555P in de 8-pins PDIP-behuizing. Controleer elk fysiek pinnummer, elke naam en elk elektrisch type. Zoek eerst naar bestaande symbolen. Plaats voedingspinnen bovenaan en massa onderaan, valideer het symbool en plaats het in deze tekening, klaar om te bedraden. Benoem alles wat je niet kunt verifiëren.

Vergelijk elk pinnummer, elke naam en elk elektrisch type met het behuizingsdiagram. Controleer de oriëntatie van de tekening en eventuele voedingspinnen. [Corrigeer zo nodig de pinnen](../Symbol-pins/) en sla daarna de tekening of bibliotheek op.

Probeer voor een fysieke module dit verzoek.

> Maak met behulp van het bijgevoegde pinaanzicht van deze exacte revisie van de sensorprint een bewerkbaar symbool met de PCB-contour en gelabelde headercontacten in hun fysieke volgorde. Houd het compact genoeg voor een bedradingsplan op A4-formaat. Plaats aansluitpunten op de headerpads en gebruik een klein temperatuurpictogram om de functie aan te geven.

### Een herbruikbare bibliotheek maken
{: #build-a-reusable-library}

Maak eerst een aangepaste `.tclib` of open er een om deze te bewerken:

> Voeg een kleine bibliotheek met interfacecomponenten met één eenheid toe: een PC817 in DIP-4, een ULN2003A in DIP-16 en een 4-polige klemmenstrook met een steek van 2.54 mm. Gebruik de bijgevoegde gegevensbladen voor de pinaansluitingen van de IC's. Geef elk component een duidelijke naam, beschrijving en referentieprefix, valideer het en voeg het toe aan deze geopende bibliotheek. Behoud het symbool dat ik momenteel bewerk.

Ga na controle van de eerste verder met een volgende reeks. Sla de `.tclib` op de gebruikelijke manier op, of vraag expliciet om een downloadbare bibliotheek als je dat resultaat nodig hebt.

### Een volledige schakeling maken
{: #create-a-complete-circuit}

> Teken op het huidige schema een astabiele NE555-oscillator van 5 V met een PDIP-8-component. Streef naar ongeveer 1 Hz. Voeg de timingweerstanden en -condensator, de resetverbinding, de condensator op de stuuringang, voedingsontkoppeling en een uitgangs-led met stroombegrenzingsweerstand toe. Leg de berekende timing uit, controleer de fysieke pinaansluitingen en maak de lay-out overzichtelijk. Vermeld aannames en eventuele onopgeloste problemen met ontwerpregels.

Hiermee wordt om een bewerkbaar ontwerp en berekeningen gevraagd. Als je het gesimuleerde gedrag wilt vaststellen, controleer je de modellen en gebruik je zelf [Simulation](../Simulation/); een overtuigende uitleg van AI is geen geregistreerde simulatierun.

### Een schakelingblok genereren
{: #generate-a-circuit-block}

Open het doelschema in TinyCAD Desktop en kies **Chat**. Geef de assistent een locatie, de signaalnamen en een lijst met zaken die ongewijzigd moeten blijven. Probeer bijvoorbeeld dit verzoek op een leeg schema.

> Teken een RC-laagdoorlaatfilter met een serieweerstand van 1 kΩ tussen IN en OUT en een condensator van 100 nF tussen OUT en RETURN. Voeg netlabels toe aan alle drie de verbindingen. Gebruik bewerkbare componenten en draden. Laat zien welke pinnen met OUT zijn verbonden.

[Inspecteer OUT in de Netlist-weergave](../Netlist-Editor/). Eén pin van de weerstand moet verbonden zijn met één pin van de condensator. Controleer op een bestaand schema of er [hergebruikte labelnamen](../Labels/) zijn voordat je de bewerking accepteert. Gebruik **Undo** als het blok een niet-gerelateerd signaal heeft verbonden.

### Een herbruikbaar subblok maken
{: #create-a-reusable-sub-block}

1. Kies in [Project-modus](../Projects/) **Files → New File → Schematic (.dsn)**. Sla de nieuwe tekening op als **Filter.dsn** en houd het gewone schematische blad actief.
2. Open **Chat** in die tekening. Gebruik [het filterverzoek hierboven](#generate-a-circuit-block) of beschrijf je eigen subblok en benoem alle verbindingen die het bovenliggende schema nodig heeft. Inspecteer het resultaat en sla het onderliggende schema op.
3. Kies onder **Hierarchy** **+** naast **Child Design files** om [een hiërarchisch symbool toe te voegen](../Hierarchical-Designs/#create-a-child-drawing). Teken de contour en voeg pinnen met de namen **IN**, **OUT** en **RETURN** toe, precies overeenkomend met de labels in het onderliggende schema. Sla opnieuw op.
4. Open het bovenliggende schema, [plaats het onderliggende schema](../Hierarchical-Designs/#place-the-child-in-a-parent) en sluit de pinnen aan. Plaats indien nodig een tweede exemplaar. Voer vanuit het bovenliggende schema [Design Rules Check](../Design-Rules-Check/) uit en los eventuele niet-overeenkomende poorten op.

Elk exemplaar gebruikt dezelfde onderliggende tekening. Als je het filter bewerkt, verandert elke instantie. Als je het filter in een ander blok wilt nesten, plaats je het in de tekening van dat blok en maak je de verbindingen beschikbaar die het volgende bovenliggende schema nodig heeft.

### Een SPICE-model zoeken of koppelen
{: #find-or-attach-a-spice-model}

Open de tekening in TinyCAD Desktop en kies **Chat**. Benoem de component, behuizing en het gedrag dat je wilt onderzoeken. De assistent kan de [meegeleverde SPICE-catalogus](../Bundled-SPICE-Models/) doorzoeken zonder webtoegang.

> Zoek een meegeleverd SPICE-model voor Q1, een 2N3904. Toon de bron, de aansluitvolgorde en de voorgestelde toewijzing aan de symboolpinnen. Als er geen exacte overeenkomst is, leg dan uit wat een alternatief bij benadering kan weergeven en wat daarmee niet is geverifieerd. Laat de tekening ongewijzigd.

1. Vergelijk het voorgestelde model met het gegevensblad van de fabrikant voor het exacte onderdeel en de exacte behuizing. Controleer de aansluitvolgorde aan de hand van de fysieke pinnummers, inclusief voedingspinnen.
2. Vraag de assistent onderscheid te maken tussen waarden uit het model of gegevensblad en aannames. Vraag voor een verkennende run om een reeks aannemelijke waarden en de reden voor elke schatting.
3. Vraag de assistent, zodra je de toewijzing hebt geverifieerd, het model aan Q1 te koppelen. Voor een herbruikbaar bibliotheekcomponent kun je vragen om een meegeleverd of Custom-model als standaard in te stellen.
4. [Voer de simulatie uit](../Prepare-simulation/) en varieer de onzekere waarden. Als de conclusie verandert, verzamel dan betere gegevens voordat je de resultaten gebruikt.

**AI kan fouten maken. Vertrouw niet op AI voor kritische circuitontwerpen.**
{: .manual-ai-warning}

### XSPICE-aannames controleren
{: #check-xspice-assumptions}

Open in TinyCAD Desktop **File → Open Example → XSPICE and digital tutorial → logic-hazard**. Sla een kopie op, open **Chat** en vraag naar de timing van de twee paden.

> Leg uit waarom de uitgang een puls kan geven, hoewel het uiteindelijke logische resultaat nul is. Benoem de poortvertragingen die in het model zijn opgegeven. Voorspel wat er kan veranderen als ik de vertraging van de inverter halveer. Geef aannames aan en laat de tekening ongewijzigd.

[Voer het oorspronkelijke voorbeeld uit](../XSPICE-Tutorial-03/) en meet de puls. Wijzig de vertraging van de inverter in de kopie, voer de simulatie opnieuw uit en vergelijk de golfvormen. Controleer bij een gemengde-signaalschakeling ook de [drempelwaarden van de brug en de uitgangsniveaus](../XSPICE/#analogue-and-digital-nodes). Vraag alleen om geschatte waarden als gegevens ontbreken en houd onbekende logische toestanden zichtbaar.

**AI kan fouten maken. Vertrouw niet op AI voor kritische circuitontwerpen.**
{: .manual-ai-warning}

Controleer het model en de timing aan de hand van onafhankelijke specificaties en metingen. Een simulatie kan de aannames in een model reproduceren, ook wanneer die aannames de hardware verkeerd weergeven.

### Onderdelen toevoegen zonder de schakeling opnieuw te tekenen
{: #add-parts-without-redrawing-the-circuit}

> Voeg dicht bij U1 een ontkoppelcondensator van 100 nF toe tussen de voeding en massa van U1. Bepaal eerst de daadwerkelijke voedingspinnen en sluit de condensator daarna aan. Houd de rest van de schakeling, de referenties en de waarden ongewijzigd en controleer vervolgens de betreffende netten.

> Voeg op het schema Sensors een gelabelde 4-polige connector toe voor +3V3, GND, SDA en SCL. Verbind SDA en SCL met de bestaande gelabelde netten. Gebruik de bestaande pull-ups als die aanwezig zijn en vertel me of extra pull-ups nodig zijn voordat je er toevoegt.

### Een bijgevoegd diagram reconstrueren
{: #reconstruct-an-attached-diagram}

> Reconstrueer de schakeling op pagina 3 van de bijgevoegde PDF als bewerkbare TinyCAD-componenten en -draden op een nieuw schema. Behoud de getoonde waarden en labels. Vraag naar onleesbare waarden of dubbelzinnige kruisingen van draden in plaats van te gokken. Vergelijk de gereconstrueerde netten met de afbeelding en maak het voltooide schema overzichtelijk.

### Een bestaande tekening uitleggen, inspecteren of verbeteren
{: #explain-inspect-or-improve-an-existing-drawing}

> Leg het signaalpad van J1 naar U2 uit en vermeld de onderdelen en fysieke pinnen die met OUT zijn verbonden. Wijzig de tekening niet.

> Controleer de huidige tekening op niet-verbonden verplichte pinnen, conflicterende uitgangen en inconsistente voedingslabels. Vermeld voor elk probleem het schema en de referentie en stel wijzigingen voor voordat je ze toepast.

> Maak alleen het motorstuurblok rond U3 en J4 overzichtelijk. Behoud de verbindingen en waarden en laat het voedingsinvoerblok op zijn plaats.

### Onderdelen onderzoeken voor een stuklijst
{: #research-parts-for-a-bill-of-materials}

1. Open het schema in TinyCAD Desktop en kies **Chat**. Gebruik voor actuele prijzen [Sign in with ChatGPT](../AI-Setup/#use-a-chatgpt-account) met webzoeken beschikbaar. Bij andere verbindingen kun je [een offerte van een leverancier bijvoegen](#attach-datasheets-and-circuit-images) of de gegevens uit de aanbieding plakken.
2. Geef de leverancier, hoeveelheid en valuta op. Vraag om een korte lijst voordat er velden worden gewijzigd.

    > Zoek R1 en R2 op bij [naam leverancier] voor een serie van 25 printplaten. Controleer de weerstand, tolerantie, het vermogen en de behuizing. Toon het fabrikantonderdeelnummer, de SKU van de leverancier, de productkoppeling en de GBP-prijs per stuk voor de vereiste hoeveelheid. Vermeld minimumafnames en onzekere overeenkomsten. Laat de tekening voorlopig ongewijzigd.

3. Controleer de aanbiedingen en prijzen. Geef de assistent aan welke overeenkomsten je wilt gebruiken. Stuur bijvoorbeeld na goedkeuring van R1 dit vervolgverzoek.

    > Werk alleen R1 bij met het goedgekeurde Manufacturer Part Number, Vendor, SKU, Web Link en Price. Gebruik een decimale stukprijs zonder valutasymbool. Zet de staffelprijs bij Purchasing Notes. Laat niet-geverifieerde velden leeg.

4. Controleer de [aankoopkenmerken](../Bill-Of-Materials/#add-purchasing-information-to-a-symbol) en sla het schema op. Herhaal dit in een project voor onderdelen in gekoppelde tekeningen en open daarna het bovenliggende schema.
5. Kies **Tools → Bill of Materials**. Neem **Quantity**, **SKU**, **Unit Cost** en **Total Cost** op en [genereer en sla de BOM op](../Bill-Of-Materials/#choose-columns-and-generate-the-bom). Vergelijk de aantallen met je bestelling en controleer op ontbrekende prijzen.

De BOM telt de onderdelen in het ontwerp. Een staffelprijs voor 25 printplaten verandert de stukprijs die je invoert. Het aantal onderdelen in de tekening wordt niet met 25 vermenigvuldigd.

## Een bewerking controleren
{: #review-an-edit}

[Inspecteer de verbindingen](../Checking/), vergelijk de pinnummers met het oorspronkelijke gegevensblad en voer de betreffende simulaties opnieuw uit. Gebruik **Undo** om ongewenste wijzigingen ongedaan te maken. Sla de tekening of bibliotheek op wanneer je tevreden bent.
