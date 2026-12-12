---
layout: default
---
# Explorer les bibliothèques fournies
{: #explore-the-supplied-libraries}

Les bibliothèques fournies sont des collections de symboles prêts à placer, incluses avec TinyCAD dans le navigateur et l’application de bureau. Elles couvrent aussi bien les plans d’équipement que les circuits électroniques. Vous pouvez les utiliser sans vous connecter, télécharger un fichier de bibliothèque ni configurer un dossier de bibliothèques.

## Trouver et placer un composant
{: #find-and-place-a-component}

1. Ouvrez le panneau des bibliothèques à gauche. S’il est réduit, utilisez son bouton de déploiement.
2. Sélectionnez **Standard**. **En ligne (Online)** recherche dans la collection en ligne ; **Mes bibliothèques (My Libraries)** contient vos propres fichiers de bibliothèque.
3. Utilisez **Choisir une bibliothèque standard (Choose a standard library)** pour sélectionner une collection. TinyCAD charge une bibliothèque standard à la fois et mémorise votre choix sur cet appareil.
4. Parcourez la liste ou saisissez un nom ou une description dans **Rechercher dans les bibliothèques... (Search libraries...)**. Chaque résultat comporte un aperçu graphique. Sélectionnez un résultat pour consulter un aperçu agrandi et une description.
5. Faites glisser l’aperçu du composant sur le dessin. Positionnez-le sur la grille ; appuyez sur **Échap (Escape)** ou faites un clic droit lorsque vous avez terminé de placer des copies.

Changer de bibliothèque sélectionnée ne supprime pas les composants déjà placés. Leurs définitions sont intégrées au dessin, de sorte qu’une personne qui l’ouvre n’a pas besoin de charger les mêmes bibliothèques. Les bibliothèques standard sont en lecture seule ; utilisez les [bibliothèques personnalisées](../Custom-symbol-libraries/) lorsque vous souhaitez gérer vos propres définitions de symboles.

{% include video-player.html src="/v4/videos/simulation/libraries.mp4" poster="/v4/videos/simulation/libraries.jpg" caption="Choisissez une bibliothèque fournie, recherchez un commutateur à huit ports et faites-le glisser sur un dessin." %}

## Bibliothèques d’équipements et de plans
{: #equipment-and-layout-libraries}

Ces bibliothèques montrent la disposition physique des équipements, cartes, borniers et prises. Elles vous aident à expliquer **ce qui se connecte à quoi**. Elles n’incluent ni micrologiciel exécutable, ni simulation mécanique, ni modèles SPICE.

| Bibliothèque | Contenu | Utilisation courante |
| --- | --- | --- |
| **Plan réseau (Network layout)** — 47 symboles | Routeurs grand public, commutateurs et points d’accès ; commutateurs, routeurs, pare-feu, panneaux de brassage et panneaux vierges pour baie 19 pouces correspondants | Câblage de bureau, réseaux domestiques et plans de baie |
| **Processeurs embarqués et maison intelligente (Embedded processors and smart home)** — 44 symboles | Dix cartes de commande, 26 modules de capteurs/actionneurs et huit écrans | Prototypage d’une station de capteurs, d’un système domotique ou d’un projet embarqué |
| **Audio et musique (Audio & Music)** — 99 symboles | Microphones, mélangeurs, interfaces, instruments, MIDI, ordinateurs, connecteurs, casques, haut-parleurs, amplificateurs et équipements de scène | Concerts, studios, podcasts, enregistrement à domicile, églises et écoles |
| **Test et mesure (Test & Measurement)** — 78 symboles | Alimentations, charges, oscilloscopes, multimètres, instruments RF, sondes, acquisition de données, réchauffeurs, relais, commandes, pompes et appareils de laboratoire | Connexions de laboratoire et montages expérimentaux |
| **Moteurs et mouvement (Motors & Motion)** — 66 symboles | Moteurs CC et sans balais, moteurs pas à pas, servomoteurs, cartes de commande, codeurs, fins de course, solénoïdes, actionneurs électriques/pneumatiques et pièces mécaniques | Robotique, automatisation et câblage de commande de mouvement |
| **Énergie solaire et batteries (Solar power and batteries)** — 52 symboles | Panneaux, réseaux de panneaux, onduleurs, batteries, chargeurs de véhicules électriques, équipements de secours, protections, surveillance et charges domestiques | Système énergétique domestique conceptuel et liaisons d’alimentation/de commande |

### Plan réseau
{: #network-layout}

Les points de connexion Ethernet sont centrés dans les prises. Un point représente un **câble entier**, et non huit conducteurs Ethernet individuels. Les commutateurs de bureau couvrent 4, 5, 8, 16 et 24 ports cuivre, y compris des options PoE et mixtes cuivre/fibre. Les plans de baie comprennent des configurations de 8/16/24/48 ports avec des liaisons montantes SFP+ à deux ou quatre cages, ainsi que des plans supplémentaires génériques de 10 et 32 ports cuivre. Considérez-les comme des choix de symboles disponibles, et non comme l’affirmation que toutes les configurations sont aussi courantes. Lisez le nom du symbole et les étiquettes du panneau avant pour choisir le nombre de ports et la configuration des liaisons montantes dont vous avez besoin.

Les panneaux 19 pouces 1U ont une taille commune. Conservez leur échelle par défaut et empilez-les avec un espacement vertical de **120 unités de dessin** pour former une baie. L’[exemple de réseau de petit bureau](../Bundled-Examples/#equipment-and-layout-examples) montre quatre panneaux correspondants et des liaisons plus longues vers un point d’accès et un commutateur de bureau. Tracez chaque cordon de brassage jusqu’au point de connexion de sa prise ; le dessin du panneau ne connecte pas automatiquement les prises entre elles.

### Processeurs embarqués et maison intelligente
{: #embedded-processors-and-smart-home}

Les cartes de commande comprennent les ESP32 DevKitC V4, ESP32-S3 DevKitC-1, NodeMCU ESP8266, LOLIN D1 mini, Raspberry Pi 3/4/5 et les variantes Arduino Uno/Nano/Mega. Les modules de capteurs incluent la détection de température, d’humidité, de lumière, de pression et tactile, ainsi que la détection infrarouge passive, et des sorties comme les avertisseurs sonores. Le PCB, les pastilles de connecteur et les libellés des broches restent visibles ; une petite icône de fonction identifie le capteur à la place d’un simple rectangle de puce anonyme.

Les options d’affichage comprennent un LCD1602 I2C et un OLED 128×64, un LCD SPI Waveshare de 1,8 pouce et un LCD tactile capacitif de 2,8 pouces, un écran tactile UART Nextion de 2,8 pouces, ainsi que des ensembles e-paper Waveshare de 2,13/2,9/4,2 pouces. Chaque symbole associe deux vues d’**un seul appareil** : la face de l’écran à gauche et les contacts arrière/de connecteur à droite. Seuls les contacts arrière sont des points de connexion électrique. Des connecteurs répétés peuvent exposer les mêmes signaux matériels ; ils ne constituent pas des voies indépendantes supplémentaires. Suivez les libellés et la révision indiquée.

Vérifiez la révision de carte indiquée avant le câblage. Pour les connecteurs Raspberry Pi, **les numéros de broches physiques et les noms GPIO BCM sont deux systèmes de numérotation différents**. La position des broches de la carte aide à réaliser un schéma de câblage, mais le dessin n’est ni une empreinte de PCB ni un plan de fabrication. Les rails d’alimentation, niveaux logiques, limites de courant et résistances de rappel doivent toujours être vérifiés dans la documentation du module réel.

### Connexions audio, de laboratoire et de mouvement
{: #audio-laboratory-and-motion-connections}

Pour les schémas audio, la plupart des prises représentent des câbles entiers. Étiquetez les liaisons de microphone, de ligne, de haut-parleur, de casque et MIDI afin d’en clarifier la fonction. Le dessin d’un connecteur ne garantit pas que deux appareils ont des niveaux compatibles, un câblage équilibré ou les mêmes exigences d’alimentation fantôme.

Les symboles de laboratoire et de mouvement distinguent les conducteurs électriques individuels, les câbles complets et les tuyaux de fluide. Par exemple, les connexions BNC/USB représentent des câbles, tandis que les bornes d’alimentation, de logique et de moteur d’un variateur sont des conducteurs distincts. Les pièces uniquement mécaniques peuvent ne comporter aucune borne électrique. Fiez-vous aux libellés des broches et à la description du symbole plutôt que de supposer que chaque élément visible constitue une connexion.

**Les symboles d’équipement de Test et mesure sont des illustrations destinées aux schémas de montage.** Pour les instruments qui acquièrent des signaux simulés, utilisez **Simulation → Équipement de laboratoire (Lab Equipment)** ; voir [sources et instruments virtuels](../Simulation-Sources-and-Instruments/).

Les symboles solaires représentent des câbles entiers ou des liaisons logiques. Ils décrivent l’architecture du système ; ils ne précisent ni les bornes d’installation individuelles, ni les caractéristiques nominales des câbles, ni un schéma complet de protection.

## Bibliothèques avec modèles de simulation
{: #libraries-with-simulation-models}

Utilisez ces collections lorsque vous souhaitez [exécuter une simulation de circuit](../Simulation/).

| Bibliothèque | Contenu | Objectif de modélisation |
| --- | --- | --- |
| **Essentiels SPICE (SPICE essentials)** — 29 symboles | Composants passifs, sources, diodes, LED, transistors, transformateur, résonateurs, 741, LM358 et LM324 | Composants analogiques avec un [modèle fourni et une correspondance de broches prédéfinie](../Bundled-SPICE-Models/) |
| **Logique numérique (Digital logic)** — 28 symboles | Portes logiques, compteurs et mémoires | Comportement logique configurable mis en œuvre à l’aide de modèles SPICE analogiques portables |
| **Blocs fonctionnels (Functional blocks)** — 17 symboles | CAN/CNA, interfaces de communication, machines à états et blocs d’E/S programmables | Explorer le comportement au niveau système sans implémenter une puce complète |
| **Capteurs et interfaces (Sensors and interfaces)** — 10 symboles | Capteurs modélisés, point de test, commutateur analogique et modulateur AM | Relier une excitation configurée à une sortie électrique |

Ces modèles sont des approximations permettant d’explorer le comportement. Ils ne garantissent pas les performances d’un composant d’un fabricant donné. Les blocs fonctionnels de microcontrôleur, d’automate programmable ou de FPGA n’exécutent ni micrologiciel ni HDL. La bibliothèque **Logique numérique (Digital logic)** utilise des modèles comportementaux analogiques et peut s’exécuter dans le navigateur ; le [cours XSPICE](../XSPICE-Tutorial/) distinct utilise le moteur événementiel de Desktop.

Lisez les propriétés, les unités et la correspondance de broches de chaque modèle. Les modèles logiques peuvent comporter des broches d’alimentation cachées nommées **VCC** et **VSS**. Fournissez les réseaux d’alimentation correspondants et connectez **VSS** à la masse SPICE **0**. Une étiquette contenant le mot GND ne crée pas à elle seule le nœud 0.

## Rendre le câblage sans ambiguïté
{: #make-wiring-unambiguous}

Gardez la grille activée et terminez les fils aux véritables points de connexion. Un fil touchant une prise sans rapport ou l’extrémité d’un autre fil peut créer une connexion électrique. Faites passer le tracé autour de ces points ; une ligne apparemment soignée ne suffit pas à établir le réseau voulu.

Les prises d’équipement inutilisées peuvent rester ouvertes. Certains avertissements du vérificateur de circuit concernant des fils qui pénètrent dans les contours physiques des panneaux sont attendus pour ces dessins, mais les courts-circuits et jonctions involontaires doivent être corrigés. Voir [Fils](../Wires/) pour la connectivité électrique et [Exemples fournis](../Bundled-Examples/) pour des plans commentés utilisant ces collections.
