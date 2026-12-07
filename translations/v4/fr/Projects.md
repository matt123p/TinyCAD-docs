---
layout: default
---
# Projets
{: #projects}

Le mode Projet regroupe vos dessins, bibliothèques de symboles et fichiers associés dans un même dossier. Utilisez le panneau **Files** pour les parcourir, les onglets de fichiers pour passer d’un fichier ouvert à un autre, et **Hierarchy** pour travailler avec des schémas liés.

Le mode Projet est disponible dans **TinyCAD v4 Desktop** pour Windows, macOS et Linux, dans **TinyCAD Web avec Google Drive, Microsoft OneDrive ou Dropbox**, ainsi que dans l’édition Workspace adossée au système de fichiers. Desktop inclut également le contrôle de version [Git](../Project-Source-Control/). L’édition du navigateur avec fichiers locaux ouvre des dessins individuels. Consultez [Différences entre les fonctionnalités](../Feature-Differences/).

## Quand utiliser un projet
{: #when-to-use-a-project}

- **Regrouper une conception et ses références.** Placez les schémas, fiches techniques, tableaux de câblage, notes et exports dans un même dossier. Ouvrez-les à côté du dessin pendant que vous travaillez.
- **Réutiliser un circuit à plusieurs endroits.** Placez un circuit, tel qu’une alimentation ou un étage d’amplificateur, dans son propre dessin, puis insérez-le sous forme de bloc dans un schéma parent. Consultez [Conceptions hiérarchiques](../Hierarchical-Designs/).
- **Suivre les modifications avec Git.** Examinez les fichiers modifiés, validez des révisions et travaillez avec des branches depuis le [panneau Source Control](../Project-Source-Control/). Git est facultatif.

Pour un dessin individuel, vous pouvez utiliser **File → Open**. Si vous avez simplement besoin de plus d’espace dans ce dessin, ajoutez [d’autres feuilles](../Multiple-Sheet-Drawings/) au même fichier.

## Ouvrir, changer ou fermer un projet
{: #open-switch-or-close-a-project}

### Desktop
{: #desktop}

Créez un dossier dédié dans votre gestionnaire de fichiers ou choisissez un dossier existant. Dans TinyCAD, sélectionnez **File → Open Project Folder…**, puis sélectionnez le dossier. Si le projet contient déjà un fichier `.tcproject`, vous pouvez également l’ouvrir depuis votre gestionnaire de fichiers.

### Stockage cloud dans le navigateur
{: #browser-cloud-storage}

Choisissez **File → Open project…**, puis sélectionnez un fournisseur dans le sélecteur de projets. Si vous devez vous connecter, utilisez le bouton **Connect to** du fournisseur dans le sélecteur. Consultez [Stockage cloud](../Cloud-storage/) pour en savoir plus sur les autorisations de compte, le changement de fournisseur et la confidentialité.

La boîte de dialogue répertorie les dossiers de premier niveau admissibles dans le stockage accessible du fournisseur sélectionné : **My Drive** pour Google Drive, ou le dossier d’application de TinyCAD pour OneDrive et Dropbox. Un projet peut contenir des sous-dossiers, que vous pouvez parcourir depuis **Files** après avoir ouvert le projet.

- **Ouvrir un projet existant.** Sélectionnez un dossier et choisissez **Open project**, ou double-cliquez sur le dossier.
- **Créer un projet.** Choisissez **New project**, saisissez un nom et sélectionnez **Create and open**. TinyCAD crée le dossier directement dans la racine accessible du fournisseur sélectionné.
- **Supprimer un projet.** Survolez la ligne du dossier ou sélectionnez-la au clavier, puis sélectionnez l’icône de corbeille. L’écran de confirmation remplace la liste des dossiers. Saisissez exactement le nom du projet et choisissez **Move to Trash** pour envoyer le dossier et son contenu dans l’espace des éléments supprimés du fournisseur. Utilisez **Back** pour revenir à la liste. Fermez le projet en cours avant de le supprimer.

Drive accorde à TinyCAD l’accès à des éléments individuels. Le sélecteur de projets et l’arborescence des fichiers affichent les éléments auxquels TinyCAD peut accéder, y compris les fichiers qu’il crée. Pour importer un ensemble de dessins existant dans un nouveau projet Drive, téléchargez les fichiers sur votre ordinateur et déposez-les dans **Files**. Consultez [limites de l’accès au cloud](../Cloud-storage/#which-files-can-tinycad-access).

### Édition Workspace
{: #workspace-edition}

Les projets Workspace utilisent le système de fichiers du serveur configuré, et non une connexion Google Drive, OneDrive ou Dropbox. Ouvrez ou créez un dossier de projet à l’aide du sélecteur de projets Workspace.

Utilisez le menu **Settings** de la barre d’outils pour choisir **At startup, reopen the recent project** ou **At startup, open a blank design**.

### Revenir à un projet
{: #return-to-a-project}

Dans **Files**, sélectionnez un dessin existant ou utilisez **New File → Schematic (.dsn)** pour en commencer un. Utilisez **Recent projects** sur la page d’accueil ou dans le menu **File** pour rouvrir un projet. Les dessins ouverts dans un projet sont représentés par le projet dans ces listes. La page d’accueil et le menu File répertorient également les dessins autonomes récents. En mode Projet, vous pouvez utiliser **Open Project Folder…** dans la barre d’outils de gauche pour changer de projet.

**File → Open** reste disponible lorsqu’un projet est ouvert. Les fichiers du projet s’ouvrent dans ses onglets ; les fichiers situés en dehors s’ouvrent dans une fenêtre TinyCAD ou un onglet de navigateur distinct, sans fermer le projet. **Open Recent** applique la même règle dans les éditions navigateur, Desktop et Workspace.

Avant d’ouvrir un autre dossier de projet, enregistrez ou fermez les fichiers contenant des modifications non enregistrées. TinyCAD bloque le changement tant que des modifications non enregistrées sont ouvertes. Une fois le changement effectué, les fichiers précédents sont fermés et les onglets du nouveau projet sont restaurés si vous l’avez déjà ouvert.

Utilisez **Close project** dans la barre d’outils de gauche pour revenir à l’éditeur de dessin individuel. Enregistrez les fichiers que vous souhaitez conserver avant de fermer le projet.

### Présentation vidéo
{: #video-walkthrough}

{% include video-player.html src="/v4/videos/projects/project-workspace.mp4" poster="/v4/Images/projects/workspace.png" caption="Ouvrez l’amplificateur fourni sous forme de projet, passez de son schéma au fichier README, puis fermez le projet." %}


## Espace de travail du projet
{: #the-project-workspace}

![TinyCAD Desktop avec l’arborescence des fichiers du projet à gauche et les onglets de fichiers de l’amplificateur et README au-dessus de l’éditeur](/v4/Images/projects/workspace.png)

*Files répertorie tout le contenu du dossier du projet. Les onglets en haut affichent les fichiers actuellement ouverts.*

La barre d’outils de gauche permet de passer d’une vue à l’autre.

| Bouton | Vue ouverte |
| --- | --- |
| **Files** | L’arborescence du dossier du projet |
| **Git** | [Source Control](../Project-Source-Control/) dans Desktop |
| **Libraries** | Le navigateur de bibliothèques de symboles, y compris les bibliothèques personnalisées du projet |
| **Hierarchy** | La [hiérarchie](../Hierarchical-Designs/) du dessin actif et le sélecteur **Child Design files**. Utilisez **+** dans l’en-tête du sélecteur pour [ajouter une feuille de symboles](../Hierarchical-Designs/#create-a-child-drawing). |

Les onglets de fichiers au-dessus de l’éditeur permettent de passer d’un fichier ouvert à l’autre. Les onglets de feuilles sous un schéma permettent de passer d’une feuille à l’autre dans ce fichier. Un point sur un onglet de fichier indique que des modifications n’ont pas été enregistrées. **Save** enregistre le fichier actif. Utilisez **Save All** à droite des onglets de fichiers pour enregistrer les modifications dans tous les fichiers ouverts du projet.

## Panneau Files
{: #files-panel}

Développez les dossiers à l’aide des flèches situées à côté de leur nom. Cliquez sur un fichier pour en afficher un aperçu. Un autre aperçu peut le remplacer jusqu’à ce que vous modifiiez le fichier ou que vous double-cliquiez dessus pour maintenir son onglet ouvert. Faites un clic droit sur un onglet pour accéder à des commandes telles que **Pin**, **Close All but This** et **Close All**.

- **New File** crée un schéma, une bibliothèque de symboles, un fichier texte ou un autre type pris en charge. **New Folder** crée un sous-dossier.
- Faites un clic droit sur un fichier ou un dossier pour accéder à des commandes telles que **Rename**, **Cut**, **Copy**, **Paste** et **Delete**. Dans Desktop, utilisez **Reveal in File Explorer**, **Reveal in Finder** ou **Reveal in File Manager** pour ouvrir l’emplacement d’un élément. Dans le stockage cloud du navigateur, faites un clic droit sur un fichier et choisissez **Download** pour en enregistrer une copie locale.
- Ouvrez des PDF et des images à côté de votre dessin pour les consulter. Les fichiers Markdown disposent des onglets **Preview** et **Source**. Les fichiers CSV s’ouvrent en vue **Table** et disposent d’un onglet **Text** pour les modifier.
- Utilisez **Refresh files** si l’arborescence n’a pas détecté une modification effectuée en dehors de TinyCAD.

### Ajouter des fichiers par glisser-déposer
{: #add-files-by-dragging-and-dropping}

1. Ouvrez un projet et sélectionnez **Files** dans sa barre d’outils de gauche.
2. Dans le gestionnaire de fichiers de votre ordinateur, sélectionnez un ou plusieurs fichiers.
3. Déposez-les sur une ligne de dossier pour les copier dans ce dossier, ou dans un espace vide du panneau **Files** pour les copier dans le dossier de premier niveau du projet. La destination est mise en évidence lorsque vous la survolez pendant le glissement.

TinyCAD laisse les fichiers d’origine à leur emplacement. Pour copier le contenu d’un dossier local, créez d’abord la destination dans **Files**, puis ouvrez le dossier local et faites glisser ses fichiers vers cette destination. Pour **déplacer** un fichier déjà présent dans le projet, faites glisser sa ligne dans le panneau **Files** vers le dossier de destination.

## Générer une nomenclature
{: #generate-a-bill-of-materials}

Générez une [nomenclature](../Bill-Of-Materials/#project-mode) à partir du schéma actif pour ouvrir un onglet CSV distinct, non enregistré. La nomenclature d’un schéma parent inclut les composants des dessins liés. Enregistrez le CSV pour le conserver dans le projet, et enregistrez le schéma pour conserver les paramètres de ses colonnes.

## Bibliothèques du projet
{: #project-libraries}

Conservez les fichiers `.tclib` partagés dans le dossier du projet afin qu’ils accompagnent les dessins. Dans **Files**, faites un clic droit sur une bibliothèque et choisissez **Add to Custom Libraries**. Vous pouvez aussi ouvrir **Libraries → My Libraries** et utiliser la commande d’ajout de bibliothèque. Le sélecteur de fichiers s’ouvre dans le dossier du projet.

TinyCAD enregistre la liste des bibliothèques personnalisées du projet dans son fichier `.tcproject`. Il enregistre la liste initiale lorsque vous modifiez le projet pour la première fois, puis écrit les changements lorsque vous ajoutez ou supprimez explicitement une bibliothèque. Les bibliothèques situées dans le projet sont enregistrées avec des chemins relatifs ; conservez donc la même arborescence de dossiers lorsque vous partagez le projet. Consultez [Bibliothèques personnalisées](../Custom-symbol-libraries/).
