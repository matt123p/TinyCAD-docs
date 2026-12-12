---
layout: default
---
# Générer du VHDL
{: #generate-vhdl}

TinyCAD utilise la connectivité de votre schéma, les définitions des broches des symboles et les symboles adaptés au VHDL pour générer une description VHDL de la conception.

L’exportation VHDL est disponible dans TinyCAD Desktop et TinyCAD Web. Desktop, Workspace et le stockage cloud connecté vous permettent de choisir où enregistrer le fichier. Le mode fichiers locaux du navigateur le télécharge.

## À quoi sert le VHDL
{: #what-vhdl-is-used-for}

VHDL signifie Very High Speed Integrated Circuit Hardware Description Language (langage de description matérielle pour circuits intégrés à très grande vitesse). Il sert à décrire du matériel numérique, comme les portes logiques, les compteurs, les machines à états, les bus et des blocs réutilisables de plus grande taille.

Le VHDL est couramment utilisé pour :

- simuler la logique numérique avant de construire le matériel
- décrire des blocs de conception réutilisables avec des entrées et des sorties définies
- construire des conceptions FPGA ou ASIC hiérarchiques à partir de modules plus petits
- transmettre une conception aux outils de synthèse ou de vérification en aval

En pratique, une conception VHDL définit généralement :

- une **entité** : les ports externes du bloc
- une **architecture** : la logique ou la structure interne

La prise en charge du VHDL dans TinyCAD est particulièrement utile lorsque vous souhaitez représenter la structure d’une conception numérique sous forme de schéma et exporter cette structure au format VHDL.

## Préparer le schéma
{: #preparing-the-schematic}

Pour générer une sortie VHDL, créez le schéma à l’aide de symboles de la bibliothèque VHDL. Ces symboles sont conçus pour permettre à TinyCAD de déterminer quelles broches sont des entrées, des sorties et des connexions nommées.

Vous trouverez également des symboles adaptés au VHDL sur [tinycad.net](https://www.tinycad.net/Search?key=%23vhdl).

Utilisez ces symboles comme n’importe quels autres symboles TinyCAD, en accordant une attention particulière à leur nommage :

- Pour les entrées et sorties de premier niveau, utilisez les symboles de la bibliothèque VHDL et attribuez à chacun le nom de signal requis.
- Les fils internes doivent porter le même nom partout où il faut connecter le même signal.
- Les noms, les directions et les numéros des broches des symboles personnalisés doivent être corrects.

TinyCAD attribue automatiquement un nom aux fils connectés, mais les étiquettes explicites restent le moyen le plus clair de contrôler les noms des signaux exportés.

## Association des symboles au VHDL dans TinyCAD
{: #how-tinycad-pairs-symbols-with-vhdl}

TinyCAD permet de concevoir des circuits hiérarchiques adaptés au VHDL sans utiliser sa fonctionnalité de schémas hiérarchiques à plusieurs fichiers.

La procédure prévue est la suivante :

1. Créez ou rassemblez les fichiers VHDL qui définissent le comportement de vos blocs réutilisables.
2. Créez, dans une bibliothèque de projet, des symboles TinyCAD correspondants à ces blocs.
3. Donnez à chaque symbole le même nom que le fichier VHDL ou l’unité de conception correspondante.
4. Vérifiez que chaque broche du symbole possède le nom et la direction corrects, ainsi qu’un numéro de broche unique.

Chaque fois que vous placez l’un de ces symboles dans le schéma, TinyCAD peut associer l’instance du symbole au bloc VHDL portant le même nom.

Cela permet de créer facilement des conceptions de grande taille à partir de modules VHDL plus petits, tout en représentant la structure de premier niveau sous forme de schéma.

## Utiliser des bus
{: #working-with-buses}

Pour générer une sortie VHDL, n’utilisez pas la fonction de dessin de BUS de TinyCAD pour définir logiquement le bus. Définissez plutôt les bus en nommant directement les fils.

Exemples :

- `A(7:0)` définit un bus de 8 bits nommé `A`
- `A(3)` désigne un bit de ce bus
- `A(7:4)` désigne une tranche de ce bus

Utilisez la même convention de nommage sur les symboles d’entrée et de sortie lorsqu’ils représentent des bus.

Pour les plages de bus de la forme `A(i:j)`, veillez à ce que `i` soit supérieur à `j`.

Vous pouvez toujours dessiner une jonction de bus pour plus de lisibilité, mais pour l’exportation VHDL, ce sont les noms des fils qui comptent, et non le dessin du bus.

## Générer le fichier VHDL
{: #generating-the-vhdl-file}

Lorsque le schéma est prêt, choisissez **Outils → Créer un fichier VHDL** dans Desktop ou **Fichier → Générer → Créer un fichier VHDL** dans la barre d’outils du navigateur. Lancez d’abord la [vérification des règles de conception (Design Rules Check)](../Design-Rules-Check/) pour repérer les problèmes de câblage ou de symboles avant de générer la sortie.

## Liste de vérification pratique
{: #practical-checklist}

Avant l’exportation, vérifiez les points suivants :

- les entrées et sorties de premier niveau portent exactement les noms que vous souhaitez utiliser en VHDL
- les directions des broches des symboles personnalisés sont correctes
- les numéros de broche sont uniques sur chaque symbole
- les réseaux qui doivent être connectés partagent bien le même nom
- les bus utilisent des plages au format VHDL, telles que `DATA(15:0)`

Si le VHDL généré ne correspond pas à vos attentes, la cause est généralement une définition de broche incorrecte, un nom de fil manquant ou une convention de nommage des bus incohérente.

## Exemples de conception
{: #example-designs}

L’arborescence du code source de TinyCAD comprend un petit exemple VHDL fondé sur la conception d’un processeur 4 bits. L’examen de ces fichiers permet de comprendre les conventions de nommage des symboles et la structure de projet attendues.

L’exemple se trouve dans le [dossier du dépôt des exemples VHDL de TinyCAD](https://github.com/matt123p/TinyCAD/tree/master/examples/vhdl).
