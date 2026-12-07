---
layout: default
---
# Exemples fournis
{: #bundled-examples}

Les exemples fournis sont des schémas modifiables inclus avec TinyCAD. Ils montrent comment utiliser les bibliothèques, expliquent les choix de connexion et proposent des circuits pour les [tutoriels de simulation](../Simulation-Tutorials/). Il n’est pas nécessaire de télécharger leurs symboles séparément.

## Ouvrir un exemple
{: #open-an-example}

<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Navigateur
{: #browser}

Choisissez **Ouvrir un exemple (Open Example)** à droite de la barre de titre sombre. Après avoir ouvert un exemple accompagné d’instructions, **Explication (Explanation)** apparaît à côté. Utilisez ce bouton pour afficher ou masquer le panneau d’explication.

### Application de bureau
{: #desktop-app}

Choisissez **Fichier → Ouvrir un exemple (File → Open Example)**. Utilisez **Affichage → Afficher l’explication (View → View Explanation)** pour afficher ou masquer les instructions de l’exemple ouvert. Cette commande n’est pas disponible lorsque le dessin n’a pas d’explication associée.

</div>

1. Choisissez **Électronique (Electronics)**, **Schémas (Schematics)**, **Tutoriel SPICE (SPICE tutorial)** ou **Tutoriel XSPICE et numérique (XSPICE and digital tutorial)**.
2. Sélectionnez un exemple pour afficher son aperçu et sa description.
3. Pour un schéma individuel, choisissez **Ouvrir le dessin (Open drawing)** et répondez à toute demande concernant les modifications non enregistrées.
4. Lisez l’explication, examinez les connexions et essayez des modifications. Utilisez **Enregistrer sous (Save As)** pour conserver votre version.

Choisissez **Tous les groupes (All groups)** pour revenir à la liste des groupes.

{% include video-player.html src="/v4/videos/simulation/examples.mp4" poster="/v4/videos/simulation/examples.jpg" caption="Ouvrez l’exemple de réseau et affichez son explication à côté du dessin." %}

## Exemples d’équipement et d’agencement
{: #equipment-and-layout-examples}

Ouvrez **Électronique (Electronics)** pour découvrir l’amplificateur à transistors d’origine et la station ESP32. Ouvrez **Schémas (Schematics)** pour les autres dessins de ce tableau.

| Dessin | Ce qu’il illustre | Idées à essayer |
| --- | --- | --- |
| **Amplificateur à transistors** | Le schéma d’amplificateur à transistors d’origine AMP.dsn | Suivez les chemins de polarisation et du signal. Pour une reconstruction modélisée et exécutable, utilisez le [chapitre 7 du tutoriel SPICE](../SPICE-Tutorial-07/). |
| **Réseau de petit bureau** | Routeur, commutateur PoE, panneau de brassage et panneau vierge dans une baie, avec un terminal FAI, un point d’accès et un commutateur de bureau | Suivez la liaison montante de la baie et le câblage du bureau ; ajoutez un autre panneau 1U identique. |
| **Station climatique et d’affichage ESP32** | Connexions du contrôleur, du capteur et du module d’affichage | Suivez les broches d’alimentation et de signal étiquetées, puis adaptez les modules choisis. |
| **Projet solaire et batterie domestique** | Production solaire, stockage et équipement énergétique domestique sur une page A3 | Suivez séparément les chemins d’alimentation et les liaisons de surveillance/de commande. |
| **Studio de podcast pour deux personnes** | Microphones, table de mixage/interface, ordinateur d’enregistrement et système d’écoute | Suivez les entrées des microphones, la sortie d’enregistrement et les départs casque. |
| **Banc d’essai de charge CC et de formes d’onde** | Connexions d’une alimentation, d’une charge, d’un générateur de formes d’onde, d’un oscilloscope et d’un multimètre | Distinguez les câbles complets des instruments des conducteurs individuels. |
| **Banc d’essai de moteur CC et de commande par fins de course** | Un pilote de moteur, un motoréducteur, des connexions de commande et des interrupteurs de fin de course | Suivez séparément l’alimentation du moteur et les signaux PWM/sens de rotation et de fin de course. |

Les six agencements d’équipement sont accompagnés d’explications sur leurs connexions, leurs hypothèses et les extensions possibles. Le réseau de bureau, le projet solaire et batterie et le studio de podcast utilisent également des [types de réseau](../Netlist-Editor/#what-you-can-do-in-netlist-types) modifiables pour distinguer les groupes de câbles par couleur et épaisseur. Ce sont des dessins physiques/système, sans modèles SPICE. L’amplificateur d’origine est lui aussi un exemple de dessin ; son ouverture ne le transforme pas automatiquement en simulation exécutable.

Les prises ouvertes peuvent être intentionnelles. Les fils qui touchent d’autres extrémités ou prises créent de véritables connexions : examinez-les attentivement lorsque vous adaptez un agencement. Les graphiques intégrés et les broches rendent ces exemples faciles à transporter, mais ne remplacent pas la documentation de câblage de l’appareil concerné.

## Projet d’amplificateur stéréo pour casque à transistors
{: #stereo-transistor-headphone-amplifier-project}

Cet exemple est disponible dans TinyCAD Desktop et TinyCAD Web avec Google Drive, Microsoft OneDrive ou Dropbox, ainsi que dans l’édition Workspace reposant sur le système de fichiers. Enregistrez ou fermez les fichiers non enregistrés, puis choisissez **Électronique → Amplificateur stéréo pour casque à transistors → Ouvrir le projet (Electronics → Stereo transistor headphone amplifier → Open project)**. Dans Desktop, choisissez une destination ; TinyCAD y crée un sous-dossier **Amplifier Example**. Dans le navigateur, choisissez un fournisseur lorsque vous ouvrez l’exemple en tant que projet. TinyCAD propose un bouton de connexion dans la boîte de dialogue du projet si vous devez vous connecter. Google Drive crée directement le dossier dans **Mon Drive (My Drive)** ; OneDrive et Dropbox le créent dans le dossier d’application de TinyCAD. Rouvrir l’exemple crée une nouvelle copie portant un nom de dossier unique.

Le schéma stéréo renvoie à deux instances du même circuit mono et à une alimentation distincte. Utilisez le [parcours guidé de la hiérarchie](../Hierarchical-Designs/#try-the-stereo-amplifier-project) pour explorer les trois dessins.

## Exemples de simulation
{: #simulation-examples}

### Tutoriel SPICE
{: #spice-tutorial}

Ce groupe suit le [cours SPICE en onze chapitres](../SPICE-Tutorial/). Il commence par un diviseur de tension, puis aborde les sources, la charge RC, les filtres CA, le redressement par diode, un amplificateur à transistors reconstruit et des études de conception. L’entrée **Commencer ici — utiliser les tutoriels (Start here — using the tutorials)** ouvre le premier diviseur et explique le déroulement.

Les dessins intègrent leurs symboles, le texte des modèles, les paramètres d’analyse et les résultats de référence conservés. Une forme d’onde peut donc être visible **avant votre première exécution**. Choisissez **Exécuter (Run)** pour effectuer une nouvelle acquisition avec votre circuit et vos paramètres actuels. Suivez les valeurs attendues du chapitre et apportez les modifications suggérées pour comprendre pourquoi le résultat change.

### Tutoriel XSPICE et numérique
{: #xspice-and-digital-tutorial}

Utilisez **TinyCAD Desktop** pour ce groupe. Le [cours XSPICE en six chapitres](../XSPICE-Tutorial/) aborde les tables de vérité logiques, le délai de propagation, les aléas, les bascules, les compteurs, les interfaces analogiques/numériques et les états inconnus. XSPICE n’est pas pris en charge dans les versions navigateur. Un navigateur peut néanmoins ouvrir, pour consultation, les dessins contenant des résultats XSPICE enregistrés.

Les deux groupes de tutoriels comprennent 28 dessins de simulation distincts. L’entrée supplémentaire « Commencer ici » renvoie au même diviseur que celui du premier chapitre SPICE. Chaque leçon renvoie à des dessins `.dzn` téléchargeables et à des netlists `.cir` associées, au lieu d’ouvrir la copie fournie. Ouvrez les fichiers `.dzn` dans TinyCAD ; les fichiers `.cir` sont des fichiers texte à consulter ou à utiliser avec un simulateur externe compatible.

## Conserver vos essais
{: #keep-your-experiments}

L’original fourni reste inchangé lorsque vous modifiez la copie ouverte. Rouvrir le même exemple fourni permet de repartir d’une version vierge. Enregistrez votre dessin sous un nouveau nom pour conserver vos modifications, et enregistrez les résultats de simulation si vous souhaitez garder des éléments chiffrés.

Le panneau **Explication (Explanation)** et les **Graphiques de simulation (Simulation charts)** sont indépendants. Fermer l’un n’oblige pas à fermer l’autre. Dans Desktop, les graphiques sont accessibles via **Affichage → Afficher les graphiques (View → Show Charts)** ; dans les deux produits, utilisez **Simulation → Afficher les graphiques (Simulation → Show charts)** dans la barre d’outils.

Lorsque vous distribuez un dessin enregistré, incluez toutes les notes séparées dont le lecteur pourrait avoir besoin. L’explication fournie est associée à l’ouverture de l’exemple ; ne comptez pas sur sa restauration lorsque vous ouvrez indépendamment une copie enregistrée. Les notes textuelles intégrées au dessin font toujours partie du fichier.

Poursuivez avec [votre première simulation](../Simulation/#run-your-first-simulation) ou [le guide de démarrage du tutoriel](../Tutorial-Start-Here/).
