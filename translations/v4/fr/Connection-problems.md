---
layout: default
---
# Corriger les connexions manquantes ou inattendues
{: #fix-missing-or-unexpected-connections}

Choisissez deux broches qui devraient être connectées. [Ouvrez la vue Netlist](../Netlist-Editor/), recherchez la première référence de composant et repérez sa broche dans **Symboles**. Survolez cette ligne. La surbrillance atteint-elle la deuxième broche ?

## Une broche ou un fil manque
{: #a-pin-or-wire-is-missing}

| Ce que vous voyez | Ce que vous pouvez essayer |
| --- | --- |
| Une ligne atteint une broche, mais celle-ci est absente du net | Zoomez. Redessinez le dernier segment avec [Fil](../Wires/) et attendez l’indicateur d’alignement sur la broche. Les lignes graphiques ne transportent aucun signal. |
| Une branche s’arrête près d’un fil | Vérifiez le point de jonction et [l’espacement de la grille](../Snap-to-Grid/). Reconnectez la branche au point voulu. |
| Deux signaux nommés restent séparés | Vérifiez l’orthographe et le rattachement des deux [étiquettes](../Labels/). Le texte brut n’a aucun effet électrique. |
| Un bus semble continu, mais un signal manque | Vérifiez les fils portant des étiquettes individuelles aux deux [entrées de bus](../Buses/). Le nom d’un bus désigne le groupe. |
| Une alimentation manque | Vérifiez le [nom d’alimentation et les broches cachées](../Power-symbols/). Pour SPICE, vérifiez également [le nœud 0](../Simulation/#ground-connections-and-models). |
| Un bloc affiche un point d’interrogation ou un port manquant | [Réparez le lien vers le sous-schéma](../Hierarchical-Designs/#update-symbols-and-repair-links), faites correspondre les noms des broches aux étiquettes du sous-schéma et rechargez le symbole. |

## Des broches sans rapport partagent un net
{: #unrelated-pins-share-a-net}

1. Survolez le net et cherchez un fil qui se termine sur un autre fil ou une broche. Déplacez ou redessinez la connexion involontaire.
2. Vérifiez [toutes les feuilles](../Multiple-Sheet-Drawings/) pour repérer les étiquettes et noms d’alimentation répétés. Renommez uniquement le signal qui doit être séparé.
3. Si le vérificateur de Desktop signale des sorties en conflit, comparez les fonctions des broches à la fiche technique avant de modifier [les types de broche](../Symbol-pins/). Marquez une broche comme [inutilisée](../No-Connects/) uniquement si la conception permet de la laisser ouverte.

## Vérifier la réparation
{: #verify-the-repair}

Dans cet exemple, suivez le fil mis en surbrillance depuis R1.1. Il s’arrête juste au-dessus de la LED. Le net 3 ne répertorie que R1.1, et D1.1 apparaît sur une ligne distincte.

![Le net 3 mis en surbrillance s’arrête avant D1.1 et ne répertorie que R1.1](/v4/Images/tasks/missed.png)

Redessinez le dernier segment pour qu’il s’aligne sur D1.1. Survolez de nouveau le net 3. La surbrillance atteint maintenant la LED et **Symboles** répertorie les deux broches.

![Le même net atteint maintenant la LED et répertorie R1.1 et D1.1](/v4/Images/tasks/connected.png)

Vérifiez qu’il ne reste aucune broche sans rapport. Dans Desktop, [relancez la vérification des règles de conception](../Design-Rules-Check/). Régénérez une netlist exportée ou relancez une simulation pour observer les changements dans les résultats.
