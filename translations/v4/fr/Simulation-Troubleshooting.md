---
layout: default
---
# Dépannage des simulations
{: #troubleshoot-simulations}

Lisez l’état de l’acquisition et la sortie de diagnostic avant de modifier les paramètres. Distinguez **une exécution qui a échoué**, **une exécution valide au comportement inattendu** et **une mesure indisponible pour le résultat sélectionné**. Elles nécessitent des vérifications différentes.

## La simulation ne démarre pas
{: #the-simulation-will-not-start}

| Symptôme | Vérification |
| --- | --- |
| Masse manquante / circuit flottant | Connectez un symbole d’alimentation ou une étiquette ayant pour valeur **0**. Une étiquette GND distincte ne correspond pas automatiquement au nœud 0. Vérifiez les retours des sources et les sous-circuits isolés. |
| Modèle de composant manquant | Sélectionnez le symbole et vérifiez **SPICE**. Utilisez un composant de bibliothèque avec modèle ou [joignez une définition intégrée ou personnalisée](../Bundled-SPICE-Models/). |
| Aucun modèle ne correspond à la recherche | Effacez la recherche ou essayez un alias de composant ou une famille de dispositifs. Un symbole SPICE essentials n’affiche que ses modèles vérifiés. |
| Attributs manquants ou correspondance de broches non valide | Inspectez les propriétés SPICE du composant et l’ordre réel des bornes du modèle. Les remplacements d’instance peuvent modifier les valeurs par défaut. |
| Modèle/fichier inclus introuvable | Joignez le texte du modèle et ses dépendances à la feuille Simulation en utilisant des noms de fichiers logiques correspondants. Un chemin absolu local ou une URL Web n’est pas récupéré automatiquement. |
| Directives d’analyse dans un composant | Supprimez les directives `.op`, `.tran`, `.ac`, `.end` héritées ainsi que le texte de contrôle d’exécution des attributs du composant. La feuille Simulation intégrée gère les paramètres d’analyse. |
| Modèle XSPICE indisponible dans le navigateur | Ouvrez le dessin dans Desktop pour lancer une nouvelle simulation native. Il est toujours possible d’inspecter les résultats enregistrés dans le navigateur. |
| Source ou plage non valide | Vérifiez les champs de forme d’onde, les temps PWL croissants, les valeurs de début/fin, le sens du balayage et les valeurs positives de fréquence/temps. |

## Le résultat est incorrect ou le solveur ne converge pas
{: #a-result-is-wrong-or-the-solver-does-not-converge}

**Inspectez d’abord le circuit.** Un fil qui dépasse l’extrémité d’un autre ou une prise inutilisée peut créer une connexion accidentelle. Vérifiez les jonctions en T, les extrémités réelles des broches, les étiquettes de réseau et les alimentations masquées. Une sonde de courant ou un instrument de mesure placé aux bornes d’une source peut la court-circuiter. Utilisez la netlist générée pour déterminer ce qui a été transmis au simulateur.

Vérifiez l’orientation et l’ordre des modèles : polarité de la diode, collecteur/base/émetteur du BJT, broches d’alimentation de l’amplificateur opérationnel et ordre des broches du sous-circuit. Utilisez des références uniques et explicites, et confirmez que la référence de source dans une configuration de balayage/bruit/transfert désigne la source voulue.

Vérifiez la polarisation CC avec le point de fonctionnement avant d’examiner le régime CA. Les boucles de sources idéales, les nœuds flottants, les transitions idéales abruptes et les paramètres de modèle déraisonnables peuvent rendre un circuit difficile, voire impossible, à résoudre. Ajoutez une résistance physiquement justifiée ou des temps de montée finis lorsque cela correspond à l’expérience réelle. Réduisez un circuit complexe à la plus petite section qui échoue avant de modifier les options numériques.

Vérifiez les suffixes numériques : **dans le texte SPICE, 1M représente 1 milli-unité et non un méga-unité** ; utilisez `1Meg` pour méga. Examinez séparément la température, la valeur CC de la source et les paramètres transitoires/CA. L’amplitude transitoire d’une source ne devient pas automatiquement son amplitude CA petit signal.

## La forme d’onde semble incomplète
{: #the-waveform-looks-incomplete}

- Augmentez la durée de la simulation transitoire si le régime de démarrage n’est pas encore établi ou si le cycle recherché se trouve en dehors de la simulation.
- Réduisez le pas maximal pour résoudre les fronts rapides ou les impulsions étroites. Le zoom d’affichage ne peut pas recréer les échantillons manquants.
- Vérifiez la configuration sélectionnée, l’acquisition, le tracé du résultat, la visibilité de la légende, les unités et la plage des axes.
- Pour une analyse CA, utilisez suffisamment de points près d’une résonance étroite et le rapport entrée/sortie approprié.
- Si l’exécution a été arrêtée ou a échoué, vérifiez la disponibilité réelle des données ; une trace partielle ne constitue pas une expérience achevée.

## Les graphiques ou les mesures des sondes sont périmés
{: #charts-or-probe-readings-are-stale}

La modification du câblage, des valeurs, du texte du modèle ou de la configuration nécessite une nouvelle **exécution (Run)**. Les acquisitions enregistrées décrivent leurs entrées d’origine. La sélection de l’historique n’annule pas les modifications du dessin. Un tutoriel fourni peut s’ouvrir avec un résultat de référence conservé avant que vous ne lanciez vous-même une simulation.

Utilisez **Simulation → Afficher les graphiques (Show charts)** ou, dans Desktop, **Affichage → Afficher les graphiques (Show Charts)** si le panneau est masqué. Si vous supprimez un graphique de sonde automatique, il reste supprimé jusqu’à ce que vous l’ajoutiez de nouveau explicitement. Une fenêtre de graphique détachée revient dans le panneau lorsqu’elle est fermée.

## Une mesure est indisponible
{: #a-measurement-is-unavailable}

Vérifiez son affectation de signal, son unité, sa fenêtre, son seuil et ses niveaux initial/final explicites. La mesure de temps nécessite des franchissements/cycles complets. Une mesure de stabilisation doit se terminer à l’intérieur de la bande finale déclarée. La coupure nécessite le franchissement demandé et une référence de gain ; la bande passante nécessite deux franchissements. Une résonance à la limite du balayage n’est pas résolue. Les vecteurs de courant/puissance non pris en charge pour les dispositifs ne sont pas estimés.

Une exigence indisponible ne constitue pas une réussite. Exportez les conditions et l’état d’échec avec les rapports d’étude, et laissez visibles les cas de tolérance non convergents. Si une étude ne comporte aucune exigence évaluable, elle ne fournit aucune estimation de rendement.

## Enregistrer et reproduire une investigation
{: #saving-and-reproducing-an-investigation}

Conservez ensemble le dessin, les modèles joints, les paramètres d’analyse, les paramètres des sources, la température et les acquisitions pertinentes. Si vous avez enregistré sans résultats numériques ou les avez supprimés pour réduire la taille du fichier, relancez la simulation pour rétablir les graphiques. Les instantanés conservés de valeurs scalaires et de rapports ne recréent pas les tableaux de formes d’onde manquants.

Un rapport reproductible indique ses hypothèses de modèle, son moteur, sa fenêtre de mesure et ses conditions. Comparez avec les [valeurs attendues du tutoriel](../Simulation-Tutorials/) et le [manuel officiel de ngspice](https://ngspice.sourceforge.io/docs.html) pour isoler un problème lié au langage du simulateur.
