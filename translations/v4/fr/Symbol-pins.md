---
layout: default
---
# Définir les broches et les propriétés électriques
{: #define-pins-and-electrical-properties}

[Ouvrez le symbole de bibliothèque](../Editing-a-Symbol/#open-or-create-the-symbol) et gardez le dessin du boîtier de la fiche technique à côté de l’éditeur. Vérifiez s’il s’agit d’une vue de dessus ou de dessous.

## Ajouter des broches
{: #adding-pins}

Les broches sont la seule partie électriquement active d’un symbole.

Pour chaque broche, définissez les éléments suivants :

- **Numéro de broche** (obligatoire et unique pour chaque composant),
- **Nom de broche** (facultatif, mais fortement recommandé),
- **Type électrique** (obligatoire pour une DRC précise),
- **Style/forme de broche** (style visuel),
- **Visibilité** du texte du nom/numéro de broche, selon les besoins.

Placez soigneusement les broches sur la grille afin de faciliter le câblage du schéma.

{% include video-player.html
	src="/v4/Images/video/Video 13.mp4"
	width=1532
	height=978
	caption="Vidéo explicative montrant comment ajouter des broches."
%}

## Panneau des broches
{: #pin-panel}

Dans l’éditeur de bibliothèques, ouvrez **Pins**. Faites correspondre le numéro placé à côté de chaque point de connexion à celui du dessin du boîtier. Dans cet exemple de DB9, la broche 1 est le point de connexion en haut à gauche et son type électrique est **Passive**.

![Connecteur DB9 avec la broche 1 en haut à gauche, ainsi que son numéro et son type Passive dans le tableau Pins](/v4/Images/tasks/db-pin.png)

Vous pouvez modifier les broches dans le panneau **Pin**, dans la zone du **panneau inférieur**.

Les modifications apportées dans le panneau Pin sont **appliquées en direct** : chaque modification d’un champ déclenche immédiatement une action de
mise à jour de la broche (il n’y a pas d’étape distincte OK/Apply).

Sections du panneau Pin :

1. **Nom**
	- Case à cocher Show (`show_name`)
	- Champ de texte Name (`name`)
	- Case à cocher Centre on pin (`centre_name`)
2. **Numéro**
	- Case à cocher Show (`show_number`)
	- Champ de texte Number (`number`)
	- Champ numérique Offset (`number_pos`)
3. **Type**
	- Liste déroulante Shape (`which`)
	- Liste déroulante Electrical (`elec`)
	- Champ numérique Length (`length`, plage de l’interface : 5..50)

Remarques :

- La forme contrôle l’apparence du symbole et certains comportements visuels particuliers.
- Les formes `Cross` et `Not Connected` ainsi que le type électrique dessinent toutes deux une croix.
- Les styles de forme `Power` et `Hidden` sont rendus avec la couleur des broches masquées.

## Types électriques des broches et comportement de la DRC
{: #pin-electrical-types-and-drc-behavior}

Il est essentiel de sélectionner le type électrique correct. La DRC utilise ces types pour détecter
les erreurs de connexion.

Valeurs actuelles dans le code source de TinyCAD v4 (`elec`) :

- `0` Entrée (Input)
- `1` Sortie (Output)
- `2` Trois états (Tristate)
- `3` Collecteur ouvert (Open Collector)
- `4` Passif (Passive)
- `5` Entrée/Sortie (Input/Output)
- `6` Non connecté (Not Connected)
- `7` Libre (Free)
- `8` Non spécifié (Unspecified)
- `9` Entrée d’alimentation (Power Input)
- `10` Sortie d’alimentation (Power Output)
- `11` Émetteur ouvert (Open Emitter)

Recommandations générales :

- Définissez les signaux réellement pilotés comme **Sortie (Output)**.
- Définissez les signaux uniquement reçus comme **Entrée (Input)**.
- Utilisez **Entrée d’alimentation/Sortie d’alimentation (Power Input/Power Output)** lorsque la sémantique de pilotage de l’alimentation importe pour la DRC.
- Utilisez **Non connecté (Not Connected)** uniquement pour les broches volontairement non connectées.
- Utilisez **Libre (Free)**/**Non spécifié (Unspecified)** avec prudence et de façon cohérente dans toute une bibliothèque.

Conséquences pratiques pour la DRC :

- Un type de broche incorrect peut entraîner de fausses erreurs DRC (ou en masquer de réelles).
- Pour que le comportement automatique fonctionne, les noms des broches d’alimentation doivent correspondre aux noms d’alimentation prévus.

## Broches d’alimentation et broches masquées
{: #power-and-hidden-pins}

Les broches d’alimentation et les broches masquées sont affichées lors de la modification du symbole, mais elles sont généralement
masquées lorsque le symbole est placé dans un dessin.

Pour les **broches d’alimentation** en particulier :

- Le nom de la broche sert de nom de réseau d’alimentation.
- La connexion est automatique lorsque les noms d’alimentation correspondent.
- Dans la vue du symbole placé, les fils ne sont normalement pas tracés directement jusqu’à ces broches d’alimentation masquées.

Pour les **broches masquées** :

- Elles restent électriquement actives.
- Utilisez-les lorsque vous souhaitez dessiner vous-même la forme de la broche et les libellés de broche.

Placez une copie de test et câblez chaque broche visible. [Vérifiez les numéros de broche dans la vue Netlist](../Netlist-Editor/), y compris ceux des alimentations. Revenez à la [liste de contrôle de validation](../Editing-a-Symbol/#validation-checklist-before-publishing-a-symbol).
