---
layout: default
---
# Simuler des circuits numériques
{: #simulate-digital-circuits}
{: #simulate-digital-and-mixed-signal-circuits}

Utilisez XSPICE dans TinyCAD Desktop pour tester des portes logiques, des horloges et des circuits combinant des signaux analogiques et numériques.

## Exécuter un exemple numérique
{: #run-a-digital-example}
{: #run-the-digital-course}

1. Choisissez **Fichier → Ouvrir un exemple → Tutoriel XSPICE et numérique**.
2. Ouvrez **logic-hazard**, puis sélectionnez sa feuille Simulation.
3. Choisissez **Exécuter**. Comparez l’impulsion de sortie avec [l’exemple de chronogramme](../XSPICE-Tutorial-03/).

<aside class="manual-ai-callout" markdown="1">

**Assistant IA · TinyCAD Desktop**

**Vérifier les hypothèses d’un modèle numérique**

Demandez à l’assistant d’identifier les délais des portes et les seuils des convertisseurs de votre modèle. Si des données manquent, demandez des estimations clairement indiquées comme telles, puis relancez le circuit avec différentes valeurs.

**L’IA peut se tromper. Ne vous fiez pas à l’IA pour la conception de circuits critiques.**
{: .manual-ai-warning}

[Connecter l’assistant IA](../AI-Setup/)
[Vérifier les hypothèses XSPICE](../AI-Tasks/#check-xspice-assumptions)

</aside>

**Vous utilisez un navigateur ?** Vous pouvez consulter les résultats XSPICE enregistrés. Pour lancer une nouvelle simulation XSPICE, ouvrez le schéma dans Desktop.

## Choisir le bon modèle logique
{: #choose-the-right-logic-model}

| Approche | Fonctionnement | Utilisation |
| --- | --- | --- |
| **Logique numérique** et **Blocs fonctionnels** intégrés | Modèles SPICE comportementaux analogiques portables, avec alimentations et seuils configurés | Études au niveau système dans le navigateur et dans Desktop |
| Symboles/modèles du tutoriel XSPICE | Logique événementielle, délais, mémorisation et convertisseurs analogique/numérique explicites | Simulation native à signaux mixtes dans Desktop |

Une porte d’apparence similaire peut donc reposer sur un contrat de modélisation différent. Ne remplacez pas un modèle par l’autre sur la seule base de son apparence. Aucune de ces approches ne permet à l’image d’une carte ESP32, Raspberry Pi ou Arduino d’exécuter un micrologiciel. L’intégration TinyCAD n’est pas un environnement général d’exécution du HDL ou des logiciels embarqués.

## Nœuds analogiques et numériques
{: #analogue-and-digital-nodes}

Les nœuds analogiques transportent des tensions/courants à valeurs continues. Les nœuds d’événements numériques transportent des états. Un **convertisseur ADC** applique des seuils pour convertir une entrée analogique en états numériques ; un **convertisseur DAC** reconvertit un état numérique en niveau de sortie analogique. Ces convertisseurs décrivent une conversion entre domaines du simulateur, et pas nécessairement un dispositif ADC/DAC physique complet.

Vérifiez les seuils, les niveaux d’alimentation et la charge de sortie. Une tension située entre des seuils logiques valides peut produire un état inconnu. L’état d’un élément de mémorisation peut rester inconnu tant que les conditions d’horloge/réinitialisation ne l’ont pas déterminé. Un état inconnu constitue une information de diagnostic utile ; le remplacer par un 0 supposé peut masquer un véritable problème de synchronisation ou d’initialisation.

Le délai de propagation rend le temps important. Des portes dont les chemins présentent des délais différents peuvent produire un aléa, même si une table de vérité statique semble correcte. Choisissez un pas maximal transitoire permettant de résoudre la réponse analogique et la chronologie que vous souhaitez mesurer. Ne déduisez pas un délai d’événement à partir d’un affichage grossier uniquement.

## Découvrir le cours sur le numérique
{: #explore-the-digital-course}

Le [tutoriel XSPICE en six chapitres](../XSPICE-Tutorial/) couvre les convertisseurs et la première exécution, les portes et les tables de vérité, les aléas, les bascules, les compteurs et le filtrage à signaux mixtes. Il comprend des schémas de circuits, des graphiques du solveur et des fichiers complémentaires à télécharger.

Utilisez **Affichage → Afficher l’explication** pour consulter les notes du cours. Chaque exemple comprend les modèles de code et une simulation enregistrée. Enregistrez une copie avant de modifier les seuils, les délais, la réinitialisation ou la synchronisation de l’horloge.

## Référence en amont
{: #upstream-reference}

XSPICE étend ngspice avec des modèles de code et un système de simulation événementielle coordonné avec le solveur analogique. Il est utile pour les portes, les horloges, les éléments de mémorisation et les systèmes mixtes analogiques/numériques. Consultez la [présentation officielle de XSPICE](https://ngspice.sourceforge.io/xspice.html) pour en savoir plus sur l’architecture en amont.

Consultez la [documentation et le manuel officiels de ngspice](https://ngspice.sourceforge.io/docs.html) pour connaître la syntaxe des modèles de code et les ports pris en charge. Le [guide HOWTO XSPICE](https://ngspice.sourceforge.io/xspicehowto.html) traite du développement de modèles de code, et la [documentation sur l’utilisation de XSPICE](https://ngspice.sourceforge.io/xspiceusage.html) fournit d’autres exemples et informations générales. Ces ressources décrivent ngspice dans son ensemble. TinyCAD utilise ses modules natifs intégrés ; il ne charge pas de modèles de code compilés arbitraires fournis par l’utilisateur au moyen d’une pièce jointe au schéma.
