---
layout: default
---
# Modifier un symbole
{: #editing-a-symbol}

<aside class="manual-ai-callout" markdown="1">

[Commencer un symbole avec AI](../AI-Assistant/#create-a-symbol-from-a-datasheet)

Demandez à l’assistant TinyCAD de créer un symbole modifiable pour votre composant et son boîtier. Joignez une fiche technique ou demandez-lui d’en trouver une au moyen d’une connexion ChatGPT avec accès au Web, puis utilisez les outils de cette page pour affiner le symbole.

</aside>

## Fonctionnement des symboles dans TinyCAD
{: #how-symbols-work-in-tinycad}

Les symboles sont créés à partir des objets ordinaires disponibles dans la barre d’outils. Ils peuvent contenir
n’importe lequel de ces objets, à l’exception d’autres symboles.

Si le symbole contient des objets ayant des fonctions spéciales (tels qu’un élément d’alimentation
ou un fil), ces objets seront traités comme des annotations.

Toutes leurs fonctions spéciales sont perdues lorsqu’ils sont utilisés dans un symbole. Seules les **broches** définissent
les points de connexion électrique.

Résumé :
- un symbole est un graphique réutilisable accompagné d’attributs
- la connectivité électrique est définie par les **broches**
- et les symboles sont stockés dans des **bibliothèques** (`.tclib`)

## Avant de commencer
{: #before-you-start}

Cette page suppose qu’une bibliothèque est déjà ouverte pour modification. Les étapes pour
ouvrir ou créer une bibliothèque dépendent de l’utilisation de TinyCAD Web ou de
l’application de bureau ; commencez donc par [Bibliothèques de symboles personnalisées](../Custom-symbol-libraries/).

Pour parcourir et placer des symboles plutôt que les modifier, consultez [Utiliser les bibliothèques de symboles](../Using-Symbol-Libraries/).

## Ouvrir ou créer le symbole
{: #open-or-create-the-symbol}

1. Ouvrez la bibliothèque.
2. Pour modifier un symbole existant, cliquez dessus dans la liste des symboles de la bibliothèque.
3. Pour créer un symbole, cliquez sur le bouton `+` dans la liste des symboles.
4. Le symbole sélectionné ou nouvellement créé est chargé dans la zone de dessin de l’éditeur.

Vous pouvez ensuite modifier les graphiques, les broches et les attributs du symbole.

{% include video-player.html
	src="/v4/Images/video/Video 12.mp4"
	width=1532
	height=978
	caption="Vidéo de démonstration montrant comment modifier une bibliothèque."
%}


## Dessiner la forme du symbole (graphiques)
{: #drawing-the-symbol-shape-graphics}

Utilisez les outils de dessin standard pour créer le contour du symbole :

- des lignes/polylignes pour les bords du corps,
- des rectangles/ellipses/arcs pour les contours courants de boîtiers,
- du texte pour les inscriptions internes facultatives.

Veillez à ce que le symbole reste lisible au niveau de zoom habituel d’un schéma. Les formes simples sont généralement
plus efficaces que les illustrations très élaborées.

## Ajouter des broches
{: #adding-pins}

Les broches sont la seule partie d’un symbole qui soit électriquement active.

Pour chaque broche, définissez :

- **Numéro de broche** (obligatoire et unique pour un composant),
- **Nom de broche** (facultatif, mais vivement recommandé),
- **Type électrique** (obligatoire pour un DRC exact),
- **Style/forme de broche** (aspect visuel),
- **Visibilité** du texte du nom/numéro de broche selon les besoins.

Placez soigneusement les broches sur la grille afin de faciliter le câblage dans le schéma.

{% include video-player.html
	src="/v4/Images/video/Video 13.mp4"
	width=1532
	height=978
	caption="Vidéo de démonstration montrant comment ajouter des broches."
%}


## Panneau des broches
{: #pin-panel}

Vous pouvez modifier les broches dans le panneau **Broche**, dans la zone du **panneau inférieur**.

Les modifications du panneau Broche sont **immédiates** : chaque modification de champ déclenche une action de mise à jour de la broche (aucune étape distincte OK/Appliquer).

Sections du panneau Broche :

1. **Nom**
	- Case à cocher Afficher (`show_name`)
	- Champ de texte Nom (`name`)
	- Case à cocher Centrer sur la broche (`centre_name`)
2. **Numéro**
	- Case à cocher Afficher (`show_number`)
	- Champ de texte Numéro (`number`)
	- Champ numérique Décalage (`number_pos`)
3. **Type**
	- Liste déroulante Forme (`which`)
	- Liste déroulante Électrique (`elec`)
	- Champ numérique Longueur (`length`, plage de l’interface : 5..50)

Remarques :

- La forme contrôle l’aspect du symbole et certains comportements visuels particuliers.
- La forme `Cross` et le type électrique `Not Connected` dessinent tous deux un repère en croix.
- Les styles de forme `Power` et `Hidden` sont affichés avec la couleur des broches masquées.

## Types électriques des broches et comportement du DRC
{: #pin-electrical-types-and-drc-behavior}

Il est essentiel de sélectionner le type électrique approprié. Le DRC utilise ces types pour détecter
les erreurs de connexion.

Valeurs actuelles dans le code source de TinyCAD v4 (`elec`) :

- `0` Entrée
- `1` Sortie
- `2` Trois états
- `3` Collecteur ouvert
- `4` Passif
- `5` Entrée/Sortie
- `6` Non connecté
- `7` Libre
- `8` Non spécifié
- `9` Entrée d’alimentation
- `10` Sortie d’alimentation
- `11` Émetteur ouvert

Conseils généraux :

- Définissez les signaux réellement pilotés comme **Sortie**.
- Définissez les signaux uniquement destinés à la réception comme **Entrée**.
- Utilisez **Entrée d’alimentation/Sortie d’alimentation** lorsque le DRC doit tenir compte des propriétés de pilotage de l’alimentation.
- Utilisez **Non connecté** uniquement pour les broches intentionnellement non connectées.
- Utilisez **Libre**/**Non spécifié** avec prudence et de manière cohérente dans toute une bibliothèque.

Conséquences pratiques pour le DRC :

- Un type de broche incorrect peut provoquer de fausses erreurs DRC (ou masquer de véritables erreurs).
- Pour le comportement automatique, les noms des broches d’alimentation doivent correspondre aux noms d’alimentation prévus.

## Broches d’alimentation et broches masquées
{: #power-and-hidden-pins}

Les broches d’alimentation et les broches masquées sont visibles lors de la modification du symbole, mais sont généralement
masquées lorsque le symbole est placé dans un dessin.

Pour les **broches d’alimentation** en particulier :

- Le nom de la broche sert de nom de réseau d’alimentation.
- La connectivité est automatique lorsque les noms d’alimentation correspondent.
- En général, aucun fil n’est tracé directement jusqu’à ces broches d’alimentation masquées dans la
	vue du symbole placé.

Pour les **broches masquées** :

- Elles restent électriquement actives.
- Utilisez-les lorsque vous souhaitez dessiner vous-même la forme de la broche et ses libellés.

## Symboles à plusieurs parties (parties par boîtier)
{: #multi-part-symbols-parts-per-package}

TinyCAD prend en charge les composants comportant plusieurs unités logiques dans un même boîtier (par
exemple, des portes quadruples).

Deux types de symboles à plusieurs parties sont utilisés :

1. Symboles à plusieurs parties **homogènes** :
	 - les parties partagent le même contour,
	 - elles diffèrent généralement uniquement par leurs numéros de broches.
2. Symboles à plusieurs parties **hétérogènes** :
	 - les parties peuvent avoir des contours différents,
	 - elles peuvent également avoir des ensembles de broches/fonctions différents.

Utilisez le type homogène lorsque les parties sont interchangeables ; utilisez le type hétérogène lorsque chaque partie
a une fonction distincte.

### Procédure pour les symboles à plusieurs parties
{: #multi-part-workflow}

1. Décidez d’abord s’il s’agit d’un type homogène ou hétérogène.
2. Définissez le nombre de parties par boîtier.

Pour les parties homogènes :
- La première partie définit la forme du symbole et la disposition des broches

Pour les parties hétérogènes :
- Vous pouvez dessiner une forme différente pour chaque partie

## Attributs et propriétés du symbole
{: #symbol-attributes-and-properties}

Vous pouvez modifier les attributs du symbole dans le panneau **Symbole**, dans le **panneau inférieur**.

En plus des graphiques et des broches, définissez soigneusement les attributs du symbole :

- Nom principal du symbole (et alias, le cas échéant),
- Format **Ref** par défaut (par exemple `U?`, `R?`, `C?`),
- **Nom/Valeur** par défaut,
- Attributs/paramètres supplémentaires (par exemple le boîtier/empreinte, les champs du
	modèle de simulation ou les métadonnées propres au projet).

## Définir un modèle SPICE
{: #set-a-spice-model}

Sélectionnez le symbole dans une bibliothèque modifiable et ouvrez son onglet **SPICE**. Choisissez **Fourni → Rechercher un modèle SPICE…** pour associer un modèle et vérifier son affectation des broches, ou **Personnalisé** pour modifier le modèle d’instance et le texte du modèle. Enregistrez la bibliothèque pour appliquer ces paramètres par défaut aux prochains placements. Consultez [Modèles SPICE fournis](../Bundled-SPICE-Models/#set-a-library-default-or-edit-a-custom-copy) pour le sélecteur, le choix du modèle et les copies personnalisées.

## Enregistrer, dupliquer, renommer, supprimer
{: #save-duplicate-rename-delete}

Actions courantes de gestion des symboles lors de la modification d’une bibliothèque :

- **Enregistrer/mettre à jour** le symbole actuel pour enregistrer les modifications.
- **Dupliquer** pour créer des variantes (recommandé plutôt que de modifier
	de manière irréversible un symbole de base).
- **Renommer** pour normaliser les noms.
- **Supprimer** les symboles obsolètes (annulez l’opération en cas de suppression accidentelle).

Utilisez la duplication pour créer des variantes de boîtier/valeur partageant les mêmes graphiques, mais ayant des valeurs
par défaut différentes.

## Liste de vérification avant la publication d’un symbole
{: #validation-checklist-before-publishing-a-symbol}

Avant d’utiliser largement un symbole, vérifiez les points suivants :

1. Les broches sont sur la grille et faciles à câbler.
2. Les numéros de broches sont complets et uniques pour chaque partie.
3. Les types électriques sont correctement définis pour toutes les broches.
4. Le comportement des broches d’alimentation/masquées est intentionnel.
5. La configuration à plusieurs parties (le cas échéant) est correcte.
6. Les valeurs par défaut du nom/de la référence sont pertinentes.
7. Le symbole est lisible au niveau de zoom habituel du dessin.

Placez ensuite le symbole dans un schéma de test et lancez le DRC.

## Conseils de dépannage
{: #troubleshooting-tips}

- **Les fils ne se connectent pas au symbole :** vérifiez le placement des extrémités des broches et
	leur alignement sur la grille.
- **Erreurs DRC inattendues :** vérifiez le type électrique de chaque broche.
- **Comportement incorrect d’une partie dans les symboles à plusieurs parties :** revérifiez la sélection des parties et la numérotation
	des broches de chaque partie.
- **L’alimentation ne se connecte pas automatiquement :** vérifiez que les noms des broches d’alimentation correspondent aux noms de réseau prévus.

## Pages associées
{: #related-pages}

- [Bibliothèques de symboles personnalisées](../Custom-symbol-libraries/)
- [Utiliser les bibliothèques de symboles](../Using-Symbol-Libraries/)
- [Symboles](../Symbols/)
- [Vérification des règles de conception](../Design-Rules-Check/)

- Retour à [Symboles et bibliothèques](../Symbols-and-Libraries/)
- Retour au [sommaire de la v4](../CONTENTS/)
