---
layout: default
---
# Explorer les dessins d’exemple
{: #explore-example-drawings}

Les exemples intégrés sont des dessins modifiables fournis avec TinyCAD. Ils montrent comment utiliser les bibliothèques, expliquent les choix de connexion et proposent des circuits pour les [tutoriels de simulation](../Simulation-Tutorials/). Vous n’avez pas besoin de télécharger leurs symboles séparément.

## Ouvrir un exemple
{: #open-an-example}

<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Navigateur
{: #browser}

Choisissez **Open Example** à droite de la barre de titre sombre. Après avoir ouvert un exemple avec des instructions, le bouton **Explanation** apparaît à côté. Utilisez ce bouton pour afficher ou masquer le panneau d’explication.

### Application de bureau
{: #desktop-app}

Choisissez **File → Open Example**. Utilisez **View → View Explanation** pour afficher ou masquer les instructions de l’exemple actuel. Cette commande n’est pas disponible lorsque le dessin n’a pas d’explication associée.

</div>

1. Choisissez **Electronics**, **Schematics**, **SPICE tutorial** ou **XSPICE and digital tutorial**.
2. Sélectionnez un exemple pour afficher son aperçu et sa description.
3. Pour un schéma individuel, choisissez **Open drawing** et répondez à toute demande concernant les modifications non enregistrées.
4. Lisez l’explication, examinez les connexions et essayez des modifications. Utilisez **Save As** pour conserver votre version.

Choisissez **All groups** pour revenir à la liste des groupes.

{% include video-player.html src="/v4/videos/simulation/examples.mp4" poster="/v4/videos/simulation/examples.jpg" caption="Ouvrez l’exemple de réseau et affichez son explication à côté du dessin." %}

## Exemples d’équipements et d’agencement
{: #equipment-and-layout-examples}

Ouvrez **Electronics** pour découvrir l’amplificateur à transistors d’origine et la station ESP32. Ouvrez **Schematics** pour consulter les autres dessins de ce tableau.

| Dessin | Ce qu’il illustre | Essais possibles |
| --- | --- | --- |
| **Amplificateur à transistors** | Le schéma d’amplificateur à transistors d’origine AMP.dsn | Suivez les chemins de polarisation et du signal. Pour une reconstruction modélisée et exécutable, utilisez le [chapitre 7 du tutoriel SPICE](../SPICE-Tutorial-07/). |
| **Réseau de petit bureau** | Routeur, commutateur PoE, panneau de brassage et panneau vierge dans une baie, avec un terminal de fournisseur d’accès à Internet, un point d’accès et un commutateur de bureau | Suivez la liaison montante de la baie et les câbles du bureau ; ajoutez un autre panneau 1U identique. |
| **Station climatique et d’affichage ESP32** | Connexions du contrôleur, du capteur et du module d’affichage | Suivez les broches d’alimentation et de signal étiquetées, puis adaptez les modules choisis. |
| **Installation solaire et batterie domestiques** | Production solaire, stockage et équipement énergétique domestique sur une page A3 | Suivez séparément les chemins d’alimentation et les liaisons de surveillance/commande. |
| **Studio de podcast à deux personnes** | Microphones, mélangeur/interface, ordinateur d’enregistrement et système d’écoute | Suivez les entrées microphone, la sortie d’enregistrement et les sorties casque. |
| **Banc d’alimentation CC et de formes d’onde** | Connexions de l’alimentation physique, de la charge, du générateur de formes d’onde, de l’oscilloscope et du multimètre | Distinguez les câbles complets des instruments des conducteurs individuels. |
| **Banc de moteur CC et de commande par fins de course** | Un pilote de moteur, un motoréducteur, des connexions de commande et des interrupteurs de fin de course | Suivez séparément l’alimentation du moteur et les signaux PWM/sens de rotation et de fin de course. |

Les six agencements d’équipement comprennent des explications sur leurs connexions, leurs hypothèses et les extensions possibles. Le réseau de bureau, l’installation solaire et batterie et le studio de podcast utilisent également des [types de net ](../Netlist-Editor/#what-you-can-do-in-netlist-types) modifiables pour distinguer les groupes de câbles par couleur et épaisseur. Ce sont des dessins physiques/de système, sans modèles SPICE. L’amplificateur d’origine est également un exemple de dessin ; son ouverture ne le transforme pas automatiquement en simulation exécutable.

Les prises non raccordées peuvent être intentionnelles. Les fils en contact avec d’autres extrémités ou prises forment de véritables connexions ; examinez-les donc attentivement lorsque vous adaptez un agencement. Les graphiques et les broches intégrés rendent ces exemples faciles à transporter, mais ils ne remplacent pas la documentation de câblage de l’appareil réel.

## Projet d’amplificateur stéréo pour casque à transistors
{: #stereo-transistor-headphone-amplifier-project}

Cet exemple est disponible dans TinyCAD Desktop et TinyCAD Web avec Google Drive, Microsoft OneDrive ou Dropbox, ainsi que dans l’édition Workspace reposant sur le système de fichiers. Enregistrez ou fermez tous les fichiers non enregistrés, puis choisissez **Electronics → Stereo transistor headphone amplifier → Open project**. Dans Desktop, choisissez une destination ; TinyCAD y crée un sous-dossier **Amplifier Example**. Dans le navigateur, choisissez un fournisseur lors de l’ouverture de l’exemple en tant que projet. TinyCAD propose un bouton de connexion dans la boîte de dialogue du projet si vous devez vous connecter. Google Drive crée directement le dossier dans **My Drive** ; OneDrive et Dropbox le créent dans le dossier d’application de TinyCAD. Rouvrir l’exemple crée une nouvelle copie avec un nom de dossier unique.

Le schéma stéréo est lié à deux instances du même circuit mono et à une alimentation séparée. Utilisez le [parcours guidé de la hiérarchie](../Hierarchical-Designs/#try-the-stereo-amplifier-project) pour explorer les trois dessins.

## Exemples de simulation
{: #simulation-examples}

### Tutoriel SPICE
{: #spice-tutorial}

Ce groupe suit le [cours SPICE en onze chapitres](../SPICE-Tutorial/). Il commence par un diviseur de tension, puis aborde les sources, la charge d’un circuit RC, les filtres CA, le redressement par diode, la reconstruction d’un amplificateur à transistors et des études de conception. L’entrée **Start here — using the tutorials** ouvre le premier diviseur et explique le déroulement du travail.

Les dessins intègrent leurs symboles, le texte des modèles, les paramètres d’analyse et les résultats de référence conservés. Une forme d’onde peut donc être visible **avant votre première exécution**. Choisissez **Run** pour effectuer une nouvelle acquisition avec le circuit et les paramètres actuels. Suivez les valeurs attendues du chapitre et apportez les modifications suggérées pour comprendre pourquoi le résultat change.

### Tutoriel XSPICE et logique numérique
{: #xspice-and-digital-tutorial}

Utilisez **TinyCAD Desktop** pour ce groupe. Le [cours XSPICE en six chapitres](../XSPICE-Tutorial/) aborde les tables de vérité logiques, le délai de propagation, les aléas, les bascules, les compteurs, les interfaces analogique/numérique et les états inconnus. XSPICE n’est pas pris en charge dans les versions pour navigateur. Un navigateur peut toutefois ouvrir des dessins contenant des résultats XSPICE enregistrés pour les afficher.

Les deux groupes de tutoriels comptent 28 dessins de simulation distincts. L’entrée supplémentaire « Start here » mène au même diviseur que celui utilisé dans le premier chapitre SPICE. Chaque leçon renvoie à des dessins `.dzn` téléchargeables et à des netlists `.cir` associées, qui peuvent remplacer l’ouverture de la copie intégrée. Ouvrez les fichiers `.dzn` dans TinyCAD ; les fichiers `.cir` sont du texte destiné à être consulté ou utilisé avec un simulateur externe compatible.

## Conserver vos essais
{: #keep-your-experiments}

L’original intégré reste inchangé lorsque vous modifiez la copie ouverte. Rouvrir le même exemple intégré fournit un nouveau point de départ. Enregistrez votre dessin sous un nouveau nom pour conserver les modifications, et enregistrez les résultats de simulation si vous souhaitez conserver les données numériques.

Le panneau **Explanation** et les **Simulation charts** sont indépendants. Il n’est pas nécessaire de fermer l’un pour fermer l’autre. Dans Desktop, les graphiques sont accessibles via **View → Show Charts** ; dans les deux produits, utilisez **Simulation → Show charts** dans la barre d’outils.

Lorsque vous distribuez un dessin enregistré, joignez toutes les notes distinctes dont le lecteur a besoin. L’explication intégrée est associée à l’ouverture de l’exemple ; ne comptez pas sur sa restauration après l’ouverture indépendante d’une copie enregistrée. Les notes textuelles intégrées au dessin font toujours partie du fichier.

Poursuivez avec [votre première simulation](../Simulation/#run-your-first-simulation) ou [le guide de démarrage des tutoriels](../Tutorial-Start-Here/).
