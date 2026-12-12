---
layout: default
---
# Travailler avec l’assistant IA
{: #working-with-the-ai-assistant}

L’assistant IA de TinyCAD transforme des instructions écrites, des fiches techniques et des images de circuits en symboles et dessins modifiables. Il fonctionne avec l’éditeur normal : vous pouvez lui demander de créer un circuit, d’ajouter des composants au dessin déjà ouvert, de créer une bibliothèque de symboles ou d’expliquer une connexion existante.

**Ordinateur de bureau uniquement :** l’assistant IA (chatbot) est disponible uniquement dans l’application TinyCAD Desktop. Il n’est pas disponible dans la version navigateur.

Dans l’application Desktop, ouvrez **Chat** dans la barre d’outils pour l’utiliser. [Connectez un fournisseur](../AI-Setup/), puis [essayez une tâche de dessin ou de bibliothèque](../AI-Tasks/).

## Ce qu’il peut faire
{: #what-it-can-do}

| Tâche | Comment l’assistant vous aide |
| --- | --- |
| **Créer un symbole de composant** | Générer un dessin modifiable, les numéros physiques des broches, leurs noms et leurs types électriques à partir d’un composant et d’un boîtier spécifiés. Joignez la fiche technique du fabricant si le brochage est important. |
| **Créer ou compléter une bibliothèque de symboles** | Ajouter plusieurs composants réutilisables à la bibliothèque `.tclib` ouverte pour modification, avec leurs noms, descriptions et correspondances de broches. Les collections plus importantes peuvent être créées en plusieurs lots successifs. |
| **Dessiner un circuit** | Trouver des symboles adaptés, placer les composants, définir leurs valeurs et références, connecter les broches avec des fils et des étiquettes, et ajouter des notes explicatives. |
| **Compléter un dessin existant** | Ajouter un connecteur, un condensateur de découplage, un capteur, un pilote ou un autre bloc fonctionnel tout en conservant le reste du dessin. |
| **Expliquer ou examiner un circuit** | Lire le dessin et la netlist actuels, décrire les chemins du signal, identifier les broches d’un réseau et examiner la connectivité ou les erreurs de règles de conception. |
| **Reconstituer un dessin à partir d’un document** | Lire un PDF ou une image de circuit joint et créer une première version modifiable, en posant des questions sur les parties ou connexions peu claires. |
| **Réorganiser une disposition** | Réorganiser une feuille entière ou une partie spécifiée, en utilisant les contrôles de disposition et de connexion de TinyCAD. |
| **Exporter un résultat** | Produire un dessin ou une bibliothèque de symboles téléchargeable lorsque vous demandez explicitement un fichier. |

Les résultats sont des objets TinyCAD que vous pouvez sélectionner, modifier, connecter et enregistrer. Dans un dessin, les nouveaux symboles sont placés et prêts à être connectés. Dans une bibliothèque, les nouveaux composants deviennent des entrées de cette bibliothèque. Vous n’avez pas besoin de copier du XML depuis la conversation ni de configurer un serveur MCP distinct.

L’assistant recherche d’abord dans les [bibliothèques fournies](../Bundled-Libraries/), puis consulte la collection publique de TinyCAD.net si nécessaire. Il peut rechercher dans les collections fournies qui ne sont pas sélectionnées actuellement dans le sélecteur de bibliothèques. La recherche de symboles publics nécessite une connexion Internet, y compris lorsque vous utilisez un modèle d’IA local.

Pour les composants réutilisables, [créez ou ouvrez d’abord une bibliothèque personnalisée pour la modifier](../Custom-symbol-libraries/), puis ouvrez Chat dans la fenêtre de cette bibliothèque. Pour un circuit, gardez active la fenêtre de dessin souhaitée. Indiquez à l’assistant la feuille, les références des composants ou le bloc fonctionnel concernés. La récupération et le placement de symboles par l’IA prennent actuellement en charge les **symboles à unité unique** ; utilisez l’éditeur de symboles standard pour les composants à unités multiples que l’assistant ne peut pas importer.

{% include video-player.html src="/v4/videos/ai-assistant/ai-assistant-demo.mp4" poster="/v4/Images/ai-assistant/chat-open-desktop.png" caption="Créer un symbole à partir d’une fiche technique dans TinyCAD Desktop. Les temps d’attente du traitement par l’IA sont affichés à une vitesse multipliée par 12 et signalés à l’écran ; les interactions et les résultats sont affichés à vitesse normale." %}

## Configurer une connexion
{: #set-up-a-connection}

[Choisissez votre fournisseur et connectez-vous](../AI-Setup/). Consultez [la confidentialité et l’enregistrement](../AI-Setup/#settings-privacy-and-saving) avant de téléverser des fichiers.

## Choisir votre prochaine tâche
{: #choose-your-next-task}

- [Joindre des fiches techniques et des images de circuits](../AI-Tasks/#attach-datasheets-and-circuit-images).
- [Générer un bloc de circuit](../AI-Tasks/#generate-a-circuit-block) ou [réutiliser un sous-bloc dans un projet](../AI-Tasks/#create-a-reusable-sub-block).
- [Dessiner un circuit](../AI-Tasks/#create-a-complete-circuit) ou [compléter un dessin](../AI-Tasks/#add-parts-without-redrawing-the-circuit).
- [Créer un composant à partir d’une fiche technique](../AI-Tasks/#create-a-symbol-from-a-datasheet) ou [créer une bibliothèque](../AI-Tasks/#build-a-reusable-library).
- [Trouver un modèle SPICE ](../AI-Tasks/#find-or-attach-a-spice-model) ou [vérifier les hypothèses XSPICE](../AI-Tasks/#check-xspice-assumptions).
- [Rechercher des informations sur les achats](../AI-Tasks/#research-parts-for-a-bill-of-materials).
- [Examiner les modifications](../AI-Tasks/#review-an-edit) ou [résoudre un problème de connexion](../AI-Setup/#troubleshooting).
