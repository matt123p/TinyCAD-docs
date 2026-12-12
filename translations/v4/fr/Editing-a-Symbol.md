---
layout: default
---
# Créer ou modifier un symbole
{: #create-or-edit-a-symbol}

## Fonctionnement des symboles dans TinyCAD
{: #how-symbols-work-in-tinycad}

Dessinez le contour à l’aide des outils graphiques habituels et ajoutez des **broches** aux endroits où les fils doivent se connecter. Un fil ou un élément d’alimentation utilisé comme illustration à l’intérieur d’un symbole n’a aucune fonction électrique. Un symbole ne peut pas contenir un autre symbole.

Enregistrez la définition dans une bibliothèque **.tclib** pour la réutiliser. Pour modifier une valeur dans un seul dessin, [modifiez le composant placé](../Component-properties/).

<aside class="manual-ai-callout" markdown="1">

**Assistant IA · TinyCAD Desktop**

**Générer le symbole d’un composant**

Joignez la fiche technique et indiquez le boîtier exact. Demandez à l’assistant de dessiner le symbole et d’étiqueter ses broches, puis vérifiez le brochage avant de câbler le composant.

[Connecter l’assistant IA](../AI-Setup/)
[Créer un symbole à partir d’une fiche technique](../AI-Tasks/#create-a-symbol-from-a-datasheet)

</aside>

## Avant de commencer
{: #before-you-start}

Cette page suppose qu’une bibliothèque est déjà ouverte pour modification. La procédure
pour ouvrir ou créer une bibliothèque dépend de l’utilisation de TinyCAD Web ou de
l’application de bureau. Commencez donc par [Bibliothèques de symboles personnalisées](../Custom-symbol-libraries/).

Si vous souhaitez parcourir les symboles et les placer plutôt que les modifier, consultez [Utiliser les bibliothèques de symboles](../Using-Symbol-Libraries/).

## Ouvrir ou créer le symbole
{: #open-or-create-the-symbol}

1. Ouvrez la bibliothèque.
2. Pour modifier un symbole existant, cliquez dessus dans la liste des symboles de la bibliothèque.
3. Pour créer un symbole, cliquez sur le bouton `+` dans la liste des symboles.
4. Le symbole sélectionné ou nouvellement créé est chargé sur le canevas de l’éditeur.

Vous pouvez ensuite modifier les graphiques, les broches et les attributs du symbole.

{% include video-player.html
	src="/v4/Images/video/Video 12.mp4"
	width=1532
	height=978
	caption="Vidéo explicative montrant comment modifier une bibliothèque."
%}

## Dessiner la forme du symbole (graphiques)
{: #drawing-the-symbol-shape-graphics}

Utilisez les outils de dessin standard pour créer le contour du symbole :

- des lignes/polylignes pour les bords du boîtier,
- des rectangles/ellipses/arcs pour les contours courants de boîtiers,
- du texte pour les marquages internes facultatifs.

Veillez à ce que le symbole reste lisible au niveau de zoom normal du schéma. Les formes simples sont généralement préférables aux illustrations très décoratives.

## Ajouter des broches
{: #adding-pins}

[Ajouter des broches et définir leurs types électriques](../Symbol-pins/). Par exemple, pour créer à partir d’une fiche technique un connecteur à deux broches, dessinez son contour, ajoutez deux broches passives sur la grille et faites correspondre leurs numéros à ceux du dessin du connecteur. Étiquetez clairement la broche 1 afin de pouvoir vérifier l’orientation après le placement.

## Symboles à plusieurs éléments (éléments par boîtier)
{: #multi-part-symbols-parts-per-package}

Pour les portes logiques ou les amplificateurs partageant un même boîtier, [définissez les éléments et vérifiez leur numérotation](../Multi-part-symbols/).

## Attributs et propriétés du symbole
{: #symbol-attributes-and-properties}

Vous pouvez modifier les attributs du symbole dans le panneau **Symbole**, situé dans le **panneau inférieur**.

En plus des graphiques et des broches, définissez soigneusement les attributs du symbole :

- Nom principal du symbole (et alias, le cas échéant),
- Format **Ref** par défaut (par exemple `U?`, `R?`, `C?`),
- **Nom/Valeur** par défaut,
- Attributs/paramètres supplémentaires (par exemple le boîtier/l’empreinte, les champs du
	modèle de simulation ou les métadonnées propres au projet).

## Définir un modèle SPICE
{: #set-a-spice-model}

Sélectionnez le symbole dans une bibliothèque modifiable et ouvrez son onglet **SPICE**. Choisissez **Fourni → Rechercher un modèle SPICE…** pour associer un modèle et vérifier la correspondance des broches, ou **Personnalisé** pour modifier le modèle d’instance et le texte du modèle. Enregistrez la bibliothèque pour appliquer ces paramètres par défaut aux placements ultérieurs. Consultez [Modèles SPICE fournis](../Bundled-SPICE-Models/#set-a-library-default-or-edit-a-custom-copy) pour découvrir le sélecteur, la sélection de modèle et les copies personnalisées.

## Enregistrer, dupliquer, renommer, supprimer
{: #save-duplicate-rename-delete}

Actions courantes de gestion des symboles lors de la modification d’une bibliothèque :

- **Enregistrer/mettre à jour** le symbole actuel pour enregistrer les modifications.
- **Dupliquer** pour créer des variantes (recommandé plutôt que de modifier
	une base de symbole de manière destructive).
- **Renommer** pour uniformiser les noms.
- **Supprimer** les symboles obsolètes (annulez l’action en cas de suppression accidentelle).

Utilisez la duplication pour les variantes de boîtier/de valeur qui partagent les mêmes graphiques, mais diffèrent par leurs valeurs par défaut.

## Liste de vérification avant de publier un symbole
{: #validation-checklist-before-publishing-a-symbol}

Avant d’utiliser largement un symbole, vérifiez les points suivants :

1. Les broches sont alignées sur la grille et faciles à câbler.
2. Les numéros de broche sont complets et uniques pour chaque élément.
3. Les types électriques sont correctement définis pour toutes les broches.
4. Le comportement des broches d’alimentation/cachées est intentionnel.
5. La configuration à plusieurs éléments (le cas échéant) est correcte.
6. Les valeurs par défaut du nom/de la référence sont cohérentes.
7. Le symbole reste lisible au niveau de zoom normal du dessin.

Placez le symbole dans un schéma de test. Dans Desktop, [exécutez la vérification des règles de conception](../Design-Rules-Check/).

## Conseils de dépannage
{: #troubleshooting-tips}

- **Les fils ne se connectent pas au symbole :** vérifiez le positionnement de l’extrémité des broches et leur alignement sur la grille.
- **Erreurs DRC inattendues :** vérifiez le type électrique de chaque broche.
- **Comportement incorrect d’un élément dans un symbole à plusieurs éléments :** revérifiez la sélection de l’élément et la numérotation des broches pour chaque élément.
- **Absence de connexion automatique de l’alimentation :** vérifiez que les noms des broches d’alimentation correspondent aux noms de réseau souhaités.

## Pages associées
{: #related-pages}

- [Bibliothèques de symboles personnalisées](../Custom-symbol-libraries/)
- [Utiliser les bibliothèques de symboles](../Using-Symbol-Libraries/)
- [Symboles](../Symbols/)
- [Vérification des règles de conception](../Design-Rules-Check/)

[Placez une copie de test](../Symbols/) dans un nouveau dessin. Comparez les broches dans la [vue de la netlist](../Netlist-Editor/) avec la fiche technique avant de partager la bibliothèque.
