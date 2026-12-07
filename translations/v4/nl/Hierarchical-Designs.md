---
layout: default
---
# Hiërarchische ontwerpen
{: #hierarchical-designs}

Met een hiëratisch schema kunt u een circuit één keer tekenen, het in een eigen bestand opslaan en als blok in een ander schema gebruiken. Het **bovenliggende** schema is de tekening waarop het blok en de omliggende draden staan. Het **onderliggende** schema is het gekoppelde bestand met de componenten en draden binnen dat blok. De pinnen op het blok bepalen met welke aansluitingen van het onderliggende schema het bovenliggende schema verbinding kan maken.

Hiërarchie met meerdere bestanden, het deelvenster **Hiërarchie** en **Onderliggende ontwerpbestanden** zijn beschikbaar in [Projectmodus](../Projects/) in **TinyCAD v4 Desktop**, de op het bestandssysteem gebaseerde Workspace-editie en **TinyCAD Web met Google Drive, Microsoft OneDrive of Dropbox**. De editie met lokale bestanden in de browser ondersteunt [meerdere bladen](../Multiple-Sheet-Drawings/) in één tekening.

## Wat hiërarchie u oplevert
{: #what-a-hierarchy-gives-you}

In het voorbeeld van de stereo-versterker toont het bovenliggende schema de twee audiosignaalpaden. Elk pad loopt door een blok **MONO AMP**. Beide blokken, **U1** en **U2**, verwijzen naar `Mono amplifier.dsn`. De linker ingang is verbonden met U1 en de rechter ingang met U2. Als u een weerstandswaarde in de monotekening wijzigt, gebruiken beide kanalen de bijgewerkte waarde. Hun audiosignalen volgen de afzonderlijke draden die in het bovenliggende schema zijn getekend. Een derde blok, **U3**, is gekoppeld aan een afzonderlijke voedingstekening en voedt beide kanalen.

![Stereoschema met twee MONO AMP-blokken en het deelvenster Hiërarchie, waarin Mono amplifier.dsn tweemaal wordt vermeld als U1 en U2](/v4/Images/projects/hierarchy.png)

*Het bovenliggende schema toont het volledige systeem. De hiërarchische structuur geeft aan welke tekeningen zijn gekoppeld. Met de **+** in de kop **Onderliggende ontwerpbestanden** voegt u een symboolblad toe aan de actieve tekening.*


Wanneer TinyCAD vanuit het bovenliggende schema een netlijst genereert, volgt het de koppelingen en neemt het de componenten van het onderliggende schema op voor elke plaatsing. Een pin met de naam `IN` op het symbool van het onderliggende schema verbindt de draad van het bovenliggende schema op die pin met het net `IN` dat in het onderliggende schema is gelabeld. Een onderliggend schema kan op dezelfde manier aan een ander onderliggend schema worden gekoppeld wanneer u een extra detailniveau nodig hebt.

## Wanneer u dit gebruikt
{: #when-to-use-it}

| Als u het volgende nodig hebt… | Gebruik… |
| --- | --- |
| Eén circuit over meerdere pagina's verdelen | [Meerdere bladen](../Multiple-Sheet-Drawings/) in één tekening. Labels met dezelfde naam maken verbinding tussen die bladen. |
| Meerdere afzonderlijke tekeningen bij elkaar houden | Een projectmap met gewone tekeningen. Elke tekening kan afzonderlijk worden geopend en bewerkt. |
| Hetzelfde circuit herhalen of een subsysteem als blok weergeven | Een hiërarchisch ontwerp. Geef het subsysteem een eigen tekening en definieer de aansluitingen met benoemde pinnen. |

Hiërarchie is handig voor herhaalde versterker-, sensor- of driverkanalen. Het is ook nuttig voor eenmalige subsystemen, zoals een voeding, wanneer een schema op het hoogste niveau beter leesbaar is als de circuitdetails op een afzonderlijke tekening staan. U kunt tekeningen met meerdere bladen combineren met een hiërarchie met meerdere bestanden. Zowel bovenliggende als onderliggende tekeningen kunnen meerdere schemabladen bevatten. Een bovenliggend schema kan bijvoorbeeld gekoppelde sensorschakelingen op een blad Inputs plaatsen en een gekoppelde voeding op een blad Power. Elk onderliggend schema kan voor het eigen circuit meerdere bladen gebruiken.

## Een onderliggende tekening maken
{: #create-a-child-drawing}

1. Open of maak het schema van het onderliggende ontwerp in de projectmap. Teken het circuit op de gewone schemabladen.
2. Open het deelvenster **Hiërarchie** en selecteer **+** in de kop **Onderliggende ontwerpbestanden**. De knopinfo luidt **Hiërarchisch symbool toevoegen**. De knop verschijnt alleen als de actieve tekening geen symboolblad heeft. TinyCAD voegt aan het begin van de tekening een blad **Hiërarchisch symbool** toe.
3. Teken op dit eerste blad een omtrek voor het blok en voeg een pin toe voor elke aansluiting die het bovenliggende schema nodig heeft. Geef elke pin een duidelijke naam, zoals `IN`, `OUT` of `VCC`.
4. Plaats op de gewone schemabladen van het onderliggende schema een [netlabel](../Labels/) met dezelfde naam op elke bijbehorende circuitaansluiting. Laat de **naam** van de pin overeenkomen met het netlabel, inclusief spelling en hoofdlettergebruik. Gebruik **Opslaan**, zodat TinyCAD een koppeling naar het onderliggende bestand kan maken.

Het symboolblad bepaalt wat zichtbaar is in het bovenliggende schema. De gewone schemabladen bepalen wat zich elektrisch binnen het blok bevindt. Een wijziging van het circuit in het onderliggende schema geldt voor elke plaatsing. Signalen in de ene plaatsing zijn alleen met signalen in een andere plaatsing verbonden via de daadwerkelijke aansluitingen van het circuit.

![Het blad Hiërarchisch symbool van Mono amplifier.dsn met het versterkerblok en de benoemde pinnen](/v4/Images/projects/child-symbol.png)

*Het blad Hiërarchisch symbool bepaalt welke pinnen en tekeningen op het bovenliggende schema verschijnen. Het andere schemablad bevat de componenten en draden.*

## Het onderliggende schema in een bovenliggend schema plaatsen
{: #place-the-child-in-a-parent}

1. Open de bovenliggende tekening en selecteer het schemablad waarop u het blok wilt plaatsen.
2. Selecteer **Hiërarchie** op de linkerwerkbalk. Selecteer onder **Onderliggende ontwerpbestanden** de bestandsnaam van het onderliggende schema om het symboolvoorbeeld te bekijken.
3. Sleep het voorbeeld naar het schema. U kunt ook op het voorbeeld klikken en vervolgens op het schema klikken om het symbool te plaatsen. Een andere manier via **Bestanden** is om met de rechtermuisknop op de onderliggende tekening te klikken en **Als hiërarchisch symbool invoegen** te kiezen.
4. Verbind de pinnen van het nieuwe symbool met het circuit van het bovenliggende schema en sla het op. Plaats een tweede exemplaar als u nog een kopie van hetzelfde circuit nodig hebt. Verbind elk exemplaar met de netten die het moet gebruiken.

TinyCAD slaat elke koppeling op relatief aan de bovenliggende tekening en zoekt deze op binnen de projectmap. Als u het ontwerp wilt verplaatsen of delen, kopieert u de volledige projectmap en behoudt u de interne mapstructuur.

## Door de hiërarchie bladeren
{: #browse-the-hierarchy}

Selecteer een tekening en open vervolgens **Hiërarchie** om de structuur of structuren te zien waarin deze voorkomt. Vouw een rij uit om de onderliggende tekeningen te zien en klik op een bestandsnaam om die tekening te openen. Dubbelklik in het bovenliggende schema op een hiërarchisch symbool om de gekoppelde tekening op het circuitblad te openen. Als een onderliggend schema tweemaal wordt gebruikt, verschijnt het tweemaal met de afzonderlijke referenties. Met **Hiërarchie doorzoeken** filtert u de structuur op bestandsnaam, pad of referentie; ook **Onderliggende ontwerpbestanden** wordt gefilterd op naam of pad. Wis de zoekopdracht om alle items weer te zien.

De structuur bevat wijzigingen in tekeningen die nog geopend en niet opgeslagen zijn. TinyCAD scant de projecttekeningen en hergebruikt de index voor ongewijzigde bestanden. In Desktop slaat de scan paden over die door `.gitignore` worden genegeerd. Gebruik **Hiërarchie vernieuwen** nadat u buiten TinyCAD wijzigingen hebt aangebracht. Als het deelvenster een scanlimiet meldt, opent u een kleinere projectmap met de relevante tekeningen.

## Symbolen bijwerken en koppelingen herstellen
{: #update-symbols-and-repair-links}

TinyCAD laadt gekoppelde symbolen opnieuw wanneer het bovenliggende schema wordt geopend. Nadat u het symboolblad van een onderliggend schema hebt bewerkt, slaat u dat schema op en controleert u het bovenliggende schema. Als u een plaatsing in een geopend bovenliggend schema wilt vernieuwen, klikt u er met de rechtermuisknop op en kiest u **Gekoppeld schema opnieuw laden**. Als u een pin hebt verplaatst, hernoemd of verwijderd, controleert u of de draden van het bovenliggende schema nog op de bedoelde pinnen uitkomen en of de labels van het onderliggende schema overeenkomen.

| Wat u ziet | Wat u moet controleren |
| --- | --- |
| Een **?** in plaats van een symbool | Het gekoppelde bestand ontbreekt mogelijk of kan niet worden gelezen, of het blad met het hiërarchische symbool is verwijderd. Herstel het bestand of het symboolblad, of klik met de rechtermuisknop op het blok en kies **Gekoppeld schema wijzigen…** om de juiste tekening te selecteren. |
| **Cyclus gedetecteerd** in de structuur | Een koppeling verwijst terug naar een tekening die al in die vertakking voorkomt. De structuur stopt bij die koppeling. Verwijder of vervang een koppeling om de lus te verbreken. Hetzelfde onderliggende schema in twee afzonderlijke vertakkingen gebruiken is toegestaan. |
| Een hiërarchische pin heeft geen overeenkomend label | Controleer de pinnnaam op het symboolblad en het label op het circuitnet van het onderliggende schema. |

Lees koppelingsfouten in het deelvenster **Hiërarchie**. In Desktop kunt u ook [Ontwerpregelscontrole](../Design-Rules-Check/) vanuit het bovenliggende schema uitvoeren om niet-opgeloste koppelingen en niet-overeenkomende poorten te vinden. [Netlijst genereren](../Generate-Netlist/) wordt afgebroken als een koppeling niet is opgelost. Verhelp de gemelde problemen voordat u de netlijst opnieuw genereert.

## Het project van de stereo-versterker uitproberen
{: #try-the-stereo-amplifier-project}

Open [Gebundelde voorbeelden](../Bundled-Examples/#stereo-transistor-headphone-amplifier-project) in Desktop, Workspace of een verbonden cloudprovider in de browser. Kies **Electronics → Stereo transistor headphone amplifier → Open project**. TinyCAD kopieert het voorbeeld naar een projectmap en opent het stereoschema.

Vouw in **Hiërarchie** **Stereo amplifier.dsn** uit. De referenties **U1** en **U2** openen beide **Mono amplifier.dsn**, terwijl **U3** **Power supply.dsn** opent. Vergelijk de linker- en rechterbedrading in het bovenliggende schema om te zien hoe één onderliggend ontwerp twee onafhankelijke kanalen bedient.

{% include video-player.html src="/v4/videos/projects/project-hierarchy.mp4" poster="/v4/Images/projects/hierarchy.png" caption="Dubbelklik op een monoversterkerblok om het circuit te openen, zoek naar U2 in de structuur en gebruik vervolgens de plusknop in Onderliggende ontwerpbestanden om een symboolblad aan een nieuwe tekening toe te voegen." %}
