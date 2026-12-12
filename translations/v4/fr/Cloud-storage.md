---
layout: default
---
# Connecter le stockage cloud
{: #connect-cloud-storage}

L’éditeur dans le navigateur peut enregistrer des dessins et des projets sur **Google Drive**, **Microsoft OneDrive** ou **Dropbox**. Vous pouvez également ouvrir et enregistrer des fichiers locaux individuels sans connecter de compte cloud. Les éditions Desktop et Workspace utilisent leur propre système de fichiers ; elles ne proposent pas ces connexions cloud.

## Connecter un fournisseur
{: #connect-a-provider}

Pour ouvrir un fichier cloud, choisissez **Fichier (File) → Ouvrir (Open)** et sélectionnez un fournisseur. Si ce fournisseur n’est pas connecté, TinyCAD vous invite à vous connecter, puis ouvre le sélecteur de fichiers une fois la connexion établie. Vous pouvez également vous connecter à tout moment depuis la barre d’outils.

1. Ouvrez [TinyCAD dans votre navigateur](https://online.tinycad.net/fs).
2. Ouvrez **Connexions cloud (Cloud connections)** dans le coin supérieur droit. Une fois connecté, le même bouton affiche le fournisseur et le nom de votre compte. Cliquez sur le nom pour afficher directement les actions ; aucun sous-menu supplémentaire n’est disponible.
3. Choisissez **Se connecter à Google Drive (Connect to Google Drive)**, **Se connecter à Microsoft OneDrive (Connect to Microsoft OneDrive)** ou **Se connecter à Dropbox (Connect to Dropbox)**.

   ![Menu des connexions cloud proposant de se connecter à Google Drive, Microsoft OneDrive ou Dropbox](/v4/Images/cloud-storage/cloud-connections.png){: width="346" }

4. Lisez l’explication relative à l’accès et la [politique de confidentialité de TinyCAD](https://www.tinycad.net/Privacy#cloud-storage) associée, puis choisissez **Se connecter (Sign in)**.

   ![La boîte de dialogue « Se connecter à Dropbox » de TinyCAD explique l’accès au dossier de l’application et affiche le bouton « Se connecter »](/v4/Images/cloud-storage/dropbox-sign-in.png){: width="632" }

5. Effectuez la connexion et donnez votre consentement dans l’autre fenêtre. Autorisez les fenêtres contextuelles de connexion si votre navigateur les bloque. Revenez à TinyCAD une fois la connexion établie.

Un seul fournisseur cloud peut être connecté à TinyCAD à la fois. La connexion à un autre fournisseur déconnecte les autres connexions cloud de TinyCAD. Cela ne vous déconnecte pas du site web du fournisseur et ne supprime pas vos fichiers.

## À quels fichiers TinyCAD peut-il accéder ?
{: #which-files-can-tinycad-access}

| Fournisseur | Fichiers accessibles |
| --- | --- |
| **Microsoft OneDrive** | Le dossier dédié de l’application TinyCAD, normalement sous `Apps/<application name>`, ainsi que ses sous-dossiers. TinyCAD ne peut pas accéder aux fichiers situés en dehors de ce dossier. |
| **Dropbox** | Le dossier dédié à l’application TinyCAD et ses sous-dossiers. L’intégration utilise le type d’accès **Dossier de l’application (App folder)** de Dropbox, et non **Dropbox complet (Full Dropbox)**. Les fichiers situés en dehors du dossier spécial sont inaccessibles. |
| **Google Drive** | Les fichiers et dossiers créés ou importés par TinyCAD, ainsi que les fichiers que vous ouvrez explicitement avec TinyCAD. TinyCAD ne peut pas parcourir vos autres fichiers Drive. Google Drive conserve également les paramètres propres à l’application TinyCAD. |

Pour OneDrive et Dropbox, déplacez ou copiez un dessin existant dans le dossier spécial de l’application à l’aide du gestionnaire de fichiers du fournisseur. Pour Google Drive, la création d’un dossier de projet n’autorise pas automatiquement l’accès à tous les fichiers existants qu’il contient. Vous pouvez copier des dessins locaux dans un projet en les faisant glisser dans le panneau **Fichiers (Files)** de TinyCAD. Lorsque vous vous connectez à Google Drive, TinyCAD vous demande l’autorisation d’apparaître dans le menu **Ouvrir avec (Open with)** de Drive. Une fois cette autorisation accordée, vous pouvez ouvrir les fichiers compatibles directement depuis Drive.

La boîte de dialogue de connexion explique les autorisations avant que vous ne les accordiez. Si Dropbox demande l’accès **Dropbox complet (Full Dropbox)** au lieu de l’accès à son dossier d’application, annulez et contactez l’opérateur de TinyCAD ; ces types d’accès sont configurés séparément par Dropbox.

## Projets et fichiers ordinaires
{: #projects-and-ordinary-files}

Choisissez **Fichier (File) → Ouvrir un projet… (Open project…)** et sélectionnez un fournisseur dans le sélecteur de projets. Si vous devez vous connecter, utilisez le bouton **Se connecter à (Connect to)** du fournisseur dans le sélecteur. Une fois connecté, vous pouvez ouvrir un projet existant ou en créer un nouveau.

Le sélecteur de projets répertorie les dossiers de premier niveau du stockage accessible du fournisseur connecté. Les projets Google Drive se trouvent directement dans **Mon Drive (My Drive)** ; les projets OneDrive et Dropbox se trouvent dans le dossier de l’application TinyCAD. Les projets peuvent contenir des sous-dossiers. Consultez [Projets](../Projects/) pour créer, ouvrir et supprimer des dossiers de projet.

![Boîte de dialogue « Ouvrir un projet » avec Microsoft OneDrive sélectionné et le dossier exemple « Amplificateur stéréo » prêt à être ouvert](/v4/Images/cloud-storage/onedrive-project-picker.png){: width="592" }

**Fichier (File) → Ouvrir (Open)** reste disponible lorsqu’un projet est ouvert. Un dessin situé dans le projet s’ouvre avec les fichiers du projet. Un fichier situé en dehors du projet s’ouvre dans une fenêtre TinyCAD ou un onglet de navigateur distinct, sans fermer le projet en cours ni perdre les modifications non enregistrées. **Ouvrir les fichiers récents (Open Recent)** suit la même règle. Ce comportement s’applique également aux éditions Desktop et Workspace, qui utilisent leur propre système de fichiers.

Une petite icône tournante dans la barre de titre indique qu’une opération cloud est en cours. Elle ne recouvre pas l’éditeur et ne le verrouille pas. Attendez la fin de l’enregistrement avant de fermer la fenêtre.

## Déconnecter
{: #disconnect}

Cliquez sur le nom du compte et choisissez **Déconnecter (Disconnect)<provider>**. TinyCAD efface son cookie de connexion. Vos fichiers cloud restent chez le fournisseur. Le consentement accordé au fournisseur peut rester actif jusqu’à ce que vous le révoquiez séparément dans les paramètres de votre compte auprès de ce fournisseur.

## Confidentialité et cookies de connexion
{: #privacy-and-connection-cookies}

La connexion est gérée directement par votre fournisseur. TinyCAD ne reçoit ni ne stocke jamais le mot de passe de votre compte auprès du fournisseur. Il reçoit toutefois des jetons d’autorisation et des informations de compte de base, telles que votre nom d’affichage et votre identifiant de compte, afin d’effectuer les opérations que vous demandez.

Ces informations sont conservées dans un cookie de navigateur chiffré, doté des attributs Secure et HttpOnly, pendant une durée maximale de 30 jours à compter de la connexion. Un cookie distinct associé au processus de connexion est conservé pendant 10 minutes au maximum. Le serveur déchiffre temporairement le cookie pour effectuer les requêtes auprès du fournisseur ; il n’enregistre pas ces identifiants cloud ni ces profils dans la base de données des comptes TinyCAD.

Le contenu et les métadonnées des fichiers cloud transitent temporairement par le serveur de TinyCAD pour effectuer les opérations que vous demandez. TinyCAD ne conserve pas de copies des fichiers cloud sur ses serveurs, n’examine pas manuellement leur contenu et ne les utilise pas à des fins d’analyse, de publicité ou d’entraînement de modèles sans rapport avec votre demande. Votre fournisseur conserve les fichiers conformément à ses propres politiques. Votre navigateur peut conserver les chemins récents, les préférences de fournisseur et l’état de l’interface des projets jusqu’à ce que vous effaciez son stockage.

Consultez la [politique de confidentialité de TinyCAD](https://www.tinycad.net/Privacy#cloud-storage) pour en savoir plus sur la conservation des données, la journalisation et les flux de données distincts associés aux téléversements publics et aux outils d’IA facultatifs.
