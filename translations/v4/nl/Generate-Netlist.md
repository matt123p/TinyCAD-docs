---
layout: default
---
# Netlijst genereren
{: #generate-netlist}

TinyCAD kan een netlijstbestand genereren voor gebruik bij PCB-ontwerp en in andere vervolghulpmiddelen.

Een netlijst is een tekstbeschrijving van twee belangrijke zaken:

- welke componentinstanties in het ontwerp staan
- welke pinnen op elk net met elkaar zijn verbonden

TinyCAD leest de elektrische verbindingen in het schema uit uw tekening en schrijft die informatie weg in de uitvoerindeling die u kiest.

## Waarvoor een gegenereerde netlijst dient
{: #what-a-generated-netlist-is-for}

De gegenereerde netlijst wordt vooral gebruikt om een voltooid schema over te brengen naar een ander hulpmiddel, met name een PCB-ontwerpprogramma.

Typische toepassingen zijn:

- het circuit importeren in een PCB-hulpmiddel
- controleren of de PCB-verbindingen overeenkomen met het schema
- componentreferenties en netnamen in een indeling met platte tekst bekijken

TinyCAD ontwerpt de PCB niet voor u. Het exporteert de verbindingsgegevens zodat een ander hulpmiddel deze kan gebruiken.

## Voordat u de netlijst genereert
{: #before-generating-the-netlist}

Het exporteren van een netlijst vereist dat de elektrische verbindingen in het schema zijn aangelegd op de manier die TinyCAD verwacht. Het is raadzaam eerst [Ontwerpregels controleren (Design Rules Check)](../Design-Rules-Check/) uit te voeren.

## Het kenmerk `Package`
{: #the-package-attribute}

Voor PCB-export vereisen veel doelhulpmiddelen dat elke component een footprint- of pakketnaam heeft.

In TinyCAD wordt dit doorgaans opgeslagen als een symboolkenmerk met de naam `Package`.

Wanneer de netlijst wordt geëxporteerd, schrijft TinyCAD dat kenmerk naar de uitvoer, zodat het PCB-programma het schema-symbool aan de juiste footprint kan koppelen.

Hetzelfde symbool kan op verschillende plaatsen in een ontwerp verschillende pakketwaarden gebruiken. Controleer daarom het kenmerk van de geplaatste component en niet alleen de standaardwaarde in de bibliotheek.

## De netlijst genereren
{: #how-to-generate-the-netlist}

1. Open het ontwerp dat u wilt exporteren.
2. Kies **Extra → Netlijst genereren (Generate Netlist)** in Desktop of **Bestand → Genereren → Netlijst genereren (Generate Netlist)** op de browserwerkbalk.
3. Kies de uitvoerindeling die uw doelhulpmiddel vereist.
4. Gebruik **Opslaan als (Save As)** om de bestandsnaam en bestemming te kiezen in Desktop, Workspace of verbonden cloudopslag. Kies in de browsermodus voor lokale bestanden **Downloaden (Download)**.


## Indelingen in het dialoogvenster Netlijst genereren
{: #formats-in-the-generate-netlist-dialog}

Het dialoogvenster biedt momenteel de volgende indelingen:

- `PADS-PCB`
- `PADS-PCB-WITH-VALUE`
- `Eagle SCR`
- `Protel`
- `gEDA PCB`

## Betekenis van de indelingen
{: #what-the-formats-mean}

### PADS-PCB
{: #pads-pcb}

Maakt een netlijstbestand in PADS-indeling.

### PADS-PCB-WITH-VALUE
{: #pads-pcb-with-value}

Maakt een netlijstbestand in PADS-indeling en neemt ook de componentwaarde op, indien beschikbaar.

### Eagle SCR
{: #eagle-scr}

Maakt een Eagle-scriptbestand.

### Protel
{: #protel}

Maakt een netlijstbestand in Protel-indeling.

### gEDA PCB
{: #geda-pcb}

Maakt een gEDA PCB-netlijstbestand.

## SPICE en VHDL
{: #spice-and-vhdl}

SPICE- en VHDL-export worden afzonderlijk afgehandeld, los van het hoofdvenster `Generate Netlist`.

Gebruik de volgende opdrachten als u deze uitvoer nodig hebt:

- `Generate Spice NetList`
- `Create VHDL File`

Deze opdrachten genereren eerst de netgegevens, maar gebruiken hun eigen specifieke exportfuncties.

## Welke bestandsnaam wordt gebruikt
{: #what-file-name-is-used}

TinyCAD gebruikt de naam van de huidige tekening en wijzigt de bestandsextensie zodat deze overeenkomt met de exportindeling.

Voorbeelden:

- `.net`
- `.scr`
- `.cir`
- `.vhdl`


## Wat u na het exporteren moet controleren
{: #what-to-check-after-export}

Omdat netlijsten tekstbestanden zijn, kunt u ze gemakkelijk bekijken in een teksteditor.

Controleer ten minste de volgende punten:

- componentreferenties zijn aanwezig en uniek
- de verwachte netnamen staan in het bestand
- pakket- of footprintwaarden zijn aanwezig waar nodig
- er ontbreken geen onderdelen of verbindingen die er wel horen te zijn

Als het resultaat er verkeerd uitziet, ligt de oorzaak meestal in de schemagegevens en niet in de exportstap zelf.

## Veelvoorkomende oorzaken van onjuiste netlijsten
{: #common-causes-of-incorrect-netlists}

- er is een gewone tekenlijn gebruikt in plaats van een draad
- een draad eindigt vlak bij een pin, maar is er niet daadwerkelijk op aangesloten
- een component heeft geen referentie
- een vereist kenmerk `Package` ontbreekt of is niet consistent
- labels die met elkaar verbonden moesten worden, komen niet exact overeen

## Verwante pagina's
{: #related-pages}

- [Netlijsteditor](../Netlist-Editor/)
- [Ontwerpregels controleren](../Design-Rules-Check/)
- [SPICE-uitvoer](../SPICE-output/)

- Terug naar [Geavanceerd](../Advanced/)
- Terug naar [v4-inhoudsopgave](../CONTENTS/)
