---
layout: default
---
# Organiser les conceptions de grande taille
{: #organising-larger-designs}

Si un schéma devient encombré, déterminez si vous avez besoin de davantage d’espace de dessin, d’un emplacement pour regrouper les fichiers associés ou d’un circuit réutilisable.

| Votre besoin | Comment vous organiser |
| --- | --- |
| Un diagramme unique à envoyer dans un seul fichier | [Enregistrer un dessin autonome](../Save-and-share/). |
| Davantage d’espace pour le même circuit | [Ajouter des feuilles](../Multiple-Sheet-Drawings/). Les étiquettes de réseau identiques sont connectées d’une feuille à l’autre. |
| Regrouper dessins, fiches techniques et bibliothèques | [Ouvrir un dossier de projet](../Projects/). Les onglets de fichiers permettent de passer d’un document à l’autre, et les onglets de feuilles de passer d’une feuille à l’autre dans un dessin. |
| Un bloc de circuit utilisé à plusieurs endroits | [Placer un dessin enfant dans un parent](../Hierarchical-Designs/). Chaque instance possède ses propres connexions via des ports nommés. |
| Une conception portable à transmettre à un autre utilisateur | [Rassembler et vérifier les fichiers du projet](../Share-projects/). |
| Un historique des modifications | [Utiliser Git dans TinyCAD Desktop](../Project-Source-Control/). |

Un projet peut contenir des dessins indépendants. Placer deux fichiers dans le même dossier ne les connecte pas électriquement.

<aside class="manual-ai-callout" markdown="1">

**Assistant IA · TinyCAD Desktop**

**Générer un sous-bloc réutilisable**

Demandez à l’assistant de dessiner le circuit dans un schéma enfant et d’étiqueter ses connexions. Faites correspondre ces étiquettes aux broches que vous ajoutez au symbole hiérarchique.

[Connecter l’assistant IA](../AI-Setup/)
[Créer et réutiliser un sous-bloc](../AI-Tasks/#create-a-reusable-sub-block)

</aside>

## Essayez avec l’amplificateur stéréo
{: #try-it-with-the-stereo-amplifier}

[Ouvrez le projet d’amplificateur stéréo](../Bundled-Examples/#stereo-transistor-headphone-amplifier-project) et développez **Hiérarchie (Hierarchy)**. Ouvrez U1, puis U2. Les deux utilisent le même dessin d’amplificateur mono. Comparez leurs connexions dans le dessin parent avant de modifier le dessin enfant partagé.

Utilisez Desktop, Workspace ou un fournisseur cloud connecté pour vos projets. Dans TinyCAD Web avec uniquement des fichiers locaux, vous pouvez toujours utiliser plusieurs feuilles.
