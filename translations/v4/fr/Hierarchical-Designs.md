---
layout: default
---
# Conceptions hiérarchiques
{: #hierarchical-designs}

Un schéma hiérarchique vous permet de dessiner un circuit une seule fois, de l’enregistrer dans son propre fichier et de l’utiliser comme bloc dans un autre schéma. Le **parent** est le dessin qui montre le bloc et les fils qui l’entourent. L’**enfant** est le fichier lié qui contient les composants et les fils à l’intérieur de ce bloc. Les broches du bloc définissent les connexions de l’enfant auxquelles le parent peut être relié.

La hiérarchie multi-fichiers, le panneau **Hiérarchie (Hierarchy)** et les **Fichiers de conception enfants (Child Design files)** sont disponibles en [mode Projet](../Projects/) dans **TinyCAD v4 Desktop**, l’édition Workspace adossée au système de fichiers, et **TinyCAD Web avec Google Drive, Microsoft OneDrive ou Dropbox**. L’édition navigateur avec fichiers locaux prend en charge [plusieurs feuilles](../Multiple-Sheet-Drawings/) dans un même dessin.

## Ce qu’apporte une hiérarchie
{: #what-a-hierarchy-gives-you}

Dans l’exemple d’amplificateur stéréo, le parent montre les deux voies audio. Chaque voie traverse un bloc **AMPLI MONO (MONO AMP)**. Les deux blocs, **U1** et **U2**, pointent tous deux vers `Mono amplifier.dsn`. L’entrée gauche est reliée à U1 et l’entrée droite à U2. Si vous modifiez la valeur d’une résistance dans le dessin mono, les deux voies utilisent la valeur mise à jour. Leurs signaux audio suivent les fils distincts dessinés dans le parent. Un troisième bloc, **U3**, est lié à un dessin d’alimentation séparé et alimente les deux voies.

![Schéma stéréo avec deux blocs MONO AMP et le panneau Hiérarchie répertoriant Mono amplifier.dsn deux fois sous U1 et U2](/v4/Images/projects/hierarchy.png)

*Le parent montre le système dans son ensemble. L’arborescence hiérarchique identifie chaque dessin lié. Le **+** dans l’en-tête **Fichiers de conception enfants (Child Design files)** ajoute une feuille de symbole au dessin actif.*


Lorsque TinyCAD génère une netlist à partir du parent, il suit les liens et inclut les composants enfants pour chaque occurrence. Une broche nommée `IN` sur le symbole enfant connecte le fil parent relié à cette broche au réseau enfant étiqueté `IN`. Un enfant peut lui-même être lié à un autre enfant de la même manière lorsque vous avez besoin d’un niveau de détail supplémentaire.

## Quand l’utiliser
{: #when-to-use-it}

| Si vous devez… | Utilisez… |
| --- | --- |
| Faire tenir un circuit sur plusieurs pages | [Plusieurs feuilles](../Multiple-Sheet-Drawings/) dans un même dessin. Les étiquettes portant des noms identiques établissent une connexion entre ces feuilles. |
| Regrouper plusieurs dessins indépendants | Un dossier de projet contenant des dessins ordinaires. Chaque dessin peut être ouvert et modifié séparément. |
| Répéter le même circuit ou représenter un sous-système sous forme de bloc | Une conception hiérarchique. Placez le sous-système dans son propre dessin et définissez ses connexions à l’aide de broches nommées. |

La hiérarchie convient bien aux voies répétées d’amplificateurs, de capteurs ou de pilotes. Elle est également utile pour les sous-systèmes uniques, comme une alimentation, lorsque le dessin de niveau supérieur est plus lisible si les détails du circuit figurent dans un dessin distinct. Vous pouvez combiner des dessins à plusieurs feuilles et une hiérarchie multi-fichiers. Les dessins parents comme les dessins enfants peuvent comporter plusieurs feuilles de schéma. Par exemple, un parent peut placer des circuits de capteurs liés sur une feuille Entrées et une alimentation liée sur une feuille Alimentation. Chaque enfant peut utiliser plusieurs feuilles pour son propre circuit.

## Créer un dessin enfant
{: #create-a-child-drawing}

1. Ouvrez ou créez le schéma de l’enfant dans le dossier du projet. Dessinez le circuit sur ses feuilles de schéma ordinaires.
2. Ouvrez le panneau **Hiérarchie (Hierarchy)** et sélectionnez **+** dans l’en-tête **Fichiers de conception enfants (Child Design files)**. Son infobulle indique **Ajouter un symbole hiérarchique (Add Hierarchical Symbol)**. Le bouton apparaît uniquement lorsque le dessin actif ne comporte aucune feuille de symbole. TinyCAD ajoute une feuille **Symbole hiérarchique (Hierarchical Symbol)** au début du dessin.
3. Sur cette première feuille, dessinez le contour du bloc et ajoutez une broche pour chaque connexion dont le parent a besoin. Donnez à chaque broche un nom explicite, tel que `IN`, `OUT` ou `VCC`.
4. Sur les feuilles de schéma ordinaires de l’enfant, placez une [étiquette de réseau](../Labels/) portant le même nom sur chaque connexion de circuit correspondante. Faites correspondre le **nom** de la broche à celui de l’étiquette de réseau, en respectant l’orthographe et la casse. Utilisez **Enregistrer (Save)** pour que TinyCAD puisse créer le lien vers le fichier enfant.

La feuille de symbole définit ce que voit le parent. Les feuilles de schéma ordinaires définissent le contenu électrique du bloc. Toute modification du circuit enfant s’applique à chaque occurrence. Les signaux d’une occurrence ne sont reliés à ceux d’une autre que par les connexions réelles du circuit.

![Feuille Hierarchical Symbol de Mono amplifier.dsn montrant le bloc amplificateur et ses broches nommées](/v4/Images/projects/child-symbol.png)

*La feuille Hierarchical Symbol définit les broches et le dessin qui apparaissent dans le parent. L’autre feuille de schéma contient les composants et les fils.*

## Placer l’enfant dans un parent
{: #place-the-child-in-a-parent}

1. Ouvrez le dessin parent et sélectionnez la feuille de schéma où vous souhaitez placer le bloc.
2. Sélectionnez **Hiérarchie (Hierarchy)** dans la barre d’outils de gauche. Sous **Fichiers de conception enfants (Child Design files)**, sélectionnez le nom du fichier enfant pour afficher son aperçu de symbole.
3. Faites glisser l’aperçu sur le schéma. Vous pouvez aussi cliquer sur l’aperçu, puis cliquer sur le schéma pour placer le symbole. Dans **Fichiers (Files)**, vous pouvez également cliquer avec le bouton droit sur le dessin enfant et choisir **Insérer comme symbole hiérarchique (Insert as Hierarchical Symbol)**.
4. Reliez les broches du nouveau symbole au circuit parent et enregistrez. Placez une deuxième occurrence si vous avez besoin d’une autre copie du même circuit. Reliez chaque occurrence aux réseaux appropriés.

TinyCAD enregistre chaque lien par rapport au dessin parent et le résout dans le dossier du projet. Pour déplacer ou partager la conception, copiez le dossier complet du projet en conservant son organisation interne.

## Parcourir la hiérarchie
{: #browse-the-hierarchy}

Sélectionnez un dessin, puis ouvrez **Hiérarchie (Hierarchy)** pour afficher l’arborescence ou les arborescences qui le contiennent. Développez une ligne pour voir ses enfants et cliquez sur un nom de fichier pour ouvrir ce dessin. Dans le schéma parent, double-cliquez sur un symbole hiérarchique pour ouvrir le dessin lié sur sa feuille de circuit. Si un enfant est utilisé deux fois, il apparaît deux fois avec ses références distinctes. **Rechercher dans la hiérarchie (Search hierarchy)** filtre l’arborescence par nom de fichier, chemin ou référence et filtre également les **Fichiers de conception enfants (Child Design files)** par nom ou chemin. Effacez la recherche pour afficher de nouveau toutes les entrées.

L’arborescence inclut les modifications des dessins encore ouverts et non enregistrés. TinyCAD analyse les dessins du projet et réutilise son index pour les fichiers inchangés. Dans Desktop, l’analyse ignore les chemins exclus par `.gitignore`. Utilisez **Actualiser la hiérarchie (Refresh hierarchy)** après avoir effectué des modifications en dehors de TinyCAD. Si le panneau signale une limite d’analyse, ouvrez un dossier de projet plus petit contenant les dessins concernés.

## Mettre à jour les symboles et réparer les liens
{: #update-symbols-and-repair-links}

TinyCAD recharge les symboles liés à l’ouverture du parent. Après avoir modifié la feuille de symbole d’un enfant, enregistrez l’enfant et vérifiez le parent. Pour actualiser une occurrence dans un parent ouvert, cliquez dessus avec le bouton droit et choisissez **Recharger le schéma lié (Reload Linked Schematic)**. Si vous avez déplacé, renommé ou supprimé une broche, vérifiez que les fils du parent rejoignent toujours les broches prévues et que les étiquettes de l’enfant correspondent.

| Ce que vous voyez | Points à vérifier |
| --- | --- |
| Un **?** à la place d’un symbole | Le fichier lié est peut-être manquant ou illisible, ou sa feuille de symbole hiérarchique a été supprimée. Restaurez le fichier ou sa feuille de symbole, ou cliquez avec le bouton droit sur le bloc et choisissez **Changer le schéma lié… (Change Linked Schematic…)** pour sélectionner le dessin correct. |
| **Cycle détecté (Cycle detected)** dans l’arborescence | Un lien renvoie vers un dessin déjà présent dans cette branche. L’arborescence s’arrête à ce lien. Supprimez ou remplacez un lien pour briser la boucle. Il est valide d’utiliser le même enfant dans deux branches distinctes. |
| Une broche hiérarchique sans étiquette correspondante | Vérifiez le nom de la broche sur la feuille de symbole et l’étiquette du réseau de circuit de l’enfant. |

Consultez les erreurs de lien dans le panneau **Hiérarchie (Hierarchy)**. Dans Desktop, vous pouvez également exécuter [Vérification des règles de conception](../Design-Rules-Check/) depuis le parent pour trouver les liens non résolus et les ports non concordants. [Générer la netlist](../Generate-Netlist/) s’arrête si un lien n’est pas résolu. Corrigez les problèmes signalés avant de générer à nouveau la netlist.

## Essayer le projet d’amplificateur stéréo
{: #try-the-stereo-amplifier-project}

Ouvrez [Exemples inclus](../Bundled-Examples/#stereo-transistor-headphone-amplifier-project) dans Desktop, Workspace ou un fournisseur cloud connecté au navigateur. Choisissez **Électronique → Amplificateur stéréo pour casque à transistors → Ouvrir le projet**. TinyCAD copie l’exemple dans un dossier de projet et ouvre le schéma stéréo.

Dans **Hiérarchie (Hierarchy)**, développez **Stereo amplifier.dsn**. Les références **U1** et **U2** ouvrent toutes deux **Mono amplifier.dsn**, tandis que **U3** ouvre **Power supply.dsn**. Comparez les connexions gauche et droite dans le parent pour voir comment une même conception enfant sert deux voies indépendantes.

{% include video-player.html src="/v4/videos/projects/project-hierarchy.mp4" poster="/v4/Images/projects/hierarchy.png" caption="Double-cliquez sur un bloc d’amplificateur mono pour ouvrir son circuit, recherchez U2 dans l’arborescence, puis utilisez le bouton plus dans Fichiers de conception enfants pour ajouter une feuille de symbole à un nouveau dessin." %}
