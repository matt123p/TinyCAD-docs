---
layout: default
---
# Simulatie en SPICE
{: #simulation-and-spice}

<aside class="manual-ai-callout" markdown="1">

[Een ontwerp voorbereiden voor SPICE met AI](../AI-Assistant/#find-or-attach-a-spice-model)

Vraag de TinyCAD-assistent om uw geopende schema om te zetten in een ontwerp dat gereed is voor SPICE. De assistent kan modellen vinden en toevoegen, de pin-toewijzing tussen modellen en symbolen controleren en ontbrekende instellingen opsporen, zoals aarde, bronnen of analyse-instellingen. Controleer de wijzigingen en suggesties voordat u de simulatie uitvoert.

</aside>

TinyCAD kan elektronische circuits simuleren, de resultaten weergeven in grafieken en het circuitgedrag meten zonder de tekening te verlaten. De geïntegreerde engine is **ngspice**. Zowel de browser als de Desktop App bevatten een engine; voor de geïntegreerde workflow hoeft u ngspice niet afzonderlijk te installeren.

Nieuw met simulatie? Begin met de [begeleide SPICE-cursus](../SPICE-Tutorial/). Volg voor een snel eerste resultaat de stappen voor de spanningsdeler hieronder. Deze referentie beschrijft de bedieningselementen en hoe u de resultaten interpreteert.

## Wat een circuitsimulator berekent
{: #what-a-circuit-simulator-calculates}

SPICE staat voor *Simulation Program with Integrated Circuit Emphasis*. Een simulator lost een wiskundig model van een aangesloten circuit op: weerstanden leggen een verband tussen spanning en stroom, condensatoren en spoelen slaan energie op, en halfgeleidermodellen beschrijven niet-lineair gedrag. De simulator kan de DC-instelwaarden bepalen, golfvormen in de tijd berekenen en de frequentierespons voor kleine signalen onderzoeken.

Een schema levert de **verbindingen**; een SPICE-model levert het **gedrag**; een analyse bepaalt **wat er berekend moet worden**. Alle drie moeten correct zijn. Een realistische afbeelding van een versterker of processor betekent niet dat deze een simulatiemodel bevat. Omgekeerd kan een eenvoudige driehoek of rechthoek een bruikbaar gedragsmodel bevatten.

Simulatie is nuttig om een idee te toetsen, componentwaarden te vergelijken en onverwacht gedrag te begrijpen. Het resultaat hangt af van het model en de omstandigheden die u opgeeft. Ideale draden hebben geen onbedoelde weerstand of inductantie; een generiek transistormodel is geen volledige specificatie voor elke transistor. Belasting, voedingsimpedantie, toleranties en temperatuur worden alleen meegenomen voor zover de gekozen modellen deze weergeven.

## Browser- en Desktop-engines
{: #browser-and-desktop-engines}

| Mogelijkheid | Browser | Desktop App |
| --- | --- | --- |
| Analoge SPICE, grafieken, metingen en verkenning | Meegeleverde WebAssembly ngspice in een worker | Meegeleverde native ngspice via een hulpproces |
| Draagbare bibliotheken voor gemodelleerde digitale logica / functionele blokken / sensoren en interfaces | Ja | Ja |
| Gebeurtenisgestuurde XSPICE-codemodellen | Niet ondersteund¹ | Ja, meegeleverde native code-modelbibliotheken |
| Pop-outvensters voor grafieken | Ja | Ja |
| Pop-outvensters voor virtuele instrumenten | Nee | Ja |

¹ Browserbuilds kunnen een tekening met opgeslagen XSPICE-resultaten openen om deze te bekijken. Voor XSPICE-uitvoering is Desktop vereist.

Berekeningen worden lokaal uitgevoerd in de browser- of Desktop-engine. Online bibliotheekzoeken is een afzonderlijke functie. De huidige meegeleverde engine is gebaseerd op ngspice 47; de uitvoeringsgeschiedenis vermeldt de engine/build die voor een meting is gebruikt. Raadpleeg de bijbehorende upstream-handleiding wanneer u modelsyntaxis of verschillen tussen engines controleert.

## Voer uw eerste simulatie uit
{: #run-your-first-simulation}

1. Open **Voorbeeld openen** in de titelbalk van de browser, of **Bestand → Voorbeeld openen** in Desktop.
2. Selecteer **SPICE-tutorial → spanningsdeler → Tekening openen**.
3. Bekijk het circuit: een bron van 5 V voedt twee weerstanden van 1 kΩ in serie. **OUT** is hun middelpunt en de onderste draad is aarde **0**.
4. Selecteer het **Simulatieblad spanningsdeler** in de bladstrook. Het klokachtige pictogram onderscheidt dit van een schemablad. Open **Instellingen** en laat **Bedrijfspunt** geselecteerd.
5. Kies **Uitvoeren**. Open na afloop **Geschiedenis** en selecteer de nieuwe voltooide meting.
6. Open **Gegevens**. Het middelpunt is **2,5 V**. De bronstroom is **−2,5 mA**, omdat de stroomreferentie van ngspice voor een spanningsbron naar de positieve aansluiting wijst; in dit circuit levert de bron stroom en is de waarde dus negatief.
7. Wijzig een weerstand en voer de simulatie opnieuw uit. Vergelijk het nieuwe resultaat met de oorspronkelijke meting.

{% include video-player.html src="/v4/videos/simulation/first-simulation.mp4" poster="/v4/videos/simulation/first-simulation.jpg" caption="Open de meegeleverde spanningsdeler, bekijk de instellingen en voer een nieuwe ngspice-meting uit in de browser. De gegevenstabel bevestigt 2,5 V op OUT en −2,5 mA door de bron." %}

Het voorbeeld bevat een bewaarde referentiemeting. Als u direct na het openen een resultaat ziet, betekent dat niet dat er een nieuwe berekening is uitgevoerd. **Geschiedenis** houdt dat opgeslagen resultaat gescheiden van de meting die u met Uitvoeren aanmaakt.

## Een nieuwe simulatie opzetten
{: #build-a-new-simulation}

1. Plaats gemodelleerde componenten uit **Standaard → SPICE-basisonderdelen**, of gebruik het submenu **Simulatie → SPICE-componenten** op de werkbalk. **Meer…** opent de volledige verzameling SPICE-basisonderdelen. De symbolen bevatten al een [meegeleverd model en pin-toewijzing](../Bundled-SPICE-Models/).
2. Verbind de pinnen met draden en geef belangrijke knooppunten leesbare labels. Zorg voor een echte verbinding met aarde **0**: **Simulatie → SPICE → Aarde invoegen** voegt het juiste voedingssymbool in.
3. Voeg een stimulussignaal toe met **Simulatie → SPICE → Bron invoegen**. Stel het type spanning/stroom en de golfvorm in. Voeg [probes](../Simulation-Sources-and-Instruments/#probes-and-ground) toe als u gemakkelijk grafieken wilt maken.
4. Kies **Simulatie → Simuleren** om een **Simulatieblad** toe te voegen.
5. Kies een analyse en de bijbehorende instellingen op **Instellingen**. Stel parameters in of koppel aangepaste modeltekst als uw circuit die nodig heeft.
6. Kies signalen, voer de simulatie uit en bekijk het paneel **Simulatiegrafieken** en de weergaven **Gegevens**, **Geschiedenis** en **Diagnostiek** van het blad. Los gemelde bedradings- of modelfouten op voordat u op de waarden vertrouwt.

Op een Simulatieblad staan **Uitvoeren** en **Stoppen** op de hoofdwerkbalk. Het blad opent standaard op **Instellingen**. **Geschiedenis** en **Diagnostiek** verschijnen zodra het blad een uitvoering heeft; **Metingen** en **Gegevens** verschijnen zodra er numerieke gegevens beschikbaar zijn. De hulpmiddelen van Circuitverkenner staan in Instellingen onder de analyse-instellingen; voeg via **Hulpmiddelen toevoegen** alleen de hulpmiddelen toe die u nodig hebt.

Alle schemabladen in een tekening vormen **één circuit**. Elk Simulatieblad heeft afzonderlijke instellingen: analyse, parameters, gekoppelde modellen, signaalselecties, instructies en uitvoeringsgeschiedenis. Een tweede Simulatieblad toevoegen creëert geen afzonderlijk tweede schemacircuit. Hiermee kunt u hetzelfde circuit op een andere manier onderzoeken, bijvoorbeeld met een AC-analyse naast een transiëntanalyse.

Gebruik voor elk onderzoek een aparte instellingsnaam. Als u instellingen dupliceert, worden de definities gekopieerd, maar niet de metingen. Er wordt slechts één meting tegelijk uitgevoerd; sweeps en onderzoeken voeren hun gevallen achtereenvolgens uit.

## Aarde, verbindingen en modellen
{: #ground-connections-and-models}

De spanningsreferentie van SPICE is knooppunt **0**. Een voedingssymbool of netlabel met precies die waarde legt de referentie vast. Het woord **GND** is op zichzelf een gewone netnaam, tenzij u het ook met knooppunt 0 verbindt. Zwevende circuits, niet-gevoede voedingspinnen van modellen en niet-aangesloten retouraansluitingen van bronnen zijn veelvoorkomende problemen bij de eerste uitvoering.

Draden moeten de pinnen op hun aansluitpunten raken. Tekst in de buurt vormt geen verbinding. Een draad die een ander draadeinde of een componentaansluiting raakt, kan een knooppunt vormen, ook als dat niet uw bedoeling was. Gebruik [draadverbindingen](../Wires/) en de gegenereerde netlist om onduidelijke tekeningen te onderzoeken.

Elke gesimuleerde component vereist een geldige template, een model en een pin-toewijzing. Bekijk deze via de eigenschappen **SPICE** van de geplaatste component. Zie [SPICE-modellen en netlistuitvoer](../SPICE-output/) voordat u modellen van fabrikanten koppelt of een symbool aanpast dat alleen voor tekeningen is bedoeld.

## Instellen, uitvoeren en stoppen
{: #setup-run-and-stop}

**Uitvoeren** start een nieuwe meting met het huidige circuit en de huidige instellingen. Grafieken kunnen worden bijgewerkt terwijl gegevens binnenkomen. **Stoppen** beëindigt de meting en bewaart de gegevens die al zijn binnengekomen; de status en beschikbaarheid van de uitvoering geven aan wat is bewaard. Dit is geen pauze-/hervattingsfunctie. Start een nieuwe uitvoering om opnieuw te berekenen.

Wijzigingen aan het circuit, model of de instellingen maken het vorige resultaat historisch. TinyCAD markeert resultaten die opnieuw moeten worden berekend, in plaats van oude waarden als metingen van het gewijzigde circuit weer te geven. De geschiedenis registreert de identiteit van het circuit en de instellingen, de backend, het tijdstip en de uitkomst. Als u een eerdere meting selecteert, selecteert u eerder bewijs; de oude schemaversie wordt daardoor niet teruggezet zoals bij een ongedaanmaakbewerking.

## Resultaten opslaan en delen
{: #save-and-share-results}

Sla de tekening op om het circuit, de modellen, instellingen en metingen te bewaren. TinyCAD gebruikt automatisch **`.dzn`** wanneer een tekening simulatiecomponenten, instellingen of resultaten bevat. **Opslaan zonder resultaten** bewaart de simulatiedefinities en vastgelegde scalaire- en rapportmetadata, maar laat numerieke golfvormreeksen weg; voor grafieken die deze reeksen nodig hebben, is dan een nieuwe meting vereist.

De bewaarde numerieke gegevens zijn beperkt tot 64 MiB per uitvoering en 256 MiB per tekening, met maximaal 1.000 uitvoeringen per instellingenreeks. Lange onderzoeken met kleine tijdstappen kunnen deze limieten bereiken. Exporteer belangrijke grafieken en CSV-gegevens en verwijder resultaten die u niet meer nodig hebt. Sla modelbijlagen op in de tekening, zodat de ontvanger uw lokale bestandspaden niet nodig heeft.

## `.dzn`-simulatietekeningen
{: #dzn-simulation-drawings}
{: #dzn-simulation-drawings}

**`.dzn` is TinyCADs gecomprimeerde tekeningformaat, dat wordt ondersteund vanaf TinyCAD v4.** Het verpakt het schema, ingesloten symbolen, Simulatiebladen, broninstellingen, gekoppelde modeltekst en eventuele bewaarde metingen in één bestand op basis van ZIP. Numerieke golfvormgegevens worden efficiënt in het bestand opgeslagen, waaronder complexe AC-resultaten. U opent en bewaart het bestand met de gewone opdrachten **Bestand → Openen**, **Opslaan** en **Opslaan als**; handmatig uitpakken is niet nodig.

Gewone tekeningen gebruiken de XML-indeling **`.dsn`**. TinyCAD kiest automatisch `.dzn` wanneer simulatie-inhoud aanwezig is, waaronder bronnen, probes, virtuele instrumenten, SPICE-kenmerken, aarde met de naam `0`, Simulatiebladen of resultaten. **Opslaan zonder resultaten** gebruikt nog steeds `.dzn` wanneer de simulatie-instellingen behouden blijven: de grote golfvormreeksen worden verwijderd, niet de experimentdefinities.

Gebruik **Opslaan zonder resultaten** voor een kleinere kopie om te delen wanneer de ontvanger de simulatie opnieuw kan uitvoeren. Bewaar de resultaten als u wilt dat de ontvanger uw meting, metingen en enginegegevens kan bekijken zonder de simulatie opnieuw uit te voeren. Een opgeslagen meting beschrijft het circuit zoals dat was toen de meting werd uitgevoerd; deze vervangt geen nieuwe uitvoering na een wijziging.

TinyCAD v3 kan `.dzn`-bestanden niet openen. De extensie wijzigen in `.dsn` converteert de indeling niet en maakt nieuwe simulatieregistraties niet compatibel met v3. Bewaar een originele kopie wanneer u een ontwerp uitwisselt met een oudere versie van TinyCAD. Een `.cir`-export is SPICE-tekst voor een simulator; deze verschilt van beide TinyCAD-tekeningindelingen.

## Ga verder met de referentie
{: #continue-with-the-reference}

- [Analyses en instellingen](../Simulation-Analyses/) — DC, transiënt, AC, ruis, overdrachtsfunctie en pool-nulpunten.
- [Bronnen, probes en virtuele instrumenten](../Simulation-Sources-and-Instruments/) — stimuli, meetverbindingen en belasting.
- [Grafieken, metingen en Circuitverkenner](../Simulation-Charts-and-Measurements/) — afstemming, sweeps, vereisten en onderzoeken.
- [Meegeleverde SPICE-modellen](../Bundled-SPICE-Models/) — een model zoeken, koppelen en aanpassen.
- [SPICE-modellen en netlistuitvoer](../SPICE-output/) — templates, modelbestanden en externe simulatie.
- [XSPICE- en digitale simulatie](../XSPICE/) — Desktop-gebeurtenisgestuurde en gemengde-signaalmodellen.
- [Probleemoplossing](../Simulation-Troubleshooting/) — verbindingen, modellen en numerieke problemen diagnosticeren.
- [Zelfstudies](../Simulation-Tutorials/) — de volledige bestaande SPICE- en XSPICE-cursussen met uitvoerbare tekeningen.

Raadpleeg voor de eigen taal- en apparaatreferentie van de simulator de officiële [ngspice-documentatie](https://ngspice.sourceforge.io/docs.html), de [gebruikershandleiding in PDF](https://ngspice.sourceforge.io/docs/ngspice-manual.pdf) en de [HTML-handleiding](https://ngspice.sourceforge.io/docs/ngspice-html-manual/manual.xhtml). De handleiding beschrijft ngspice als geheel; TinyCAD biedt de hier beschreven ondersteunde geïntegreerde workflows, geen onbeperkte opdrachtregelomgeving.
