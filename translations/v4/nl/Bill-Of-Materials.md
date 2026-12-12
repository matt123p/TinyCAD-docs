---
layout: default
---
# Een stuklijst genereren
{: #generate-a-bill-of-materials}
{: #generate-and-cost-a-bill-of-materials}

Maak een onderdelenlijst van uw schema en sla deze op als CSV. Voeg stukprijzen toe om de totale kosten te schatten.

## De onderdelenlijst genereren
{: #generate-the-parts-list}
{: #choose-columns-and-generate-the-bom}

1. Open uw schema en [controleer de nummering](../Annotate-Symbols/). Open bij een project met gekoppelde tekeningen het **hoofdschema** om de onderliggende componenten op te nemen.
2. Kies **Tools → Bill of Materials** in Desktop, of **File → Bill of Materials** in TinyCAD Web en Workspace.
3. Selecteer **Add column** om de gewenste velden toe te voegen. Sleep de rijen om de kolommen in de juiste volgorde te zetten.
4. Selecteer **Generate BOM**. Controleer de aantallen aan de hand van uw tekening.

<aside class="manual-ai-callout" markdown="1">

**AI-assistent · TinyCAD Desktop**

**Onderdelen en prijzen voor uw BOM opzoeken**

Schakel webzoeken in en vraag de assistent om leverancierscodes en stukprijzen te zoeken. Controleer de overeenkomsten voordat de assistent de inkoopvelden invult.

[De AI-assistent koppelen](../AI-Setup/)
[Onderdelen prijzen en een BOM genereren](../AI-Tasks/#research-parts-for-a-bill-of-materials)

</aside>

![Dialoogvenster BOM-kolommen kiezen, met de rij Manufacturer Part Number geselecteerd en de knoppen voor verplaatsen en verwijderen zichtbaar](/v4/Images/bom/bom-columns.png)

Gebruik de pijlen omhoog en omlaag om kolommen te verplaatsen, of de prullenbakknop om een kolom te verwijderen. Beweeg de aanwijzer over een rij of geef de rij focus om de bedieningselementen weer te geven. Sla uw tekening op om de kolominstellingen te bewaren.

## De CSV opslaan
{: #save-the-csv}

### Zelfstandige tekening
{: #standalone-drawing}
{: #normal-mode-a-standalone-drawing}

De BOM wordt geopend als een extra werkblad **BOM** in het tekeningvenster. Gebruik **Save As** op de BOM-werkbalk om een afzonderlijke CSV op te slaan. **Save** is beschikbaar zodra TinyCAD een exportlocatie heeft onthouden. Gebruik in de lokale-bestandsmodus van de browser **Download BOM**. Selecteer **Close BOM** om terug te keren naar het schema.

![Zelfstandig BOM-werkblad met R1 en R2 gegroepeerd met een aantal van twee, totale kosten van 0.16 en de BOM-werkbalk](/v4/Images/bom/standalone-bom.png)

### Projectmodus
{: #project-mode}

De BOM wordt geopend als een afzonderlijk, niet-opgeslagen tabblad met een **CSV**-bestand naast het schema. De stip op het tabblad geeft niet-opgeslagen wijzigingen aan. Gebruik **Save** of **Save All** om de CSV in het project op te slaan. Het schema en de CSV zijn afzonderlijke bestanden. Sla daarom ook het schema op als u de BOM-instellingen wilt bewaren.

![Projectwerkruimte met een niet-opgeslagen tabblad Parts example CSV naast het bronschema en de BOM geopend in de tabelweergave](/v4/Images/bom/project-bom.png)

#### CSV-kolommen weergeven en vergroten of verkleinen
{: #view-and-resize-csv-columns}

CSV-bestanden worden standaard geopend in de weergave **Table**, met kolomkoppen die zichtbaar blijven tijdens het scrollen. Schakel over naar **Text** om de CSV-inhoud te bewerken.

Kolommen krijgen aanvankelijk een breedte op basis van de inhoud, met een maximum van ongeveer 250 pixels. Sleep de rechterrand van een kolomkop om de breedte te wijzigen, of geef de scheidingslijn focus en gebruik de pijltoetsen Links en Rechts. Wijzig bij een gegenereerde project-BOM de kolombreedtes terwijl het bronschema open is en sla het schema vervolgens op om die breedtes opnieuw te gebruiken wanneer u er de volgende keer een BOM van genereert.

## Inkoopgegevens aan een symbool toevoegen
{: #add-purchasing-information-to-a-symbol}

Selecteer een geplaatst symbool en open **Add Attribute** in **Symbol Properties**. Kies een veld in het menu en voer de waarde ervan in de eigenschappentabel in. Elk veld is optioneel.

| Symboolattribuut | Wat u moet invullen |
| --- | --- |
| **Manufacturer Part Number** | Het onderdeelnummer dat door de fabrikant is toegekend. |
| **Purchasing Notes** | Bestelinstructies, zoals een minimale bestelhoeveelheid of een aanvaardbaar alternatief. |
| **Vendor** | De leverancier bij wie u wilt bestellen. |
| **SKU** | De bestelcode van de leverancier. |
| **Price** | De prijs voor één onderdeel, met een decimaalteken, zoals `0.08`. Gebruik overal in het ontwerp dezelfde valuta. |
| **Web Link** | Een koppeling naar de aanbieding van de leverancier of de productpagina van de fabrikant. |

![Het menu Add Attribute in Symbol Properties met Purchasing Notes en Manufacturer Part Number](/v4/Images/bom/symbol-attributes.png)

## Het totaal controleren
{: #check-the-total}

De beschikbare kolommen zijn **Reference**, **Quantity**, **Name**, **Vendor**, **SKU**, **Manufacturer Part Number**, **Purchasing Notes**, **Unit Cost**, **Web Link** en **Total Cost**. **Unit Cost** is afkomstig van het symboolattribuut **Price**. **Total Cost** telt de prijzen van alle onderdelen op de rij op. Het **Grand Total** onderaan telt de beschikbare prijzen bij elkaar op, ook de prijzen van onderdelen waarvan de kolom **Unit Cost** verborgen is. Bij ontbrekende prijzen blijven de overeenkomstige kostenvelden leeg.

Controleer op lege prijzen en genereer de lijst opnieuw nadat u de inkoopvelden hebt bijgewerkt.

## Hoe TinyCAD onderdelen groepeert
{: #how-tinycad-groups-parts}

Afzonderlijke fysieke onderdelen delen een rij wanneer hun waarden overeenkomen in de geselecteerde detailkolommen. **Reference**, **Quantity** en **Total Cost** worden voor de groep berekend. Twee identieke weerstanden worden bijvoorbeeld vermeld als **R1, R2** met een aantal van **2**. Als de weerstanden verschillende inkoopnotities hebben, krijgt elke weerstand een eigen rij wanneer **Purchasing Notes** wordt weergegeven. Als u die kolom verbergt, kunnen ze een rij delen wanneer de overige geselecteerde gegevens overeenkomen.

Voor een meerdeelig symbool telt TinyCAD de fysieke behuizing één keer. Als **U6A** en **U6B** alleen verschillen in inkoopnotities, toont de BOM één rij **U6** en worden de afwijkende notities per eenheid aangeduid wanneer **Purchasing Notes** is geselecteerd. Als een ander geselecteerd detail verschilt, toont TinyCAD afzonderlijke rijen in volgorde van eenheid, bijvoorbeeld eerst **U6A** en daarna **U6B**. Alleen de eerste rij bevat het aantal en de kosten.
