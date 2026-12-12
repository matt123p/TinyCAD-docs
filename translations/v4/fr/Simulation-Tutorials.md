---
layout: default
title: Simulation tutorial downloads and resources
---
# Téléchargements et ressources du tutoriel
{: #tutorial-downloads-and-resources}

Utilisez cette page pour trouver un enregistrement ou un dessin précis, ainsi que son texte SPICE. Pour suivre les leçons dans l’ordre, [choisissez un cours](../Tutorial-Start-Here/) et suivez la liste des chapitres [SPICE](../SPICE-Tutorial/) ou [XSPICE](../XSPICE-Tutorial/).

Tous ces exemples sont inclus. Utilisez **Ouvrir un exemple (Open Example)** dans le navigateur ou **Fichier → Ouvrir un exemple (File → Open Example)** dans Desktop, choisissez le cours et le dessin, puis sélectionnez **Ouvrir le dessin (Open Drawing)**. Utilisez **Enregistrer sous (Save As)** pour conserver vos modifications.

- [Vidéos de démonstration](#video-walkthroughs)
- [Dessins analogiques et listes de connexions](#analogue-drawing-downloads)
- [Dessins numériques et listes de connexions](#xspice-drawing-downloads)

## Vidéos de démonstration
{: #video-walkthroughs}

Cinq courtes vidéos montrent les étapes pour lesquelles il est particulièrement utile de voir les commandes à l’écran.
Les vidéos utilisent TinyCAD dans le navigateur avec ngspice inclus. Regardez-les dans le lecteur intégré à la
leçon, ou utilisez ces liens dans un lecteur Markdown :

| Leçon | Démonstration |
| --- | --- |
| 1 | [Ouvrir, exécuter et modifier un diviseur](/v4/videos/simulation-tutorials/spice/first-run.mp4) |
| 3 | [Réglages de la source et aperçu de la forme d’onde](/v4/videos/simulation-tutorials/spice/source-settings.mp4) |
| 4 | [Charge d’un circuit RC, pas de temps et constante de temps](/v4/videos/simulation-tutorials/spice/rc-transient.mp4) |
| 5 | [Amplitude CA, dB, phase et fréquence de coupure](/v4/videos/simulation-tutorials/spice/ac-response.mp4) |
| 6 | [Mesurer l’ondulation stabilisée d’un redresseur](/v4/videos/simulation-tutorials/spice/rectifier-ripple.mp4) |

Les vidéos complètent les instructions écrites et les figures. Pour les équations,
les hypothèses et les valeurs attendues, consultez le texte des chapitres. Les menus de Desktop diffèrent de ceux du navigateur ; utilisez Fichier → Ouvrir un exemple dans cette version.

## Exemples numériques
{: #digital-examples}
{: #xspice-and-digital-simulation}

Les exemples XSPICE nécessitent le moteur natif de TinyCAD Desktop. Les exemples SPICE
ordinaires utilisent des modèles analogiques, mais la qualification numérique de cet ensemble
a été effectuée avec ngspice 47 natif inclus. Une exécution native réussie ne signifie pas que toutes les combinaisons de navigateur et de version ont été testées.

Les figures des circuits sont générées à partir de dessins TinyCAD rouverts. Les figures de résultats
sont des tracés issus de données réelles du solveur, et non des formes d’onde attendues dessinées à la main. Les légendes
identifient séparément les captures d’écran de l’application. De petites différences numériques par rapport aux valeurs imprimées sont normales en cas de changement de modèle, de température, de pas de temps ou de version du moteur.

## Référence du manuel
{: #manual-reference}

Pour les commandes actuelles, les modèles, les réglages d’analyse, les graphiques et le dépannage, consultez [Simulation](/v4/Simulation/) et [Exemples inclus](/v4/Bundled-Examples/). Dans Desktop, utilisez **Fichier → Ouvrir un exemple (File → Open Example)** et **Affichage → Afficher l’explication (View → View Explanation)**.

## Téléchargements de dessins analogiques
{: #analogue-drawing-downloads}

Utilisez le navigateur d’exemples intégré ou téléchargez un dessin ici et ouvrez-le dans TinyCAD. Les listes de connexions sont fournies séparément sous forme de texte.

| Exemple | Dessin | Liste de connexions |
| --- | --- | --- |
| amp-ac | [Dessin TinyCAD](/v4/examples/simulation-tutorials/spice/amp-ac.dzn) | [Texte SPICE](/v4/examples/simulation-tutorials/spice/amp-ac.cir) |
| amp-bias | [Dessin TinyCAD](/v4/examples/simulation-tutorials/spice/amp-bias.dzn) | [Texte SPICE](/v4/examples/simulation-tutorials/spice/amp-bias.cir) |
| amp-clipping | [Dessin TinyCAD](/v4/examples/simulation-tutorials/spice/amp-clipping.dzn) | [Texte SPICE](/v4/examples/simulation-tutorials/spice/amp-clipping.cir) |
| amp-small-signal | [Dessin TinyCAD](/v4/examples/simulation-tutorials/spice/amp-small-signal.dzn) | [Texte SPICE](/v4/examples/simulation-tutorials/spice/amp-small-signal.cir) |
| controlled-source | [Dessin TinyCAD](/v4/examples/simulation-tutorials/spice/controlled-source.dzn) | [Texte SPICE](/v4/examples/simulation-tutorials/spice/controlled-source.cir) |
| dc-sweep | [Dessin TinyCAD](/v4/examples/simulation-tutorials/spice/dc-sweep.dzn) | [Texte SPICE](/v4/examples/simulation-tutorials/spice/dc-sweep.cir) |
| divider | [Dessin TinyCAD](/v4/examples/simulation-tutorials/spice/divider.dzn) | [Texte SPICE](/v4/examples/simulation-tutorials/spice/divider.cir) |
| rc-ac | [Dessin TinyCAD](/v4/examples/simulation-tutorials/spice/rc-ac.dzn) | [Texte SPICE](/v4/examples/simulation-tutorials/spice/rc-ac.cir) |
| rc-noise | [Dessin TinyCAD](/v4/examples/simulation-tutorials/spice/rc-noise.dzn) | [Texte SPICE](/v4/examples/simulation-tutorials/spice/rc-noise.cir) |
| rc-pz | [Dessin TinyCAD](/v4/examples/simulation-tutorials/spice/rc-pz.dzn) | [Texte SPICE](/v4/examples/simulation-tutorials/spice/rc-pz.cir) |
| rc-step | [Dessin TinyCAD](/v4/examples/simulation-tutorials/spice/rc-step.dzn) | [Texte SPICE](/v4/examples/simulation-tutorials/spice/rc-step.cir) |
| rc-tf | [Dessin TinyCAD](/v4/examples/simulation-tutorials/spice/rc-tf.dzn) | [Texte SPICE](/v4/examples/simulation-tutorials/spice/rc-tf.cir) |
| rectifier | [Dessin TinyCAD](/v4/examples/simulation-tutorials/spice/rectifier.dzn) | [Texte SPICE](/v4/examples/simulation-tutorials/spice/rectifier.cir) |
| source-current | [Dessin TinyCAD](/v4/examples/simulation-tutorials/spice/source-current.dzn) | [Texte SPICE](/v4/examples/simulation-tutorials/spice/source-current.cir) |
| source-dc | [Dessin TinyCAD](/v4/examples/simulation-tutorials/spice/source-dc.dzn) | [Texte SPICE](/v4/examples/simulation-tutorials/spice/source-dc.cir) |
| source-exponential | [Dessin TinyCAD](/v4/examples/simulation-tutorials/spice/source-exponential.dzn) | [Texte SPICE](/v4/examples/simulation-tutorials/spice/source-exponential.cir) |
| source-fm | [Dessin TinyCAD](/v4/examples/simulation-tutorials/spice/source-fm.dzn) | [Texte SPICE](/v4/examples/simulation-tutorials/spice/source-fm.cir) |
| source-pulse | [Dessin TinyCAD](/v4/examples/simulation-tutorials/spice/source-pulse.dzn) | [Texte SPICE](/v4/examples/simulation-tutorials/spice/source-pulse.cir) |
| source-pwl | [Dessin TinyCAD](/v4/examples/simulation-tutorials/spice/source-pwl.dzn) | [Texte SPICE](/v4/examples/simulation-tutorials/spice/source-pwl.cir) |
| source-sine | [Dessin TinyCAD](/v4/examples/simulation-tutorials/spice/source-sine.dzn) | [Texte SPICE](/v4/examples/simulation-tutorials/spice/source-sine.cir) |
| source-triangle | [Dessin TinyCAD](/v4/examples/simulation-tutorials/spice/source-triangle.dzn) | [Texte SPICE](/v4/examples/simulation-tutorials/spice/source-triangle.cir) |

## Téléchargements de dessins XSPICE
{: #xspice-drawing-downloads}

Utilisez le navigateur d’exemples intégré ou téléchargez un dessin ici et ouvrez-le dans TinyCAD. Les listes de connexions sont fournies séparément sous forme de texte.

| Exemple | Dessin | Liste de connexions |
| --- | --- | --- |
| logic-buffer | [Dessin TinyCAD](/v4/examples/simulation-tutorials/xspice/logic-buffer.dzn) | [Texte SPICE](/v4/examples/simulation-tutorials/xspice/logic-buffer.cir) |
| logic-counter | [Dessin TinyCAD](/v4/examples/simulation-tutorials/xspice/logic-counter.dzn) | [Texte SPICE](/v4/examples/simulation-tutorials/xspice/logic-counter.cir) |
| logic-dff | [Dessin TinyCAD](/v4/examples/simulation-tutorials/xspice/logic-dff.dzn) | [Texte SPICE](/v4/examples/simulation-tutorials/xspice/logic-dff.cir) |
| logic-filter | [Dessin TinyCAD](/v4/examples/simulation-tutorials/xspice/logic-filter.dzn) | [Texte SPICE](/v4/examples/simulation-tutorials/xspice/logic-filter.cir) |
| logic-hazard | [Dessin TinyCAD](/v4/examples/simulation-tutorials/xspice/logic-hazard.dzn) | [Texte SPICE](/v4/examples/simulation-tutorials/xspice/logic-hazard.cir) |
| logic-nand | [Dessin TinyCAD](/v4/examples/simulation-tutorials/xspice/logic-nand.dzn) | [Texte SPICE](/v4/examples/simulation-tutorials/xspice/logic-nand.cir) |
| logic-unknown | [Dessin TinyCAD](/v4/examples/simulation-tutorials/xspice/logic-unknown.dzn) | [Texte SPICE](/v4/examples/simulation-tutorials/xspice/logic-unknown.cir) |
