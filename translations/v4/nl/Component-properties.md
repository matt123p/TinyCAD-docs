---
layout: default
---
# Waarden, referenties en kenmerken wijzigen
{: #change-values-references-and-attributes}

Selecteer een component in het schema. Wijzigingen hier gelden voor deze plaatsing. Als u wilt wijzigen wat u in toekomstige tekeningen kunt plaatsen, [bewerkt u het bibliotheeksymbool](../Editing-a-Symbol/).

## Eén weerstand wijzigen
{: #change-one-resistor}

1. Selecteer de weerstand en zoek **Naam (Name)** en **Ref** in het onderste paneel **Symbool (Symbol)**.
2. Stel **Naam (Name)** in op `10k` en **Ref** op een ongebruikte referentie, zoals `R3`. Gebruik de zichtbaarheidsopties om ze weer te geven.
3. Hef de selectie op. Controleer of de tekst leesbaar is en [zoek naar R3](../Searching-your-Drawing/) om de weerstand terug te vinden.

![Geselecteerde weerstand met Ref R3, Name 10k, Package en de selectievakjes Show in Symbol Properties](/v4/Images/tasks/resistor.png)

## Symbooltekst bewerken en verplaatsen
{: #editing-and-moving-symbol-text}

Na plaatsing kunt u het hele symbool verplaatsen door het te slepen.

U kunt ook tekstvelden van het symbool (bijvoorbeeld waarde/naam/referentie) afzonderlijk verplaatsen door het symbool te selecteren en elk veld naar een betere positie te slepen.

U kunt de tekst bewerken door erop te klikken.

{% include video-player.html
	src="/v4/Images/video/Video 1.mp4"
	width=284
	height=248
	caption="Videohandleiding waarin wordt getoond hoe u symbooltekst bewerkt en verplaatst."
%}

## Symboolkenmerken in een schema
{: #symbol-attributes-in-a-schematic}

Geplaatste symbolen bevatten doorgaans de volgende belangrijke kenmerken:

- **Naam/waarde**: wat het onderdeel is (bijvoorbeeld `10k`, `100nF`, apparaattype)
- **Referentie**: unieke aanduiding op het blad/in het project (bijvoorbeeld `R1`, `U3`)
- **Package** (optioneel): identificatie van de footprint/behuizing die wordt gebruikt bij verdere export

[Ontbrekende referenties invullen](../Annotate-Symbols/#fill-in-missing-numbers) in de hele tekening of [de referentietoewijzer gebruiken](../Annotate-Symbols/#use-the-reference-painter) om onderdelen op nummer te zetten in de volgorde waarin u erop klikt. Controleer **Package** voor elk geplaatst onderdeel voordat u [naar PCB exporteert](../PCB-Preparation/).

Gebruik **Kenmerk toevoegen (Add Attribute)** in **Symbooleigenschappen (Symbol Properties)** om inkoopvelden toe te voegen, zoals **Inkoopnotities (Purchasing Notes)** en **Artikelnummer van fabrikant (Manufacturer Part Number)**. De [handleiding voor de stuklijst](../Bill-Of-Materials/#add-purchasing-information-to-a-symbol) beschrijft de beschikbare velden en hoe u ze in de uitvoer opneemt.

## Het lettertype en de grootte van symboolkenmerken wijzigen
{: #change-the-font-and-size-of-symbol-attributes}

Selecteer een of meer symbolen en open **Tekengrootte (Text Size)** in **Symbooleigenschappen (Symbol Properties)**. Stel het lettertype of de grootte in voor een zichtbaar kenmerk, zoals **Ref**, **Naam (Name)** of een aangepast kenmerk. **Opnieuw instellen (Reset)** herstelt de standaardinstelling van de tekening voor het kenmerk. Als u het lettertype of de grootte wijzigt, blijven de tekstwaarde en positie behouden.

Kies **Standaardwaarden (Defaults)** op hetzelfde tabblad om de standaardwaarden voor lettertype en grootte in te stellen voor alle bladen in de tekening. Bestaande en nieuw geplaatste symbolen nemen deze instellingen over, tenzij ze een afzonderlijke overschrijving hebben.
