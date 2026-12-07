---
layout: default
---
# Symboles
{: #symbols}

<aside class="manual-ai-callout" markdown="1">

[Générer un symbole avec AI](../AI-Assistant/#create-a-symbol-from-a-datasheet)

Demandez à l’assistant TinyCAD de créer et de placer un symbole modifiable pour une pièce et un boîtier spécifiques. Téléversez une fiche technique ou utilisez une connexion ChatGPT avec accès au Web pour lui demander de trouver la fiche technique du fabricant. Vérifiez le brochage avant de câbler le symbole.

</aside>

Les symboles sont les éléments constitutifs fondamentaux d’un schéma TinyCAD. Vous placez des symboles depuis des bibliothèques, définissez leurs attributs, puis reliez leurs broches pour créer un circuit électriquement valide.

Le sélecteur de bibliothèques à gauche propose trois sources : **Standard** pour les bibliothèques fournies, **En ligne** pour la recherche sur TinyCAD.net et **Mes bibliothèques** pour vos propres fichiers de bibliothèque.

## Trouver un symbole
{: #find-a-symbol}

### Utiliser les bibliothèques fournies
{: #use-the-bundled-libraries}

Sélectionnez **Standard**, puis choisissez une collection sous **Choisir une bibliothèque standard**. Parcourez ses composants ou saisissez un nom dans **Rechercher dans les bibliothèques...** pour filtrer la collection sélectionnée. Vous pouvez changer de collection sans supprimer les symboles déjà placés dans votre dessin.

Les [bibliothèques fournies](../Bundled-Libraries/) comprennent des composants de circuit modélisés ainsi que des équipements physiques pour les schémas de réseau, de systèmes embarqués, audio, de laboratoire, de commande de mouvement et solaires. Elles sont incluses avec TinyCAD dans le navigateur et l’application de bureau ; aucun compte, téléchargement séparé ni importation de bibliothèque n’est nécessaire. Consultez le guide des bibliothèques pour connaître le contenu et l’utilité de chaque collection.

### Rechercher en ligne
{: #search-online}

Si les collections fournies ne contiennent pas ce qu’il vous faut, sélectionnez **En ligne** et saisissez le nom d’un composant ou sa référence dans **Rechercher dans les bibliothèques...**. TinyCAD recherche dans la collection de symboles TinyCAD.net et affiche les symboles correspondants avec un aperçu graphique. La recherche en ligne nécessite une connexion Internet.

Sélectionnez un résultat pour examiner son aperçu et sa description, puis faites glisser son dessin dans votre schéma. Il n’est pas nécessaire de télécharger une bibliothèque séparée au préalable. Vérifiez que les noms et les numéros des broches correspondent au composant et au boîtier que vous comptez utiliser.

### Si vous ne trouvez pas le symbole souhaité
{: #if-you-cannot-find-the-symbol-you-want}

Utilisez [Bibliothèques de symboles personnalisées](../Custom-symbol-libraries/) pour créer une bibliothèque `.tclib` ou en ouvrir une que vous possédez déjà. Vos bibliothèques sont accessibles dans **Mes bibliothèques**, dans le sélecteur.

Vous pouvez dessiner un nouveau symbole ou adapter une copie d’un symbole existant approprié ; consultez [Modifier un symbole](../Editing-a-Symbol/) pour en savoir plus sur ses éléments graphiques, ses broches et ses propriétés. Vous pouvez également [importer des symboles depuis KiCad](../Importing-Symbols-from-KiCAD/) dans une bibliothèque personnalisée. Les bibliothèques fournies sont en lecture seule ; conservez donc vos propres définitions dans une bibliothèque personnalisée.

## Placer le symbole choisi
{: #place-the-chosen-symbol}

1. Choisissez **Standard**, **En ligne** ou **Mes bibliothèques**, puis parcourez ou recherchez dans cette source.
2. Sélectionnez un résultat pour examiner son aperçu agrandi et sa description.
3. Faites glisser le dessin du symbole depuis la liste ou l’aperçu vers le schéma, puis positionnez-le sur la grille.
4. Appuyez sur **Échap** ou cliquez avec le bouton droit lorsque vous avez terminé de placer les copies.

La vidéo ci-dessous montre comment trouver et placer un symbole. Pour en savoir plus sur la navigation dans le sélecteur et sa gestion, consultez [Utiliser les bibliothèques de symboles](../Using-Symbol-Libraries/).

{% include video-player.html
	src="/v4/Images/video/Video 6.mp4"
	width=1280
	height=822
	caption="Tutoriel vidéo montrant comment trouver et placer un symbole."
%}



## Orientation lors du placement
{: #orientation-while-placing}

Lors du placement d’un symbole, définissez son orientation à l’aide des boutons de rotation et de retournement de la barre d’outils.

<img src="/v4/Images/media/image5.png" alt="Rotate and flip controls used to change symbol orientation" />


## Modifier et déplacer le texte des symboles
{: #editing-and-moving-symbol-text}

Après le placement, vous pouvez déplacer le symbole entier en le faisant glisser.

Vous pouvez également déplacer indépendamment les champs de texte du symbole (par exemple, valeur/nom/référence) en sélectionnant le symbole et en faisant glisser chaque champ vers un emplacement plus approprié.

Vous pouvez modifier le texte en cliquant dessus.

{% include video-player.html
	src="/v4/Images/video/Video 1.mp4"
	width=284
	height=248
	caption="Tutoriel vidéo montrant comment modifier et repositionner le texte d’un symbole."
%}

## Attributs des symboles dans un schéma
{: #symbol-attributes-in-a-schematic}

Les symboles placés comportent généralement les attributs clés suivants :

- **Nom/Valeur** : nature de la pièce (par exemple `10k`, `100nF`, type de dispositif)
- **Référence** : désignation unique dans la feuille/le projet (par exemple `R1`, `U3`)
- **Boîtier** (facultatif) : identifiant d’empreinte/de boîtier utilisé lors des exportations en aval

Les champs de référence doivent rester uniques. Les outils TinyCAD peuvent aider à générer automatiquement les références ou à les réannoter au besoin.

Utilisez **Ajouter un attribut** dans **Propriétés du symbole** pour ajouter des champs d’approvisionnement tels que **Notes d’achat** et **Référence fabricant**. Le [guide de la nomenclature](../Bill-Of-Materials/#add-purchasing-information-to-a-symbol) explique les champs disponibles et comment les inclure dans le résultat.

## Modifier la police et la taille des attributs de symbole
{: #change-the-font-and-size-of-symbol-attributes}

Sélectionnez un ou plusieurs symboles et ouvrez **Taille du texte** dans **Propriétés du symbole**. Définissez la police ou la taille d’un attribut visible tel que **Réf.**, **Nom** ou un attribut personnalisé. **Réinitialiser** rétablit les paramètres par défaut du dessin pour l’attribut. La modification de la police ou de la taille ne change ni la valeur ni la position du texte.

Choisissez **Valeurs par défaut** dans le même onglet pour définir la police et la taille par défaut pour toutes les feuilles du dessin. Les symboles existants et nouvellement placés héritent de ces paramètres, sauf s’ils disposent d’une surcharge individuelle.

## Pages connexes
{: #related-pages}

- [Fils](../Wires/)
- [Étiquettes](../Labels/)
- [Absences de connexion](../No-Connects/)
- [Modifier un symbole](../Editing-a-Symbol/)

- Retour à [Dessin](../User-guide/)
- Retour à [Sommaire de la v4](../CONTENTS/)
