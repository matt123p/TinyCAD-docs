---
layout: default
---
# Créer et gérer des symboles
{: #creating-and-managing-symbols}

Pour modifier la valeur d’une seule résistance, [modifiez le composant placé](../Component-properties/). Pour réutiliser d’autres illustrations, broches ou attributs par défaut dans des dessins ultérieurs, modifiez une bibliothèque.

## Où trouver un symbole ?
{: #where-can-i-get-a-symbol}

- [Choisissez une bibliothèque](../Using-Symbol-Libraries/) ou [parcourez les collections fournies](../Bundled-Libraries/). Si vous trouvez le composant, [placez-le dans votre dessin](../Symbols/).
- Vous avez déjà un fichier ? [Ouvrez une bibliothèque TinyCAD](../Custom-symbol-libraries/) ou [importez un symbole KiCad](../Importing-Symbols-from-KiCAD/). Choisissez une bibliothèque comme destination d’importation pour pouvoir le réutiliser.
- Vous partez d’une fiche technique ? [Créez un symbole](../Editing-a-Symbol/), [définissez ses broches](../Symbol-pins/) et, si plusieurs unités partagent un boîtier, [définissez les unités](../Multi-part-symbols/).

<aside class="manual-ai-callout" markdown="1">

**Assistant IA · TinyCAD Desktop**

**Générer un symbole de composant**

Joignez la fiche technique et indiquez le boîtier exact. Demandez à l’assistant de dessiner le symbole et d’indiquer les noms de ses broches, puis vérifiez le brochage avant de réaliser le câblage.

[Connecter l’assistant IA](../AI-Setup/)
[Créer un symbole à partir d’une fiche technique](../AI-Tasks/#create-a-symbol-from-a-datasheet)

</aside>

## Garder votre bibliothèque à portée de main
{: #keep-your-library-available}

[Créez une bibliothèque personnalisée](../Custom-symbol-libraries/) et enregistrez votre travail. Placez-en une copie de test dans un dessin et comparez ses numéros de broches avec le schéma de boîtier du fabricant. Pour la simulation, [vérifiez l’affectation du modèle](../Bundled-SPICE-Models/).

Dans Desktop, [organisez la liste de vos bibliothèques en dossiers](../Library-Folders/). Pour distribuer la bibliothèque elle-même avec un projet, [ajoutez son fichier au projet](../Projects/#project-libraries) et [partagez le dossier](../Share-projects/).
