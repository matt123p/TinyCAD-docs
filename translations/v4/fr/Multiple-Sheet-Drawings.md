---
layout: default
---
# Dessins à plusieurs feuilles
{: #multiple-sheet-drawings}

Un dessin TinyCAD peut contenir plusieurs feuilles de schéma dans **un seul fichier**. Chaque feuille possède sa propre zone de dessin et un onglet sous la zone de travail. Utilisez les onglets pour travailler sur une feuille à la fois ; ensemble, les feuilles de schéma décrivent un circuit.

## Pourquoi utiliser plusieurs feuilles ?
{: #why-use-multiple-sheets}

Les feuilles multiples vous permettent d’organiser une conception en sections faciles à comprendre, au lieu de tout réduire sur une page surchargée. Par exemple :

| Feuille | Contenu possible |
| --- | --- |
| **Alimentation** | Connecteur d’entrée, protection, régulateurs et lignes d’alimentation |
| **Commande** | Processeur, horloge, réinitialisation et connexions de programmation |
| **Capteurs** | Entrées de mesure et circuits d’interface associés |
| **Sorties** | Pilotes, relais, moteurs, affichages ou connecteurs externes |

Ainsi, chaque section est plus facile à dessiner, à vérifier et à imprimer à une taille lisible. Vous pouvez regrouper les composants associés, donner un objectif clair à chaque page et organiser les pages dans un ordre de lecture pratique. Pour une petite conception, une seule feuille peut rester plus claire.

Une feuille fait partie du dessin actuel. En mode Projet, vous pouvez combiner plusieurs feuilles avec des [conceptions hiérarchiques](../Hierarchical-Designs/). Placez des dessins enfants liés sur n’importe quelle feuille de schéma du dessin parent. Chaque enfant peut également comporter plusieurs feuilles.

## Créer et sélectionner des feuilles
{: #create-and-switch-sheets}

1. Ouvrez votre dessin et repérez les onglets de feuille sous la zone de travail.
2. Choisissez **+** à côté des onglets. Son infobulle indique **Ajouter une nouvelle feuille (Add new sheet)**.
3. Saisissez un **Nom de feuille**, par exemple `Control`, puis choisissez **Ajouter (Add)**.
4. La nouvelle feuille devient active. Placez-y des composants et des fils, ou déplacez-y des éléments sélectionnés depuis une autre feuille à l’aide de Couper et Coller.
5. Sélectionnez l’onglet d’une feuille pour y revenir. Le changement de feuille ne supprime pas son contenu.

Utilisez des noms distincts et descriptifs afin que les personnes qui lisent le schéma puissent trouver la section recherchée.

## Renommer une feuille
{: #rename-a-sheet}

1. Sélectionnez l’onglet de la feuille.
2. Ouvrez le petit menu en forme de flèche à côté de son nom.
3. Choisissez **Renommer (Rename)**, saisissez le nouveau **Nom de feuille**, puis choisissez **Renommer (Rename)** dans la boîte de dialogue.

Le renommage modifie le nom de la page. Il ne renomme pas les références des composants ni les étiquettes de réseau, et ne modifie pas les connexions électriques.

## Modifier l’ordre des feuilles
{: #change-the-sheet-order}

Faites glisser un onglet de feuille sur un autre onglet pour le déplacer à cette position. Vous pouvez également sélectionner un onglet, ouvrir son menu en forme de flèche, puis choisir **Déplacer vers la gauche (Move left)** ou **Déplacer vers la droite (Move right)** pour le déplacer d’une position à la fois.

La réorganisation modifie l’ordre des pages, pas les composants ni les connexions du circuit. Utilisez-la pour placer la section d’alimentation en premier, regrouper les fonctions associées ou placer les pages complémentaires après le circuit principal. Faites glisser l’**onglet** pour réorganiser les pages ; faire glisser un composant déplace ce composant.

## Vidéo : organiser les feuilles et les relier avec des étiquettes
{: #video-organise-sheets-and-connect-them-with-labels}

Le tutoriel commence par **Ouvrir un exemple (Open Example) → Tutoriel SPICE (SPICE tutorial) → divider**. Il renomme la feuille Circuit en Power, crée Control, réorganise les onglets, puis déplace R2 vers Control. Des étiquettes OUT identiques et des connexions de masse nommées 0 reconnectent le diviseur entre les deux feuilles de schéma. L’affichage Netlist confirme que R1 et R2 partagent le réseau OUT.

{% include video-player.html src="/v4/videos/simulation/multiple-sheets.mp4" poster="/v4/videos/simulation/multiple-sheets.jpg" caption="Créez, renommez et réorganisez des feuilles, puis utilisez des étiquettes identiques pour relier un diviseur entre Power et Control." %}

L’exemple contient également une feuille Simulation marquée d’une horloge. Cette feuille stocke les paramètres et les résultats d’analyse ; elle est différente d’une page de schéma. Toutes les feuilles de schéma contribuent néanmoins au même circuit simulé.

## Établir des connexions entre les feuilles
{: #make-connections-between-sheets}

Un fil ne peut pas se prolonger physiquement sur une autre page. Utilisez plutôt des **étiquettes actives électriquement portant le même nom** aux points que vous souhaitez connecter. TinyCAD traite ces points comme un seul réseau sur toutes les feuilles de schéma du dessin.

Par exemple, une sortie de régulateur étiquetée `+3V3` sur Power peut alimenter une entrée de processeur étiquetée `+3V3` sur Control. Un signal étiqueté `RESET` peut relier un circuit de réinitialisation sur une feuille à un processeur sur une autre. Les étiquettes doivent être attachées aux fils ou aux broches voulus.

### Placer une étiquette de réseau partagée
{: #place-a-shared-net-label}

1. Sur la première feuille, tracez le fil local jusqu’à la broche du composant, comme d’habitude.
2. Sélectionnez l’outil **Étiquette (Label)** et placez son point de connexion électrique sur ce fil ou cette broche. Un texte placé à proximité ne suffit pas.
3. Modifiez le texte de l’étiquette pour lui donner un nom explicite, tel que `RESET` ou `I2C_SDA`. Sélectionnez le texte de l’étiquette pour le modifier ; remplacez le texte par défaut `Label`.
4. Passez à l’autre feuille et placez une autre étiquette sur le fil ou la broche qui doit rejoindre le même réseau.
5. Saisissez **exactement le même nom**, avec la même orthographe, les mêmes espaces et la même casse.
6. Répétez l’opération sur les autres feuilles où ce même réseau électrique est nécessaire.

Utilisez l’[outil Étiquette](../Labels/) plutôt que l’[outil Texte](../Text/). Une note indiquant RESET documente le dessin ; une étiquette indiquant RESET établit une connexion électrique.

### Exemple détaillé : un diviseur sur deux feuilles
{: #worked-example-a-divider-on-two-sheets}

Répartissez le diviseur classique de 5 V entre une section d’alimentation et une section de charge :

| Feuille | Composants | Connexions partagées |
| --- | --- | --- |
| **Alimentation** | V1 = 5 V et R1 = 1 kΩ | Le fil de sortie de R1 porte l’étiquette **OUT** ; le retour de V1 est relié à la masse **0**. |
| **Commande** | R2 = 1 kΩ | La broche supérieure de R2 porte l’étiquette **OUT** et sa broche inférieure est reliée à un symbole d’alimentation de masse nommé **0**. |

OUT relie R1 à R2 entre les feuilles. Les noms de masse identiques relient le retour de R2 à la masse 0 sur Power. Aucun fil n’est tracé entre les pages, mais le circuit électrique reste V1 → R1 → R2 → retour. Avec les valeurs d’origine, la sortie au point de fonctionnement reste à 2,5 V.

La vidéo déplace R2 à l’aide de **Couper et coller (Cut and Paste)**, ce qui préserve sa référence au lieu de créer un deuxième R2. Lorsque vous ajoutez d’autres composants, veillez à ce que leurs références soient uniques dans l’ensemble du dessin afin que les netlists et les rapports identifient le composant voulu.

## Les noms d’étiquette s’appliquent à tout le dessin
{: #label-names-apply-to-the-whole-drawing}

Les noms partagés sont utiles, mais ils facilitent aussi la connexion accidentelle de sections sans rapport. Une étiquette nommée `OUT` sur trois feuilles différentes relie les trois emplacements ; elle n’est pas limitée à chaque page. Utilisez des noms plus spécifiques, tels que `SENSOR_OUT` et `AUDIO_OUT`, si les signaux doivent rester séparés.

Les noms des feuilles et l’ordre des onglets n’assurent pas d’isolation électrique. La forme d’une étiquette n’est elle aussi qu’une convention visuelle : les styles d’étiquette simple, d’entrée, de sortie et bidirectionnelle portant le même nom appartiennent au même réseau. Choisissez les formes pour aider les lecteurs à suivre le sens prévu du signal, et les noms pour définir la connectivité.

Les [symboles d’alimentation](../Power-symbols/) fournissent également des connexions d’alimentation nommées partagées. Veillez à utiliser des noms cohérents : `+3V3` et `3V3` sont des noms différents. Pour SPICE, utilisez une connexion réelle au nœud **0** ; un réseau distinct nommé GND n’est pas automatiquement la référence de masse du simulateur.

## Vérifier les connexions entre les feuilles
{: #check-the-cross-sheet-connections}

Utilisez le menu de mode du panneau de liste inférieur pour passer de **Symboles (Symbols)** à **Netlist**. Repérez l’étiquette partagée et examinez les références des composants et les numéros de broche connectés. La colonne Sheet indique l’élément principal représenté par la ligne ; la colonne Symbols peut inclure des composants d’autres feuilles appartenant au même réseau. Dans l’exemple, OUT comprend R1 et R2.

Si la connexion est manquante, vérifiez le point d’attache de l’étiquette et son texte exact sur les deux pages. Si des composants sans rapport partagent un réseau, recherchez ailleurs dans le dessin une étiquette portant le même nom. La [vérification des règles de conception](../Design-Rules-Check/) peut aider à repérer les problèmes électriques, mais elle ne peut pas déterminer si vous vouliez que deux réseaux portant le même nom restent séparés.

Consultez [Éditeur de netlist](../Netlist-Editor/) et [Étiquettes](../Labels/) pour plus de détails. Dans un dessin de simulation, relancez l’analyse après toute modification du circuit afin que le résultat reflète toutes les feuilles de schéma actuelles.

## Enregistrer le dessin complet
{: #save-the-complete-drawing}

**Enregistrer (Save)** enregistre toutes les feuilles ensemble. Les dessins ordinaires utilisent `.dsn` ; les dessins contenant du contenu de simulation utilisent [`.dzn`](../Simulation/#dzn-simulation-drawings). Il n’est pas nécessaire d’enregistrer chaque feuille séparément.

- Retour au [Dessin](../User-guide/)
