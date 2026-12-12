---
layout: default
---
# Rechercher et placer des composants
{: #find-and-place-components}

Les symboles constituent les éléments de base d’un schéma TinyCAD. Vous placez des symboles depuis des bibliothèques, définissez leurs attributs, puis reliez leurs broches pour créer un circuit électriquement valide.

Le sélecteur de bibliothèques à gauche propose trois sources : **Standard** pour les bibliothèques fournies, **Online** pour la recherche sur TinyCAD.net et **My Libraries** pour vos propres fichiers de bibliothèque.

## Rechercher un symbole
{: #find-a-symbol}

### Utiliser les bibliothèques fournies
{: #use-the-bundled-libraries}

Sélectionnez **Standard**, puis choisissez une collection dans **Choose a standard library**. Parcourez ses composants ou saisissez un nom dans **Search libraries...** pour filtrer la collection sélectionnée. Vous pouvez changer de collection sans supprimer les symboles déjà placés dans votre dessin.

Les [bibliothèques fournies](../Bundled-Libraries/) comprennent des composants de circuit modélisés ainsi que des équipements physiques pour les schémas de réseaux, de systèmes embarqués, audio, de laboratoire, de commande de mouvement et solaires. Elles sont fournies avec TinyCAD, dans le navigateur comme dans l’application de bureau ; aucun compte, téléchargement séparé ni importation de bibliothèque n’est nécessaire. Consultez le guide des bibliothèques pour connaître le contenu et l’utilité de chaque collection.

### Rechercher en ligne
{: #search-online}

Si les collections fournies ne contiennent pas ce dont vous avez besoin, sélectionnez **Online** et saisissez le nom ou la référence d’un composant dans **Search libraries...**. TinyCAD recherche dans la collection de symboles TinyCAD.net et affiche les symboles correspondants avec des aperçus graphiques. La recherche en ligne nécessite une connexion Internet.

Sélectionnez un résultat pour examiner son aperçu et sa description, puis faites glisser son dessin dans votre schéma. Il n’est pas nécessaire de télécharger d’abord une bibliothèque séparée. Vérifiez que les noms et numéros des broches correspondent au composant et au boîtier que vous comptez utiliser.

### Si vous ne trouvez pas le symbole souhaité
{: #if-you-cannot-find-the-symbol-you-want}

<aside class="manual-ai-callout" markdown="1">

**Assistant IA · TinyCAD Desktop**

**Générer un symbole de composant**

Joignez la fiche technique et indiquez le boîtier exact. Demandez à l’assistant de dessiner le symbole et d’indiquer le nom de ses broches, puis vérifiez leur brochage avant de les connecter.

[Connecter l’assistant IA](../AI-Setup/)
[Créer un symbole à partir d’une fiche technique](../AI-Tasks/#create-a-symbol-from-a-datasheet)

</aside>

Utilisez les [bibliothèques de symboles personnalisées](../Custom-symbol-libraries/) pour créer une bibliothèque `.tclib` ou en ouvrir une que vous possédez déjà. Vos bibliothèques sont accessibles depuis **My Libraries** dans le sélecteur.

Vous pouvez dessiner un nouveau symbole ou adapter une copie d’un symbole existant approprié ; consultez [Modifier un symbole](../Editing-a-Symbol/) pour en savoir plus sur ses graphiques, ses broches et ses propriétés. Vous pouvez également [importer des symboles depuis KiCad](../Importing-Symbols-from-KiCAD/) dans une bibliothèque personnalisée. Les bibliothèques fournies sont en lecture seule ; conservez donc vos propres définitions dans une bibliothèque personnalisée.

## Placer le symbole choisi
{: #place-the-chosen-symbol}

1. Choisissez **Standard**, **Online** ou **My Libraries**, puis parcourez ou recherchez dans cette source.
2. Sélectionnez un résultat pour examiner son aperçu agrandi et sa description.
3. Faites glisser le dessin du symbole depuis la liste ou l’aperçu vers le schéma, puis positionnez-le sur la grille.
4. Appuyez sur **Escape** ou faites un clic droit lorsque vous avez terminé de placer des copies.

La vidéo ci-dessous montre comment rechercher et placer un symbole. Pour en savoir plus sur la navigation dans le sélecteur et sa gestion, consultez [Utiliser les bibliothèques de symboles](../Using-Symbol-Libraries/).

{% include video-player.html
	src="/v4/Images/video/Video 6.mp4"
	width=1280
	height=822
	caption="Démonstration vidéo montrant comment rechercher et placer un symbole."
%}

## Orientation lors du placement
{: #orientation-while-placing}

Lors du placement d’un symbole, définissez son orientation à l’aide des boutons de rotation et de retournement de la barre d’outils.

<img src="/v4/Images/media/image5.png" alt="Rotate and flip controls used to change symbol orientation" />

## Modifier et déplacer le texte des symboles
{: #editing-and-moving-symbol-text}

[Modifier un composant placé](../Component-properties/) pour déplacer les champs indépendamment.

## Attributs des symboles dans un schéma
{: #symbol-attributes-in-a-schematic}

[Définir les valeurs, les références et les informations de boîtier](../Component-properties/#symbol-attributes-in-a-schematic) avant de générer une liste de pièces.

## Modifier la police et la taille des attributs des symboles
{: #change-the-font-and-size-of-symbol-attributes}

[Modifier la taille de textes individuels ou les valeurs par défaut](../Component-properties/#change-the-font-and-size-of-symbol-attributes).

## Pages associées
{: #related-pages}

- [Fils](../Wires/)
- [Étiquettes](../Labels/)
- [Absences de connexion](../No-Connects/)
- [Modifier un symbole](../Editing-a-Symbol/)
