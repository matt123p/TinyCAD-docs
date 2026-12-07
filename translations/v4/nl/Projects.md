---
layout: default
---
# Projecten
{: #projects}

De projectmodus houdt uw tekeningen, symboolbibliotheken en ondersteunende bestanden bij elkaar in één map. Gebruik het paneel **Bestanden** om erin te bladeren, de bestandstabbladen om tussen geopende bestanden te schakelen en **Hiërarchie** om met gekoppelde schema's te werken.

De projectmodus is beschikbaar in **TinyCAD v4 Desktop** voor Windows, macOS en Linux, in **TinyCAD Web met Google Drive, Microsoft OneDrive of Dropbox**, en in de op het bestandssysteem gebaseerde Workspace-editie. Desktop bevat ook [Git-broncodebeheer](../Project-Source-Control/). De lokale-bestandeneditie van de browser opent afzonderlijke tekeningen. Zie [Functieverschillen](../Feature-Differences/).

## Wanneer gebruikt u een project?
{: #when-to-use-a-project}

- **Houd een ontwerp en de bijbehorende referenties bij elkaar.** Plaats schema's, gegevensbladen, bedradingsschema's, notities en exports in één map. Open ze tijdens het werken naast de tekening.
- **Gebruik een circuit op meer dan één plek opnieuw.** Plaats een circuit, zoals een voeding of een versterkerkanaal, in een eigen tekening en plaats het vervolgens als blok in een bovenliggend schema. Zie [Hiërarchische ontwerpen](../Hierarchical-Designs/).
- **Volg wijzigingen met Git.** Bekijk gewijzigde bestanden, leg revisies vast en werk met branches vanuit het paneel [Broncodebeheer](../Project-Source-Control/). Git is optioneel.

Voor een afzonderlijke tekening kunt u **Bestand → Openen** gebruiken. Als u binnen die tekening alleen meer ruimte nodig hebt, voegt u [meer bladen](../Multiple-Sheet-Drawings/) toe aan hetzelfde bestand.

## Een project openen, omschakelen of sluiten
{: #open-switch-or-close-a-project}

### Desktop
{: #desktop}

Maak een speciale map in uw bestandsbeheerder of kies een bestaande map. Selecteer in TinyCAD **Bestand → Projectmap openen…**, en selecteer vervolgens de map. Als het project al een `.tcproject`-bestand bevat, kunt u het ook openen vanuit uw bestandsbeheerder.

### Cloudopslag in de browser
{: #browser-cloud-storage}

Kies **Bestand → Project openen…** en selecteer een provider in de projectkiezer. Als u zich moet aanmelden, gebruikt u de knop **Verbinden met** van de provider in de kiezer. Zie [Cloudopslag](../Cloud-storage/) voor informatie over accountmachtigingen, omschakelen en privacy.

Het dialoogvenster toont geschikte mappen op het hoogste niveau in de toegankelijke opslag van de geselecteerde provider: **Mijn Drive** voor Google Drive, of de appmap van TinyCAD voor OneDrive en Dropbox. Een project kan submappen bevatten; u kunt er na het openen van het project vanuit **Bestanden** doorheen bladeren.

- **Een bestaand project openen.** Selecteer een map en kies **Project openen**, of dubbelklik op de map.
- **Een project maken.** Kies **Nieuw project**, voer een naam in en selecteer **Maken en openen**. TinyCAD maakt de map rechtstreeks in de toegankelijke hoofdmap van de geselecteerde provider.
- **Een project verwijderen.** Beweeg de aanwijzer over de maprij of geef deze focus met het toetsenbord en selecteer vervolgens het prullenbakpictogram. De bevestiging vervangt de mappenlijst. Typ de projectnaam exact en kies **Naar prullenbak verplaatsen** om de map en de inhoud ervan naar de map met verwijderde items van de provider te verplaatsen. Gebruik **Terug** om naar de lijst terug te keren. Sluit het huidige project voordat u het verwijdert.

Drive verleent TinyCAD toegang tot afzonderlijke items. De projectkiezer en bestandsstructuur tonen items waartoe TinyCAD toegang heeft, waaronder bestanden die TinyCAD maakt. Als u een bestaande verzameling tekeningen naar een nieuw Drive-project wilt overbrengen, downloadt u de bestanden naar uw computer en sleept u ze naar **Bestanden**. Zie [limieten voor cloudtoegang](../Cloud-storage/#which-files-can-tinycad-access).

### Workspace-editie
{: #workspace-edition}

Workspace-projecten gebruiken het geconfigureerde serverbestandssysteem, niet een verbinding met Google Drive, OneDrive of Dropbox. Open of maak een projectmap met de projectkiezer van de workspace.

Gebruik het menu **Instellingen** op de werkbalk om **Bij opstarten het recente project opnieuw openen** of **Bij opstarten een leeg ontwerp openen** te kiezen.

### Terugkeren naar een project
{: #return-to-a-project}

Selecteer in **Bestanden** een bestaande tekening of gebruik **Nieuw bestand → Schema (.dsn)** om er een te beginnen. Gebruik **Recente projecten** op de welkomstpagina of in het menu **Bestand** om een project opnieuw te openen. Tekeningen die binnen een project zijn geopend, worden in deze lijsten weergegeven door het project. Op de welkomstpagina en in het menu Bestand staan ook recente zelfstandige tekeningen. In de projectmodus kunt u **Projectmap openen…** op de linkerwerkbalk gebruiken om van project te wisselen.

**Bestand → Openen** blijft beschikbaar terwijl een project is geopend. Bestanden binnen het project openen met de bijbehorende tabbladen; bestanden daarbuiten openen in een afzonderlijk TinyCAD-venster of browsertabblad zonder het project te sluiten. **Recent geopend** werkt volgens dezelfde regel in de browser-, Desktop- en Workspace-edities.

Sla bestanden met niet-opgeslagen wijzigingen op of sluit ze voordat u een andere projectmap opent. TinyCAD blokkeert het omschakelen zolang er niet-opgeslagen werk openstaat. Bij een geslaagde omschakeling worden de bestanden van het vorige project gesloten en worden de tabbladen van het nieuwe project hersteld als u dat eerder hebt geopend.

Gebruik **Project sluiten** op de linkerwerkbalk om terug te keren naar de editor voor afzonderlijke tekeningen. Sla de bestanden die u wilt bewaren op voordat u het project sluit.

### Videohandleiding
{: #video-walkthrough}

{% include video-player.html src="/v4/videos/projects/project-workspace.mp4" poster="/v4/Images/projects/workspace.png" caption="Open de meegeleverde versterker als project, schakel tussen het schema en README en sluit vervolgens het project." %}


## De projectwerkruimte
{: #the-project-workspace}

![TinyCAD Desktop met links de projectbestandsstructuur en boven de editor de tabbladen van het versterkerschema en README](/v4/Images/projects/workspace.png)

*Bestanden toont alles in de projectmap. De tabbladen bovenaan tonen de bestanden die momenteel geopend zijn.*

Met de linkerwerkbalk schakelt u tussen deze weergaven.

| Knop | Wat er wordt geopend |
| --- | --- |
| **Bestanden** | De projectmapstructuur |
| **Git** | [Broncodebeheer](../Project-Source-Control/) in Desktop |
| **Bibliotheken** | De symboolbibliotheekbrowser, inclusief aangepaste projectbibliotheken |
| **Hiërarchie** | De [hiërarchie](../Hierarchical-Designs/) van de actieve tekening en de kiezer **Onderliggende ontwerpbestanden**. Gebruik **+** in de koptekst van de kiezer om [een symboolblad toe te voegen](../Hierarchical-Designs/#create-a-child-drawing). |

Met de bestandstabbladen boven de editor schakelt u tussen geopende bestanden. Met de bladtabbladen onder een schema schakelt u tussen bladen binnen dat bestand. Een punt op een bestandstabblad betekent dat er niet-opgeslagen wijzigingen zijn. Met **Opslaan** slaat u het actieve bestand op. Gebruik **Alles opslaan** rechts van de bestandstabbladen om wijzigingen in alle geopende projectbestanden op te slaan.

## Paneel Bestanden
{: #files-panel}

Vouw mappen uit met de pijlen naast hun namen. Klik op een bestand om er een voorbeeld van te bekijken. Dat voorbeeld kan worden vervangen door een ander totdat u het bestand bewerkt of erop dubbelklikt om het tabblad open te houden. Klik met de rechtermuisknop op een tabblad voor opdrachten zoals **Vastzetten**, **Alles behalve dit sluiten** en **Alles sluiten**.

- Met **Nieuw bestand** maakt u een schema, symboolbibliotheek, tekstbestand of een ander ondersteund bestandstype. Met **Nieuwe map** maakt u een submap.
- Klik met de rechtermuisknop op een bestand of map voor opdrachten zoals **Naam wijzigen**, **Knippen**, **Kopiëren**, **Plakken** en **Verwijderen**. Gebruik in Desktop **Weergeven in Verkenner**, **Weergeven in Finder** of **Weergeven in Bestandsbeheer** om de locatie van een item te openen. Klik in cloudopslag in de browser met de rechtermuisknop op een bestand en kies **Downloaden** om een lokale kopie op te slaan.
- Open PDF's en afbeeldingen naast uw tekening als referentie. Markdown-bestanden hebben de tabbladen **Voorbeeld** en **Bron**. CSV-bestanden worden geopend in de weergave **Tabel** en hebben een tabblad **Tekst** om ze te bewerken.
- Gebruik **Bestanden vernieuwen** als de structuur een wijziging die buiten TinyCAD is aangebracht niet heeft opgepikt.

### Bestanden slepen en neerzetten om ze toe te voegen
{: #add-files-by-dragging-and-dropping}

1. Open een project en selecteer **Bestanden** op de linkerwerkbalk.
2. Selecteer een of meer bestanden in de bestandsbeheerder van uw computer.
3. Zet ze neer op een maprij om ze naar die map te kopiëren, of op lege ruimte in het paneel **Bestanden** om ze naar de projectmap op het hoogste niveau te kopiëren. De bestemming wordt gemarkeerd wanneer u de bestanden ernaartoe sleept.

TinyCAD laat de oorspronkelijke bestanden op hun plaats staan. Als u de inhoud van een lokale map wilt kopiëren, maakt u eerst de bestemmingsmap in **Bestanden** en opent u daarna de lokale map en sleept u de bestanden naar de bestemming. Als u een bestand dat al in het project staat wilt **verplaatsen**, sleept u de rij ervan in het paneel **Bestanden** naar de bestemmingsmap.

## Een stuklijst genereren
{: #generate-a-bill-of-materials}

Genereer een [stuklijst](../Bill-Of-Materials/#project-mode) vanuit het actieve schema om een afzonderlijk, niet-opgeslagen CSV-tabblad te openen. De stuklijst van een bovenliggend schema bevat onderdelen uit gekoppelde tekeningen. Sla de CSV op om deze in het project te bewaren en sla het schema op om de kolominstellingen te bewaren.

## Projectbibliotheken
{: #project-libraries}

Bewaar gedeelde `.tclib`-bestanden in de projectmap, zodat ze samen met de tekeningen kunnen worden overgedragen. Klik in **Bestanden** met de rechtermuisknop op een bibliotheek en kies **Aan aangepaste bibliotheken toevoegen**. U kunt ook **Bibliotheken → Mijn bibliotheken** openen en de opdracht voor het toevoegen van een bibliotheek gebruiken. De bestandskiezer begint in de projectmap.

TinyCAD registreert de lijst met aangepaste bibliotheken van het project in het `.tcproject`-bestand. De oorspronkelijke lijst wordt opgeslagen wanneer u het project voor het eerst bewerkt; wijzigingen worden weggeschreven wanneer u expliciet een bibliotheek toevoegt of verwijdert. Bibliotheken in het project worden geregistreerd met relatieve paden; behoud daarom dezelfde mapstructuur wanneer u het project deelt. Zie [Aangepaste bibliotheken](../Custom-symbol-libraries/).
