---
layout: default
---
# Voorbeeldtekeningen verkennen
{: #explore-example-drawings}

De meegeleverde voorbeelden zijn bewerkbare tekeningen die met TinyCAD worden geleverd. Ze laten zien hoe u de bibliotheken gebruikt, leggen keuzes voor verbindingen uit en bieden circuits voor de [simulatietutorials](../Simulation-Tutorials/). U hoeft de symbolen niet afzonderlijk te downloaden.

## Een voorbeeld openen
{: #open-an-example}

<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Browser
{: #browser}

Kies **Voorbeeld openen** rechts in de donkere titelbalk. Nadat u een voorbeeld met instructies hebt geopend, verschijnt **Uitleg** ernaast. Gebruik die knop om het uitlegvenster weer te geven of te verbergen.

### Desktop-app
{: #desktop-app}

Kies **Bestand → Voorbeeld openen**. Gebruik **Beeld → Uitleg weergeven** om de instructies bij het huidige voorbeeld weer te geven of te verbergen. Deze opdracht is niet beschikbaar wanneer er geen uitleg aan de tekening is gekoppeld.

</div>

1. Kies **Elektronica**, **Schema's**, **SPICE-tutorial** of **XSPICE- en digitale tutorial**.
2. Selecteer een voorbeeld om de voorbeeldweergave en beschrijving te bekijken.
3. Kies bij een afzonderlijk schema **Tekening openen** en reageer op eventuele meldingen over niet-opgeslagen wijzigingen.
4. Lees de uitleg, inspecteer de verbindingen en probeer wijzigingen uit. Gebruik **Opslaan als** om uw versie te bewaren.

Kies **Alle groepen** om terug te keren naar de groepenlijst.

{% include video-player.html src="/v4/videos/simulation/examples.mp4" poster="/v4/videos/simulation/examples.jpg" caption="Open het netwerkvoorbeeld en toon de uitleg ernaast." %}

## Voorbeelden van apparatuur en indelingen
{: #equipment-and-layout-examples}

Open **Elektronica** voor de oorspronkelijke transistoreindversterker en het ESP32-station. Open **Schema's** voor de andere tekeningen in deze tabel.

| Tekening | Wat wordt gedemonstreerd | Dingen om uit te proberen |
| --- | --- | --- |
| **Transistoreindversterker** | Het oorspronkelijke transistoreindversterkerschema AMP.dsn | Volg de bias- en signaalpaden. Gebruik voor een gemodelleerde, uitvoerbare reconstructie [hoofdstuk 7 van de SPICE-tutorial](../SPICE-Tutorial-07/). |
| **Klein kantoornetwerk** | Router, PoE-switch, patchpaneel en leeg paneel in een rack, met een ISP-terminal, accesspoint en desktopswitch | Volg de uplink van het rack en de kabeltrajecten op kantoor; voeg een extra bijpassend 1U-paneel toe. |
| **ESP32-klimaat- en displaystation** | Verbindingen van controller, sensor en displaymodule | Volg de gelabelde voedings- en signaalpinnen en pas vervolgens de gekozen modules aan. |
| **Thuisplan voor zonne-energie en batterij** | Opwekking van zonne-energie, opslag en apparatuur voor energiebeheer thuis op een A3-pagina | Volg de stroompaden los van de bewakings- en besturingsverbindingen. |
| **Podcaststudio voor twee personen** | Microfoons, mixer/interface, opnamecomputer en monitoring | Volg de microfooningangen, opname-uitgang en hoofdtelefoonfeeds. |
| **DC-belasting- en golfvormmeetopstelling** | Aansluitingen van voeding, belasting, golfvormgenerator, oscilloscoop en meter | Maak onderscheid tussen complete instrumentkabels en afzonderlijke geleiders. |
| **DC-motor- en eindschakelaarmeetopstelling** | Een motordriver, tandwielmotor, besturingsverbindingen en eindschakelaars | Volg de motorvoeding los van de PWM-/richtings- en eindschakelaarsignalen. |

De zes indelingen van apparatuur bevatten uitleg over hun verbindingen, aannames en mogelijke uitbreidingen. Het kantoornetwerk, het plan voor zonne-energie en batterij en de podcaststudio gebruiken ook bewerkbare [netlijsttypen](../Netlist-Editor/#what-you-can-do-in-netlist-types) om kabelgroepen met kleur en lijndikte te onderscheiden. Het zijn fysieke-/systeemtekeningen, zonder SPICE-modellen. De oorspronkelijke versterker is ook een tekeningvoorbeeld; als u die opent, wordt deze niet automatisch een uitvoerbare simulatie.

Open aansluitingen kunnen opzettelijk zijn. Draden die andere aansluitpunten of contactpunten raken, vormen echte verbindingen. Inspecteer die dus zorgvuldig wanneer u een indeling aanpast. Ingesloten afbeeldingen en pinnen maken deze voorbeelden overdraagbaar, maar vervangen niet de bedradingsdocumentatie van het daadwerkelijke apparaat.

## Project: stereohoofdtelefoonversterker met transistoren
{: #stereo-transistor-headphone-amplifier-project}

Dit voorbeeld is beschikbaar in TinyCAD Desktop en TinyCAD Web met Google Drive, Microsoft OneDrive of Dropbox, en in de Workspace-editie met bestandssysteemopslag. Sla niet-opgeslagen bestanden op of sluit ze, en kies vervolgens **Elektronica → Stereohoofdtelefoonversterker met transistoren → Project openen**. Kies in Desktop een bestemming; TinyCAD maakt daar een submap **Amplifier Example** aan. Kies in de browser een provider wanneer u het voorbeeld als project opent. Als u zich moet aanmelden, biedt TinyCAD een verbindingsknop in het projectvenster. Google Drive maakt de map rechtstreeks aan in **Mijn Drive**; OneDrive en Dropbox maken de map aan in de appmap van TinyCAD. Als u het voorbeeld opnieuw opent, wordt een nieuwe kopie met een unieke mapnaam gemaakt.

Het stereoschema verwijst naar twee instanties van hetzelfde monokanaal en een afzonderlijke voeding. Gebruik de [rondleiding door de hiërarchie](../Hierarchical-Designs/#try-the-stereo-amplifier-project) om de drie tekeningen te verkennen.

## Simulatievoorbeelden
{: #simulation-examples}

### SPICE-tutorial
{: #spice-tutorial}

Deze groep volgt de [SPICE-cursus van elf hoofdstukken](../SPICE-Tutorial/). De cursus begint met een spanningsdeler en behandelt daarna bronnen, RC-laden, AC-filters, gelijkrichting met dioden, een gereconstrueerde transistoreindversterker en ontwerponderzoeken. De vermelding **Begin hier — de tutorials gebruiken** opent de eerste spanningsdeler en legt de werkwijze uit.

De tekeningen bevatten hun symbolen, modeltekst, analyse-instellingen en bewaarde referentieresultaten. Er kan dus al een golfvorm zichtbaar zijn **voordat u de eerste simulatie uitvoert**. Kies **Uitvoeren** om een nieuwe meetreeks te maken voor uw huidige circuit en instellingen. Volg de verwachte waarden in het hoofdstuk en breng de voorgestelde wijzigingen aan om te zien waarom het resultaat verandert.

### XSPICE- en digitale tutorial
{: #xspice-and-digital-tutorial}

Gebruik **TinyCAD Desktop** voor deze groep. De [XSPICE-cursus van zes hoofdstukken](../XSPICE-Tutorial/) behandelt logische waarheidstabellen, propagatievertraging, hazards, flipflops, tellers, analoog-digitale bruggen en onbekende toestanden. XSPICE wordt niet ondersteund in browserversies. Een browser kan wel tekeningen openen waarin opgeslagen XSPICE-resultaten staan, zodat u die kunt bekijken.

Over beide tutorialgroepen zijn er 28 afzonderlijke simulatietekeningen. De extra vermelding ‘Begin hier’ verwijst naar dezelfde spanningsdeler als het eerste SPICE-hoofdstuk. Elke les bevat links naar downloadbare `.dzn`-tekeningen en bijbehorende `.cir`-netlijsten als alternatief voor het openen van de meegeleverde kopie. Open `.dzn`-bestanden in TinyCAD; `.cir`-bestanden zijn tekstbestanden om te inspecteren of te gebruiken met een compatibele externe simulator.

## Uw experimenten bewaren
{: #keep-your-experiments}

Het meegeleverde origineel blijft ongewijzigd wanneer u de geopende kopie bewerkt. Als u hetzelfde meegeleverde voorbeeld opnieuw opent, krijgt u een nieuw startpunt. Sla uw eigen tekening onder een nieuwe naam op om wijzigingen te bewaren en sla simulatieresultaten op wanneer u het numerieke bewijs wilt behouden.

Het venster **Uitleg** en **Simulatiegrafieken** staan los van elkaar. U hoeft het ene niet te sluiten om het andere te sluiten. In Desktop zijn grafieken beschikbaar via **Beeld → Grafieken weergeven**; gebruik in beide producten **Simulatie → Grafieken weergeven** op de werkbalk.

Voeg bij het verspreiden van een opgeslagen tekening eventuele afzonderlijke notities toe die de lezer nodig heeft. De meegeleverde uitleg is gekoppeld aan het openen van het voorbeeld; ga er niet van uit dat deze wordt hersteld wanneer een opgeslagen kopie afzonderlijk wordt geopend. De eigen ingesloten tekstnotities van de tekening blijven deel uitmaken van het bestand.

Ga verder met [uw eerste simulatie](../Simulation/#run-your-first-simulation) of [de startgids voor de tutorial](../Tutorial-Start-Here/).
