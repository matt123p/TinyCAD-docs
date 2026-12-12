---
layout: default
---
# Importer des symboles depuis KiCad
{: #import-symbols-from-kicad}

L’importation de symboles depuis une bibliothèque de symboles KiCad est une nouvelle fonctionnalité de TinyCAD v4.

## Contexte de KiCad
{: #kicad-background}

[KiCad](https://www.kicad.org/) est une suite logicielle de conception électronique open source populaire. Son éditeur de symboles stocke les symboles schématiques dans des fichiers de bibliothèque de symboles. Dans les versions actuelles de KiCad, ces bibliothèques de symboles utilisent généralement le format moderne `.kicad_sym` fondé sur les expressions S.

## Ce que TinyCAD peut importer
{: #what-tinycad-can-import}

TinyCAD importe actuellement les symboles depuis :

- des fichiers `.kicad_sym`

Le fichier doit être un fichier de bibliothèque de symboles KiCad dont l’élément racine est `kicad_symbol_lib`. En pratique, cela signifie :

- Pris en charge : bibliothèques de symboles KiCad modernes enregistrées au format `.kicad_sym`
- Non pris en charge : anciennes bibliothèques de symboles KiCad `.lib`
- Non pris en charge : empreintes KiCad, fichiers PCB, projets, schémas ou autres fichiers ne contenant pas de symboles

## Emplacement de la commande dans l’interface
{: #where-the-command-is-in-the-ui}

La commande d’importation s’appelle **Importer des symboles KiCad (Import KiCad Symbols)**.

Selon la manière dont vous utilisez TinyCAD, vous la trouverez à l’un des emplacements suivants :

- Application de bureau (Electron) : **Fichier > Importer > Symboles KiCad...**
- Mode navigateur/système de fichiers : menu **Fichier** de la barre d’outils, puis **Importer des symboles KiCad**

Sélectionnez une bibliothèque `.kicad_sym` et tous les fichiers SPICE associés dont elle a besoin. TinyCAD lit la bibliothèque et affiche la boîte de dialogue d’importation pour le dessin actuel ou l’éditeur de bibliothèques.

## Deux modes d’importation
{: #two-import-modes}

Le fonctionnement de l’importation varie selon que vous modifiez une conception ou une bibliothèque.

### Importer dans une conception
{: #import-into-a-design}

Utilisez cette méthode si vous souhaitez placer un symbole KiCad dans le schéma actuel sans l’enregistrer d’abord dans une bibliothèque TinyCAD.

Déroulement :

- TinyCAD ouvre une boîte de dialogue **Importer un symbole (Import Symbol)**.
- Vous pouvez choisir un symbole dans le fichier `.kicad_sym` sélectionné.
- Lorsque vous cliquez sur **Insérer**, TinyCAD insère ce symbole directement dans le dessin actuel.
- Le symbole est inséré à la position actuelle de la souris.
- Cette opération n’ajoute **pas** le symbole à l’une de vos bibliothèques `.tclib` externes.

C’est la méthode la plus rapide si vous n’avez besoin d’un symbole que pour la conception actuelle.

### Importer dans une bibliothèque
{: #import-into-a-library}

Utilisez cette méthode si vous souhaitez conserver les symboles KiCad importés en tant que symboles réutilisables dans une bibliothèque TinyCAD.

Déroulement :

- Vous devez d’abord ouvrir une bibliothèque TinyCAD en vue de la modifier.
- TinyCAD ouvre une boîte de dialogue **Importer des symboles KiCad (Import KiCad Symbols)**.
- Tous les symboles importés sont présélectionnés.
- Vous pouvez cocher ou décocher des symboles, ou utiliser **Tout sélectionner (Select all)**.
- En cliquant sur **Importer la sélection (Import selected)**, vous fusionnez ces symboles avec la bibliothèque TinyCAD actuelle.
- TinyCAD ouvre automatiquement le dernier symbole importé dans l’éditeur de bibliothèques.
- Enregistrez ensuite la bibliothèque comme d’habitude.

C’est la méthode à privilégier si vous souhaitez réutiliser les symboles importés dans plusieurs dessins.

## Étapes : importer dans une conception
{: #step-by-step-import-into-a-design}

1. Ouvrez le schéma sur lequel vous souhaitez travailler.
2. Lancez **Importer des symboles KiCad** depuis le menu Fichier.
3. Choisissez un fichier KiCad `.kicad_sym`.
4. Dans la boîte de dialogue **Importer un symbole**, cliquez sur le symbole souhaité.
5. Consultez la petite ligne de métadonnées affichée pour chaque symbole :
   - le préfixe de référence, par exemple `U?`
   - le nombre de parties pour les symboles à plusieurs unités
6. Cliquez sur **Insérer**.
7. Le symbole est placé dans le dessin actuel à la position actuelle de la souris.
8. Après l’importation, ajustez le texte, la visibilité des broches ou les éléments graphiques si nécessaire.

## Étapes : importer dans une bibliothèque
{: #step-by-step-import-into-a-library}

1. Ouvrez ou créez une bibliothèque TinyCAD à modifier.
2. Dans l’application de bureau, vous pouvez notamment procéder ainsi :
   - ouvrez le panneau **Bibliothèques**
   - utilisez **Ajouter** pour charger une bibliothèque existante, ou **Nouveau** pour en créer une
   - ouvrez cette bibliothèque en mode édition
3. Lancez **Importer des symboles KiCad**.
4. Choisissez un fichier KiCad `.kicad_sym`.
5. Dans la boîte de dialogue **Importer des symboles KiCad**, laissez tous les symboles sélectionnés ou décochez ceux dont vous ne voulez pas.
6. Cliquez sur **Importer la sélection**.
7. Examinez les symboles importés dans l’éditeur de bibliothèques.
8. Enregistrez la bibliothèque.

## Importer des modèles SPICE avec les symboles
{: #import-spice-models-with-symbols}

TinyCAD lit les modèles SPICE pris en charge intégrés à une bibliothèque de symboles KiCad moderne. Pour les modèles stockés séparément, sélectionnez les fichiers de modèle en même temps que le fichier `.kicad_sym` dans le sélecteur de fichiers. Incluez également tous les fichiers de modèle référencés par `.include`.

Si une définition SPICE n’a pas pu être importée, la boîte de dialogue affiche **Modèle SPICE ignoré (SPICE model skipped)** avec la raison. Vous pouvez tout de même importer le dessin et les propriétés du symbole. Ouvrez les paramètres **SPICE → Personnalisé (Custom)** du symbole importé pour examiner le modèle d’instance et tout texte de modèle dans **Prologue**. TinyCAD utilise les affectations de broches et les substitutions de paramètres de KiCad pour construire la définition.

Les entrées prises en charge comprennent les symboles à une seule unité avec des cartes de modèle ou des sous-circuits ordinaires, les résistances, condensateurs et inductances idéaux, ainsi que les sources de tension ou de courant continu. Pour une définition SPICE KiCad héritée, ouvrez-la et enregistrez-la d’abord dans une version récente de KiCad. Si vous avez besoin d’un autre modèle, utilisez le [sélecteur de modèles fourni](../Bundled-SPICE-Models/).

## Fonctionnalités de symboles prises en charge
{: #supported-symbol-features}

TinyCAD importe actuellement les fonctionnalités de symboles KiCad suivantes :

- Noms des symboles, préfixes de référence et descriptions
- Propriétés de symbole supplémentaires en tant qu’attributs TinyCAD
- État masqué ou visible des champs courants tels que Valeur et Référence
- Broches, y compris leurs noms, numéros, longueurs, types électriques et plusieurs formes
- Symboles à plusieurs unités
- Symboles hérités utilisant le mécanisme `extends` de KiCad
- Variantes de style De Morgan, importées comme symboles distincts dont le nom est complété par ` (De Morgan)`
- Éléments graphiques de base utilisés dans le corps des symboles :
  - rectangles
  - cercles
  - polylignes
  - arcs
  - courbes de Bézier
  - texte
- Styles de trait de base et états de remplissage lorsqu’ils ont un équivalent dans TinyCAD

## Éléments qui ne fonctionneront pas ou pourraient différer
{: #what-will-not-work-or-may-not-match-exactly}

L’importateur est utile, mais il ne s’agit pas d’un moteur complet de conversion de KiCad vers TinyCAD. Voici les principales limites de l’implémentation actuelle.

### Limites liées au format de fichier
{: #file-format-limits}

- Seuls les fichiers `.kicad_sym` sont acceptés.
- Si le fichier est vide, mal formé ou n’est pas une bibliothèque de symboles KiCad, l’importation échoue.

### Limites liées aux éléments graphiques et à la mise en page
{: #graphics-and-layout-limits}

- Seuls les éléments graphiques répertoriés ci-dessus sont importés.
- Tout contenu de symbole KiCad en dehors de ces éléments pris en charge est ignoré.
- Les symboles de bibliothèque importés sont repositionnés de façon à tenir sur la page TinyCAD avec une marge et à rester alignés autant que possible sur la grille de TinyCAD.
- Certaines formes peuvent présenter de légères différences, car KiCad et TinyCAD utilisent des modèles de dessin internes différents.
- Les arcs KiCad sont approximés par des points de courbe TinyCAD.

### Limites liées au texte et au style
{: #text-and-styling-limits}

- La famille de polices n’est pas conservée ; le texte importé utilise les paramètres de police de TinyCAD.
- Les détails précis de mise en page du texte, tels que l’alignement, ne sont pas entièrement conservés.
- La rotation du texte est ramenée au modèle d’orientation plus simple de TinyCAD, au lieu de préserver tous les angles possibles.
- La couleur du texte des broches n’est pas conservée.

### Différences de comportement des symboles
{: #symbol-behavior-differences}

- L’importation dans une conception insère le symbole dans le dessin actuel uniquement. Elle ne crée ni ne met à jour d’entrée de bibliothèque `.tclib` réutilisable.
- L’importation dans une bibliothèque crée des entrées de bibliothèque TinyCAD réutilisables, mais vous devez ensuite enregistrer la bibliothèque.
- Si les noms des symboles importés entrent en conflit avec des noms existants dans la bibliothèque de destination, TinyCAD renomme automatiquement les nouvelles entrées en ajoutant un suffixe numérique.
- Si un symbole KiCad comporte une variante De Morgan, TinyCAD l’importe comme entrée de symbole distincte plutôt que comme option de style dynamique.

## Conseils pratiques
{: #practical-advice}

- Si vous n’avez besoin d’un symbole qu’une seule fois, importez-le dans la conception.
- Si vous prévoyez de réutiliser le symbole, importez-le dans une bibliothèque.
- Commencez par une petite bibliothèque `.kicad_sym` pour vérifier le rendu des traits, du texte et de la position des broches dans TinyCAD.
- Après l’importation, vérifiez soigneusement les composants à plusieurs unités et les variantes De Morgan.
- Si un symbole ne s’affiche pas correctement, ouvrez-le dans l’éditeur de bibliothèques TinyCAD et corrigez manuellement la position du texte, les traits ou les attributs.

## Résumé
{: #summary}

L’importation KiCad de TinyCAD permet principalement d’intégrer rapidement des bibliothèques de symboles KiCad modernes dans TinyCAD, en particulier les symboles schématiques standard constitués de broches, de texte et d’éléments graphiques simples. Elle fonctionne au mieux avec les fichiers `.kicad_sym` et s’avère particulièrement pratique si vous souhaitez :

- insérer directement un symbole dans le dessin actuel, ou
- migrer des symboles KiCad sélectionnés vers une bibliothèque TinyCAD afin de les réutiliser

Pour les cas plus avancés, prévoyez une brève retouche manuelle après l’importation.

## Pages associées
{: #related-pages}

- [Modifier un symbole](../Editing-a-Symbol/)
- [Utiliser les bibliothèques de symboles](../Using-Symbol-Libraries/)
