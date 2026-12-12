---
layout: default
---
# Déplacer et partager des projets
{: #move-and-share-projects}

Un dessin parent peut dépendre de dessins enfants situés dans d'autres dossiers. Conservez les chemins relatifs afin que le même projet s'ouvre sur un autre ordinateur.

## Importer un dessin existant dans un projet
{: #bring-an-existing-drawing-into-a-project}

1. [Ouvrez un dossier de projet](../Projects/#open-switch-or-close-a-project). Dans **Fichiers (Files)**, créez les sous-dossiers nécessaires.
2. Faites glisser les fichiers locaux depuis votre gestionnaire de fichiers vers le dossier de destination dans **Fichiers (Files)**. Pour copier le contenu d'un dossier, créez le dossier dans TinyCAD et faites-y glisser les fichiers. Conservez les originaux jusqu'à ce que vous ayez vérifié la copie.
3. Ouvrez la copie depuis **Fichiers (Files)**. Un fichier ouvert depuis l'extérieur du projet peut apparaître dans une fenêtre ou un onglet distinct.
4. Copiez les fichiers **.tclib** partagés dans le projet. Cliquez avec le bouton droit sur chacun d'eux dans **Fichiers (Files)** et choisissez **Ajouter aux bibliothèques personnalisées (Add to Custom Libraries)**. [Bibliothèques de projet](../Projects/#project-libraries) explique comment TinyCAD enregistre ces chemins.

## Préparer la remise
{: #prepare-the-handover}

- Utilisez **Tout enregistrer (Save All)**. Incluez le parent, chaque enfant lié, le fichier **.tcproject** du projet s'il existe, ainsi que toutes les bibliothèques et les fichiers annexes dont le destinataire a besoin. Vérifiez la présence de fichiers cachés lors de la copie.
- Indiquez le dessin parent dans un court fichier README. Énumérez les dépendances externes et précisez quels résultats ou exports sont à jour.
- Vérifiez que le dossier ne contient ni notes privées ni éléments sans rapport avec le projet. Pour créer un instantané, copiez les fichiers du projet et leurs sous-dossiers dans un dossier distinct, puis archivez-le. N'incluez pas l'historique Git, sauf si vous souhaitez le partager. Pour un travail suivi, consultez [le contrôle de version](../Project-Source-Control/).
- Dans un espace de stockage cloud, respectez [les limites d'accès du fournisseur](../Cloud-storage/#which-files-can-tinycad-access). Si vous téléchargez les fichiers individuellement, recréez l'arborescence des dossiers avant de rouvrir le projet.

## Tester la copie
{: #test-the-copy}

Ouvrez le dossier copié comme projet, puis ouvrez le parent. Développez **Hiérarchie (Hierarchy)** et ouvrez chaque enfant. Si un symbole affiche **?**, [réparez le lien](../Hierarchical-Designs/#update-symbols-and-repair-links). Vérifiez que les bibliothèques personnalisées apparaissent et comparez la [nomenclature du parent](../Bill-Of-Materials/#project-mode) avec l'original avant de distribuer la copie.

![Projet stéréo copié avec Audio.tclib, le parent stéréo, Mono amplifier.dsn et Power supply.dsn dans Fichiers (Files)](/v4/Images/tasks/stereo-files.png)

Dans cette copie, le parent et les deux fichiers enfants se trouvent à côté de la bibliothèque partagée. **Hiérarchie (Hierarchy)** affiche deux utilisations du même fichier d'amplificateur mono, U1 et U2. U3 est lié à l'alimentation.

![L'amplificateur stéréo rouvert comporte deux instances d'amplificateur mono et un enfant d'alimentation](/v4/Images/tasks/stereo-tree.png)
