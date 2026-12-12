---
layout: default
---
# Ajouter et créer des bibliothèques personnalisées
{: #add-and-create-custom-libraries}

Cette page présente les tâches liées aux bibliothèques : ajouter des bibliothèques à TinyCAD, les ouvrir pour les modifier, créer de nouveaux fichiers de bibliothèque et effectuer des opérations simples de gestion des symboles, comme ajouter, dupliquer, renommer et supprimer.

Pour parcourir les bibliothèques et placer des symboles dans un dessin, consultez [Utiliser les bibliothèques de symboles](../Using-Symbol-Libraries/). Pour dessiner ou modifier le symbole lui-même, y compris ses broches et ses propriétés, consultez [Modifier un symbole](../Editing-a-Symbol/).

Les fichiers de bibliothèque utilisent l’extension `.tclib` et peuvent être stockés sur votre ordinateur ou, si vous disposez d’une connexion cloud, dans Google Drive, Microsoft OneDrive ou Dropbox. Les bibliothèques OneDrive et Dropbox doivent se trouver dans le dossier d’application dédié de TinyCAD. Elles sont compatibles entre la version de bureau de TinyCAD et la version dans le navigateur.

Vous pouvez également charger des bibliothèques créées avec l’ancienne version v3 de TinyCAD.

<aside class="manual-ai-callout" markdown="1">

**Assistant IA · TinyCAD Desktop**

**Générer des symboles pour votre bibliothèque**

Ouvrez une bibliothèque personnalisée et joignez les fiches techniques des composants. Demandez à l’assistant d’ajouter des symboles modifiables par petits lots afin de pouvoir vérifier chaque boîtier et chaque numéro de broche.

[Connecter l’assistant IA](../AI-Setup/)
[Ajouter des symboles à une bibliothèque](../AI-Tasks/#build-a-reusable-library)

</aside>

<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Navigateur
{: #browser}

#### Ouvrir une bibliothèque existante depuis un fichier local
{: #open-an-existing-library-from-a-local-file}

1. Ouvrez un autre onglet ou une autre fenêtre TinyCAD Web.
2. Utilisez **Ouvrir** pour ouvrir un fichier de bibliothèque `.tclib`.
3. Laissez cet onglet ouvert pendant que vous travaillez avec la bibliothèque.

Une fois la bibliothèque ouverte, vous pouvez parcourir ses symboles ou les faire glisser depuis cette fenêtre vers votre dessin, ou modifier les définitions des symboles dans la bibliothèque.

#### Rendre une bibliothèque OneDrive ou Dropbox disponible
{: #make-a-onedrive-or-dropbox-library-available}

Connectez le fournisseur depuis le menu du compte. Copiez le fichier `.tclib` dans le dossier d’application dédié de TinyCAD ou dans un sous-dossier de projet, puis ouvrez-le avec **Fichier → Ouvrir**. Les bibliothèques situées en dehors du dossier d’application sont inaccessibles. Pour les listes de bibliothèques propres à un projet, consultez [Projets](../Projects/).

#### Rendre une bibliothèque Google Drive disponible
{: #make-a-google-drive-library-available}

Si vous possédez déjà des bibliothèques créées avec TinyCAD Desktop, autorisez TinyCAD Web à accéder à chacune d’elles :

1. Dans Google Drive, faites un clic droit sur le fichier `.tclib`.
2. Choisissez **Ouvrir avec -> TinyCAD**.

<img src="/v4/Images/media2/image1.png" alt="Google Drive context menu showing Open with TinyCAD for a library file" style="width: 6.26806in; height: 4.54514in;" />

Répétez cette opération pour **chaque** bibliothèque que vous souhaitez rendre disponible.

Cette action ouvre la bibliothèque pour la modifier. Si vous souhaitez uniquement y accéder, vous pouvez ensuite fermer cet onglet ou cette fenêtre.

**Remarque :** Google Drive peut parfois distinguer les majuscules des minuscules. Si `TinyCAD` n’apparaît pas dans **Ouvrir avec**, vérifiez que `.tclib` est en minuscules.

De retour dans votre session de dessin :

1. Ouvrez **Mes bibliothèques**.
2. Cliquez sur **Actualiser** à côté de **Mes bibliothèques**.

<img src="/v4/Images/media2/image2.png" alt="My Libraries panel with the Refresh button used to reload available libraries" />

Après l’actualisation, les bibliothèques sont répertoriées :

<img src="/v4/Images/media2/image4.png" alt="My Libraries panel listing available custom symbol libraries"  />

Vous pouvez parcourir les bibliothèques en les développant :

<img src="/v4/Images/media2/image3.png" alt="Library browser showing symbol search results and a preview button"  />

#### Créer une nouvelle bibliothèque
{: #creating-a-new-library}

Utilisez l’élément de menu **Nouvelle bibliothèque personnalisée** :

<img src="/v4/Images/media2/image5.png" alt="Menu with the New Custom Library command"/>

#### Modifier une bibliothèque
{: #edit-a-library}

Pour modifier une bibliothèque existante, ouvrez-la dans TinyCAD Web à l’aide du bouton **Modifier** de la bibliothèque.

### Application de bureau
{: #desktop-app}

#### Ajouter ou supprimer des bibliothèques
{: #add-or-remove-libraries}

Pour pouvoir utiliser des symboles d’une bibliothèque, celle-ci doit d’abord être ajoutée à la liste des bibliothèques sous **Mes bibliothèques**.

![Volet latéral Mes bibliothèques](/v4/Images/media/image9.png)

Pour ajouter une bibliothèque à cette liste, cliquez sur **Ajouter**. Une boîte de dialogue de sélection de fichier s’affiche. Sélectionnez un fichier de bibliothèque portant l’extension `.tclib`.

Pour supprimer une bibliothèque de la liste, cliquez sur l’icône de modification de la bibliothèque afin d’ouvrir la boîte de dialogue de la bibliothèque, puis cliquez sur **Supprimer**. Le fichier n’est pas supprimé ; il est simplement retiré de la liste.

#### Modifier une bibliothèque
{: #edit-a-library-1}

Dans la boîte de dialogue de modification des bibliothèques, sélectionnez la bibliothèque et cliquez sur **Modifier**. Une nouvelle fenêtre s’ouvre et affiche les vignettes de la bibliothèque.

![Éditeur de bibliothèque affichant les vignettes des symboles](/v4/Images/media/image10.png)

Utilisez la fenêtre de modification de la bibliothèque pour :

- Afficher les vignettes des symboles de la bibliothèque
- Ajouter de nouveaux symboles à la bibliothèque
- Supprimer, dupliquer et renommer les symboles de la bibliothèque
- Modifier les graphiques, les broches, les noms et les attributs d’un symbole
- Déplacer des symboles d’une bibliothèque vers une autre

Sélectionnez un symbole en cliquant dessus. Une fois sélectionné, vous pouvez le modifier dans la fenêtre principale, ou utiliser les commandes pour le dupliquer ou le supprimer.

Lorsque vous avez terminé de modifier la bibliothèque, enregistrez-la à l’aide des commandes habituelles **Enregistrer** ou **Enregistrer sous**.

Pour connaître le processus de modification au niveau d’un symbole, consultez [Modifier un symbole](../Editing-a-Symbol/).

#### Créer une nouvelle bibliothèque de symboles
{: #creating-a-new-symbol-library}

Utilisez le bouton **Nouveau** du panneau des bibliothèques. Une nouvelle fenêtre s’ouvre avec une bibliothèque vide.

</div>

[Ajouter la bibliothèque à un projet](../Projects/#project-libraries) pour la partager avec le dessin. Dans Desktop, [organisez la liste des bibliothèques en dossiers](../Library-Folders/).
