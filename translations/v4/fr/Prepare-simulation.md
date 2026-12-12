---
layout: default
---
# Simuler un circuit existant
{: #simulate-an-existing-circuit}

Enregistrez une copie du dessin. Déterminez ce que vous voulez mesurer, par exemple la tension au point milieu d’un diviseur. [Vérifiez la connectivité](../Checking/) et nommez le nœud à l’aide d’une [étiquette](../Labels/).

## Vérifier chaque composant
{: #check-each-part}

Sélectionnez chaque composant et examinez ses propriétés **SPICE**. Un symbole schématique peut comporter un dessin et des broches, mais aucun modèle. [Associez un modèle](../Bundled-SPICE-Models/) et comparez les bornes du modèle aux numéros des broches physiques. Consultez les [modèles personnalisés](../SPICE-output/) si nécessaire.

Dans l’exemple du diviseur, sélectionnez R1 et ouvrez **SPICE → Afficher la définition SPICE (View SPICE definition)**. Le modèle de résistance idéale utilise les broches 1 et 2. Le chemin de retour est connecté au nœud 0.

![Diviseur de tension avec la masse 0 et R1 sélectionné, montrant les broches 1 et 2 dans le modèle de résistance idéale](/v4/Images/tasks/divider-model.png)

<aside class="manual-ai-callout" markdown="1">

**Assistant IA · TinyCAD Desktop**

**Combler les lacunes d’une configuration de simulation**

Demandez à l’assistant de trouver un modèle pour chaque composant sans modèle. Demandez-lui de répertorier séparément les valeurs supposées et celles provenant des fiches techniques, afin que vous puissiez vérifier leur effet sur le résultat.

**L’IA peut se tromper. Ne vous fiez pas à l’IA pour la conception de circuits critiques.**
{: .manual-ai-warning}

[Connecter l’assistant IA](../AI-Setup/)
[Rechercher et vérifier un modèle SPICE](../AI-Tasks/#find-or-attach-a-spice-model)

</aside>

## Configurer une expérience
{: #set-up-an-experiment}

1. [Connectez la masse au nœud 0](../Simulation/#ground-connections-and-models). Vérifiez les broches d’alimentation et le chemin de retour.
2. Vérifiez qu’une source excite le circuit. Si nécessaire, utilisez **Simulation → SPICE → Insérer une source (Insert Source)**. [Ajoutez une sonde](../Simulation-Sources-and-Instruments/#probes-and-ground) au point à mesurer.
3. Choisissez **Simulation → Simuler (Simulate)** pour ajouter une feuille de simulation ou ouvrir une configuration existante. Pour une tension continue à l’état stable, choisissez **Point de fonctionnement (Operating Point)**. Pour des signaux variables, [choisissez une analyse](../Simulation-Analyses/) qui répond à votre question.
4. Sélectionnez les signaux, choisissez **Exécuter (Run)** et ouvrez la dernière acquisition terminée dans **Historique (History)**. Comparez les **Données (Data)** ou les [graphiques](../Simulation-Charts-and-Measurements/) à vos prévisions.

![Configuration sur la feuille de simulation du diviseur, avec Measure DC — Operating Point sélectionné](/v4/Images/tasks/op-setup.png)

Si l’exécution échoue, commencez par consulter **Diagnostics**, puis [vérifiez le problème signalé](../Simulation-Troubleshooting/). Après une modification, relancez la simulation avant de comparer les résultats. [Enregistrez l’expérience](../Simulation/#save-and-share-results) sous forme de dessin .dzn.
