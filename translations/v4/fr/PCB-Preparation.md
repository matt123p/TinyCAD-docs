---
layout: default
---
# Préparer un schéma pour la conception d’un circuit imprimé
{: #prepare-a-drawing-for-pcb-layout}

Demandez quels formats de netlist et quels noms d’empreinte l’outil de conception PCB destinataire attend. TinyCAD exporte les données des composants et des connexions. Le placement des composants et le routage des pistes s’effectuent dans le programme PCB.

## Vérifier le schéma
{: #check-the-schematic}

1. Enregistrez le schéma. Dans un [projet hiérarchique](../Hierarchical-Designs/), ouvrez le schéma parent et résolvez tout problème de feuille enfant manquante.
2. [Attribuez les références](../Annotate-Symbols/). Vérifiez qu’il n’y a ni points d’interrogation ni identifiants en double sur les différentes feuilles. Lors de la révision d’un schéma, conservez les références de circuit imprimé existantes.
3. [Sélectionnez chaque composant placé](../Component-properties/) et vérifiez que son champ **Package** correspond à la bibliothèque d’empreintes de destination. Comparez les numéros des broches physiques aux pastilles des empreintes, y compris les broches d’alimentation masquées et les unités multiparties.
4. [Inspectez les nets](../Netlist-Editor/). Suivez les alimentations, les connecteurs et les signaux qui franchissent les limites des feuilles. Dans Desktop, [exécutez la vérification des règles de conception](../Design-Rules-Check/) et examinez chaque résultat.
5. [Générez la netlist pour le PCB](../Generate-Netlist/). Sélectionnez un format pris en charge par l’outil destinataire.

## Vérifier le transfert
{: #verify-the-transfer}

Ouvrez le fichier exporté dans un éditeur de texte. Choisissez un signal connu et comparez les paires composant-broche avec celles de TinyCAD. Dans l’exemple du diviseur, **OUT** doit relier **R1.2** et **R2.1**.

<details markdown="1">
<summary>Comparez une résistance placée avec son export PADS-PCB</summary>

Sélectionnez R1. Dans cet exemple, le champ **Package** contient `R_0805_2012Metric`. Utilisez le nom d’empreinte requis par votre propre bibliothèque PCB.

![R1 sélectionnée dans le schéma, avec Package défini sur R_0805_2012Metric](/v4/Images/tasks/package.png)

Recherchez R1 dans la section `*PART*` du fichier exporté. Le nom qui lui est associé doit correspondre exactement au champ Package.

![L’export PADS-PCB associe R1 à R_0805_2012Metric](/v4/Images/tasks/pads.png)

</details>

Après l’importation, vérifiez les empreintes manquantes et les pastilles non appariées. Comparez les composants physiques à la [nomenclature](../Bill-Of-Materials/). Si une connexion est manquante, [corrigez-la dans le schéma](../Connection-problems/) et régénérez le fichier afin que les prochains exports conservent la correction.
