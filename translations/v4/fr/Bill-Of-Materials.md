---
layout: default
---
# Nomenclature
{: #bill-of-materials}

<aside class="manual-ai-callout" markdown="1">

[Compléter les attributs de la nomenclature avec l’IA](../AI-Assistant/#attach-datasheets-and-circuit-images)

Avec une connexion à ChatGPT activée sur le Web, demandez à l’assistant TinyCAD de rechercher des composants et de mettre à jour les attributs de nomenclature dans votre schéma ouvert. Indiquez le site Web de votre fournisseur préféré afin qu’il puisse y rechercher les références, les prix unitaires et les liens vers les produits.

</aside>

La nomenclature répertorie les composants d’un schéma, regroupe les composants identiques et calcule le total des prix que vous avez saisis. En [mode Projet](../Projects/), la génération d’une nomenclature à partir d’un schéma parent inclut également les composants de ses dessins associés.

## Ajouter des informations d’achat à un symbole
{: #add-purchasing-information-to-a-symbol}

Sélectionnez un symbole placé et ouvrez **Ajouter un attribut** dans **Propriétés du symbole**. Choisissez un champ dans le menu, puis saisissez sa valeur dans le tableau des propriétés. Tous les champs sont facultatifs.

| Attribut du symbole | Valeur à saisir |
| --- | --- |
| **Référence fabricant** | La référence attribuée par le fabricant. |
| **Notes d’achat** | Instructions de commande, telles qu’une quantité minimale de commande ou un substitut acceptable. |
| **Fournisseur** | Le fournisseur auprès duquel vous prévoyez de commander. |
| **SKU** | Le code de commande du fournisseur. |
| **Prix** | Le prix d’un composant, avec un point décimal, par exemple `0.08`. Utilisez la même devise dans tout le projet. |
| **Lien Web** | Un lien vers la fiche du fournisseur ou la page produit du fabricant. |

![Menu Ajouter un attribut dans Propriétés du symbole, avec les options Notes d’achat et Référence fabricant](/v4/Images/bom/symbol-attributes.png)

## Choisir les colonnes et générer la nomenclature
{: #choose-columns-and-generate-the-bom}

1. Dans TinyCAD Desktop, choisissez **Outils → Nomenclature** dans le menu de l’application. Dans TinyCAD Web ou Workspace, choisissez **Fichier → Nomenclature** dans la barre d’outils de l’éditeur.
2. Dans **Choisir les colonnes de la nomenclature**, utilisez **Ajouter une colonne** pour inclure un champ. Faites glisser une ligne par sa poignée située à gauche pour modifier l’ordre de sortie. Vous pouvez également utiliser les flèches vers le haut et vers le bas. Survolez une ligne ou sélectionnez-la pour afficher les flèches et le bouton de suppression, qui retire cette colonne.
3. Sélectionnez **Générer la nomenclature**. Enregistrez le schéma pour conserver la sélection et l’ordre des colonnes dans son fichier `.dsn` ou `.dzn`.

![Boîte de dialogue Choisir les colonnes de la nomenclature, avec la ligne Référence fabricant sélectionnée et ses boutons de déplacement et de suppression visibles](/v4/Images/bom/bom-columns.png)

Les colonnes disponibles sont **Référence**, **Quantité**, **Nom**, **Fournisseur**, **SKU**, **Référence fabricant**, **Notes d’achat**, **Coût unitaire**, **Lien Web** et **Coût total**. Le **Coût unitaire** provient de l’attribut **Prix** du symbole. Le **Coût total** additionne les prix de tous les composants de la ligne. Le **Total général** en bas additionne tous les prix disponibles, y compris ceux des composants dont la colonne **Coût unitaire** est masquée. Les prix manquants laissent vides les cellules de coût correspondantes.

### Comment TinyCAD regroupe les composants
{: #how-tinycad-groups-parts}

Des composants physiques distincts partagent une ligne lorsque leurs valeurs correspondent dans les colonnes de détails sélectionnées. **Référence**, **Quantité** et **Coût total** sont calculés pour le groupe. Par exemple, deux résistances identiques sont répertoriées sous **R1, R2** avec une quantité de **2**. Si les résistances ont des notes d’achat différentes, l’affichage de **Notes d’achat** donne à chaque résistance sa propre ligne. Si cette colonne est masquée, elles peuvent partager une ligne lorsque les autres détails sélectionnés correspondent.

Pour un symbole à plusieurs unités, TinyCAD ne compte qu’une fois le boîtier physique. Si **U6A** et **U6B** ne diffèrent que par leurs notes d’achat, la nomenclature affiche une seule ligne **U6** et indique les notes différentes par unité lorsque **Notes d’achat** est sélectionné. Lorsqu’un autre détail sélectionné diffère, TinyCAD affiche des lignes distinctes dans l’ordre des unités, par exemple **U6A**, puis **U6B**. Seule la première ligne indique la quantité et le coût.

## Mode Normal (dessin autonome)
{: #normal-mode-a-standalone-drawing}

La nomenclature s’ouvre dans une feuille supplémentaire **Nomenclature** de la fenêtre de dessin. Pour conserver un fichier CSV séparé, utilisez **Enregistrer sous** dans la barre d’outils de la nomenclature. **Enregistrer** est disponible une fois que TinyCAD a mémorisé un emplacement d’exportation. En mode fichier local du navigateur, utilisez **Télécharger la nomenclature**. Sélectionnez **Fermer la nomenclature** pour revenir au schéma.

![Feuille de nomenclature autonome montrant R1 et R2 regroupées avec une quantité de deux, un coût total de 0.16 et la barre d’outils de la nomenclature](/v4/Images/bom/standalone-bom.png)

## Mode Projet
{: #project-mode}

La nomenclature s’ouvre dans un onglet de fichier **CSV** distinct et non enregistré, à côté du schéma. Le point sur l’onglet indique la présence de modifications non enregistrées. Utilisez **Enregistrer** ou **Tout enregistrer** pour conserver le fichier CSV dans le projet. Le schéma et le fichier CSV sont des fichiers distincts ; enregistrez donc également le schéma pour conserver les paramètres de nomenclature.

![Espace de travail de projet avec un onglet CSV non enregistré de l’exemple Parts à côté du schéma source et la nomenclature ouverte en vue Tableau](/v4/Images/bom/project-bom.png)

### Afficher et redimensionner les colonnes CSV
{: #view-and-resize-csv-columns}

Les fichiers CSV s’ouvrent par défaut en vue **Tableau**, avec des en-têtes de colonnes qui restent visibles pendant le défilement. Passez en vue **Texte** pour modifier le contenu du fichier CSV.

La largeur initiale des colonnes est déterminée par leur contenu et plafonnée à environ 250 pixels. Faites glisser le bord droit d’un en-tête de colonne pour le redimensionner, ou placez le focus sur le séparateur et utilisez les touches fléchées Gauche et Droite. Pour une nomenclature de projet générée, redimensionnez ses colonnes lorsque le schéma source est ouvert, puis enregistrez le schéma pour réutiliser ces largeurs lors de la prochaine génération d’une nomenclature à partir de celui-ci.

- Retour au [dessin](../User-guide/)
- Retour à la [table des matières de v4](../CONTENTS/)
