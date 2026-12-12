---
layout: default
---
# Exporter SPICE et personnaliser les modèles
{: #export-spice-and-customise-models}

TinyCAD prend en charge à la fois la [simulation ngspice intégrée](../Simulation/) et l’exportation de listes de connexions SPICE vers un simulateur externe. Les deux reposent sur les modèles SPICE et le mappage des broches du composant. L’apparence d’un symbole ne décrit pas à elle seule son comportement électrique.

Pour choisir un modèle déjà inclus dans TinyCAD, commencez par [Modèles SPICE intégrés](../Bundled-SPICE-Models/).

<aside class="manual-ai-callout" markdown="1">

**Assistant IA · TinyCAD Desktop**

**Vérifier un modèle avant l’exportation**

Demandez à l’assistant de trouver un modèle SPICE approprié et de comparer l’ordre de ses bornes à celui des broches du symbole. Vérifiez chaque mappage proposé et signalez toute hypothèse avant l’exportation.

**L’IA peut se tromper. Ne vous fiez pas à l’IA pour la conception de circuits critiques.**
{: .manual-ai-warning}

[Connecter l’assistant IA](../AI-Setup/)
[Trouver et vérifier un modèle SPICE](../AI-Tasks/#find-or-attach-a-spice-model)

</aside>

## Modèles, gabarits et ordre des broches
{: #models-templates-and-pin-order}

Une résistance peut utiliser un élément SPICE natif. Un transistor peut nécessiter un `.model` ; un dispositif plus complexe peut utiliser un `.subckt`. Les paramètres SPICE d’un symbole placé relient ses numéros de broches physiques aux bornes attendues par le modèle. Examinez l’onglet **SPICE** des propriétés du symbole ; les attributs d’instance peuvent remplacer les valeurs par défaut du symbole.

Les gabarits utilisent :

- **`%(pin)`** pour le réseau connecté à la broche TinyCAD spécifiée par son numéro.
- **`$(attribute)`** pour un attribut du composant.
- **`refnum`** comme suffixe de référence traité spécialement, afin de préserver le préfixe du dispositif SPICE du gabarit.

Par exemple, un gabarit de résistance peut être :

```text
R$(refnum) %(1) %(2) $(Value)
```

Pour la référence R3, les réseaux 7 et 9, et la valeur `10k`, il produit :

```spice
R3 7 9 10k
```

L’attribut sous-jacent du gabarit de modèle est **`$$SPICE`** ; le texte de prologue est **`$$SPICE_PROLOG`**. Un gabarit peut réordonner les broches : ne supposez pas que la broche 1 du schéma correspond à la première borne SPICE. Un élément BJT attend **collecteur, base, émetteur**. Si un symbole numérote la base 1, l’émetteur 2 et le collecteur 3, le gabarit doit substituer `%(3) %(1) %(2)` dans cet ordre. Un sous-circuit utilise l’ordre déclaré sur sa ligne `.subckt`, qui peut différer de celui d’un boîtier de composant.

Examinez ensemble le symbole réel et le modèle. Les broches d’alimentation, les broches cachées, les variantes de transistors et les modèles d’amplificateurs opérationnels sont des sources fréquentes d’incompatibilités. Un modèle comportemental générique de type 741 n’est pas un macro-modèle 741 complet qualifié par le fabricant.

## Utiliser un modèle dans la simulation intégrée
{: #use-a-model-in-integrated-simulation}

1. Commencez par un [modèle intégré](../Bundled-SPICE-Models/) ou ajoutez un gabarit Custom approprié à votre symbole. Vérifiez que le mappage des broches correspond à l’ordre des bornes du modèle.
2. TinyCAD résout automatiquement les modèles intégrés liés. Si un modèle Custom nécessite un texte externe, utilisez **Setup → SPICE models** pour le joindre sous un nom de fichier logique tel que `part.lib`, `part.cir` ou `part.mod`.
3. Résolvez les dépendances `.include` et `.lib` au moyen de ces pièces jointes. Enregistrez le dessin pour conserver les définitions nécessaires avec celui-ci.
4. Connectez la masse **0**, définissez l’analyse dans **Setup**, puis lancez la simulation et examinez les diagnostics.

Le moteur géré ne récupère pas de modèle depuis un site Web et ne lit pas un chemin absolu arbitraire sur votre ordinateur. Fournissez explicitement les dépendances. Il n’exécute pas non plus de commandes shell arbitraires, de scripts `.control`, de fichiers de démarrage, de modules natifs fournis de l’extérieur ni de dépendances de dispositifs fondées sur des fichiers. Un modèle de fabricant utilisant une syntaxe propre à un simulateur peut nécessiter une adaptation ; « compatible SPICE » ne garantit pas des dialectes identiques.

La feuille Simulation intégrée de TinyCAD gère les commandes d’analyse et le `.end` final. **Un ancien symbole RUN n’est pas nécessaire.** Transférez les anciens paramètres d’analyse dans Setup et supprimez l’ancien symbole RUN lorsque vous adaptez un dessin destiné à l’exportation. Supprimez les instructions d’analyse et `.end` des attributs des composants restants ; ces commandes sont rejetées dans le chemin intégré des gabarits de composants.

Vérifiez la licence d’un modèle de fabricant avant de le redistribuer. Examinez l’ordre des broches documenté, les unités, les hypothèses du modèle et le simulateur pris en charge. Conservez la documentation du fabricant avec vos notes de modélisation.

## Examiner et exporter une liste de connexions SPICE
{: #inspect-and-export-a-spice-netlist}

Une liste de connexions est une description textuelle des dispositifs et des nœuds qui les relient. La masse porte le nom `0`. Un contenu typique comprend les définitions des modèles et de la configuration, les lignes des composants, les directives d’analyse et un `.end` final. Voici quelques vérifications utiles :

- Chaque composant référence-t-il le modèle et la valeur attendus ?
- Les broches connectées partagent-elles les noms de réseau attendus ?
- Les réseaux d’alimentation et de retour sont-ils présents, y compris 0 ?
- L’ordre des bornes du semi-conducteur ou du sous-circuit est-il correct ?
- Toutes les définitions de modèle et tous les textes inclus sont-ils disponibles pour le moteur sélectionné ?

Pour la configuration intégrée, ouvrez **Simulation sheet → Diagnostics → Generate circuit text**, examinez le circuit développé, puis choisissez **Export circuit** pour enregistrer `simulation.cir`. Cela inclut l’analyse gérée et peut faire référence à des fichiers de modèle distincts avec `.include`. Un simulateur externe nécessite des copies de ces fichiers aux emplacements indiqués.

Pour l’exportation historique basée sur des gabarits, utilisez la commande distincte **Generate Spice NetList** dans le menu File du navigateur ou le menu Tools de Desktop. Elle est distincte de la boîte de dialogue PCB [Generate Netlist](../Generate-Netlist/). Fournissez toutes les dépendances externes utilisées par les gabarits Custom et vérifiez que les directives d’analyse et d’exécution conviennent au moteur externe. Vous pouvez également examiner directement un fichier `.cir` du tutoriel associé. **Ouvrez un dessin `.dzn` dans TinyCAD ; une liste de connexions `.cir` n’est pas un fichier de dessin TinyCAD.**

### Gabarits d’exportation hérités
{: #legacy-export-templates}

Le système de gabarits destiné à l’exportation prend en charge un corps de modèle par instance ainsi qu’un prologue et un épilogue par symbole. Les prologues et épilogues identiques sont dédupliqués. Les priorités vont de 0 à 9 : les prologues sont exécutés par ordre croissant ; les épilogues sont disposés avec la priorité 0 en dernier.

Les dessins plus anciens peuvent utiliser un symbole **RUN** sans broches dont le prologue et l’épilogue fournissent les directives d’analyse et de fin pour un circuit exporté. Il s’agit d’une convention d’exportation, et non d’une instruction d’ajouter RUN à une feuille Simulation intégrée. Examinez ces instructions avant d’exécuter le fichier exporté dans un simulateur distinct.

### Gabarits conditionnels
{: #conditional-templates}

Pour les gabarits Custom ou destinés à l’exportation, les formes conditionnelles prises en charge comprennent :

```text
?( defined(attribute), true text, false text )
?( not_defined(attribute), true text, false text )
?( empty(attribute), true text, false text )
?( not_empty(attribute), true text, false text )
?( connected(pin), true text, false text )
?( not_connected(pin), true text, false text )
```

Les conditions peuvent être imbriquées. Examinez le circuit développé au lieu de juger un gabarit complexe uniquement à partir de son texte source.

## Notation numérique et portabilité
{: #numerical-notation-and-portability}

Dans le texte SPICE, **`M` signifie milli**, tout comme `m` ; utilisez **`Meg`** pour méga. `1k`, `100n` et `10u` sont des valeurs courantes. Utilisez des paramètres de modèle et des références explicites au lieu de vous fier aux valeurs par défaut non spécifiées d’un simulateur.

La documentation de la ligne de commande ngspice externe décrit un environnement plus vaste que le moteur intégré de TinyCAD. Pour connaître la syntaxe complète des éléments, les modèles, les analyses et les remarques sur la compatibilité, consultez la [documentation officielle ngspice](https://ngspice.sourceforge.io/docs.html) et le [manuel d’utilisation](https://ngspice.sourceforge.io/docs/ngspice-manual.pdf). Poursuivez avec [la façon dont TinyCAD implémente SPICE](../SPICE-Tutorial-11/) pour une explication détaillée des moteurs, des symboles et des listes de connexions.

Pour la simulation intégrée, [préparez un dessin](../Prepare-simulation/). Pour envoyer une simulation à un autre utilisateur de TinyCAD, [enregistrez le fichier .dzn](../Simulation/#save-and-share-results).
