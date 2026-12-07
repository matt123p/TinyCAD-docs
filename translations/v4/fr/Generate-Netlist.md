---
layout: default
---
# Générer une netlist
{: #generate-netlist}

TinyCAD peut générer un fichier netlist à utiliser pour la conception de circuits imprimés et d’autres outils en aval.

Une netlist est une description textuelle de deux éléments principaux :

- les instances de composants présentes dans la conception
- les broches connectées entre elles sur chaque réseau

TinyCAD lit les connexions électriques du schéma et écrit ces informations dans le format de sortie que vous choisissez.

## À quoi sert une netlist générée
{: #what-a-generated-netlist-is-for}

La netlist générée sert principalement à transférer un schéma terminé vers un autre outil, en particulier un logiciel de conception de circuits imprimés.

Voici quelques utilisations courantes :

- importer le circuit dans un outil de conception de circuits imprimés
- vérifier que les connexions du circuit imprimé correspondent au schéma
- examiner les références des composants et les noms des réseaux dans un format texte brut

TinyCAD ne réalise pas le placement des composants sur le circuit imprimé. Il exporte les données de connexion afin qu’un autre outil puisse les utiliser.

## Avant de générer la netlist
{: #before-generating-the-netlist}

L’exportation de la netlist dépend de connexions électriques conformes aux attentes de TinyCAD. Il est recommandé d’exécuter d’abord [Vérification des règles de conception](../Design-Rules-Check/).

## L’attribut `Package`
{: #the-package-attribute}

Pour l’exportation vers un circuit imprimé, de nombreux outils de destination ont besoin que chaque composant comporte un nom d’empreinte ou de boîtier.

Dans TinyCAD, cette information est généralement stockée dans un attribut de symbole nommé `Package`.

Lors de l’exportation de la netlist, TinyCAD écrit cet attribut dans le fichier de sortie afin que le logiciel de conception de circuits imprimés puisse associer le symbole du schéma à l’empreinte appropriée.

Un même symbole peut utiliser différentes valeurs de boîtier selon les parties de la conception. Vérifiez donc l’attribut du composant placé, et pas uniquement la valeur par défaut de la bibliothèque.

## Comment générer la netlist
{: #how-to-generate-the-netlist}

1. Ouvrez la conception à exporter.
2. Dans Desktop, choisissez **Outils → Générer une netlist (Generate Netlist)**, ou dans la barre d’outils du navigateur, choisissez **Fichier → Générer → Générer une netlist (Generate Netlist)**.
3. Choisissez le format de sortie requis par l’outil de destination.
4. Utilisez **Enregistrer sous (Save As)** pour choisir le nom et l’emplacement du fichier dans Desktop, Workspace ou le stockage cloud connecté. En mode fichiers locaux du navigateur, choisissez **Télécharger (Download)**.


## Formats de la boîte de dialogue Générer une netlist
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

Crée un fichier netlist au format PADS.

### PADS-PCB-WITH-VALUE
{: #pads-pcb-with-value}

Crée un fichier netlist au format PADS et inclut également la valeur du composant, si elle est disponible.

### Eagle SCR
{: #eagle-scr}

Crée un fichier script Eagle.

### Protel
{: #protel}

Crée un fichier netlist au format Protel.

### gEDA PCB
{: #geda-pcb}

Crée un fichier netlist gEDA PCB.

## SPICE et VHDL
{: #spice-and-vhdl}

Les exportations SPICE et VHDL sont gérées séparément de la boîte de dialogue principale `Generate Netlist`.

Pour ces exportations, utilisez :

- `Generate Spice NetList`
- `Create VHDL File`

Ces commandes génèrent d’abord les données des réseaux, mais utilisent leurs propres exportateurs dédiés.

## Nom de fichier utilisé
{: #what-file-name-is-used}

TinyCAD utilise le nom du dessin courant et modifie l’extension du fichier pour l’adapter au format d’exportation.

Exemples :

- `.net`
- `.scr`
- `.cir`
- `.vhdl`


## Vérifications après l’exportation
{: #what-to-check-after-export}

Comme les netlists sont des fichiers texte, il est facile de les examiner dans un éditeur de texte.

Vérifiez au minimum les points suivants :

- les références des composants sont présentes et uniques
- les noms des réseaux attendus figurent dans le fichier
- les valeurs de boîtier ou d’empreinte sont présentes lorsque nécessaire
- aucun composant ni aucune connexion ne semble manquer

Si le résultat semble incorrect, la cause se trouve généralement dans les données du schéma plutôt que dans l’étape d’exportation elle-même.

## Causes courantes de netlists incorrectes
{: #common-causes-of-incorrect-netlists}

- une ligne de dessin a été utilisée à la place d’un fil
- un fil s’arrête près d’une broche sans y être réellement accroché
- une référence est absente d’un composant
- un attribut `Package` requis est absent ou incohérent
- des étiquettes censées établir une connexion ne correspondent pas exactement

## Pages associées
{: #related-pages}

- [Éditeur de netlist](../Netlist-Editor/)
- [Vérification des règles de conception](../Design-Rules-Check/)
- [Sortie SPICE](../SPICE-output/)

- Retour à [Fonctions avancées](../Advanced/)
- Retour à [Sommaire de la v4](../CONTENTS/)
