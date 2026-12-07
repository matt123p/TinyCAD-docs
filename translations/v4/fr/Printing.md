---
layout: default
---
# Impression et exportation
{: #printing-and-exporting}

<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Navigateur
{: #browser}

Dans le menu **File (Fichier)** de la barre d’outils, choisissez **Print… (Imprimer…)** en bas pour ouvrir l’aperçu avant impression. Pour ouvrir le dessin au format PDF dans un nouvel onglet, choisissez **File (Fichier) → Export (Exporter) → Export to PDF (Exporter au format PDF)**. Utilisez le lecteur PDF pour l’enregistrer ou l’imprimer.


### Application de bureau
{: #desktop-app}

Choisissez **File (Fichier) → Print (Imprimer)** pour ouvrir l’**aperçu avant impression**. Le dessin apparaît à gauche et les paramètres de l’imprimante à droite.

<img src="/v4/Images/desktop-print-preview.png" alt="TinyCAD Print Preview showing a drawing, printer settings and sheet selection" />

#### Imprimer directement
{: #print-directly}

1. Si le dessin comporte plusieurs feuilles, utilisez **Prev (Précédent)** et **Next (Suivant)** pour les afficher dans l’aperçu. Toutes les feuilles sont sélectionnées par défaut. Décochez les cases sous **Sheets to Print (Feuilles à imprimer)** pour les feuilles que vous souhaitez omettre.
2. Choisissez une **Printer (Imprimante)**, ou laissez **System default printer (Imprimante système par défaut)** sélectionnée. Définissez le **Paper Size (Format du papier)**, l’**Orientation**, le nombre de **Copies**, le **Colour mode (Mode couleur)** et l’option **Double-sided printing (Impression recto verso)**. Choisissez **Match drawing (Adapter au dessin)** pour utiliser l’orientation de la première feuille sélectionnée.
3. Sélectionnez **Print (Imprimer)** pour envoyer directement les feuilles sélectionnées à l’imprimante. Pour réutiliser vos paramètres la prochaine fois, sélectionnez **Save printer settings (Enregistrer les paramètres de l’imprimante)** avant l’impression.

Le **Paper Size (Format du papier)** dans l’aperçu avant impression s’applique au travail d’impression. Pour modifier les dimensions de la feuille du dessin, ouvrez [Format de page](../Page-Size/) dans le menu **Settings (Paramètres)**. Vous pouvez saisir les dimensions en millimètres ou en pouces.

#### Impression avancée
{: #advanced-print}

Sélectionnez **Advanced Print… (Impression avancée…)** pour créer un PDF des feuilles sélectionnées en respectant leurs dimensions de dessin. Sous Windows et macOS, TinyCAD ouvre le PDF dans votre lecteur PDF par défaut. Utilisez les commandes d’impression de ce lecteur pour choisir l’imprimante et les options supplémentaires. Sous Linux, TinyCAD ouvre le PDF et affiche la boîte de dialogue d’impression du système. Si vous annulez cette boîte de dialogue, le PDF reste ouvert.

**Advanced Print… (Impression avancée…)** est également disponible lorsque TinyCAD ne trouve aucune imprimante. Pour enregistrer un fichier PDF afin de l’utiliser ultérieurement, choisissez **File (Fichier) → Export (Exporter) → Export to PDF (Exporter au format PDF)**.

</div>

## Exportation SVG
{: #svg-export}

Choisissez **File (Fichier) → Export (Exporter) → Export to SVG (Exporter au format SVG)** pour créer un fichier SVG à utiliser dans des documents ou sur des pages Web.
Remarques :

- L’exportation SVG ne comprend que la feuille active (format d’une seule page)
- Des convertisseurs SVG vers DXF gratuits sont disponibles en ligne
- Consultez [Format de page](../Page-Size/) si vous devez ajuster les dimensions de la feuille avant l’impression ou l’exportation.
- Consultez [Zone des détails du dessin](../Design-Details-box/) si vous souhaitez inclure les détails du cartouche dans le résultat.
- Consultez [Dessins à plusieurs feuilles](../Multiple-Sheet-Drawings/) si votre conception comporte plusieurs feuilles.

- Retour à [Dessin](../User-guide/)
- Retour à [Sommaire de la v4](../CONTENTS/)
