---
layout: default
---
# Het raster en uitlijnen gebruiken
{: #use-the-grid-and-snapping}

Met Uitlijnen op raster springt de muispositie tijdens het tekenen of plaatsen van items naar het dichtstbijzijnde rasterpunt. Zo blijven symbolen en draden uitgelijnd en komen verbindingen precies op geldige aansluitpunten terecht.

## Waarom dit belangrijk is
{: #why-it-matters}

- Houdt draadeinden en symboolpennen verbonden: als u Uitlijnen op raster niet gebruikt, bestaat het risico dat draden geen verbinding maken met pennen.
- Voorkomt visuele verschuivingen die er correct uit kunnen zien, maar volgens de TinyCAD-hulpmiddelen elektrisch niet verbonden zijn.

Bij normaal schemawerk moet Uitlijnen op raster ingeschakeld blijven.

## Het raster weergeven en uitlijnen inschakelen
{: #showing-the-grid-and-enabling-snapping}

Open het werkbalkmenu **Settings** en kies vervolgens **Settings** om deze onafhankelijke opties te wijzigen:

- **Show the grid** bepaalt of de rasterpunten zichtbaar zijn. Als u deze optie uitschakelt, wordt uitlijnen niet uitgeschakeld.
- **Snap to grid** bepaalt hoe objecten worden uitgelijnd tijdens het plaatsen en verplaatsen. Als u deze optie uitschakelt, wordt het raster niet verborgen.

Rasterpunten worden mogelijk niet weergegeven als u zo ver uitzoomt dat ze niet duidelijk zichtbaar zijn.

![Dialoogvenster Settings met afzonderlijke selectievakjes voor Show the grid en Snap to grid.](../Images/grid-settings.png)

Als er objecten zijn geselecteerd, verplaatsen de pijltoetsen deze met de rasterafstand wanneer uitlijnen is ingeschakeld. Als uitlijnen is uitgeschakeld, worden ze in kleine stappen verplaatst zonder terug te springen naar het raster. Houd **Ctrl** ingedrukt om kleine stappen te maken, ongeacht de instelling voor uitlijnen. Als er niets is geselecteerd, verschuiven de pijltoetsen de weergave.

## Rasterafstand
{: #grid-spacing}

TinyCAD ondersteunt 3 modi voor de rasterafstand:

- **Normal grid spacing**: het meest geschikt voor de meeste schema-aanpassingen.
- **Fine grid spacing**: een hogere puntdichtheid (tweemaal zoveel punten), handig voor annotaties en het tekenen van symbolen.
- **User grid spacing**: een aangepaste rasterafstand die u in het dialoogvenster Settings invoert, in mm of inches, afhankelijk van de huidige eenheden.

Het wordt aanbevolen om voor alle tekeningen **Fine grid** te gebruiken.

Probeer [twee pennen met elkaar te verbinden](../Wires/). Als een draad er alleen maar verbonden uitziet, [controleer dan de eindpunten](../Connection-problems/).
