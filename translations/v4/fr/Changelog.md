---
layout: default
---
# Journal des modifications de TinyCAD
{: #tinycad-changelog}


## Non publié
{: #unreleased}

- Connectez [Google Drive, Microsoft OneDrive ou Dropbox](../Cloud-storage/) depuis le menu du compte. OneDrive et Dropbox utilisent un dossier d’application TinyCAD dédié ; Google Drive utilise un accès par fichier. TinyCAD vous invite à vous connecter lorsque vous ouvrez un fichier cloud depuis un fournisseur déconnecté. Vous pouvez également vous connecter directement depuis le sélecteur de projets. Un seul fournisseur peut être connecté à la fois. Un indicateur d’activité discret signale les opérations cloud en attente.
- **Fichier → Ouvrir** et **Ouvrir les fichiers récents** restent accessibles dans un projet. Les fichiers situés en dehors du projet s’ouvrent dans une fenêtre ou un onglet séparé dans les éditions Navigateur, Bureau et Workspace.
- Les traductions de l’interface couvrent les neuf langues prises en charge, y compris le contrôle de code source des projets, la simulation et les commandes de connexion à l’IA.

- Le [mode Projet](../Projects/) est disponible dans les éditions Bureau et Workspace, ainsi qu’avec Google Drive, Microsoft OneDrive ou Dropbox. Déposez des fichiers locaux dans l’explorateur de projet pour les copier dans le projet ou dans un sous-dossier. Dans le stockage cloud du navigateur, utilisez **Ouvrir le projet** pour ouvrir ou créer un projet, ou le déplacer dans la corbeille.
- La [page d’accueil](../Getting-started/#welcome-page) et les menus Fichier affichent les projets récents séparément des dessins autonomes. La page d’accueil comprend également des guides et une aide communautaire.
- Les [conceptions hiérarchiques](../Hierarchical-Designs/) peuvent être liées à des dessins d’un projet. Parcourez le panneau **Hiérarchie** et utilisez la [vérification des règles de conception](../Design-Rules-Check/) pour repérer les erreurs dans les fichiers liés. Découvrez une hiérarchie fonctionnelle dans l’[exemple d’amplificateur stéréo](../Bundled-Examples/#stereo-transistor-headphone-amplifier-project).
- Le [contrôle de code source](../Project-Source-Control/) de l’édition Bureau comprend un graphe des branches et des commandes permettant de créer, changer et fusionner des branches.
- Modifiez la [police et la taille des attributs de symbole](../Symbols/#change-the-font-and-size-of-symbol-attributes) pour les symboles sélectionnés ou définissez des valeurs par défaut pour tout le dessin. Utilisez les [propriétés du fil](../Netlist-Editor/) pour modifier le type du réseau connecté.
- Utilisez **Enregistrer sous** pour choisir où enregistrer les [nomenclatures](../Bill-Of-Materials/), les [listes de connexions](../Generate-Netlist/) et les [fichiers VHDL](../VHDL-output/) dans les éditions Bureau et Workspace et dans le stockage cloud connecté. Les projets de l’édition Bureau mémorisent les destinations d’exportation de chaque schéma. La barre d’outils du navigateur regroupe SVG et PDF sous **Exporter**, et les sorties de listes de connexions, SPICE et VHDL sous **Générer**.

## v4.1.2 — 24 novembre 2026
{: #v412--24-november-2026}
{: #v412}

Cette version rétablit l’impression directe sous Windows, améliore les noms des symboles de la bibliothèque standard et enrichit le catalogue de modèles SPICE fourni.

### Impression et mise en page
{: #printing-and-page-setup}

- L’[aperçu avant impression de l’édition Bureau](../Printing/) permet de sélectionner les feuilles et d’enregistrer les réglages de l’imprimante, du format de papier, de l’orientation, du nombre de copies, du mode couleur et du recto verso. **Imprimer** envoie directement les feuilles sélectionnées à l’imprimante choisie ou à l’imprimante par défaut du système.
- **Impression avancée…** ouvre un PDF des feuilles sélectionnées. Sous Linux, TinyCAD ouvre également la boîte de dialogue d’impression du système et laisse le PDF ouvert si vous annulez. L’impression directe fonctionne aussi lorsque TinyCAD est lancé depuis des outils tels que la version Snap de VS Code sous GNOME Wayland.
- Le [format de page](../Page-Size/) accepte les dimensions en millimètres ou en pouces.

### Symboles et exemples
{: #symbols-and-examples}

- Les nouveaux symboles placés depuis la bibliothèque standard affichent par défaut leur champ **Nom** modifiable. Les légendes de nom en double ont été supprimées de leur illustration.
- Les dessins d’équipements et de réseaux fournis illustrent la mise en forme Markdown dans leurs notes.

### Simulation
{: #simulation}

- Recherchez les [modèles SPICE fournis](../Bundled-SPICE-Models/) hors ligne dans l’éditeur de symboles ou sur un composant placé. Les 29 symboles SPICE essentials disposent tous de modèles liés et de correspondances de broches prédéfinies, y compris les modèles OpenJellyBean des LM358 et LM324.
- Lorsque vous demandez de l’aide pour SPICE, l’[assistant IA de bureau](../AI-Assistant/) peut rechercher dans le catalogue, examiner le texte des modèles et les correspondances de broches, puis joindre ou définir un modèle.
- L’[importation de symboles KiCad](../Importing-Symbols-from-KiCAD/) conserve les modèles SPICE intégrés ou associés pris en charge sous forme de définitions personnalisées modifiables, avec les correspondances de broches et les dérogations de paramètres.
- Les composants d’origine des tutoriels SPICE et XSPICE utilisent des modèles liés et conservent leurs résultats de simulation d’origine.

[Téléchargements de la version](https://github.com/matt123p/TinyCADv4/releases/tag/v4.1.2)

## v4.1.1 — 20 novembre 2026
{: #v411--20-november-2026}
{: #v411}

- Correction du démarrage de la version Snap Linux en intégrant les bibliothèques d’exécution Electron et en utilisant XWayland sur les bureaux Wayland.

[Téléchargements de la version](https://github.com/matt123p/TinyCADv4/releases/tag/v4.1.1)

## v4.1.0 — 18 novembre 2026
{: #v410--18-november-2026}
{: #v410}

### Ajouts
{: #added}

- [Modification de symboles, de bibliothèques et de circuits assistée par l’IA ](../AI-Assistant/), avec pièces jointes de fiches techniques et d’images, recherche de symboles intégrée et en ligne, modifications directes du document actif, changements annulables, réglages de fournisseur et de modèle, et connexions locales à Ollama.

- [Simulation intégrée](../Simulation/) utilisant ngspice local dans le navigateur et l’édition Bureau, avec analyses du point de fonctionnement, transitoire, AC, balayage DC, bruit, fonction de transfert et pôles-zéros. [XSPICE](../XSPICE/) piloté par événements est pris en charge dans l’édition Bureau.
- [Sources, sondes et instruments virtuels](../Simulation-Sources-and-Instruments/), notamment des oscilloscopes, multimètres, générateurs de fonctions et alimentations de laboratoire.
- [Explorateur de circuits](../Simulation-Charts-and-Measurements/) pour le réglage, les balayages, les mesures nommées, les exigences, les superpositions DC, les études de tolérance, les cas de test et les analyses de puissance et de contraintes.
- Les [dessins TCAD compressés`.dzn`](../Simulation/#dzn-simulation-drawings) qui regroupent le circuit, les modèles, les réglages de simulation et les résultats facultatifs. L’historique des exécutions et l’exportation des résultats facilitent la comparaison et le partage ; enregistrer sans résultats crée une copie plus compacte.
- [Bibliothèques fournies](../Bundled-Libraries/) pour les agencements réseau, les cartes embarquées et les modules domotiques, l’audio, l’équipement de laboratoire, les moteurs et le mouvement, ainsi que la planification solaire et des batteries, en complément des collections SPICE modélisées, logiques, fonctionnelles et de capteurs. Sélectionnez-les dans l’onglet Standard du sélecteur de bibliothèques.
- [Sept exemples de dessins modifiables](../Bundled-Examples/) portant sur l’amplificateur à transistors d’origine, un réseau de bureau, une station ESP32 de climat et d’affichage, une maison alimentée par énergie solaire et batterie, un studio de podcast, un banc de laboratoire et un banc de commande de moteur, avec symboles intégrés et explications.
- [Tutoriels SPICE et XSPICE](../Simulation-Tutorials/) : onze chapitres analogiques et six numériques, avec 28 dessins exécutables distincts, définitions de modèles, réglages d’analyse et acquisitions de référence conservées.
- [Réorganisation de la mise en page](../Layout-Tidy-Up/) pour des feuilles entières ou des éléments sélectionnés, avec intensité faible, moyenne ou élevée, annulation, vérification des connexions et annulation en une étape.

### Modifications
{: #changed}

- Ouvrir un exemple et Explication se trouvent dans la barre de titre du navigateur. L’édition Bureau propose Fichier → Ouvrir un exemple et Affichage → Afficher l’explication.
- Le menu Affichage de l’édition Bureau comprend Afficher les graphiques ; le menu Simulation de la barre d’outils conserve sa commande d’affichage des graphiques.
- La mise en page automatique se trouve à côté de Simulation dans la barre d’outils et est également disponible dans le menu Outils de l’édition Bureau.

### Corrections
{: #fixed}

- Rétablissement des aperçus d’illustrations de composants que l’on peut faire glisser dans les résultats Standard, Mes bibliothèques et En ligne du sélecteur.
- Réduction des illustrations des contrôleurs embarqués, capteurs et afficheurs à des dimensions pratiques pour la mise en page, tout en préservant l’identité des broches et les positions de câblage.
- Prévention des connexions indésirables créées par les modifications de mise en page aux extrémités des fils, aux coudes ou aux prises ; amélioration des sorties de broches et suppression des détours inutiles.
- Suppression des petits cadres d’étiquettes de bornes qui chevauchaient le texte dans les symboles de laboratoire et de commande de mouvement, et mise à jour des exemples concernés.
- Amélioration des rapports d’erreur et des diagnostics de simulation, des exécutions d’amplificateurs dans le navigateur, des fenêtres détachées de graphiques et des panneaux indépendants d’explication des exemples.
- Application de la couleur d’arrière-plan de la page lorsque les règles sont masquées et correction d’un plantage lors de la sélection d’une broche masquée.

### Manuel
{: #manual}

- Ajout d’un [guide des images](../Images/) couvrant le copier-coller, l’importation de fichiers et la conversion de formats, le rapport hauteur/largeur fixe, le rognage des pixels et l’enregistrement des images avec le dessin.

- Ajout d’un [guide complet de l’assistant IA](../AI-Assistant/), couvrant la création de symboles, de bibliothèques et de circuits, la configuration du fournisseur avec captures d’écran, Ollama en local, les pièces jointes aux documents, des exemples d’invites et la vérification des résultats générés.

- Ajout de guides pour trouver et utiliser les bibliothèques et exemples fournis, et remplacement de la description de SPICE limitée à l’exportation par le flux de travail de simulation intégrée.
- Ajout de références sur l’analyse, les modèles, les instruments, les graphiques, les mesures et le dépannage, avec des liens vers la documentation officielle de ngspice et XSPICE.
- Inclusion des cours existants complets, des dessins et listes de connexions téléchargeables, ainsi que de dix visites guidées vidéo couvrant les bibliothèques, les exemples, la réorganisation de la mise en page, les connexions multifeuilles et SPICE.
- Clarification des [différences entre les fonctionnalités](../Feature-Differences/), notamment `.dzn`, la compatibilité des zones de texte Markdown et la prise en charge de XSPICE dans le navigateur.
- Mise à jour du manuel dans les huit langues prises en charge, y compris la navigation, les nouvelles pages de référence, le texte des tutoriels et les légendes des vidéos.

[Téléchargements de la version](https://github.com/matt123p/TinyCADv4/releases/tag/v4.1.0)

## v4.0.11
{: #v4011}
{: #v4011}

Cette version ajoute des notes Markdown mises en forme, une sortie vectorielle SVG et des commandes de routage des fils.

- [Zones de texte Markdown](../Text/#markdown-text-boxes) : notes mises en forme avec listes, listes de tâches et blocs de code ; même moteur de rendu vectoriel pour le dessin, l’exportation SVG et le PDF.
- La mise en forme du code source en direct laisse visibles les marqueurs modifiables et suit la police de base choisie, avec un positionnement du curseur, une sélection et un retour à la ligne correspondants.
- [Modes de routage des fils](../Wires/#wire-routing-modes) : sélecteur compact pour les modes 90°, 45° et Libre, qui préserve l’aperçu actif.
- Le bouton de loupe apparaît uniquement après une interaction tactile sur la zone de dessin.

## v4.0.10 — 6 novembre 2026
{: #v4010--6-november-2026}
{: #v4010}

- Maintien visible de la barre d’outils de l’éditeur lorsque les panneaux de bibliothèque ou de schéma nécessitent davantage d’espace vertical.

## v4.0.9 — 4 novembre 2026
{: #v409--4-november-2026}

### Ajouts
{: #added-1}

- [Commandes tactiles](../Touch-controls/), comprenant la modification directe, le panoramique à deux doigts
  et le zoom par pincement, ainsi qu’une loupe avec les commandes Cliquer, Glisser/Déposer, Menu et Fermer
  pour un placement précis.
- [Panneau de bibliothèque redimensionnable et tri des symboles](../Using-Symbol-Libraries/),
  avec classement alphabétique des résultats de recherche.
- [Masquage temporaire des objets sélectionnés](../User-guide/#temporarily-hiding-objects)
  et commande permettant de réafficher tous les objets masqués sur la feuille active.
- Traduction de l’interface en polonais et traduction du texte de la boîte de dialogue Remplacer le symbole.

### Corrections
{: #fixed-1}

- [Visibilité de la grille et magnétisme](../Snap-to-Grid/) fonctionnent indépendamment, et
  le déplacement au clavier respecte la désactivation du magnétisme.
- Les images bitmap s’affichent dans les symboles de bibliothèque placés.
- [Échap annule les actions de dessin et de placement](../Shortcuts/), y compris lorsque
  les commandes de la barre d’outils ont le focus.
- L’annulation de l’invite de modifications non enregistrées de l’édition Bureau efface la demande de fermeture en attente.
- Le zoom par pincement de la zone de dessin ne se cumule plus avec le zoom de la page du navigateur.
- Amélioration du positionnement de la loupe tactile, du retour du pointeur, de la gestion des gestes et du glissement.
- Amélioration du comportement de la boîte de dialogue À propos sur les éditions Bureau et macOS.

### Empaquetage et maintenance
{: #packaging-and-maintenance}

- Mise à jour des dépendances pour corriger des vulnérabilités de sécurité.
- Suppression des paquets Linux ARMv7, car l’environnement d’exécution Electron prend en charge Linux x64
  et ARM64. Les paquets Snap ciblent x64 ; les paquets Debian ciblent x64 et ARM64.

[Téléchargements de la version](https://github.com/matt123p/TinyCADv4/releases/tag/v4.0.9)
· [Modifications du code source](https://github.com/matt123p/TinyCADv4/compare/v4.0.8...v4.0.9)

## v4.0.8 — 3 mai 2026
{: #v408--3-may-2026}

- Correction de la rotation des symboles d’alimentation lors de l’enregistrement et de la réouverture d’un dessin.
- Conservation des types de réseau des fils lors de l’enregistrement et du chargement, pour garder les couleurs des fils cohérentes.

[Téléchargements de la version](https://github.com/matt123p/TinyCADv4/releases/tag/v4.0.8)
· [Modifications du code source](https://github.com/matt123p/TinyCADv4/compare/v4.0.7...v4.0.8)

## v4.0.7 — 13 avril 2026
{: #v407--13-april-2026}

- Correction de l’impression dans l’application de bureau.
- Amélioration du comportement du zoom par pincement pour éviter un zoom incontrôlé.
- Ajout du rendu côté serveur des symboles de bibliothèque.
- Automatisation de l’étiquetage des versions de production et de la création des versions GitHub.

[Téléchargements de la version](https://github.com/matt123p/TinyCADv4/releases/tag/v4.0.7)
· [Modifications du code source](https://github.com/matt123p/TinyCADv4/compare/4.0.6...v4.0.7)

## v4.0.6 — 29 mars 2026
{: #v406--29-march-2026}

Cette version comprend les modifications de développement effectuées sous la version 4.0.5 ; il n’existe pas d’étiquette 4.0.5 distincte ni de version GitHub publiée.

### Ajouts
{: #added-2}

- Routage automatique des fils.
- Remplacer le symbole pour changer un composant existant et lui substituer un autre symbole de bibliothèque.
- Défilement automatique pendant le glissement à proximité du bord du dessin.
- Sélection d’un fil entier par double-clic et sélection au-delà des jonctions et des embranchements par triple-clic.
- Option permettant de désactiver l’indicateur de connexion des étiquettes.

### Corrections et améliorations
{: #fixed-and-improved}

- Les dossiers de bibliothèque sont ouverts par défaut et se développent lors d’une recherche.
- Amélioration de la modification du texte, des raccourcis du presse-papiers, des touches de navigation et des raccourcis clavier lorsque le dessin a le focus.
- Correction de la sélection par Ctrl-clic, du déplacement de plusieurs objets sélectionnés et des commandes de réglage par flèches.
- Les rectangles de dessin et de sélection peuvent être tracés dans les deux sens.
- Correction de la fermeture sur macOS et réduction du chargement en double des bibliothèques sur macOS.
- Correction du positionnement des étiquettes, de la traduction du sélecteur de couleurs et du traitement en arrière-plan des listes de connexions.
- Correction des noms de compilation de l’installateur Windows et d’AppX.

[Téléchargements de la version](https://github.com/matt123p/TinyCADv4/releases/tag/4.0.6)
· [Modifications du code source](https://github.com/matt123p/TinyCADv4/compare/4.0.4...4.0.6)

## v4.0.4 — étiquette source, 19 mars 2026
{: #v404--source-tag-19-march-2026}

- Ajout de [dossiers de bibliothèque](../Library-Folders/) pour organiser les bibliothèques de symboles.
- Ajout de la traduction de l’interface en néerlandais.
- Ajout des artefacts de compilation du navigateur et du déploiement sur GitHub Pages.
- Correction de l’empaquetage Snap.

[Modifications du code source](https://github.com/matt123p/TinyCADv4/compare/4.0.3...4.0.4)

## v4.0.3 — étiquette source, 15 mars 2026
{: #v403--source-tag-15-march-2026}

- Adaptation de la gestion du démarrage sur macOS pour résoudre un problème au lancement.

L’étiquette source est 4.0.3, bien que les métadonnées du paquet indiquent toujours 4.0.2.

[Modifications du code source](https://github.com/matt123p/TinyCADv4/compare/4.0.2...4.0.3)

## v4.0.2 — 14 mars 2026
{: #v402--14-march-2026}

- Correction de la boîte de dialogue de fermeture signalant des modifications non enregistrées sous Linux.
- Ajout de paquets Debian x64 en complément des compilations ARM existantes.
- Mise à jour des outils de compilation et de la configuration de l’empaquetage.

[Téléchargements de la version](https://github.com/matt123p/TinyCADv4/releases/tag/4.0.2)
· [Modifications du code source](https://github.com/matt123p/TinyCADv4/compare/4.0.1...4.0.2)

## v4.0.1 — première étiquette source, 13 mars 2026
{: #v401--initial-source-tag-13-march-2026}

Le premier instantané source contient déjà la réécriture de TinyCAD pour une utilisation dans le navigateur et sur ordinateur de bureau, avec l’édition de schémas, les bibliothèques de symboles, la prise en charge des fichiers `.dsn` et `.tclib` existants et les flux de travail d’exportation. Le développement antérieur n’est pas consigné dans ce dépôt.

[Instantané source initial](https://github.com/matt123p/TinyCADv4/tree/4.0.1)

- Retour au [sommaire de la v4](../CONTENTS/)
