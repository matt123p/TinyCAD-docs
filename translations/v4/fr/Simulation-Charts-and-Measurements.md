---
layout: default
---
# Tracer, mesurer et comparer les résultats
{: #plot-measure-and-compare-results}

Après une [exécution de simulation](../Simulation/), utilisez les graphiques pour explorer la forme d’onde et les mesures nommées pour enregistrer des grandeurs reproductibles. Circuit Explorer ajoute le réglage temporaire, les exécutions répétées, les exigences et les rapports d’étude.

Ouvrez **Feuille de simulation → Configuration**, puis faites défiler jusqu’à **Circuit Explorer**. Utilisez **Ajouter des outils** pour ajouter Mesures, Réglage / balayage, Exigences, Superposition CC ou Laboratoire d’analyse, selon les besoins. Les outils configurés apparaissent dans la liste de gauche. **Masquer l’outil** masque ses commandes tout en conservant ses paramètres enregistrés. Les graphiques restent dans le panneau séparé à droite.

## Afficher et organiser les graphiques
{: #show-and-arrange-charts}

Dans le navigateur comme dans Desktop, choisissez **Simulation → Afficher les graphiques** dans la barre d’outils. Desktop propose également **Affichage → Afficher les graphiques**. Faites glisser le bord gauche du panneau **Graphiques de simulation** à droite pour le redimensionner. Sélectionnez une configuration et une acquisition ; utilisez **Exécuter** ou **Arrêter** sans quitter le schéma.

Les graphiques des sondes sont ajoutés automatiquement. En l’absence de sondes, une configuration reçoit un graphique de sortie. Utilisez **Ajouter un graphique** pour une autre sonde ou une vue personnalisée, puis **Choisir les signaux**. Les titres des graphiques sont modifiables. Une analyse à plusieurs graphiques, comme le bruit, dispose d’un sélecteur de graphique de résultats.

Cliquez sur les entrées de la légende pour masquer les traces. La tension, le courant et les autres unités utilisent des axes légendés ; ne lisez pas un courant sur l’échelle de tension. Les données CA complexes peuvent afficher les parties réelle/imaginaire, le module, les dB ou la phase. Le module de sortie en dB ne correspond pas automatiquement à un gain de transfert, sauf si l’entrée est normalisée de manière appropriée.

Utilisez la molette/le pincement pour zoomer, faites glisser pour déplacer la vue, utilisez **Maj-glisser** pour sélectionner une région et **Ajuster** pour rétablir la vue. Les curseurs numériques permettent d’inspecter les positions des échantillons. Les résultats volumineux utilisent des données d’affichage réduites pour offrir une vue d’ensemble réactive ; le zoom affine cette vue. Les références épinglées compatibles apparaissent en superposition sous forme de tirets.

### Détacher et exporter
{: #pop-out-and-export}

**Détacher le graphique** ouvre une fenêtre indépendante dans les deux produits. Plusieurs graphiques peuvent être détachés. La fermeture d’une fenêtre détachée réintègre son graphique au panneau ; × sur un graphique ancré supprime celui-ci. Les graphiques détachés partagent les données de résultats actuelles et ne lancent pas de simulations distinctes.

**Télécharger le CSV** exporte tous les échantillons conservés pour les signaux sélectionnés et leur échelle, y compris les valeurs imaginaires. L’export est indépendant du zoom d’affichage ou de l’échantillonnage. Les graphiques principaux proposent également un téléchargement **PNG**. Joignez la configuration, l’acquisition et les unités sélectionnées à un rapport afin que le lecteur sache à quelle expérience correspondent les données.

## Essayer l’étude RC préparée
{: #try-the-prepared-rc-investigation}

Téléchargez [RC low-pass.dzn](../examples/simulation/rc-low-pass.dzn), ouvrez le fichier via **Fichier → Ouvrir**, puis exécutez-le. Ce fichier compagnon est distinct de l’exemple de tutoriel fourni, nommé **rc-ac**. Il comprend des définitions préparées de mesures, d’exigences et de réglage.

Avec R1 = 1 kΩ et C = 1 µF, la fréquence de coupure nominale est d’environ 159,15 Hz. **Mesures** comprend la fréquence de coupure, le gain à 100 Hz et la phase à la fréquence de coupure idéale ; **Exigences** vérifie que la fréquence de coupure se situe entre 150 et 170 Hz.

![Commandes de réglage de Circuit Explorer dans le schéma RC compagnon](../Images/simulation/explorer-tuning.png)

## Régler sans modifier le circuit enregistré
{: #tune-without-changing-the-saved-circuit}

Dans **Réglage / balayage**, sélectionnez un composant et une propriété numérique, puis **Ajouter une commande de réglage**. La sélection d’un composant dans le schéma le présélectionne dans le sélecteur. Vous pouvez également lier des paramètres pris en charge des sources/instruments et des paramètres nommés de configuration. Le texte libre, les expressions et le contenu des fichiers de modèle ne peuvent pas être utilisés comme cibles des curseurs.

Les commandes prennent en charge les unités, les limites, les échelles linéaire/logarithmique et l’arrondi aux valeurs préférentielles E12/E24/E96. Après une modification, une exécution est programmée au bout d’environ 500 ms. Les valeurs temporaires sont distinctes des valeurs enregistrées du composant.

- **Annuler le réglage** revient à la surcharge temporaire précédente.
- **Réinitialiser** rétablit les valeurs d’origine et l’acquisition.
- **Appliquer** inscrit les surcharges dans le dessin en une seule modification annulable.

Une propriété numérique n’affecte le circuit que si le modèle SPICE du composant l’utilise réellement. Ne supposez pas que la modification d’un attribut inutilisé modifie le modèle.

### Balayages à une variable
{: #one-variable-sweeps}

Développez **Balayage à une variable** et choisissez une commande. Utilisez de 2 à 100 points linéaires/logarithmiques ou de 1 à 100 valeurs explicites, séparées par des espaces ou des points-virgules. **Exécuter le balayage** lance l’analyse sélectionnée pour chaque valeur. **Annuler** arrête la programmation de cas supplémentaires et conserve les résultats terminés.

Le fichier RC compagnon prépare les valeurs 1 kΩ, 2,2 kΩ, 4,7 kΩ, 6,8 kΩ et 10 kΩ. Leurs fréquences de coupure idéales sont d’environ 159,15, 72,34, 33,86, 23,41 et 15,92 Hz. Comparez les superpositions ou une mesure nommée en fonction de la valeur du paramètre. Cela diffère de l’[analyse de balayage CC](../Simulation-Analyses/#dc-sweep), qui fait varier une source indépendante dans une analyse CC.

Les définitions de balayage, les valeurs, les unités, l’état d’exécution et les mesures capturées sont enregistrés dans `.dzn`. **Balayage enregistré** permet de consulter à nouveau un groupe. La suppression des résultats bruts supprime les superpositions de formes d’onde, mais les tableaux de valeurs scalaires capturées et les métadonnées de rapport peuvent subsister. Jusqu’à 100 groupes de balayage sont conservés, sous réserve des limites habituelles d’acquisition et de données.

## Définir des mesures nommées
{: #define-named-measurements}

Dans **Mesures**, ajoutez un nom, sélectionnez un signal/composant et développez ses paramètres. Définissez une fenêtre temporelle/de fréquence pertinente, ainsi que les niveaux ou références nécessaires. Les liaisons aux composants/sondes utilisent l’identité de la feuille et la référence afin de pouvoir être conservées après réouverture.

![Mesures préparées de fréquence de coupure, de gain et de phase](../Images/simulation/explorer-measurements.png)

| Mesure | Interprétation |
| --- | --- |
| Valeur, minimum, maximum, crête à crête | Valeur d’un signal en une position ou extrema dans la fenêtre choisie |
| Moyenne, RMS, RMS d’ondulation | Grandeurs transitoires pondérées dans le temps ; le RMS d’ondulation élimine la moyenne |
| Intégrale | Aire dans le temps ; l’intégration de watts donne des joules |
| Temps de montée/descente | Première transition complète de 10 à 90 % entre les niveaux bas/haut déclarés |
| Période, fréquence, rapport cyclique, largeur d’impulsion | Premier cycle/impulsion complet utilisant un seuil explicite ou le niveau médian de la fenêtre |
| Retard | Premier franchissement montant de la sortie moins premier franchissement de référence, au même seuil |
| Dépassement/sous-dépassement | Écart par rapport aux niveaux initial/final déclarés et à l’amplitude du saut |
| Temps d’établissement | Dernière entrée dans la bande de tolérance de la valeur finale, mesurée à partir du début de la fenêtre |
| Constante de temps | Premier franchissement de initial + (final − initial) × (1 − 1/e), mesuré à partir du début de la fenêtre |
| Gain/phase CA | Rapport complexe sortie/entrée à la fréquence choisie |
| Fréquence de coupure/bande passante | Franchissements à mi-puissance, −3,0103 dB par rapport à la référence de gain choisie |
| Résonance | Pic de module intérieur le plus élevé ; un maximum à la limite ne constitue pas une résonance résolue |
| Mesures de réponse supplémentaires | Ondulation de bande passante, atténuation de bande coupée, module d’impédance de port et retard de groupe |

L’intégration transitoire tient compte des pas de temps inégaux et des extrémités de fenêtre interpolées. Le RMS inclut la composante CC ; le RMS d’ondulation l’élimine. Le retard peut être négatif lorsque le franchissement de la sortie précède celui de la référence. Les mesures temporelles nécessitent qu’une partie suffisante de la transition ou du cycle concerné se trouve dans la fenêtre.

Déclarez les niveaux initial/final des mesures de réponse à un échelon. Un niveau final incorrect rend le temps d’établissement et le dépassement trompeurs. Un échantillon final non stabilisé, un franchissement manquant, une liaison ambiguë, une unité incompatible ou une fenêtre non valide produit l’état **indisponible**, et non une valeur zéro inventée.

Pour la fréquence de coupure, utilisez une référence de gain linéaire explicite ou **pic**. Une référence unitaire convient au simple filtre RC, mais un amplificateur de gain 20 nécessite une autre référence. La bande passante exige deux franchissements valides ; l’interpolation en fréquence est logarithmique. Un pic arbitraire en bord de balayage ne permet pas d’établir une résonance.

## Exigences et superpositions CC
{: #requirements-and-dc-overlays}

Utilisez **Exigences** pour comparer une mesure nommée à un seuil **au moins égal à**, **au plus égal à** ou à une plage inclusive **entre**. Les unités doivent correspondre. Les résultats sont **réussi**, **échoué** ou **indisponible** ; une mesure indisponible ne satisfait pas une exigence.

![Exigence de fréquence de coupure RC avec plage acceptable explicite](../Images/simulation/explorer-requirements.png)

Sélectionnez une mesure disponible pour examiner ses éléments justificatifs et la mise en évidence applicable dans le schéma. Conservez les définitions de mesure, les fenêtres et les seuils avec les résultats exportés. La mise en évidence bidirectionnelle générale des sondes n’est pas prise en charge pour tous les types de signaux ou de modèles.

La superposition CC sur le schéma nécessite une acquisition du point de fonctionnement récente et terminée. La tension est référencée à 0 ; le sens du courant suit l’ordre des bornes configuré. La puissance consommée est positive ; une source fournissant de la puissance peut donc avoir une puissance négative. Le courant d’une résistance idéale peut être déduit de V/R ; les courants de composants non pris en charge sont omis plutôt qu’inventés.

## Laboratoire d’analyse
{: #analysis-lab}

![Flux de travail du laboratoire d’analyse dans Circuit Explorer](../Images/simulation/analysis-lab.png)

### Réponse en fréquence et des amplificateurs
{: #frequency-and-amplifier-response}

Choisissez l’entrée/la sortie, la plage de fréquences et la fréquence de lecture. Exécutez une analyse CA pour examiner le gain, la phase, la fréquence de coupure, la bande passante, la résonance, le facteur Q d’un passe-bande et le retard de groupe. Le facteur Q d’un passe-bande signifie `f₀ / half-power bandwidth`. Les calculs de fonction de transfert utilisent une excitation nommée explicitement. L’impédance de port nécessite une configuration de test tension/courant délibérée ; un rapport arbitraire entre nœuds ne constitue pas une mesure de gain de boucle.

### Tolérances et cas limites
{: #tolerance-and-corners}

Une étude Monte-Carlo répète les exécutions avec les distributions de composants configurées : distribution uniforme bornée à ± tolérance ou distribution normale non bornée définie par l’écart type. Définissez une graine aléatoire non signée et de 2 à 100 cas. La réutilisation de la graine et de la configuration rend l’échantillonnage reproductible. Les groupes entièrement corrélés positivement partagent un tirage standardisé et doivent utiliser un seul type de distribution.

Les valeurs physiques échantillonnées non positives de résistance, de capacité, d’inductance ou de fréquence sont des cas en échec. Examinez les échecs au lieu de les exclure silencieusement. La moyenne, l’écart type de l’échantillon et les histogrammes décrivent les résultats échantillonnés, et non toutes les pièces susceptibles d’être fabriquées.

La recherche de cas limites énumère jusqu’à six variables indépendantes, soit 64 cas limites. Elle ignore les groupes de corrélation Monte-Carlo. Le pire résultat observé indiqué ne prouve pas qu’il s’agit du pire cas global entre les cas limites. Le rendement est indicatif et dépend des hypothèses de modèle/distribution saisies ; une étude sans exigence évaluable ne fournit aucune estimation de rendement.

### Cas de test
{: #test-cases}

Capturez une analyse, des paramètres, les définitions de traces/mesures/exigences et les liaisons sous forme de cas. Attribuez aux cas différentes températures ou surcharges de paramètres, d’excitation et de charge, puis exécutez la suite. Les cas partagent le **schéma et les modèles actuels** ; ils ne représentent pas des versions historiques indépendantes du circuit. Chaque exécution enregistre l’identité de ses entrées.

Les rapports JSON contiennent les conditions, les résultats et l’historique de l’étude. Les études s’exécutent séquentiellement et peuvent être annulées ; les cas en échec ou non convergés restent visibles. Les définitions, la graine, les conditions des cas et les références de groupe sont conservées dans `.dzn`. Les 100 derniers groupes d’étude sont conservés dans les limites de résultats habituelles.

### Puissance, rendement et contraintes
{: #power-efficiency-and-stress}

Choisissez les signaux de puissance de composants pris en charge et des limites explicites de tension, de courant ou de puissance de crête. Les mesures Moyenne/RMS/Intégrale fournissent la puissance moyenne, le courant RMS et l’énergie. Le rendement nécessite une limite d’entrée d’alimentation correctement signée et une limite de charge utile consommatrice. Les courants de composants non pris en charge ou ambigus rendent le résultat indisponible.

L’analyse CA petits signaux n’est pas un essai de contrainte à grands signaux. Une limite numérique saisie dans TinyCAD n’ajoute ni modèle thermique du boîtier, ni caractéristique de tenue aux impulsions, ni mécanisme de protection. Utilisez des conditions et des modèles transitoires adaptés à la question, et conservez leurs hypothèses avec le rapport.

## Limites actuelles
{: #current-limits}

Les flux de travail implémentés n’incluent pas l’analyse FFT/de distorsion harmonique, l’injection automatique de défauts, les balayages multidimensionnels sans restriction, l’optimisation automatique ni les commandes collaboratives Live/Pause. Lors de l’examen des résultats, tenez compte de l’état réel de l’exécution — terminée, arrêtée ou en échec — et de la disponibilité effective des données. Consultez le [dépannage](../Simulation-Troubleshooting/) lorsqu’une mesure ou une acquisition est indisponible.
