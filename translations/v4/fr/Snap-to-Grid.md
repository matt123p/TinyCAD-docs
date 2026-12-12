---
layout: default
---
# Utiliser la grille et l’aimantation
{: #use-the-grid-and-snapping}

L’aimantation à la grille (Snap to Grid) fait coïncider la position de la souris avec le point de grille le plus proche lorsque vous dessinez ou placez des éléments. Les symboles et les fils restent ainsi alignés, et les connexions aboutissent exactement aux points de connexion valides.

## Pourquoi c’est important
{: #why-it-matters}

- Assure la connexion des extrémités des fils aux broches des symboles : si vous n’utilisez pas l’aimantation à la grille, vous risquez que les fils ne soient pas connectés aux broches.
- Évite les désalignements visuels qui peuvent sembler corrects, mais qui ne sont pas connectés électriquement dans TinyCAD.

Pour les travaux habituels sur les schémas, l’aimantation à la grille doit rester activée.

## Afficher la grille et activer l’aimantation
{: #showing-the-grid-and-enabling-snapping}

Ouvrez le menu de la barre d’outils **Settings**, puis choisissez **Settings** pour modifier ces options indépendantes :

- **Show the grid** contrôle l’affichage des points de la grille. Le désactiver ne désactive pas l’aimantation.
- **Snap to grid** contrôle l’alignement lors du placement et du déplacement des objets. Le désactiver ne masque pas la grille.

Les points de la grille peuvent être masqués lorsque le zoom est trop faible pour les afficher clairement.

![Boîte de dialogue Settings avec les cases à cocher distinctes Show the grid et Snap to grid.](../Images/grid-settings.png)

Lorsque des objets sont sélectionnés, les touches fléchées les déplacent d’un espacement de grille lorsque l’aimantation est activée. Si elle est désactivée, ils se déplacent par petits incréments sans être ramenés sur la grille. Maintenez **Ctrl** enfoncée pour effectuer de petits déplacements, quel que soit le réglage de l’aimantation. Si rien n’est sélectionné, les touches fléchées font défiler la vue.

## Espacement de la grille
{: #grid-spacing}

TinyCAD prend en charge 3 modes d’espacement de la grille :

- **Espacement normal de la grille** : idéal pour la plupart des modifications de schémas.
- **Espacement fin de la grille** : densité de points plus élevée (deux fois plus de points), utile pour les annotations et le dessin de symboles.
- **Espacement personnalisé de la grille** : valeur d’espacement personnalisée saisie dans la boîte de dialogue des paramètres, en mm ou en pouces selon les unités actuelles.

Il est recommandé d’utiliser la **grille fine** pour tous les dessins.

Essayez de [connecter deux broches](../Wires/). Si un fil semble simplement connecté, [inspectez ses extrémités](../Connection-problems/).
