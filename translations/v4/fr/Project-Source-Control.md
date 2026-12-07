---
layout: default
---
# Contrôle de version du projet
{: #project-source-control}

Sélectionnez **Git** dans la barre d’outils de gauche en [mode Projet](../Projects/) pour ouvrir **Contrôle de version** (Source Control). Le panneau utilise Git pour suivre les modifications apportées aux fichiers réels du dossier de votre projet. Installez Git et ajoutez-le au chemin de recherche de votre système pour utiliser ces commandes.

**Disponibilité.** Le panneau **Git** est disponible dans **TinyCAD v4 Desktop en mode Projet** sur Windows, macOS et Linux. TinyCAD Web et TinyCAD v3 ne disposent pas d’un panneau de contrôle de version intégré. Git peut également gérer les fichiers de dessin locaux enregistrés à l’aide d’un client Git externe. Voir [Différences entre les fonctionnalités](../Feature-Differences/).

![Panneau Contrôle de version à côté d’un schéma d’amplificateur, affichant la branche actuelle, les modifications enregistrées et les commandes de validation](/v4/Images/projects/source-control.png)

*Le panneau affiche les fichiers enregistrés sous Modifications, les fichiers indexés sous Modifications indexées et la branche actuelle au-dessus des deux sections.*


## Commencer avec un dépôt existant ou en créer un
{: #start-with-an-existing-repository-or-create-one}

- Ouvrez un dossier de projet qui se trouve déjà dans un dépôt Git pour afficher sa branche actuelle et ses modifications.
- Choisissez **Initialiser le dépôt** (Initialize Repository) pour commencer à suivre les modifications dans le dossier de projet ouvert.
- Pour travailler à partir d’un dépôt distant existant, utilisez **Actions du dépôt → Cloner le dépôt…** (Repository actions → Clone Repository…). Saisissez la source et le nom du nouveau dossier, puis choisissez où le créer. TinyCAD ouvre le dossier cloné en mode Projet.

## Examiner et valider les modifications
{: #review-and-commit-changes}

1. Enregistrez les fichiers que vous voulez que Git prenne en compte. Utilisez **Tout enregistrer** (Save All) ou **Enregistrer les fichiers de projet ouverts** (Save open project files) si plusieurs onglets comportent des modifications.
2. Sous **Modifications**, utilisez **Indexer** (Stage) à côté d’un fichier pour l’inclure dans la prochaine validation. Utilisez **Désindexer** (Unstage) sous **Modifications indexées** pour le retirer de la validation tout en conservant les modifications enregistrées.
3. Saisissez un **Message de validation**, choisissez **Examiner la validation** (Review Commit), vérifiez les fichiers indexés, puis choisissez **Valider** (Commit).

L’indexation et la validation utilisent les versions enregistrées des fichiers. Si un onglet contient d’autres modifications, TinyCAD peut avertir qu’elles ne sont pas encore enregistrées. Une validation enregistre l’instantané indexé dans le dépôt local. Utilisez **Envoyer** (Push) lorsque vous souhaitez transmettre vos validations au dépôt distant.

### Guide vidéo
{: #video-walkthrough}

{% include video-player.html src="/v4/videos/projects/project-source-control.mp4" poster="/v4/Images/projects/source-control.png" caption="Indexez une modification enregistrée du README, examinez la liste des fichiers indexés et créez une validation locale." %}


## Branches, historique et dépôts distants
{: #branches-history-and-remotes}

Sélectionnez **Branche actuelle** (Current branch) pour ouvrir **Branches**. Le **Graphe des branches** (Branch graph) montre les liens entre les historiques des branches. Sous **Branches locales**, sélectionnez une branche, puis choisissez **Basculer vers la branche sélectionnée** (Switch to selected) ou **Fusionner la branche sélectionnée dans la branche actuelle** (Merge selected into current). Sous **Créer une branche**, saisissez un nom pour créer une branche à partir de la branche actuelle. Enregistrez ou fermez les fichiers non enregistrés avant les opérations qui peuvent remplacer des fichiers sur le disque, comme le changement de branche ou la récupération de modifications. Si Git signale un conflit, résolvez-le avant de valider.

Utilisez **Actions du dépôt → Historique des validations** (Repository actions → Commit History) pour examiner les validations précédentes. Le même menu propose **Dépôts temporaires…** (Stashes…), **Arbres de travail…** (Worktrees…) et **Publier la branche…** (Publish Branch…) lorsque ces options s’appliquent au dépôt.

Ouvrez **Synchroniser le dépôt** (Synchronize repository) à côté de la branche actuelle pour accéder à ces actions.

| Action | Fonction |
| --- | --- |
| **Récupérer** (Fetch) | Met à jour votre vue des branches distantes sans modifier vos fichiers de travail. |
| **Tirer** (Pull) | Récupère les modifications de la branche de suivi dans votre branche locale. |
| **Envoyer** (Push) | Transmet les validations locales à la branche de suivi distante. |
| **Synchroniser les modifications** (Sync Changes) | Récupère les modifications, puis envoie celles de la branche actuelle. |

Configurez un dépôt distant ou publiez la branche avant d’utiliser les actions qui nécessitent une branche de suivi. La récupération des modifications ne met à jour la branche locale que si une avance rapide est possible. Si les deux branches comportent de nouvelles validations, réconciliez-les dans Git avant de réessayer. Les nombres de validations entrantes et sortantes ouvrent les listes de validations correspondantes.
