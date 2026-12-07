---
layout: default
---
# Bibliothèques personnalisées de symboles
{: #custom-symbol-libraries}

<aside class="manual-ai-callout" markdown="1">

[Ajouter des symboles de bibliothèque avec AI](../AI-Assistant/#build-a-reusable-library)

Ouvrez une bibliothèque personnalisée pour la modifier et indiquez à l’assistant TinyCAD quelles pièces et quels boîtiers ajouter. Téléversez leurs fiches techniques ou demandez-lui de les rechercher à l’aide d’une connexion ChatGPT avec accès au Web. Vérifiez les symboles générés, puis enregistrez la bibliothèque.

</aside>

Cette page présente les tâches liées aux bibliothèques : ajouter des bibliothèques à TinyCAD, les ouvrir pour les modifier, créer de nouveaux fichiers de bibliothèque et effectuer des opérations simples de gestion des symboles, comme les ajouter, les dupliquer, les renommer et les supprimer.

Pour parcourir les bibliothèques et placer des symboles dans un dessin, consultez [Utilisation des bibliothèques de symboles](../Using-Symbol-Libraries/). Pour dessiner ou modifier le symbole lui-même, notamment ses broches et ses propriétés, consultez [Modification d’un symbole](../Editing-a-Symbol/).

Les fichiers de bibliothèque utilisent l’extension `.tclib` et peuvent être enregistrés sur votre ordinateur ou, avec une connexion au cloud, dans Google Drive, Microsoft OneDrive ou Dropbox. Les bibliothèques OneDrive et Dropbox doivent se trouver dans le dossier d’application dédié de TinyCAD. Elles sont compatibles entre la version de bureau et la version navigateur de TinyCAD.

Vous pouvez également charger des bibliothèques créées avec l’ancienne version v3 de TinyCAD.

<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Navigateur
{: #browser}

#### Ouvrir une bibliothèque existante à partir d’un fichier local
{: #open-an-existing-library-from-a-local-file}

1. Ouvrez un autre onglet ou une autre fenêtre TinyCAD web.
2. Utilisez **Open** pour ouvrir un fichier de bibliothèque `.tclib`.
3. Laissez cet onglet ouvert pendant que vous travaillez avec la bibliothèque.

Une fois la bibliothèque ouverte, vous pouvez parcourir ses symboles ou les faire glisser depuis cette fenêtre vers votre dessin, ou modifier les définitions des symboles dans la bibliothèque.

#### Rendre disponible une bibliothèque OneDrive ou Dropbox
{: #make-a-onedrive-or-dropbox-library-available}

Connectez le fournisseur depuis le menu du compte. Copiez le fichier `.tclib` dans le dossier d’application dédié de TinyCAD ou dans un sous-dossier de projet, puis ouvrez-le avec **File → Open**. Les bibliothèques situées en dehors du dossier d’application sont inaccessibles. Pour les listes de bibliothèques propres à un projet, consultez [Projets](../Projects/).

#### Rendre disponible une bibliothèque Google Drive
{: #make-a-google-drive-library-available}

Si vous avez déjà créé des bibliothèques avec TinyCAD pour ordinateur, autorisez TinyCAD web à accéder à chacune d’elles :

1. Dans Google Drive, faites un clic droit sur le fichier `.tclib`.
2. Choisissez **Open with -> TinyCAD**.

<img src="/v4/Images/media2/image1.png" alt="Google Drive context menu showing Open with TinyCAD for a library file" style="width: 6.26806in; height: 4.54514in;" />

Répétez cette opération pour **chaque** bibliothèque que vous souhaitez rendre disponible.

Cette action ouvre la bibliothèque pour modification. Si vous avez seulement besoin d’y accéder, vous pouvez ensuite fermer cet onglet ou cette fenêtre.

**Remarque :** Google Drive peut parfois distinguer les majuscules des minuscules. Si `TinyCAD` n’apparaît pas dans **Open with**, vérifiez que `.tclib` est en minuscules.

De retour dans votre session de dessin :

1. Ouvrez **My Libraries**.
2. Cliquez sur **Refresh** à côté de **My Libraries**.

<img src="/v4/Images/media2/image2.png" alt="My Libraries panel with the Refresh button used to reload available libraries" />

Après l’actualisation, les bibliothèques sont répertoriées :

<img src="/v4/Images/media2/image4.png" alt="My Libraries panel listing available custom symbol libraries"  />

Vous pouvez parcourir les bibliothèques en les développant :

<img src="/v4/Images/media2/image3.png" alt="Library browser showing symbol search results and a preview button"  />

#### Créer une nouvelle bibliothèque
{: #creating-a-new-library}

Utilisez l’élément de menu **New Custom Library** :

<img src="/v4/Images/media2/image5.png" alt="Menu with the New Custom Library command"/>

#### Modifier une bibliothèque
{: #edit-a-library}

Modifiez une bibliothèque existante en l’ouvrant dans TinyCAD web à l’aide du bouton **Edit** de la bibliothèque.

### Application de bureau
{: #desktop-app}

#### Ajouter ou supprimer des bibliothèques
{: #add-or-remove-libraries}

Pour pouvoir utiliser des symboles d’une bibliothèque, celle-ci doit d’abord être ajoutée à la liste des bibliothèques sous **My Libraries**.

![Panneau latéral My Libraries](/v4/Images/media/image9.png)

Pour ajouter une bibliothèque à cette liste, cliquez sur **Add**. Une boîte de dialogue de sélection de fichier apparaît. Sélectionnez un fichier de bibliothèque portant l’extension `.tclib`.

Pour supprimer une bibliothèque de la liste, cliquez sur l’icône de modification de la bibliothèque afin d’ouvrir la boîte de dialogue correspondante, puis cliquez sur **Remove**. Le fichier n’est pas supprimé ; seule son entrée dans la liste est retirée.

#### Modifier une bibliothèque
{: #edit-a-library-1}

Utilisez la boîte de dialogue de modification des bibliothèques pour sélectionner la bibliothèque, puis cliquez sur **Edit**. Une nouvelle fenêtre s’ouvre et affiche les vignettes de la bibliothèque.

![Éditeur de bibliothèque affichant les vignettes des symboles](/v4/Images/media/image10.png)

Utilisez la fenêtre de modification de la bibliothèque pour :

- Afficher les vignettes des symboles de la bibliothèque
- Ajouter de nouveaux symboles à la bibliothèque
- Supprimer, dupliquer et renommer des symboles de la bibliothèque
- Modifier les graphiques, les broches, les noms et les attributs d’un symbole
- Déplacer des symboles d’une bibliothèque à une autre

Sélectionnez un symbole en cliquant dessus. Une fois sélectionné, vous pouvez le modifier dans la fenêtre principale ou utiliser les commandes pour le dupliquer ou le supprimer.

Lorsque vous avez terminé de modifier la bibliothèque, enregistrez-la à l’aide des commandes habituelles **Save** ou **Save As**.

Pour connaître la procédure de modification au niveau du symbole, consultez [Modification d’un symbole](../Editing-a-Symbol/).

#### Créer une nouvelle bibliothèque de symboles
{: #creating-a-new-symbol-library}

Utilisez le bouton **New** du panneau des bibliothèques. Une nouvelle fenêtre s’ouvre avec une bibliothèque vide.

</div>

- Retour à [Symboles et bibliothèques](../Symbols-and-Libraries/)
- Retour au [Sommaire v4](../CONTENTS/)
