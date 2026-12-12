---
layout: default
---
# Organiser les bibliothèques en dossiers
{: #organise-libraries-into-folders}

Dans **TinyCAD Desktop**, regroupez les bibliothèques dans **Mes bibliothèques** pour les retrouver plus facilement. Ces groupes organisent le sélecteur. Pour déplacer les fichiers de bibliothèque avec un dessin, consultez [bibliothèques de projet](../Projects/#project-libraries).

<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Navigateur
{: #browser}

Les dossiers de bibliothèques ne sont pas pris en charge dans la version Navigateur de TinyCAD.

### Application de bureau
{: #desktop-app}

Les dossiers sont enregistrés avec votre liste de bibliothèques ; leur structure est donc conservée à la prochaine ouverture de TinyCAD.

Les dossiers de bibliothèques sont uniquement disponibles dans l’application de bureau.

Les modes basés sur le navigateur affichent toujours Mes bibliothèques lorsque cette option est prise en charge, mais ils ne permettent pas de créer des dossiers, de regrouper des dossiers ni de les faire glisser-déposer.

![Mes bibliothèques dans l’application de bureau : Circuit components développé, un dossier Sensors and modules vide et des bibliothèques sans dossier.](../Images/library-folders/folders-overview.png){: width="460" style="max-width: 100%;"}

#### Actions possibles
{: #what-you-can-do}

- Créer des dossiers pour regrouper des bibliothèques apparentées
- Renommer des dossiers
- Supprimer des dossiers
- Réorganiser les dossiers par glisser-déposer
- Déplacer des bibliothèques entre les dossiers par glisser-déposer
- Ajouter plusieurs fichiers de bibliothèque existants en une seule opération
- Ajouter des bibliothèques directement dans le dossier actuellement sélectionné

Les bibliothèques qui ne sont affectées à aucun dossier apparaissent dans la section Sans dossier.

#### Créer un dossier
{: #create-a-folder}

1. Ouvrez le panneau Bibliothèques.
2. Passez à Mes bibliothèques.
3. Sélectionnez le bouton de dossier dans l’en-tête du panneau.
4. Saisissez un nom pour le nouveau dossier, par exemple `Project libraries`.
5. Choisissez **Ajouter**.

![Boîte de dialogue de création de dossier, avec Bibliothèques de projet saisi et le bouton Ajouter prêt à confirmer.](../Images/library-folders/folder-create.png){: width="600" style="max-width: 100%;"}

Le nouveau dossier apparaît dans la liste des bibliothèques et peut être sélectionné immédiatement.

#### Sélectionner un dossier
{: #select-a-folder}

Cliquez sur une ligne de dossier pour le sélectionner.

Le dossier sélectionné est utilisé lorsque vous ajoutez des bibliothèques existantes.

Si vous cliquez sur une bibliothèque, TinyCAD sélectionne automatiquement le dossier auquel elle appartient. Vous voyez ainsi clairement où seront placées les bibliothèques nouvellement ajoutées.

#### Ajouter des bibliothèques à un dossier
{: #add-libraries-to-a-folder}

1. Sélectionnez le dossier cible dans Mes bibliothèques.
2. Sélectionnez Ajouter.
3. Choisissez un ou plusieurs fichiers de bibliothèque existants.

Les bibliothèques sélectionnées sont ajoutées au dossier sélectionné.

![Bibliothèques de projet sélectionnées dans Mes bibliothèques, avec une zone de dépôt vide et le bouton d’ajout de bibliothèque dans l’en-tête.](../Images/library-folders/folder-selected.png){: width="460" style="max-width: 100%;"}

Si vous ne sélectionnez pas de dossier personnalisé, les bibliothèques sont ajoutées à Sans dossier.

#### Déplacer des bibliothèques entre des dossiers
{: #move-libraries-between-folders}

Faites glisser une bibliothèque depuis son emplacement actuel et déposez-la sur un autre dossier.

Vous pouvez également déposer une bibliothèque dans Sans dossier pour la retirer d’un dossier personnalisé.

Si un dossier est vide, TinyCAD affiche une zone de dépôt pour vous permettre d’y déplacer des bibliothèques.

![Interfaces de capteurs déplacées de Sans dossier vers Sensors and modules ; les commandes de réorganisation, de renommage et de suppression du dossier sélectionné sont visibles.](../Images/library-folders/folder-organise.png){: width="460" style="max-width: 100%;"}

#### Réorganiser les dossiers
{: #reorder-folders}

Vous pouvez réorganiser les dossiers directement dans le panneau.

1. Survolez le dossier que vous souhaitez déplacer.
2. Faites glisser la poignée de réorganisation.
3. Déposez le dossier à la position cible.

Le nouvel ordre est enregistré automatiquement.

#### Renommer ou supprimer un dossier
{: #rename-or-delete-a-folder}

Les boutons d’action d’un dossier apparaissent lorsque vous le survolez ou le sélectionnez.

- Sélectionnez **Renommer le dossier** (l’icône en forme de crayon) pour le renommer. Saisissez le nouveau nom et choisissez **Renommer**.
- Sélectionnez **Supprimer le dossier** (l’icône de corbeille) pour le supprimer. Confirmez en choisissant **Supprimer**.

![Boîte de dialogue de renommage d’un dossier, remplaçant Sensors and modules par Sensors and displays.](../Images/library-folders/folder-rename.png){: width="600" style="max-width: 100%;"}

Lorsqu’un dossier est supprimé, les bibliothèques qu’il contient sont déplacées vers Sans dossier. Les fichiers de bibliothèque eux-mêmes ne sont pas supprimés de TinyCAD.

#### Bibliothèques sans dossier
{: #unfiled-libraries}

Sans dossier est l’emplacement par défaut des bibliothèques qui ne sont affectées à aucun dossier personnalisé.

- Les nouvelles bibliothèques sont placées dans Sans dossier si aucun dossier personnalisé n’est sélectionné
- Les bibliothèques d’un dossier supprimé sont déplacées vers Sans dossier
- Vous pouvez faire glisser des bibliothèques de Sans dossier vers n’importe quel dossier personnalisé

Lorsqu’il n’existe aucun dossier personnalisé, TinyCAD affiche simplement la liste des bibliothèques sans titre Sans dossier.

#### Remarques
{: #notes}

- Les changements d’organisation des dossiers sont enregistrés avec la configuration de bibliothèques sauvegardée
- L’ajout simultané de plusieurs bibliothèques est pris en charge lors du choix de fichiers de bibliothèque existants
- L’ordre des dossiers et l’affectation des bibliothèques aux dossiers sont conservés d’une session à l’autre

</div>

Pour inclure les fichiers eux-mêmes avec un dessin, utilisez [bibliothèques de projet](../Projects/#project-libraries).
