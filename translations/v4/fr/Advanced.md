---
layout: default
---
# Générer des listes de composants et des fichiers de conception
{: #generating-parts-lists-and-design-files}

[Vérifiez d’abord le circuit](../Checking/). Choisissez le résultat à produire en fonction des besoins du destinataire.

| Destinataire ou tâche | Résultat à produire |
| --- | --- |
| Commander des composants ou estimer les coûts | [Générez une nomenclature](../Bill-Of-Materials/). Ajoutez les champs fournisseur, référence et prix, puis enregistrez le fichier CSV. |
| Transférer les connexions vers un outil de conception de PCB | [Préparez les références et les empreintes](../PCB-Preparation/), puis [exportez la netlist](../Generate-Netlist/) au format de l’outil de destination. |
| Exécuter un simulateur externe | [Exportez une netlist SPICE](../SPICE-output/#inspect-and-export-a-spice-netlist) et vérifiez les dépendances des modèles. |
| Décrire du matériel numérique | [Préparez les symboles et générez du VHDL](../VHDL-output/). |
| Insérer un circuit dans un rapport | [Imprimez ou exportez au format PDF ou SVG](../Printing/). |

<aside class="manual-ai-callout" markdown="1">

**Assistant IA · TinyCAD Desktop**

**Recherchez des composants et leurs prix pour votre nomenclature**

Lorsque la recherche sur le Web est activée, demandez à l’assistant de trouver les codes fournisseur et les prix unitaires. Vérifiez les résultats avant qu’il ne renseigne les champs d’achat.

[Connecter l’assistant IA](../AI-Setup/)
[Évaluer le prix des composants et générer une nomenclature](../AI-Tasks/#research-parts-for-a-bill-of-materials)

</aside>

Pour examiner les broches connectées entre elles pendant la modification, utilisez la [vue Netlist en direct](../Netlist-Editor/). Vous pouvez également [exécuter une simulation dans TinyCAD](../Simulation/) sans exporter de fichier.

Enregistrez également le dessin d’origine. Une liste de composants ou une netlist exportée ne permet pas de restaurer la disposition de votre schéma.
