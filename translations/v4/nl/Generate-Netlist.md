---
layout: default
---
# Een PCB-netlijst exporteren
{: #export-a-pcb-netlist}

TinyCAD kan een netlijstbestand genereren voor gebruik bij PCB-ontwerp en in andere vervolghulpmiddelen.

Een netlijst is een tekstbeschrijving van twee belangrijke zaken:

- welke componentinstanties in het ontwerp voorkomen
- welke pinnen op elk net met elkaar zijn verbonden

TinyCAD leest de elektrische verbindingen in het schema uit uw tekening en schrijft die informatie weg in de uitvoerindeling die u kiest.

## Waarvoor een gegenereerde netlijst dient
{: #what-a-generated-netlist-is-for}

De gegenereerde netlijst wordt vooral gebruikt om een voltooid schema naar een ander programma over te brengen, met name een PCB-ontwerpprogramma.

Veelvoorkomende toepassingen zijn:

- het circuit importeren in een PCB-programma
- controleren of de verbindingen op de PCB overeenkomen met het schema
- componentreferenties en netnamen in een tekstbestand controleren

TinyCAD ontwerpt de PCB niet voor u. Het exporteert de verbindingsgegevens zodat een ander programma deze kan gebruiken.

## Voordat u de netlijst genereert
{: #before-generating-the-netlist}

[Controleer componentreferenties, footprints en pinta toewijzingen](../PCB-Preparation/) in het doelprogramma voor PCB-ontwerp.

Het exporteren van een netlijst is afhankelijk van elektrische verbindingen in het schema zoals TinyCAD die verwacht. Het is een goede gewoonte om eerst [Ontwerpregels controleren](../Design-Rules-Check/) uit te voeren.

## Het attribuut `Package`
{: #the-package-attribute}

Voor PCB-export vereisen veel doelprogramma's dat elke component een footprint- of pakketnaam heeft.

In TinyCAD wordt deze doorgaans opgeslagen als een symboolattribuut met de naam `Package`.

Wanneer de netlijst wordt geëxporteerd, schrijft TinyCAD dat attribuut naar de uitvoer, zodat het PCB-programma het schemasymbool aan de juiste footprint kan koppelen.

Hetzelfde symbool kan op verschillende plaatsen in een ontwerp verschillende pakketwaarden hebben. Controleer daarom het attribuut van de geplaatste component en niet alleen de standaardwaarde in de bibliotheek.

## De netlijst genereren
{: #how-to-generate-the-netlist}

1. Open het ontwerp dat u wilt exporteren.
2. Kies **Extra → Netlijst genereren (Generate Netlist)** in Desktop of **Bestand → Genereren → Netlijst genereren (Generate Netlist)** op de browserwerkbalk.
3. Kies de uitvoerindeling die het doelprogramma vereist.
4. Gebruik **Opslaan als (Save As)** om de bestandsnaam en de bestemming te kiezen in Desktop, Workspace of aangesloten cloudopslag. Kies in de lokale-bestandsmodus van de browser **Downloaden (Download)**.

## Indelingen in het dialoogvenster Netlijst genereren
{: #formats-in-the-generate-netlist-dialog}

Het dialoogvenster biedt momenteel de volgende indelingen:

- `PADS-PCB`
- `PADS-PCB-WITH-VALUE`
- `Eagle SCR`
- `Protel`
- `gEDA PCB`

## Wat de indelingen betekenen
{: #what-the-formats-mean}

### PADS-PCB
{: #pads-pcb}

Maakt een netlijstbestand in PADS-stijl.

### PADS-PCB-WITH-VALUE
{: #pads-pcb-with-value}

Maakt een netlijstbestand in PADS-stijl en voegt, indien beschikbaar, ook de componentwaarde toe.

### Eagle SCR
{: #eagle-scr}

Maakt een Eagle-scriptbestand.

### Protel
{: #protel}

Maakt een netlijstbestand in Protel-stijl.

### gEDA PCB
{: #geda-pcb}

Maakt een gEDA PCB-netlijstbestand.

## SPICE en VHDL
{: #spice-and-vhdl}

SPICE- en VHDL-export worden afzonderlijk afgehandeld, buiten het hoofddialoogvenster `Generate Netlist`.

Gebruik hiervoor:

- [Spice-netlijst genereren (Generate Spice NetList)](../SPICE-output/#inspect-and-export-a-spice-netlist)
- [VHDL-bestand maken (Create VHDL File)](../VHDL-output/)

Deze opdrachten genereren eerst nog steeds de netgegevens, maar gebruiken daarvoor hun eigen speciale exportfuncties.

## Welke bestandsnaam wordt gebruikt
{: #what-file-name-is-used}

TinyCAD gebruikt de huidige tekeningnaam en wijzigt de bestandsextensie zodat deze overeenkomt met de exportindeling.

Voorbeelden:

- `.net`
- `.scr`
- `.cir`
- `.vhdl`

## Wat u na het exporteren moet controleren
{: #what-to-check-after-export}

Omdat netlijsten tekstbestanden zijn, kunt u ze eenvoudig in een teksteditor bekijken.

Controleer ten minste het volgende:

- componentreferenties zijn aanwezig en uniek
- verwachte netnamen staan in het bestand
- pakket- of footprintwaarden zijn aanwezig waar vereist
- er ontbreken geen onderdelen of verbindingen

Als het resultaat er onjuist uitziet, ligt de oorzaak meestal in de schemagegevens en niet in de exportstap zelf.

## Veelvoorkomende oorzaken van onjuiste netlijsten
{: #common-causes-of-incorrect-netlists}

- er is een tekenlijn gebruikt in plaats van een draad
- een draad eindigt vlak bij een pin, maar is er niet daadwerkelijk op aangesloten
- een component heeft geen referentie
- een vereist attribuut `Package` ontbreekt of is inconsistent
- labels die verbinding moesten maken, komen niet exact overeen

## Verwante pagina's
{: #related-pages}

- [Netlijsteditor](../Netlist-Editor/)
- [Ontwerpregels controleren](../Design-Rules-Check/)
- [SPICE-uitvoer](../SPICE-output/)
