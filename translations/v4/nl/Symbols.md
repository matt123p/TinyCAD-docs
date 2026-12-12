---
layout: default
---
# Componenten zoeken en plaatsen
{: #find-and-place-components}

Symbolen vormen de bouwstenen van een TinyCAD-schema. Je plaatst symbolen uit bibliotheken, stelt hun attributen in en verbindt vervolgens hun pinnen om een elektrisch geldig ontwerp te maken.

De bibliotheekkiezer aan de linkerkant biedt drie bronnen: **Standaard** voor meegeleverde bibliotheken, **Online** voor zoeken op TinyCAD.net en **Mijn bibliotheken** voor je eigen bibliotheekbestanden.

## Een symbool zoeken
{: #find-a-symbol}

### De meegeleverde bibliotheken gebruiken
{: #use-the-bundled-libraries}

Selecteer **Standaard** en kies vervolgens een verzameling bij **Een standaardbibliotheek kiezen**. Blader door de componenten of typ een naam in **Bibliotheken doorzoeken...** om de geselecteerde verzameling te filteren. Je kunt van verzameling wisselen zonder symbolen te verwijderen die al in je tekening zijn geplaatst.

De [meegeleverde bibliotheken](../Bundled-Libraries/) bevatten zowel gemodelleerde circuitcomponenten als fysieke apparatuur voor netwerk-, embedded-, audio-, laboratorium-, bewegingsbesturings- en zonne-energieontwerpen. Ze worden met TinyCAD meegeleverd, zowel in de browser als in de Desktop-app; je hebt geen account, aparte download of bibliotheekimport nodig. Raadpleeg de bibliotheekhandleiding voor de inhoud en het doel van elke verzameling.

### Online zoeken
{: #search-online}

Als de meegeleverde verzamelingen niet bevatten wat je nodig hebt, selecteer je **Online** en voer je een componentnaam of onderdeelnummer in bij **Bibliotheken doorzoeken...**. TinyCAD doorzoekt de symboolverzameling van TinyCAD.net en toont overeenkomende symbolen met voorbeelden van de illustraties. Voor online zoeken is een internetverbinding vereist.

Selecteer een resultaat om het voorbeeld en de beschrijving te bekijken en sleep de illustratie vervolgens naar je tekening. Je hoeft niet eerst een aparte bibliotheek te downloaden. Controleer of de pinnamen en -nummers overeenkomen met de component en behuizing die je wilt gebruiken.

### Als je het gewenste symbool niet kunt vinden
{: #if-you-cannot-find-the-symbol-you-want}

<aside class="manual-ai-callout" markdown="1">

**AI-assistent · TinyCAD Desktop**

**Een componentsymbool genereren**

Voeg het gegevensblad toe en vermeld de exacte behuizing. Vraag de assistent het symbool te tekenen en de pinnen te labelen; controleer daarna de pinout voordat je de bedrading aanlegt.

[De AI-assistent verbinden](../AI-Setup/)
[Een symbool maken op basis van een gegevensblad](../AI-Tasks/#create-a-symbol-from-a-datasheet)

</aside>

Gebruik [Aangepaste symboolbibliotheken](../Custom-symbol-libraries/) om een `.tclib`-bibliotheek te maken of een bestaande te openen. Je bibliotheken zijn beschikbaar via **Mijn bibliotheken** in de kiezer.

Je kunt een nieuw symbool tekenen of een kopie van een geschikt bestaand symbool aanpassen; zie [Een symbool bewerken](../Editing-a-Symbol/) voor informatie over de grafische elementen, pinnen en eigenschappen. Je kunt ook [symbolen uit KiCad importeren](../Importing-Symbols-from-KiCAD/) in een aangepaste bibliotheek. Meegeleverde bibliotheken zijn alleen-lezen, dus bewaar je eigen definities in een aangepaste bibliotheek.

## Het gekozen symbool plaatsen
{: #place-the-chosen-symbol}

1. Kies **Standaard**, **Online** of **Mijn bibliotheken** en blader of zoek vervolgens in die bron.
2. Selecteer een resultaat om het grotere voorbeeld en de beschrijving te bekijken.
3. Sleep de illustratie van het symbool vanuit de lijst of het voorbeeld naar de tekening en plaats deze vervolgens op het raster.
4. Druk op **Escape** of klik met de rechtermuisknop wanneer je klaar bent met het plaatsen van kopieën.

De onderstaande video laat zien hoe je een symbool zoekt en plaatst. Zie [Symboolbibliotheken gebruiken](../Using-Symbol-Libraries/) voor meer informatie over het bladeren door de kiezer en het beheren ervan.

{% include video-player.html
	src="/v4/Images/video/Video 6.mp4"
	width=1280
	height=822
	caption="Video-uitleg over het zoeken en plaatsen van een symbool."
%}

## Oriëntatie tijdens het plaatsen
{: #orientation-while-placing}

Stel tijdens het plaatsen van een symbool de oriëntatie in met de knoppen voor draaien en spiegelen op de werkbalk.

<img src="/v4/Images/media/image5.png" alt="Rotate and flip controls used to change symbol orientation" />

## Symbooltekst bewerken en verplaatsen
{: #editing-and-moving-symbol-text}

[Een geplaatst component bewerken](../Component-properties/) om velden afzonderlijk te verplaatsen.

## Symboolattributen in een schema
{: #symbol-attributes-in-a-schematic}

[Waarden, referenties en behuizingsinformatie instellen](../Component-properties/#symbol-attributes-in-a-schematic) voordat je een onderdelenlijst genereert.

## Lettertype en grootte van symboolattributen wijzigen
{: #change-the-font-and-size-of-symbol-attributes}

[Afzonderlijke tekstgroottes of standaardwaarden wijzigen](../Component-properties/#change-the-font-and-size-of-symbol-attributes).

## Gerelateerde pagina's
{: #related-pages}

- [Draden](../Wires/)
- [Labels](../Labels/)
- [Niet verbonden](../No-Connects/)
- [Een symbool bewerken](../Editing-a-Symbol/)
