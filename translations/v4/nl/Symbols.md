---
layout: default
---

# Symbolen
{: #symbols}

Symbolen vormen de belangrijkste bouwstenen van een TinyCAD-schema. Je plaatst symbolen uit bibliotheken, stelt hun kenmerken in en verbindt vervolgens hun pinnen met draden om een elektrisch geldig ontwerp te maken.

De bibliotheekkiezer links biedt drie bronnen: **Standaard** voor meegeleverde bibliotheken, **Online** voor zoeken op TinyCAD.net en **Mijn bibliotheken** voor je eigen bibliotheekbestanden.

De [AI-assistent](../AI-Assistant/) kan ook een symbool in een gegevensblad vinden of maken en het rechtstreeks in de tekening plaatsen. Open een aangepaste bibliotheek om deze te bewerken wanneer je herbruikbare bibliotheekcomponenten wilt laten maken.

## Een symbool zoeken
{: #find-a-symbol}

### De meegeleverde bibliotheken gebruiken
{: #use-the-bundled-libraries}

Selecteer **Standaard** en kies vervolgens een verzameling bij **Een standaardbibliotheek kiezen**. Blader door de componenten of typ een naam in **Bibliotheken doorzoeken...** om de geselecteerde verzameling te filteren. Je kunt van verzameling wisselen zonder symbolen te verwijderen die al in je tekening staan.

De [meegeleverde bibliotheken](../Bundled-Libraries/) bevatten zowel gemodelleerde circuitcomponenten als fysieke apparatuur voor netwerk-, embedded-, audio-, laboratorium-, bewegingsregelings- en zonnepaneelontwerpen. Ze worden meegeleverd met TinyCAD, zowel in de browser als in de Desktop App; je hebt geen account, afzonderlijke download of bibliotheekimport nodig. Raadpleeg de bibliotheekgids voor de inhoud en het doel van elke verzameling.

### Online zoeken
{: #search-online}

Als de meegeleverde verzamelingen niet bevatten wat je nodig hebt, selecteer je **Online** en voer je een componentnaam of onderdeelnummer in bij **Bibliotheken doorzoeken...**. TinyCAD doorzoekt de symboolverzameling van TinyCAD.net en toont overeenkomende symbolen met voorbeelden van de illustraties. Voor online zoeken is een internetverbinding nodig.

Selecteer een resultaat om het voorbeeld en de beschrijving te bekijken en sleep de illustratie vervolgens naar je tekening. Je hoeft niet eerst een afzonderlijke bibliotheek te downloaden. Controleer of de pinnamen en -nummers overeenkomen met de component en behuizing die je wilt gebruiken.

### Als je het gewenste symbool niet kunt vinden
{: #if-you-cannot-find-the-symbol-you-want}

Gebruik [Aangepaste symboolbibliotheken](../Custom-symbol-libraries/) om een `.tclib`-bibliotheek te maken of een bestaande bibliotheek te openen. Je bibliotheken zijn beschikbaar via **Mijn bibliotheken** in de kiezer.

Je kunt een nieuw symbool tekenen of een kopie van een geschikt bestaand symbool aanpassen; zie [Een symbool bewerken](../Editing-a-Symbol/) voor informatie over de grafische elementen, pinnen en eigenschappen. Je kunt ook [symbolen uit KiCad importeren](../Importing-Symbols-from-KiCAD/) in een aangepaste bibliotheek. Meegeleverde bibliotheken zijn alleen-lezen, dus bewaar je eigen definities in een aangepaste bibliotheek.

## Het gekozen symbool plaatsen
{: #place-the-chosen-symbol}

1. Kies **Standaard**, **Online** of **Mijn bibliotheken** en blader of zoek vervolgens in die bron.
2. Selecteer een resultaat om het grotere voorbeeld en de beschrijving te bekijken.
3. Sleep de illustratie van het symbool vanuit de lijst of het voorbeeld naar de tekening en plaats het vervolgens op het raster.
4. Druk op **Escape** of klik met de rechtermuisknop wanneer je klaar bent met het plaatsen van kopieën.

De video hieronder laat zien hoe je een symbool zoekt en plaatst. Zie [Symboolbibliotheken gebruiken](../Using-Symbol-Libraries/) voor meer informatie over bladeren door de kiezer en het beheren ervan.

{% include video-player.html
	src="/v4/Images/video/Video 6.mp4"
	width=1280
	height=822
	caption="Videohandleiding waarin wordt getoond hoe je een symbool zoekt en plaatst."
%}



## Oriëntatie tijdens het plaatsen
{: #orientation-while-placing}

Stel bij het plaatsen van een symbool de oriëntatie in met de draai- en spiegelknoppen op de werkbalk.

<img src="/v4/Images/media/image5.png" alt="Rotate and flip controls used to change symbol orientation" />


## Symbooltekst bewerken en verplaatsen
{: #editing-and-moving-symbol-text}

Na het plaatsen kun je het hele symbool verplaatsen door het te verslepen.

Je kunt tekstvelden van een symbool (bijvoorbeeld waarde/naam/referentie) ook afzonderlijk verplaatsen door het symbool te selecteren en elk veld naar een betere plek te slepen.

Je kunt de tekst bewerken door erop te klikken.

{% include video-player.html
	src="/v4/Images/video/Video 1.mp4"
	width=284
	height=248
	caption="Videohandleiding waarin wordt getoond hoe je symbooltekst bewerkt en verplaatst."
%}

## Symboolkenmerken in een schema
{: #symbol-attributes-in-a-schematic}

Geplaatste symbolen bevatten meestal de volgende belangrijke kenmerken:

- **Naam/waarde**: wat het onderdeel is (bijvoorbeeld `10k`, `100nF`, apparaattype)
- **Referentie**: unieke aanduiding in het blad/project (bijvoorbeeld `R1`, `U3`)
- **Behuizing** (optioneel): identificatie van de footprint/behuizing die wordt gebruikt bij latere exportstappen

Referentievelden moeten uniek blijven. TinyCAD-hulpmiddelen kunnen indien nodig helpen bij het automatisch genereren of opnieuw annoteren van referenties.

Je kunt naar behoefte extra kenmerken toevoegen voor projectmetadata, PCB-processen of simulatiemetadata.

## Het lettertype en de grootte van symboolkenmerken wijzigen
{: #change-the-font-and-size-of-symbol-attributes}

1. Selecteer een geplaatst symbool en open **Text Size** in het paneel **Symbol Properties** onderaan de editor.
2. Kies voor elk kenmerk dat je wilt opmaken een **Font** of pas de **Size** aan. Het tabblad bevat alleen kenmerken die op het schema worden weergegeven. Vink eerst het vakje **Show** aan in de eigenschappenlijst om een verborgen kenmerk op te nemen.
3. Selecteer **Reset** in de rij van een kenmerk om zowel het standaardlettertype als de standaardgrootte van de tekening voor dat kenmerk te herstellen.

Wijzigingen worden tijdens het bewerken toegepast en behouden de tekst en positie van het kenmerk. Als je meerdere symbolen tegelijk wilt opmaken, selecteer je ze samen en open je **Text Size**. **Mixed** geeft aan dat de instellingen verschillen. Als je een rij bewerkt, wordt de wijziging toegepast op overeenkomende zichtbare kenmerken van de geselecteerde symbolen.

![Tabblad Text Size voor een geselecteerde transistor, waarbij Ref is ingesteld op grootte 18 en Name de standaardwaarde 12 van de tekening overneemt](../Images/symbol-attribute-fonts/symbol-text-size.png)

### Standaardinstellingen voor de tekening instellen
{: #set-defaults-for-the-drawing}

1. Selecteer **Defaults** naast de tabbladen **Text Size**, of kies **Settings → Default Symbol Attribute Fonts**.
2. Stel voor elk kenmerk dat je wilt wijzigen het **Font** en de **Size** in. Het dialoogvenster toont kenmerken die op ten minste één blad zichtbaar zijn.
3. Selecteer **OK** om de wijzigingen op alle bladen toe te passen.

Bestaande en nieuw geplaatste symbolen nemen deze instellingen over. Als je op een symbool alleen het lettertype of alleen de grootte overschrijft, neemt het symbool de andere instelling nog steeds over. Standaardinstellingen en overschrijvingen worden samen met de tekening opgeslagen.

![Dialoogvenster Default Symbol Attribute Fonts met grootte 14 voor Ref en grootte 12 voor Name](../Images/symbol-attribute-fonts/symbol-font-defaults.png)

## Verwante pagina's
{: #related-pages}

- [Draden](../Wires/)
- [Labels](../Labels/)
- [Geen verbindingen](../No-Connects/)
- [Een symbool bewerken](../Editing-a-Symbol/)

- Terug naar [Tekenen](../User-guide/)
- Terug naar [Inhoud v4](../CONTENTS/)
