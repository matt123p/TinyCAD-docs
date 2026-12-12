---
layout: default
---
# Exporter une netlist pour PCB
{: #export-a-pcb-netlist}

TinyCAD peut générer un fichier de netlist à utiliser pour le routage de PCB et d’autres outils en aval.

Une netlist est une description textuelle de deux éléments principaux :

- les instances de composants présentes dans le schéma
- les broches connectées entre elles sur chaque réseau

TinyCAD lit les connexions électriques de votre dessin et écrit ces informations dans le format de sortie que vous choisissez.

## À quoi sert une netlist générée
{: #what-a-generated-netlist-is-for}

La netlist générée sert principalement à transférer un schéma terminé vers un autre outil, en particulier un logiciel de routage de PCB.

Voici quelques utilisations courantes :

- importer le circuit dans un outil de conception de PCB
- vérifier que les connexions du PCB correspondent au schéma
- examiner les références des composants et les noms des réseaux au format texte brut

TinyCAD ne réalise pas le routage du PCB à votre place. Il exporte les données de connexion afin qu’un autre outil puisse les utiliser.

## Avant de générer la netlist
{: #before-generating-the-netlist}

[Vérifiez les références des composants, les empreintes et les correspondances de broches](../PCB-Preparation/) avec l’outil PCB de destination.

L’exportation de la netlist dépend de la connectivité électrique du schéma, qui doit être conforme aux attentes de TinyCAD. Il est recommandé d’exécuter d’abord le [contrôle des règles de conception](../Design-Rules-Check/).

## L’attribut `Package`
{: #the-package-attribute}

Pour l’exportation vers un PCB, de nombreux outils de destination exigent que chaque composant possède un nom d’empreinte ou de boîtier.

Dans TinyCAD, cette information est généralement stockée dans un attribut de symbole nommé `Package`.

Lors de l’exportation de la netlist, TinyCAD écrit cet attribut dans le fichier de sortie afin que le logiciel de PCB puisse associer le symbole du schéma à l’empreinte correcte.

Un même symbole peut utiliser différentes valeurs de boîtier selon les éléments d’un schéma ; vérifiez donc l’attribut du composant placé, et pas seulement la valeur par défaut de la bibliothèque.

## Comment générer la netlist
{: #how-to-generate-the-netlist}

1. Ouvrez le schéma que vous souhaitez exporter.
2. Dans Desktop, choisissez **Tools → Generate Netlist** ; dans la barre d’outils du navigateur, choisissez **File → Generate → Generate Netlist**.
3. Choisissez le format de sortie requis par l’outil de destination.
4. Utilisez **Save As** pour choisir le nom et l’emplacement du fichier dans Desktop, Workspace ou le stockage cloud connecté. En mode fichier local du navigateur, choisissez **Download**.

## Formats de la boîte de dialogue Generate Netlist
{: #formats-in-the-generate-netlist-dialog}

La boîte de dialogue propose actuellement les formats suivants :

- `PADS-PCB`
- `PADS-PCB-WITH-VALUE`
- `Eagle SCR`
- `Protel`
- `gEDA PCB`

## Signification des formats
{: #what-the-formats-mean}

### PADS-PCB
{: #pads-pcb}

Crée un fichier de netlist au format PADS.

### PADS-PCB-WITH-VALUE
{: #pads-pcb-with-value}

Crée un fichier de netlist au format PADS et inclut également la valeur du composant lorsqu’elle est disponible.

### Eagle SCR
{: #eagle-scr}

Crée un fichier de script Eagle.

### Protel
{: #protel}

Crée un fichier de netlist au format Protel.

### gEDA PCB
{: #geda-pcb}

Crée un fichier de netlist gEDA PCB.

## SPICE et VHDL
{: #spice-and-vhdl}

Les exportations SPICE et VHDL sont gérées séparément de la boîte de dialogue principale `Generate Netlist`.

Si vous en avez besoin, utilisez :

- [Generate Spice NetList](../SPICE-output/#inspect-and-export-a-spice-netlist)
- [Create VHDL File](../VHDL-output/)

Ces commandes génèrent toujours d’abord les données de réseau, mais utilisent leurs propres exportateurs dédiés.

## Nom de fichier utilisé
{: #what-file-name-is-used}

TinyCAD utilise le nom du dessin actif et modifie l’extension du fichier pour qu’elle corresponde au format d’exportation.

Exemples :

- `.net`
- `.scr`
- `.cir`
- `.vhdl`

## Vérifications après l’exportation
{: #what-to-check-after-export}

Les netlists étant des fichiers texte, elles sont faciles à examiner dans un éditeur de texte.

Vérifiez au minimum les points suivants :

- les références des composants sont présentes et uniques
- les noms de réseaux attendus figurent dans le fichier
- les valeurs de boîtier ou d’empreinte sont présentes lorsque cela est nécessaire
- aucun composant ni aucune connexion ne semble manquer

Si le résultat semble incorrect, la cause se trouve généralement dans les données du schéma plutôt que dans l’étape d’exportation elle-même.

## Causes courantes de netlists incorrectes
{: #common-causes-of-incorrect-netlists}

- une ligne de dessin a été utilisée à la place d’un fil
- un fil s’arrête près d’une broche sans y être réellement accroché
- une référence manque à un composant
- un attribut `Package` requis est manquant ou incohérent
- les étiquettes censées établir une connexion ne correspondent pas exactement

## Pages connexes
{: #related-pages}

- [Netlist Editor](../Netlist-Editor/)
- [Design Rules Check](../Design-Rules-Check/)
- [SPICE output](../SPICE-output/)
