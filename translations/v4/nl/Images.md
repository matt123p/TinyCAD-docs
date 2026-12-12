---
layout: default
---
# Logo's en afbeeldingen toevoegen
{: #add-logos-and-images}

Voeg afbeeldingen aan een tekening toe voor logo's, referentieafbeeldingen of gescande diagrammen. U kunt een afbeelding vanaf het klembord plakken of een bestand selecteren via **Bestand → Importeren → Afbeelding…** in zowel TinyCAD Desktop als de browserapp.

Afbeeldingen zijn illustraties op het blad. Ze maken geen componenten, pinnen of elektrische verbindingen aan. Als u een circuitafbeelding wilt omzetten in bewerkbare symbolen en draden, gebruikt u in plaats daarvan de [AI-assistent](../AI-Assistant/) van Desktop.

## Kopiëren en plakken
{: #copy-and-paste}

1. Kopieer in een andere toepassing de afbeelding zelf, en niet de bestandsnaam of een koppeling. Gebruik bijvoorbeeld **Afbeelding kopiëren** in een browser of kopieer een selectie in een afbeeldingseditor.
2. Ga terug naar TinyCAD en klik op het tekengebied, zodat u geen tekstveld bewerkt.
3. Druk op **Ctrl+V** (**Cmd+V** op macOS).
4. Selecteer de geplakte afbeelding en sleep deze naar de gewenste positie.

Afbeeldingen op het klembord in PNG- of JPEG-indeling worden ondersteund. Als een afbeelding niet kan worden geplakt, slaat u deze op als bestand en gebruikt u Importeren. U kunt ook afbeeldingen kopiëren en plakken die al in een TinyCAD-tekening zijn geplaatst.

## Importeren vanuit een bestand
{: #import-from-a-file}

1. Open **Bestand → Importeren → Afbeelding…**. Open in de browserapp het menu **Bestand** met het documentpictogram op de werkbalk.
2. Selecteer een afbeeldingsbestand en bevestig de bestandskiezer.
3. De afbeelding verschijnt op het huidige blad. Selecteer deze om haar te verplaatsen, vergroten of verkleinen, of bij te snijden.

PNG- en JPEG-bestanden worden rechtstreeks ingesloten. Andere indelingen die de browser kan decoderen, zoals GIF, WebP, BMP en SVG, worden naar PNG geconverteerd. Geïmporteerde afbeeldingen zijn stilstaande beelden; animatie blijft niet behouden. Ondersteuning voor indelingen is afhankelijk van de browser, of van de browserengine die bij TinyCAD Desktop is inbegrepen. Een onleesbaar of niet-ondersteund bestand geeft een foutmelding.

U kunt ook een PNG- of JPEG-bestand naar de tekening slepen om het op de loslaatpositie te plaatsen.

## Verplaatsen en vergroten of verkleinen
{: #move-and-resize}

Klik op een afbeelding om deze te selecteren. Sleep de afbeelding zelf om haar te verplaatsen, of sleep een hoek- of randgreep om haar groter of kleiner te maken.

De eigenschappenbalk onderaan toont een sectie **Afbeelding** wanneer een afbeelding is geselecteerd. Schakel **Vaste beeldverhouding** in om tijdens het vergroten of verkleinen de huidige breedte-hoogteverhouding te behouden. Schakel deze optie uit om de breedte en hoogte onafhankelijk van elkaar aan te passen. Door de afbeelding te verplaatsen, verandert de beeldverhouding niet.

**Beeldverhouding herstellen** herstelt de oorspronkelijke verhoudingen van de zichtbare afbeelding, rekening houdend met eventuele uitsnijding. De huidige breedte en positie linksboven blijven behouden; de hoogte wordt aangepast. Het selectievakje Vaste beeldverhouding behoudt de huidige instelling. U kunt het herstellen ongedaan maken.

## Randen bijsnijden
{: #clip-the-edges}

Gebruik **Links bijsnijden (px)**, **Rechts bijsnijden (px)**, **Boven bijsnijden (px)** en **Onder bijsnijden (px)** in de eigenschappen van de afbeelding om ongewenste randen of delen van een afbeelding te verbergen.

- Waarden zijn gehele pixels, gemeten in de oorspronkelijke afbeelding, onafhankelijk van de weergegeven grootte of het tekenraster.
- Als u bijvoorbeeld **Links bijsnijden (px)** instelt op **20**, worden de meest linkse 20 pixels van de bronafbeelding verborgen.
- Bij het bijsnijden behouden de overige pixels hun bestaande schaal en positie; de zichtbare grens schuift naar binnen in plaats van de afbeelding uit te rekken.
- In elke richting moet minstens één pixel overblijven. De besturingselementen beperken elke rand dienovereenkomstig.
- Stel een rand weer in op **0** om deze te herstellen. Bij het bijsnijden worden geen pixels uit het ingesloten origineel verwijderd.

**Ongedaan maken** en **Opnieuw** zijn van toepassing op het invoegen van afbeeldingen en wijzigingen van eigenschappen, evenals op verplaatsen en vergroten of verkleinen.

## Opslaan en uitvoer
{: #saving-and-output}

Afbeeldingen worden in het tekeningbestand ingesloten, zodat het oorspronkelijke bestand niet op de importlocatie hoeft te blijven staan. Sla de tekening op de gebruikelijke manier op om de afbeeldingen, instellingen voor vaste beeldverhouding en bijsnijdinstellingen te behouden. Deze instellingen blijven behouden wanneer u de tekening opnieuw opent en ook in gecomprimeerde `.dzn`-tekeningen.

Bijsnijden geldt per geplaatste afbeelding, zodat afzonderlijke kopieën verschillende delen van dezelfde afbeelding kunnen tonen. De zichtbare afbeelding wordt opgenomen in de afdruk, PDF- en SVG-uitvoer.
