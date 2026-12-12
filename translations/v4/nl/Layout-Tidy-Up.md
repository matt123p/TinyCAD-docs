---
layout: default
---
# Een schakeling automatisch ordenen
{: #tidy-up-a-circuit-automatically}

**Automatische indeling (Auto-layout)** ordent een bestaand schema door componentposities, draden en labels aan te passen. Gebruik deze functie om een drukke schakeling leesbaarder te maken, onnodige bochten te verminderen of de afstand tussen referenties en waarden te verbeteren.

De functie werkt op het **huidige schemablad**, zowel in de browser als in de Desktop App. De bestaande elektrische verbindingen blijven behouden; de functie leidt niet af welke verbindingen u wilde tekenen en maakt geen schakeling vanaf nul.

## Automatische indeling openen
{: #open-auto-layout}

Kies in beide producten **Automatische indeling (Auto-layout)** op de werkbalk, direct naast **Simulatie (Simulation)**. In Desktop kunt u ook **Extra → Automatische indeling (Auto-layout)** kiezen.

Selecteer eerst een schemablad. De functie is niet beschikbaar tijdens het bewerken van een bibliotheek of bij het bekijken van een simulatieblad.

## Kies wat u wilt ordenen
{: #choose-what-to-tidy}

Bij **Toepassen op (Apply to)** in het dialoogvenster kunt u kiezen uit:

- **Hele blad (Whole sheet)** — orden de ondersteunde schakelingselementen op het huidige blad.
- **Geselecteerde items (Selected Items)** — orden alleen de geselecteerde schakelingselementen, houd elementen buiten de selectie vast op hun plaats en behoud verbindingen aan de rand van de selectie.

Als u een klein gebied wilt bewerken, selecteert u eerst de componenten samen met de draden en labels die u wilt aanpassen en opent u daarna het dialoogvenster. Geselecteerde items is de standaardkeuze wanneer de selectie een ondersteund schakelingselement bevat. Deze optie is uitgeschakeld als de selectie alleen niet-ondersteunde objecten bevat, zoals notitievakken of tekenvormen, of als er niets is geselecteerd.

Een selectie kan symbolen, draden, netlabels, voedingssymbolen, niet-verbonden-markeringen en knooppunten bevatten. Een component buiten de selectie wordt niet verplaatst alleen omdat deze is verbonden met een geselecteerde component.

## Kies de mate van aanpassing
{: #choose-the-strength}

**Mate van aanpassing (Strength)** bepaalt hoeveel de plaatsing van componenten mag veranderen:

| Mate van aanpassing | Wat kan veranderen |
| --- | --- |
| **Laag (Low)** | Houdt grote componenten op hun plaats; kleinere componenten, draden en labels kunnen nog steeds worden verplaatst. |
| **Gemiddeld (Medium)** | Staat toe dat maximaal twee grote componenten worden verplaatst, evenals kleinere componenten, draden en labels. Dit is de standaardinstelling. |
| **Hoog (High)** | Staat toe dat alle geschikte componenten worden verplaatst, samen met draden en labels. |

Begin met Laag als u de hoofdindeling wilt behouden. Gebruik Gemiddeld of Hoog als de schakeling meer ruimte nodig heeft om opnieuw te worden ingedeeld. Laag is geen optie die alleen labels aanpast: ook de posities van kleine componenten en de draadroutering kunnen veranderen.

‘Groot’ wordt bepaald aan de hand van de geometrie van het symbool en het aantal pinnen, niet aan de hand van het elektrische belang. De mate van aanpassing verandert de oriëntatie of grootte van componenten niet en vervangt ze evenmin; ook hun referenties, waarden en modelinstellingen blijven ongewijzigd.

## Voer de functie uit en controleer het resultaat
{: #run-and-review-the-result}

1. Open een tekening of een bewerkbare kopie van een [meegeleverd voorbeeld](../Bundled-Examples/).
2. Selecteer het gebied dat u wilt ordenen als u de bewerking wilt beperken.
3. Open **Automatische indeling (Auto-layout)**, kies **Toepassen op (Apply to)** en **Mate van aanpassing (Strength)** en kies vervolgens **Toepassen (Apply)**.
4. Wacht terwijl **Indeling wordt aangebracht… (Arranging layout…)** wordt weergegeven. Een geslaagd resultaat wordt direct toegepast en het dialoogvenster wordt gesloten.
5. Controleer het resultaat. Gebruik **Ongedaan maken (Undo)** om de volledige herordening in één stap terug te draaien als u liever de oorspronkelijke indeling behoudt.

[Download de ongeordende weerstandsketen](/v4/examples/Resistor-chain.dsn) om dezelfde stappen uit te proberen. Kies **Hele blad (Whole sheet)** en **Hoog (High)**. Vergelijk de paren van pinnen in het paneel Netlijst vóór en nadat u de draden hebt geordend.

{% include video-player.html src="/v4/videos/tasks/auto-layout.mp4" poster="/v4/videos/tasks/auto-layout.jpg" width=1280 height=880 caption="Verkort de omwegen van de draden tussen de zes weerstanden. Gebruik Ongedaan maken en Opnieuw om de routering bij dezelfde zoomfactor te vergelijken." %}

**Annuleren (Cancel)** stopt de berekening en sluit het dialoogvenster zonder wijzigingen toe te passen. Als het blad verandert terwijl de functie actief is, wordt het resultaat verworpen; voer de functie opnieuw uit voor het huidige blad.

**Geen verbeteringen in de indeling gevonden (No layout improvements were found)** betekent dat de functie binnen de gekozen reikwijdte en mate van aanpassing geen aanvaardbare wijzigingen heeft gevonden. De tekening blijft ongewijzigd. U kunt het dialoogvenster sluiten, een ander gebied selecteren, een andere mate van aanpassing proberen of de indeling handmatig aanpassen.

## Wat de functie verbetert
{: #what-the-tool-improves}

Automatische indeling zoekt naar verschillende soorten verbeteringen:

- Beter leesbare posities voor referentie- en waardetekst van componenten, waarbij velden bij elkaar blijven en vrij blijven van nabije tekeningen, draden en andere tekst.
- Betere posities voor gewone netlabels langs de draden waaraan ze zijn gekoppeld, waarbij verwante labels waar mogelijk op één lijn worden uitgelijnd.
- Eenvoudigere orthogonale draadroutering, kortere onnodige omwegen en duidelijkere uitgangen vanaf componentpinnen.
- Compactere plaatsing van verbonden componenten en regelmatige tussenruimten tussen herhaalde componenten.
- Geordende parallelle routes voor verwante draden wanneer de verbindingen en beschikbare ruimte dit toelaten.

De functie herontwerpt geen notitievakken, bussen, gevormde poortmarkeringen, bibliotheektekeningen of pagina-elementen. Sommige complexe of ongebruikelijke symbolen vereisen nog steeds handmatige aanpassing. Een langere draad kan een beter resultaat opleveren als daardoor ruimte ontstaat voor een label of een verbinding duidelijker blijft.

## Controleer verbindingen voordat u de indeling aanpast
{: #check-connections-before-tidying}

Automatische indeling gebruikt de **bestaande elektrische verbindingen in de tekening als uitgangspunt**. Voordat wijzigingen worden geaccepteerd, controleert de functie zowel de toewijzing aan elektrische netten als de fysieke draadverbindingen. Netlabels kunnen in deze controles een onderbroken fysieke draad niet verbergen.

Een draad die door het eindpunt of een aansluitbus van een andere draad loopt, kan ook zonder zichtbaar knooppunt een elektrische verbinding maken. Als dat contact onbedoeld is, corrigeer het dan voordat u Automatische indeling uitvoert: de functie kan niet bepalen of een bestaande verbinding een tekenfout was. Onduidelijke knooppunten worden niet verplaatst om eerder gescheiden netten met elkaar te verbinden.

Controleer na het ordenen de vertakkingen, pinaansluitingen en draadroutes rond ongebruikte aansluitbussen. Gebruik indien nodig [Ontwerpregels controleren](../Design-Rules-Check/) en vergelijk de schakeling met de verbindingen die u bedoelde. Als een simulatietekening als gewijzigd is gemarkeerd, [voer de simulatie opnieuw uit](../Simulation/) voordat u oude resultaten beschouwt als metingen van de huidige tekening.

## Automatische indeling of draad van punt tot punt?
{: #auto-layout-or-point-to-point-wire}

Gebruik **Automatische indeling (Auto-layout)** om de geometrie van elementen die al in het schema staan te ordenen. Gebruik [Draad van punt tot punt (Point-to-Point Wire)](../Wires/#auto-routing) als u een nieuwe gerouteerde verbinding tussen twee eindpunten wilt maken. Met het gewone [Draadgereedschap (Wire tool)](../Wires/#placing-wires) kunt u zelf afzonderlijke hoeken kiezen.

Zie ook [Uitlijnen op raster](../Snap-to-Grid/), [Labels](../Labels/) en [Paginagrootte](../Page-Size/).
