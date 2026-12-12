---
layout: default
---
# Dessiner votre premier circuit
{: #draw-your-first-circuit}

Connectez une batterie, une résistance et une LED. Vérifiez ensuite le câblage et enregistrez votre dessin au format PDF.

<div class="example-circuit" id="example-circuit">
  <img src="/v4/Images/media/image1.png" alt="Battery, resistor and LED connected in a loop" />
  <div><strong>Le circuit terminé</strong>
    <a href="/v4/examples/First%20Drawing.dsn" download><i class="bi bi-download" aria-hidden="true"></i> Télécharger l’exemple (.dsn)</a>
  </div>
</div>

## Placer les composants
{: #place-the-components}
{: #symbol-libraries}

1. Sur la page d’accueil, choisissez **Nouveau dessin**.
2. Recherchez **battery** dans le sélecteur de symboles. Faites glisser **Multi Cell Battery** sur la feuille.
3. Recherchez **resistor** et **LED**. Placez-en un de chaque, puis appuyez sur <kbd>Échap</kbd>.

<details markdown="1">
<summary>Pivoter, retourner ou repositionner un composant</summary>

Consultez [rechercher des composants](../Symbols/) si une pièce est manquante.

Utilisez les commandes de rotation et de retournement de la barre d’outils pour orienter les symboles :

<img src="/v4/Images/media/image5.png" alt="Rotate and flip controls used to change symbol orientation" />

En cas d’erreur, utilisez Annuler/Rétablir :

<img src="/v4/Images/media/image6.png" alt="Undo and Redo toolbar buttons" />

Votre dessin devrait ressembler à ceci :

<img src="/v4/Images/media/image7.png" alt="Battery, resistor, and LED symbols placed on the drawing before wiring" style="width: 3.76042in; height: 2.52083in;" />

</details>

## Câbler le circuit
{: #wire-the-circuit}
{: #wiring-up-a-circuit}

1. Sélectionnez l’outil **Fil**.
2. Cliquez sur une borne de la batterie pour commencer un fil.
3. Déplacez le curseur jusqu’à la borne de la résistance et cliquez de nouveau pour placer le fil.
4. Connectez l’autre borne de la résistance à une broche de la LED. Connectez la broche restante de la LED à la borne libre de la batterie. Suivez l’orientation de l’exemple.
5. Appuyez sur **Échap** pour terminer le câblage.

Les fils s’alignent sur les points de connexion valides des symboles. Un cercle rouge indique un point d’alignement.

Conseil : appuyez sur `W` du clavier pour réactiver rapidement le mode Fil.

Après le câblage, le résultat devrait ressembler à ceci :

<img src="/v4/Images/media/image8.png" alt="Example circuit after the battery, resistor, and LED have been wired together" style="width: 3.40625in; height: 2.38542in;" />

## Définir les valeurs et les références
{: #set-values-and-references}
{: #annotating-the-drawing}

Les symboles doivent avoir des valeurs de composants et des références. Dans TinyCAD, il s’agit généralement des champs **Name** et **Ref** du symbole.

1. Cliquez sur la batterie.
2. Accédez au panneau **Symbol** en bas.
3. Remplacez `BATTERY_2` par `9V`.
4. Modifiez la référence pour obtenir `B1`. La bibliothèque Analog commence par `B?`.

Répétez l’opération pour les autres composants :

- Résistance : Name `1K`, Ref `R1`
- LED : Name `Red Led`, Ref `D1`

Si un nom ou une référence est masqué, utilisez les cases à cocher pour afficher ou masquer le texte sur le dessin.

## Tutoriel vidéo
{: #video-walkthrough}

La vidéo utilise la bibliothèque Analog et [Point-to-Point Wire](../Wires/#auto-routing) pour acheminer automatiquement chaque connexion. Votre bibliothèque peut utiliser des noms de symboles différents.

{% include video-player.html src="/v4/videos/tasks/first-circuit.mp4" poster="/v4/videos/tasks/first-circuit.jpg" width=1280 height=880 caption="Placez et connectez B1, R1 et D1, vérifiez les trois nets, rouvrez le dessin téléchargé et exportez un PDF." %}

## Vérifier les trois connexions
{: #check-the-three-connections}

Désélectionnez les éléments. Dans le panneau inférieur, remplacez **Symbols** par [Netlist](../Netlist-Editor/). Vérifiez qu’il y a trois connexions distinctes. Survolez chaque ligne et observez la mise en évidence.

| Connexion | Composants attendus |
| --- | --- |
| Batterie vers résistance | B1 et R1 |
| Résistance vers LED | R1 et D1 |
| LED vers batterie | D1 et B1 |

S’il manque une paire ou si les trois composants partagent un seul fil, [vérifiez les extrémités des fils](../Connection-problems/). Dans Desktop, vous pouvez également [exécuter la vérification des règles de conception](../Design-Rules-Check/).

## Chargement et enregistrement
{: #loading-and-saving}

<div class="manual-tabset" data-tabset="product-mode" data-modes="browser browser-cloud desktop" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Fichiers locaux du navigateur
{: #browser-local-files}

Choisissez **Enregistrer sous** ou **Enregistrer** dans la barre d’outils. Si vous y êtes invité, saisissez **First Drawing** et conservez l’extension proposée par TinyCAD. Si le navigateur télécharge une copie, vérifiez son nom dans Téléchargements. Dans la vidéo, la copie est rouverte sous le nom **First Drawing.dzn**.

<img src="/v4/Images/media/image2.png" alt="The toolbar buttons for Save and Save As"  />

### Stockage cloud du navigateur
{: #browser-cloud-storage}

Votre premier dessin est terminé. Pour le renommer :

1. Cliquez sur le nom du dessin en haut (par exemple `tCad1.dsn`).
2. Renommez-le en `First Drawing.dsn`.
3. Appuyez sur Entrée.

<img src="/v4/Images/media/image13.png" alt="Editable drawing title field used to rename the current design" style="width: 4.15625in; height: 0.92708in;" />

Connectez Google Drive, Microsoft OneDrive ou Dropbox depuis le menu du compte, puis utilisez l’icône **Enregistrer**. OneDrive et Dropbox enregistrent les fichiers dans le dossier d’application de TinyCAD. Utilisez **Fichier → Ouvrir** ou **Ouvrir les fichiers récents** pour rouvrir un dessin. Consultez [Stockage cloud](../Cloud-storage/) pour en savoir plus sur les autorisations et les dossiers de projet.

Après vous être connecté à Google Drive dans TinyCAD et avoir autorisé l’intégration au menu, vous pouvez utiliser **Ouvrir avec TinyCAD** directement depuis Drive.

Pour le recharger depuis Google Drive :

1. Ouvrez <https://drive.google.com/drive/>.
2. Recherchez le dessin.
3. Faites un clic droit et choisissez **Ouvrir avec → TinyCAD**.

<img src="/v4/Images/media/image14.png" alt="Google Drive context menu showing Open with TinyCAD for a drawing file" style="width: 5.09138in; height: 3.90625in;" />

Vous pouvez également renommer et supprimer des dessins TinyCAD dans Google Drive.

### Application de bureau
{: #desktop-app}

Votre premier dessin est terminé. Pour l’enregistrer depuis l’application de bureau :

1. Ouvrez **Fichier → Enregistrer sous**.
2. Choisissez un dossier sur votre ordinateur.
3. Enregistrez le dessin sous `First Drawing.dsn`.

Pour le recharger ultérieurement :

1. Ouvrez **Fichier → Ouvrir**.
2. Accédez à `First Drawing.dsn`.
3. Sélectionnez le fichier et ouvrez-le.

TinyCAD Desktop et TinyCAD Web ouvrent tous deux le même fichier .dsn. Vous pouvez télécharger une copie depuis le stockage cloud et l’ouvrir sur votre ordinateur.

</div>

## Rouvrir le dessin et créer un PDF
{: #reopen-the-drawing-and-make-a-pdf}

1. [Rouvrez la copie enregistrée](../Save-and-share/) et vérifiez que B1, R1 et D1 ont toujours les valeurs que vous avez définies.
2. Choisissez **Fichier → Exporter → Exporter au format PDF**. Dans le navigateur, utilisez le lecteur PDF pour enregistrer une copie.
3. Ouvrez le PDF. Vérifiez que les trois valeurs sont lisibles et que le circuit tient sur la page. [Ajustez le format de page](../Page-Size/) et exportez de nouveau si nécessaire.

Conservez le dessin pour pouvoir le modifier. Ensuite, [dessinez un circuit plus grand](../User-guide/), [découvrez un projet](../Organising-designs/) ou [lancez une simulation avec un diviseur préparé](../First-simulation/).
