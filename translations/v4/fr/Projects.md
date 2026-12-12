---
layout: default
---
# Ouvrir un dossier de projet
{: #open-a-project-folder}
{: #open-a-project-and-manage-files}

Regroupez les dessins, les bibliothèques et les fiches techniques. La réouverture du projet restaure les fichiers sur lesquels vous travailliez.

<div id="open-switch-or-close-a-project" class="manual-tabset" data-tabset="product-mode" data-modes="browser desktop workspace" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Navigateur
{: #browser}
{: #browser-cloud-storage}

#### Ouvrir un projet dans le cloud
{: #open-a-cloud-project}

1. Choisissez **Fichier → Ouvrir un projet…**.
2. Sélectionnez Google Drive, OneDrive ou Dropbox. Si vous y êtes invité, choisissez **Se connecter à** et identifiez-vous.
3. Sélectionnez un dossier et choisissez **Ouvrir le projet**. Pour partir de zéro, choisissez **Nouveau projet**, saisissez un nom et sélectionnez **Créer et ouvrir**.

<details markdown="1">
<summary>Quels dossiers TinyCAD peut-il voir ?</summary>

La boîte de dialogue répertorie les dossiers de premier niveau admissibles dans le stockage accessible du fournisseur sélectionné : **Mon Drive** pour Google Drive, ou le dossier d’application de TinyCAD pour OneDrive et Dropbox. Un projet peut contenir des sous-dossiers, que vous pouvez parcourir depuis **Fichiers** après l’ouverture du projet.

Drive accorde à TinyCAD l’accès à des éléments individuels. Le sélecteur de projet et l’arborescence des fichiers affichent les éléments auxquels TinyCAD peut accéder, y compris les fichiers qu’il crée. Pour importer un ensemble de dessins existant dans un nouveau projet Drive, téléchargez les fichiers sur votre ordinateur et déposez-les dans **Fichiers**. Voir [limites d’accès au cloud](../Cloud-storage/#which-files-can-tinycad-access).

Pour ouvrir des fichiers locaux individuels, utilisez **Fichier → Ouvrir**. Consultez [stockage cloud](../Cloud-storage/) pour en savoir plus sur les autorisations de compte, le changement de compte et la confidentialité.

</details>

<details markdown="1">
<summary>Mettre un projet cloud à la corbeille</summary>

Fermez d’abord le projet. Passez le curseur sur la ligne du dossier ou sélectionnez-la avec le clavier, puis cliquez sur l’icône de corbeille. La confirmation remplace la liste des dossiers. Saisissez exactement le nom du projet et choisissez **Mettre à la corbeille** pour envoyer le dossier et son contenu dans la zone des éléments supprimés du fournisseur. Utilisez **Retour** pour revenir à la liste.

</details>

### Application de bureau
{: #desktop-app}
{: #desktop}

#### Ouvrir un projet local
{: #open-a-local-project}

1. Créez un dossier dédié dans votre gestionnaire de fichiers ou choisissez-en un existant.
2. Dans TinyCAD, choisissez **Fichier → Ouvrir le dossier de projet…**, puis sélectionnez le dossier.

Vous pouvez également ouvrir un fichier **.tcproject** existant depuis votre gestionnaire de fichiers. L’application de bureau prend en charge les projets sous Windows, macOS et Linux.

### Espace de travail
{: #workspace}
{: #workspace-edition}

#### Ouvrir un projet d’espace de travail
{: #open-a-workspace-project}

Les projets d’espace de travail utilisent le système de fichiers du serveur configuré, et non une connexion à Google Drive, OneDrive ou Dropbox. Ouvrez ou créez un dossier de projet à l’aide du sélecteur de projet de l’espace de travail.

Dans le menu **Paramètres** de la barre d’outils, choisissez **Au démarrage, rouvrir le projet récent** ou **Au démarrage, ouvrir un schéma vierge**.

</div>

## Utiliser les fichiers du projet
{: #work-with-project-files}
{: #the-project-workspace}

Utilisez **Fichiers** pour ouvrir un dessin. Les onglets au-dessus de l’éditeur permettent de changer de fichier. Les onglets sous le dessin permettent de changer de feuille.

![TinyCAD Desktop avec l’arborescence des fichiers du projet à gauche et les onglets des fichiers amplificateur et README au-dessus de l’éditeur](/v4/Images/projects/workspace.png)

*Fichiers répertorie tout le contenu du dossier de projet. Les onglets en haut affichent les fichiers actuellement ouverts.*

La barre d’outils de gauche permet de passer d’une vue à l’autre.

| Bouton | Contenu affiché |
| --- | --- |
| **Fichiers** | L’arborescence du dossier de projet |
| **Git** | Le [contrôle de version](../Project-Source-Control/) dans Desktop |
| **Bibliothèques** | Le navigateur de bibliothèques de symboles, y compris les bibliothèques personnalisées du projet |
| **Hiérarchie** | La [hiérarchie](../Hierarchical-Designs/) du dessin actif et le sélecteur **Fichiers de dessins enfants**. Utilisez **+** dans l’en-tête du sélecteur pour [ajouter une feuille de symbole](../Hierarchical-Designs/#create-a-child-drawing). |

Un point sur un onglet de fichier indique que le fichier comporte des modifications non enregistrées. **Enregistrer** enregistre le fichier actif. Utilisez **Tout enregistrer** à droite des onglets de fichiers pour enregistrer les modifications dans tous les fichiers ouverts du projet.

## Panneau Fichiers
{: #files-panel}

Développez les dossiers à l’aide des flèches situées à côté de leur nom. Cliquez sur un fichier pour en afficher un aperçu. Cet aperçu peut être remplacé par un autre jusqu’à ce que vous modifiiez le fichier ou que vous double-cliquiez dessus pour garder son onglet ouvert. Cliquez avec le bouton droit sur un onglet pour afficher des commandes telles que **Épingler**, **Tout fermer sauf celui-ci** et **Tout fermer**.

- **Nouveau fichier** crée un schéma, une bibliothèque de symboles, un fichier texte ou un autre type pris en charge. **Nouveau dossier** crée un sous-dossier.
- Cliquez avec le bouton droit sur un fichier ou un dossier pour afficher des commandes telles que **Renommer**, **Couper**, **Copier**, **Coller** et **Supprimer**. Dans Desktop, utilisez **Afficher dans l’Explorateur de fichiers**, **Afficher dans le Finder** ou **Afficher dans le gestionnaire de fichiers** pour ouvrir l’emplacement d’un élément. Dans le stockage cloud du navigateur, cliquez avec le bouton droit sur un fichier et choisissez **Télécharger** pour en enregistrer une copie locale.
- Ouvrez des PDF et des images à côté de votre dessin pour vous y référer. Les fichiers Markdown disposent des onglets **Aperçu** et **Source**. Les fichiers CSV s’ouvrent en vue **Tableau** et disposent d’un onglet **Texte** pour les modifier.
- Utilisez **Actualiser les fichiers** si l’arborescence n’a pas pris en compte une modification effectuée en dehors de TinyCAD.

### Ajouter des fichiers par glisser-déposer
{: #add-files-by-dragging-and-dropping}

1. Ouvrez un projet et sélectionnez **Fichiers** dans la barre d’outils de gauche.
2. Dans le gestionnaire de fichiers de votre ordinateur, sélectionnez un ou plusieurs fichiers.
3. Déposez-les sur la ligne d’un dossier pour les copier dans ce dossier, ou dans un espace vide du panneau **Fichiers** pour les copier dans le dossier de premier niveau du projet. La destination est mise en surbrillance lorsque vous faites glisser les fichiers au-dessus.

TinyCAD conserve les fichiers d’origine à leur emplacement. Pour copier le contenu d’un dossier local, créez d’abord la destination dans **Fichiers**, puis ouvrez le dossier local et faites glisser ses fichiers vers la destination. Pour **déplacer** un fichier déjà présent dans le projet, faites glisser sa ligne dans le panneau **Fichiers** jusqu’au dossier de destination.

## Changer de projet, le rouvrir ou le fermer
{: #switch-reopen-or-close-a-project}
{: #return-to-a-project}

Dans **Fichiers**, sélectionnez un dessin existant ou utilisez **Nouveau fichier → Schéma (.dsn)** pour en créer un. Utilisez **Projets récents** sur la page d’accueil ou dans le menu **Fichier** pour rouvrir un projet. Les dessins ouverts dans un projet sont représentés par le projet dans ces listes. La page d’accueil et le menu Fichier répertorient également les dessins autonomes récents. En mode Projet, vous pouvez utiliser **Ouvrir le dossier de projet…** dans la barre d’outils de gauche pour changer de projet.

**Fichier → Ouvrir** reste disponible lorsqu’un projet est ouvert. Les fichiers du projet s’ouvrent dans ses onglets ; les fichiers externes s’ouvrent dans une fenêtre TinyCAD ou un onglet de navigateur séparé, sans fermer le projet. **Ouvrir les fichiers récents** applique la même règle dans les éditions Navigateur, Desktop et Espace de travail.

Avant d’ouvrir un autre dossier de projet, enregistrez ou fermez les fichiers comportant des modifications non enregistrées. TinyCAD bloque le changement tant que des modifications non enregistrées sont ouvertes. Après un changement réussi, les fichiers précédents sont fermés et les onglets du nouveau projet sont restaurés si vous l’avez déjà ouvert auparavant.

Utilisez **Fermer le projet** dans la barre d’outils de gauche pour revenir à l’éditeur de dessin unique. Enregistrez les fichiers que vous souhaitez conserver avant de fermer le projet.

### Présentation vidéo
{: #video-walkthrough}

{% include video-player.html src="/v4/videos/projects/project-workspace.mp4" poster="/v4/Images/projects/workspace.png" caption="Ouvrez l’amplificateur fourni sous forme de projet, passez de son schéma au fichier README, puis fermez le projet." %}

## Générer une nomenclature
{: #generate-a-bill-of-materials}

Générez une [nomenclature](../Bill-Of-Materials/#project-mode) à partir du schéma actif pour ouvrir un onglet CSV séparé et non enregistré. La nomenclature d’un schéma parent comprend les composants des dessins liés. Enregistrez le CSV pour le conserver dans le projet, et enregistrez le schéma pour conserver ses paramètres de colonnes.

<aside class="manual-ai-callout" markdown="1">

**Assistant IA · TinyCAD Desktop**

**Rechercher les composants et les prix pour votre nomenclature**

Ouvrez le schéma qui contient les composants et demandez à l’assistant d’effectuer des recherches de prix à partir de ce schéma. Enregistrez chaque dessin modifié, puis générez la nomenclature combinée depuis le schéma parent.

[Connecter l’assistant IA](../AI-Setup/)
[Évaluer le prix des composants et générer une nomenclature](../AI-Tasks/#research-parts-for-a-bill-of-materials)

</aside>

## Bibliothèques du projet
{: #project-libraries}

Conservez les fichiers `.tclib` partagés dans le dossier du projet afin qu’ils puissent accompagner les dessins. Dans **Fichiers**, cliquez avec le bouton droit sur une bibliothèque et choisissez **Ajouter aux bibliothèques personnalisées**. Vous pouvez également ouvrir **Bibliothèques → Mes bibliothèques** et utiliser la commande d’ajout d’une bibliothèque. Le sélecteur de fichiers s’ouvre dans le dossier du projet.

TinyCAD enregistre la liste des bibliothèques personnalisées du projet dans son fichier `.tcproject`. Il enregistre la liste initiale lorsque vous modifiez le projet pour la première fois, et consigne les changements lorsque vous ajoutez ou supprimez explicitement une bibliothèque. Les bibliothèques situées dans le projet sont enregistrées avec des chemins relatifs ; conservez donc la même structure de dossiers lorsque vous partagez le projet. Consultez [Bibliothèques personnalisées](../Custom-symbol-libraries/).

## Quand utiliser un projet
{: #when-to-use-a-project}

- **Regrouper un dessin et ses références.** Placez les schémas, les fiches techniques, les tableaux de câblage, les notes et les fichiers exportés dans un même dossier. Ouvrez-les à côté du dessin pendant votre travail.
- **Réutiliser un circuit à plusieurs endroits.** Placez un circuit tel qu’une alimentation ou un étage d’amplificateur dans son propre dessin, puis insérez-le sous forme de bloc dans un schéma parent. Consultez [Conceptions hiérarchiques](../Hierarchical-Designs/).
- **Déplacer un dessin existant ou en envoyer une copie.** [Rassemblez les dessins et les bibliothèques, puis vérifiez la copie](../Share-projects/).
- **Suivre les modifications avec Git.** Examinez les fichiers modifiés, validez les révisions et travaillez avec des branches depuis le [panneau Contrôle de version](../Project-Source-Control/). Git est facultatif.

Pour un dessin individuel, vous pouvez utiliser **Fichier → Ouvrir**. Si vous avez simplement besoin de plus d’espace dans ce dessin, ajoutez [d’autres feuilles](../Multiple-Sheet-Drawings/) au même fichier.

[Comparer dessins individuels, feuilles et projets](../Organising-designs/) ou [comparer les éditions](../Feature-Differences/).
