---
layout: default
---
# Imprimer ou exporter un dessin
{: #print-or-export-a-drawing}
{: #print-or-export-pdf-and-svg}

Imprimez les feuilles sélectionnées, enregistrez un PDF ou exportez la feuille active au format SVG pour en faire une illustration.

<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Navigateur
{: #browser}

#### Imprimer un dessin
{: #print-a-drawing}

1. Ouvrez **Fichier → Imprimer** dans la barre d’outils.
2. Vérifiez la page dans **Aperçu avant impression**, puis imprimez-la.

#### Enregistrer un PDF
{: #save-a-pdf}

1. Choisissez **Fichier → Exporter → Exporter au format PDF**.
2. Dans le nouvel onglet, utilisez le bouton **Enregistrer** de la visionneuse PDF.

### Application de bureau
{: #desktop-app}

Choisissez **Fichier → Imprimer** pour ouvrir **Aperçu avant impression**. Le dessin apparaît à gauche et les paramètres de l’imprimante à droite.

<img src="/v4/Images/desktop-print-preview.png" alt="TinyCAD Print Preview showing a drawing, printer settings and sheet selection" />

#### Imprimer directement
{: #print-directly}

1. Si le dessin comporte plusieurs feuilles, utilisez **Précédent** et **Suivant** pour en afficher un aperçu. Toutes les feuilles sont sélectionnées par défaut. Décochez les cases sous **Feuilles à imprimer** pour les feuilles à omettre.
2. Choisissez une **Imprimante** ou laissez **Imprimante par défaut du système** sélectionné. Définissez le **Format du papier**, l’**Orientation**, le **Nombre de copies**, le **Mode couleur** et l’**Impression recto verso**. Choisissez **Correspondre au dessin** pour utiliser l’orientation de la première feuille sélectionnée.
3. Sélectionnez **Imprimer** pour envoyer directement les feuilles sélectionnées à l’imprimante. Pour réutiliser vos paramètres la prochaine fois, sélectionnez **Enregistrer les paramètres de l’imprimante** avant d’imprimer.

Le **Format du papier** dans l’aperçu avant impression s’applique au travail d’impression. Pour modifier les dimensions de la feuille du dessin, ouvrez [Format de page](../Page-Size/) dans le menu **Paramètres**. Vous pouvez saisir les dimensions en millimètres ou en pouces.

#### Impression avancée
{: #advanced-print}

Sélectionnez **Impression avancée…** pour créer un PDF des feuilles sélectionnées à l’échelle de leurs dimensions. Sous Windows et macOS, TinyCAD ouvre le PDF dans votre visionneuse PDF par défaut. Utilisez les commandes d’impression de cette visionneuse pour choisir l’imprimante et les options supplémentaires. Sous Linux, TinyCAD ouvre le PDF et affiche la boîte de dialogue d’impression du système. Si vous annulez cette boîte de dialogue, le PDF reste ouvert.

**Impression avancée…** est également disponible lorsque TinyCAD ne détecte aucune imprimante. Pour enregistrer un fichier PDF à utiliser ultérieurement, choisissez **Fichier → Exporter → Exporter au format PDF**.

</div>

## Exporter un SVG
{: #export-an-svg}
{: #svg-export}

Choisissez **Fichier → Exporter → Exporter au format SVG**. TinyCAD exporte uniquement la feuille active. Pour l’utiliser comme un DXF, convertissez le fichier exporté à l’aide d’un convertisseur SVG vers DXF.

## Vérifier la page avant l’exportation
{: #check-the-page-before-export}

- [Définir le format et l’orientation de la feuille](../Page-Size/).
- [Ajouter un cartouche](../Design-Details-box/).
- [Vérifier les dessins comportant plusieurs feuilles](../Multiple-Sheet-Drawings/).
