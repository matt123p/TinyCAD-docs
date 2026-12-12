---
layout: default
---
# Voer je eerste simulatie uit
{: #run-your-first-simulation}

Gebruik de voorbereide spanningsdeler in TinyCAD Web of Desktop. Twee gelijke weerstanden verdelen de voeding van 5 V gelijk. Verwacht **2.5 V** op OUT.

## Meet het middelpunt
{: #measure-the-midpoint}

1. Kies **Voorbeeld openen (Open Example)** in de titelbalk van de browser, of **Bestand → Voorbeeld openen (File → Open Example)** in Desktop.
2. Selecteer **SPICE tutorial → divider → Tekening openen (Open drawing)**.
3. Bekijk de schakeling: een bron van 5 V voedt twee weerstanden van 1 kΩ in serie. **OUT** is hun middelpunt en de onderste draad is aarde **0**.
4. Selecteer het **divider-simulatieblad** in de bladenbalk. Het klokvormige pictogram onderscheidt het van een schemablad. Open **Instellingen (Setup)** en laat **Bedrijfspunt (Operating Point)** geselecteerd.
5. Kies **Uitvoeren (Run)**. Open na afloop **Geschiedenis (History)** en selecteer de nieuw voltooide meting.
6. Open **Gegevens (Data)**. Het middelpunt is **2.5 V**. De bronstroom is **−2.5 mA**, omdat de stroomreferentie van de spanningsbron in ngspice naar de positieve aansluiting wijst; een bron die stroom levert, heeft in deze schakeling een negatieve stroom.
7. Stel op het schakelingblad de **Waarde (Value)** van R2 in op **2k** en laat R1 op **1k** staan. Ga terug naar het simulatieblad. Voer de simulatie opnieuw uit en selecteer de nieuwe meting. OUT hoort te stijgen tot ongeveer **3.33 V** (5 × 2 / 3).

{% include video-player.html src="/v4/videos/simulation/first-simulation.mp4" poster="/v4/videos/simulation/first-simulation.jpg" caption="Open de meegeleverde spanningsdeler, controleer de instellingen en voer een nieuwe ngspice-meting uit in de browser. De gegevenstabel bevestigt 2.5 V op OUT en −2.5 mA door de bron." %}

Het voorbeeld bevat een bewaarde referentiemeting. Als je direct na het openen een resultaat ziet, betekent dat niet dat er een nieuwe berekening is uitgevoerd. **Geschiedenis (History)** houdt dit opgeslagen bewijs gescheiden van de meting die je met Uitvoeren maakt.

Als de waarde niet verandert, controleer dan de geselecteerde uitvoering in **Geschiedenis (History)** en de weerstandswaarde. Zie [problemen met simulaties oplossen](../Simulation-Troubleshooting/) als de uitvoering is mislukt.

Gebruik **Opslaan als (Save As)** om [je resultaten te bewaren](../Simulation/#save-and-share-results). Ga verder met [de eerste SPICE-les](../SPICE-Tutorial-01/) voor de berekening of [je eigen schakeling voorbereiden](../Prepare-simulation/).
