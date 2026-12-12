---
layout: default
---
# Générer une nomenclature
{: #generate-a-bill-of-materials}
{: #generate-and-cost-a-bill-of-materials}

Créez une liste de pièces à partir de votre schéma et enregistrez-la au format CSV. Ajoutez les prix unitaires pour estimer le coût total.

## Générer la liste de pièces
{: #generate-the-parts-list}
{: #choose-columns-and-generate-the-bom}

1. Ouvrez votre schéma et [vérifiez la numérotation](../Annotate-Symbols/). Pour un projet comportant des dessins liés, ouvrez le **schéma parent** afin d’inclure ses composants enfants.
2. Choisissez **Outils → Nomenclature (Bill of Materials)** dans Desktop, ou **Fichier → Nomenclature (Bill of Materials)** dans TinyCAD Web et Workspace.
3. Sélectionnez **Ajouter une colonne (Add column)** pour inclure les champs dont vous avez besoin. Faites glisser les lignes pour placer les colonnes dans l’ordre souhaité.
4. Sélectionnez **Générer la nomenclature (Generate BOM)**. Vérifiez les quantités par rapport à votre dessin.

<aside class="manual-ai-callout" markdown="1">

**Assistant IA · TinyCAD Desktop**

**Rechercher des pièces et des prix pour votre nomenclature**

Lorsque la recherche sur le Web est activée, demandez à l’assistant de trouver les références fournisseur et les prix unitaires. Vérifiez les résultats avant qu’il ne renseigne les champs d’achat.

[Connecter l’assistant IA](../AI-Setup/)
[Chiffrer les pièces et générer une nomenclature](../AI-Tasks/#research-parts-for-a-bill-of-materials)

</aside>

![Boîte de dialogue Choisir les colonnes de la nomenclature, avec la ligne Référence fabricant sélectionnée et ses boutons de déplacement et de suppression visibles](/v4/Images/bom/bom-columns.png)

Utilisez les flèches vers le haut et vers le bas pour réordonner les colonnes, ou le bouton de corbeille pour en supprimer une. Survolez une ligne ou placez-y le focus pour afficher les commandes. Enregistrez votre dessin pour conserver les paramètres des colonnes.

## Enregistrer le fichier CSV
{: #save-the-csv}

### Dessin autonome
{: #standalone-drawing}
{: #normal-mode-a-standalone-drawing}

La nomenclature s’ouvre dans une feuille **BOM** supplémentaire de la fenêtre de dessin. Pour conserver un fichier CSV séparé, utilisez **Enregistrer sous (Save As)** dans la barre d’outils de la nomenclature. **Enregistrer (Save)** est disponible une fois que TinyCAD a mémorisé un emplacement d’exportation. En mode fichiers locaux du navigateur, utilisez **Télécharger la nomenclature (Download BOM)**. Sélectionnez **Fermer la nomenclature (Close BOM)** pour revenir au schéma.

![Feuille BOM autonome montrant R1 et R2 regroupés avec une quantité de deux, un coût total de 0.16 et la barre d’outils de la nomenclature](/v4/Images/bom/standalone-bom.png)

### Mode projet
{: #project-mode}

La nomenclature s’ouvre dans un onglet de fichier **CSV** distinct et non enregistré, à côté du schéma. Le point sur l’onglet indique que des modifications ne sont pas enregistrées. Utilisez **Enregistrer (Save)** ou **Tout enregistrer (Save All)** pour conserver le fichier CSV dans le projet. Le schéma et le CSV sont des fichiers distincts ; enregistrez donc également le schéma si vous souhaitez conserver les paramètres de la nomenclature.

![Espace de travail du projet avec un onglet CSV d’exemple Parts non enregistré à côté du schéma source et la nomenclature ouverte en vue Tableau](/v4/Images/bom/project-bom.png)

#### Afficher et redimensionner les colonnes CSV
{: #view-and-resize-csv-columns}

Les fichiers CSV s’ouvrent par défaut en vue **Tableau (Table)**, avec des en-têtes de colonnes qui restent visibles lors du défilement. Passez en vue **Texte (Text)** pour modifier le contenu du CSV.

La largeur initiale des colonnes est déterminée par leur contenu et plafonnée à environ 250 pixels. Faites glisser le bord droit d’un en-tête de colonne pour la redimensionner, ou placez le focus sur le séparateur et utilisez les flèches Gauche et Droite. Pour une nomenclature de projet générée, redimensionnez ses colonnes pendant que le schéma source est ouvert, puis enregistrez le schéma pour réutiliser ces largeurs lors de la prochaine génération de nomenclature à partir de celui-ci.

## Ajouter des informations d’achat à un symbole
{: #add-purchasing-information-to-a-symbol}

Sélectionnez un symbole placé et ouvrez **Ajouter un attribut (Add Attribute)** dans **Propriétés du symbole (Symbol Properties)**. Choisissez un champ dans le menu, puis saisissez sa valeur dans le tableau des propriétés. Tous les champs sont facultatifs.

| Attribut du symbole | Valeur à saisir |
| --- | --- |
| **Référence fabricant** | La référence attribuée par le fabricant. |
| **Notes d’achat** | Instructions de commande, telles qu’une quantité minimale de commande ou un substitut acceptable. |
| **Vendeur** | Le fournisseur auprès duquel vous prévoyez de commander. |
| **SKU** | Le code de commande du fournisseur. |
| **Prix** | Le prix d’une pièce, avec un point décimal, par exemple `0.08`. Utilisez la même devise dans toute la conception. |
| **Lien Web** | Un lien vers la fiche du fournisseur ou la page produit du fabricant. |

![Menu Ajouter un attribut dans Propriétés du symbole, avec Notes d’achat et Référence fabricant](/v4/Images/bom/symbol-attributes.png)

## Vérifier le total
{: #check-the-total}

Les colonnes disponibles sont **Référence**, **Quantité**, **Nom**, **Vendeur**, **SKU**, **Référence fabricant**, **Notes d’achat**, **Coût unitaire**, **Lien Web** et **Coût total**. Le **Coût unitaire** provient de l’attribut **Prix** du symbole. Le **Coût total** additionne les prix de toutes les pièces de la ligne. Le **Total général** au bas du tableau additionne les prix disponibles, y compris ceux des pièces dont la colonne **Coût unitaire** est masquée. Les cellules de coût correspondantes restent vides lorsque les prix sont manquants.

Vérifiez les prix manquants et générez de nouveau la liste après avoir mis à jour les champs d’achat.

## Comment TinyCAD regroupe les pièces
{: #how-tinycad-groups-parts}

Des pièces physiques distinctes partagent une ligne lorsque leurs valeurs correspondent dans les colonnes de détails sélectionnées. **Référence**, **Quantité** et **Coût total** sont calculés pour le groupe. Par exemple, deux résistances identiques sont indiquées comme **R1, R2** avec une quantité de **2**. Si les résistances ont des notes d’achat différentes, l’affichage de **Notes d’achat** attribue une ligne à chaque résistance. Masquer cette colonne leur permet de partager une ligne lorsque les autres détails sélectionnés correspondent.

Pour un symbole multipartie, TinyCAD ne compte qu’une fois le boîtier physique. Si **U6A** et **U6B** ne diffèrent que par leurs notes d’achat, la nomenclature affiche une seule ligne **U6** et indique les notes différentes par unité lorsque **Notes d’achat** est sélectionné. Si un autre détail sélectionné diffère, TinyCAD affiche des lignes distinctes dans l’ordre des unités, par exemple **U6A**, puis **U6B**. Seule la première ligne comporte la quantité et le coût.
