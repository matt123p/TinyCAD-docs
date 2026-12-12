---
layout: default
---
# Wijzigingen bijhouden met Git
{: #track-changes-with-git}

Selecteer **Git** op de linkerwerkbalk in [Projectmodus](../Projects/) om **Broncodebeheer** te openen. Het paneel gebruikt Git om wijzigingen bij te houden in de daadwerkelijke bestanden in uw projectmap. Installeer Git en zorg dat het beschikbaar is via het systeempad om deze bedieningselementen te gebruiken.

**Beschikbaarheid.** Het paneel **Git** is beschikbaar in **TinyCAD v4 Desktop Projectmodus** op Windows, macOS en Linux. TinyCAD Web en TinyCAD v3 hebben geen geïntegreerd paneel voor broncodebeheer. Git kan ook opgeslagen lokale tekenbestanden beheren via een externe Git-client. Zie [Functieverschillen](../Feature-Differences/).

![Paneel Broncodebeheer naast een versterkerschema, met de huidige branch, opgeslagen wijzigingen en commitbedieningselementen](/v4/Images/projects/source-control.png)

*Het paneel toont opgeslagen bestanden onder Wijzigingen, klaargezette bestanden onder Klaargezette wijzigingen en de huidige branch erboven.*

## Beginnen met een bestaande repository of er een maken
{: #start-with-an-existing-repository-or-create-one}

- Open een projectmap die al een Git-repository bevat om de huidige branch en wijzigingen te bekijken.
- Kies **Repository initialiseren (Initialize Repository)** om wijzigingen in de geopende projectmap bij te houden.
- Gebruik **Repositoryacties → Repository klonen… (Clone Repository…)** om met een bestaande externe repository te werken. Voer de bron en de naam van de nieuwe map in en kies vervolgens waar u deze wilt maken. TinyCAD opent de gekloonde map in Projectmodus.

## Wijzigingen controleren en committen
{: #review-and-commit-changes}

1. Sla de bestanden op die Git moet zien. Gebruik **Alles opslaan** of **Geopende projectbestanden opslaan** als u wijzigingen in meerdere tabbladen hebt.
2. Gebruik onder **Wijzigingen** de optie **Klaarzetten (Stage)** naast een bestand om het op te nemen in de volgende commit. Gebruik **Uit klaarzetting halen (Unstage)** onder **Klaargezette wijzigingen** om het uit de commit te halen, zonder de opgeslagen wijzigingen te verwijderen.
3. Voer een **Commitbericht** in, kies **Commit controleren (Review Commit)**, controleer de klaargezette bestanden en kies vervolgens **Committen (Commit)**.

Klaarzetten en committen maken gebruik van de opgeslagen versies van bestanden. Als een tabblad nog meer wijzigingen bevat, kan TinyCAD waarschuwen dat deze nog niet zijn opgeslagen. Een commit legt de klaargezette momentopname vast in de lokale repository. Gebruik **Pushen (Push)** wanneer u uw commits naar de externe repository wilt verzenden.

### Videohandleiding
{: #video-walkthrough}

{% include video-player.html src="/v4/videos/projects/project-source-control.mp4" poster="/v4/Images/projects/source-control.png" caption="Zet een opgeslagen wijziging in README klaar, controleer de lijst met klaargezette bestanden en maak een lokale commit." %}

## Branches, geschiedenis en externe repositories
{: #branches-history-and-remotes}

Selecteer **Huidige branch (Current branch)** om **Branches** te openen. De **Branchgrafiek (Branch graph)** toont hoe de geschiedenissen van branches met elkaar verbonden zijn. Selecteer onder **Lokale branches** een branch en kies **Overschakelen naar geselecteerde (Switch to selected)** of **Geselecteerde samenvoegen met huidige (Merge selected into current)**. Voer onder **Een branch maken** een naam in om een branch te maken op basis van de huidige branch. Sla niet-opgeslagen bestanden op of sluit ze voordat u bewerkingen uitvoert die bestanden op de schijf kunnen vervangen, zoals overschakelen naar een andere branch of wijzigingen ophalen. Als Git een conflict meldt, los dit dan op voordat u commit.

Gebruik **Repositoryacties → Commitgeschiedenis (Commit History)** om eerdere commits te bekijken. In hetzelfde menu staan, indien van toepassing op de repository, ook **Stashes…**, **Worktrees…** en **Branch publiceren… (Publish Branch…)**.

Open **Repository synchroniseren (Synchronize repository)** naast de huidige branch voor deze acties.

| Actie | Wat de actie doet |
| --- | --- |
| **Ophalen (Fetch)** | Werkt uw overzicht van externe branches bij zonder uw werkbestanden te wijzigen. |
| **Ophalen en samenvoegen (Pull)** | Haalt wijzigingen van de volgbranch op en voegt ze toe aan uw lokale branch. |
| **Verzenden (Push)** | Verzendt lokale commits naar de externe volgbranch. |
| **Wijzigingen synchroniseren (Sync Changes)** | Haalt wijzigingen op en verzendt ze daarna voor de huidige branch. |

Stel een externe repository in of publiceer de branch voordat u acties gebruikt waarvoor een volgbranch nodig is. Ophalen en samenvoegen werkt de lokale branch alleen bij als dit mogelijk is met een fast-forward. Als beide branches nieuwe commits hebben, breng ze dan in Git met elkaar in overeenstemming voordat u het opnieuw probeert. Als u op het aantal inkomende of uitgaande commits klikt, wordt de bijbehorende commitlijst geopend.
