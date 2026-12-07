---
layout: default
---
# Sortie VHDL
{: #vhdl-output}

TinyCAD utilise la connectivité de votre schéma, les définitions des broches des symboles et les symboles conçus pour VHDL afin de générer une description VHDL de la conception.

L’export VHDL est disponible dans TinyCAD Desktop et TinyCAD Web. Desktop, Workspace et le stockage cloud connecté vous permettent de choisir où enregistrer le fichier. En mode fichier local dans le navigateur, le fichier est téléchargé.

## À quoi sert VHDL
{: #what-vhdl-is-used-for}

VHDL signifie Very High Speed Integrated Circuit Hardware Description Language (langage de description matérielle pour circuits intégrés à très haute vitesse). Il sert à décrire du matériel numérique, comme des portes logiques, des compteurs, des machines à états, des bus et des blocs réutilisables plus complexes.

VHDL est couramment utilisé pour :

- simuler la logique numérique avant la réalisation du matériel
- décrire des blocs de conception réutilisables dotés d’entrées et de sorties définies
- créer des conceptions FPGA ou ASIC hiérarchiques à partir de modules plus petits
- transmettre une conception aux outils de synthèse ou de vérification en aval

En pratique, une conception VHDL définit généralement :

- une **entité** : les ports externes du bloc
- une **architecture** : la logique ou la structure interne

La prise en charge de VHDL dans TinyCAD est surtout utile lorsque vous souhaitez représenter la structure d’une conception numérique sous forme de schéma et l’exporter en VHDL.

## Préparer le schéma
{: #preparing-the-schematic}

Pour générer une sortie VHDL, créez le schéma à l’aide de symboles de la bibliothèque VHDL. Ces symboles sont conçus pour que TinyCAD puisse déterminer quelles broches sont des entrées, des sorties et des connexions nommées.

Vous trouverez également des symboles conçus pour VHDL sur [tinycad.net](https://www.tinycad.net/Search?key=%23vhdl).

Utilisez ces symboles comme n’importe quels autres symboles TinyCAD, en accordant une attention particulière à leur nommage :

- Pour les entrées et sorties de niveau supérieur, utilisez les symboles de la bibliothèque VHDL et attribuez à chacun le nom de signal requis.
- Les fils internes doivent porter le même nom partout où le même signal doit être connecté.
- Les noms, les directions et les numéros des broches des symboles personnalisés doivent être corrects.

TinyCAD nomme automatiquement les fils connectés, mais les étiquettes explicites restent le moyen le plus clair de contrôler les noms des signaux exportés.

## Comment TinyCAD associe les symboles à VHDL
{: #how-tinycad-pairs-symbols-with-vhdl}

TinyCAD permet de concevoir des circuits hiérarchiques orientés VHDL sans utiliser la fonctionnalité de schéma hiérarchique multifiche de TinyCAD.

La procédure prévue est la suivante :

1. Créez ou rassemblez les fichiers VHDL qui définissent le comportement de vos blocs réutilisables.
2. Créez des symboles TinyCAD correspondants pour ces blocs dans une bibliothèque de projet.
3. Donnez à chaque symbole le même nom que le fichier VHDL ou l’unité de conception correspondante.
4. Vérifiez que chaque broche de symbole possède le nom et la direction corrects, ainsi qu’un numéro de broche unique.

Chaque fois que vous placez l’un de ces symboles dans le schéma, TinyCAD peut associer l’instance du symbole au bloc VHDL portant le même nom.

Cela permet de créer facilement des conceptions plus complexes à partir de modules plus petits définis en VHDL, tout en représentant la structure de niveau supérieur sous forme de schéma.

## Utiliser des bus
{: #working-with-buses}

Pour la sortie VHDL, n’utilisez pas la fonction de dessin BUS de TinyCAD pour définir logiquement le bus. Définissez plutôt les bus en nommant directement les fils.

Exemples :

- `A(7:0)` définit un bus de 8 bits nommé `A`
- `A(3)` désigne un bit de ce bus
- `A(7:4)` désigne une tranche de ce bus

Utilisez le même style de nommage sur les symboles d’entrée et de sortie lorsqu’ils représentent des bus.

Pour les plages de bus de la forme `A(i:j)`, veillez à ce que `i` soit supérieur à `j`.

Vous pouvez toujours dessiner une jonction de bus pour améliorer la lisibilité, mais pour l’export VHDL, le nom des fils est essentiel, et non le dessin du bus.

## Générer le fichier VHDL
{: #generating-the-vhdl-file}

Lorsque le schéma est prêt, choisissez **Tools → Create VHDL file** dans Desktop ou **File → Generate → Create VHDL file** dans la barre d’outils du navigateur. Lancez d’abord la [vérification des règles de conception](../Design-Rules-Check/) pour repérer les problèmes de câblage ou de symboles avant de générer le fichier.

## Liste de vérification pratique
{: #practical-checklist}

Avant l’exportation, vérifiez les points suivants :

- les entrées et sorties de niveau supérieur portent exactement les noms souhaités dans VHDL
- les symboles personnalisés ont les bonnes directions de broche
- les numéros de broche sont uniques pour chaque symbole
- les réseaux qui doivent être connectés partagent bien le même nom
- les bus utilisent des plages conformes au style VHDL, comme `DATA(15:0)`

Si le VHDL généré ne correspond pas à vos attentes, la cause est généralement une définition de broche incorrecte, un nom de fil manquant ou un nommage incohérent des bus.

## Exemples de conception
{: #example-designs}

Le dépôt des sources de TinyCAD contient un petit exemple VHDL fondé sur la conception d’un processeur 4 bits. L’examen de ces fichiers est un bon moyen de comprendre le nommage attendu des symboles et la structure du projet.

L’exemple est disponible dans le [dossier du dépôt des exemples VHDL de TinyCAD](https://github.com/matt123p/TinyCAD/tree/master/examples/vhdl).

- Retour à [Avancé](../Advanced/)
- Retour au [sommaire de v4](../CONTENTS/)
