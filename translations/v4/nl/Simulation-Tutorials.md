---
layout: default
title: Simulation tutorial downloads and resources
---
# Tutorialdownloads en hulpm bronnen
{: #tutorial-downloads-and-resources}

Gebruik deze pagina om een opname of een specifieke tekening en de bijbehorende SPICE-tekst te vinden. Kies voor lessen in de juiste volgorde [een cursus](../Tutorial-Start-Here/) en volg de hoofdstukkenlijst voor [SPICE](../SPICE-Tutorial/) of [XSPICE](../XSPICE-Tutorial/).

Al deze voorbeelden zijn inbegrepen. Gebruik **Voorbeeld openen (Open Example)** in de browser of **Bestand → Voorbeeld openen (File → Open Example)** in Desktop, kies de cursus en tekening en selecteer vervolgens **Tekening openen (Open Drawing)**. Gebruik **Opslaan als (Save As)** om uw wijzigingen te bewaren.

- [Videodemonstraties](#video-walkthroughs)
- [Analoge tekeningen en netlists](#analogue-drawing-downloads)
- [Digitale tekeningen en netlists](#xspice-drawing-downloads)

## Videodemonstraties
{: #video-walkthroughs}

Vijf korte video's demonstreren de stappen waarbij het bekijken van de bedieningselementen het meest helpt.
De video's gebruiken TinyCAD in de browser met meegeleverde ngspice. Speel ze af in de
ingebedde speler van de les of gebruik deze links in een Markdown-viewer:

| Les | Demonstratie |
| --- | --- |
| 1 | [Een spanningsdeler openen, simuleren en wijzigen](/v4/videos/simulation-tutorials/spice/first-run.mp4) |
| 3 | [Broninstellingen en golfvormvoorbeeld](/v4/videos/simulation-tutorials/spice/source-settings.mp4) |
| 4 | [RC-opladen, tijdstap en tijdconstante](/v4/videos/simulation-tutorials/spice/rc-transient.mp4) |
| 5 | [AC-amplitude, dB, fase en afsnijfrequentie](/v4/videos/simulation-tutorials/spice/ac-response.mp4) |
| 6 | [Rimpel van een ingeregelde gelijkrichter meten](/v4/videos/simulation-tutorials/spice/rectifier-ripple.mp4) |

De video's vormen een aanvulling op de schriftelijke instructies en afbeeldingen. Gebruik de hoofdstuktekst voor vergelijkingen, aannames en verwachte waarden. Desktop-menu's verschillen van die in de browser; gebruik daar Bestand → Voorbeeld openen.

## Digitale voorbeelden
{: #digital-examples}
{: #xspice-and-digital-simulation}

XSPICE-voorbeelden vereisen de native engine van TinyCAD Desktop. De gewone SPICE-
voorbeelden gebruiken analoge modellen, maar de numerieke kwalificatie van deze bundel is
uitgevoerd met de meegeleverde native ngspice 47. Een geslaagde native simulatie betekent niet dat elke combinatie van browser en versie is getest.

Schakelschema-afbeeldingen zijn weergegeven op basis van opnieuw geopende TinyCAD-tekeningen. Resultaatafbeeldingen
zijn grafieken van echte solvergegevens, geen met de hand getekende verwachte golfvormen. Bijschriften
geven schermafbeeldingen van de toepassing afzonderlijk aan. Kleine numerieke verschillen ten opzichte van de afgedrukte waarden zijn normaal wanneer het model, de temperatuur, de tijdstap of de engineversie verandert.

## Naslag in de handleiding
{: #manual-reference}

Raadpleeg [Simulatie](/v4/Simulation/) en [Meegeleverde voorbeelden](/v4/Bundled-Examples/) voor actuele bedieningselementen, modellen, analyse-instellingen, grafieken en probleemoplossing. In Desktop zijn deze te openen via **Bestand → Voorbeeld openen (File → Open Example)** en **Beeld → Uitleg weergeven (View → View Explanation)**.

## Downloads van analoge tekeningen
{: #analogue-drawing-downloads}

Gebruik de meegeleverde voorbeeldbrowser of download hier een tekening en open deze in TinyCAD. Netlists worden afzonderlijk als tekst aangeboden.

| Voorbeeld | Tekening | Netlist |
| --- | --- | --- |
| amp-ac | [TinyCAD-tekening](/v4/examples/simulation-tutorials/spice/amp-ac.dzn) | [SPICE-tekst](/v4/examples/simulation-tutorials/spice/amp-ac.cir) |
| amp-bias | [TinyCAD-tekening](/v4/examples/simulation-tutorials/spice/amp-bias.dzn) | [SPICE-tekst](/v4/examples/simulation-tutorials/spice/amp-bias.cir) |
| amp-clipping | [TinyCAD-tekening](/v4/examples/simulation-tutorials/spice/amp-clipping.dzn) | [SPICE-tekst](/v4/examples/simulation-tutorials/spice/amp-clipping.cir) |
| amp-small-signal | [TinyCAD-tekening](/v4/examples/simulation-tutorials/spice/amp-small-signal.dzn) | [SPICE-tekst](/v4/examples/simulation-tutorials/spice/amp-small-signal.cir) |
| controlled-source | [TinyCAD-tekening](/v4/examples/simulation-tutorials/spice/controlled-source.dzn) | [SPICE-tekst](/v4/examples/simulation-tutorials/spice/controlled-source.cir) |
| dc-sweep | [TinyCAD-tekening](/v4/examples/simulation-tutorials/spice/dc-sweep.dzn) | [SPICE-tekst](/v4/examples/simulation-tutorials/spice/dc-sweep.cir) |
| divider | [TinyCAD-tekening](/v4/examples/simulation-tutorials/spice/divider.dzn) | [SPICE-tekst](/v4/examples/simulation-tutorials/spice/divider.cir) |
| rc-ac | [TinyCAD-tekening](/v4/examples/simulation-tutorials/spice/rc-ac.dzn) | [SPICE-tekst](/v4/examples/simulation-tutorials/spice/rc-ac.cir) |
| rc-noise | [TinyCAD-tekening](/v4/examples/simulation-tutorials/spice/rc-noise.dzn) | [SPICE-tekst](/v4/examples/simulation-tutorials/spice/rc-noise.cir) |
| rc-pz | [TinyCAD-tekening](/v4/examples/simulation-tutorials/spice/rc-pz.dzn) | [SPICE-tekst](/v4/examples/simulation-tutorials/spice/rc-pz.cir) |
| rc-step | [TinyCAD-tekening](/v4/examples/simulation-tutorials/spice/rc-step.dzn) | [SPICE-tekst](/v4/examples/simulation-tutorials/spice/rc-step.cir) |
| rc-tf | [TinyCAD-tekening](/v4/examples/simulation-tutorials/spice/rc-tf.dzn) | [SPICE-tekst](/v4/examples/simulation-tutorials/spice/rc-tf.cir) |
| rectifier | [TinyCAD-tekening](/v4/examples/simulation-tutorials/spice/rectifier.dzn) | [SPICE-tekst](/v4/examples/simulation-tutorials/spice/rectifier.cir) |
| source-current | [TinyCAD-tekening](/v4/examples/simulation-tutorials/spice/source-current.dzn) | [SPICE-tekst](/v4/examples/simulation-tutorials/spice/source-current.cir) |
| source-dc | [TinyCAD-tekening](/v4/examples/simulation-tutorials/spice/source-dc.dzn) | [SPICE-tekst](/v4/examples/simulation-tutorials/spice/source-dc.cir) |
| source-exponential | [TinyCAD-tekening](/v4/examples/simulation-tutorials/spice/source-exponential.dzn) | [SPICE-tekst](/v4/examples/simulation-tutorials/spice/source-exponential.cir) |
| source-fm | [TinyCAD-tekening](/v4/examples/simulation-tutorials/spice/source-fm.dzn) | [SPICE-tekst](/v4/examples/simulation-tutorials/spice/source-fm.cir) |
| source-pulse | [TinyCAD-tekening](/v4/examples/simulation-tutorials/spice/source-pulse.dzn) | [SPICE-tekst](/v4/examples/simulation-tutorials/spice/source-pulse.cir) |
| source-pwl | [TinyCAD-tekening](/v4/examples/simulation-tutorials/spice/source-pwl.dzn) | [SPICE-tekst](/v4/examples/simulation-tutorials/spice/source-pwl.cir) |
| source-sine | [TinyCAD-tekening](/v4/examples/simulation-tutorials/spice/source-sine.dzn) | [SPICE-tekst](/v4/examples/simulation-tutorials/spice/source-sine.cir) |
| source-triangle | [TinyCAD-tekening](/v4/examples/simulation-tutorials/spice/source-triangle.dzn) | [SPICE-tekst](/v4/examples/simulation-tutorials/spice/source-triangle.cir) |

## Downloads van XSPICE-tekeningen
{: #xspice-drawing-downloads}

Gebruik de meegeleverde voorbeeldbrowser of download hier een tekening en open deze in TinyCAD. Netlists worden afzonderlijk als tekst aangeboden.

| Voorbeeld | Tekening | Netlist |
| --- | --- | --- |
| logic-buffer | [TinyCAD-tekening](/v4/examples/simulation-tutorials/xspice/logic-buffer.dzn) | [SPICE-tekst](/v4/examples/simulation-tutorials/xspice/logic-buffer.cir) |
| logic-counter | [TinyCAD-tekening](/v4/examples/simulation-tutorials/xspice/logic-counter.dzn) | [SPICE-tekst](/v4/examples/simulation-tutorials/xspice/logic-counter.cir) |
| logic-dff | [TinyCAD-tekening](/v4/examples/simulation-tutorials/xspice/logic-dff.dzn) | [SPICE-tekst](/v4/examples/simulation-tutorials/xspice/logic-dff.cir) |
| logic-filter | [TinyCAD-tekening](/v4/examples/simulation-tutorials/xspice/logic-filter.dzn) | [SPICE-tekst](/v4/examples/simulation-tutorials/xspice/logic-filter.cir) |
| logic-hazard | [TinyCAD-tekening](/v4/examples/simulation-tutorials/xspice/logic-hazard.dzn) | [SPICE-tekst](/v4/examples/simulation-tutorials/xspice/logic-hazard.cir) |
| logic-nand | [TinyCAD-tekening](/v4/examples/simulation-tutorials/xspice/logic-nand.dzn) | [SPICE-tekst](/v4/examples/simulation-tutorials/xspice/logic-nand.cir) |
| logic-unknown | [TinyCAD-tekening](/v4/examples/simulation-tutorials/xspice/logic-unknown.dzn) | [SPICE-tekst](/v4/examples/simulation-tutorials/xspice/logic-unknown.cir) |
