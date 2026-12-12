---
layout: default
---
# Connecter les composants avec des fils
{: #connect-components-with-wires}

Les fils sont les connexions actives sur le plan électrique dans un schéma TinyCAD.

Si vous avez besoin de connectivité pour le DRC, la génération de netlists, l’export SPICE/PCB ou les liaisons entre feuilles,
utilisez des objets fil (et non des lignes d’annotation).

## Pourquoi les fils sont importants
{: #why-wires-matter}

- Les fils définissent les nets électriques.
- Les fils s’aimantent sur les broches des symboles et les autres points de connexion valides.
- TinyCAD utilise la connectivité des fils pour la vérification des règles et la génération des sorties.

L’utilisation de lignes d’annotation à la place des fils peut sembler correcte visuellement, mais le circuit sera électriquement déconnecté pour les outils.

## Modes de routage des fils
{: #wire-routing-modes}
{: #wire-routing-modes}

Dans TinyCAD v4.0.11, utilisez le sélecteur à côté de Wire pour choisir la façon dont les nouveaux segments sont tracés.

| Mode | Comportement |
|---|---|
| **90°** | Routage horizontal et vertical. |
| **45°** | Routage limité aux directions à 45° de TinyCAD. |
| **Free** | Segments droits selon n’importe quel angle. |

Le choix d’un mode active Wire et conserve tout aperçu de fil actif. Vous pouvez changer de mode avant de placer le segment suivant. L’aimantation à la grille reste un paramètre distinct. Pour le routage automatique entre deux points de connexion, utilisez l’outil voisin [Point-to-Point Wire](#auto-routing).

![Sélecteur de la barre d’outils Wire affichant les choix 90°, 45° et Free.](../Images/wire-routing-modes.png)

## Placer des fils
{: #placing-wires}
{: #placing-wires}

1. Sélectionnez l’outil Wire.
2. Cliquez pour commencer à partir d’un point de connexion valide — bien que ce ne soit pas strictement nécessaire. Vous pouvez placer un fil n’importe où. Vous pouvez savoir si le point de connexion est valide, car un cercle rouge indique la connexion.
3. Cliquez pour placer des angles/segments selon les besoins.
4. Terminez sur un autre point de connexion valide OU
5. Faites un clic droit pour quitter le mode de câblage.

{% include video-player.html
	src="/v4/Images/video/Video 4.mp4"
	width=1602
	height=696
	caption="Tutoriel vidéo montrant comment placer des fils."
%}

<p>
	<a href="/v4/examples/Simple%20Drawing.dsn" class="btn btn-primary" download>
		<i class="bi bi-download me-1" aria-hidden="true"></i>&nbsp;Télécharger
	</a>
</p>

## Routage automatique avec Point-to-Point Wire
{: #auto-routing-with-point-to-point-wire}
{: #auto-routing}

**Point-to-Point Wire** choisit un itinéraire entre deux points de connexion et place
les segments de fil à votre place. Cet outil est utile pour le travail courant à la souris et tout particulièrement
sur un écran tactile, où toucher deux extrémités est plus facile que de placer chaque angle.

1. Sélectionnez **Point-to-Point Wire**, à côté du sélecteur de mode Wire dans la barre d’outils.
2. Cliquez ou touchez la broche d’un symbole de départ ou un fil existant. Un cercle rouge indique
   un point de connexion valide.
3. Déplacez le pointeur vers la broche ou le fil de destination pour afficher un aperçu du routage automatique.
4. Cliquez ou touchez la destination pour placer la connexion complète. TinyCAD sélectionne
   les nouveaux segments de fil et quitte l’outil de routage. Sélectionnez à nouveau **Point-to-Point
   Wire** pour créer une autre connexion.

Contrairement à l’outil Wire ordinaire, les deux extrémités doivent être des points de connexion valides ;
un clic dans une zone vide ne place pas d’angle. Faites un clic droit pour annuler un routage inachevé.
Si vous souhaitez choisir vous-même les angles, utilisez [Wire](#placing-wires).

Essayez le [dessin d’exemple de routage automatique](../examples/Auto-route%20example.dsn).
La résistance et la LED sont sur la grille, et la connexion entre elles est laissée ouverte.

Tout d’abord, sélectionnez Point-to-Point Wire et choisissez la broche droite de R1.

![1. Commencez avec R1 et D1 déconnectés. Le cercle rouge indique la broche de départ sur R1.](../Images/wire-auto-route-start.png){: width="435" style="max-width: 50%;"}

Ensuite, pointez vers la broche supérieure de D1. L’aperçu montre le routage et son angle avant
que vous ne le validiez.

![2. Affichez l’aperçu du routage automatique vers D1. Le cercle rouge indique la broche de destination.](../Images/wire-auto-route.png){: width="435" style="max-width: 50%;"}

Enfin, cliquez ou touchez la broche de D1. TinyCAD place tous les segments en une seule opération.

![3. Confirmez la destination pour placer la connexion complète, y compris son angle.](../Images/wire-auto-route-complete.png){: width="435" style="max-width: 50%;"}

Sur un écran tactile, vous pouvez toucher directement les deux extrémités. Pour les broches petites ou rapprochées,
utilisez la [loupe](../Touch-controls/#precise-placement-with-the-loupe) : pointez
sur chaque extrémité et appuyez sur **Click**. Il n’est pas nécessaire de faire glisser le pointeur le long du routage ni
de toucher ses angles. Vérifiez la connexion terminée et ajustez ses segments si nécessaire.

## Aimantation et jonctions
{: #snapping-and-junctions}

- Les fils s’aimantent sur les broches et les fils existants.
- Les jonctions sont ajoutées automatiquement si nécessaire.
- Les fils qui se croisent ne sont pas connectés, sauf si une jonction est présente.

## Mise en ordre d’une disposition existante
{: #tidying-an-existing-layout}

Utilisez [Mise en ordre de la disposition (Auto-layout)](../Layout-Tidy-Up/) pour réorganiser les composants, les fils et les étiquettes existants sur une feuille entière ou dans une sélection. Point-to-Point Wire crée une nouvelle connexion ; Auto-layout met en ordre les connexions déjà présentes.

## Modifier des fils
{: #editing-wires}

Pour modifier un fil, cliquez simplement dessus. Vous pouvez alors soit déplacer tout le segment de fil en le faisant glisser, soit déplacer ses extrémités en faisant glisser les poignées de déplacement.

[Vérifier les broches connectées](../Netlist-Editor/) ou [corriger une connexion manquante](../Connection-problems/). Pour mettre en évidence les alimentations, [modifier la couleur et l’épaisseur du net](../Netlist-Editor/#how-to-assign-a-type-to-a-net).
