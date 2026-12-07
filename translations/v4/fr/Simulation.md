---
layout: default
---
# Simulation et SPICE
{: #simulation-and-spice}

<aside class="manual-ai-callout" markdown="1">

[Préparer un schéma pour SPICE avec AI](../AI-Assistant/#find-or-attach-a-spice-model)

Demandez à l’assistant TinyCAD de transformer votre schéma ouvert en conception prête pour SPICE. Il peut trouver et joindre des modèles, vérifier les correspondances entre les broches des modèles et celles des symboles, et repérer les éléments de configuration manquants, tels que la masse, les sources ou les paramètres d’analyse. Examinez ses modifications et suggestions avant de lancer la simulation.

</aside>

TinyCAD peut exécuter des simulations de circuits électroniques, tracer les résultats et mesurer le comportement du circuit sans quitter le dessin. Le moteur intégré est **ngspice**. Le navigateur et l’application Desktop incluent tous deux un moteur ; aucun autre installation de ngspice n’est nécessaire pour le flux de travail intégré.

Vous débutez en simulation ? Commencez par le [cours SPICE guidé](../SPICE-Tutorial/). Pour obtenir rapidement un premier résultat, suivez les étapes sur le diviseur ci-dessous. Cette référence explique les commandes et la manière d’interpréter leurs résultats.

## Ce que calcule un simulateur de circuit
{: #what-a-circuit-simulator-calculates}

SPICE signifie *Simulation Program with Integrated Circuit Emphasis*. Un simulateur résout le modèle mathématique d’un circuit connecté : les résistances relient tension et courant, les condensateurs et les inductances stockent de l’énergie, et les modèles de semi-conducteurs décrivent les comportements non linéaires. Il peut déterminer le point de fonctionnement en continu, calculer des formes d’onde au cours du temps et étudier la réponse fréquentielle en petit signal.

Un schéma fournit la **connectivité** ; un modèle SPICE fournit le **comportement** ; une analyse précise **ce qu’il faut calculer**. Ces trois éléments doivent être corrects. Une représentation réaliste d’un amplificateur ou d’un processeur n’implique pas qu’il contienne un modèle de simulation. À l’inverse, un simple triangle ou rectangle peut contenir un modèle comportemental utile.

La simulation est utile pour vérifier une idée, comparer des valeurs de composants et comprendre une réponse inattendue. Le résultat dépend du modèle et des conditions que vous fournissez. Les fils idéaux ne présentent aucune résistance ou inductance parasite ; un modèle générique de transistor ne constitue pas une spécification complète de tous les transistors. Le chargement, l’impédance d’alimentation, les tolérances et la température ne sont pris en compte que dans la mesure où les modèles choisis les représentent.

## Moteurs du navigateur et de Desktop
{: #browser-and-desktop-engines}

| Fonctionnalité | Navigateur | Application Desktop |
| --- | --- | --- |
| SPICE analogique, graphiques, mesures et exploration | ngspice WebAssembly intégré dans un worker | ngspice natif intégré via un processus auxiliaire |
| Bibliothèques portables modélisées de logique numérique / blocs fonctionnels / capteurs et interfaces | Oui | Oui |
| Modèles de code XSPICE pilotés par événements | Non pris en charge¹ | Oui, bibliothèques natives de modèles de code intégrées |
| Fenêtres détachées des graphiques | Oui | Oui |
| Fenêtres détachées des instruments virtuels | Non | Oui |

¹ Les versions pour navigateur peuvent ouvrir un dessin contenant des résultats XSPICE enregistrés pour les consulter. L’exécution de XSPICE nécessite Desktop.

Les calculs s’exécutent localement dans le navigateur ou le moteur Desktop. La recherche en ligne dans les bibliothèques est une fonctionnalité distincte. Le moteur intégré actuel est basé sur ngspice 47 ; l’historique d’exécution indique le moteur/la version utilisés pour une acquisition. Consultez le manuel amont correspondant lorsque vous vérifiez la syntaxe des modèles ou les différences entre les moteurs.

## Exécuter votre première simulation
{: #run-your-first-simulation}

1. Ouvrez **Open Example** dans la barre de titre du navigateur, ou **File → Open Example** dans Desktop.
2. Sélectionnez **SPICE tutorial → divider → Open drawing**.
3. Examinez le circuit : une source de 5 V alimente deux résistances de 1 kΩ en série. **OUT** est leur point milieu et le fil inférieur est la masse **0**.
4. Sélectionnez la **feuille Simulation divider** dans la barre des feuilles. Son icône en forme d’horloge la distingue d’une feuille de schéma. Ouvrez **Setup** et laissez **Operating Point** sélectionné.
5. Choisissez **Run**. Une fois l’exécution terminée, ouvrez **History** et sélectionnez la nouvelle acquisition terminée.
6. Ouvrez **Data**. Le point milieu est à **2.5 V**. Le courant de la source est de **−2.5 mA**, car la référence du courant d’une source de tension dans ngspice est orientée vers sa borne positive ; dans ce circuit, une source qui fournit du courant a un courant négatif.
7. Modifiez une résistance, puis relancez l’exécution. Comparez le nouveau résultat à l’acquisition d’origine.

{% include video-player.html src="/v4/videos/simulation/first-simulation.mp4" poster="/v4/videos/simulation/first-simulation.jpg" caption="Ouvrez le diviseur intégré, examinez sa configuration et lancez une nouvelle acquisition ngspice dans le navigateur. Le tableau Data confirme 2.5 V à OUT et −2.5 mA dans la source." %}

L’exemple inclut une acquisition de référence conservée. Voir un résultat immédiatement après l’ouverture ne signifie pas qu’un nouveau calcul a été exécuté. **History** distingue cet élément enregistré des données acquises lors de l’exécution avec Run.

## Créer une nouvelle simulation
{: #build-a-new-simulation}

1. Placez des composants modélisés depuis **Standard → SPICE essentials**, ou utilisez le sous-menu **Simulation → SPICE components** de la barre d’outils. **More…** ouvre la collection complète SPICE essentials. Ses symboles disposent déjà d’un [modèle et d’une correspondance des broches intégrés](../Bundled-SPICE-Models/).
2. Reliez les broches par des fils et attribuez des étiquettes lisibles aux nœuds importants. Incluez une véritable connexion à la masse **0** : **Simulation → SPICE → Insert Ground** fournit le symbole d’alimentation approprié.
3. Ajoutez une excitation avec **Simulation → SPICE → Insert Source**. Définissez son type (tension/courant) et sa forme d’onde. Ajoutez des [sondes](../Simulation-Sources-and-Instruments/#probes-and-ground) si vous souhaitez créer facilement des graphiques.
4. Choisissez **Simulation → Simulate** pour ajouter une **feuille Simulation**.
5. Sélectionnez une analyse et ses paramètres dans **Setup**. Définissez les paramètres ou joignez du texte de modèle personnalisé si votre circuit en a besoin.
6. Choisissez les signaux, lancez l’exécution et examinez le panneau **Simulation charts**, ainsi que les vues **Data**, **History** et **Diagnostics** de la feuille. Corrigez les erreurs de câblage ou de modèle signalées avant de vous fier aux valeurs.

Sur une feuille Simulation, les commandes **Run** et **Stop** figurent dans la barre d’outils principale. La feuille s’ouvre sur **Setup**. **History** et **Diagnostics** apparaissent lorsqu’elle comporte une exécution ; **Measurements** et **Data** apparaissent lorsque des données numériques sont disponibles. Les outils Circuit Explorer se trouvent sous les paramètres d’analyse dans Setup ; ajoutez uniquement ceux dont vous avez besoin via **Add tools**.

Toutes les feuilles de schéma d’un dessin constituent **un seul circuit**. Chaque feuille Simulation possède une configuration distincte : analyse, paramètres, modèles joints, sélections de signaux, instructions et historique d’exécution. L’ajout d’une deuxième feuille Simulation ne crée pas un deuxième circuit de schéma isolé. Il permet d’étudier le même circuit d’une autre manière, par exemple avec une analyse AC à côté d’une analyse transitoire.

Utilisez un nom de configuration distinct pour chaque étude. La duplication d’une configuration copie ses définitions, mais pas ses acquisitions. Une seule acquisition peut s’exécuter à la fois ; les balayages et les études exécutent leurs cas séquentiellement.

## Masse, connexions et modèles
{: #ground-connections-and-models}

La référence de tension de SPICE est le nœud **0**. Un symbole d’alimentation ou une étiquette de net portant exactement cette valeur établit la référence. Le mot **GND** seul est un nom de net ordinaire, à moins que vous ne le raccordiez également au nœud 0. Les circuits flottants, les broches d’alimentation non alimentées des modèles et les retours de source non connectés sont des problèmes fréquents lors d’une première exécution.

Les fils doivent aboutir aux broches à leurs points de connexion. Un texte placé à proximité ne constitue pas une connexion. Un fil qui touche l’extrémité d’un autre fil ou la borne d’un composant peut créer une jonction même si ce n’était pas votre intention. Utilisez la [connectivité des fils](../Wires/) et la netlist générée pour résoudre les ambiguïtés du dessin.

Chaque composant simulé doit disposer d’un modèle, d’un gabarit et d’une correspondance des broches valides. Utilisez les propriétés **SPICE** du composant placé pour les examiner. Consultez [Modèles SPICE et sortie de netlist](../SPICE-output/) avant de joindre des modèles de fabricants ou d’adapter un symbole destiné uniquement au dessin.

## Setup, Run et Stop
{: #setup-run-and-stop}

**Run** lance une nouvelle acquisition à partir du circuit et de la configuration actuels. Les graphiques peuvent être mis à jour à mesure que les données arrivent. **Stop** interrompt l’acquisition et conserve les données déjà reçues ; l’état et la disponibilité de l’exécution indiquent ce qui a été conservé. Ce n’est pas une commande de pause/reprise. Lancez une nouvelle exécution pour effectuer un autre calcul.

Les modifications du circuit, du modèle ou de la configuration rendent le résultat précédent historique. TinyCAD signale les résultats qui nécessitent une nouvelle exécution, au lieu de présenter les anciennes valeurs comme des mesures du circuit modifié. L’historique consigne l’identité du circuit et des paramètres, le moteur, l’heure et le résultat. La sélection d’une acquisition antérieure sélectionne des données antérieures ; elle ne restaure pas l’ancien schéma comme le ferait une opération d’annulation.

## Enregistrer et partager les résultats
{: #save-and-share-results}

Enregistrez le dessin pour conserver son circuit, ses modèles, ses configurations et les résultats acquis. TinyCAD utilise automatiquement **`.dzn`** lorsqu’un dessin contient des composants, des paramètres ou des résultats de simulation. **Save without results** conserve les définitions de simulation et les métadonnées de rapport et de valeurs scalaires capturées, tout en omettant les tableaux numériques des formes d’onde ; les graphiques qui nécessitent ces tableaux requièrent alors une nouvelle acquisition.

Les données numériques conservées sont limitées à 64 MiB par exécution et à 256 MiB par dessin, avec un maximum de 1 000 exécutions par configuration. Les études longues avec un pas de temps fin peuvent atteindre ces limites. Exportez les graphiques importants et les données CSV, et supprimez les résultats dont vous n’avez plus besoin. Enregistrez les modèles joints avec le dessin afin que son destinataire n’ait pas besoin de vos chemins de fichiers locaux.

## Dessins de simulation `.dzn`
{: #dzn-simulation-drawings}
{: #dzn-simulation-drawings}

**`.dzn` est le format de dessin compressé de TinyCAD, pris en charge à partir de TinyCAD v4.** Il regroupe le schéma, les symboles incorporés, les feuilles Simulation, les paramètres des sources, le texte des modèles joints et toutes les acquisitions conservées dans un seul fichier basé sur ZIP. Les données numériques des formes d’onde sont stockées efficacement dans le conteneur, y compris les résultats AC complexes. Vous l’ouvrez et l’enregistrez avec les commandes habituelles **File → Open**, **Save** et **Save As** ; aucune extraction manuelle n’est nécessaire.

Les dessins ordinaires utilisent le format XML **`.dsn`**. TinyCAD choisit automatiquement `.dzn` lorsque le dessin contient du contenu de simulation, notamment des sources, des sondes, des instruments virtuels, des attributs SPICE, une masse nommée `0`, des feuilles Simulation ou des résultats. **Save without results** utilise toujours `.dzn` s’il conserve la configuration de simulation : il supprime les grands tableaux de formes d’onde, et non les définitions de l’expérience.

Utilisez **Save without results** pour créer une copie plus petite à partager lorsque le destinataire peut relancer la simulation. Conservez les résultats si vous souhaitez que le destinataire puisse examiner votre acquisition, vos mesures et les détails du moteur sans la relancer. Une acquisition enregistrée décrit le circuit tel qu’il était au moment de son exécution ; elle ne remplace pas une nouvelle exécution après une modification.

TinyCAD v3 ne peut pas ouvrir les fichiers `.dzn`. Modifier l’extension en `.dsn` ne convertit pas le format et ne rend pas les nouveaux enregistrements de simulation compatibles avec v3. Conservez une copie originale lorsque vous échangez une conception avec une ancienne version de TinyCAD. Un export `.cir` est un texte SPICE destiné à un simulateur ; il est différent des deux formats de dessin TinyCAD.

## Poursuivre avec la référence
{: #continue-with-the-reference}

- [Analyses et paramètres](../Simulation-Analyses/) — DC, transitoire, AC, bruit, fonction de transfert et pôles-zéros.
- [Sources, sondes et instruments virtuels](../Simulation-Sources-and-Instruments/) — excitations, connexions de mesure et chargement.
- [Graphiques, mesures et Circuit Explorer](../Simulation-Charts-and-Measurements/) — réglage, balayages, exigences et études.
- [Modèles SPICE intégrés](../Bundled-SPICE-Models/) — rechercher, joindre et personnaliser un modèle.
- [Modèles SPICE et sortie de netlist](../SPICE-output/) — gabarits, fichiers de modèles et simulation externe.
- [XSPICE et simulation numérique](../XSPICE/) — modèles événementiels Desktop et mixtes.
- [Dépannage](../Simulation-Troubleshooting/) — diagnostiquer les problèmes de connectivité, de modèles et de calcul numérique.
- [Tutoriels](../Simulation-Tutorials/) — les cours SPICE et XSPICE complets existants, avec des dessins exécutables.

Pour consulter le langage et la référence des composants du simulateur lui-même, utilisez la [documentation officielle ngspice](https://ngspice.sourceforge.io/docs.html), le [manuel utilisateur PDF](https://ngspice.sourceforge.io/docs/ngspice-manual.pdf) et le [manuel HTML](https://ngspice.sourceforge.io/docs/ngspice-html-manual/manual.xhtml). Le manuel décrit ngspice dans son ensemble ; TinyCAD expose les flux de travail intégrés pris en charge décrits ici, et non un interpréteur de commandes sans restrictions.
