---
layout: default
---
# Démarrer TinyCAD Web
{: #start-tinycad-web}

TinyCAD pour le Web fonctionne dans votre navigateur sans installation. Il ouvre les dessins `.dsn` et `.dzn` compressés, ainsi que les bibliothèques `.tclib` compatibles avec TinyCAD Desktop.

## Avant de commencer
{: #before-you-start}

Utilisez un navigateur récent. Chrome ou Edge offrent un accès direct aux fichiers locaux lorsque le navigateur le permet ; les autres navigateurs peuvent utiliser le processus de téléversement/téléchargement de fichiers locaux. Autorisez la fenêtre contextuelle de connexion du fournisseur lorsque vous connectez un service de stockage cloud. Lisez les [Conditions générales](https://www.tinycad.net/TCs) et la [Politique de confidentialité](https://www.tinycad.net/Privacy).

## Ouvrir TinyCAD
{: #open-tinycad}

Rendez-vous sur <https://online.tinycad.net/fs>. Vous pouvez travailler sur un dessin local ou connecter Google Drive, Microsoft OneDrive ou Dropbox dans le même éditeur de navigateur. Il n’est pas nécessaire d’utiliser l’ancienne adresse `/ga` pour choisir Google Drive.

La page d’accueil propose **Nouveau dessin (New drawing)** et **Ouvrir un fichier… (Open file…)**. Les commandes de projet deviennent accessibles une fois un fournisseur cloud connecté. Pour obtenir de l’aide, consultez [TinyCAD Discord](https://discord.gg/bdXnjhrSYQ).

## Enregistrer un dessin local
{: #save-a-local-drawing}

Choisissez **Nouveau dessin (New drawing)** ou **Ouvrir un fichier… → Fichier local (Open file… → Local file)**. Enregistrez à l’aide du sélecteur de fichiers du navigateur lorsqu’il est disponible ; sinon, téléchargez la copie enregistrée. Une connexion cloud n’est pas nécessaire pour les fichiers locaux individuels. L’édition pour navigateur avec fichiers locaux ne crée pas de projet adossé au système de fichiers.

## Enregistrer dans un espace de stockage cloud
{: #save-in-cloud-storage}

1. Ouvrez **Connexions cloud (Cloud connections)** dans la barre de titre et choisissez un fournisseur.
2. Lisez l’explication sur l’accès dans la boîte de dialogue de connexion, puis choisissez **Se connecter (Sign in)**.
3. Terminez la connexion et donnez votre consentement auprès du fournisseur, puis retournez dans TinyCAD.
4. Utilisez **Fichier → Ouvrir (File → Open)** pour sélectionner un fichier local ou un fournisseur connecté. Enregistrez les fichiers cloud dans ce même fournisseur.
5. Cliquez sur le nom du compte connecté pour vous déconnecter ou changer de fournisseur. La connexion à Google Drive demande également l’autorisation d’ajouter **Ouvrir avec TinyCAD (Open with TinyCAD)** à Drive.

TinyCAD ne connecte qu’un seul fournisseur cloud à la fois. OneDrive et Dropbox sont limités au dossier spécial de l’application TinyCAD et à ses sous-dossiers. Google Drive affiche les fichiers créés ou téléversés par TinyCAD, ainsi que les fichiers que vous ouvrez explicitement avec TinyCAD. Pour en savoir plus sur les autorisations, consultez [Stockage cloud](../Cloud-storage/).

## Démarrer un projet
{: #start-a-project}

Après la connexion, choisissez **Fichier → Ouvrir un projet… (File → Open project…)**. Sélectionnez le fournisseur dans la boîte de dialogue du projet, puis ouvrez un dossier existant ou choisissez **Nouveau projet → Créer et ouvrir (New project → Create and open)**. Les commandes de projet sont désactivées lorsque le navigateur est déconnecté. Consultez [Projets](../Projects/) pour les opérations sur les dossiers, les bibliothèques partagées et les schémas liés.

Lorsqu’un projet est ouvert, **Ouvrir (Open)** et **Ouvrir les fichiers récents (Open Recent)** conservent les dessins dans ce projet. Les fichiers externes s’ouvrent dans une fenêtre ou un onglet TinyCAD distinct, sans modifier le projet actuel.

## Confidentialité
{: #privacy}

La modification d’un dessin local ne téléverse pas le dessin via l’intégration de stockage cloud. Les opérations cloud font transiter temporairement le contenu des fichiers et leurs métadonnées par le serveur principal de TinyCAD ; TinyCAD ne conserve pas de copies côté serveur des fichiers cloud et n’examine pas manuellement leur contenu. Les mots de passe des fournisseurs ne sont jamais transmis à TinyCAD. Les jetons d’autorisation et les informations de profil de base sont conservés dans un cookie de navigateur chiffré, et non dans la base de données des comptes TinyCAD. Lisez [Confidentialité du stockage cloud](../Cloud-storage/#privacy-and-connection-cookies) et la [politique de confidentialité complète](https://www.tinycad.net/Privacy#cloud-storage).

Les recherches en ligne facultatives, les outils d’analyse, les téléversements publics et les fonctionnalités d’IA utilisent des flux de données distincts. Le choix d’un fichier local ne désactive pas automatiquement ces fonctionnalités.

## Étape suivante
{: #next-step}

Poursuivez avec [Votre premier dessin](../Your-first-drawing/) ou retournez à [Prise en main](../Getting-started/).
