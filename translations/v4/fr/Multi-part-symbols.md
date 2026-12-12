---
layout: default
---
# Créer des composants à plusieurs unités
{: #create-multi-part-components}

## Symboles à plusieurs unités (unités par boîtier)
{: #multi-part-symbols-parts-per-package}

TinyCAD prend en charge les dispositifs comportant plusieurs unités logiques dans un même boîtier (par
exemple, des portes quadruples).

Deux styles de symboles à plusieurs unités sont utilisés :

1. **Symboles homogènes à plusieurs unités** :
	 - les unités partagent le même contour,
	 - elles ne diffèrent généralement que par les numéros de broches.
2. **Symboles hétérogènes à plusieurs unités** :
	 - les unités peuvent avoir des contours différents,
	 - elles peuvent également avoir des jeux de broches et des fonctions différents.

Utilisez le style homogène lorsque les unités sont interchangeables ; utilisez le style hétérogène lorsque chaque unité
remplit une fonction distincte.

### Procédure pour les symboles à plusieurs unités
{: #multi-part-workflow}

1. Déterminez d’abord s’il s’agit d’unités homogènes ou hétérogènes.
2. Définissez le nombre d’unités par boîtier.

Pour les unités homogènes :
- La première unité définit la forme du symbole et la disposition des broches

Pour les unités hétérogènes :
- Vous pouvez dessiner une forme différente pour chaque unité

## Vérifier le boîtier
{: #check-the-package}

Pour une porte quadruple, dessinez une porte et utilisez le tableau du fabricant pour attribuer les numéros d’entrée et de sortie à chacune des quatre unités. Vérifiez les [broches d’alimentation](../Symbol-pins/#power-and-hidden-pins) par rapport au même schéma de boîtier.

<details markdown="1">
<summary>Comparer deux portes dans un boîtier à 14 broches</summary>

Sélectionnez **Unité A (Part A)**. La première porte utilise les broches 1 et 2 pour ses entrées et la broche 3 pour sa sortie.

![Unité A d’une porte NAND quadruple, avec les broches 1, 2 et 3 et les broches d’alimentation communes 7 et 14](/v4/Images/tasks/unit-a.png)

Sélectionnez **Unité B (Part B)**. La deuxième porte utilise les broches 4 et 5 pour ses entrées et la broche 6 pour sa sortie. Les deux portes appartiennent au même composant.

![Unité B sélectionnée dans le même composant de bibliothèque, avec les numéros de broches 4, 5 et 6](/v4/Images/tasks/unit-b.png)

</details>

Enregistrez la bibliothèque. Placez les unités dans un dessin de test, [vérifiez les références](../Annotate-Symbols/) et examinez les numéros de broches dans la [liste de connexions](../Netlist-Editor/). Vérifiez que la [liste des composants](../Bill-Of-Materials/) comptabilise correctement le boîtier physique.
