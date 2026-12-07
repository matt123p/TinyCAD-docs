---
layout: default
---
# Ontwerpregels controleren
{: #design-rules-check}

Gebruik Ontwerpregels controleren om grove problemen met de schematische
connectiviteit op te sporen voordat u uitvoer genereert, zoals netlists of VHDL.

De controleert bedrading en combinaties van pintypen op veelvoorkomende
 elektrische fouten (bijvoorbeeld conflicterende uitgangen die met elkaar zijn
verbonden). Dit garandeert **niet** dat het circuit functioneel correct is.

Streef naar nul ontwerpfouten om het vertrouwen in de correctheid van het schema
te vergroten.

## Ontwerpregels controleren uitvoeren
{: #run-design-rules-check}

1. Open uw ontwerp.
2. Kies in Desktop **Tools → Check Design Rules (Ontwerpregels controleren)**.
3. Schakel in het dialoogvenster met regels de gewenste regelcontroles in of uit.
4. Selecteer **OK** om de controle uit te voeren.

{% include video-player.html
	src="/v4/Images/video/Video 8.mp4"
	width=1622
	height=952
	caption="Video-uitleg over het uitvoeren van en werken met de controle op ontwerpregels."
%}


## De resultaten lezen
{: #reading-the-results}

- Elke gevonden fout wordt in het schema gemarkeerd met een rode cirkel.
- Naast het ontwerp verschijnt een foutenlijst.
- Als u een fout in de lijst selecteert, wordt die locatie in de tekening gecentreerd.
- Voer de controle uit vanuit het bovenliggende schema in een [hiërarchisch project](../Hierarchical-Designs/). De controle volgt gekoppelde tekeningen en meldt hiërarchiefouten, zoals ontbrekende bestanden of niet-overeenkomende poorten. De kolom **File / instance** geeft de bron aan. Selecteer een resultaat om de betreffende tekening te openen en naar de gemelde locatie te gaan.

## Wissen en opnieuw controleren
{: #clear-and-re-check}

- Selecteer **Close** in de foutenlijst om alle huidige foutmarkeringen te verwijderen.
- Foutcirkels zijn tijdelijke markeringen voor controle: ze worden niet bij het
	ontwerp opgeslagen.

- Terug naar [Geavanceerd](../Advanced/)
- Terug naar [inhoud van v4](../CONTENTS/)
