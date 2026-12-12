---
layout: default
---
# Formats de fichier
{: #file-formats}

| Fichier | Contenu | Que faire avec |
| --- | --- | --- |
| **.dsn** | Schéma TinyCAD ordinaire, y compris ses feuilles | [Ouvrir et enregistrer le dessin](../Save-and-share/). Incluez les feuilles enfants liées lorsque vous le partagez. |
| **.dzn** | Dessin v4 compressé avec le contenu de simulation et les éventuels résultats conservés | [Ouvrir dans v4](../Simulation/#dzn-simulation-drawings). Conservez l’extension même si vous enregistrez sans les résultats. |
| **.tcproject** | Configuration du projet, y compris les chemins des bibliothèques du projet | Conservez-le dans le [dossier du projet](../Share-projects/) avec les autres fichiers. |
| **.tclib** | Définitions de symboles réutilisables | [Ajouter ou modifier une bibliothèque](../Custom-symbol-libraries/). |
| **.kicad_sym** | Bibliothèque de symboles KiCad | [Importer des symboles](../Importing-Symbols-from-KiCAD/) dans un dessin ou une bibliothèque. |
| **.csv** | Données tabulaires, telles qu’une liste de composants | [Enregistrer une nomenclature](../Bill-Of-Materials/) ou l’ouvrir dans un tableur. |
| **.net**, **.scr** | Données d’échange PCB ou script Eagle | [Choisissez le format de destination](../Generate-Netlist/) avant l’exportation. |
| **.cir** | Texte SPICE destiné à un simulateur de circuit | [Examiner ou exporter SPICE](../SPICE-output/). Utilisez le dessin associé pour modifier le schéma. |
| **.vhdl** | Description de matériel numérique | [Générer du VHDL](../VHDL-output/). |
| **.pdf**, **.svg** | Pages imprimables ou illustration sur une seule feuille | [Exporter une copie](../Printing/) et conserver le dessin original pour le modifier. |

Modifier l’extension d’un nom de fichier ne convertit pas le fichier. Conservez une sauvegarde lors de l’échange de fichiers avec des [versions antérieures](../Feature-Differences/).
