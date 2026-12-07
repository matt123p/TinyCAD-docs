---
layout: default
---
# Een symbool bewerken
{: #editing-a-symbol}

<aside class="manual-ai-callout" markdown="1">

[Begin een symbool met AI](../AI-Assistant/#create-a-symbol-from-a-datasheet)

Vraag de TinyCAD-assistent om een bewerkbaar symbool voor uw onderdeel en behuizing te maken. Voeg een gegevensblad toe of vraag de assistent er een te vinden via een ChatGPT-verbinding met webtoegang. Gebruik vervolgens de hulpmiddelen op deze pagina om het symbool te verfijnen.

</aside>

## Hoe symbolen werken in TinyCAD
{: #how-symbols-work-in-tinycad}

Symbolen worden gemaakt met normale objecten op de werkbalk. Ze mogen
alle onderstaande objecten bevatten, behalve andere symbolen.

Als het symbool objecten met speciale functies bevat (zoals een voedingsobject
of een draad), worden die objecten behandeld alsof het annotaties zijn.

Al hun speciale functies gaan verloren wanneer ze in een symbool worden gebruikt. Alleen **pinnen** definiëren
elektrische verbindingspunten.

Samenvatting:
- een symbool is een herbruikbare afbeelding met attributen
- elektrische connectiviteit wordt gedefinieerd door **pinnen**
- en symbolen worden opgeslagen in **bibliotheken** (`.tclib`)

## Voordat u begint
{: #before-you-start}

Op deze pagina wordt ervan uitgegaan dat u al een bibliotheek hebt geopend om te bewerken. De stappen voor
het openen of maken van een bibliotheek zijn afhankelijk van of u TinyCAD Web of
de desktopapplicatie gebruikt. Begin daarom met [Aangepaste symboolbibliotheken](../Custom-symbol-libraries/).

Als u symbolen wilt bekijken en plaatsen in plaats van bewerken, raadpleegt u [Symboolbibliotheken gebruiken](../Using-Symbol-Libraries/).

## Het symbool openen of maken
{: #open-or-create-the-symbol}

1. Open de bibliotheek.
2. Klik op een symbool in de symbolenlijst van de bibliotheek om het te bewerken.
3. Klik op de knop `+` in de symbolenlijst om een nieuw symbool te maken.
4. Het geselecteerde of nieuwe symbool wordt geladen op het editorcanvas.

Vervolgens kunt u de afbeeldingen, pinnen en symboolattributen aanpassen.

{% include video-player.html
	src="/v4/Images/video/Video 12.mp4"
	width=1532
	height=978
	caption="Videohandleiding over het bewerken van een bibliotheek."
%}


## De vorm van het symbool tekenen (afbeeldingen)
{: #drawing-the-symbol-shape-graphics}

Gebruik de standaardtekengereedschappen om de omtrek van het symbool te maken:

- lijnen/polylijnen voor randen van de behuizing,
- rechthoeken/ellipsen/bogen voor gangbare behuizingsomtrekken,
- tekst voor optionele interne markeringen.

Zorg dat het symbool leesbaar blijft bij de normale zoomfactor van het schema. Eenvoudige vormen werken meestal
beter dan zeer decoratieve illustraties.

## Pinnen toevoegen
{: #adding-pins}

Pinnen zijn het enige elektrisch actieve onderdeel van een symbool.

Stel voor elke pin het volgende in:

- **Pinnummer** (vereist en uniek binnen een onderdeel),
- **Pinnaam** (optioneel, maar sterk aanbevolen),
- **Elektrisch type** (vereist voor nauwkeurige DRC),
- **Pinstijl/-vorm** (visuele stijl),
- **Zichtbaarheid** voor pinnaam/-nummertekst, waar nodig.

Plaats pinnen zorgvuldig op het raster, zodat bedrading in het schema eenvoudig is.

{% include video-player.html
	src="/v4/Images/video/Video 13.mp4"
	width=1532
	height=978
	caption="Videohandleiding over het toevoegen van pinnen."
%}


## Het pinnenpaneel
{: #pin-panel}

U kunt pinnen bewerken in het paneel **Pin** in het gebied van het **onderste paneel**.

De bewerkingen in het pinnenpaneel worden **direct toegepast**: elke veldwijziging verstuurt onmiddellijk
een actie om de pin bij te werken (er is geen aparte stap OK/Toepassen).

Onderdelen van het pinnenpaneel:

1. **Naam**
	- Selectievakje Weergeven (`show_name`)
	- Tekstveld Naam (`name`)
	- Selectievakje Centreren op pin (`centre_name`)
2. **Nummer**
	- Selectievakje Weergeven (`show_number`)
	- Tekstveld Nummer (`number`)
	- Numeriek veld Verschuiving (`number_pos`)
3. **Type**
	- Vervolgkeuzelijst Vorm (`which`)
	- Vervolgkeuzelijst Elektrisch (`elec`)
	- Numeriek veld Lengte (`length`, UI-bereik 5..50)

Opmerkingen:

- Vorm bepaalt het uiterlijk van het symbool en bepaalde speciale visuele gedragingen.
- De vorm `Cross` en het elektrische type `Not Connected` tekenen beide een kruismarkering.
- De vormstijlen `Power` en `Hidden` worden weergegeven met de kleur voor verborgen pinnen.

## Elektrische pintypen en DRC-gedrag
{: #pin-electrical-types-and-drc-behavior}

Het juiste elektrische type selecteren is essentieel. DRC gebruikt deze typen om
verbindingsfouten op te sporen.

Huidige waarden in de TinyCAD v4-broncode (`elec`):

- `0` Ingang
- `1` Uitgang
- `2` Tristate
- `3` Open collector
- `4` Passief
- `5` Ingang/uitgang
- `6` Niet aangesloten
- `7` Vrij
- `8` Niet opgegeven
- `9` Voedingsingang
- `10` Voedingsuitgang
- `11` Open emitter

Algemene richtlijnen:

- Stel echte aangestuurde signalen in als **Uitgang**.
- Stel signalen die alleen ontvangen worden in als **Ingang**.
- Gebruik **Voedingsingang/Voedingsuitgang** wanneer de betekenis van voedingsaansturing van belang is voor DRC.
- Gebruik **Niet aangesloten** alleen voor pinnen die opzettelijk niet zijn aangesloten.
- Gebruik **Vrij**/**Niet opgegeven** voorzichtig en consequent binnen een bibliotheek.

Praktische gevolgen voor DRC:

- Een onjuist pintype kan valse DRC-fouten veroorzaken (of echte fouten verbergen).
- Pinnamen voor voeding moeten overeenkomen met de beoogde voedingsnamen voor automatische werking.

## Voedingspinnen en verborgen pinnen
{: #power-and-hidden-pins}

Voedingspinnen en verborgen pinnen worden getoond tijdens het bewerken van het symbool, maar zijn doorgaans
verborgen wanneer het symbool in een tekening wordt geplaatst.

Specifiek voor **voedingspinnen** geldt:

- De pinnaam fungeert als de naam van het voedingsnet.
- De verbinding wordt automatisch gemaakt wanneer voedingsnamen overeenkomen.
- Draden worden normaal gesproken niet rechtstreeks getekend naar deze verborgen voedingspinnen in de
	weergave van het geplaatste symbool.

Voor **verborgen pinnen** geldt:

- Ze blijven elektrisch actief.
- Gebruik ze wanneer u zelf de pinvorm en pinlabels wilt tekenen.

## Meerledige symbolen (delen per behuizing)
{: #multi-part-symbols-parts-per-package}

TinyCAD ondersteunt componenten met meerdere logische eenheden in één behuizing (bijvoorbeeld
quad-poorten).

Er worden twee stijlen voor meerledige symbolen gebruikt:

1. **Homogene** meerledige symbolen:
	 - delen hebben dezelfde omtrek,
	 - verschillen doorgaans alleen in pinnummers.
2. **Heterogene** meerledige symbolen:
	 - delen kunnen verschillende omtrekken hebben,
	 - delen kunnen ook verschillende pincollaties/functies hebben.

Gebruik homogeen wanneer delen onderling uitwisselbaar zijn; gebruik heterogeen wanneer elk deel
een eigen functie heeft.

### Werkwijze voor meerledige symbolen
{: #multi-part-workflow}

1. Bepaal eerst of u een homogene of heterogene indeling wilt.
2. Stel het aantal delen per behuizing in.

Voor homogene delen:
- Het eerste deel bepaalt de vorm van het symbool en de plaatsing van de pinnen

Voor heterogene delen:
- U kunt voor elk deel een andere vorm tekenen

## Symboolattributen en -eigenschappen
{: #symbol-attributes-and-properties}

U kunt de attributen van het symbool bewerken in het paneel **Symbool** in het **onderste paneel**.

Definieer naast afbeeldingen en pinnen ook de symboolattributen zorgvuldig:

- Primaire symboolnaam (en aliassen, indien gebruikt),
- Standaardindeling voor **Ref** (bijvoorbeeld `U?`, `R?`, `C?`),
- Standaardwaarde voor **Naam/Waarde**,
- Aanvullende attributen/parameters (bijvoorbeeld behuizing/footprint, velden voor
	simulatiemodellen of projectspecifieke metagegevens).

## Een SPICE-model instellen
{: #set-a-spice-model}

Selecteer het symbool in een bewerkbare bibliotheek en open het tabblad **SPICE**. Kies **Gebundeld → SPICE-model zoeken…** om een model te koppelen en de pinmapping te controleren, of **Aangepast** om de instantiesjabloon en modeltekst te bewerken. Sla de bibliotheek op om de standaardinstelling toe te passen op toekomstige plaatsingen. Zie [Gebundelde SPICE-modellen](../Bundled-SPICE-Models/#set-a-library-default-or-edit-a-custom-copy) voor de keuzelijst, modelselectie en aangepaste kopieën.

## Opslaan, dupliceren, hernoemen en verwijderen
{: #save-duplicate-rename-delete}

Veelgebruikte acties voor symboolbeheer bij het bewerken van bibliotheken:

- **Opslaan/bijwerken** om de wijzigingen aan het huidige symbool op te slaan.
- **Dupliceren** om varianten te maken (aanbevolen in plaats van een basissymbool
	destructief te bewerken).
- **Hernoemen** bij het standaardiseren van namen.
- **Verwijderen** om verouderde symbolen te verwijderen (maak de actie ongedaan als u per ongeluk iets verwijdert).

Gebruik dupliceren voor varianten van behuizing/waarde die dezelfde afbeeldingen delen, maar andere
standaardinstellingen hebben.

## Controlelijst voor validatie vóór publicatie van een symbool
{: #validation-checklist-before-publishing-a-symbol}

Controleer het volgende voordat u een symbool op grote schaal gebruikt:

1. De pinnen liggen op het raster en zijn eenvoudig te bedraden.
2. De pinnummers zijn volledig en uniek per deel.
3. De elektrische typen zijn voor alle pinnen correct ingesteld.
4. Het gedrag van voedingspinnen/verborgen pinnen is bewust gekozen.
5. De instellingen voor meerdere delen (indien van toepassing) zijn correct.
6. De standaardwaarden voor naam/referentie zijn zinvol.
7. Het symbool is leesbaar bij de normale zoomfactor van de tekening.

Plaats het symbool vervolgens in een testschema en voer DRC uit.

## Tips voor probleemoplossing
{: #troubleshooting-tips}

- **Draden maken geen verbinding met het symbool:** controleer de plaatsing van de pinuiteinden en
	de uitlijning op het raster.
- **Onverwachte DRC-fouten:** controleer het elektrische type van elke pin.
- **Verkeerd gedrag van onderdelen in meerledige symbolen:** controleer opnieuw de deelkeuze en de
	pinnummering van elk deel.
- **Voeding maakt niet automatisch verbinding:** controleer of de voedingspinnamen overeenkomen met de beoogde
	netnamen.

## Gerelateerde pagina's
{: #related-pages}

- [Aangepaste symboolbibliotheken](../Custom-symbol-libraries/)
- [Symboolbibliotheken gebruiken](../Using-Symbol-Libraries/)
- [Symbolen](../Symbols/)
- [Ontwerpregels controleren](../Design-Rules-Check/)

- Terug naar [Symbolen en bibliotheken](../Symbols-and-Libraries/)
- Terug naar [Inhoudsopgave v4](../CONTENTS/)
