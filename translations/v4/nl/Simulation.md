---
layout: default
---
# Een circuit simuleren
{: #simulating-a-circuit}

TinyCAD kan elektronische circuitsimulaties uitvoeren, de resultaten weergeven en het circuitgedrag meten zonder de tekening te verlaten. De geïntegreerde engine is **ngspice**. Zowel de browser als de Desktop App bevatten een engine; voor de geïntegreerde workflow hoeft u ngspice niet afzonderlijk te installeren.

## Kies een startpunt
{: #choose-a-starting-point}

- **Probeer een werkend voorbeeld.** [Voer de spanningsdeler](../First-simulation/) uit en controleer of het middelpunt 2,5 V is.
- **Test uw eigen ontwerp.** [Bereid een bestaand schema voor](../Prepare-simulation/) of [bouw een nieuwe simulatie](#build-a-new-simulation).
- **Leer stap voor stap.** Volg de [analoge SPICE-cursus](../SPICE-Tutorial/) of de [digitale XSPICE-cursus](../XSPICE-Tutorial/).

Voor een bestaand experiment kunt u [een analyse kiezen](../Simulation-Analyses/), [metingen vergelijken](../Simulation-Charts-and-Measurements/) of [resultaten opslaan en delen](#save-and-share-results).

<aside class="manual-ai-callout" markdown="1">

**AI-assistent · TinyCAD Desktop**

**SPICE-modellen voor uw circuit zoeken**

Vraag de assistent om de meegeleverde catalogus te doorzoeken, pinmapping te controleren en ontbrekende modellen aan te geven. Als de assistent een vervangend model voorstelt, vraag dan welk gedrag daarmee wordt benaderd en wat onbekend blijft.

**AI kan fouten maken. Vertrouw voor kritieke circuitontwerpen niet op AI.**
{: .manual-ai-warning}

[De AI-assistent verbinden](../AI-Setup/)
[Een SPICE-model zoeken en controleren](../AI-Tasks/#find-or-attach-a-spice-model)

</aside>

## Wat een circuitsimulator berekent
{: #what-a-circuit-simulator-calculates}

SPICE staat voor *Simulation Program with Integrated Circuit Emphasis*. Een simulator lost een wiskundig model van een verbonden circuit op: weerstanden leggen een verband tussen spanning en stroom, condensatoren en spoelen slaan energie op en halfgeleidermodellen beschrijven niet-lineair gedrag. De simulator kan DC-werkinstellingen bepalen, golfvormen in de tijd berekenen en de frequentierespons voor kleine signalen onderzoeken.

Een schema levert de **verbindingen**; een SPICE-model levert het **gedrag**; een analyse bepaalt **wat er berekend moet worden**. Alle drie moeten kloppen. Een realistische afbeelding van een versterker of processor betekent niet dat deze een simulatiemodel bevat. Omgekeerd kan een eenvoudige driehoek of rechthoek wel een bruikbaar gedragsmodel bevatten.

Simulatie is nuttig om een idee te controleren, componentwaarden te vergelijken en een onverwachte respons te begrijpen. Het resultaat is afhankelijk van het model en de omstandigheden die u opgeeft. Ideale draden hebben geen onbedoelde weerstand of inductantie; een generiek transistormodel is geen volledige specificatie voor elke transistor. Belasting, voedingsimpedantie, toleranties en temperatuur worden alleen meegenomen voor zover de gekozen modellen deze weergeven.

## Browser- en Desktop-engines
{: #browser-and-desktop-engines}

| Mogelijkheid | Browser | Desktop App |
| --- | --- | --- |
| Analoge SPICE, grafieken, metingen en verkenning | Meegeleverde WebAssembly-ngspice in een worker | Meegeleverde native ngspice via een hulpproces |
| Draagbare bibliotheken met gemodelleerde digitale logica / functionele blokken / sensoren en interfaces | Ja | Ja |
| Gebeurtenisgestuurde XSPICE-codemodellen | Niet ondersteund¹ | Ja, meegeleverde native codemodellenbibliotheken |
| Pop-outvensters voor grafieken | Ja | Ja |
| Pop-outvensters voor virtuele instrumenten | Nee | Ja |

¹ Browserbuilds kunnen een tekening met opgeslagen XSPICE-resultaten openen om deze te bekijken. Voor de uitvoering van XSPICE is Desktop vereist.

Berekeningen worden lokaal uitgevoerd in de browser- of Desktop-engine. Online zoeken in bibliotheken is een afzonderlijke functie. De huidige meegeleverde engine is gebaseerd op ngspice 47; in de uitvoergeschiedenis wordt aangegeven welke engine/build voor een acquisitie is gebruikt. Raadpleeg de bijbehorende upstream-handleiding wanneer u modelsyntaxis of verschillen tussen engines controleert.

## Voer uw eerste simulatie uit
{: #run-your-first-simulation}

[Open de spanningsdeler en meet OUT](../First-simulation/) voor een uitgewerkt voorbeeld met video.

## Een nieuwe simulatie bouwen
{: #build-a-new-simulation}

1. Plaats gemodelleerde componenten uit **Standard → SPICE essentials**, of gebruik het submenu **Simulation → SPICE components** op de werkbalk. Met **More…** opent u de volledige verzameling SPICE essentials. De symbolen bevatten al een [meegeleverd model en pinmapping](../Bundled-SPICE-Models/).
2. Verbind de pinnen met draden en geef belangrijke knooppunten leesbare labels. Zorg voor een echte verbinding met aarde **0**: **Simulation → SPICE → Insert Ground** plaatst het juiste voedingssymbool.
3. Voeg een stimulus toe met **Simulation → SPICE → Insert Source**. Stel het type spanning/stroom en de golfvorm in. Voeg [probes](../Simulation-Sources-and-Instruments/#probes-and-ground) toe voor eenvoudigere grafieken.
4. Kies **Simulation → Simulate** om een **Simulation sheet** toe te voegen.
5. Selecteer op **Setup** een analyse en de bijbehorende instellingen. Stel parameters in of voeg aangepaste modeltekst toe als uw circuit dat nodig heeft.
6. Kies signalen, voer de simulatie uit en bekijk het paneel **Simulation charts** en de weergaven **Data**, **History** en **Diagnostics** van het blad. Los gemelde bedradings- of modelfouten op voordat u op de waarden vertrouwt.

Op een Simulation sheet verschijnen **Run** en **Stop** op de hoofdwerkbalk. Het blad opent met **Setup**. **History** en **Diagnostics** verschijnen zodra er een uitvoering is; **Measurements** en **Data** verschijnen zodra er numerieke gegevens beschikbaar zijn. De Circuit Explorer-hulpmiddelen staan in Setup onder de analyse-instellingen; voeg via **Add tools** alleen de hulpmiddelen toe die u nodig hebt.

Alle schemabladen in een tekening vormen **één circuit**. Elke Simulation sheet heeft een afzonderlijke configuratie: analyse, parameters, gekoppelde modellen, signaalselecties, instructies en uitvoergeschiedenis. Een tweede Simulation sheet toevoegen maakt geen tweede, geïsoleerd schemacircuit. Hiermee kunt u hetzelfde circuit op een andere manier onderzoeken, bijvoorbeeld met een AC-analyse naast een transiëntanalyse.

Gebruik voor elk onderzoek een aparte configuratienaam. Als u een configuratie dupliceert, worden de definities gekopieerd, maar niet de acquisities. Er wordt slechts één acquisitie tegelijk uitgevoerd; sweeps en onderzoeken voeren hun gevallen achtereenvolgens uit.

## Aarde, verbindingen en modellen
{: #ground-connections-and-models}

De spanningsreferentie van SPICE is knooppunt **0**. Een voedingssymbool of netlabel met precies die waarde legt de referentie vast. Alleen het woord **GND** is een gewone netnaam, tenzij u het ook met knooppunt 0 verbindt. Zwevende circuits, niet-gevoede voedingspinnen van modellen en niet-aangesloten retourpaden van bronnen zijn veelvoorkomende problemen bij de eerste uitvoering.

Draden moeten de pinnen op hun aansluitpunten raken. Tekst in de buurt vormt geen verbinding. Een draad die het eindpunt van een andere draad of een componentaansluiting raakt, kan een knooppunt vormen, ook als dat niet de bedoeling was. Gebruik [draadconnectiviteit](../Wires/) en de gegenereerde netlist om onduidelijke tekeningen te controleren.

Voor elk gesimuleerd component zijn een geldige template, een model en een pinmapping nodig. Controleer deze via de eigenschappen **SPICE** van het geplaatste component. Raadpleeg [SPICE-modellen en netlistuitvoer](../SPICE-output/) voordat u leveranciersmodellen koppelt of een symbool aanpast dat alleen voor tekeningen bedoeld is.

## Setup, Run en Stop
{: #setup-run-and-stop}

**Run** start een nieuwe acquisitie met het huidige circuit en de huidige configuratie. Grafieken kunnen worden bijgewerkt terwijl gegevens binnenkomen. **Stop** beëindigt de acquisitie en behoudt de gegevens die al zijn binnengekomen; de status en beschikbaarheid van de uitvoering geven aan wat behouden is. Het is geen functie om te pauzeren en te hervatten. Start een nieuwe uitvoering om opnieuw te berekenen.

Als het circuit, model of de configuratie wordt bewerkt, wordt het vorige resultaat historisch. TinyCAD markeert resultaten die opnieuw moeten worden berekend, in plaats van oude waarden te tonen alsof het metingen van het bewerkte circuit zijn. In de geschiedenis worden de identiteit van het circuit en de instellingen, de backend, het tijdstip en de uitkomst vastgelegd. Als u een eerdere acquisitie selecteert, selecteert u eerder bewijsmateriaal; de oude schemaversie wordt daarmee niet hersteld zoals bij een ongedaanmaakbewerking.

## Resultaten opslaan en delen
{: #save-and-share-results}

Sla de tekening op om het circuit, de modellen, configuraties en verkregen resultaten te behouden. TinyCAD gebruikt automatisch **`.dzn`** als een tekening simulatiecomponenten, instellingen of resultaten bevat. Met **Save without results** blijven de simulatiedefinities en vastgelegde scalaire rapportmetadata behouden, maar worden numerieke golfvormarrays weggelaten; voor grafieken waarvoor deze arrays nodig zijn, moet dan een nieuwe acquisitie worden uitgevoerd.

De hoeveelheid behouden numerieke gegevens is beperkt tot 64 MiB per uitvoering en 256 MiB per tekening, met maximaal 1.000 uitvoeringen per configuratie. Lange onderzoeken met kleine tijdstappen kunnen deze limieten bereiken. Exporteer belangrijke grafieken en CSV-gegevens en verwijder resultaten die u niet meer nodig hebt. Sla modelbijlagen op bij de tekening, zodat de ontvanger uw lokale bestandspaden niet nodig heeft.

## `.dzn`-tekeningen voor simulaties
{: #dzn-simulation-drawings}
{: #dzn-simulation-drawings}

**`.dzn` is de gecomprimeerde tekenindeling van TinyCAD, ondersteund vanaf TinyCAD v4.** Het bestand bundelt het schema, ingesloten symbolen, Simulation sheets, broninstellingen, gekoppelde modeltekst en alle behouden acquisities in één bestand op basis van ZIP. Numerieke golfvormgegevens worden efficiënt in de container opgeslagen, inclusief complexe AC-resultaten. U opent en slaat het bestand op met de gewone opdrachten **File → Open**, **Save** en **Save As**; handmatig uitpakken is niet nodig.

Gewone tekeningen gebruiken de XML-indeling **`.dsn`**. TinyCAD kiest automatisch voor `.dzn` wanneer er simulatie-inhoud aanwezig is, waaronder bronnen, probes, virtuele instrumenten, SPICE-attributen, een aarde met de naam `0`, Simulation sheets of resultaten. **Save without results** gebruikt nog steeds `.dzn` wanneer de simulatieconfiguratie behouden blijft: de grote golfvormarrays worden verwijderd, niet de experimentdefinities.

Gebruik **Save without results** voor een kleinere kopie om te delen wanneer de ontvanger de simulatie opnieuw kan uitvoeren. Behoud de resultaten als u wilt dat de ontvanger uw acquisitie, metingen en enginegegevens kan bekijken zonder de simulatie opnieuw uit te voeren. Een opgeslagen acquisitie beschrijft het circuit zoals het was toen de acquisitie plaatsvond; na een bewerking is dit geen vervanging voor opnieuw simuleren.

TinyCAD v3 kan bestanden in de indeling `.dzn` niet openen. De extensie wijzigen in `.dsn` zet de indeling niet om en maakt nieuwe simulatierecords niet compatibel met v3. Bewaar een origineel exemplaar wanneer u een ontwerp uitwisselt met een oudere versie van TinyCAD. Een export naar `.cir` is SPICE-tekst voor een simulator; deze verschilt van beide tekenindelingen van TinyCAD.

## Verder met de naslaginformatie
{: #continue-with-the-reference}

- [Analyses en instellingen](../Simulation-Analyses/) — DC, transiënt, AC, ruis, overdrachtsfunctie en pool-nul.
- [Bronnen, probes en virtuele instrumenten](../Simulation-Sources-and-Instruments/) — stimuli, meetaansluitingen en belasting.
- [Grafieken, metingen en Circuit Explorer](../Simulation-Charts-and-Measurements/) — afstemming, sweeps, vereisten en onderzoeken.
- [Meegeleverde SPICE-modellen](../Bundled-SPICE-Models/) — een model zoeken, koppelen en aanpassen.
- [SPICE-modellen en netlistuitvoer](../SPICE-output/) — templates, modelbestanden en externe simulatie.
- [XSPICE en digitale simulatie](../XSPICE/) — Desktop-modellen voor gebeurtenisgestuurde en gemengde signalen.
- [Probleemoplossing](../Simulation-Troubleshooting/) — verbindingen, modellen en numerieke problemen diagnosticeren.
- [Zelfstudies](../Simulation-Tutorials/) — de volledige bestaande SPICE- en XSPICE-cursussen met uitvoerbare tekeningen.

Raadpleeg voor de eigen taal- en componentreferentie van de simulator de officiële [ngspice-documentatie](https://ngspice.sourceforge.io/docs.html), [PDF-gebruikershandleiding](https://ngspice.sourceforge.io/docs/ngspice-manual.pdf) en [HTML-handleiding](https://ngspice.sourceforge.io/docs/ngspice-html-manual/manual.xhtml). De handleiding beschrijft ngspice als geheel; TinyCAD biedt de hier beschreven ondersteunde geïntegreerde workflows, geen onbeperkte opdrachtregelomgeving.
