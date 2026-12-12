---
layout: default
---
# Modifier les valeurs, les références et les attributs
{: #change-values-references-and-attributes}

Sélectionnez un composant sur le schéma. Les modifications effectuées ici s’appliquent à cet emplacement. Pour modifier les éléments que vous pourrez placer dans de futurs dessins, [modifiez le symbole de la bibliothèque](../Editing-a-Symbol/).

## Modifier une résistance
{: #change-one-resistor}

1. Sélectionnez la résistance et repérez **Name** et **Ref** dans le panneau **Symbol** situé en bas.
2. Définissez **Name** sur `10k` et **Ref** sur une référence inutilisée, telle que `R3`. Utilisez les commandes de visibilité pour les afficher.
3. Désélectionnez le composant. Vérifiez que le texte est lisible et [recherchez R3](../Searching-your-Drawing/) pour le retrouver.

![Résistance sélectionnée avec Ref R3, Name 10k, Package et les cases à cocher Show dans Symbol Properties](/v4/Images/tasks/resistor.png)

## Modifier et déplacer le texte d’un symbole
{: #editing-and-moving-symbol-text}

Après le placement, vous pouvez déplacer le symbole entier en le faisant glisser.

Vous pouvez également déplacer indépendamment les champs de texte du symbole (par exemple, valeur/nom/référence) en sélectionnant le symbole et en faisant glisser chaque champ vers un emplacement plus approprié.

Vous pouvez modifier le texte en cliquant dessus.

{% include video-player.html
	src="/v4/Images/video/Video 1.mp4"
	width=284
	height=248
	caption="Démonstration vidéo montrant comment modifier et repositionner le texte d’un symbole."
%}

## Attributs des symboles dans un schéma
{: #symbol-attributes-in-a-schematic}

Les symboles placés comportent généralement les principaux attributs suivants :

- **Name/Value** : désignation du composant (par exemple `10k`, `100nF`, type de dispositif)
- **Reference** : identifiant unique dans la feuille/le projet (par exemple `R1`, `U3`)
- **Package** (facultatif) : identifiant de l’empreinte/du boîtier utilisé lors des exportations ultérieures

[Complétez les références manquantes](../Annotate-Symbols/#fill-in-missing-numbers) dans l’ensemble du dessin ou [utilisez l’outil de numérotation des références](../Annotate-Symbols/#use-the-reference-painter) pour numéroter les composants dans l’ordre des clics. Vérifiez **Package** pour chaque composant placé avant [l’exportation vers PCB](../PCB-Preparation/).

Utilisez **Add Attribute** dans **Symbol Properties** pour ajouter des champs d’achat tels que **Purchasing Notes** et **Manufacturer Part Number**. Le [guide de la nomenclature](../Bill-Of-Materials/#add-purchasing-information-to-a-symbol) explique les champs disponibles et comment les inclure dans le résultat.

## Modifier la police et la taille des attributs d’un symbole
{: #change-the-font-and-size-of-symbol-attributes}

Sélectionnez un ou plusieurs symboles et ouvrez **Text Size** dans **Symbol Properties**. Définissez la police ou la taille d’un attribut visible tel que **Ref**, **Name** ou un attribut personnalisé. **Reset** rétablit les paramètres par défaut du dessin pour l’attribut. La modification de la police ou de la taille conserve la valeur et la position du texte.

Choisissez **Defaults** dans le même onglet pour définir la police et la taille par défaut de toutes les feuilles du dessin. Les symboles existants et nouvellement placés héritent de ces paramètres, sauf s’ils disposent d’une valeur de remplacement individuelle.
