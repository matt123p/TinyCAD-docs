---
layout: default
---
# Choisir une analyse
{: #choose-an-analysis}

Choisissez une analyse dans l’onglet **Setup** d’une [feuille de simulation](../Simulation/). Sélectionnez-la en fonction de la question à laquelle vous souhaitez répondre. Une sinusoïde dans le domaine temporel et un balayage fréquentiel AC sont des expériences différentes, même s’ils utilisent le même symbole de source.

| Analyse | Question | Résultat principal |
| --- | --- | --- |
| **Operating Point** | Quelles sont les tensions et les courants de polarisation en CC ? | Valeurs scalaires |
| **Transient** | Que se passe-t-il après un changement ou au fil de cycles répétés ? | Signaux en fonction du temps |
| **AC** | Comment un petit signal varie-t-il avec la fréquence ? | Signaux complexes en fonction de la fréquence |
| **DC sweep** | Comment le comportement en CC varie-t-il lorsqu’une source indépendante varie ? | Signaux en fonction de la valeur de la source |
| **Noise** | Quel bruit atteint la sortie choisie ? | Tracés de bruit spectral et intégré |
| **Transfer Function** | Quel est le transfert CC petit signal depuis une source nommée ? | Gain et résistance d’entrée/de sortie |
| **Pole-Zero** | Où se trouvent les pôles et les zéros du transfert configuré ? | Résultats complexes des pôles et des zéros |

## Point de fonctionnement
{: #operating-point}

Le point de fonctionnement détermine une solution CC en régime permanent. Les condensateurs idéaux sont des circuits ouverts et les inductances idéales sont des courts-circuits en CC. Les composants non linéaires, tels que les diodes et les transistors, sont résolus à leurs conditions de polarisation. Vérifiez cette analyse avant d’essayer d’obtenir la réponse en fréquence d’un amplificateur à transistors : un transistor mal polarisé sera linéarisé autour d’un état incorrect.

Utilisez **Data** pour consulter les tensions des nœuds et les courants de branche. La tension est relative à la masse 0. Le signe du courant suit l’ordre des bornes déclaré pour le composant ; un courant d’alimentation négatif peut simplement signifier que celle-ci fournit de la puissance. Le [tutoriel CC](../SPICE-Tutorial-02/) présente les tensions, les courants et la puissance.

![Résultats scalaires de tension et de courant issus d’une nouvelle exécution du point de fonctionnement du diviseur](../Images/simulation/simulation-data.png)

## Transient : comportement dans le temps
{: #transient-behaviour-over-time}

Réglez **Duration** suffisamment longtemps pour inclure l’événement et la partie de la réponse que vous devez mesurer. Réglez **Maximum step** assez bas pour résoudre la caractéristique significative la plus rapide. Pour une impulsion, il peut s’agir de son front plutôt que de sa période de répétition. Un affichage qui semble lisse ne peut pas restituer les transitions que le solveur n’a pas résolues.

Pour un circuit RC en charge, la constante de temps est `τ = R × C`. Environ cinq constantes de temps suffisent à montrer la majeure partie de la réponse d’établissement d’un système du premier ordre. Pour l’ondulation ou la valeur efficace, simulez suffisamment de cycles pour atteindre un régime établi et mesurez une fenêtre ultérieure afin de ne pas inclure involontairement le démarrage.

Le solveur utilise des pas de temps adaptatifs. Le pas maximal limite la taille de ses pas ; il ne garantit pas une grille d’échantillons régulièrement espacés. Les algorithmes de mesure tiennent compte des instants réels des échantillons. Le zoom du graphique modifie l’affichage, pas le pas de temps d’acquisition.

Par défaut, une exécution transitoire commence par rechercher un point de fonctionnement CC. L’option de conditions initiales qui ignore cette étape correspond à **UIC** dans SPICE. Utilisez-la délibérément lorsque l’état initial spécifié fait partie de l’expérience ; ce n’est pas une solution générale pour corriger un circuit mal connecté. Voir [la charge d’un circuit RC](../SPICE-Tutorial-04/) et [le redressement et l’ondulation](../SPICE-Tutorial-06/).

## AC : réponse en fréquence petit signal
{: #ac-small-signal-frequency-response}

L’analyse AC détermine d’abord le point de fonctionnement, linéarise les composants non linéaires autour de celui-ci et calcule la réponse à une petite perturbation sinusoïdale. Elle ne balaie **pas** une grande sinusoïde transitoire jusqu’à l’écrêtage. Utilisez l’analyse transitoire pour étudier l’écrêtage, la distorsion et les excursions de grand signal.

Définissez les fréquences de début et de fin, ainsi que le nombre de points par décade. Un balayage logarithmique est utile pour étudier plusieurs ordres de grandeur. Augmentez la résolution en fréquence autour d’une résonance étroite ou de fréquences de coupure rapprochées.

Définissez séparément l’**amplitude AC** et la phase de la source, indépendamment des réglages de sa forme d’onde transitoire. Une amplitude AC de **1 V** avec une phase de **0°** facilite l’interprétation du transfert de tension d’une entrée unique. L’amplitude d’une sinusoïde transitoire n’active pas à elle seule une excitation AC. Pour une entrée générale, calculez le rapport complexe `V(out) / V(in)` ; la seule tension de sortie ne correspond pas toujours au gain.

![Réglages du balayage AC pour le filtre RC fourni](../Images/simulation/ac-setup.png)

Pour un filtre passe-bas du premier ordre avec R = 1 kΩ et C = 1 µF, `fc = 1 / (2πRC) ≈ 159.15 Hz`. À cette fréquence, un filtre dont le gain en bande passante vaut un présente un gain d’environ 0,707, soit −3,0103 dB, et une phase d’environ −45°. Le [tutoriel sur les filtres](../SPICE-Tutorial-05/) présente le module, le gain en dB et la phase.

![Résultats AC réels issus d’une nouvelle exécution dans le navigateur de l’exemple RC](../Images/simulation/ac-charts.png)

## Balayage CC
{: #dc-sweep}

Choisissez la **référence de la source**, par exemple `V1`, puis saisissez les valeurs de début, de fin et de pas. La référence désigne une source indépendante de tension ou de courant ; ce n’est pas une étiquette de réseau. Choisissez un pas qui va du début vers la fin.

Un balayage CC résout une succession de conditions de polarisation. Il est utile pour obtenir la courbe courant-tension d’une diode ou la courbe de transfert statique d’un amplificateur. Il ne modélise ni la vitesse de variation de la source ni la charge stockée pendant une rampe. Pour cela, appliquez une forme d’onde variant dans le temps et utilisez l’analyse transitoire.

Cette analyse diffère d’un **balayage à une variable de Circuit Explorer**, qui exécute à plusieurs reprises une analyse sélectionnée tout en modifiant un composant numérique ou un paramètre de configuration. Par exemple, balayez R1 sur cinq valeurs tout en répétant une analyse AC afin de comparer les fréquences de coupure du filtre.

## Bruit
{: #noise}

Indiquez la source d’entrée et les nœuds de sortie/de référence, puis la plage de fréquences et la résolution. La sortie est une différence de tension ; vérifiez la référence choisie. L’analyse du bruit utilise les contributions du bruit petit signal autour du point de fonctionnement. Elle nécessite des modèles de composants prenant en charge le bruit ; un bloc comportemental idéal sans bruit ne reçoit pas automatiquement le spectre de bruit d’un composant physique.

Sélectionnez le tracé de résultat approprié : la densité **spectrale** et le bruit **intégré** sont deux grandeurs différentes. Tenez compte des unités du tracé ; une densité d’amplitude en V/√Hz n’est pas une tension tant qu’elle n’est pas intégrée sur une bande passante définie. Voir [les études de conception](../SPICE-Tutorial-10/).

## Fonction de transfert et pôles-zéros
{: #transfer-function-and-pole-zero}

**Transfer Function** (`.tf`) utilise une source indépendante explicitement nommée et un port de sortie pour calculer le gain CC petit signal ainsi que les résistances d’entrée et de sortie. Il ne s’agit pas du balayage fréquentiel complet d’une analyse AC. Vérifiez la référence de la source et si la sortie est mesurée par rapport au bon nœud.

L’analyse **Pole-Zero** étudie les pôles et les zéros du transfert petit signal configuré. Le choix du port et du transfert est important : il ne s’agit pas de rechercher tous les comportements possibles d’un schéma. Interprétez les résultats dans le plan complexe en les comparant aux résultats AC et transitoires, plutôt que de les considérer comme un substitut à un modèle correctement polarisé.

## Température, unités et paramètres
{: #temperature-units-and-parameters}

La température de configuration est exprimée en **°C**. Elle affecte les composants dont les modèles implémentent une dépendance en température ; elle n’ajoute pas de physique thermique à un composant idéal. Les paramètres de configuration nommés vous permettent de réutiliser une valeur numérique dans les expressions SPICE et les associations d’exploration compatibles.

Les commandes numériques acceptent la notation d’ingénieur, par exemple `5ms`, `10us` et `1kHz`. Dans le **texte SPICE**, les suffixes suivent les règles SPICE : `k` signifie kilo, `u` micro, `n` nano et **`m` ou `M` signifie milli**. Écrivez **`Meg`** pour méga, par exemple `1Meg` pour un mégohm. Ne supposez pas que `1M` signifie un million.

Un calcul direct de la constante de temps ou de la fréquence de coupure est une vérification utile. Il ne remplace pas la prise en compte du chargement : la résistance de sortie d’un générateur, la résistance d’entrée d’un appareil de mesure ou l’étage suivant peuvent modifier la réponse réelle.

Pour connaître la syntaxe complète des analyses et le comportement des modèles, consultez le [manuel officiel de ngspice](https://ngspice.sourceforge.io/docs.html). Pour les commandes de TinyCAD, poursuivez avec [sources et instruments](../Simulation-Sources-and-Instruments/) ou [graphiques et mesures](../Simulation-Charts-and-Measurements/).
