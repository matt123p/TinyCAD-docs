---
layout: default
---
# Symbolen importeren uit KiCad
{: #import-symbols-from-kicad}

Het importeren van symbolen uit een KiCAD-symboolbibliotheek is een nieuwe functie in TinyCAD v4.

## Achtergrondinformatie over KiCad
{: #kicad-background}

[KiCad](https://www.kicad.org/) is een populaire open-source suite voor elektronicaontwerp. De symbooleditor slaat schema-symbolen op in symboolbibliotheekbestanden. In de huidige KiCad-versies gebruiken deze symboolbibliotheken doorgaans de moderne, op S-expressies gebaseerde `.kicad_sym`-indeling.

## Wat TinyCAD kan importeren
{: #what-tinycad-can-import}

TinyCAD importeert momenteel symbolen uit:

- `.kicad_sym`-bestanden

Het bestand moet een KiCad-symboolbibliotheekbestand zijn met een `kicad_symbol_lib`-hoofdelement. In de praktijk betekent dit:

- Ondersteund: moderne KiCad-symboolbibliotheken die zijn opgeslagen als `.kicad_sym`
- Niet ondersteund: verouderde KiCad `.lib`-symboolbibliotheken
- Niet ondersteund: KiCad-footprints, PCB-bestanden, projecten, schema's of andere bestanden die geen symbolen bevatten

## Waar de opdracht in de gebruikersinterface staat
{: #where-the-command-is-in-the-ui}

De importopdracht heet **Import KiCad Symbols**.

Afhankelijk van hoe u TinyCAD gebruikt, vindt u deze op een van de volgende plaatsen:

- Desktop-app (Electron): **File > Import > KiCad Symbols...**
- Browser-/bestandssysteemmodus: het werkbalkmenu **File**, en vervolgens **Import KiCad Symbols**

Selecteer één `.kicad_sym`-bibliotheek en eventuele bijbehorende SPICE-bestanden die deze nodig heeft. TinyCAD leest de bibliotheek en toont het importdialoogvenster voor de huidige tekening of bibliotheekeditor.

## Twee importmodi
{: #two-import-modes}

De import werkt verschillend, afhankelijk van of u een ontwerp of een bibliotheek bewerkt.

### Importeren in een ontwerp
{: #import-into-a-design}

Gebruik dit wanneer u een KiCad-symbool in het huidige schema wilt plaatsen zonder het eerst in een TinyCAD-bibliotheek op te slaan.

Wat er gebeurt:

- TinyCAD opent het dialoogvenster **Import Symbol**.
- U kunt één symbool kiezen uit het geselecteerde `.kicad_sym`-bestand.
- Wanneer u op **Insert** klikt, plaatst TinyCAD dat symbool rechtstreeks in de huidige tekening.
- Het symbool wordt geplaatst op de huidige muispositie.
- Hiermee wordt het symbool **niet** toegevoegd aan een van uw externe `.tclib`-bibliotheken.

Dit is de snelste manier wanneer u het symbool alleen voor het huidige ontwerp nodig hebt.

### Importeren in een bibliotheek
{: #import-into-a-library}

Gebruik dit wanneer u geïmporteerde KiCad-symbolen wilt bewaren als herbruikbare TinyCAD-bibliotheeksymbolen.

Wat er gebeurt:

- U moet eerst een TinyCAD-bibliotheek openen om deze te bewerken.
- TinyCAD opent het dialoogvenster **Import KiCad Symbols**.
- Alle geïmporteerde symbolen zijn vooraf geselecteerd.
- U kunt symbolen aan- of uitvinken, of **Select all** gebruiken.
- Wanneer u op **Import selected** klikt, voegt TinyCAD deze symbolen samen met de huidige TinyCAD-bibliotheek.
- TinyCAD opent automatisch het laatst geïmporteerde symbool in de bibliotheekeditor.
- Vervolgens slaat u de bibliotheek op zoals gebruikelijk.

Dit is de juiste manier als u geïmporteerde symbolen in meerdere tekeningen wilt hergebruiken.

## Stapsgewijs: importeren in een ontwerp
{: #step-by-step-import-into-a-design}

1. Open het schemaontwerp waaraan u wilt werken.
2. Voer **Import KiCad Symbols** uit vanuit het menu File.
3. Kies een KiCad `.kicad_sym`-bestand.
4. Klik in het dialoogvenster **Import Symbol** op het gewenste symbool.
5. Controleer de korte metad regel die voor elk symbool wordt weergegeven:
   - het referentievoorvoegsel, zoals `U?`
   - het aantal onderdelen, voor symbolen met meerdere eenheden
6. Klik op **Insert**.
7. Het symbool wordt op de huidige muispositie in de huidige tekening geplaatst.
8. Pas zo nodig na het importeren de tekst, zichtbaarheid van pinnen of grafische elementen aan.

## Stapsgewijs: importeren in een bibliotheek
{: #step-by-step-import-into-a-library}

1. Open of maak een TinyCAD-bibliotheek om deze te bewerken.
2. Als u de desktop-app gebruikt, is een veelgebruikte werkwijze:
   - open het paneel **Libraries**
   - gebruik **Add** om een bestaande bibliotheek te laden, of **New** om er een te maken
   - open die bibliotheek in de bewerkingsmodus
3. Voer **Import KiCad Symbols** uit.
4. Kies een KiCad `.kicad_sym`-bestand.
5. Laat in het dialoogvenster **Import KiCad Symbols** alle symbolen geselecteerd, of vink de symbolen die u niet wilt uit.
6. Klik op **Import selected**.
7. Controleer de geïmporteerde symbolen in de bibliotheekeditor.
8. Sla de bibliotheek op.

## SPICE-modellen met symbolen importeren
{: #import-spice-models-with-symbols}

TinyCAD leest ondersteunde SPICE-modellen die zijn ingebed in een moderne KiCad-symboolbibliotheek. Selecteer voor modellen die afzonderlijk zijn opgeslagen de modelbestanden samen met het `.kicad_sym`-bestand in het bestandskeuzervenster. Voeg ook alle modelbestanden toe waarnaar wordt verwezen door `.include`.

Als een SPICE-definitie niet kon worden geïmporteerd, toont het dialoogvenster **SPICE model skipped** met de reden. U kunt de symboolafbeelding en -eigenschappen nog steeds importeren. Open de instellingen **SPICE → Custom** van het geïmporteerde symbool om de instantiesjabloon en eventuele modeltekst in **Prologue** te controleren. TinyCAD gebruikt de KiCad-pinconfiguratie en parameteroverschrijvingen om de definitie samen te stellen.

Ondersteunde invoer omvat symbolen met één eenheid en gewone modelkaarten of subcircuits, ideale weerstanden, condensatoren en spoelen, en gelijkspannings- of gelijkstroombronnen. Open en sla een verouderde KiCad-SPICE-definitie eerst op in een recente KiCad-versie. Als u een ander model nodig hebt, gebruikt u de [meegeleverde modelkiezer](../Bundled-SPICE-Models/).

## Ondersteunde symboolfuncties
{: #supported-symbol-features}

TinyCAD importeert momenteel de volgende KiCad-symboolfuncties:

- Symboolnamen, referentievoorvoegsels en beschrijvingen
- Aanvullende symbooleigenschappen als TinyCAD-attributen
- Verborgen of zichtbare status voor algemene velden zoals Value en Reference
- Pinnen, waaronder pinnamen, pinnummers, pinlengte, elektrisch type en verschillende pinvormen
- Symbolen met meerdere eenheden
- Overgeërfde symbolen die gebruikmaken van het `extends`-mechanisme van KiCad
- De Morgan-stijlvarianten, geïmporteerd als een afzonderlijk symbool met ` (De Morgan)` toegevoegd aan de naam
- Eenvoudige grafische elementen in symboollichamen:
  - rechthoeken
  - cirkels
  - polylijnen
  - bogen
  - Bézier-curven
  - tekst
- Eenvoudige lijnstijlen en vulstatussen waarvoor TinyCAD een equivalent heeft

## Wat niet werkt of mogelijk niet exact overeenkomt
{: #what-will-not-work-or-may-not-match-exactly}

De importeur is nuttig, maar is geen volledige conversie-engine van KiCad naar TinyCAD. Hieronder staan de belangrijkste beperkingen die uit de huidige implementatie blijken.

### Beperkingen van bestandsindelingen
{: #file-format-limits}

- Alleen `.kicad_sym`-bestanden worden geaccepteerd.
- Als het bestand leeg of ongeldig is, of geen KiCad-symboolbibliotheek is, mislukt het importeren.

### Beperkingen van afbeeldingen en indeling
{: #graphics-and-layout-limits}

- Alleen de hierboven vermelde grafische basisvormen worden geïmporteerd.
- KiCad-symboolinhoud die niet uit deze ondersteunde basisvormen bestaat, wordt genegeerd.
- Geïmporteerde bibliotheeksymbolen worden verplaatst zodat ze met een marge op de TinyCAD-pagina passen en zo veel mogelijk op het TinyCAD-raster uitgelijnd blijven.
- Sommige geometrie kan er iets anders uitzien omdat KiCad en TinyCAD verschillende interne tekenmodellen gebruiken.
- KiCad-bogen worden benaderd met TinyCAD-curvepunten.

### Beperkingen van tekst en stijl
{: #text-and-styling-limits}

- Het lettertype blijft niet behouden; geïmporteerde tekst gebruikt de lettertype-instellingen van TinyCAD.
- Fijne details van de tekstindeling, zoals de uitlijning, blijven niet volledig behouden.
- Tekstrotatie wordt teruggebracht tot het eenvoudigere oriëntatiemodel van TinyCAD, in plaats van elke willekeurige hoek te behouden.
- De tekstkleur van pinnen blijft niet behouden.

### Verschillen in symboolgedrag
{: #symbol-behavior-differences}

- Bij importeren in een ontwerp wordt het symbool alleen in de huidige tekening geplaatst. Er wordt geen herbruikbaar `.tclib`-bibliotheekitem aangemaakt of bijgewerkt.
- Bij importeren in een bibliotheek worden herbruikbare TinyCAD-bibliotheekitems aangemaakt, maar u moet de bibliotheek daarna nog opslaan.
- Als geïmporteerde symboolnamen overeenkomen met bestaande namen in de bestemmingsbibliotheek, hernoemt TinyCAD de nieuwe items automatisch door een numeriek achtervoegsel toe te voegen.
- Als een KiCad-symbool een De Morgan-variant bevat, importeert TinyCAD deze als een afzonderlijk symboolitem in plaats van als een actieve stijlkeuze.

## Praktisch advies
{: #practical-advice}

- Als u een symbool maar één keer nodig hebt, importeert u het in het ontwerp.
- Als u verwacht het symbool opnieuw te gebruiken, importeert u het in een bibliotheek.
- Begin eerst met een kleine `.kicad_sym`-bibliotheek, zodat u kunt controleren hoe lijntekeningen, tekst en pinplaatsing er in TinyCAD uitzien.
- Controleer na het importeren onderdelen met meerdere eenheden en De Morgan-varianten zorgvuldig.
- Als een symbool er niet goed uitziet, opent u het in de TinyCAD-bibliotheekeditor en past u de tekstplaatsing, lijntekening of attributen handmatig aan.

## Samenvatting
{: #summary}

De KiCad-importfunctie van TinyCAD is gericht op het snel importeren van moderne KiCad-symboolbibliotheken in TinyCAD, met name standaard schema-symbolen die zijn opgebouwd uit pinnen, tekst en eenvoudige grafische basisvormen. De functie werkt het best met `.kicad_sym`-bestanden en is vooral handig wanneer u:

- een symbool rechtstreeks in de huidige tekening wilt plaatsen, of
- geselecteerde KiCad-symbolen wilt overbrengen naar een TinyCAD-bibliotheek om ze opnieuw te gebruiken

Houd er bij geavanceerdere toepassingen rekening mee dat na het importeren nog een korte handmatige opschoonronde nodig kan zijn.

## Gerelateerde pagina's
{: #related-pages}

- [Een symbool bewerken](../Editing-a-Symbol/)
- [Symboolbibliotheken gebruiken](../Using-Symbol-Libraries/)
