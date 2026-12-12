---
layout: default
---
# Simulaties oplossen
{: #troubleshoot-simulations}

Lees de acquisitiestatus en diagnostische uitvoer voordat u instellingen wijzigt. Maak onderscheid tussen **een mislukte run**, **een geldige run met onverwacht gedrag** en **een meting die niet beschikbaar is in het geselecteerde resultaat**. Hiervoor zijn verschillende controles nodig.

## De simulatie start niet
{: #the-simulation-will-not-start}

| Symptoom | Controle |
| --- | --- |
| Aarde ontbreekt / zwevend circuit | Sluit een voedingssymbool of label met de waarde **0** aan. Een afzonderlijk GND-label is niet automatisch knooppunt 0. Controleer de retourpaden van bronnen en geïsoleerde deelcircuits. |
| Componentmodel ontbreekt | Selecteer het symbool en controleer **SPICE**. Gebruik een component uit de bibliotheek met model of [koppel een meegeleverde of aangepaste definitie](../Bundled-SPICE-Models/). |
| Geen modellen komen overeen met de zoekopdracht | Wis de zoekopdracht of probeer een alias voor het onderdeel of een apparaatfamilie. Een SPICE-essentials-symbool toont alleen de modellen die zijn geverifieerd. |
| Attributen ontbreken of pinmapping is ongeldig | Controleer de SPICE-eigenschappen van het component en de werkelijke volgorde van de modelaansluitingen. Overschrijvingen op exemplaarniveau kunnen de standaardwaarden wijzigen. |
| Model/include-bestand niet gevonden | Koppel modeltekst en de bijbehorende afhankelijkheden aan het Simulation-blad met overeenkomende logische bestandsnamen. Een lokaal absoluut pad of web-URL wordt niet automatisch opgehaald. |
| Analyse-instructies in een component | Verwijder verouderde `.op`, `.tran`, `.ac`, `.end` en runbesturingstekst uit componentattributen. Het geïntegreerde Simulation-blad bevat de analyse-instellingen. |
| XSPICE-model niet beschikbaar in de browser | Open de tekening in Desktop voor een nieuwe native run. Opgeslagen resultaten bekijken in de browser blijft mogelijk. |
| Ongeldige bron of bereik | Controleer golfvormvelden, oplopende PWL-tijden, begin- en stopwaarden, sweep-richting en positieve frequentie-/tijdwaarden. |

## Een resultaat klopt niet of de solver convergeert niet
{: #a-result-is-wrong-or-the-solver-does-not-converge}

**Inspecteer eerst het circuit.** Een draad die voorbij het uiteinde van een andere draad loopt of een ongebruikte aansluiting kan een onbedoelde verbinding veroorzaken. Controleer T-knooppunten, de werkelijke pinuiteinden, netlabels en verborgen voedingen. Een stroomprobe of meter die over een bron is geplaatst, kan kortsluiting veroorzaken. Gebruik de gegenereerde netlist om vast te stellen wat de simulator heeft ontvangen.

Controleer de oriëntatie en volgorde van de modellen: diodepolariteit, collector/basis/emitter van een BJT, voedingspinnen van een opamp en pinvolgorde van een subcircuit. Gebruik betekenisvolle, unieke referenties en controleer of de bronreferentie in een sweep-/ruis-/overdrachtsinstelling naar de bedoelde bron verwijst.

Controleer de DC-voorspanning met Operating Point voordat u AC onderzoekt. Lussen met ideale bronnen, zwevende knooppunten, abrupte ideale overgangen en onredelijke modelparameters kunnen het oplossen van een circuit moeilijk of onmogelijk maken. Voeg fysisch verantwoorde weerstand of eindige flanktijden toe wanneer die de werkelijke proef beschrijven. Beperk een complex circuit tot het kleinste deel dat problemen geeft voordat u numerieke opties wijzigt.

Controleer numerieke achtervoegsels: **1M in SPICE-tekst is 1 milli-eenheid, niet één mega-eenheid**; gebruik `1Meg` voor mega. Controleer temperatuur, DC-waarde van de bron en transiënt-/AC-instellingen afzonderlijk. De transiëntamplitude van een bron wordt niet automatisch de kleinsignaal-AC-amplitude.

## De golfvorm lijkt onvolledig
{: #the-waveform-looks-incomplete}

- Verleng de transiëntduur als het opstarten nog niet is uitgewerkt of de benodigde periode buiten de run valt.
- Verklein de maximale stap om snelle flanken of smalle pulsen weer te geven. Zoomen op het scherm kan ontbrekende samples niet reconstrueren.
- Controleer de geselecteerde instelling, acquisitie, resultaatplot, zichtbaarheid van de legenda, eenheden en asbereik.
- Gebruik voor AC voldoende punten rond een smalle resonantie en de juiste verhouding tussen ingang en uitgang.
- Als de run is gestopt of mislukt, controleer dan welke gegevens daadwerkelijk beschikbaar zijn; een gedeeltelijke curve is geen voltooide proef.

## Grafieken of probemetingen zijn verouderd
{: #charts-or-probe-readings-are-stale}

Als u bedrading, waarden, modeltekst of instellingen bewerkt, moet u opnieuw **Run (Uitvoeren)** kiezen. Opgeslagen acquisities beschrijven hun oorspronkelijke invoer. Een geschiedenisselectie maakt wijzigingen in de tekening niet ongedaan. Een meegeleverde zelfstudie kan worden geopend met een bewaard referentieresultaat, voordat u zelf iets uitvoert.

Gebruik **Simulation → Show charts (Simulatie → Grafieken tonen)** of in Desktop **View → Show Charts (Beeld → Grafieken tonen)** als het paneel verborgen is. Als u een automatische probegrafiek verwijdert, blijft die verwijderd totdat u deze expliciet opnieuw toevoegt. Een losgemaakt grafiekvenster keert terug naar het paneel wanneer u het sluit.

## Een meting is niet beschikbaar
{: #a-measurement-is-unavailable}

Controleer de signaalbinding, eenheid, meetvenster, drempel en expliciete begin- en eindniveaus. Voor tijdmetingen zijn volledige doorgangen/cycli nodig. Een uitdempmmeting moet eindigen binnen de opgegeven eindband. Voor de afsnijfrequentie zijn de gevraagde doorgang en de versterkingsreferentie nodig; voor de bandbreedte zijn twee doorgangen nodig. Een resonantie op de grens van de sweep is niet opgelost. Niet-ondersteunde stroom-/vermogensvectoren van apparaten worden niet gegist.

Een niet-beschikbare eis geldt niet als geslaagd. Exporteer de voorwaarden en foutstatus met studierapporten en houd niet-geconvergeerde tolerantiesituaties zichtbaar. Als een studie geen evalueerbare eisen heeft, kan de opbrengst niet worden geschat.

## Een onderzoek opslaan en reproduceren
{: #saving-and-reproducing-an-investigation}

Bewaar de tekening, modelbijlagen, analyse-instellingen, broninstellingen, temperatuur en relevante acquisitie bij elkaar. Als u hebt opgeslagen zonder numerieke resultaten, of deze hebt verwijderd om de bestandsgrootte te verkleinen, voer de simulatie dan opnieuw uit om de grafieken terug te krijgen. Bewaarde momentopnamen van scalaire waarden/rapporten herstellen de ontbrekende golfvormarrays niet.

In een reproduceerbaar rapport staan de modelaannames, engine, het meetvenster en de voorwaarden vermeld. Vergelijk met de [verwachte waarden uit de zelfstudie](../Simulation-Tutorials/) en de officiële [ngspice-handleiding](https://ngspice.sourceforge.io/docs.html) wanneer u een probleem met de simulatortaal isoleert.
