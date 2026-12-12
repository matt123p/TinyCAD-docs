---
layout: default
---
# Réorganiser automatiquement un circuit
{: #tidy-up-a-circuit-automatically}

La **Disposition automatique (Auto-layout)** réorganise un schéma existant en ajustant la position des composants, les fils et les étiquettes. Utilisez-la pour rendre un circuit encombré plus facile à lire, réduire les coudes inutiles ou améliorer l'espacement des références et des valeurs.

Elle fonctionne sur la **feuille de schéma active**, dans le navigateur comme dans l'application de bureau. Elle préserve les connexions électriques existantes ; elle ne déduit pas les connexions que vous vouliez dessiner et ne crée pas un circuit à partir de rien.

## Ouvrir la disposition automatique
{: #open-auto-layout}

Dans les deux produits, choisissez **Disposition automatique (Auto-layout)** dans la barre d'outils, juste à côté de **Simulation**. Dans Desktop, vous pouvez également choisir **Tools → Auto-layout**.

Sélectionnez d'abord une feuille de schéma. L'outil n'est pas disponible lorsque vous modifiez une bibliothèque ou consultez une feuille Simulation.

## Choisir les éléments à réorganiser
{: #choose-what-to-tidy}

Le paramètre **Appliquer à (Apply to)** de la boîte de dialogue propose :

- **Feuille entière (Whole sheet)** — réorganiser les éléments de circuit pris en charge sur la feuille active.
- **Éléments sélectionnés (Selected Items)** — réorganiser uniquement les éléments de circuit sélectionnés, en maintenant fixes les éléments situés hors de la sélection et en préservant les connexions à sa limite.

Pour travailler sur une petite zone, sélectionnez ses composants ainsi que les fils et les étiquettes que vous souhaitez ajuster avant d'ouvrir la boîte de dialogue. « Éléments sélectionnés » est l'option par défaut lorsque la sélection contient un élément de circuit pris en charge. Cette option est désactivée si la sélection ne contient que des objets non pris en charge, tels que des cadres de note ou des formes de dessin, ou si rien n'est sélectionné.

Une sélection peut inclure des symboles, des fils, des étiquettes de réseau, des symboles d'alimentation, des marqueurs de non-connexion et des jonctions. Un composant situé hors de la sélection ne se déplace pas simplement parce qu'il est connecté à un composant sélectionné.

## Choisir l'intensité
{: #choose-the-strength}

L'**Intensité (Strength)** détermine dans quelle mesure la position des composants peut changer :

| Intensité | Éléments pouvant changer |
| --- | --- |
| **Faible (Low)** | Maintient fixes les composants de grande taille ; les composants plus petits, les fils et les étiquettes peuvent tout de même se déplacer. |
| **Moyenne (Medium)** | Permet de déplacer jusqu'à deux composants de grande taille, ainsi que des composants plus petits, des fils et des étiquettes. C'est l'option par défaut. |
| **Élevée (High)** | Permet de déplacer tous les composants admissibles, ainsi que les fils et les étiquettes. |

Commencez par Faible si vous souhaitez préserver l'agencement principal. Utilisez Moyenne ou Élevée lorsque le circuit a besoin de plus d'espace pour être réorganisé. Faible ne signifie pas « étiquettes uniquement » : cette option peut aussi modifier la position des petits composants et le cheminement des fils.

La taille « grande » est déterminée par la géométrie du symbole et le nombre de broches, et non par son importance électrique. Modifier l'intensité ne fait pas pivoter ni redimensionner les composants, ne les remplace pas et ne modifie pas leurs références, leurs valeurs ni leurs paramètres de modèle.

## Lancer l'opération et examiner le résultat
{: #run-and-review-the-result}

1. Ouvrez un dessin, ou une copie modifiable d'un [exemple fourni](../Bundled-Examples/).
2. Sélectionnez la zone à réorganiser si vous souhaitez limiter l'opération.
3. Ouvrez **Disposition automatique (Auto-layout)**, choisissez **Appliquer à (Apply to)** et **Intensité (Strength)**, puis choisissez **Appliquer (Apply)**.
4. Patientez pendant l'affichage de **Réorganisation de la disposition… (Arranging layout…)**. Si l'opération réussit, le résultat est appliqué immédiatement et la boîte de dialogue se ferme.
5. Examinez le résultat. Utilisez **Annuler (Undo)** pour rétablir l'agencement d'origine en une seule étape, si vous le préférez.

[Téléchargez la chaîne de résistances désordonnée](/v4/examples/Resistor-chain.dsn) pour essayer les mêmes étapes. Choisissez **Feuille entière (Whole sheet)** et **Élevée (High)**. Comparez les paires de broches dans le panneau Netlist avant et après la réorganisation des fils.

{% include video-player.html src="/v4/videos/tasks/auto-layout.mp4" poster="/v4/videos/tasks/auto-layout.jpg" width=1280 height=880 caption="Raccourcissez les détours des fils entre les six résistances. Utilisez Annuler et Rétablir pour comparer le routage au même niveau de zoom." %}

**Annuler (Cancel)** interrompt le calcul et ferme la boîte de dialogue sans appliquer les modifications. Si la feuille change pendant l'exécution de l'outil, le résultat est écarté ; relancez l'opération pour la feuille active.

**Aucune amélioration de la disposition n'a été trouvée (No layout improvements were found)** signifie que l'outil n'a trouvé aucune modification acceptable dans le périmètre et avec l'intensité choisis. Le dessin reste inchangé. Vous pouvez fermer la boîte de dialogue, sélectionner une autre zone, essayer une autre intensité ou effectuer un ajustement manuel.

## Améliorations apportées par l'outil
{: #what-the-tool-improves}

La disposition automatique cherche plusieurs types d'améliorations :

- Des positions plus lisibles pour les textes de référence et de valeur des composants, en gardant les champs regroupés et à l'écart des éléments graphiques, des fils et des autres textes à proximité.
- De meilleures positions pour les étiquettes de réseau simples le long des fils auxquels elles sont associées, avec un alignement des étiquettes liées lorsque cela est possible.
- Des chemins de fils orthogonaux plus simples, moins de détours inutiles et des sorties plus dégagées des broches des composants.
- Un placement plus compact des composants connectés et un espacement régulier des composants répétés.
- Des parcours parallèles ordonnés pour les fils associés, lorsque leurs connexions et l'espace disponible le permettent.

L'outil ne réorganise pas les cadres de note, les bus, les indicateurs de port de forme particulière, les éléments graphiques des bibliothèques ni les éléments de mise en page. Certains symboles denses ou inhabituels nécessitent encore une intervention manuelle. Un fil plus long peut être préférable s'il laisse de la place à une étiquette ou permet de mieux dégager une connexion.

## Vérifier les connexions avant la réorganisation
{: #check-connections-before-tidying}

La disposition automatique prend la **connectivité existante du dessin comme point de départ**. Avant d'accepter des modifications, elle vérifie à la fois l'appartenance aux réseaux électriques et les connexions physiques des fils. Les étiquettes de réseau nommées ne peuvent pas masquer un fil physiquement interrompu lors de ces vérifications.

Un fil qui passe par l'extrémité d'un autre fil ou par une prise peut établir une connexion électrique, même en l'absence de point de jonction visible. Si ce contact est accidentel, corrigez-le avant de lancer la disposition automatique : l'outil ne peut pas déterminer qu'une connexion existante résulte d'une erreur de dessin. Il ne déplace pas les jonctions ambiguës pour réunir des réseaux auparavant séparés.

Après la réorganisation, examinez les dérivations, les connexions aux broches et les parcours autour des prises inutilisées. Utilisez la [Vérification des règles de conception](../Design-Rules-Check/) le cas échéant et comparez le circuit aux connexions prévues. Si un dessin de simulation est marqué comme modifié, [relancez la simulation](../Simulation/) avant de considérer les anciens résultats comme des mesures du dessin actuel.

## Disposition automatique ou fil point à point ?
{: #auto-layout-or-point-to-point-wire}

Utilisez la **Disposition automatique (Auto-layout)** pour réorganiser la géométrie déjà présente dans le schéma. Utilisez le [Fil point à point (Point-to-Point Wire)](../Wires/#auto-routing) lorsque vous souhaitez créer une nouvelle connexion routée entre deux extrémités. L'[outil Fil (Wire)](../Wires/#placing-wires) standard vous permet de choisir vous-même les différents angles.

Voir aussi [Aligner sur la grille (Snap to Grid)](../Snap-to-Grid/), [Étiquettes (Labels)](../Labels/) et [Taille de page (Page Size)](../Page-Size/).
