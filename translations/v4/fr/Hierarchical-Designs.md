---
layout: default
---
# Réutiliser des circuits et réparer les liens
{: #reuse-circuits-and-repair-links}

Un schéma hiérarchique vous permet de dessiner un circuit une seule fois, de l’enregistrer dans son propre fichier et de l’utiliser comme bloc dans un autre schéma. Le **parent** est le dessin qui montre le bloc et les fils qui l’entourent. L’**enfant** est le fichier lié qui contient les composants et les fils à l’intérieur de ce bloc. Les broches du bloc définissent les connexions de l’enfant auxquelles le parent peut raccorder des fils.

La hiérarchie multi-fichiers, le panneau **Hiérarchie** et les **Fichiers de conception enfants** sont disponibles en [mode Projet](../Projects/) dans **TinyCAD v4 Desktop**, l’édition Workspace reposant sur le système de fichiers, et **TinyCAD Web avec Google Drive, Microsoft OneDrive ou Dropbox**. L’édition navigateur avec fichiers locaux prend en charge [plusieurs feuilles](../Multiple-Sheet-Drawings/) dans un même dessin.

## À quoi sert une hiérarchie ?
{: #what-a-hierarchy-gives-you}

Dans l’exemple d’amplificateur stéréo, le parent montre les deux voies audio. Chaque voie passe par un bloc **MONO AMP**. Les deux blocs, **U1** et **U2**, pointent tous deux vers `Mono amplifier.dsn`. L’entrée gauche est reliée à U1 et l’entrée droite à U2. Si vous modifiez la valeur d’une résistance dans le dessin mono, les deux canaux utilisent la valeur mise à jour. Leurs signaux audio suivent les fils distincts dessinés dans le parent. Un troisième bloc, **U3**, est lié à un dessin d’alimentation distinct et alimente les deux canaux.

![Schéma stéréo avec deux blocs MONO AMP et le panneau Hiérarchie listant Mono amplifier.dsn deux fois, sous U1 et U2](/v4/Images/projects/hierarchy.png)

*Le parent montre le système complet. L’arborescence hiérarchique identifie chaque dessin lié. Le **+** dans l’en-tête **Fichiers de conception enfants** ajoute une feuille de symbole au dessin actif.*

Lorsque TinyCAD génère une netlist à partir du parent, il suit les liens et inclut les composants enfants pour chaque occurrence. Une broche nommée `IN` sur le symbole enfant relie le fil parent connecté à cette broche au réseau enfant étiqueté `IN`. Un enfant peut être lié à un autre enfant de la même manière si vous avez besoin d’un niveau de détail supplémentaire.

## Quand l’utiliser
{: #when-to-use-it}

| Si vous devez… | Utilisez… |
| --- | --- |
| Répartir un circuit sur plusieurs pages | [Plusieurs feuilles](../Multiple-Sheet-Drawings/) dans un seul dessin. Les étiquettes de même nom établissent des connexions entre ces feuilles. |
| Regrouper plusieurs dessins indépendants | Un dossier de projet contenant des dessins ordinaires. Chaque dessin peut être ouvert et modifié séparément. |
| Répéter le même circuit ou représenter un sous-système sous forme de bloc | Une conception hiérarchique. Attribuez son propre dessin au sous-système et définissez ses connexions à l’aide de broches nommées. |

La hiérarchie convient bien aux voies répétées d’amplification, de capteurs ou de commande. Elle est également utile pour les sous-systèmes uniques, comme une alimentation, lorsqu’il est plus facile de lire un dessin de niveau supérieur si les détails du circuit figurent sur un dessin séparé. Vous pouvez combiner des dessins à plusieurs feuilles avec une hiérarchie multi-fichiers. Les dessins parent et enfant peuvent tous deux comporter plusieurs feuilles de schéma. Par exemple, un parent peut placer des circuits de capteurs liés sur une feuille Entrées et une alimentation liée sur une feuille Alimentation. Chaque enfant peut utiliser plusieurs feuilles pour son propre circuit.

## Créer un dessin enfant
{: #create-a-child-drawing}

<aside class="manual-ai-callout" markdown="1">

**Assistant IA · TinyCAD Desktop**

**Générer un sous-bloc réutilisable**

Demandez à l’assistant de dessiner le circuit dans un schéma enfant et d’étiqueter ses connexions. Faites correspondre ces étiquettes aux broches que vous ajoutez au symbole hiérarchique.

[Connecter l’assistant IA](../AI-Setup/)
[Créer et réutiliser un sous-bloc](../AI-Tasks/#create-a-reusable-sub-block)

</aside>

1. Ouvrez ou créez le schéma de l’enfant dans le dossier du projet. Dessinez le circuit sur ses feuilles de schéma ordinaires.
2. Ouvrez le panneau **Hiérarchie** et sélectionnez **+** dans l’en-tête **Fichiers de conception enfants**. Son infobulle est **Ajouter un symbole hiérarchique**. Le bouton apparaît uniquement lorsque le dessin actif ne comporte aucune feuille de symbole. TinyCAD ajoute une feuille **Symbole hiérarchique** au début du dessin.
3. Sur cette première feuille, dessinez le contour du bloc et ajoutez une broche pour chaque connexion nécessaire au parent. Donnez à chaque broche un nom explicite, tel que `IN`, `OUT` ou `VCC`.
4. Sur les feuilles de schéma ordinaires de l’enfant, reliez une [étiquette de réseau](../Labels/) portant le même nom à chaque connexion correspondante du circuit. Faites correspondre le **nom** de la broche à l’étiquette de réseau, en respectant l’orthographe et la casse. Utilisez **Enregistrer** afin que TinyCAD puisse établir le lien vers le fichier enfant.

La feuille de symbole définit ce que voit le parent. Les feuilles de schéma ordinaires définissent le contenu électrique du bloc. Toute modification du circuit enfant s’applique à chaque occurrence. Les signaux d’une occurrence ne sont reliés à ceux d’une autre que par les connexions réelles du circuit.

![Feuille Symbole hiérarchique de Mono amplifier.dsn montrant le bloc amplificateur et ses broches nommées](/v4/Images/projects/child-symbol.png)

*La feuille Symbole hiérarchique définit les broches et le graphisme affichés dans le parent. L’autre feuille de schéma contient les composants et les fils.*

## Placer l’enfant dans un parent
{: #place-the-child-in-a-parent}

1. Ouvrez le dessin parent et sélectionnez la feuille de schéma où vous souhaitez placer le bloc.
2. Sélectionnez **Hiérarchie** dans la barre d’outils de gauche. Sous **Fichiers de conception enfants**, sélectionnez le nom du fichier enfant pour afficher l’aperçu de son symbole.
3. Faites glisser l’aperçu sur le schéma. Vous pouvez aussi cliquer sur l’aperçu, puis cliquer sur le schéma pour placer le symbole. Dans **Fichiers**, vous pouvez également cliquer avec le bouton droit sur le dessin enfant et choisir **Insérer comme symbole hiérarchique**.
4. Reliez les broches du nouveau symbole au circuit parent et enregistrez. Placez une deuxième occurrence si vous avez besoin d’une autre copie du même circuit. Reliez chaque occurrence aux réseaux qu’elle doit utiliser.

TinyCAD enregistre chaque lien avec un chemin relatif au dessin parent et le résout dans le dossier du projet. Pour déplacer ou partager la conception, copiez l’ensemble du dossier du projet et préservez son organisation interne.

## Parcourir la hiérarchie
{: #browse-the-hierarchy}

Sélectionnez un dessin, puis ouvrez **Hiérarchie** pour afficher les arborescences qui le contiennent. Développez une ligne pour voir ses enfants et cliquez sur un nom de fichier pour ouvrir le dessin correspondant. Dans le schéma parent, double-cliquez sur un symbole hiérarchique pour ouvrir le dessin lié sur sa feuille de circuit. Si un enfant est utilisé deux fois, il apparaît deux fois avec ses références respectives. **Rechercher dans la hiérarchie** filtre l’arborescence par nom de fichier, chemin ou référence et filtre également les **Fichiers de conception enfants** par nom ou chemin. Effacez la recherche pour afficher de nouveau toutes les entrées.

L’arborescence inclut les modifications des dessins encore ouverts et non enregistrés. TinyCAD analyse les dessins du projet et réutilise son index pour les fichiers inchangés. Dans Desktop, l’analyse ignore les chemins exclus par `.gitignore`. Utilisez **Actualiser la hiérarchie** après avoir effectué des modifications en dehors de TinyCAD. Si le panneau signale une limite d’analyse, ouvrez un dossier de projet plus petit contenant les dessins concernés.

## Mettre à jour les symboles et réparer les liens
{: #update-symbols-and-repair-links}

TinyCAD recharge les symboles liés à l’ouverture du parent. Après avoir modifié la feuille de symbole d’un enfant, enregistrez l’enfant et vérifiez le parent. Pour actualiser une occurrence dans un parent ouvert, cliquez dessus avec le bouton droit et choisissez **Recharger le schéma lié**. Si vous avez déplacé, renommé ou supprimé une broche, vérifiez que les fils du parent arrivent toujours aux broches prévues et que les étiquettes de l’enfant correspondent.

| Ce que vous voyez | Points à vérifier |
| --- | --- |
| Un **?** à la place d’un symbole | Le fichier lié est peut-être manquant ou illisible, ou sa feuille de symbole hiérarchique a peut-être été supprimée. Restaurez le fichier ou sa feuille de symbole, ou cliquez sur le bloc avec le bouton droit et choisissez **Modifier le schéma lié…** pour sélectionner le bon dessin. |
| **Cycle détecté** dans l’arborescence | Un lien renvoie vers un dessin déjà présent dans cette branche. L’arborescence s’arrête à ce lien. Supprimez ou remplacez un lien pour rompre la boucle. Il est valide d’utiliser le même enfant dans deux branches distinctes. |
| Une broche hiérarchique n’a pas d’étiquette correspondante | Vérifiez le nom de la broche sur la feuille de symbole et l’étiquette du réseau correspondant dans le circuit enfant. |

Consultez les erreurs de lien dans le panneau **Hiérarchie**. Dans Desktop, vous pouvez également lancer [Vérification des règles de conception](../Design-Rules-Check/) depuis le parent afin de détecter les liens non résolus et les ports sans correspondance. [Générer la netlist](../Generate-Netlist/) s’arrête si un lien n’est pas résolu. Corrigez les problèmes signalés avant de générer de nouveau la netlist.

## Essayer le projet d’amplificateur stéréo
{: #try-the-stereo-amplifier-project}

Ouvrez [Exemples inclus](../Bundled-Examples/#stereo-transistor-headphone-amplifier-project) dans Desktop, Workspace ou un fournisseur cloud connecté au navigateur. Choisissez **Électronique → Amplificateur de casque stéréo à transistors → Ouvrir le projet**. TinyCAD copie l’exemple dans un dossier de projet et ouvre le schéma stéréo.

Dans **Hiérarchie**, développez **Stereo amplifier.dsn**. Les références **U1** et **U2** ouvrent toutes deux **Mono amplifier.dsn**, tandis que **U3** ouvre **Power supply.dsn**. Comparez les câblages gauche et droit du parent pour voir comment un même dessin enfant sert deux canaux indépendants.

{% include video-player.html src="/v4/videos/projects/project-hierarchy.mp4" poster="/v4/Images/projects/hierarchy.png" caption="Double-cliquez sur un bloc d’amplificateur mono pour ouvrir son circuit, recherchez U2 dans l’arborescence, puis utilisez le bouton plus dans Fichiers de conception enfants pour ajouter une feuille de symbole à un nouveau dessin." %}

Avant d’envoyer la conception, [testez une copie de l’ensemble du projet](../Share-projects/).
