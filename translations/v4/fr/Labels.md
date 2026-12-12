---
layout: default
---
# Connecter des signaux avec des étiquettes
{: #connect-signals-with-labels}

Les étiquettes sont des noms de nets électriquement actifs. Tous les fils portant le même nom d’étiquette sont considérés comme connectés, même si aucun fil physique ne les relie.

Utilisez des étiquettes pour :

- connecter des points éloignés sur une même feuille,
- réduire l’encombrement visuel des schémas denses,
- connecter des nets entre plusieurs feuilles d’un même dessin,
- relier les broches des symboles hiérarchiques aux nets internes.

## Fonctionnement des étiquettes
{: #how-labels-work}

- Une étiquette se connecte au fil situé en dessous.
- La connectivité dépend du **texte de l’étiquette**, et non de son emplacement.
- La **forme** de l’étiquette est uniquement un style visuel et ne modifie ni la connectivité, ni la génération de netlist, ni le comportement de DRC.
- Utilisez le même nom partout où vous souhaitez désigner un seul net électrique.

## Conseils pour nommer les étiquettes
{: #label-naming-guidelines}

- Utilisez des noms de nets explicites, tels que `RESET`, `SCL`, `+5V`, `ADC_IN0`.
- Veillez à conserver une nomenclature cohérente dans toute la conception.
- Évitez les variations accidentelles (`GND` au lieu de `GN D`, `CLK` au lieu de `Clk`), car elles créent des nets différents.
- Si vos noms comportent des chiffres, les options Repeat Direction name permettent d’incrémenter ou de décrémenter les suffixes numériques lors de placements répétés.

## Formes des étiquettes et raisons de les utiliser
{: #label-shapes-and-why-to-use-them}

TinyCAD propose plusieurs formes d’étiquettes dans les options de l’outil Étiquette. Choisissez une forme en fonction de la lisibilité et du style de dessin ; toutes les formes sont électriquement équivalentes.

Voici quelques raisons courantes d’utiliser différentes formes :

- distinguer les nets fréquemment réutilisés des nets locaux ponctuels,
- faire ressortir visuellement les connexions hors feuille ou entre blocs,
- indiquer le sens ou la fonction d’un signal aux lecteurs,
- respecter le style de schéma de votre équipe ou de votre entreprise.

Conseil pratique : choisissez quelques formes et utilisez-les de façon cohérente afin que les lecteurs puissent parcourir rapidement le schéma.

## Placement et modification des étiquettes
{: #placing-and-editing-labels}

1. Sélectionnez l’outil Étiquette.
2. Saisissez le nom du net.
3. Choisissez l’orientation et la forme selon vos besoins.
4. Placez l’étiquette sur le fil cible.
5. Répétez l’opération à chaque emplacement devant être connecté à ce net.

## Étiquettes dans les dessins à plusieurs feuilles
{: #labels-with-multi-sheet-drawings}

Dans un fichier de dessin à plusieurs feuilles, les étiquettes sont le moyen habituel de connecter les nets entre les feuilles. Consultez [Dessins à plusieurs feuilles](../Multiple-Sheet-Drawings/) pour voir un exemple détaillé et une vidéo consacrée à la gestion des feuilles et aux étiquettes entre feuilles.

- Un même nom d’étiquette sur différentes feuilles désigne le même net électrique.
- Cette liaison entre feuilles est utilisée lors de la génération des netlists.
- Utilisez des noms stables et sans ambiguïté pour les nets partagés (`+3V3`, `GND`, `I2C_SDA`, `I2C_SCL`, etc.).

Flux de travail recommandé :

1. Définissez à l’avance les noms des nets communs.
2. Réutilisez exactement ces noms sur chaque feuille.
3. [Inspectez le net](../Netlist-Editor/) et comparez la liste des broches aux connexions prévues.
