---
layout: default
---
# Verbindingen controleren met de Netlist-editor
{: #inspect-connections-with-the-netlist-editor}

Gebruik de **Netlist-editor** om tijdens het tekenen te controleren welke pinnen met elkaar verbonden zijn. Als u een bestand voor PCB-software wilt maken, [exporteert u een PCB-netlist](../Generate-Netlist/).

- [Een signaal zoeken en de bijbehorende draden markeren](#find-a-net).
- [De draadkleur en -dikte wijzigen](#how-to-assign-a-type-to-a-net) voor alle netten van een type.
- [Attributen aan een nettype opslaan](#how-to-add-attributes).

## Wat de Netlist-weergave is
{: #what-the-netlist-view-is}

De `Netlist Editor` is een actuele lijst van de netten in uw tekening.

Een net is een elektrische verbinding. TinyCAD leidt dit af uit uw:

- draden
- pinnen
- labels
- voedingssymbolen

De lijst is actueel en wordt automatisch bijgewerkt terwijl u het schema bewerkt.

## De weergave openen
{: #how-to-open-it}

1. Kijk onder in het editorpaneel.
2. Als u `Symbols` ziet, gebruik dan de modusknop en schakel over naar `Netlist`.

Als er een ander paneel geopend is omdat er iets is geselecteerd, maakt u eerst de selectie ongedaan.

![Netlist-weergave onder het spanningsdelerschema, met de rij OUT gemarkeerd](../Images/netlist-editor/netlist-overview.png)

In dit meegeleverde voorbeeld van een spanningsdeler verbindt de rij `OUT` `R1.2` met `R2.1`.
Als u de muisaanwijzer boven die rij houdt, wordt de verbinding in de tekening gemarkeerd.

## Betekenis van de kolommen
{: #what-each-column-means}

- `Net`: de netnaam of het interne netnummer
- `Sheet`: het blad waarop het belangrijkste item voor die rij is gevonden
- `Connections`: het aantal pinaansluitingen op dat net
- `Labels`: labels die op dat net zijn gevonden
- `Type`: het netlisttype dat aan dat net is toegewezen
- `Symbols`: onderdelen en pinnen die met dat net zijn verbonden

## De Netlist-weergave gebruiken
{: #how-to-use-the-netlist-view}

### Een net zoeken
{: #find-a-net}

Gebruik het zoekvak om de lijst te filteren.

U kunt zoeken op:

- netnaam
- bladnaam
- labeltekst
- symboolreferentie
- typenaam

### Een net in de tekening markeren
{: #highlight-a-net-in-the-drawing}

Beweeg de muisaanwijzer over een rij.

TinyCAD markeert de overeenkomende netitems in het schema, zodat u kunt zien waar dat net zich bevindt.

### Naar een net in de tekening springen
{: #jump-to-a-net-in-the-drawing}

Klik op een rij.

TinyCAD springt naar het bijbehorende item op het juiste blad.

Als een pin ontbreekt of een niet-gerelateerde draad oplicht, [spoor dan eerst het probleem op](../Connection-problems/) voordat u de stijl wijzigt.

## Het uiterlijk van verbonden draden wijzigen
{: #change-the-appearance-of-connected-wires}
{: #how-to-assign-a-type-to-a-net}

Selecteer een draad in het schema en gebruik **Draadeigenschappen (Wire Properties) → Netlisttype (Netlist type)** om het type van het verbonden net te wijzigen. U kunt ook de weergave **Netlist** openen en de lijst **Type** op de gemarkeerde rij gebruiken. Als u een type met een eigen draadstijl wilt maken, opent u **Netlist Types** en definieert u eerst de stijl.

Een nettype is een herbruikbare verzameling tekenstijlen. Wijs hetzelfde type toe aan meerdere netten om ze hetzelfde uiterlijk te geven. Als u dat type bewerkt, worden alle netten die het gebruiken bijgewerkt. U kunt netten van een type ook eigen kleuren voor labels en voedingssymbolen geven, of opmerkingen als attributen opslaan. Stijlaanpassingen wijzigen het uiterlijk van de tekening, maar behouden de elektrische verbindingen.

## Voorbeeld – De draad OUT van de spanningsdeler groen en dikker maken
{: #example--make-the-dividers-out-wire-green-and-thicker}

Open de meegeleverde tekening `divider` via **Voorbeeld openen (Open Example)** → **SPICE-tutorial (SPICE tutorial)** en zoom in op het circuit. Schakel in het onderste paneel van **Symbolen (Symbols)** over naar **Netlist**. Het label **OUT** geeft het net aan tussen de pinnen **R1.2** en **R2.1**. Het heeft aanvankelijk het type `default` en de normale draaddikte.

![Spanningsdeler vóór het opmaken, met de dunne blauwe draad OUT tussen R1 en R2](../Images/netlist-editor/netlist-wire-before.png)

### De draadstijl maken
{: #create-the-wire-style}

1. Klik op **Netlist Types**, klik op **Add** en geef het nieuwe type de naam `control`.
2. Stel in de rij `control` **Wire thickness** in op `4`. De waarde `1` geeft de normale lijndikte. Druk op **Tab** om de waarde vast te leggen.
3. Klik in dezelfde rij op de cel **Wire colour**. Vink **Override colour** aan en voer voor groen `007F5F` in het veld **Hex** in. In het voorbeeld ziet u de draad met beide instellingen.
4. Klik op **OK** in de kleurkiezer. Controleer het groene kleurvlakje en de diktewaarde in de rij `control` en klik vervolgens op **OK** in **Netlist Types** om het type op te slaan.

![Kleurkiezer voor de draad, met Override colour aangevinkt en de groene draad zichtbaar in het voorbeeld](../Images/netlist-editor/netlist-wire-colour.png)

![Netlist Types met het groene kleurvlakje voor Wire colour en een Wire thickness van 4 in de rij control](../Images/netlist-editor/netlist-wire-type.png)

### De stijl op OUT toepassen
{: #apply-the-style-to-out}

1. Klik in het schema op de draad net boven **R2**. TinyCAD markeert de rij **OUT** in het paneel **Netlist**.
2. Open de lijst **Type** op de gemarkeerde rij en kies `control`.
3. Klik op een leeg gedeelte van het schema om de selectie ongedaan te maken. De draad tussen **R1.2** en **R2.1** is nu groen en dikker. Kies `default` in de lijst **Type** om de normale draadstijl te herstellen.

![Geselecteerde draad OUT in het schema en de gemarkeerde Netlist-rij met control geselecteerd](../Images/netlist-editor/netlist-wire-assignment.png)

![Spanningsdeler na het opmaken, met de dikkere groene draad OUT tussen R1 en R2](../Images/netlist-editor/netlist-wire-after.png)

Gebruik **Opslaan als (Save As)** om uw bewerkte kopie van het voorbeeld te bewaren.

### De demonstratie bekijken
{: #watch-the-walkthrough}

{% include video-player.html src="/v4/videos/netlist-editor/netlist-editor.webm" type="video/webm" poster="/v4/Images/netlist-editor/netlist-walkthrough-start.png" caption="Schakel over naar Netlist, maak een groene draadstijl en klik vervolgens op de draad OUT om de rij te vinden en de stijl toe te passen." %}

## Wat u kunt doen in Netlist Types
{: #what-you-can-do-in-netlist-types}

In het venster `Netlist Types` kunt u:

- een nieuw type toevoegen
- een bestaand type dupliceren
- een type hernoemen
- een type verwijderen
- de draadkleur wijzigen
- de labelkleur wijzigen
- de kleur van het voedingssymbool wijzigen
- de draaddikte wijzigen
- uw eigen attributen toevoegen
- het resultaat bekijken voordat u het opslaat

## Het standaardtype
{: #the-default-type}

Het type `default` heeft een vaste naam en een draaddikte van `1`. TinyCAD gebruikt de kleuren in deze rij als de normale netkleuren van de tekening. Netten waaraan geen type is toegewezen, gebruiken `default`.

## Een type dupliceren
{: #how-to-duplicate-a-type}

Dit is handig als u iets wilt dat lijkt op een bestaand type.

1. Selecteer de typerij.
2. Klik op `Duplicate`.
3. Hernoem de kopie en pas de kleuren of dikte aan.
4. Klik op `OK`.

## Kleuren voor labels en voedingssymbolen
{: #label-and-power-symbol-colours}

Gebruik de tabbladen **Wire**, **Label** en **Power** in de kleurkiezer om elke kleur afzonderlijk te bewerken. Schakel bij een aangepast type op elk tabblad dat u wilt aanpassen **Override colour** in. Als de overschrijving op een tabblad is uitgeschakeld, wordt de standaardkleur van de tekening gebruikt voor dat item.

## Attributen toevoegen
{: #how-to-add-attributes}

Attributen zijn eenvoudige naam/waarde-items die met het type worden opgeslagen.

Voeg ze als volgt toe:

1. Klik op de cel `Attributes` voor het type.
2. Klik op `Add Attribute` en voer vervolgens de attribuutnaam en -waarde in. Herhaal dit voor eventuele extra items.
3. Sla de attributen op.
4. Klik op `OK` in het hoofddialoogvenster.

![Attributeneditor met de items purpose en notes voor het type control](../Images/netlist-editor/netlist-attributes.png)

Deze voorbeelditems beschrijven het doel van het type en voegen een bedradingsopmerking toe. Ze horen bij het type en kunnen worden gedeeld door elk net dat eraan is toegewezen.

Op dit moment worden deze attributen voornamelijk met de tekening opgeslagen. Ze zijn handig om extra typegegevens bij te houden, ook als ze nog niet door elk uitvoerformaat worden gebruikt.

## Gerelateerde pagina's
{: #related-pages}

- [Netlist genereren](../Generate-Netlist/)
- [Materiaallijst](../Bill-Of-Materials/)
- [Ontwerpregelscontrole](../Design-Rules-Check/)
- [SPICE-uitvoer](../SPICE-output/)
- [VHDL-uitvoer](../VHDL-output/)
