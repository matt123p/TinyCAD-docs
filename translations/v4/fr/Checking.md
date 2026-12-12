---
layout: default
---
# Vérifier votre circuit
{: #checking-your-circuit}

Commencez par une connexion que vous pouvez prévoir à partir du circuit. Par exemple, dans l’[exemple de diviseur](../Bundled-Examples/), le point milieu **OUT** doit relier la broche 2 de R1 à la broche 1 de R2.

1. [Numérotez les composants](../Annotate-Symbols/) afin de pouvoir distinguer les éléments similaires dans les rapports.
2. [Inspectez le réseau](../Netlist-Editor/). Recherchez **OUT**, survolez la ligne et comparez les fils mis en évidence ainsi que la liste des broches avec le schéma. Répétez l’opération pour les alimentations et les signaux qui traversent plusieurs feuilles.
3. Dans TinyCAD Desktop, [exécutez la vérification des règles de conception](../Design-Rules-Check/). Sélectionnez un résultat pour localiser la broche concernée ou le dessin associé.
4. [Corrigez les connexions manquantes ou inattendues](../Connection-problems/), puis répétez les vérifications.

Une vérification peut détecter des types de broches incompatibles. Elle ne peut pas savoir si vous vouliez connecter deux signaux portant la même étiquette. Vérifiez le circuit prévu avant de [générer la sortie](../Advanced/) ou d’[exécuter une simulation](../Prepare-simulation/).
