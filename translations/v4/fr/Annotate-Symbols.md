---
layout: default
---
# Numéroter les composants
{: #number-components}
{: #number-components-automatically-with-annotate-symbols}

Deux résistances peuvent toutes deux être de **1 kΩ**. Leurs références, telles que **R1** et **R2**, permettent de les distinguer dans le dessin, la liste des composants et la netlist. **R?** signifie qu’une résistance doit encore recevoir un numéro.

Utilisez **Annoter les symboles** pour [attribuer les numéros manquants](#fill-in-missing-numbers) dans tout un dessin, ou [utiliser le pinceau de référence](#use-the-reference-painter) pour choisir vous-même l’ordre.

TinyCAD numérote les composants de haut en bas sur chaque feuille. Lorsque les centres des symboles sont alignés, il procède de gauche à droite. Chaque préfixe possède sa propre séquence : R1 et R2 peuvent donc se trouver de part et d’autre de C1.

## Attribuer les numéros manquants
{: #fill-in-missing-numbers}

1. Enregistrez une copie si le dessin comporte déjà une liste de composants ou une implantation de PCB.
2. Dans TinyCAD Desktop, choisissez **Outils → Annoter les symboles (Tools → Annotate Symbols)**. Dans le navigateur, choisissez **Fichier → Annoter les symboles (File → Annotate Symbols)**.
3. Choisissez **Ajouter les références** et **Références non numérotées**. Laissez **Valeur de départ** à **0** pour continuer à partir du numéro existant le plus élevé pour chaque préfixe.
4. Choisissez **Toutes les feuilles** pour tenir compte des numéros de l’ensemble du dessin. **Cette feuille** ne vérifie que la feuille active ; des numéros utilisés sur d’autres feuilles peuvent donc être réattribués.
5. Sélectionnez **OK**. Vérifiez que les points d’interrogation ont disparu et que les références existantes n’ont pas changé.

![Boîte de dialogue Annoter les symboles, avec Ajouter des références, une valeur de départ de 0, Références non numérotées et Toutes les feuilles sélectionnés](/v4/Images/tasks/number-dialog.png)

<details markdown="1">
<summary>Voir comment TinyCAD numérote trois résistances</summary>

La première résistance possède déjà une référence. Les deux autres affichent toujours **R?**.

![Trois résistances portant les références R1, R? et R?](/v4/Images/tasks/number-before.png)

**Références non numérotées** conserve **R1** et attribue **R2** et **R3** aux deux autres.

![Les mêmes trois résistances portant les références R1, R2 et R3](/v4/Images/tasks/number-after.png)

</details>

## Utiliser le pinceau de référence
{: #use-the-reference-painter}

Utilisez le pinceau lorsque la numérotation doit suivre un parcours dans le circuit. Par exemple, vous pouvez numéroter les composants de l’entrée vers la sortie, même si vous les avez placés dans un ordre différent.

1. Ouvrez **Annoter les symboles** depuis **Outils (Tools)** dans Desktop ou **Fichier (File)** dans le navigateur.
2. Définissez la **Valeur de départ** sur le plus petit numéro à utiliser. Laissez-la à **0** pour commencer la numérotation à 1.
3. Sélectionnez **Attribuer les références par clic**. Le curseur se transforme en réticule.
4. Faites un **clic gauche** sur chaque symbole dans l’ordre souhaité. TinyCAD attribue immédiatement un numéro, même si le symbole en possède déjà un. Faites un **clic droit** sur un symbole pour effacer son numéro, par exemple pour passer de **R10** à **R?**.
5. Appuyez sur <kbd>Échap</kbd> ou sélectionnez **Terminer l’attribution des références** dans la barre d’outils. Utilisez **Annuler (Undo)** ou **Rétablir (Redo)** pour annuler ou répéter les modifications une par une.

Le pinceau ne vérifie que la **feuille active**. Pour chaque préfixe, il examine les autres symboles et continue après le numéro le plus élevé, en utilisant la valeur de départ comme minimum. Si vous avez besoin de références uniques sur plusieurs feuilles, vérifiez l’absence de doublons avant l’exportation.

Dans cet exemple, la valeur de départ est **10**. Cliquez d’abord sur la résistance de droite pour lui attribuer **R10**, puis sur celle du milieu pour lui attribuer **R11**. La résistance de gauche conserve **R1**.

![Pinceau de référence actif, avec R1 à gauche, R11 au milieu et R10 à droite](/v4/Images/tasks/reference-painter.png)

Pour les [composants multiparts](../Multi-part-symbols/), les portes interchangeables d’un même composant peuvent partager un numéro de boîtier. Le pinceau attribue la prochaine unité disponible dans le dernier boîtier avant d’en commencer un autre. Les composants ayant des contours différents conservent l’unité sélectionnée.

## Modifier les numéros existants
{: #change-existing-numbers}

Pour modifier plusieurs références à la fois, ouvrez **Annoter les symboles**, choisissez l’action et la portée, puis sélectionnez **OK**.

| Objectif | Choix |
| --- | --- |
| Renuméroter tous les composants dans la portée définie | Choisissez **Ajouter les références** et **Toutes les références**. Les numéros existants peuvent changer. |
| Renuméroter une famille | Choisissez **Ajouter les références** et **Références correspondantes**. Saisissez un préfixe tel que **R?**. Vérifiez qu’il n’existe pas d’autres préfixes commençant également par R. |
| Commencer à un numéro donné | Saisissez une **Valeur de départ** telle que **101**. Vérifiez qu’elle n’entre pas en conflit avec les numéros que vous conservez. |
| Effacer la numérotation | Choisissez **Supprimer les références** et vérifiez la portée avant de confirmer. Une référence telle que **R12** redevient **R?**. |

Pour attribuer un numéro spécifique, [modifiez le champ Ref du composant](../Component-properties/).

Après la renumérotation, [vérifiez les réseaux](../Netlist-Editor/) et régénérez les [listes de composants et fichiers de conception concernés](../Advanced/). Comparez les références avec celles de toute carte existante avant de transmettre la conception.
