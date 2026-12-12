---
layout: default
---
# Een ontwerpregelcontrole uitvoeren
{: #run-a-design-rules-check}

Gebruik in TinyCAD Desktop **Design Rules Check (Ontwerpregelcontrole)** om problemen met bedrading en pintypen op te sporen voordat u uitvoer genereert, zoals netlists of VHDL.

De controle onderzoekt combinaties van bedrading en pintypen op veelvoorkomende elektrische fouten (bijvoorbeeld conflicterende uitgangen die met elkaar zijn verbonden). De controle garandeert **niet** dat het circuit functioneel correct is.

Controleer elk resultaat voordat u bestanden voor een ander programma genereert.

Inspecteer in TinyCAD Web de [live-netlist](../Netlist-Editor/) en [controleer onverwachte verbindingen](../Connection-problems/).

## Design Rules Check uitvoeren
{: #run-design-rules-check}

1. Open uw ontwerp.
2. Kies in Desktop **Tools → Check Design Rules (Ontwerpregels controleren)**.
3. Schakel in het dialoogvenster met regels de gewenste regelcontroles in of uit.
4. Selecteer **OK** om de controle uit te voeren.

{% include video-player.html
	src="/v4/Images/video/Video 8.mp4"
	width=1622
	height=952
	caption="Videohandleiding waarin wordt getoond hoe u de ontwerpregelcontrole uitvoert en gebruikt."
%}

## De resultaten lezen
{: #reading-the-results}

- Elke gevonden fout wordt op het schema gemarkeerd met een rode cirkel.
- Naast het ontwerp verschijnt een foutenlijst.
- Als u een fout in de lijst selecteert, wordt die locatie in de tekening gecentreerd.
- Voer de controle in een [hiërarchisch project](../Hierarchical-Designs/) uit vanaf het bovenliggende schema. De controle volgt gekoppelde tekeningen en meldt hiërarchiefouten, zoals ontbrekende bestanden of niet-overeenkomende poorten. De kolom **File / instance** geeft de bron aan. Selecteer een resultaat om de betreffende tekening te openen en naar de gemelde locatie te gaan.

## Een fout corrigeren
{: #correct-an-error}

| Resultaat | Controleer dit voordat u iets wijzigt |
| --- | --- |
| Een pin is niet aangesloten | Zoom in en sluit de draad opnieuw aan op de pin. Als een pin opzettelijk ongebruikt blijft, [voeg dan een no-connect-markering toe](../No-Connects/). |
| Uitgangen conflicteren | [Markeer het net](../Netlist-Editor/) en controleer de labels op onbedoelde verbindingen. Als het circuit correct is, controleer dan de [pintypen](../Symbol-pins/) van het symbool. |
| Een referentie ontbreekt of is dubbel | [Controleer de nummering](../Annotate-Symbols/) in de hele tekening. |
| Een onderliggend bestand of een poort ontbreekt | [Herstel de koppeling en vergelijk de poortnamen](../Hierarchical-Designs/#update-symbols-and-repair-links). |

## Wissen en opnieuw controleren
{: #clear-and-re-check}

- Selecteer **Close** in de foutenlijst om alle huidige foutmarkeringen te verwijderen.
- Foutcirkels zijn tijdelijke markeringen voor controle: ze worden niet opgeslagen met het
	ontwerp.

Nadat u de tekening hebt gecorrigeerd, voert u **Tools → Check Design Rules (Ontwerpregels controleren)** opnieuw uit met dezelfde regels. Als u de lijst sluit, worden alleen de markeringen verwijderd. [Inspecteer de herstelde verbinding](../Netlist-Editor/) voordat u exporteert.
