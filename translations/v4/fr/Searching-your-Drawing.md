---
layout: default
---
# Rechercher et modifier des objets
{: #find-and-edit-objects}

1. Ouvrez **Rechercher (Search)** dans le panneau inférieur ou appuyez sur **Ctrl+F** lorsque le dessin est actif.
2. Saisissez du texte tel que **R1**. Sélectionnez un résultat et vérifiez quel élément est mis en surbrillance.
3. Sélectionnez le composant sur la feuille pour [modifier sa valeur ou sa référence](../Component-properties/). Effectuez une nouvelle recherche pour vérifier le nouveau texte.

Pour suivre un signal à travers plusieurs composants, utilisez plutôt la [vue Netlist](../Netlist-Editor/#find-a-net). Pour un dessin lié, utilisez [Rechercher dans la hiérarchie (Search hierarchy)](../Hierarchical-Designs/#browse-the-hierarchy).

Essayez de trouver une référence dans l’exemple téléchargeable ci-dessous.

{% include video-player.html
	src="/v4/Images/video/Video 3.mp4"
	width=1330
	height=888
	caption="Vidéo explicative montrant comment rechercher dans un dessin."
%}

<p>
	<a href="/v4/examples/Simple%20Drawing.dsn" class="btn btn-primary" download>
		<i class="bi bi-download me-1" aria-hidden="true"></i>&nbsp;Télécharger
	</a>
</p>

## Masquer temporairement des objets
{: #temporarily-hiding-objects}

Pour accéder aux objets situés sous une partie encombrée du dessin :

1. Sélectionnez les objets que vous souhaitez écarter.
2. Ouvrez le menu contextuel du dessin (clic droit ou appui long sur un écran tactile)
   et choisissez **Masquer la sélection (Hide selected)**.
3. Une fois l’opération terminée, ouvrez le menu contextuel et choisissez **Afficher tous les objets masqués (Show all hidden objects)**
   pour rétablir tous les objets masqués sur la feuille active.

Les objets masqués ne peuvent pas être sélectionnés sur le canevas tant qu’ils sont masqués. Le masquage est un
paramètre d’affichage temporaire : il ne supprime pas les objets et n’enregistre pas d’indicateur de masquage dans le
fichier de dessin. Les objets masqués participent toujours à la connectivité électrique et aux
listes de connexions, et apparaissent toujours dans les sorties imprimées et PDF.
