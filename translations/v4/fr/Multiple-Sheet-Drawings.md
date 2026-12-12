---
layout: default
---
# Utiliser plusieurs feuilles dans un même fichier
{: #use-multiple-sheets-in-one-file}

Un dessin TinyCAD peut contenir plusieurs feuilles de schéma dans **un seul fichier**. Chaque feuille possède sa propre zone de dessin et un onglet sous la zone de travail. Utilisez les onglets pour travailler sur une feuille à la fois ; ensemble, les feuilles de schéma décrivent un même circuit.

## Pourquoi utiliser plusieurs feuilles ?
{: #why-use-multiple-sheets}

Plusieurs feuilles vous permettent d’organiser un projet en sections faciles à comprendre, au lieu de tout réduire sur une seule page surchargée. Par exemple :

| Feuille | Contenu possible |
| --- | --- |
| **Alimentation** | Connecteur d’entrée, protections, régulateurs et rails d’alimentation |
| **Commande** | Processeur, horloge, réinitialisation et connexions de programmation |
| **Capteurs** | Entrées de mesure et circuits d’interface associés |
| **Sorties** | Pilotes, relais, moteurs, afficheurs ou connecteurs externes |

Cela facilite le dessin, la vérification et l’impression de chaque section à une échelle lisible. Vous pouvez regrouper les composants associés, donner un objectif clair à chaque page et organiser les pages dans un ordre de lecture pertinent. Pour un petit projet, une seule feuille peut toutefois rester plus claire.

Une feuille fait partie du dessin courant. En mode Projet, vous pouvez combiner plusieurs feuilles avec des [conceptions hiérarchiques](../Hierarchical-Designs/). Placez des dessins enfants liés sur n’importe quelle feuille de schéma du dessin parent. Chaque enfant peut également comporter plusieurs feuilles.

## Créer des feuilles et passer de l’une à l’autre
{: #create-and-switch-sheets}

1. Ouvrez votre dessin et repérez les onglets de feuille sous la zone de travail.
2. Choisissez **+** à côté des onglets. Son infobulle indique **Add new sheet** (Ajouter une feuille).
3. Saisissez un **Sheet Name** (Nom de la feuille), par exemple `Control`, puis choisissez **Add** (Ajouter).
4. La nouvelle feuille devient active. Placez-y des composants et des fils, ou déplacez-y des éléments sélectionnés depuis une autre feuille à l’aide de Couper et Coller.
5. Sélectionnez l’onglet d’une feuille pour y revenir. Le changement de feuille ne supprime pas son contenu.

Choisissez des noms distincts et descriptifs afin que les personnes qui lisent le schéma puissent trouver la section recherchée.

## Renommer une feuille
{: #rename-a-sheet}

1. Sélectionnez l’onglet de la feuille.
2. Ouvrez le petit menu fléché à côté de son nom.
3. Choisissez **Rename** (Renommer), saisissez le nouveau **Sheet Name** (Nom de la feuille), puis choisissez **Rename** (Renommer) dans la boîte de dialogue.

Le renommage modifie le nom de la page. Il ne renomme pas les références des composants ni les étiquettes de nets, et ne modifie pas les connexions électriques.

## Modifier l’ordre des feuilles
{: #change-the-sheet-order}

Faites glisser un onglet de feuille sur un autre onglet pour le déplacer à cette position. Vous pouvez aussi sélectionner un onglet, ouvrir son menu fléché et choisir **Move left** (Déplacer vers la gauche) ou **Move right** (Déplacer vers la droite) pour le déplacer d’une position à la fois.

La réorganisation modifie l’ordre des pages, et non les composants ou les connexions du circuit. Utilisez-la pour placer d’abord la section d’alimentation, regrouper les fonctions associées ou placer les pages complémentaires après le circuit principal. Faites glisser l’**onglet** pour réorganiser les pages ; faire glisser un composant déplace ce composant.

## Vidéo : organiser les feuilles et les relier avec des étiquettes
{: #video-organise-sheets-and-connect-them-with-labels}

La démonstration commence par **Open Example → SPICE tutorial → divider** (Ouvrir un exemple → Tutoriel SPICE → Diviseur). Elle renomme la feuille Circuit en Power, crée Control, réorganise les onglets, puis déplace R2 vers Control. Des étiquettes OUT identiques et des connexions à la masse nommées 0 reconnectent le diviseur entre les deux feuilles de schéma. La vue Netlist confirme que R1 et R2 partagent le net OUT.

{% include video-player.html src="/v4/videos/simulation/multiple-sheets.mp4" poster="/v4/videos/simulation/multiple-sheets.jpg" caption="Créez, renommez et réorganisez les feuilles, puis utilisez des étiquettes identiques pour relier un diviseur entre Power et Control." %}

L’exemple contient également une feuille Simulation marquée d’une icône d’horloge. Cette feuille stocke les paramètres et les résultats d’analyse ; elle est différente d’une page de schéma. Toutes les feuilles de schéma contribuent toujours au même circuit simulé.

## Établir des connexions entre les feuilles
{: #make-connections-between-sheets}

Un fil ne peut pas se prolonger physiquement sur une autre page. Utilisez plutôt des **étiquettes à connexion électrique portant le même nom** sur les points que vous souhaitez relier. TinyCAD considère ces points comme un même net dans toutes les feuilles de schéma du dessin.

Par exemple, une sortie de régulateur étiquetée `+3V3` sur Power peut alimenter une entrée de processeur étiquetée `+3V3` sur Control. Un signal étiqueté `RESET` peut relier un circuit de réinitialisation sur une feuille à un processeur sur une autre. Les étiquettes doivent être attachées aux fils ou aux broches concernés.

### Placer une étiquette de net partagée
{: #place-a-shared-net-label}

1. Sur la première feuille, tracez le fil local jusqu’à la broche du composant comme d’habitude.
2. Sélectionnez l’outil **Label** (Étiquette) et placez son point de connexion électrique sur ce fil ou cette broche. Du texte placé à proximité ne suffit pas.
3. Modifiez le texte de l’étiquette pour lui donner un nom explicite, tel que `RESET` ou `I2C_SDA`. Sélectionnez le texte de l’étiquette pour le modifier ; remplacez le texte par défaut `Label`.
4. Passez à l’autre feuille et placez une autre étiquette Label (Étiquette) sur le fil ou la broche qui doit rejoindre le même net.
5. Saisissez **exactement le même nom**, en respectant l’orthographe, les espaces et les majuscules/minuscules.
6. Répétez l’opération sur les autres feuilles où ce même net électrique est nécessaire.

Utilisez l’[outil Label](../Labels/) (Étiquette), plutôt que l’[outil Text](../Text/) (Texte). Une note indiquant RESET documente le dessin ; une étiquette Label indiquant RESET établit une connexion électrique.

### Exemple détaillé : un diviseur réparti sur deux feuilles
{: #worked-example-a-divider-on-two-sheets}

Répartissez le diviseur classique de 5 V entre une section d’alimentation et une section de charge :

| Feuille | Composants | Connexions partagées |
| --- | --- | --- |
| **Power** | V1 = 5 V et R1 = 1 kΩ | Le fil de sortie de R1 porte l’étiquette **OUT** ; le retour de V1 est connecté à la masse **0**. |
| **Control** | R2 = 1 kΩ | La broche supérieure de R2 porte l’étiquette **OUT** et sa broche inférieure est connectée à un symbole d’alimentation de masse nommé **0**. |

OUT relie R1 à R2 entre les feuilles. Les noms de masse identiques relient le retour de R2 à la masse 0 de Power. Aucun fil ne relie les pages, mais le circuit électrique reste V1 → R1 → R2 → retour. Avec les valeurs d’origine, la sortie au point de fonctionnement reste de 2,5 V.

La vidéo déplace R2 à l’aide de **Cut and Paste** (Couper et coller), ce qui préserve sa référence au lieu de créer un second R2. Lorsque vous ajoutez d’autres composants, veillez à ce que leurs références soient uniques dans tout le dessin afin que les netlists et les rapports identifient le composant voulu.

## Les noms d’étiquette s’appliquent à tout le dessin
{: #label-names-apply-to-the-whole-drawing}

Les noms partagés sont pratiques, mais ils peuvent aussi relier accidentellement des sections sans rapport. Une étiquette nommée `OUT` sur trois feuilles différentes relie les trois emplacements ; elle n’est pas propre à chaque page. Utilisez des noms plus précis, comme `SENSOR_OUT` et `AUDIO_OUT`, lorsque les signaux doivent rester séparés.

Les noms des feuilles et l’ordre des onglets ne fournissent aucune isolation électrique. La forme d’une étiquette n’est également qu’une convention visuelle : les styles d’étiquette simple, d’entrée, de sortie et bidirectionnelle portant le même nom appartiennent au même net. Choisissez les formes pour aider les lecteurs à suivre le sens prévu du signal, et les noms pour définir la connectivité.

Les [symboles d’alimentation](../Power-symbols/) fournissent également des connexions d’alimentation nommées et partagées. Veillez à utiliser des noms cohérents : `+3V3` et `3V3` sont des noms différents. Pour SPICE, établissez une véritable connexion au nœud **0** ; un net distinct nommé GND ne devient pas automatiquement la référence de masse du simulateur.

## Vérifier les connexions entre les feuilles
{: #check-the-cross-sheet-connections}

Utilisez le menu de mode du panneau de liste inférieur pour passer de **Symbols** (Symboles) à **Netlist**. Recherchez l’étiquette partagée et examinez les références de composants et les numéros de broches connectés. La colonne Sheet indique l’élément principal représenté par la ligne ; la colonne Symbols peut inclure des composants d’autres feuilles appartenant au même net. Dans l’exemple, OUT inclut R1 et R2.

Si la connexion est absente, vérifiez le point d’attache de l’étiquette et son texte exact sur les deux pages. Si des composants sans rapport partagent un net, recherchez un nom d’étiquette réutilisé ailleurs dans le dessin. La [vérification des règles de conception](../Design-Rules-Check/) peut aider à repérer les problèmes électriques, mais elle ne peut pas déterminer si vous vouliez séparer deux nets portant le même nom.

Consultez [Netlist Editor](../Netlist-Editor/) et [Labels](../Labels/) pour plus de détails. Dans un dessin de simulation, relancez l’analyse après avoir modifié le circuit afin que le résultat reflète toutes les feuilles de schéma à jour.

## Enregistrer le dessin complet
{: #save-the-complete-drawing}

**Save** (Enregistrer) enregistre toutes les feuilles ensemble. Les dessins ordinaires utilisent `.dsn` ; les dessins contenant du contenu de simulation utilisent [`.dzn`](../Simulation/#dzn-simulation-drawings). Il n’est pas nécessaire d’enregistrer chaque feuille séparément.
