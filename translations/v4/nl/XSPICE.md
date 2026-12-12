---
layout: default
---
# Digitale circuits simuleren
{: #simulate-digital-circuits}
{: #simulate-digital-and-mixed-signal-circuits}

Gebruik XSPICE in TinyCAD Desktop om logische poorten, klokken en circuits met gecombineerde analoge en digitale signalen te testen.

## Een digitaal voorbeeld uitvoeren
{: #run-a-digital-example}
{: #run-the-digital-course}

1. Kies **File → Open Example → XSPICE and digital tutorial**.
2. Open **logic-hazard** en selecteer het Simulation-blad.
3. Kies **Run (Uitvoeren)**. Vergelijk de uitgangspuls met het [timingvoorbeeld](../XSPICE-Tutorial-03/).

<aside class="manual-ai-callout" markdown="1">

**AI-assistent · TinyCAD Desktop**

**De aannames achter een digitaal model controleren**

Vraag de assistent om de poortvertragingen en brugdrempels in je model te identificeren. Ontbreken er gegevens, vraag dan om duidelijk gemarkeerde schattingen en voer het circuit opnieuw uit met verschillende waarden.

**AI kan fouten maken. Vertrouw niet op AI voor kritieke circuitontwerpen.**
{: .manual-ai-warning}

[De AI-assistent verbinden](../AI-Setup/)
[XSPICE-aannames controleren](../AI-Tasks/#check-xspice-assumptions)

</aside>

**Een browser gebruiken?** Je kunt opgeslagen XSPICE-resultaten bekijken. Open de tekening in Desktop om een nieuwe XSPICE-simulatie uit te voeren.

## Het juiste logicamodel kiezen
{: #choose-the-right-logic-model}

| Benadering | Werking | Toepassing |
| --- | --- | --- |
| Gebundelde **Digital logic** en **Functional blocks** | Draagbare analoge gedragsmodellen voor SPICE met ingestelde voedingsspanningen en drempelwaarden | Systeemonderzoek in de browser en Desktop |
| XSPICE-tutorialsymbolen/-modellen | Gebeurtenisgestuurde logica, vertragingen, opslag en expliciete analoog/digitaal-bruggen | Gemengde-signaalsimulatie in de native Desktop-omgeving |

Een visueel vergelijkbare poort kan dus een ander modelcontract hebben. Vervang het ene model niet door het andere uitsluitend op basis van het uiterlijk. Met geen van beide benaderingen voert een afbeelding van een ESP32-, Raspberry Pi- of Arduino-bord firmware uit. De TinyCAD-integratie is geen algemene omgeving voor het uitvoeren van HDL of ingebedde software.

## Analoge en digitale knooppunten
{: #analogue-and-digital-nodes}

Analoge knooppunten voeren continu variërende spanningen en stromen. Digitale gebeurtenisknooppunten voeren toestanden. Een **ADC-brug** past drempelwaarden toe om een analoge ingang om te zetten in digitale toestanden; een **DAC-brug** zet een digitale toestand om in een analoog uitgangsniveau. Deze bruggen beschrijven omzetting tussen simulatiedomeinen, niet noodzakelijkerwijs een complete fysieke ADC/DAC-component.

Controleer drempelwaarden, voedingsniveaus en uitgangsbelasting. Een spanning tussen geldige logische drempelwaarden kan een onbekende toestand opleveren. Opslagelementen kunnen onbekend blijven totdat de klok- en resetcondities een toestand vastleggen. Een onbekende toestand is nuttige diagnostische informatie; deze vervangen door een aangenomen 0 kan een echt timing- of initialisatieprobleem verbergen.

Door voortplantingsvertraging is tijd van belang. Poorten met verschillende padvertragingen kunnen een hazard veroorzaken, zelfs als een statische waarheidstabel correct lijkt. Kies een maximale transient-stapgrootte die de analoge respons en de timing die je wilt meten voldoende gedetailleerd weergeeft. Leid een gebeurtenisvertraging niet uitsluitend af uit een grove weergave.

## De digitale cursus verkennen
{: #explore-the-digital-course}

De [XSPICE-tutorial in zes hoofdstukken](../XSPICE-Tutorial/) behandelt bruggen en de eerste simulatie, poorten en waarheidstabellen, hazards, flipflops, tellers en gemengde-signaalfiltering. De tutorial bevat schakelschema's, solvergrafieken en downloadbare bijbehorende bestanden.

Gebruik **View → View Explanation** voor de lesnotities. Elk voorbeeld bevat de codemodellen en een opgeslagen simulatie. Sla een kopie op voordat je drempelwaarden, vertragingen, reset- of kloktiming wijzigt.

## Referenties van de upstream-bron
{: #upstream-reference}

XSPICE breidt ngspice uit met codemodellen en een gebeurtenisgestuurd simulatiesysteem dat met de analoge solver samenwerkt. Het is nuttig voor poorten, klokken, opslag en gemengde analoge/digitale systemen. Zie het officiële [XSPICE-overzicht](https://ngspice.sourceforge.io/xspice.html) voor de architectuur van de upstream-bron.

Raadpleeg de officiële [ngspice-documentatie en -handleiding](https://ngspice.sourceforge.io/docs.html) voor de syntaxis van codemodellen en de ondersteunde poorten. De [XSPICE HOWTO](https://ngspice.sourceforge.io/xspicehowto.html) behandelt de ontwikkeling van codemodellen, en [XSPICE-gebruik](https://ngspice.sourceforge.io/xspiceusage.html) biedt meer voorbeelden en achtergrondinformatie. Deze bronnen beschrijven ngspice als geheel. TinyCAD gebruikt de meegeleverde native modules; willekeurige, door gebruikers aangeleverde gecompileerde codemodellen worden niet geladen via een bijlage bij een tekening.
