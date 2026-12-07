---
layout: default
---
# Éditeur de netlist
{: #netlist-editor}

L’`Netlist Editor` est une nouvelle fonctionnalité de TinyCAD v4.

Utilisez cette fonctionnalité si vous souhaitez :

- voir comment TinyCAD a regroupé vos fils et vos étiquettes en réseaux
- trouver où un réseau est utilisé dans le dessin
- attribuer un type à un réseau
- modifier l’apparence d’un groupe de réseaux dans le schéma

## Présentation de la vue Netlist
{: #what-the-netlist-view-is}

L’`Netlist Editor` est une liste dynamique des réseaux de votre dessin.

Un réseau est une connexion électrique. TinyCAD le détermine à partir de vos :

- fils
- broches
- étiquettes
- symboles d’alimentation

La liste est dynamique et se met à jour automatiquement pendant que vous modifiez le schéma.

## Comment l’ouvrir
{: #how-to-open-it}

1. Regardez le panneau inférieur de l’éditeur.
2. Si vous voyez `Symbols`, utilisez le bouton de mode et passez à `Netlist`.

Si un autre panneau est ouvert parce qu’un élément est sélectionné, annulez d’abord la sélection.

![Vue Netlist sous le schéma du diviseur, avec la ligne OUT en surbrillance](../Images/netlist-editor/netlist-overview.png)

Dans cet exemple de diviseur fourni, la ligne `OUT` relie `R1.2` à `R2.1`.
Le survol de cette ligne met en surbrillance la connexion dans le dessin.

## Signification de chaque colonne
{: #what-each-column-means}

- `Net` : nom du réseau ou numéro de réseau interne
- `Sheet` : feuille où se trouve l’élément principal de cette ligne
- `Connections` : nombre de connexions de broches sur ce réseau
- `Labels` : étiquettes trouvées sur ce réseau
- `Type` : type de netlist attribué à ce réseau
- `Symbols` : composants et broches connectés à ce réseau

## Utilisation de la vue Netlist
{: #how-to-use-the-netlist-view}

### Rechercher un réseau
{: #find-a-net}

Utilisez le champ de recherche pour filtrer la liste.

Vous pouvez effectuer une recherche par :

- nom du réseau
- nom de la feuille
- texte de l’étiquette
- référence du symbole
- nom du type

### Mettre un réseau en surbrillance dans le dessin
{: #highlight-a-net-in-the-drawing}

Placez le pointeur de la souris sur une ligne.

TinyCAD met en surbrillance les éléments du réseau correspondant dans le schéma pour vous montrer où il se trouve.

### Accéder à un réseau dans le dessin
{: #jump-to-a-net-in-the-drawing}

Cliquez sur une ligne.

TinyCAD accède à l’élément correspondant dans la feuille appropriée.

## Comment attribuer un type à un réseau
{: #how-to-assign-a-type-to-a-net}

Sélectionnez un fil dans le schéma et utilisez **Wire Properties → Netlist type** pour modifier le type du réseau auquel il est connecté. Vous pouvez également ouvrir la vue **Netlist** et utiliser la liste **Type** sur la ligne en surbrillance. Pour créer un type avec son propre style de fil, ouvrez **Netlist Types** et définissez d’abord le style.

Un type de réseau est un ensemble réutilisable de styles de dessin. Attribuez le même type à plusieurs réseaux pour leur donner la même apparence. La modification de ce type met à jour tous les réseaux qui l’utilisent. Vous pouvez aussi définir des couleurs propres pour les étiquettes et les symboles d’alimentation des réseaux d’un type, ou enregistrer des notes sous forme d’attributs. La mise en forme modifie l’apparence du dessin tout en préservant ses connexions électriques.

## Exemple – Mettre en vert et épaissir le fil OUT du diviseur
{: #example--make-the-dividers-out-wire-green-and-thicker}

Ouvrez le dessin `divider` fourni avec **Open Example** → **SPICE tutorial**, puis zoomez sur le circuit. Dans le panneau inférieur, passez de **Symbols** à **Netlist**. L’étiquette **OUT** identifie le réseau entre les broches **R1.2** et **R2.1**. Il utilise initialement le type `default` et une épaisseur de fil normale.

![Diviseur avant la mise en forme, montrant le fil OUT bleu et fin entre R1 et R2](../Images/netlist-editor/netlist-wire-before.png)

### Créer le style de fil
{: #create-the-wire-style}

1. Cliquez sur **Netlist Types**, cliquez sur **Add** et nommez le nouveau type `control`.
2. Sur la ligne `control`, définissez **Wire thickness** sur `4`. La valeur `1` correspond à l’épaisseur de ligne normale. Appuyez sur **Tab** pour valider la valeur.
3. Sur la même ligne, cliquez sur la cellule **Wire colour**. Cochez **Override colour** et saisissez `007F5F` dans le champ **Hex** pour obtenir du vert. L’aperçu affiche le fil avec les deux paramètres appliqués.
4. Cliquez sur **OK** dans le sélecteur de couleurs. Vérifiez l’échantillon vert et la valeur d’épaisseur sur la ligne `control`, puis cliquez sur **OK** dans **Netlist Types** pour enregistrer le type.

![Sélecteur de couleur du fil pour control, avec Override colour coché et le fil vert visible dans l’aperçu](../Images/netlist-editor/netlist-wire-colour.png)

![Netlist Types affichant l’échantillon vert Wire colour et Wire thickness réglé sur 4 sur la ligne control](../Images/netlist-editor/netlist-wire-type.png)

### Appliquer le style à OUT
{: #apply-the-style-to-out}

1. Cliquez sur le fil juste au-dessus de **R2** dans le schéma. TinyCAD met en surbrillance la ligne **OUT** dans le panneau **Netlist**.
2. Ouvrez la liste **Type** sur la ligne en surbrillance et choisissez `control`.
3. Cliquez sur une zone vide du schéma pour annuler la sélection. Le fil entre **R1.2** et **R2.1** est maintenant vert et plus épais. Choisissez `default` dans la liste **Type** pour rétablir le style de fil normal.

![Fil OUT sélectionné dans le schéma et sa ligne Netlist en surbrillance avec control sélectionné](../Images/netlist-editor/netlist-wire-assignment.png)

![Diviseur après la mise en forme, montrant le fil OUT vert et plus épais entre R1 et R2](../Images/netlist-editor/netlist-wire-after.png)

Utilisez **Save As** pour conserver votre copie modifiée de l’exemple.

### Regarder le tutoriel vidéo
{: #watch-the-walkthrough}

{% include video-player.html src="/v4/videos/netlist-editor/netlist-editor.webm" type="video/webm" poster="/v4/Images/netlist-editor/netlist-walkthrough-start.png" caption="Passez à Netlist, créez un style de fil vert, puis cliquez sur le fil OUT pour trouver sa ligne et lui appliquer le style." %}

## Actions disponibles dans Netlist Types
{: #what-you-can-do-in-netlist-types}

Dans la fenêtre `Netlist Types`, vous pouvez :

- ajouter un nouveau type
- dupliquer un type existant
- renommer un type
- supprimer un type
- modifier la couleur du fil
- modifier la couleur de l’étiquette
- modifier la couleur du symbole d’alimentation
- modifier l’épaisseur du fil
- ajouter vos propres attributs
- prévisualiser le résultat avant l’enregistrement

## Type par défaut
{: #the-default-type}

Le type `default` a un nom fixe et une épaisseur de fil de `1`. TinyCAD utilise les couleurs de cette ligne comme couleurs normales des réseaux du dessin. Les réseaux auxquels aucun type n’est attribué utilisent `default`.

## Comment dupliquer un type
{: #how-to-duplicate-a-type}

Cette fonction est utile si vous souhaitez créer un type semblable à un type existant.

1. Sélectionnez la ligne du type.
2. Cliquez sur `Duplicate`.
3. Renommez la copie et ajustez ses couleurs ou son épaisseur.
4. Cliquez sur `OK`.

## Couleurs des étiquettes et des symboles d’alimentation
{: #label-and-power-symbol-colours}

Utilisez les onglets **Wire**, **Label** et **Power** du sélecteur de couleurs pour modifier chaque couleur indépendamment. Pour un type personnalisé, activez **Override colour** dans chaque onglet que vous souhaitez personnaliser. Un onglet où cette option est désactivée utilise la couleur par défaut du dessin pour l’élément concerné.

## Comment ajouter des attributs
{: #how-to-add-attributes}

Les attributs sont de simples entrées nom/valeur enregistrées avec le type.

Pour les ajouter :

1. Cliquez sur la cellule `Attributes` du type.
2. Cliquez sur `Add Attribute`, puis saisissez le nom et la valeur de l’attribut. Répétez l’opération pour chaque entrée supplémentaire.
3. Enregistrez les attributs.
4. Cliquez sur `OK` dans la boîte de dialogue principale.

![Éditeur d’attributs avec les entrées purpose et notes pour le type control](../Images/netlist-editor/netlist-attributes.png)

Ces exemples d’entrées décrivent l’objectif du type et ajoutent une note de câblage. Elles sont associées au type et peuvent être partagées par tous les réseaux qui lui sont attribués.

Pour le moment, ces attributs sont principalement enregistrés avec le dessin. Ils sont utiles pour conserver des informations supplémentaires sur le type, même s’ils ne sont pas encore utilisés par tous les formats de sortie.


## Pages associées
{: #related-pages}

- [Générer une netlist](../Generate-Netlist/)
- [Nomenclature](../Bill-Of-Materials/)
- [Vérification des règles de conception](../Design-Rules-Check/)
- [Sortie SPICE](../SPICE-output/)
- [Sortie VHDL](../VHDL-output/)

- Retour à [Fonctions avancées](../Advanced/)
- Retour à [Sommaire de v4](../)
