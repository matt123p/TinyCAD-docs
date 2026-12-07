---
layout: default
---
# Vérification des règles de conception
{: #design-rules-check}

Utilisez la vérification des règles de conception pour repérer les problèmes
majeurs de connectivité du schéma avant de générer des sorties telles que des listes de connexions ou du VHDL.

Elle vérifie le câblage et les combinaisons de types de broches afin de détecter les erreurs électriques courantes (par
exemple, des sorties incompatibles connectées ensemble). Elle ne garantit **pas** que le circuit fonctionne correctement.

Visez zéro erreur de conception pour accroître votre confiance dans la justesse du schéma.

## Exécuter la vérification des règles de conception
{: #run-design-rules-check}

1. Ouvrez votre conception.
2. Dans Desktop, choisissez **Tools → Check Design Rules**.
3. Dans la boîte de dialogue des règles, activez ou désactivez les vérifications souhaitées.
4. Sélectionnez **OK** pour lancer la vérification.

{% include video-player.html
	src="/v4/Images/video/Video 8.mp4"
	width=1622
	height=952
	caption="Tutoriel vidéo montrant comment lancer et utiliser le vérificateur des règles de conception."
%}


## Lire les résultats
{: #reading-the-results}

- Chaque erreur détectée est signalée sur le schéma par un cercle rouge.
- Une liste d’erreurs apparaît à côté de la conception.
- Sélectionner une erreur dans la liste centre l’affichage sur son emplacement dans le dessin.
- Dans un [projet hiérarchique](../Hierarchical-Designs/), lancez la vérification depuis le schéma parent. Elle parcourt les dessins liés et signale les erreurs de hiérarchie, telles que les fichiers manquants ou les ports sans correspondance. La colonne **Fichier / instance** indique la source. Sélectionnez un résultat pour ouvrir le dessin concerné et accéder à l’emplacement signalé.

## Effacer les erreurs et relancer la vérification
{: #clear-and-re-check}

- Sélectionnez **Close** dans la liste des erreurs pour supprimer tous les marqueurs d’erreur actuels.
- Les cercles d’erreur sont des marqueurs temporaires de vérification : ils ne sont pas enregistrés avec la
	conception.

- Retour à [Avancé](../Advanced/)
- Retour à [sommaire de la v4](../CONTENTS/)
