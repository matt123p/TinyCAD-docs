---
layout: default
---
# Meeronderdelige componenten maken
{: #create-multi-part-components}

## Meerledige symbolen (delen per behuizing)
{: #multi-part-symbols-parts-per-package}

TinyCAD ondersteunt componenten met meerdere logische eenheden in één behuizing (bijvoorbeeld
quadpoorten).

Er worden twee typen meerledige symbolen gebruikt:

1. **Homogene** meerledige symbolen:
	 - de delen hebben dezelfde omtrek,
	 - verschillen meestal alleen in pinnummers.
2. **Heterogene** meerledige symbolen:
	 - de delen kunnen verschillende omtrekken hebben,
	 - de delen kunnen ook verschillende pinsets/functies hebben.

Gebruik homogene delen wanneer de delen onderling uitwisselbaar zijn; gebruik heterogene delen wanneer elk deel
een eigen functie heeft.

### Workflow voor meerledige symbolen
{: #multi-part-workflow}

1. Bepaal eerst of de delen homogeen of heterogeen zijn.
2. Stel het aantal delen per behuizing in.

Voor homogene delen:
- Het eerste deel bepaalt de vorm van het symbool en de plaatsing van de pinnen

Voor heterogene delen:
- Je kunt voor elk deel een andere vorm tekenen

## Controleer de behuizing
{: #check-the-package}

Teken voor een quadpoort één poort en gebruik de tabel van de fabrikant om de ingangs- en uitgangsnummers voor elk van de vier delen toe te wijzen. Controleer [voedingspinnen](../Symbol-pins/#power-and-hidden-pins) aan de hand van hetzelfde behuizingsdiagram.

<details markdown="1">
<summary>Twee poorten in een behuizing met 14 pinnen vergelijken</summary>

Selecteer **Part A**. De eerste poort gebruikt pinnen 1 en 2 voor de ingangen en pin 3 voor de uitgang.

![Deel A van een quad-NAND-poort met pinnen 1, 2 en 3 en de gedeelde voedingspinnen 7 en 14](/v4/Images/tasks/unit-a.png)

Selecteer **Part B**. De tweede poort gebruikt pinnen 4 en 5 voor de ingangen en pin 6 voor de uitgang. Beide poorten behoren tot hetzelfde component.

![Part B geselecteerd in hetzelfde bibliotheekcomponent met pinnummers 4, 5 en 6](/v4/Images/tasks/unit-b.png)

</details>

Sla de bibliotheek op. Plaats de eenheden in een testschema, [controleer de referenties](../Annotate-Symbols/) en inspecteer de pinnummers in de [netlist](../Netlist-Editor/). Controleer of de [onderdelenlijst](../Bill-Of-Materials/) de fysieke behuizing correct telt.
