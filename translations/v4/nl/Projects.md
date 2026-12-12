---
layout: default
---
# Een projectmap openen
{: #open-a-project-folder}
{: #open-a-project-and-manage-files}

Houd tekeningen, bibliotheken en gegevensbladen bij elkaar. Wanneer u het project opnieuw opent, worden de bestanden hersteld waaraan u werkte.

<div id="open-switch-or-close-a-project" class="manual-tabset" data-tabset="product-mode" data-modes="browser desktop workspace" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Browser
{: #browser}
{: #browser-cloud-storage}

#### Een cloudproject openen
{: #open-a-cloud-project}

1. Kies **Bestand → Project openen…**.
2. Selecteer Google Drive, OneDrive of Dropbox. Kies desgevraagd **Verbinding maken met** en meld u aan.
3. Selecteer een map en kies **Project openen**. Als u helemaal opnieuw wilt beginnen, kiest u **Nieuw project**, voert u een naam in en selecteert u **Maken en openen**.

<details markdown="1">
<summary>Welke mappen kan TinyCAD zien?</summary>

Het dialoogvenster toont in aanmerking komende mappen op het hoogste niveau in de toegankelijke opslag van de geselecteerde provider: **Mijn Drive** voor Google Drive, of de appmap van TinyCAD voor OneDrive en Dropbox. Een project kan submappen bevatten; u kunt daarin bladeren via **Bestanden** nadat u het project hebt geopend.

Drive verleent TinyCAD toegang tot afzonderlijke items. De projectkiezer en bestandsstructuur tonen items waartoe TinyCAD toegang heeft, inclusief bestanden die het zelf maakt. Als u een bestaande verzameling tekeningen naar een nieuw Drive-project wilt overbrengen, downloadt u de bestanden naar uw computer en sleept u ze naar **Bestanden**. Zie [limieten voor cloudtoegang](../Cloud-storage/#which-files-can-tinycad-access).

Gebruik voor afzonderlijke lokale bestanden **Bestand → Openen**. Zie [cloudopslag](../Cloud-storage/) voor accountmachtigingen, wisselen en privacy.

</details>

<details markdown="1">
<summary>Een cloudproject naar de prullenbak verplaatsen</summary>

Sluit het project eerst. Beweeg de aanwijzer over de maprij of geef deze focus met het toetsenbord en selecteer vervolgens het prullenbakpictogram. De bevestigingsvraag vervangt de mappenlijst. Typ de projectnaam exact en kies **Naar de prullenbak verplaatsen** om de map en de inhoud ervan naar de map met verwijderde items van de provider te sturen. Gebruik **Terug** om terug te keren naar de lijst.

</details>

### Desktop-app
{: #desktop-app}
{: #desktop}

#### Een lokaal project openen
{: #open-a-local-project}

1. Maak een aparte map in uw bestandsbeheerder of kies een bestaande map.
2. Kies **Bestand → Projectmap openen…** in TinyCAD en selecteer de map.

U kunt ook een bestaand **.tcproject**-bestand openen vanuit uw bestandsbeheerder. Desktop ondersteunt projecten op Windows, macOS en Linux.

### Workspace
{: #workspace}
{: #workspace-edition}

#### Een Workspace-project openen
{: #open-a-workspace-project}

Workspace-projecten gebruiken het geconfigureerde serverbestandssysteem, niet een verbinding met Google Drive, OneDrive of Dropbox. Open of maak een projectmap met de projectkiezer van Workspace.

Gebruik het menu **Instellingen** op de werkbalk om **Bij opstarten, recent project opnieuw openen** of **Bij opstarten, een leeg ontwerp openen** te kiezen.

</div>

## Werken met projectbestanden
{: #work-with-project-files}
{: #the-project-workspace}

Gebruik **Bestanden** om een tekening te openen. Met de tabbladen boven de editor wisselt u tussen bestanden. Met de tabbladen onder de tekening wisselt u tussen bladen.

![TinyCAD Desktop met links de projectbestandsstructuur en boven de editor de tabbladen van de versterker en het README-bestand](/v4/Images/projects/workspace.png)

*Bestanden toont alles in de projectmap. De tabbladen bovenaan tonen de bestanden die momenteel geopend zijn.*

Met de linkerwerkbalk schakelt u tussen deze weergaven.

| Knop | Wat wordt geopend |
| --- | --- |
| **Bestanden** | De projectmapstructuur |
| **Git** | [Broncodebeheer](../Project-Source-Control/) in Desktop |
| **Bibliotheken** | De symboolbibliotheekbrowser, inclusief projectspecifieke bibliotheken |
| **Hiërarchie** | De [hiërarchie](../Hierarchical-Designs/) van de actieve tekening en de kiezer **Onderliggende ontwerpbestanden**. Gebruik **+** in de kop van de kiezer om [een symboolblad toe te voegen](../Hierarchical-Designs/#create-a-child-drawing). |

Een stip op een bestandstabblad betekent dat het niet-opgeslagen wijzigingen bevat. Met **Opslaan** slaat u het actieve bestand op. Gebruik **Alles opslaan** rechts van de bestandstabbladen om wijzigingen in alle geopende projectbestanden op te slaan.

## Het deelvenster Bestanden
{: #files-panel}

Vouw mappen uit met de pijlen naast de namen. Klik op een bestand om er een voorbeeld van te bekijken. Dat voorbeeld kan worden vervangen door een ander totdat u het bestand bewerkt of erop dubbelklikt om het tabblad geopend te houden. Klik met de rechtermuisknop op een tabblad voor opdrachten zoals **Vastmaken**, **Alles behalve deze sluiten** en **Alles sluiten**.

- **Nieuw bestand** maakt een schema, symboolbibliotheek, tekstbestand of een ander ondersteund bestandstype. **Nieuwe map** maakt een submap.
- Klik met de rechtermuisknop op een bestand of map voor opdrachten zoals **Naam wijzigen**, **Knippen**, **Kopiëren**, **Plakken** en **Verwijderen**. Gebruik in Desktop **Tonen in Verkenner**, **Tonen in Finder** of **Tonen in bestandsbeheer** om de locatie van een item te openen. Klik in cloudopslag via de browser met de rechtermuisknop op een bestand en kies **Downloaden** om een lokale kopie op te slaan.
- Open PDF's en afbeeldingen naast uw tekening als referentie. Markdown-bestanden hebben de tabbladen **Voorbeeld** en **Bron**. CSV-bestanden worden geopend in de weergave **Tabel** en hebben een tabblad **Tekst** om ze te bewerken.
- Gebruik **Bestanden vernieuwen** als de structuur een wijziging buiten TinyCAD niet heeft opgepikt.

### Bestanden slepen en neerzetten
{: #add-files-by-dragging-and-dropping}

1. Open een project en selecteer **Bestanden** op de linkerwerkbalk.
2. Selecteer een of meer bestanden in de bestandsbeheerder van uw computer.
3. Zet ze neer op een maprij om ze naar die map te kopiëren, of op lege ruimte in het deelvenster **Bestanden** om ze naar de hoofdmap van het project te kopiëren. De bestemming wordt gemarkeerd wanneer u er tijdens het slepen overheen beweegt.

TinyCAD laat de oorspronkelijke bestanden op hun plaats staan. Als u de inhoud van een lokale map wilt kopiëren, maakt u eerst de bestemmingsmap aan in **Bestanden**. Open vervolgens de lokale map en sleep de bestanden ervan naar de bestemming. Als u een bestand dat al in het project staat wilt **verplaatsen**, sleept u de bijbehorende rij in het deelvenster **Bestanden** naar de bestemmingsmap.

## Van project wisselen, het opnieuw openen of sluiten
{: #switch-reopen-or-close-a-project}
{: #return-to-a-project}

Selecteer in **Bestanden** een bestaande tekening of gebruik **Nieuw bestand → Schema (.dsn)** om er een te maken. Gebruik **Recente projecten** op de welkomstpagina of in het menu **Bestand** om een project opnieuw te openen. Tekeningen die binnen een project zijn geopend, worden in deze lijsten weergegeven onder het project. Op de welkomstpagina en in het menu Bestand staan ook recente zelfstandige tekeningen. In de projectmodus kunt u **Projectmap openen…** op de linkerwerkbalk gebruiken om van project te wisselen.

**Bestand → Openen** blijft beschikbaar wanneer een project geopend is. Bestanden in het project worden geopend met de tabbladen ervan; bestanden daarbuiten worden geopend in een apart TinyCAD-venster of browsertabblad zonder het project te sluiten. **Recent openen** werkt volgens dezelfde regel in de edities Browser, Desktop en Workspace.

Sla bestanden met niet-opgeslagen wijzigingen op of sluit ze voordat u een andere projectmap opent. TinyCAD blokkeert het wisselen zolang er niet-opgeslagen werk openstaat. Bij een geslaagde wisseling worden de vorige bestanden gesloten en worden de tabbladen van het nieuwe project hersteld als u dat project eerder hebt geopend.

Gebruik **Project sluiten** op de linkerwerkbalk om terug te keren naar de editor voor één tekening. Sla de bestanden die u wilt bewaren op voordat u het project sluit.

### Videowalkthrough
{: #video-walkthrough}

{% include video-player.html src="/v4/videos/projects/project-workspace.mp4" poster="/v4/Images/projects/workspace.png" caption="Open de meegeleverde versterker als project, wissel tussen het schema en README en sluit daarna het project." %}

## Een stuklijst genereren
{: #generate-a-bill-of-materials}

Genereer een [stuklijst](../Bill-Of-Materials/#project-mode) vanuit het actieve schema om een afzonderlijk, niet-opgeslagen CSV-tabblad te openen. De stuklijst van een bovenliggend schema bevat onderdelen uit gekoppelde tekeningen. Sla de CSV op om deze in het project te bewaren en sla het schema op om de kolominstellingen te behouden.

<aside class="manual-ai-callout" markdown="1">

**AI-assistent · TinyCAD Desktop**

**Onderdelen en prijzen voor uw stuklijst opzoeken**

Open het schema met de onderdelen en vraag de assistent om daar prijzen op te zoeken. Sla elke bewerkte tekening op en genereer vervolgens de gecombineerde stuklijst vanuit het bovenliggende schema.

[De AI-assistent verbinden](../AI-Setup/)
[Prijzen van onderdelen opzoeken en een stuklijst genereren](../AI-Tasks/#research-parts-for-a-bill-of-materials)

</aside>

## Projectbibliotheken
{: #project-libraries}

Bewaar gedeelde `.tclib`-bestanden in de projectmap, zodat ze samen met de tekeningen kunnen worden meegenomen. Klik in **Bestanden** met de rechtermuisknop op een bibliotheek en kies **Aan aangepaste bibliotheken toevoegen**. U kunt ook **Bibliotheken → Mijn bibliotheken** openen en de opdracht voor het toevoegen van een bibliotheek gebruiken. De bestandskiezer begint in de projectmap.

TinyCAD registreert de lijst met aangepaste bibliotheken van het project in het bestand `.tcproject`. De oorspronkelijke lijst wordt opgeslagen wanneer u het project voor het eerst bewerkt; wijzigingen worden weggeschreven wanneer u expliciet een bibliotheek toevoegt of verwijdert. Bibliotheken in het project worden geregistreerd met relatieve paden. Houd daarom dezelfde mapstructuur aan wanneer u het project deelt. Zie [Aangepaste bibliotheken](../Custom-symbol-libraries/).

## Wanneer u een project gebruikt
{: #when-to-use-a-project}

- **Houd een ontwerp en de bijbehorende referenties bij elkaar.** Plaats schema's, gegevensbladen, bedradingslijsten, notities en exports in één map. Open ze tijdens het werk naast de tekening.
- **Gebruik een schakeling op meer dan één plek opnieuw.** Plaats een schakeling, zoals een voeding of een versterkerkanaal, in een eigen tekening en plaats deze vervolgens als blok in een bovenliggend schema. Zie [Hiërarchische ontwerpen](../Hierarchical-Designs/).
- **Verplaats een bestaand ontwerp of stuur een kopie.** [Verzamel de tekeningen en bibliotheken en test de kopie](../Share-projects/).
- **Volg wijzigingen met Git.** Bekijk gewijzigde bestanden, leg revisies vast en werk met branches vanuit het deelvenster [Broncodebeheer](../Project-Source-Control/). Git is optioneel.

Voor één tekening kunt u **Bestand → Openen** gebruiken. Als u alleen meer ruimte binnen die tekening nodig hebt, voegt u [meer bladen](../Multiple-Sheet-Drawings/) toe aan hetzelfde bestand.

[Vergelijk losse tekeningen, bladen en projecten](../Organising-designs/) of [vergelijk edities](../Feature-Differences/).
