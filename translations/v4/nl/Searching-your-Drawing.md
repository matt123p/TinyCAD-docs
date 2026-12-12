---
layout: default
---
# Objecten zoeken en bewerken
{: #find-and-edit-objects}

1. Open **Zoeken** in het onderste paneel of druk op **Ctrl+F** terwijl de tekening de focus heeft.
2. Voer tekst in, zoals **R1**. Selecteer een resultaat en controleer welk item wordt gemarkeerd.
3. Selecteer het component op het blad om [de waarde of referentie ervan te bewerken](../Component-properties/). Zoek opnieuw om de nieuwe tekst te controleren.

Als je een signaal door meerdere componenten wilt volgen, kun je beter [de Netlist-weergave doorzoeken](../Netlist-Editor/#find-a-net). Gebruik voor een gekoppelde tekening [Hiërarchie zoeken](../Hierarchical-Designs/#browse-the-hierarchy).

Zoek hieronder een referentie in het downloadbare voorbeeld.

{% include video-player.html
	src="/v4/Images/video/Video 3.mp4"
	width=1330
	height=888
	caption="Videohandleiding waarin wordt getoond hoe je een tekening doorzoekt."
%}

<p>
	<a href="/v4/examples/Simple%20Drawing.dsn" class="btn btn-primary" download>
		<i class="bi bi-download me-1" aria-hidden="true"></i>&nbsp;Downloaden
	</a>
</p>

## Objecten tijdelijk verbergen
{: #temporarily-hiding-objects}

Ga als volgt te werk om objecten onder een druk deel van een tekening te bereiken:

1. Selecteer de objecten die je uit de weg wilt halen.
2. Open het contextmenu van de tekening (klik met de rechtermuisknop of houd het scherm lang ingedrukt op een touchscreen)
   en kies **Geselecteerde verbergen**.
3. Open na afloop het contextmenu en kies **Alle verborgen objecten weergeven**
   om alle verborgen objecten op het huidige blad terug te zetten.

Verborgen objecten kunnen niet op het canvas worden geselecteerd zolang ze verborgen zijn. Verbergen is een
tijdelijke weergave-instelling: objecten worden niet verwijderd en er wordt geen verborgen-vlag in het
tekeningbestand opgeslagen. Verborgen objecten blijven deelnemen aan de elektrische verbindingen en
netlijsten, en worden nog steeds weergegeven in afgedrukte uitvoer en PDF-uitvoer.
