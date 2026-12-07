---
layout: default
---
# Broncodebeheer van projecten
{: #project-source-control}

Selecteer **Git** op de linkerwerkbalk in [Projectmodus](../Projects/) om **Broncodebeheer** te openen. Het paneel gebruikt Git om wijzigingen bij te houden in de daadwerkelijke bestanden in uw projectmap. Installeer Git en zorg dat het beschikbaar is via het systeempad om deze bedieningselementen te gebruiken.

**Beschikbaarheid.** Het paneel **Git** is beschikbaar in **TinyCAD v4 Desktop-projectmodus** op Windows, macOS en Linux. TinyCAD Web en TinyCAD v3 hebben geen geïntegreerd paneel voor broncodebeheer. Git kan opgeslagen lokale tekenbestanden ook beheren via een externe Git-client. Zie [Functieverschillen](../Feature-Differences/).

![Paneel Broncodebeheer naast een versterkerschema met de huidige branch, opgeslagen wijzigingen en commitbedieningselementen](/v4/Images/projects/source-control.png)

*Het paneel toont opgeslagen bestanden onder Wijzigingen, gefaseerde bestanden onder Gefaseerde wijzigingen en de huidige branch erboven.*


## Beginnen met een bestaande repository of er een maken
{: #start-with-an-existing-repository-or-create-one}

- Open een projectmap die al een Git-repository is om de huidige branch en wijzigingen te bekijken.
- Kies **Repository initialiseren (Initialize Repository)** om wijzigingen in de geopende projectmap bij te houden.
- Gebruik **Repositoryacties (Repository actions) → Repository klonen… (Clone Repository…)** om met een bestaande remote repository te werken. Voer de bron en de naam van de nieuwe map in en kies vervolgens waar u deze wilt maken. TinyCAD opent de gekloonde map in de projectmodus.

## Wijzigingen controleren en committen
{: #review-and-commit-changes}

1. Sla de bestanden op die Git moet zien. Gebruik **Alles opslaan (Save All)** of **Geopende projectbestanden opslaan (Save open project files)** als er wijzigingen zijn in meerdere tabbladen.
2. Gebruik onder **Wijzigingen** de optie **Faseren (Stage)** naast een bestand om het op te nemen in de volgende commit. Gebruik **Fasering ongedaan maken (Unstage)** onder **Gefaseerde wijzigingen** om het uit de commit te halen, zonder de opgeslagen bewerkingen te verwijderen.
3. Voer een **Commitbericht** in, kies **Commit controleren (Review Commit)**, controleer vervolgens de gefaseerde bestanden en kies **Committen (Commit)**.

Faseren en committen gebruiken de opgeslagen versies van bestanden. Als een tabblad nog verdere bewerkingen bevat, kan TinyCAD waarschuwen dat deze nog niet zijn opgeslagen. Een commit legt de gefaseerde momentopname vast in de lokale repository. Gebruik **Pushen (Push)** wanneer u uw commits naar de remote wilt verzenden.

### Videohandleiding
{: #video-walkthrough}

{% include video-player.html src="/v4/videos/projects/project-source-control.mp4" poster="/v4/Images/projects/source-control.png" caption="Faseer een opgeslagen wijziging in README, controleer de lijst met gefaseerde bestanden en maak een lokale commit." %}


## Branches, geschiedenis en remotes
{: #branches-history-and-remotes}

Selecteer **Huidige branch (Current branch)** om **Branches** te openen. De **Branchgrafiek (Branch graph)** toont hoe de geschiedenissen van branches met elkaar verbonden zijn. Selecteer onder **Lokale branches (Local branches)** een branch en kies **Overschakelen naar geselecteerde (Switch to selected)** of **Geselecteerde samenvoegen met huidige (Merge selected into current)**. Voer onder **Een branch maken (Create a branch)** een naam in om een branch te maken vanaf de huidige branch. Sla niet-opgeslagen bestanden op of sluit ze voordat u bewerkingen uitvoert die bestanden op schijf kunnen vervangen, zoals het wisselen van branch of het ophalen van wijzigingen. Als Git een conflict meldt, los dit dan op voordat u commit.

Gebruik **Repositoryacties (Repository actions) → Commitgeschiedenis (Commit History)** om eerdere commits te bekijken. Via hetzelfde menu zijn ook **Stashes…**, **Worktrees…** en **Branch publiceren… (Publish Branch…)** beschikbaar wanneer deze van toepassing zijn op de repository.

Open **Repository synchroniseren (Synchronize repository)** naast de huidige branch om deze acties te gebruiken.

| Actie | Wat deze doet |
| --- | --- |
| **Ophalen (Fetch)** | Werkt uw overzicht van remote branches bij zonder uw werkbestanden te wijzigen. |
| **Binnenhalen (Pull)** | Haalt wijzigingen van de trackingbranch op naar uw lokale branch. |
| **Pushen (Push)** | Verzendt lokale commits naar de remote trackingbranch. |
| **Wijzigingen synchroniseren (Sync Changes)** | Haalt wijzigingen binnen en pusht ze vervolgens vanuit de huidige branch. |

Configureer een remote of publiceer de branch voordat u acties gebruikt waarvoor een trackingbranch nodig is. Pull werkt de lokale branch alleen bij als dit mogelijk is via fast-forward. Als beide branches nieuwe commits hebben, breng ze dan eerst in Git met elkaar in overeenstemming voordat u het opnieuw probeert. De aantallen voor inkomende en uitgaande wijzigingen openen de bijbehorende commitlijsten.
