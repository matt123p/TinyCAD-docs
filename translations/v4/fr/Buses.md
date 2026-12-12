---
layout: default
---
# Regrouper les signaux avec des bus
{: #group-signals-with-buses}

Un bus est un élément de dessin schématique qui permet de représenter des groupes de signaux associés. Les bus améliorent la lisibilité, en particulier lorsque de nombreux fils similaires cheminent ensemble.

Dans TinyCAD, la connectivité électrique réelle est toujours assurée par les **fils et les étiquettes de réseau**. Un bus, à lui seul, ne connecte pas électriquement les signaux.

## Exemple de dessin
{: #example-drawing}

<img src="/v4/Images/Image 1.svg" alt="A example of using Buses" />

<p>
	<a href="/v4/examples/Bus%20Example.dsn" class="btn btn-primary" download>
		<i class="bi bi-download me-1" aria-hidden="true"></i>&nbsp;Télécharger
	</a>
</p>

## Procédure d’utilisation des bus
{: #bus-workflow}

1. Tracez la ligne de bus à l’endroit où doivent cheminer les signaux regroupés.
2. Placez des entrées de bus aux endroits où les signaux individuels en partent.
3. Tracez des fils depuis chaque entrée de bus jusqu’aux broches des symboles ou aux points de connexion.
4. Placez des étiquettes sur ces fils (par exemple `D0`, `D1`, `D2`...).
5. Répétez les étiquettes et les fils au niveau du bus de destination, en utilisant les mêmes noms.

Lorsque les étiquettes correspondent, ces réseaux sont connectés.

## Objets de bus dans TinyCAD
{: #bus-objects-in-tinycad}

- **Bus** : chemin principal regroupant les signaux ; utile pour organiser de nombreuses connexions.
- **Entrée de bus** : liaison visuelle entre le bus et un fil unique.
- **Nom de bus** : texte placé au-dessus d’un bus (par exemple `Data Bus` ou le nombre de conducteurs).

Les noms de bus décrivent l’intention à l’intention des personnes ; les étiquettes placées sur les fils indiquent aux outils l’identité électrique des réseaux.

## Conseils pour les noms et la répétition
{: #naming-and-repeat-tips}

- Veillez à ce que les étiquettes des signaux du bus soient cohérentes d’une extrémité à l’autre (`A0..A15`, `D0..D7`, etc.).
- Utilisez les options de répétition pour accélérer le placement des entrées et la numérotation séquentielle des étiquettes.
- L’ordre des noms de signaux peut différer à chaque extrémité, à condition que les noms correspondent.

## Jonctions
{: #junctions}

Les bus ne nécessitent pas de points de jonction sur la ligne de bus elle-même.

## Bus et dessins à plusieurs feuilles
{: #buses-and-multi-sheet-drawings}

D’une feuille à l’autre, réutilisez les mêmes étiquettes de signal pour connecter les réseaux correspondants.
Les tracés et les noms des bus améliorent la lisibilité, tandis que les noms des étiquettes définissent la connectivité pour la génération de la liste des réseaux et le contrôle DRC.

[Vérifiez les étiquettes des signaux](../Labels/) sur chaque [feuille](../Multiple-Sheet-Drawings/), puis [mettez en évidence chaque réseau](../Netlist-Editor/) pour vérifier les points d’extrémité.
