---
layout: default
---
# Exécuter votre première simulation
{: #run-your-first-simulation}

Utilisez le diviseur de tension préparé dans TinyCAD Web ou Desktop. Deux résistances égales divisent équitablement l’alimentation de 5 V. La tension attendue sur OUT est de **2,5 V**.

## Mesurer le point milieu
{: #measure-the-midpoint}

1. Dans la barre de titre du navigateur, choisissez **Ouvrir un exemple** (Open Example), ou dans Desktop, **Fichier → Ouvrir un exemple** (File → Open Example).
2. Sélectionnez **Tutoriel SPICE → diviseur → Ouvrir le schéma** (SPICE tutorial → divider → Open drawing).
3. Examinez le circuit : une source de 5 V alimente deux résistances de 1 kΩ montées en série. **OUT** est leur point milieu et le fil inférieur est la masse **0**.
4. Sélectionnez la feuille **Simulation du diviseur** (divider Simulation) dans la barre des feuilles. Son icône en forme d’horloge la distingue d’une feuille de schéma. Ouvrez **Configuration** (Setup) et laissez **Point de fonctionnement** (Operating Point) sélectionné.
5. Choisissez **Exécuter** (Run). Une fois l’opération terminée, ouvrez **Historique** (History) et sélectionnez la nouvelle acquisition terminée.
6. Ouvrez **Données** (Data). Le point milieu est à **2,5 V**. Le courant de la source est de **−2,5 mA**, car le sens de référence du courant de la source de tension dans ngspice est dirigé vers sa borne positive ; dans ce circuit, une source qui fournit du courant a une valeur négative.
7. Sur la feuille du circuit, définissez la **Valeur** (Value) de R2 sur **2k**, en conservant **1k** pour R1. Revenez à la feuille Simulation. Exécutez de nouveau la simulation et sélectionnez la nouvelle acquisition. La tension sur OUT devrait atteindre environ **3,33 V** (5 × 2 / 3).

{% include video-player.html src="/v4/videos/simulation/first-simulation.mp4" poster="/v4/videos/simulation/first-simulation.jpg" caption="Ouvrez le diviseur fourni, examinez sa configuration et lancez une nouvelle acquisition ngspice dans le navigateur. Le tableau Données confirme une tension de 2,5 V sur OUT et un courant de −2,5 mA dans la source." %}

L’exemple comprend une acquisition de référence conservée. Si un résultat s’affiche immédiatement après l’ouverture, cela ne signifie pas qu’un nouveau calcul a été effectué. **Historique** (History) distingue ces données enregistrées de l’acquisition créée avec Exécuter.

Si la valeur n’a pas changé, vérifiez l’exécution sélectionnée dans **Historique** (History) et la valeur de la résistance. Consultez le [dépannage de la simulation](../Simulation-Troubleshooting/) si l’exécution a échoué.

Utilisez **Enregistrer sous** (Save As) pour [conserver vos résultats](../Simulation/#save-and-share-results). Poursuivez avec [la première leçon SPICE](../SPICE-Tutorial-01/) pour effectuer le calcul, ou [préparer votre propre circuit](../Prepare-simulation/).
