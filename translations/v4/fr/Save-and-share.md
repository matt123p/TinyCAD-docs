---
layout: default
---
# Ouvrir, enregistrer et partager des dessins
{: #open-save-and-share-drawings}

Utilisez **Nouveau dessin (New drawing)** pour créer une feuille vierge, ou **Fichier → Ouvrir (File → Open)** pour ouvrir un fichier existant. Pour essayer des modifications sans altérer l’original, choisissez **Enregistrer sous (Save As)** et donnez un autre nom à la copie avant de la modifier.

## Où le fichier sera-t-il enregistré ?
{: #where-will-the-file-go}

| Édition | Enregistrer un dessin | Le rouvrir |
| --- | --- | --- |
| TinyCAD Desktop | Choisissez **Fichier → Enregistrer sous (File → Save As)**, sélectionnez un dossier et saisissez un nom de fichier. Utilisez **Enregistrer (Save)** pour les modifications ultérieures. | Choisissez **Fichier → Ouvrir (File → Open)** ou sélectionnez le dessin dans la liste des fichiers récents. |
| TinyCAD Web avec fichiers locaux | Utilisez **Enregistrer (Save)** ou **Enregistrer sous (Save As)**. Lorsque l’accès direct aux fichiers n’est pas disponible, le navigateur télécharge une copie. | Choisissez **Ouvrir un fichier… → Fichier local (Open file… → Local file)** et sélectionnez la copie la plus récente. Vérifiez le dossier Téléchargements pour repérer les copies numérotées. |
| TinyCAD Web avec stockage cloud | [Connectez un fournisseur](../Cloud-storage/) et choisissez sa destination lors de l’enregistrement. | Ouvrez le fichier depuis le même compte. S’il est introuvable, vérifiez les dossiers accessibles du fournisseur. |
| Espace de travail | Enregistrez dans le système de fichiers du serveur disponible dans votre espace de travail. | Rouvrez le fichier ou [le projet](../Projects/) dans cet espace de travail. |

Dans un projet, **Enregistrer (Save)** s’applique au fichier actif. **Tout enregistrer (Save All)** conserve les modifications apportées aux fichiers ouverts. Vérifiez les points sur les onglets des fichiers avant de changer de projet.

<details markdown="1">
<summary>Comparer un téléchargement du navigateur à un enregistrement dans l’espace de travail</summary>

**Téléchargement local du navigateur**

Lorsque le navigateur télécharge une copie, ouvrez la liste des téléchargements du navigateur. Utilisez le bouton de dossier à côté du fichier le plus récent pour le localiser. Cet exemple provient d’une session locale de TinyCAD Web.

![La liste des téléchargements du navigateur affiche LED.dzn et un bouton permettant d’ouvrir son dossier](/v4/Images/tasks/download-list.png)

**Espace de travail**

Choisissez **Enregistrer sous (Save As)**, sélectionnez la destination dans **Espace de travail (Workspace)**, saisissez un nom de fichier et choisissez **Enregistrer (Save)**. Rouvrez le fichier depuis cet espace de travail.

![Boîte de dialogue Enregistrer le fichier de l’espace de travail, avec Indicator.dsn saisi dans le champ du nom de fichier](/v4/Images/tasks/workspace-save.png)

</details>

## Envoyer une copie
{: #send-a-copy}

1. Enregistrez le dessin. Rouvrez le fichier enregistré et vérifiez une modification récente.
2. Envoyez le fichier **.dsn** ou **.dzn** pour modification. Conservez l’extension choisie par TinyCAD. Pour un fichier de simulation plus petit, consultez [l’enregistrement sans résultats](../Simulation/#save-and-share-results).
3. Pour les dessins liés, [partagez le projet complet](../Share-projects/). Pour un lecteur qui a seulement besoin de le consulter, [exportez un PDF ou un SVG](../Printing/).

Conservez une sauvegarde séparée avant de remplacer un dessin existant. [Formats de fichier](../File-formats/) explique quels fichiers TinyCAD peut rouvrir.
