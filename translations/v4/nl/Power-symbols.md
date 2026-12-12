---
layout: default
---
# Voeding en massa toevoegen
{: #add-power-and-ground}

Voedingssymbolen geven verbindingen aan met benoemde voedingsnetten, zoals `GND`, `+5V`,
`VCC` of `+3V3`.

Alle voedingssymbolen met dezelfde naam worden beschouwd als elektrisch verbonden.

{% include video-player.html
	src="/v4/Images/video/Video 5.mp4"
	width=1596
	height=700
	caption="Videohandleiding over het plaatsen van voedingssymbolen."
%}

<p>
	<a href="/v4/examples/Simple%20Drawing.dsn" class="btn btn-primary" download>
		<i class="bi bi-download me-1" aria-hidden="true"></i>&nbsp;Downloaden
	</a>
</p>

## Werking van voedingssymbolen
{: #how-power-symbols-work}

- De netverbinding wordt bepaald door de **voedingsnaam**.
- De **vorm** is alleen visueel en verandert de verbinding niet.
- Keuzes voor oriëntatie en vorm dienen de leesbaarheid en tekenstijl.

Gebruik overal in het ontwerp consistente namen om te voorkomen dat voedingsnetten worden opgesplitst.

## Plaatsingsregels
{: #placement-rules}

1. Selecteer het gereedschap Voeding.
2. Kies de oriëntatie, vorm en naam.
3. Plaats het symbool en maak aan het uiteinde van de symboolpin verbinding.

Verbind draden met het uiteinde van de voedingssymboolpin (niet alleen vlak bij de afbeelding), zodat de
verbinding wordt herkend.

## Verborgen voedingspinnen op symbolen
{: #hidden-power-pins-on-symbols}

Sommige bibliotheeksymbolen gebruiken verborgen voedingspinnen (bijvoorbeeld veel logische families).
Deze pinnen worden automatisch verbonden met overeenkomende voedingsnetnamen.

Gebruik de namen die door de symboolbibliotheek worden verwacht (bijvoorbeeld `VCC`/`GND` wanneer
dat vereist is), zodat automatische voedingsverbindingen correct werken.

## Bewerken en stijlen
{: #editing-and-styles}

U kunt de vorm van een voedingssymbool wijzigen door het te selecteren en vervolgens een nieuwe vorm te kiezen in
de werkbalk.

## Gedrag op meerdere bladen
{: #multi-sheet-behavior}

Voedingsnetnamen zijn globaal binnen de ontwerpcontext die voor het genereren van de netlijst wordt gebruikt.
Consistente naamgeving op alle bladen zorgt voor de beoogde voedingsverbindingen.

[Verborgen voedingspinnen controleren](../Symbol-pins/#power-and-hidden-pins) bij het maken van een bibliotheeksymbool. Sluit voor simulatie [SPICE-knooppunt 0 aan](../Simulation/#ground-connections-and-models). Een net met alleen de naam GND vormt die referentie niet.
