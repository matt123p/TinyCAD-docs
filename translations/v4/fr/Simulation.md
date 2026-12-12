---
layout: default
---
# Simuler un circuit
{: #simulating-a-circuit}

TinyCAD peut exécuter des simulations de circuits électroniques, tracer les résultats et mesurer le comportement du circuit sans quitter le dessin. Le moteur intégré est **ngspice**. Le navigateur et l’application de bureau incluent tous deux un moteur ; aucune installation distincte de ngspice n’est nécessaire pour le flux de travail intégré.

## Choisir un point de départ
{: #choose-a-starting-point}

- **Essayez un exemple fonctionnel.** [Exécutez le diviseur](../First-simulation/) et vérifiez que la tension à son point milieu est de 2,5 V.
- **Testez votre propre conception.** [Préparez un schéma existant](../Prepare-simulation/) ou [créez une nouvelle simulation](#build-a-new-simulation).
- **Apprenez étape par étape.** Suivez le [cours SPICE analogique](../SPICE-Tutorial/) ou le [cours XSPICE numérique](../XSPICE-Tutorial/).

Pour une expérience existante, [choisissez une analyse](../Simulation-Analyses/), [comparez les mesures](../Simulation-Charts-and-Measurements/) ou [enregistrez et partagez les résultats](#save-and-share-results).

<aside class="manual-ai-callout" markdown="1">

**Assistant IA · TinyCAD Desktop**

**Trouver des modèles SPICE pour votre circuit**

Demandez à l’assistant de rechercher dans le catalogue fourni, de vérifier les correspondances des broches et de signaler les modèles manquants. S’il suggère un substitut, demandez-lui quels comportements celui-ci approche et quelles inconnues subsistent.

**L’IA peut se tromper. Ne vous fiez pas à l’IA pour les conceptions de circuits critiques.**
{: .manual-ai-warning}

[Connecter l’assistant IA](../AI-Setup/)
[Rechercher et vérifier un modèle SPICE](../AI-Tasks/#find-or-attach-a-spice-model)

</aside>

## Ce que calcule un simulateur de circuits
{: #what-a-circuit-simulator-calculates}

SPICE signifie *Simulation Program with Integrated Circuit Emphasis* (programme de simulation axé sur les circuits intégrés). Un simulateur résout le modèle mathématique d’un circuit connecté : les résistances relient tension et courant, les condensateurs et les inductances stockent de l’énergie, et les modèles de semi-conducteurs décrivent les comportements non linéaires. Il peut déterminer la polarisation en courant continu, calculer des formes d’onde au cours du temps et étudier la réponse en fréquence aux petits signaux.

Un schéma fournit la **connectivité** ; un modèle SPICE fournit le **comportement** ; une analyse précise **ce qu’il faut calculer**. Ces trois éléments doivent être corrects. Une représentation réaliste d’un amplificateur ou d’un processeur n’implique pas qu’elle contienne un modèle de simulation. À l’inverse, un simple triangle ou rectangle peut contenir un modèle comportemental utile.

La simulation est utile pour vérifier une idée, comparer des valeurs de composants et comprendre une réponse inattendue. Le résultat dépend du modèle et des conditions que vous fournissez. Les fils idéaux n’ont pas de résistance ni d’inductance parasites ; un modèle générique de transistor ne constitue pas une spécification complète de chaque transistor. Le chargement, l’impédance d’alimentation, les tolérances et la température ne sont pris en compte que dans la mesure où les modèles choisis les représentent.

## Moteurs du navigateur et de l’application de bureau
{: #browser-and-desktop-engines}

| Capacité | Navigateur | Application de bureau |
| --- | --- | --- |
| SPICE analogique, graphiques, mesures et exploration | ngspice WebAssembly fourni, exécuté dans un worker | ngspice natif fourni, via un processus auxiliaire |
| Bibliothèques portables de logique numérique modélisée / blocs fonctionnels / capteurs et interfaces | Oui | Oui |
| Modèles de code XSPICE pilotés par événements | Non pris en charge¹ | Oui, bibliothèques natives de modèles de code fournies |
| Fenêtres détachées pour les graphiques | Oui | Oui |
| Fenêtres détachées pour les instruments virtuels | Non | Oui |

¹ Les versions navigateur peuvent ouvrir un dessin contenant des résultats XSPICE enregistrés pour les afficher. L’exécution XSPICE nécessite Desktop.

Les calculs s’exécutent localement dans le moteur du navigateur ou de l’application de bureau. La recherche en ligne dans les bibliothèques est une fonctionnalité distincte. Le moteur actuellement fourni est basé sur ngspice 47 ; l’historique d’exécution identifie le moteur/la version utilisés pour une acquisition. Consultez le manuel amont correspondant lorsque vous vérifiez la syntaxe des modèles ou les différences entre moteurs.

## Exécuter votre première simulation
{: #run-your-first-simulation}

[Ouvrir le diviseur et mesurer OUT](../First-simulation/) pour suivre un exemple guidé avec vidéo.

## Créer une nouvelle simulation
{: #build-a-new-simulation}

1. Placez des composants modélisés depuis **Standard → Éléments essentiels SPICE**, ou utilisez le sous-menu **Simulation → Composants SPICE** de la barre d’outils. **Plus…** ouvre la collection complète des éléments essentiels SPICE. Leurs symboles possèdent déjà un [modèle fourni et une correspondance des broches](../Bundled-SPICE-Models/).
2. Reliez les broches avec des fils et attribuez des étiquettes lisibles aux nœuds importants. Incluez une véritable connexion à la masse **0** : **Simulation → SPICE → Insérer une masse (Insert Ground)** fournit le symbole d’alimentation approprié.
3. Ajoutez une excitation avec **Simulation → SPICE → Insérer une source (Insert Source)**. Définissez son type de tension/courant et sa forme d’onde. Ajoutez des [sondes](../Simulation-Sources-and-Instruments/#probes-and-ground) si vous souhaitez obtenir des graphiques facilement.
4. Choisissez **Simulation → Simuler (Simulate)** pour ajouter une **feuille de simulation**.
5. Sélectionnez une analyse et ses paramètres dans **Configuration (Setup)**. Définissez des paramètres ou joignez le texte d’un modèle personnalisé si votre circuit en a besoin.
6. Choisissez les signaux, lancez l’exécution et examinez le panneau **Graphiques de simulation**, ainsi que les vues **Données**, **Historique** et **Diagnostics** de la feuille. Corrigez les erreurs de câblage ou de modèle signalées avant de vous fier aux valeurs.

Sur une feuille de simulation, **Exécuter** et **Arrêter** apparaissent dans la barre d’outils principale. La feuille s’ouvre sur **Configuration**. **Historique** et **Diagnostics** apparaissent après une exécution ; **Mesures** et **Données** apparaissent lorsque des données numériques sont disponibles. Les outils Circuit Explorer se trouvent sous les paramètres d’analyse dans Configuration ; ajoutez uniquement les outils dont vous avez besoin avec **Ajouter des outils (Add tools)**.

Toutes les feuilles de schéma d’un dessin forment **un seul circuit**. Chaque feuille de simulation possède sa propre configuration : analyse, paramètres, modèles joints, sélection des signaux, instructions et historique d’exécution. L’ajout d’une deuxième feuille de simulation ne crée pas un deuxième circuit de schéma isolé. Il vous permet d’étudier le même circuit d’une autre manière, par exemple avec une analyse AC à côté d’une analyse transitoire.

Utilisez un nom de configuration distinct pour chaque étude. La duplication d’une configuration copie ses définitions, mais pas ses acquisitions. Une seule acquisition s’exécute à la fois ; les balayages et les études exécutent leurs cas séquentiellement.

## Masse, connexions et modèles
{: #ground-connections-and-models}

La référence de tension SPICE est le nœud **0**. Un symbole d’alimentation ou une étiquette de réseau portant exactement cette valeur établit la référence. Le mot **GND** seul est un nom de réseau ordinaire, sauf si vous le reliez également au nœud 0. Les circuits flottants, les broches d’alimentation de modèle non alimentées et les retours de source non connectés sont des problèmes fréquents lors de la première exécution.

Les fils doivent rejoindre les broches en leurs points de connexion. Un texte proche ne constitue pas une connexion. Un fil touchant l’extrémité d’un autre fil ou une borne de composant peut créer une jonction même si ce n’était pas votre intention. Utilisez la [connectivité des fils](../Wires/) et la liste de connexions générée pour résoudre les ambiguïtés du dessin.

Chaque composant simulé doit avoir un modèle, un gabarit et une correspondance des broches valides. Utilisez les propriétés **SPICE** du composant placé pour les examiner. Consultez [Modèles SPICE et sortie de la liste de connexions](../SPICE-output/) avant de joindre des modèles de fabricant ou d’adapter un symbole destiné uniquement au dessin.

## Configuration, exécution et arrêt
{: #setup-run-and-stop}

**Exécuter** lance une nouvelle acquisition avec le circuit et la configuration actuels. Les graphiques peuvent se mettre à jour à mesure que les données arrivent. **Arrêter** met fin à l’acquisition et conserve les données déjà reçues ; l’état de l’exécution et leur disponibilité indiquent ce qui a été conservé. Il ne s’agit pas d’une commande de pause/reprise. Lancez une autre exécution pour effectuer de nouveaux calculs.

Les modifications du circuit, des modèles ou de la configuration rendent le résultat précédent historique. TinyCAD indique les résultats qui doivent être recalculés au lieu de présenter d’anciennes valeurs comme des mesures du circuit modifié. L’historique enregistre l’identité du circuit et des paramètres, le moteur, l’heure et le résultat. Sélectionner une acquisition antérieure sélectionne les éléments de preuve antérieurs ; cela ne restaure pas l’ancien schéma comme le ferait une opération d’annulation.

## Enregistrer et partager les résultats
{: #save-and-share-results}

Enregistrez le dessin pour conserver son circuit, ses modèles, ses configurations et ses résultats acquis. TinyCAD utilise automatiquement **`.dzn`** lorsqu’un dessin contient des composants, des paramètres ou des résultats de simulation. **Enregistrer sans les résultats (Save without results)** conserve les définitions de simulation et les métadonnées des rapports et valeurs scalaires capturées, tout en omettant les tableaux numériques des formes d’onde ; les graphiques qui nécessitent ces tableaux requièrent alors une nouvelle acquisition.

Les données numériques conservées sont limitées à 64 Mio par exécution et à 256 Mio par dessin, avec un maximum de 1 000 exécutions par configuration. Les études longues avec un pas de temps fin peuvent atteindre ces limites. Exportez les graphiques et les données CSV importants, et supprimez les résultats dont vous n’avez plus besoin. Enregistrez les modèles joints avec le dessin afin que le destinataire n’ait pas besoin de vos chemins de fichiers locaux.

## Dessins de simulation `.dzn`
{: #dzn-simulation-drawings}
{: #dzn-simulation-drawings}

**`.dzn` est le format de dessin compressé de TinyCAD, pris en charge à partir de TinyCAD v4.** Il regroupe le schéma, les symboles intégrés, les feuilles de simulation, les paramètres des sources, le texte des modèles joints et toutes les acquisitions conservées dans un seul fichier basé sur ZIP. Les données numériques des formes d’onde sont stockées efficacement dans le conteneur, y compris les résultats AC complexes. Vous l’ouvrez et l’enregistrez avec les commandes habituelles **Fichier → Ouvrir**, **Enregistrer** et **Enregistrer sous** ; aucune extraction manuelle n’est nécessaire.

Les dessins ordinaires utilisent le format XML **`.dsn`**. TinyCAD choisit automatiquement `.dzn` lorsque du contenu de simulation est présent, notamment des sources, des sondes, des instruments virtuels, des attributs SPICE, une masse nommée `0`, des feuilles de simulation ou des résultats. **Enregistrer sans les résultats (Save without results)** utilise toujours `.dzn` s’il conserve la configuration de simulation : il supprime les grands tableaux de formes d’onde, et non les définitions de l’expérience.

Utilisez **Enregistrer sans les résultats (Save without results)** pour créer une copie plus légère à partager lorsque le destinataire peut relancer la simulation. Conservez les résultats si vous voulez que le destinataire puisse examiner votre acquisition, vos mesures et les détails du moteur sans la relancer. Une acquisition enregistrée décrit le circuit tel qu’il était au moment de son exécution ; elle ne remplace pas une nouvelle exécution après une modification.

TinyCAD v3 ne peut pas ouvrir les fichiers `.dzn`. Modifier l’extension en `.dsn` ne convertit pas le format et ne rend pas les nouveaux enregistrements de simulation compatibles avec v3. Conservez une copie originale lorsque vous échangez une conception avec une version plus ancienne de TinyCAD. Un export `.cir` est du texte SPICE destiné à un simulateur ; il est différent des deux formats de dessin de TinyCAD.

## Poursuivre avec la référence
{: #continue-with-the-reference}

- [Analyses et paramètres](../Simulation-Analyses/) — DC, transitoire, AC, bruit, fonction de transfert et pôles-zéros.
- [Sources, sondes et instruments virtuels](../Simulation-Sources-and-Instruments/) — excitations, connexions de mesure et chargement.
- [Graphiques, mesures et Circuit Explorer](../Simulation-Charts-and-Measurements/) — réglage, balayages, exigences et études.
- [Modèles SPICE intégrés](../Bundled-SPICE-Models/) — rechercher, joindre et personnaliser un modèle.
- [Modèles SPICE et sortie de la liste de connexions](../SPICE-output/) — gabarits, fichiers de modèles et simulation externe.
- [XSPICE et simulation numérique](../XSPICE/) — modèles Desktop mixtes, pilotés par événements.
- [Dépannage](../Simulation-Troubleshooting/) — diagnostiquer les problèmes de connectivité, de modèles et de calcul numérique.
- [Tutoriels](../Simulation-Tutorials/) — cours SPICE et XSPICE complets existants, avec dessins exécutables.

Pour consulter la référence du langage et des composants du simulateur lui-même, utilisez la [documentation ngspice officielle](https://ngspice.sourceforge.io/docs.html), le [manuel utilisateur PDF](https://ngspice.sourceforge.io/docs/ngspice-manual.pdf) et le [manuel HTML](https://ngspice.sourceforge.io/docs/ngspice-html-manual/manual.xhtml). Le manuel décrit ngspice dans son ensemble ; TinyCAD propose les flux de travail intégrés pris en charge décrits ici, et non un interpréteur de commandes sans restriction.
