---
layout: default
---
# Stuklijst
{: #bill-of-materials}

<aside class="manual-ai-callout" markdown="1">

[Stuklijstkenmerken invullen met AI](../AI-Assistant/#attach-datasheets-and-circuit-images)

Vraag de TinyCAD-assistent via een ChatGPT-verbinding met internettoegang om onderdelen op te zoeken en stuklijstkenmerken bij te werken in uw geopende schema. Vermeld de website van de leverancier van uw voorkeur, zodat de assistent daar artikelnummers, stukprijzen en productlinks kan opzoeken.

</aside>

De stuklijst (BOM) bevat de onderdelen in een schema, groepeert overeenkomende componenten en berekent de totale prijzen die u invoert. In [Projectmodus](../Projects/) bevat een stuklijst die is gegenereerd op basis van een bovenliggend schema ook componenten uit de gekoppelde tekeningen.

## Aankoopgegevens aan een symbool toevoegen
{: #add-purchasing-information-to-a-symbol}

Selecteer een geplaatst symbool en open **Kenmerk toevoegen** in **Symboleigenschappen**. Kies een veld in het menu en voer vervolgens de waarde ervan in de eigenschappentabel in. Elk veld is optioneel.

| Symboolkenmerk | Wat u invult |
| --- | --- |
| **Fabrikantonderdeelnummer** | Het onderdeelnummer dat de fabrikant heeft toegewezen. |
| **Aankoopnotities** | Bestelinstructies, zoals een minimale bestelhoeveelheid of een aanvaardbaar alternatief. |
| **Leverancier** | De leverancier bij wie u het onderdeel wilt bestellen. |
| **SKU** | De bestelcode van de leverancier. |
| **Prijs** | De prijs voor één onderdeel, met een decimaalteken, zoals `0.08`. Gebruik in het hele ontwerp dezelfde valuta. |
| **Weblink** | Een link naar de productvermelding van de leverancier of de productpagina van de fabrikant. |

![Het menu Kenmerk toevoegen in Symboleigenschappen met Aankoopnotities en Fabrikantonderdeelnummer](/v4/Images/bom/symbol-attributes.png)

## Kolommen kiezen en de stuklijst genereren
{: #choose-columns-and-generate-the-bom}

1. Kies in TinyCAD Desktop **Extra → Stuklijst** in het applicatiemenu. Kies in TinyCAD Web of Workspace **Bestand → Stuklijst** op de editorwerkbalk.
2. Gebruik bij **Stuklijstkolommen kiezen** de optie **Kolom toevoegen** om een veld op te nemen. Sleep een rij aan het handvat links ervan om de uitvoervolgorde te wijzigen. U kunt ook de pijlen omhoog en omlaag gebruiken. Beweeg de muisaanwijzer over een rij of selecteer deze om de pijlen en de prullenbakknop weer te geven, waarmee u die kolom verwijdert.
3. Selecteer **Stuklijst genereren**. Sla het schema op om de kolomselectie en -volgorde te bewaren in het bestand `.dsn` of `.dzn`.

![Dialoogvenster Stuklijstkolommen kiezen met de rij Fabrikantonderdeelnummer geselecteerd en de knoppen voor verplaatsen en verwijderen zichtbaar](/v4/Images/bom/bom-columns.png)

De beschikbare kolommen zijn **Referentie**, **Aantal**, **Naam**, **Leverancier**, **SKU**, **Fabrikantonderdeelnummer**, **Aankoopnotities**, **Stukprijs**, **Weblink** en **Totale kosten**. **Stukprijs** is afkomstig van het symboolkenmerk **Prijs**. **Totale kosten** telt de prijzen op van alle onderdelen in de rij. Het **Eindtotaal** onderaan telt de beschikbare prijzen bij elkaar op, inclusief prijzen van onderdelen waarvan de kolom **Stukprijs** verborgen is. Bij ontbrekende prijzen blijven de betreffende kostencellen leeg.

### Hoe TinyCAD onderdelen groepeert
{: #how-tinycad-groups-parts}

Afzonderlijke fysieke onderdelen delen een rij wanneer hun waarden overeenkomen in de geselecteerde detailkolommen. **Referentie**, **Aantal** en **Totale kosten** worden voor de groep berekend. Zo worden twee identieke weerstanden weergegeven als **R1, R2** met een aantal van **2**. Als de weerstanden verschillende aankoopnotities hebben, geeft de kolom **Aankoopnotities** elke weerstand een eigen rij. Als u die kolom verbergt, kunnen ze één rij delen wanneer de andere geselecteerde details overeenkomen.

Bij een meerledig symbool telt TinyCAD de fysieke behuizing één keer. Als **U6A** en **U6B** alleen verschillen in aankoopnotities, toont de stuklijst één rij **U6** en worden de afwijkende notities per eenheid vermeld wanneer **Aankoopnotities** is geselecteerd. Als een ander geselecteerd detail verschilt, toont TinyCAD afzonderlijke rijen in volgorde van eenheid, bijvoorbeeld eerst **U6A** en vervolgens **U6B**. Alleen de eerste rij bevat het aantal en de kosten.

## Normale modus (een zelfstandige tekening)
{: #normal-mode-a-standalone-drawing}

De stuklijst wordt als extra blad **BOM** in het tekeningenvenster geopend. Gebruik **Opslaan als** op de BOM-werkbalk om een afzonderlijk CSV-bestand op te slaan. **Opslaan** is beschikbaar zodra TinyCAD een exportlocatie heeft onthouden. Gebruik in de lokale-bestandsmodus van de browser **BOM downloaden**. Selecteer **BOM sluiten** om terug te keren naar het schema.

![Zelfstandig BOM-blad met R1 en R2 gegroepeerd met een aantal van twee, totale kosten van 0.16 en de BOM-werkbalk](/v4/Images/bom/standalone-bom.png)

## Projectmodus
{: #project-mode}

De stuklijst wordt geopend als een afzonderlijk, niet-opgeslagen **CSV**-bestandstabblad naast het schema. De stip op het tabblad geeft niet-opgeslagen wijzigingen aan. Gebruik **Opslaan** of **Alles opslaan** om het CSV-bestand in het project te bewaren. Het schema en het CSV-bestand zijn afzonderlijke bestanden; sla dus ook het schema op als u de instellingen van de stuklijst wilt behouden.

![Projectwerkruimte met een niet-opgeslagen CSV-tabblad Parts example naast het bronschema en de stuklijst geopend in de tabelweergave](/v4/Images/bom/project-bom.png)

### CSV-kolommen weergeven en de breedte ervan aanpassen
{: #view-and-resize-csv-columns}

CSV-bestanden worden standaard geopend in de weergave **Tabel**, met kolomkoppen die zichtbaar blijven terwijl u bladert. Schakel over naar **Tekst** om de inhoud van het CSV-bestand te bewerken.

Kolommen krijgen aanvankelijk een breedte die is gebaseerd op de inhoud, met een maximum van ongeveer 250 pixels. Sleep de rechterrand van een kolomkop om de breedte aan te passen, of focus de scheidingslijn en gebruik de pijltoetsen Links en Rechts. Pas bij een gegenereerde projectstuklijst de kolombreedte aan terwijl het bronschema geopend is en sla vervolgens het schema op om die breedtes opnieuw te gebruiken wanneer u er de volgende keer een stuklijst van genereert.

- Terug naar [Tekening](../User-guide/)
- Terug naar [inhoudsopgave v4](../CONTENTS/)
