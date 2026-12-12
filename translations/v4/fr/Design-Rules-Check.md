---
layout: default
---
# Exécuter une vérification des règles de conception
{: #run-a-design-rules-check}

Dans TinyCAD Desktop, utilisez **Vérification des règles de conception (Design Rules Check)** pour détecter les problèmes de câblage et de type de broche avant
de générer des sorties telles que des listes de connexions ou du VHDL.

Cette vérification examine les combinaisons de câblage et de types de broches afin de repérer les erreurs électriques courantes (par
exemple, des sorties incompatibles connectées entre elles). Elle ne garantit **pas** que le
circuit fonctionne correctement.

Examinez chaque résultat avant de générer des fichiers destinés à un autre outil.

Dans TinyCAD Web, [inspectez la liste de connexions en direct](../Netlist-Editor/) et [vérifiez les connexions inattendues](../Connection-problems/).

## Exécuter la vérification des règles de conception
{: #run-design-rules-check}

1. Ouvrez votre conception.
2. Dans Desktop, choisissez **Outils → Vérifier les règles de conception (Tools → Check Design Rules)**.
3. Dans la boîte de dialogue des règles, activez ou désactivez les vérifications souhaitées.
4. Sélectionnez **OK** pour lancer la vérification.

{% include video-player.html
	src="/v4/Images/video/Video 8.mp4"
	width=1622
	height=952
	caption="Vidéo explicative montrant comment lancer et utiliser le vérificateur des règles de conception."
%}

## Lire les résultats
{: #reading-the-results}

- Chaque erreur détectée est signalée sur le schéma par un cercle rouge.
- Une liste d’erreurs apparaît à côté de la conception.
- La sélection d’une erreur dans la liste centre cet emplacement dans le dessin.
- Dans un [projet hiérarchique](../Hierarchical-Designs/), lancez la vérification depuis le schéma parent. Elle suit les dessins liés et signale les erreurs hiérarchiques, telles que des fichiers manquants ou des ports qui ne correspondent pas. La colonne **Fichier / instance** identifie la source. Sélectionnez un résultat pour ouvrir le dessin concerné et accéder à l’emplacement indiqué.

## Corriger une erreur
{: #correct-an-error}

| Résultat | Vérification à effectuer avant de modifier |
| --- | --- |
| Une broche est ouverte | Zoomez et reconnectez le fil à la broche. Pour une broche volontairement inutilisée, [ajoutez un marqueur de non-connexion](../No-Connects/). |
| Des sorties sont en conflit | [Mettez le net en surbrillance](../Netlist-Editor/) et vérifiez que les étiquettes ne créent pas de jonctions accidentelles. Si le circuit est correct, vérifiez les [types de broches](../Symbol-pins/) du symbole. |
| Une référence est manquante ou en double | [Vérifiez la numérotation](../Annotate-Symbols/) sur l’ensemble du dessin. |
| Un fichier enfant ou un port est manquant | [Rétablissez le lien et comparez les noms de ports](../Hierarchical-Designs/#update-symbols-and-repair-links). |

## Effacer et vérifier à nouveau
{: #clear-and-re-check}

- Sélectionnez **Fermer** dans la liste d’erreurs pour supprimer tous les marqueurs d’erreur actuels.
- Les cercles d’erreur sont des marqueurs temporaires de révision : ils ne sont pas enregistrés avec la
	conception.

Après avoir corrigé le dessin, relancez **Outils → Vérifier les règles de conception (Tools → Check Design Rules)** avec les mêmes règles. La fermeture de la liste efface uniquement les marqueurs. [Inspectez la connexion corrigée](../Netlist-Editor/) avant l’exportation.
