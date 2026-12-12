---
layout: default
---
# Een symbool maken of bewerken
{: #create-or-edit-a-symbol}

## Hoe symbolen werken in TinyCAD
{: #how-symbols-work-in-tinycad}

Teken de omtrek met de gebruikelijke grafische hulpmiddelen en voeg **pinnen** toe op de plekken waar draden moeten worden aangesloten. Een draad of voedingssymbool dat als illustratie binnen een symbool wordt gebruikt, heeft geen elektrische functie. Een symbool kan geen ander symbool bevatten.

Sla de definitie op in een **.tclib**-bibliotheek om deze opnieuw te kunnen gebruiken. Als u een waarde in één tekening wilt wijzigen, [bewerkt u het geplaatste component](../Component-properties/).

<aside class="manual-ai-callout" markdown="1">

**AI-assistent · TinyCAD Desktop**

**Een componentsymbool genereren**

Voeg het gegevensblad toe en geef de exacte behuizing op. Vraag de assistent om het symbool te tekenen en de pinnen te labelen, en controleer vervolgens de pinbezetting voordat u de bedrading aanlegt.

[De AI-assistent verbinden](../AI-Setup/)
[Een symbool maken op basis van een gegevensblad](../AI-Tasks/#create-a-symbol-from-a-datasheet)

</aside>

## Voordat u begint
{: #before-you-start}

Op deze pagina wordt ervan uitgegaan dat u al een bibliotheek hebt geopend om deze te bewerken. De stappen voor het
openen of maken van een bibliotheek zijn afhankelijk van het feit of u TinyCAD Web of
de desktoptoepassing gebruikt. Begin daarom bij [Aangepaste symboolbibliotheken](../Custom-symbol-libraries/).

Als u symbolen wilt doorbladeren en plaatsen in plaats van bewerken, raadpleegt u [Symboolbibliotheken gebruiken](../Using-Symbol-Libraries/).

## Het symbool openen of maken
{: #open-or-create-the-symbol}

1. Open de bibliotheek.
2. Als u een bestaand symbool wilt bewerken, klikt u erop in de lijst met bibliotheeksymbolen.
3. Als u een nieuw symbool wilt maken, klikt u op de knop `+` in de symboollijst.
4. Het geselecteerde of nieuwe symbool wordt in het editorcanvas geladen.

U kunt vervolgens de afbeeldingen, pinnen en symboolattributen aanpassen.

{% include video-player.html
	src="/v4/Images/video/Video 12.mp4"
	width=1532
	height=978
	caption="Video-uitleg waarin wordt getoond hoe u een bibliotheek bewerkt."
%}

## De symboolvorm tekenen (afbeeldingen)
{: #drawing-the-symbol-shape-graphics}

Gebruik de standaardtekengereedschappen om de symboolomtrek te maken:

- lijnen/polylijnen voor de randen van de behuizing,
- rechthoeken/ellipsen/bogen voor veelvoorkomende behuizingsomtrekken,
- tekst voor optionele interne markeringen.

Zorg dat het symbool leesbaar blijft bij de gebruikelijke zoomfactor voor schema's. Eenvoudige vormen werken doorgaans
beter dan zeer decoratieve afbeeldingen.

## Pinnen toevoegen
{: #adding-pins}

[Pinnen toevoegen en hun elektrische typen instellen](../Symbol-pins/). Als u bijvoorbeeld op basis van een gegevensblad een tweepolige connector maakt, tekent u de omtrek, voegt u twee passieve pinnen op het raster toe en laat u de pinnummers overeenkomen met de connectorafbeelding. Label pin 1 duidelijk, zodat de oriëntatie na het plaatsen kan worden gecontroleerd.

## Meerdelige symbolen (delen per behuizing)
{: #multi-part-symbols-parts-per-package}

Voor poorten of versterkers die één behuizing delen, [definieert u de delen en controleert u hun nummering](../Multi-part-symbols/).

## Symboolattributen en -eigenschappen
{: #symbol-attributes-and-properties}

U kunt de attributen van het symbool bewerken in het deelvenster **Symbool** in het **onderste deelvenster**.

Definieer naast afbeeldingen en pinnen de symboolattributen zorgvuldig:

- Primaire symboolnaam (en eventuele aliassen),
- Standaardindeling voor **Ref** (bijvoorbeeld `U?`, `R?`, `C?`),
- Standaardwaarde voor **Naam/Waarde**,
- Aanvullende attributen/parameters (bijvoorbeeld velden voor behuizing/footprint, simulatie-	modelvelden of projectspecifieke metagegevens).

## Een SPICE-model instellen
{: #set-a-spice-model}

Selecteer het symbool in een bewerkbare bibliotheek en open het tabblad **SPICE**. Kies **Gebundeld → SPICE-model zoeken… (Find SPICE model…)** om een model te koppelen en de pinmapping te controleren, of **Aangepast (Custom)** om de instantiesjabloon en modeltekst te bewerken. Sla de bibliotheek op om de standaardinstelling toe te passen op toekomstige plaatsingen. Zie [Gebundelde SPICE-modellen](../Bundled-SPICE-Models/#set-a-library-default-or-edit-a-custom-copy) voor de kiezer, modelselectie en aangepaste kopieën.

## Opslaan, dupliceren, hernoemen en verwijderen
{: #save-duplicate-rename-delete}

Veelgebruikte acties voor symboolbeheer tijdens het bewerken van een bibliotheek:

- **Opslaan/bijwerken (Save/update)** om het huidige symbool op te slaan en de wijzigingen vast te leggen.
- **Dupliceren (Duplicate)** om varianten te maken (aanbevolen in plaats van een basissymbool
	destructief te bewerken).
- **Hernoemen (Rename)** om namen te standaardiseren.
- Verouderde symbolen **verwijderen (Delete)** (ongedaan maken als u per ongeluk een symbool hebt verwijderd).

Gebruik dupliceren voor varianten met een andere behuizing of waarde die dezelfde afbeeldingen delen, maar andere
standaardinstellingen hebben.

## Controlelijst voor validatie voordat u een symbool publiceert
{: #validation-checklist-before-publishing-a-symbol}

Controleer het volgende voordat u een symbool op grote schaal gebruikt:

1. De pinnen staan op het raster en zijn gemakkelijk aan te sluiten.
2. De pinnummers zijn volledig en per deel uniek.
3. De elektrische typen zijn voor alle pinnen correct ingesteld.
4. Het gedrag van voedingspinnen en verborgen pinnen is bewust gekozen.
5. De instelling voor meerdere delen (indien van toepassing) is correct.
6. De standaardwaarden voor naam en referentie zijn zinvol.
7. Het symbool is leesbaar bij de gebruikelijke zoomfactor voor tekeningen.

Plaats het symbool in een testschema. Voer in Desktop [Design Rules Check (DRC)](../Design-Rules-Check/) uit.

## Tips voor het oplossen van problemen
{: #troubleshooting-tips}

- **Draden maken geen verbinding met het symbool:** controleer de plaatsing van de pinaansluitpunten en de uitlijning
	op het raster.
- **Onverwachte DRC-fouten:** controleer het elektrische type van elke pin.
- **Verkeerd gedrag van een deel in een meerdelig symbool:** controleer de deelkeuze en de pin-	nummering van elk deel opnieuw.
- **Voeding wordt niet automatisch verbonden:** controleer of de namen van voedingspinnen overeenkomen met de beoogde netnamen.

## Gerelateerde pagina's
{: #related-pages}

- [Aangepaste symboolbibliotheken](../Custom-symbol-libraries/)
- [Symboolbibliotheken gebruiken](../Using-Symbol-Libraries/)
- [Symbolen](../Symbols/)
- [Design Rules Check (DRC)](../Design-Rules-Check/)

[Plaats een testkopie](../Symbols/) in een nieuwe tekening. Vergelijk de pinnen in de [Netlistweergave](../Netlist-Editor/) met het gegevensblad voordat u de bibliotheek deelt.
