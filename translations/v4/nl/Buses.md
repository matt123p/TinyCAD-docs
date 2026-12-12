---
layout: default
---
# Signalen groeperen met bussen
{: #group-signals-with-buses}

Een bus is een hulpmiddel bij het tekenen van schema's om groepen verwante signalen weer te geven. Bussen
verbeteren de leesbaarheid, vooral wanneer veel vergelijkbare draden naast elkaar lopen.

In TinyCAD wordt de daadwerkelijke elektrische verbinding nog steeds gemaakt met **draden en netlabels**. Een bus
maakt op zichzelf geen elektrische verbinding tussen signalen.

## Tekening als voorbeeld
{: #example-drawing}

<img src="/v4/Images/Image 1.svg" alt="A example of using Buses" />

<p>
	<a href="/v4/examples/Bus%20Example.dsn" class="btn btn-primary" download>
		<i class="bi bi-download me-1" aria-hidden="true"></i>&nbsp;Downloaden
	</a>
</p>

## Busworkflow
{: #bus-workflow}

1. Teken de buslijn waar de gegroepeerde signalen moeten lopen.
2. Plaats businvoeren op de punten waar afzonderlijke signalen aftakken.
3. Teken draden vanaf elke businvoer naar symboolpinnen of aansluitpunten.
4. Plaats labels op die draden (bijvoorbeeld `D0`, `D1`, `D2`...).
5. Herhaal de labels/draden bij de bestemmingsbus met dezelfde namen.

Wanneer labels overeenkomen, zijn die netten verbonden.

## Busobjecten in TinyCAD
{: #bus-objects-in-tinycad}

- **Bus**: hoofdpad voor de groep; handig om veel verbindingen te ordenen.
- **Businvoer**: visuele in-/uitgang van de bus naar één draad.
- **Busnaam**: tekst bij een bus (bijvoorbeeld `Data Bus` of het aantal geleiders).

Busnamen beschrijven de bedoeling voor mensen; labels op draden geven tools de elektrische netidentiteit
door.

## Tips voor namen en herhaling
{: #naming-and-repeat-tips}

- Houd de labels van bussignalen van begin tot eind consistent (`A0..A15`, `D0..D7`, enz.).
- Gebruik herhaalopties om het plaatsen van invoeren en opeenvolgende labels te versnellen.
- De volgorde van signaalnamen kan aan elk uiteinde verschillen, zolang de namen overeenkomen.

## Verbindingspunten
{: #junctions}

Voor bussen zijn geen verbindingspunten op de buslijn zelf vereist.

## Bussen en tekeningen met meerdere bladen
{: #buses-and-multi-sheet-drawings}

Gebruik op verschillende bladen dezelfde signaallabels om overeenkomstige netten met elkaar te verbinden.
Busafbeeldingen en -namen verbeteren de leesbaarheid, terwijl labelnamen de verbindingen bepalen
voor netlisting/DRC.

[Controleer de signaallabels](../Labels/) op elk [blad](../Multiple-Sheet-Drawings/) en [markeer vervolgens elk net](../Netlist-Editor/) om de eindpunten te controleren.
