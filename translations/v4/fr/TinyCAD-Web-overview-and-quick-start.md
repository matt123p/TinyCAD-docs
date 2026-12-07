---
layout: default
---
# Démarrage rapide de TinyCAD Web
{: #tinycad-web-quick-start}

TinyCAD pour le Web s’exécute dans votre navigateur sans installation. Il ouvre les dessins `.dsn` et `.dzn` compressés, ainsi que les bibliothèques `.tclib` compatibles avec TinyCAD Desktop.

## Avant de commencer
{: #before-you-start}

Utilisez un navigateur à jour. Chrome ou Edge permettent un accès direct aux fichiers locaux lorsque le navigateur le prend en charge ; les autres navigateurs peuvent utiliser le processus de téléversement et de téléchargement de fichiers locaux. Autorisez la fenêtre contextuelle de connexion du fournisseur lorsque vous vous connectez à un service de stockage cloud. Lisez les [Conditions générales](https://www.tinycad.net/TCs) et la [Politique de confidentialité](https://www.tinycad.net/Privacy).

## Ouvrir TinyCAD
{: #open-tinycad}

Accédez à <https://online.tinycad.net/fs>. Vous pouvez travailler sur un dessin local ou connecter Google Drive, Microsoft OneDrive ou Dropbox dans le même éditeur de navigateur. L’ancienne adresse `/ga` n’est pas nécessaire pour choisir Google Drive.

La page d’accueil propose **Nouveau dessin** et **Ouvrir un fichier…**. Les commandes de projet sont disponibles une fois connecté à un fournisseur cloud. Pour obtenir de l’aide, rendez-vous sur [TinyCAD Discord](https://discord.gg/bdXnjhrSYQ).

## Enregistrer un dessin local
{: #save-a-local-drawing}

Choisissez **Nouveau dessin** ou **Ouvrir un fichier… → Fichier local**. Enregistrez à l’aide du sélecteur de fichiers du navigateur lorsqu’il est disponible ; sinon, téléchargez la copie enregistrée. Il n’est pas nécessaire de se connecter au cloud pour les fichiers locaux individuels. L’édition navigateur avec fichiers locaux ne crée pas de projet adossé au système de fichiers.

## Enregistrer dans un espace de stockage cloud
{: #save-in-cloud-storage}

1. Ouvrez **Connexions cloud** dans la barre de titre et choisissez un fournisseur.
2. Lisez les explications sur les accès dans la boîte de dialogue de connexion, puis choisissez **Se connecter**.
3. Terminez la connexion et donnez votre consentement auprès du fournisseur, puis revenez à TinyCAD.
4. Utilisez **Fichier → Ouvrir** pour sélectionner un fichier local ou un fournisseur connecté. Enregistrez les fichiers cloud auprès de ce fournisseur.
5. Cliquez sur le nom du compte connecté pour vous déconnecter ou changer de fournisseur. La connexion à Google Drive demande également l’autorisation d’ajouter **Ouvrir avec TinyCAD** à Drive.

TinyCAD ne connecte qu’un seul fournisseur cloud à la fois. OneDrive et Dropbox sont limités au dossier spécial de l’application TinyCAD et à ses sous-dossiers. Google Drive affiche les fichiers créés ou téléversés par TinyCAD, ainsi que ceux que vous ouvrez explicitement avec TinyCAD. Pour en savoir plus sur les autorisations, consultez [Stockage cloud](../Cloud-storage/).

## Démarrer un projet
{: #start-a-project}

Après vous être connecté, choisissez **Fichier → Ouvrir un projet…**. Sélectionnez le fournisseur dans la boîte de dialogue du projet, puis ouvrez un dossier existant ou choisissez **Nouveau projet → Créer et ouvrir**. Les commandes de projet sont désactivées lorsque le navigateur est déconnecté. Consultez [Projets](../Projects/) pour les opérations sur les dossiers, les bibliothèques partagées et les schémas liés.

Lorsqu’un projet est ouvert, **Ouvrir** et **Ouvrir les éléments récents** restent dans les dessins de ce projet. Les fichiers externes s’ouvrent dans une fenêtre ou un onglet TinyCAD distinct, sans fermer le projet en cours.

## Confidentialité
{: #privacy}

La modification d’un dessin local ne téléverse pas le dessin par l’intermédiaire de l’intégration de stockage cloud. Les opérations cloud font transiter temporairement le contenu des fichiers et leurs métadonnées par le serveur principal de TinyCAD ; TinyCAD ne conserve pas de copies des fichiers cloud côté serveur et n’examine pas manuellement leur contenu. Les mots de passe des fournisseurs ne sont jamais transmis à TinyCAD. Les jetons d’autorisation et les informations de profil de base sont conservés dans un cookie de navigateur chiffré, et non dans la base de données des comptes TinyCAD. Lisez [Confidentialité du stockage cloud](../Cloud-storage/#privacy-and-connection-cookies) et la [politique de confidentialité complète](https://www.tinycad.net/Privacy#cloud-storage).

Les recherches en ligne facultatives, les statistiques d’utilisation, les téléversements publics et les fonctionnalités d’IA suivent des flux de données distincts. Le choix d’un fichier local ne désactive pas automatiquement ces fonctionnalités.

## Étape suivante
{: #next-step}

Continuez avec [Votre premier dessin](../Your-first-drawing/) ou revenez à [Premiers pas](../Getting-started/).
