---
layout: default
---
# Een bestaand circuit simuleren
{: #simulate-an-existing-circuit}

Sla een kopie van de tekening op. Bepaal wat u wilt meten, zoals de spanning op het middelpunt van een spanningsdeler. [Controleer de connectiviteit](../Checking/) en geef de knoop een naam met een [label](../Labels/).

## Controleer elk onderdeel
{: #check-each-part}

Selecteer elk component en controleer de **SPICE**-eigenschappen. Een schema-symbool kan tekenwerk en pinnen hebben, maar geen model. [Koppel een model](../Bundled-SPICE-Models/) en vergelijk de modelaansluitingen met de fysieke pinnummers. Controleer indien nodig [aangepaste sjablonen](../SPICE-output/).

Selecteer in het voorbeeld van de spanningsdeler R1 en open **SPICE → SPICE-definitie weergeven (View SPICE definition)**. De ideale weerstandssjabloon gebruikt pinnen 1 en 2. Het retourpad is verbonden met knoop 0.

![Spanningsdeler met aarde 0 en R1 geselecteerd, met pinnen 1 en 2 in de ideale weerstandssjabloon](/v4/Images/tasks/divider-model.png)

<aside class="manual-ai-callout" markdown="1">

**AI-assistent · TinyCAD Desktop**

**Hiaten in een simulatie-instelling aanvullen**

Vraag de assistent om voor elk onderdeel zonder model een model te vinden. Laat eventuele aangenomen waarden apart van de datasheetwaarden vermelden, zodat u kunt testen hoe deze het resultaat beïnvloeden.

**AI kan fouten maken. Vertrouw niet op AI voor kritisch circuitontwerp.**
{: .manual-ai-warning}

[Verbind de AI-assistent](../AI-Setup/)
[Een SPICE-model zoeken en controleren](../AI-Tasks/#find-or-attach-a-spice-model)

</aside>

## Een experiment instellen
{: #set-up-an-experiment}

1. [Verbind de aarde met knoop 0](../Simulation/#ground-connections-and-models). Controleer de voedingspinnen en het retourpad.
2. Controleer of een bron het circuit aanstuurt. Gebruik zo nodig **Simulatie (Simulation) → SPICE → Bron invoegen (Insert Source)**. [Voeg een probe toe](../Simulation-Sources-and-Instruments/#probes-and-ground) op het punt dat u wilt meten.
3. Kies **Simulatie (Simulation) → Simuleren (Simulate)** om een simulatieblad toe te voegen of een bestaande instelling te openen. Kies voor een stabiele DC-spanning **Bedrijfspunt (Operating Point)**. Voor veranderende signalen [kiest u een analyse](../Simulation-Analyses/) die uw vraag beantwoordt.
4. Selecteer de signalen, kies **Uitvoeren (Run)** en open de laatst voltooide registratie in **Geschiedenis (History)**. Vergelijk **Gegevens (Data)** of [grafieken](../Simulation-Charts-and-Measurements/) met uw voorspelling.

![Instelling op het simulatieblad van de spanningsdeler met DC meten — Bedrijfspunt geselecteerd](/v4/Images/tasks/op-setup.png)

Als de simulatie mislukt, begin dan met **Diagnostiek (Diagnostics)** en [controleer het gemelde probleem](../Simulation-Troubleshooting/). Voer de simulatie na een bewerking opnieuw uit voordat u resultaten vergelijkt. [Sla het experiment op](../Simulation/#save-and-share-results) als een .dzn-tekening.
