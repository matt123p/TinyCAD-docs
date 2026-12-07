---
layout: default
---
# Gebundelde voorbeelden
{: #bundled-examples}

Gebundelde voorbeelden zijn bewerkbare tekeningen die met TinyCAD worden meegeleverd. Ze laten zien hoe u de bibliotheken gebruikt, lichten keuzes voor verbindingen toe en bevatten schakelingen voor de [simulatietutorials](../Simulation-Tutorials/). U hoeft de symbolen niet afzonderlijk te downloaden.

## Een voorbeeld openen
{: #open-an-example}

<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Browser
{: #browser}

Kies **Voorbeeld openen (Open Example)** rechts in de donkere titelbalk. Nadat u een voorbeeld met instructies hebt geopend, verschijnt **Toelichting (Explanation)** ernaast. Gebruik die knop om het toelichtingspaneel weer te geven of te verbergen.

### Desktop-app
{: #desktop-app}

Kies **Bestand → Voorbeeld openen (File → Open Example)**. Gebruik **Weergave → Toelichting weergeven (View → View Explanation)** om de instructies bij het huidige voorbeeld weer te geven of te verbergen. De opdracht is niet beschikbaar als er geen toelichting bij de tekening hoort.

</div>

1. Kies **Elektronica (Electronics)**, **Schema's (Schematics)**, **SPICE-tutorial (SPICE tutorial)** of **XSPICE- en digitale tutorial (XSPICE and digital tutorial)**.
2. Selecteer een voorbeeld om de voorbeeldweergave en beschrijving te zien.
3. Kies bij een afzonderlijk schema **Tekening openen (Open drawing)** en reageer op eventuele meldingen over niet-opgeslagen wijzigingen.
4. Lees de toelichting, bekijk de verbindingen en probeer wijzigingen uit. Gebruik **Opslaan als (Save As)** om uw versie te bewaren.

Kies **Alle groepen (All groups)** om terug te keren naar de lijst met groepen.

{% include video-player.html src="/v4/videos/simulation/examples.mp4" poster="/v4/videos/simulation/examples.jpg" caption="Open het netwerkvoorbeeld en geef de toelichting naast de tekening weer." %}

## Voorbeelden van apparatuur en indelingen
{: #equipment-and-layout-examples}

Open **Elektronica (Electronics)** voor de oorspronkelijke transistoreindversterker en het ESP32-station. Open **Schema's (Schematics)** voor de overige tekeningen in deze tabel.

| Tekening | Wat wordt getoond | Probeer dit |
| --- | --- | --- |
| **Transistoreindversterker** | Het oorspronkelijke transistoreindversterkerschema AMP.dsn | Volg de bias- en signaalpaden. Gebruik voor een gemodelleerde, uitvoerbare reconstructie [hoofdstuk 7 van de SPICE-tutorial](../SPICE-Tutorial-07/). |
| **Klein kantoornetwerk** | Router, PoE-switch, patchpaneel en blindpaneel in een rack, met een ISP-terminal, accesspoint en desktopswitch | Volg de uplink van het rack en de kabeltrajecten op kantoor; voeg nog een bijpassend 1U-paneel toe. |
| **ESP32-klimaat- en displaystation** | Aansluitingen van controller, sensor en displaymodule | Volg de gelabelde voedings- en signaalpinnen en pas vervolgens de gekozen modules aan. |
| **Thuisplan voor zonne-energie en accu** | Opwekking van zonne-energie, opslag en apparatuur voor energiebeheer thuis op een A3-pagina | Volg voedingspaden afzonderlijk van monitoring- en besturingsverbindingen. |
| **Podcaststudio voor twee personen** | Microfoons, mixer/interface, opnamecomputer en monitoring | Volg de microfooningangen, opname-uitgang en hoofdtelefoeraansluitingen. |
| **DC-belastings- en golfvormmeetopstelling** | Aansluitingen van voeding, belasting, golfvormgenerator, oscilloscoop en meter | Maak onderscheid tussen complete instrumentkabels en afzonderlijke geleiders. |
| **DC-motor- en eindschakelaarmeetopstelling** | Een motordriver, reductiemotor, besturingsaansluitingen en eindschakelaars | Volg het motorvermogen afzonderlijk van de PWM-/richtings- en eindschakelaarsignalen. |

De zes indelingen van apparatuur bevatten toelichtingen over de verbindingen, aannames en mogelijke uitbreidingen. Het kantoornetwerk, het plan voor zonne-energie en accu en de podcaststudio gebruiken ook bewerkbare [netlijsttypen](../Netlist-Editor/#what-you-can-do-in-netlist-types) om kabelgroepen met kleuren en lijndiktes van elkaar te onderscheiden. Het zijn fysieke-/systeemtekeningen, zonder SPICE-modellen. De oorspronkelijke versterker is ook een tekenvoorbeeld; door deze te openen wordt hij niet automatisch een uitvoerbare simulatie.

Open aansluitingen kunnen opzettelijk zijn. Draden die andere aansluitpunten of aansluitingen raken, vormen echte verbindingen. Controleer deze daarom zorgvuldig wanneer u een indeling aanpast. Ingesloten afbeeldingen en pinnen maken deze voorbeelden draagbaar, maar vervangen niet de bedradingsdocumentatie van het daadwerkelijke apparaat.

## Project: stereotransistorhoofdtelefoonversterker
{: #stereo-transistor-headphone-amplifier-project}

Dit voorbeeld is beschikbaar in TinyCAD Desktop en TinyCAD Web met Google Drive, Microsoft OneDrive of Dropbox, en in de Workspace-editie met bestandssysteemopslag. Sla niet-opgeslagen bestanden op of sluit ze, en kies vervolgens **Elektronica → Stereotransistorhoofdtelefoonversterker → Project openen (Electronics → Stereo transistor headphone amplifier → Open project)**. In Desktop kiest u een bestemming; TinyCAD maakt daar een submap **Amplifier Example** aan. Kies in de browser een provider wanneer u het voorbeeld als project opent. Als u zich moet aanmelden, biedt TinyCAD in het projectvenster een verbindingsknop. Google Drive maakt de map rechtstreeks aan in **Mijn Drive (My Drive)**; OneDrive en Dropbox maken de map aan in de appmap van TinyCAD. Als u het voorbeeld opnieuw opent, wordt een nieuwe kopie met een unieke mapnaam gemaakt.

Het stereoschema verwijst naar twee exemplaren van dezelfde monosc schakeling en een afzonderlijke voeding. Gebruik de [rondleiding door de hiërarchie](../Hierarchical-Designs/#try-the-stereo-amplifier-project) om de drie tekeningen te verkennen.

## Simulatievoorbeelden
{: #simulation-examples}

### SPICE-tutorial
{: #spice-tutorial}

Deze groep volgt de [SPICE-cursus in elf hoofdstukken](../SPICE-Tutorial/). De cursus begint met een spanningsdeler en behandelt daarna bronnen, RC-laden, AC-filters, gelijkrichting met diodes, een gereconstrueerde transistoreindversterker en ontwerponderzoeken. Het onderdeel **Begin hier — de tutorials gebruiken (Start here — using the tutorials)** opent de eerste spanningsdeler en legt de werkwijze uit.

De tekeningen bevatten de symbolen, modeltekst, analyse-instellingen en bewaarde referentieresultaten. Een golfvorm kan dus al zichtbaar zijn **voordat u de eerste keer simuleert**. Kies **Uitvoeren (Run)** om nieuwe meetgegevens te verkrijgen voor uw huidige schakeling en instellingen. Vergelijk de verwachte waarden in het hoofdstuk en breng de voorgestelde wijzigingen aan om te zien waarom het resultaat verandert.

### XSPICE- en digitale tutorial
{: #xspice-and-digital-tutorial}

Gebruik voor deze groep **TinyCAD Desktop**. De [XSPICE-cursus in zes hoofdstukken](../XSPICE-Tutorial/) behandelt logische waarheidstabellen, voortplantingsvertraging, hazards, flipflops, tellers, analoog/digitaal-bruggen en onbekende toestanden. XSPICE wordt niet ondersteund in browserversies. Een browser kan wel tekeningen met opgeslagen XSPICE-resultaten openen om deze te bekijken.

In beide tutorialgroepen zijn er 28 afzonderlijke simulatietekeningen. Het extra onderdeel 'Begin hier' verwijst naar dezelfde spanningsdeler als het eerste SPICE-hoofdstuk. Elke les bevat links naar downloadbare `.dzn`-tekeningen en bijbehorende `.cir`-netlijsten als alternatief voor het openen van de gebundelde versie. Open `.dzn`-bestanden in TinyCAD; `.cir`-bestanden zijn tekstbestanden die u kunt bekijken of gebruiken met een compatibele externe simulator.

## Uw experimenten bewaren
{: #keep-your-experiments}

Het gebundelde origineel blijft ongewijzigd wanneer u de geopende kopie bewerkt. Als u hetzelfde gebundelde voorbeeld opnieuw opent, krijgt u een nieuw startpunt. Sla uw eigen tekening onder een nieuwe naam op om wijzigingen te bewaren en sla simulatieresultaten op als u de numerieke gegevens wilt behouden.

Het paneel **Toelichting (Explanation)** en de **Simulatiegrafieken (Simulation charts)** staan los van elkaar. U hoeft het ene niet te sluiten om het andere te sluiten. In Desktop zijn grafieken beschikbaar via **Weergave → Grafieken weergeven (View → Show Charts)**; in beide producten gebruikt u **Simulatie → Grafieken weergeven (Simulation → Show charts)** op de werkbalk.

Voeg bij het verspreiden van een opgeslagen tekening eventuele afzonderlijke notities toe die de lezer nodig heeft. De gebundelde toelichting hoort bij het openen van het voorbeeld; ga er niet van uit dat deze wordt hersteld wanneer een opgeslagen kopie zelfstandig wordt geopend. Ingesloten tekstnotities in de tekening zelf blijven onderdeel van het bestand.

Ga verder met [uw eerste simulatie](../Simulation/#run-your-first-simulation) of [de startgids voor de tutorial](../Tutorial-Start-Here/).
