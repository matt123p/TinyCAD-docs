---
layout: default
---
# Inspecter les connexions avec l’éditeur de netlist
{: #inspect-connections-with-the-netlist-editor}

Utilisez l’**éditeur de netlist** pour vérifier quelles broches partagent une connexion pendant que vous dessinez. Pour créer un fichier destiné à un logiciel de PCB, [exporter une netlist PCB](../Generate-Netlist/).

- [Rechercher un signal et mettre en évidence ses fils](#find-a-net).
- [Modifier la couleur et l’épaisseur des fils](#how-to-assign-a-type-to-a-net) pour tous les réseaux d’un type.
- [Enregistrer des attributs pour un type de réseau](#how-to-add-attributes).

## Présentation de la vue Netlist
{: #what-the-netlist-view-is}

La `Netlist Editor` est une liste actualisée en temps réel des réseaux de votre dessin.

Un réseau est une connexion électrique. TinyCAD la détermine à partir de vos :

- fils
- broches
- étiquettes
- symboles d’alimentation

La liste est actualisée en temps réel et se met automatiquement à jour lorsque vous modifiez le schéma.

## Comment l’ouvrir
{: #how-to-open-it}

1. Regardez le panneau inférieur de l’éditeur.
2. Si vous voyez `Symbols`, utilisez le bouton de mode pour passer à `Netlist`.

Si un autre panneau est ouvert parce qu’un élément est sélectionné, effacez d’abord la sélection.

![Vue Netlist sous le schéma du diviseur, avec la ligne OUT mise en évidence](../Images/netlist-editor/netlist-overview.png)

Dans cet exemple de diviseur fourni, la ligne `OUT` relie `R1.2` à `R2.1`.
Lorsque vous survolez cette ligne, la connexion est mise en évidence dans le dessin.

## Signification de chaque colonne
{: #what-each-column-means}

- `Net` : le nom du réseau ou son numéro interne
- `Sheet` : la feuille où l’élément principal de cette ligne a été trouvé
- `Connections` : le nombre de connexions de broches sur ce réseau
- `Labels` : les étiquettes trouvées sur ce réseau
- `Type` : le type de netlist attribué à ce réseau
- `Symbols` : les composants et les broches connectés à ce réseau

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

### Mettre un réseau en évidence dans le dessin
{: #highlight-a-net-in-the-drawing}

Placez le pointeur de la souris sur une ligne.

TinyCAD met en évidence les éléments du réseau correspondant dans le schéma pour que vous puissiez voir où se trouve ce réseau.

### Accéder à un réseau dans le dessin
{: #jump-to-a-net-in-the-drawing}

Cliquez sur une ligne.

TinyCAD accède à l’élément associé dans la feuille appropriée.

Si une broche est manquante ou si un fil sans rapport s’allume, [suivez le problème](../Connection-problems/) avant de modifier le style.

## Modifier l’apparence des fils connectés
{: #change-the-appearance-of-connected-wires}
{: #how-to-assign-a-type-to-a-net}

Sélectionnez un fil dans le schéma et utilisez **Propriétés du fil → Type de netlist** pour modifier le type du réseau connecté. Vous pouvez également ouvrir la vue **Netlist** et utiliser la liste **Type** de la ligne mise en évidence. Pour créer un type ayant son propre style de fil, ouvrez **Types de netlist** et définissez d’abord le style.

Un type de réseau est un ensemble réutilisable de styles de dessin. Attribuez le même type à plusieurs réseaux pour leur donner la même apparence. La modification de ce type met à jour tous les réseaux qui l’utilisent. Vous pouvez également attribuer aux réseaux d’un type leurs propres couleurs d’étiquette et de symbole d’alimentation, ou enregistrer des notes sous forme d’attributs. La mise en forme modifie l’apparence du dessin tout en préservant ses connexions électriques.

## Exemple – Rendre vert et plus épais le fil OUT du diviseur
{: #example--make-the-dividers-out-wire-green-and-thicker}

Ouvrez le dessin `divider` fourni avec **Ouvrir un exemple** → **Tutoriel SPICE** et zoomez sur le circuit. Dans le panneau inférieur, passez de **Symboles** à **Netlist**. L’étiquette **OUT** identifie le réseau entre les broches **R1.2** et **R2.1**. Il utilise initialement le type `default` et une épaisseur de fil normale.

![Diviseur avant la mise en forme, montrant le fil OUT bleu et fin entre R1 et R2](../Images/netlist-editor/netlist-wire-before.png)

### Créer le style de fil
{: #create-the-wire-style}

1. Cliquez sur **Types de netlist**, puis sur **Ajouter**, et nommez le nouveau type `control`.
2. Dans la ligne `control`, définissez **Épaisseur du fil** sur `4`. La valeur `1` correspond à l’épaisseur de ligne normale. Appuyez sur **Tab** pour valider la valeur.
3. Dans la même ligne, cliquez sur la cellule **Couleur du fil**. Cochez **Remplacer la couleur** et saisissez `007F5F` dans le champ **Hex** pour le vert. L’aperçu montre le fil avec les deux paramètres.
4. Cliquez sur **OK** dans le sélecteur de couleurs. Vérifiez l’échantillon vert et la valeur d’épaisseur sur la ligne `control`, puis cliquez sur **OK** dans **Types de netlist** pour enregistrer le type.

![Sélecteur de couleur du fil pour control, avec Remplacer la couleur coché et le fil vert visible dans l’aperçu](../Images/netlist-editor/netlist-wire-colour.png)

![Types de netlist montrant l’échantillon vert de Couleur du fil et une Épaisseur du fil de 4 sur la ligne control](../Images/netlist-editor/netlist-wire-type.png)

### Appliquer le style à OUT
{: #apply-the-style-to-out}

1. Cliquez sur le fil juste au-dessus de **R2** dans le schéma. TinyCAD met en évidence la ligne **OUT** dans le panneau **Netlist**.
2. Ouvrez la liste **Type** de la ligne mise en évidence et choisissez `control`.
3. Cliquez dans une zone vide du schéma pour effacer la sélection. Le fil entre **R1.2** et **R2.1** est maintenant vert et plus épais. Choisissez `default` dans la liste **Type** pour rétablir le style de fil normal.

![Fil OUT sélectionné dans le schéma et sa ligne Netlist mise en évidence avec control sélectionné](../Images/netlist-editor/netlist-wire-assignment.png)

![Diviseur après la mise en forme, montrant le fil OUT vert et plus épais entre R1 et R2](../Images/netlist-editor/netlist-wire-after.png)

Utilisez **Enregistrer sous** pour conserver votre copie modifiée de l’exemple.

### Regarder la présentation
{: #watch-the-walkthrough}

{% include video-player.html src="/v4/videos/netlist-editor/netlist-editor.webm" type="video/webm" poster="/v4/Images/netlist-editor/netlist-walkthrough-start.png" caption="Passez à Netlist, créez un style de fil vert, puis cliquez sur le fil OUT pour trouver sa ligne et lui appliquer le style." %}

## Actions possibles dans Types de netlist
{: #what-you-can-do-in-netlist-types}

Dans la fenêtre `Netlist Types`, vous pouvez :

- ajouter un nouveau type
- dupliquer un type existant
- renommer un type
- supprimer un type
- modifier la couleur du fil
- modifier la couleur des étiquettes
- modifier la couleur du symbole d’alimentation
- modifier l’épaisseur du fil
- ajouter vos propres attributs
- prévisualiser le résultat avant l’enregistrement

## Type par défaut
{: #the-default-type}

Le type `default` porte un nom fixe et a une épaisseur de fil de `1`. TinyCAD utilise les couleurs de cette ligne comme couleurs normales des réseaux du dessin. Les réseaux auxquels aucun type n’est attribué utilisent `default`.

## Comment dupliquer un type
{: #how-to-duplicate-a-type}

C’est utile lorsque vous souhaitez créer un type similaire à un type existant.

1. Sélectionnez la ligne du type.
2. Cliquez sur `Duplicate`.
3. Renommez la copie et modifiez ses couleurs ou son épaisseur.
4. Cliquez sur `OK`.

## Couleurs des étiquettes et des symboles d’alimentation
{: #label-and-power-symbol-colours}

Utilisez les onglets **Fil**, **Étiquette** et **Alimentation** du sélecteur de couleurs pour modifier chaque couleur indépendamment. Pour un type personnalisé, activez **Remplacer la couleur** dans chaque onglet que vous souhaitez personnaliser. Un onglet où le remplacement est désactivé utilise la couleur par défaut du dessin pour cet élément.

## Comment ajouter des attributs
{: #how-to-add-attributes}

Les attributs sont de simples entrées nom/valeur enregistrées avec le type.

Pour les ajouter :

1. Cliquez sur la cellule `Attributes` du type.
2. Cliquez sur `Add Attribute`, puis saisissez le nom et la valeur de l’attribut. Répétez l’opération pour toute autre entrée.
3. Enregistrez les attributs.
4. Cliquez sur `OK` dans la boîte de dialogue principale.

![Éditeur d’attributs avec les entrées purpose et notes pour le type control](../Images/netlist-editor/netlist-attributes.png)

Ces exemples d’entrées décrivent la fonction du type et ajoutent une note de câblage. Elles appartiennent au type et peuvent être partagées par chaque réseau qui lui est attribué.

Pour l’instant, ces attributs sont principalement enregistrés avec le dessin. Ils sont utiles pour conserver des informations supplémentaires sur le type, même s’ils ne sont pas encore utilisés par tous les formats de sortie.

## Pages associées
{: #related-pages}

- [Générer une netlist](../Generate-Netlist/)
- [Nomenclature](../Bill-Of-Materials/)
- [Vérification des règles de conception](../Design-Rules-Check/)
- [Sortie SPICE](../SPICE-output/)
- [Sortie VHDL](../VHDL-output/)
