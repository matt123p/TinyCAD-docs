---
layout: default
---
# Ajouter l’alimentation et la masse
{: #add-power-and-ground}

Les symboles d’alimentation indiquent une connexion à des réseaux d’alimentation nommés, tels que `GND`, `+5V`,
`VCC` ou `+3V3`.

Tous les symboles d’alimentation portant le même nom sont considérés comme électriquement connectés.

{% include video-player.html
	src="/v4/Images/video/Video 5.mp4"
	width=1596
	height=700
	caption="Vidéo de démonstration montrant comment placer des symboles d’alimentation."
%}

<p>
	<a href="/v4/examples/Simple%20Drawing.dsn" class="btn btn-primary" download>
		<i class="bi bi-download me-1" aria-hidden="true"></i>&nbsp;Télécharger
	</a>
</p>

## Fonctionnement des symboles d’alimentation
{: #how-power-symbols-work}

- La connectivité des réseaux est déterminée par le **nom de l’alimentation**.
- La **forme** est uniquement visuelle et ne modifie pas la connectivité.
- Les choix d’orientation et de forme servent à améliorer la lisibilité et à respecter le style de dessin.

Utilisez des noms cohérents dans toute la conception pour éviter de fractionner les réseaux d’alimentation.

## Règles de placement
{: #placement-rules}

1. Sélectionnez l’outil Alimentation (Power).
2. Choisissez l’orientation, la forme et le nom.
3. Placez le symbole et connectez le fil à l’extrémité de sa broche.

Connectez les fils à l’extrémité de la broche du symbole d’alimentation (et pas simplement à proximité du graphique) afin que la
connexion soit reconnue.

## Broches d’alimentation masquées sur les symboles
{: #hidden-power-pins-on-symbols}

Certains symboles de bibliothèque utilisent des broches d’alimentation masquées (par exemple, de nombreuses familles logiques).
Ces broches se connectent automatiquement aux réseaux d’alimentation portant le nom correspondant.

Utilisez les noms attendus par la bibliothèque de symboles (par exemple `VCC`/`GND` lorsque
cela est nécessaire) pour que les connexions d’alimentation automatiques fonctionnent correctement.

## Modification et styles
{: #editing-and-styles}

Vous pouvez modifier la forme d’un symbole d’alimentation en le sélectionnant, puis en choisissant une nouvelle forme dans
la barre d’outils.

## Comportement multi-feuille
{: #multi-sheet-behavior}

Les noms des réseaux d’alimentation sont globaux dans le contexte de conception utilisé pour la création de la liste des réseaux.
Une nomenclature cohérente entre les feuilles garantit la connectivité d’alimentation souhaitée.

[Vérifiez les broches d’alimentation masquées](../Symbol-pins/#power-and-hidden-pins) lors de la création d’un symbole de bibliothèque. Pour la simulation, [connectez le nœud SPICE 0](../Simulation/#ground-connections-and-models). Un réseau nommé GND ne définit pas à lui seul cette référence.
