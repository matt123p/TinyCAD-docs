---
layout: default
---
# Symbolen
{: #symbols}

<aside class="manual-ai-callout" markdown="1">

[Een symbool genereren met AI](../AI-Assistant/#create-a-symbol-from-a-datasheet)

Vraag de TinyCAD-assistent om een bewerkbaar symbool voor een specifiek onderdeel en pakket te maken en te plaatsen. Upload een gegevensblad of gebruik een ChatGPT-verbinding met webtoegang om de assistent te vragen het gegevensblad van de fabrikant te zoeken. Controleer de pinbezetting voordat u het symbool bedraadt.

</aside>

Symbolen zijn de belangrijkste bouwstenen van een TinyCAD-schema. U plaatst symbolen uit bibliotheken, stelt hun attributen in en verbindt vervolgens hun pinnen om een elektrisch geldig ontwerp te maken.

De bibliotheekkiezer aan de linkerkant biedt drie bronnen: **Standaard (Standard)** voor meegeleverde bibliotheken, **Online** voor zoeken op TinyCAD.net en **Mijn bibliotheken (My Libraries)** voor uw eigen bibliotheekbestanden.

## Een symbool zoeken
{: #find-a-symbol}

### De meegeleverde bibliotheken gebruiken
{: #use-the-bundled-libraries}

Selecteer **Standaard (Standard)** en kies vervolgens een verzameling bij **Een standaardbibliotheek kiezen (Choose a standard library)**. Blader door de onderdelen of typ een naam in **Bibliotheken zoeken... (Search libraries...)** om de geselecteerde verzameling te filteren. U kunt van verzameling wisselen zonder symbolen te verwijderen die al in uw tekening zijn geplaatst.

De [meegeleverde bibliotheken](../Bundled-Libraries/) bevatten gemodelleerde circuitonderdelen en fysieke apparatuur voor netwerk-, embedded-, audio-, laboratorium-, bewegingsregelings- en zonne-energieontwerpen. Ze worden met TinyCAD meegeleverd, zowel in de browser als in de Desktop App; u hebt geen account, afzonderlijke download of bibliotheekimport nodig. Raadpleeg de bibliotheekgids voor de inhoud en het doel van elke verzameling.

### Online zoeken
{: #search-online}

Als de meegeleverde verzamelingen niet bevatten wat u nodig hebt, selecteert u **Online** en voert u een onderdeelnaam of onderdeelnummer in bij **Bibliotheken zoeken... (Search libraries...)**. TinyCAD doorzoekt de symboolverzameling op TinyCAD.net en toont overeenkomende symbolen met voorbeeldafbeeldingen. Voor online zoeken is een internetverbinding vereist.

Selecteer een resultaat om het voorbeeld en de beschrijving te bekijken en sleep de afbeelding vervolgens naar uw tekening. U hoeft niet eerst een afzonderlijke bibliotheek te downloaden. Controleer of de pinnamen en -nummers overeenkomen met het onderdeel en pakket dat u wilt gebruiken.

### Als u het gewenste symbool niet kunt vinden
{: #if-you-cannot-find-the-symbol-you-want}

Gebruik [Aangepaste symboolbibliotheken](../Custom-symbol-libraries/) om een `.tclib`-bibliotheek te maken of een bestaande bibliotheek te openen. Uw bibliotheken zijn beschikbaar via **Mijn bibliotheken (My Libraries)** in de kiezer.

U kunt een nieuw symbool tekenen of een kopie van een geschikt bestaand symbool aanpassen; zie [Een symbool bewerken](../Editing-a-Symbol/) voor informatie over de grafische elementen, pinnen en eigenschappen. U kunt ook [symbolen uit KiCad importeren](../Importing-Symbols-from-KiCAD/) in een aangepaste bibliotheek. Meegeleverde bibliotheken zijn alleen-lezen, dus bewaar uw eigen definities in een aangepaste bibliotheek.

## Het gekozen symbool plaatsen
{: #place-the-chosen-symbol}

1. Kies **Standaard (Standard)**, **Online** of **Mijn bibliotheken (My Libraries)** en blader of zoek vervolgens in die bron.
2. Selecteer een resultaat om het grotere voorbeeld en de beschrijving te bekijken.
3. Sleep de afbeelding van het symbool vanuit de lijst of het voorbeeld naar de tekening en plaats deze vervolgens op het raster.
4. Druk op **Escape** of klik met de rechtermuisknop wanneer u klaar bent met het plaatsen van kopieën.

De onderstaande video laat zien hoe u een symbool zoekt en plaatst. Zie [Symboolbibliotheken gebruiken](../Using-Symbol-Libraries/) voor meer informatie over het doorzoeken en beheren van de kiezer.

{% include video-player.html
	src="/v4/Images/video/Video 6.mp4"
	width=1280
	height=822
	caption="Videohandleiding over het zoeken en plaatsen van een symbool."
%}



## Oriëntatie tijdens het plaatsen
{: #orientation-while-placing}

Stel tijdens het plaatsen van een symbool de oriëntatie in met de knoppen voor draaien en spiegelen op de werkbalk.

<img src="/v4/Images/media/image5.png" alt="Rotate and flip controls used to change symbol orientation" />


## Symbooltekst bewerken en verplaatsen
{: #editing-and-moving-symbol-text}

Na plaatsing kunt u het hele symbool verplaatsen door het te slepen.

U kunt tekstvelden van het symbool (bijvoorbeeld waarde/naam/referentie) ook afzonderlijk verplaatsen door het symbool te selecteren en elk veld naar een betere locatie te slepen.

U kunt de tekst bewerken door erop te klikken.

{% include video-player.html
	src="/v4/Images/video/Video 1.mp4"
	width=284
	height=248
	caption="Videohandleiding over het bewerken en verplaatsen van symbooltekst."
%}

## Symboolattributen in een schema
{: #symbol-attributes-in-a-schematic}

Geplaatste symbolen bevatten doorgaans de volgende belangrijke attributen:

- **Naam/waarde (Name/Value)**: wat het onderdeel is (bijvoorbeeld `10k`, `100nF`, apparaattype)
- **Referentie (Reference)**: unieke aanduiding in het blad/project (bijvoorbeeld `R1`, `U3`)
- **Pakket (Package)** (optioneel): aanduiding van de footprint/het pakket die wordt gebruikt bij verdere export

Referentievelden moeten uniek blijven. TinyCAD-hulpmiddelen kunnen zo nodig helpen om referenties automatisch te genereren of opnieuw te annoteren.

Gebruik **Attribuut toevoegen (Add Attribute)** in **Symboleigenschappen (Symbol Properties)** om inkoopvelden toe te voegen, zoals **Inkoopnotities (Purchasing Notes)** en **Onderdeelnummer fabrikant (Manufacturer Part Number)**. De [stuklijstgids](../Bill-Of-Materials/#add-purchasing-information-to-a-symbol) legt uit welke velden beschikbaar zijn en hoe u deze in de uitvoer opneemt.

## Het lettertype en de grootte van symboolattributen wijzigen
{: #change-the-font-and-size-of-symbol-attributes}

Selecteer een of meer symbolen en open **Tekengrootte (Text Size)** in **Symboleigenschappen (Symbol Properties)**. Stel het lettertype of de grootte in voor een zichtbaar attribuut, zoals **Ref**, **Naam (Name)** of een aangepast attribuut. **Opnieuw instellen (Reset)** herstelt de standaardinstelling van de tekening. Als u het lettertype of de grootte wijzigt, blijven de tekstwaarde en positie behouden.

Kies **Standaardwaarden (Defaults)** op hetzelfde tabblad om de standaardinstellingen voor lettertype en grootte voor alle bladen in de tekening in te stellen. Bestaande en nieuw geplaatste symbolen nemen deze instellingen over, tenzij ze een individuele instelling hebben.

## Verwante pagina's
{: #related-pages}

- [Draden](../Wires/)
- [Labels](../Labels/)
- [Niet-verbonden pinnen](../No-Connects/)
- [Een symbool bewerken](../Editing-a-Symbol/)

- Terug naar [Tekenen](../User-guide/)
- Terug naar [Inhoud van v4](../CONTENTS/)
