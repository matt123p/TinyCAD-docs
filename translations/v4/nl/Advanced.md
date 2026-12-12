---
layout: default
---
# Onderdelenlijsten en ontwerpbestanden genereren
{: #generating-parts-lists-and-design-files}

[Controleer eerst het circuit](../Checking/). Kies de uitvoer op basis van wat de ontvanger nodig heeft.

| Ontvanger of taak | Wat u moet maken |
| --- | --- |
| Onderdelen bestellen of kosten schatten | [Genereer een stuklijst (Generate a bill of materials)](../Bill-Of-Materials/). Voeg velden toe voor leverancier, onderdeelnummer en prijs en sla de CSV op. |
| Verbindingen overbrengen naar een PCB-tool | [Bereid referenties en footprints voor (Prepare references and packages)](../PCB-Preparation/) en [exporteer vervolgens de netlijst (export the netlist)](../Generate-Netlist/) in de indeling van de bestemmingstool. |
| Een externe simulator uitvoeren | [Exporteer een SPICE-netlijst (Export a SPICE netlist)](../SPICE-output/#inspect-and-export-a-spice-netlist) en controleer de modelafhankelijkheden. |
| Digitale hardware beschrijven | [Bereid de symbolen voor en genereer VHDL (Prepare the symbols and generate VHDL)](../VHDL-output/). |
| Een circuit opnemen in een rapport | [Druk af of exporteer als PDF of SVG (Print or export PDF or SVG)](../Printing/). |

<aside class="manual-ai-callout" markdown="1">

**AI-assistent · TinyCAD Desktop**

**Onderdelen en prijzen opzoeken voor uw BOM**

Als zoeken op internet is ingeschakeld, kunt u de assistent vragen leverancierscodes en stukprijzen op te zoeken. Controleer de gevonden resultaten voordat de assistent de inkoopvelden invult.

[Verbind de AI-assistent (Connect the AI assistant)](../AI-Setup/)
[Prijs onderdelen en genereer een BOM (Price parts and generate a BOM)](../AI-Tasks/#research-parts-for-a-bill-of-materials)

</aside>

Gebruik tijdens het bewerken de [live Netlijstweergave (live Netlist view)](../Netlist-Editor/) om te controleren welke pinnen met elkaar verbonden zijn. U kunt ook [een simulatie uitvoeren in TinyCAD (run a simulation inside TinyCAD)](../Simulation/) zonder een bestand te exporteren.

Sla ook de oorspronkelijke tekening op. Een stuklijst of geëxporteerde netlijst kan de lay-out van uw schema niet herstellen.
