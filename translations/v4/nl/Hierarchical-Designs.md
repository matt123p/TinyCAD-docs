---
layout: default
---
# Circuits hergebruiken en koppelingen herstellen
{: #reuse-circuits-and-repair-links}

Met een hiërarchisch schema kunt u een circuit één keer tekenen, het in een eigen bestand opslaan en het als blok in een ander schema gebruiken. De **ouder** is de tekening waarop het blok en de omliggende draden staan. Het **kind** is het gekoppelde bestand met de componenten en draden binnen dat blok. De pinnen op het blok bepalen met welke aansluitingen van het kind de ouder kan worden bedraad.

Hiërarchie met meerdere bestanden, het paneel **Hiërarchie** en **Onderliggende ontwerpbestanden** zijn beschikbaar in [Projectmodus](../Projects/) in **TinyCAD v4 Desktop**, de Workspace-editie die op het bestandssysteem is gebaseerd, en **TinyCAD Web met Google Drive, Microsoft OneDrive of Dropbox**. De editie met lokale browserbestanden ondersteunt [meerdere bladen](../Multiple-Sheet-Drawings/) in één tekening.

## Wat een hiërarchie u biedt
{: #what-a-hierarchy-gives-you}

In het voorbeeld van de stereoversterker toont de ouder de twee audiopaden. Elk pad loopt door een blok **MONO AMP**. Beide blokken, **U1** en **U2**, verwijzen naar `Mono amplifier.dsn`. De linker ingang is bedraad met U1 en de rechter ingang met U2. Als u een weerstandswaarde in de monotekening wijzigt, gebruiken beide kanalen de bijgewerkte waarde. Hun audiosignalen volgen de afzonderlijke draden die in de ouder zijn getekend. Een derde blok, **U3**, is gekoppeld aan een afzonderlijke voedingstekening en voedt beide kanalen.

![Stereoschema met twee MONO AMP-blokken en het paneel Hiërarchie met Mono amplifier.dsn tweemaal vermeld als U1 en U2](/v4/Images/projects/hierarchy.png)

*De ouder toont het hele systeem. De hiërarchieboom geeft elk gekoppeld schema aan. Met de **+** in de kop van **Onderliggende ontwerpbestanden** voegt u een symboolblad toe aan de actieve tekening.*

Wanneer TinyCAD vanuit de ouder een netlijst genereert, volgt het de koppelingen en neemt het de componenten van het kind voor elke plaatsing op. Een pin met de naam `IN` op het kindsymbool verbindt de ouderdraad op die pin met het kindernet met het label `IN`. Een kind kan op dezelfde manier aan een ander kind worden gekoppeld wanneer u een extra detailniveau nodig hebt.

## Wanneer u dit gebruikt
{: #when-to-use-it}

| Als u wilt… | Gebruik dan… |
| --- | --- |
| Eén circuit over meerdere pagina's verdelen | [Meerdere bladen](../Multiple-Sheet-Drawings/) in één tekening. Labels met dezelfde naam verbinden de bladen met elkaar. |
| Meerdere onafhankelijke tekeningen bij elkaar houden | Een projectmap met gewone tekeningen. Elke tekening kan afzonderlijk worden geopend en bewerkt. |
| Hetzelfde circuit herhalen of een subsysteem als blok weergeven | Een hiërarchisch ontwerp. Geef het subsysteem een eigen tekening en definieer de aansluitingen met benoemde pinnen. |

Hiërarchie is geschikt voor herhaalde versterker-, sensor- of driverkanalen. Het is ook handig voor eenmalige subsystemen, zoals een voeding, wanneer een schema op het hoogste niveau beter leesbaar is als de circuitdetails op een aparte tekening staan. U kunt tekeningen met meerdere bladen combineren met een hiërarchie met meerdere bestanden. Zowel ouder- als kindtekeningen kunnen meerdere schemabladen hebben. Een ouder kan bijvoorbeeld gekoppelde sensorschakelingen op een blad Inputs plaatsen en een gekoppelde voeding op een blad Power. Elk kind kan meerdere bladen gebruiken voor het eigen circuit.

## Een kindtekening maken
{: #create-a-child-drawing}

<aside class="manual-ai-callout" markdown="1">

**AI-assistent · TinyCAD Desktop**

**Een herbruikbaar subblok genereren**

Vraag de assistent om het circuit in een kindschema te tekenen en de aansluitingen te labelen. Laat die labels overeenkomen met de pinnen die u aan het hiërarchische symbool toevoegt.

[De AI-assistent verbinden](../AI-Setup/)
[Een subblok maken en hergebruiken](../AI-Tasks/#create-a-reusable-sub-block)

</aside>

1. Open of maak het schema van het kind in de projectmap. Teken het circuit op de gewone schemabladen.
2. Open het paneel **Hiërarchie** en selecteer **+** in de kop **Onderliggende ontwerpbestanden**. De knopinfo is **Hiërarchisch symbool toevoegen**. De knop verschijnt alleen wanneer de actieve tekening geen symboolblad heeft. TinyCAD voegt aan het begin van de tekening een blad **Hiërarchisch symbool** toe.
3. Teken op dat eerste blad een omtrek voor het blok en voeg voor elke aansluiting die de ouder nodig heeft een pin toe. Geef elke pin een duidelijke naam, zoals `IN`, `OUT` of `VCC`.
4. Plaats op de gewone schemabladen van het kind een [netlabel](../Labels/) met dezelfde naam op elke bijbehorende circuitaansluiting. Laat de **naam** van de pin overeenkomen met het netlabel, inclusief spelling en hoofdletters. Gebruik **Opslaan** zodat TinyCAD een koppeling naar het kindbestand kan maken.

Het symboolblad bepaalt wat de ouder ziet. De gewone schemabladen bepalen wat er elektrisch binnen het blok zit. Een wijziging aan het circuit in het kind geldt voor elke plaatsing. Signalen in de ene plaatsing verbinden zich alleen met signalen in een andere plaatsing via de daadwerkelijke aansluitingen van het circuit.

![Het blad Hiërarchisch symbool van Mono amplifier.dsn met het versterkerblok en de benoemde pinnen](/v4/Images/projects/child-symbol.png)

*Het blad Hiërarchisch symbool definieert de pinnen en illustratie die in de ouder verschijnen. Het andere schemablad bevat de componenten en draden.*

## Het kind in een ouder plaatsen
{: #place-the-child-in-a-parent}

1. Open de oudertekening en selecteer het schemablad waarop u het blok wilt plaatsen.
2. Selecteer **Hiërarchie** op de linkerwerkbalk. Selecteer onder **Onderliggende ontwerpbestanden** de bestandsnaam van het kind om het symboolvoorbeeld te bekijken.
3. Sleep het voorbeeld naar het schema. U kunt ook op het voorbeeld klikken en vervolgens op het schema klikken om het symbool te plaatsen. In **Bestanden** kunt u ook met de rechtermuisknop op de kindtekening klikken en **Als hiërarchisch symbool invoegen** kiezen.
4. Verbind de pinnen van het nieuwe symbool met het circuit van de ouder en sla het bestand op. Plaats een tweede exemplaar als u nog een kopie van hetzelfde circuit nodig hebt. Verbind elk exemplaar met de netten die het moet gebruiken.

TinyCAD slaat elke koppeling op ten opzichte van de oudertekening en zoekt het bestand binnen de projectmap. Als u het ontwerp wilt verplaatsen of delen, kopieert u de volledige projectmap en behoudt u de interne mapstructuur.

## De hiërarchie doorbladeren
{: #browse-the-hierarchy}

Selecteer een tekening en open vervolgens **Hiërarchie** om de boom of bomen te bekijken waarin deze voorkomt. Vouw een rij uit om de onderliggende tekeningen te zien en klik op een bestandsnaam om die te openen. Dubbelklik in het bovenliggende schema op een hiërarchisch symbool om de gekoppelde tekening op het circuitblad te openen. Als een kind tweemaal wordt gebruikt, verschijnt het tweemaal met de afzonderlijke referenties. Met **Hiërarchie doorzoeken** filtert u de boom op bestandsnaam, pad of referentie. Ook **Onderliggende ontwerpbestanden** worden gefilterd op naam of pad. Wis de zoekopdracht om alle items weer te geven.

De boom bevat ook wijzigingen in tekeningen die nog geopend zijn en niet zijn opgeslagen. TinyCAD scant projecttekeningen en hergebruikt de index voor ongewijzigde bestanden. In Desktop slaat de scan paden over die worden genegeerd door `.gitignore`. Gebruik **Hiërarchie vernieuwen** nadat u wijzigingen buiten TinyCAD hebt aangebracht. Als het paneel een scanlimiet meldt, opent u een kleinere projectmap met de relevante tekeningen.

## Symbolen bijwerken en koppelingen herstellen
{: #update-symbols-and-repair-links}

TinyCAD laadt gekoppelde symbolen opnieuw wanneer de ouder wordt geopend. Sla het kind op nadat u het symboolblad ervan hebt bewerkt en controleer de ouder. Als u een plaatsing in een geopende ouder wilt vernieuwen, klikt u er met de rechtermuisknop op en kiest u **Gekoppeld schema opnieuw laden**. Als u een pin hebt verplaatst, hernoemd of verwijderd, controleert u of de draden van de ouder nog op de bedoelde pinnen aansluiten en of de labels van het kind overeenkomen.

| Wat u ziet | Wat u moet controleren |
| --- | --- |
| Een **?** in plaats van een symbool | Het gekoppelde bestand ontbreekt mogelijk of is onleesbaar, of het blad met het hiërarchische symbool is verwijderd. Herstel het bestand of het symboolblad, of klik met de rechtermuisknop op het blok en kies **Gekoppeld schema wijzigen…** om de juiste tekening te selecteren. |
| **Cyclus gedetecteerd** in de boom | Een koppeling verwijst terug naar een tekening die al in die tak voorkomt. De boom stopt bij die koppeling. Verwijder of vervang een koppeling om de lus te doorbreken. Hetzelfde kind in twee afzonderlijke takken gebruiken is toegestaan. |
| Een hiërarchische pin heeft geen overeenkomend label | Controleer de pinnaam op het symboolblad en het label op het circuitnet van het kind. |

Lees koppelingsfouten in het paneel **Hiërarchie**. In Desktop kunt u ook [Ontwerpregels controleren](../Design-Rules-Check/) vanuit de ouder uitvoeren om onopgeloste koppelingen en niet-overeenkomende poorten te vinden. [Netlijst genereren](../Generate-Netlist/) wordt afgebroken als een koppeling niet is opgelost. Los de gemelde problemen op voordat u de netlijst opnieuw genereert.

## Het stereoversterkerproject proberen
{: #try-the-stereo-amplifier-project}

Open [Gebundelde voorbeelden](../Bundled-Examples/#stereo-transistor-headphone-amplifier-project) in Desktop, Workspace of een verbonden cloudprovider in de browser. Kies **Elektronica → Stereo transistorhoofdtelefoonversterker → Project openen**. TinyCAD kopieert het voorbeeld naar een projectmap en opent het stereoschema.

Vouw in **Hiërarchie** **Stereo amplifier.dsn** uit. De referenties **U1** en **U2** openen allebei **Mono amplifier.dsn**, terwijl **U3** **Power supply.dsn** opent. Vergelijk de linker- en rechterbedrading in de ouder om te zien hoe één kindontwerp twee onafhankelijke kanalen bedient.

{% include video-player.html src="/v4/videos/projects/project-hierarchy.mp4" poster="/v4/Images/projects/hierarchy.png" caption="Dubbelklik op een monoversterkerblok om het circuit te openen, zoek in de boom naar U2 en gebruik vervolgens de plusknop in Onderliggende ontwerpbestanden om een symboolblad aan een nieuwe tekening toe te voegen." %}

Voordat u het ontwerp verstuurt, [test u een kopie van het volledige project](../Share-projects/).
