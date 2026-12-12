---
layout: default
---
# Choisir une bibliothèque de symboles
{: #choose-a-symbol-library}

## Qu’est-ce qu’une bibliothèque de symboles ?
{: #what-is-a-symbol-library}

En conception de circuits, une **bibliothèque de symboles** est un ensemble de symboles de schéma stockés dans un même fichier. Chaque symbole représente un composant électronique, comme une résistance, un condensateur, un circuit intégré, un connecteur, un transistor ou toute autre pièce, sous la forme d’un graphique normalisé avec des points de connexion électrique définis.

Les bibliothèques de symboles TinyCAD utilisent le format de fichier `.tclib`. Un seul fichier de bibliothèque peut contenir des dizaines ou des centaines de symboles apparentés, généralement regroupés par catégorie ou par fonction. Vous pouvez, par exemple, avoir une bibliothèque pour les composants passifs, une autre pour les circuits intégrés logiques et une autre pour les connecteurs.

## À quoi servent les bibliothèques de symboles ?
{: #what-are-symbol-libraries-used-for}

Les bibliothèques de symboles remplissent plusieurs fonctions essentielles dans la saisie de schémas :

- **Réutilisation dans différents projets.** Une fois défini dans une bibliothèque, un symbole peut être placé dans n’importe quel schéma sans avoir à le recréer. Cela fait gagner du temps et garantit la cohérence entre les projets.
- **Représentation normalisée.** Les bibliothèques imposent un style visuel et une configuration des broches communs à chaque composant. Chaque exemplaire d’un temporisateur 555 ou d’un amplificateur opérationnel a la même apparence et les mêmes définitions de broches, ce qui réduit les risques d’interprétation erronée.
- **Exactitude électrique.** Chaque symbole contient des informations sur les broches — noms, numéros et types électriques (entrée, sortie, alimentation, passif, etc.). Ces données alimentent les processus en aval, tels que la génération de listes de connexions, les vérifications des règles de conception et l’exportation vers des outils de conception de circuits imprimés.
- **Organisation.** Le regroupement des symboles dans des bibliothèques par fonction, fabricant ou projet facilite la recherche de la pièce appropriée. TinyCAD vous permet de ne charger que les bibliothèques nécessaires à un projet donné.
- **Partage et collaboration.** Les fichiers de bibliothèque peuvent être partagés entre membres d’une équipe ou téléchargés depuis la communauté, afin que tous utilisent les mêmes définitions de symboles vérifiées.

## Bibliothèques intégrées et personnalisées
{: #built-in-and-custom-libraries}

TinyCAD est fourni avec des [bibliothèques intégrées](../Bundled-Libraries/) pour les plans d’équipement et les circuits électroniques modélisés. Sélectionnez **Standard** dans le sélecteur de gauche, puis choisissez une collection dans **Choisir une bibliothèque standard**. Aucune importation distincte de bibliothèque n’est nécessaire. Pour les pièces qui ne sont pas incluses, vous pouvez :

- Créer vos propres [bibliothèques de symboles personnalisées](../Custom-symbol-libraries/)
- [Importer des symboles depuis des bibliothèques KiCad](../Importing-Symbols-from-KiCAD/)
- Télécharger des bibliothèques supplémentaires depuis le site TinyCAD.net

## Choisir une source
{: #choose-a-source}

| Si vous avez… | Où chercher |
| --- | --- |
| Une pièce courante ou une famille de composants | Choisissez **Standard** et [sélectionnez une collection fournie](../Bundled-Libraries/). |
| Une référence précise | Choisissez **En ligne** et faites une recherche sur TinyCAD.net. Vérifiez l’aperçu et l’empreinte avant de la placer. |
| Votre propre fichier .tclib | [Ajoutez la bibliothèque](../Custom-symbol-libraries/), puis sélectionnez **Mes bibliothèques**. |
| Une bibliothèque KiCad | [Importez ses symboles](../Importing-Symbols-from-KiCAD/). |

[Recherchez, prévisualisez et placez un composant](../Symbols/) après avoir choisi une source. Son placement ne modifie pas la définition de la bibliothèque.

## Redimensionner le panneau des bibliothèques
{: #resizing-the-library-panel}

Faites glisser le bord droit du panneau des bibliothèques pour l’élargir ou le rétrécir. Un panneau plus large
facilite la lecture des noms et descriptions longs des symboles. TinyCAD mémorise la largeur
sur cet appareil lorsque le stockage local est disponible.

## Trier les symboles
{: #sorting-symbols}

Dans **Mes bibliothèques**, utilisez le bouton de tri situé à côté des commandes de bibliothèque pour passer
successivement de **l’ordre des bibliothèques** à **A à Z**, puis à **Z à A**. L’infobulle du bouton indique le mode actuel.
Le tri s’applique aux symboles des bibliothèques et aux résultats de recherche, y compris
aux résultats en ligne ; il ne réorganise pas les fichiers ni les dossiers de vos bibliothèques. TinyCAD
mémorise le mode de tri sur cet appareil lorsque le stockage local est disponible.

Les sélecteurs des versions navigateur et Desktop proposent les onglets **Standard**, **En ligne** et **Mes bibliothèques**. La source et le choix de bibliothèque standard sont mémorisés sur cet appareil.

Pour gérer de grandes collections dans Desktop, [regroupez les bibliothèques dans des dossiers](../Library-Folders/). Pour modifier une définition afin de la réutiliser, [modifiez le symbole](../Editing-a-Symbol/).
