---
layout: default
---
# Créer et inspecter des conceptions avec l’IA
{: #create-and-inspect-designs-with-ai}

[Connectez un fournisseur](../AI-Setup/) dans TinyCAD Desktop. Ouvrez le dessin ou la bibliothèque que vous souhaitez modifier. Pour un premier essai, enregistrez une copie de travail et demandez à l’assistant de décrire le circuit avant de le modifier.

## Utiliser l’assistant pendant le dessin
{: #use-the-assistant-while-drawing}

Saisissez une demande dans la zone de message et cliquez sur **Envoyer (Send)**, ou appuyez sur **Entrée (Enter)**. Utilisez **Maj+Entrée (Shift+Enter)** pour passer à la ligne. Commencez par une tâche bien délimitée, vérifiez le résultat, puis demandez la modification suivante.

![Panneau de discussion connecté avec une demande d’exemple prête à être envoyée](../Images/ai-assistant/chat-ready.png)

Précisez la feuille, les références, les valeurs et les connexions visées. « Connecte le haut de R2 à OUT sur la feuille Control » est plus facile à vérifier que « répare le fil ». Lorsque vous développez un circuit existant, indiquez ce qui doit rester inchangé.

L’assistant peut inspecter le contenu non enregistré de l’éditeur. Après avoir vérifié son travail, enregistrez normalement le dessin ou la bibliothèque. Les dessins incorporent leurs symboles ; enregistrez les définitions réutilisables dans une bibliothèque personnalisée si vous souhaitez les réutiliser dans d’autres projets.

**En cours (Working)** regroupe les activités des outils et les mises à jour intermédiaires dans une ligne repliable. Ouvrez-la pour consulter les détails de progression, les résultats des outils et les images inspectées par le modèle. La réponse finale s’affiche séparément. Lorsque la connexion le permet, l’assistant peut présenter des résumés de réflexion fournis par le fournisseur ; il ne s’agit pas d’un réglage permettant de révéler chaque étape du raisonnement interne.

Utilisez **Arrêter (Stop)** pour annuler la demande en cours. Les modifications déjà appliquées restent dans le document. **Annuler (Undo)** et **Rétablir (Redo)** fonctionnent avec les modifications de l’IA comme avec les modifications ordinaires ; une demande comportant plusieurs étapes peut créer plusieurs modifications annulables. Si vous modifiez le dessin pendant que l’assistant travaille, une écriture ultérieure peut être rejetée parce que sa source n’est plus à jour. Demandez-lui de relire le dessin et de continuer.

L’icône **Nouvelle discussion (New chat)** de l’en-tête efface la conversation, le brouillon et les pièces jointes. Elle n’annule pas les modifications apportées au dessin. Le changement de modèle conserve la conversation ; la connexion à un autre fournisseur ou à une autre clé démarre une nouvelle discussion.

### Joindre des fiches techniques et des images de circuits
{: #attach-datasheets-and-circuit-images}

Utilisez **Importer PDF/image (Import PDF/image)** à côté des commandes de message pour joindre des fichiers PDF, PNG, JPEG ou WebP. Vous pouvez joindre jusqu’à **six fichiers totalisant 10 MiB** ; les limites du fournisseur s’appliquent également. Demandez la variante exacte du composant, son boîtier et les pages pertinentes du PDF, et précisez si le schéma des broches représente une vue de dessus ou de dessous.

Pour les points de terminaison compatibles et Ollama, **Pages PDF (PDF pages)** permet de sélectionner les pages à convertir localement, par exemple `1-4,12` ; laissez le champ vide pour inclure toutes les pages, dans la limite de conversion de 20 pages. Sélectionnez moins de pages si les images converties dépassent 10 MiB. ChatGPT/OpenAI, Claude et Gemini reçoivent directement les PDF. La capacité à interpréter les schémas dépend toujours du modèle choisi.

La recherche dans la bibliothèque publique de symboles de TinyCAD est disponible indépendamment de la navigation Web générale. La recherche Web native est disponible pour les connexions **Se connecter avec ChatGPT (Sign in with ChatGPT)** éligibles, lorsque les règles du modèle/compte le permettent ; les citations apparaissent sous forme de liens dans la réponse. Les connexions par clé API et les autres fournisseurs ne bénéficient actuellement pas de la recherche Web générale dans TinyCAD. Joignez la fiche technique ou l’image pertinente si l’assistant ne peut pas accéder au site Web du fabricant.

## Exemples de demandes
{: #example-prompts}

Utilisez ces exemples comme points de départ. Remplacez le composant, le boîtier, les numéros de broche et les exigences d’alimentation par ceux de votre projet.

### Créer un symbole à partir d’une fiche technique
{: #create-a-symbol-from-a-datasheet}

1. Ouvrez le dessin dans TinyCAD Desktop et sélectionnez **Discussion (Chat)**. Pour une définition réutilisable, [ouvrez plutôt une bibliothèque pour la modifier](../Custom-symbol-libraries/).
2. Utilisez **Importer PDF/image (Import PDF/image)** pour [joindre la fiche technique](#attach-datasheets-and-circuit-images). Indiquez la référence exacte, le boîtier et la page du schéma des broches.
3. Demandez un symbole modifiable. Par exemple, essayez ceci dans un dessin.

> Crée un symbole compact pour le NE555P en boîtier PDIP à 8 broches à partir de cette fiche technique. Vérifie le numéro, le nom et le type électrique de chaque broche physique. Recherche d’abord les symboles existants. Place les broches d’alimentation en haut et la masse en bas, valide le symbole et place-le dans ce dessin, prêt à être câblé. Signale tout élément que tu ne peux pas vérifier.

Comparez le numéro, le nom et le type électrique de chaque broche avec le schéma du boîtier. Vérifiez l’orientation du dessin et les éventuelles broches d’alimentation. [Corrigez les broches](../Symbol-pins/) si nécessaire, puis enregistrez le dessin ou la bibliothèque.

Pour un module physique, essayez cette demande.

> À partir du schéma des broches joint correspondant exactement à cette révision de la carte capteur, crée un symbole modifiable montrant le contour du PCB et les contacts d’en-tête étiquetés dans leur ordre physique. Garde-le assez compact pour un plan de câblage A4. Place les points de connexion sur les pastilles de l’en-tête et utilise une petite icône de température pour identifier sa fonction.

### Créer une bibliothèque réutilisable
{: #build-a-reusable-library}

Commencez par créer ou ouvrir une `.tclib` personnalisée pour la modifier :

> Ajoute une petite bibliothèque de composants d’interface à unité unique : un PC817 en DIP-4, un ULN2003A en DIP-16 et un connecteur à bornier 4 voies au pas de 2,54 mm. Utilise les fiches techniques jointes pour les brochages des circuits intégrés. Donne à chaque composant un nom, une description et un préfixe de référence clairs, valide-le et ajoute-le à cette bibliothèque ouverte. Préserve le symbole que je suis en train de modifier.

Continuez avec un autre lot après avoir vérifié le premier. Enregistrez normalement la `.tclib`, ou demandez explicitement une bibliothèque téléchargeable si c’est le résultat souhaité.

### Créer un circuit complet
{: #create-a-complete-circuit}

> Sur la feuille actuelle, dessine un oscillateur astable NE555 de 5 V utilisant le composant PDIP-8. Vise environ 1 Hz. Ajoute les résistances et le condensateur de temporisation, la connexion de réinitialisation, le condensateur de la broche de commande, le découplage d’alimentation et une LED de sortie avec une résistance de limitation de courant. Explique le calcul de la temporisation, vérifie les connexions des broches physiques et organise proprement la disposition. Énumère les hypothèses et les éventuels problèmes de règles de conception non résolus.

Cette demande vise à obtenir une conception modifiable et des calculs. Pour établir le comportement simulé, vérifiez les modèles et utilisez vous-même [Simulation](../Simulation/) ; une explication convaincante de l’IA ne constitue pas l’enregistrement d’une exécution du simulateur.

### Générer un bloc de circuit
{: #generate-a-circuit-block}

Ouvrez la feuille cible dans TinyCAD Desktop et choisissez **Discussion (Chat)**. Indiquez à l’assistant un emplacement, les noms des signaux et la liste des éléments qu’il ne doit pas modifier. Par exemple, sur une feuille vierge, essayez cette demande.

> Dessine un filtre passe-bas RC avec une résistance série de 1 kΩ entre IN et OUT et un condensateur de 100 nF entre OUT et RETURN. Ajoute des étiquettes de réseau aux trois connexions. Utilise des composants et des fils modifiables. Indique-moi quelles broches sont connectées à OUT.

[Inspectez OUT dans la vue Liste des connexions (Netlist)](../Netlist-Editor/). Un côté de la résistance doit être relié à un côté du condensateur. Sur une feuille existante, vérifiez les [noms d’étiquettes](../Labels/) déjà utilisés avant d’accepter la modification. Utilisez **Annuler (Undo)** si le bloc s’est connecté à un signal sans rapport.

### Créer un sous-bloc réutilisable
{: #create-a-reusable-sub-block}

1. En [mode Projet](../Projects/), choisissez **Fichiers → Nouveau fichier → Schéma (.dsn)**. Enregistrez le nouveau dessin sous **Filter.dsn** et laissez sa feuille de schéma ordinaire active.
2. Ouvrez **Discussion (Chat)** dans ce dessin. Utilisez [la demande concernant le filtre ci-dessus](#generate-a-circuit-block) ou décrivez votre propre sous-bloc et nommez chacune des connexions requises par le parent. Vérifiez le résultat et enregistrez le dessin enfant.
3. Dans **Hiérarchie (Hierarchy)**, choisissez **+** à côté de **Fichiers de conception enfants (Child Design files)** pour [ajouter un symbole hiérarchique](../Hierarchical-Designs/#create-a-child-drawing). Dessinez son contour et ajoutez des broches nommées **IN**, **OUT** et **RETURN**, correspondant exactement aux étiquettes de l’enfant. Enregistrez à nouveau.
4. Ouvrez le parent, [placez l’enfant](../Hierarchical-Designs/#place-the-child-in-a-parent) et câblez ses broches. Placez une deuxième copie si nécessaire. Lancez [Vérification des règles de conception (Design Rules Check)](../Design-Rules-Check/) depuis le parent et corrigez les ports non appariés.

Chaque copie utilise le même dessin enfant. La modification du filtre met à jour toutes ses instances. Pour imbriquer le filtre dans un autre bloc, placez-le dans le dessin de ce bloc et exposez les connexions requises par le parent suivant.

### Trouver ou joindre un modèle SPICE
{: #find-or-attach-a-spice-model}

Ouvrez le dessin dans TinyCAD Desktop et choisissez **Discussion (Chat)**. Indiquez le composant, le boîtier et le comportement que vous souhaitez étudier. L’assistant peut rechercher dans le [catalogue SPICE fourni](../Bundled-SPICE-Models/) sans accès au Web.

> Trouve un modèle SPICE fourni pour Q1, un 2N3904. Affiche la source, l’ordre des bornes et le mappage proposé vers les broches du symbole. S’il n’existe pas de correspondance exacte, explique ce qu’une solution de remplacement peut approximer et ce qu’elle ne permet pas de vérifier. Ne modifie pas le dessin.

1. Comparez le modèle proposé à la fiche technique du fabricant pour la référence et le boîtier exacts. Vérifiez l’ordre des bornes par rapport aux numéros de broche physiques, y compris les broches d’alimentation.
2. Demandez à l’assistant de distinguer les valeurs tirées du modèle ou de la fiche technique des hypothèses. Pour un essai exploratoire, demandez une plage de valeurs plausibles et la justification de chaque estimation.
3. Une fois le mappage vérifié, demandez à l’assistant d’associer le modèle à Q1. Pour un composant de bibliothèque réutilisable, vous pouvez lui demander d’enregistrer un modèle fourni ou personnalisé comme modèle par défaut.
4. [Lancez la simulation](../Prepare-simulation/) et faites varier les valeurs incertaines. Si la conclusion change, obtenez de meilleures données avant de l’utiliser.

**L’IA peut se tromper. Ne vous fiez pas à l’IA pour la conception de circuits critiques.**
{: .manual-ai-warning}

### Vérifier les hypothèses XSPICE
{: #check-xspice-assumptions}

Dans TinyCAD Desktop, ouvrez **Fichier → Ouvrir un exemple → Tutoriel XSPICE et logique numérique → logic-hazard**. Enregistrez une copie, ouvrez **Discussion (Chat)** et posez des questions sur la temporisation des deux chemins.

> Explique pourquoi la sortie peut produire une impulsion même si le résultat logique à l’état stable est zéro. Indique les retards de porte spécifiés dans le modèle. Prédis ce qui pourrait changer si je divise par deux le retard de l’inverseur. Signale toutes les hypothèses et ne modifie pas le dessin.

[Lancez l’exemple d’origine](../XSPICE-Tutorial-03/) et mesurez l’impulsion. Modifiez le retard de l’inverseur dans la copie, relancez la simulation et comparez les formes d’onde. Pour un circuit mixte, vérifiez également les [seuils du pont et les niveaux de sortie](../XSPICE/#analogue-and-digital-nodes). Ne demandez des valeurs estimées que lorsque des données manquent et laissez visibles les états logiques inconnus.

**L’IA peut se tromper. Ne vous fiez pas à l’IA pour la conception de circuits critiques.**
{: .manual-ai-warning}

Vérifiez le modèle et la temporisation à l’aide de spécifications et de mesures indépendantes. Une simulation peut reproduire les hypothèses d’un modèle même lorsque celles-ci ne représentent pas fidèlement le matériel.

### Ajouter des composants sans redessiner le circuit
{: #add-parts-without-redrawing-the-circuit}

> Ajoute un condensateur de découplage de 100 nF entre l’alimentation et la masse de U1, à proximité de U1. Identifie ses broches d’alimentation réelles avant le câblage. Garde inchangés le reste du circuit, les références et les valeurs, puis vérifie les réseaux concernés.

> Ajoute sur la feuille Sensors un connecteur étiqueté à 4 broches pour +3V3, GND, SDA et SCL. Connecte SDA et SCL aux réseaux étiquetés existants. Utilise les résistances de rappel existantes, le cas échéant, et indique-moi si des résistances de rappel supplémentaires sont nécessaires avant d’en ajouter.

### Reconstituer un schéma joint
{: #reconstruct-an-attached-diagram}

> Recrée le circuit de la page 3 du PDF joint sous forme de composants et de fils TinyCAD modifiables sur une nouvelle feuille. Conserve les valeurs et les étiquettes affichées. Demande des précisions sur les valeurs illisibles ou les croisements de fils ambigus au lieu de deviner. Compare les réseaux reconstitués à l’image et organise proprement la feuille terminée.

### Expliquer, inspecter ou améliorer un dessin existant
{: #explain-inspect-or-improve-an-existing-drawing}

> Explique le chemin du signal de J1 à U2 et énumère les composants et broches physiques connectés à OUT. Ne modifie pas le dessin.

> Vérifie si le dessin actuel contient des broches requises non connectées, des sorties en conflit et des étiquettes d’alimentation incohérentes. Indique la feuille et la référence pour chaque problème, et propose des modifications avant de les appliquer.

> Organise proprement uniquement le bloc d’entraînement du moteur autour de U3 et J4. Conserve ses connexions et ses valeurs et ne déplace pas le bloc d’entrée d’alimentation.

### Rechercher des composants pour une nomenclature
{: #research-parts-for-a-bill-of-materials}

1. Ouvrez le schéma dans TinyCAD Desktop et choisissez **Discussion (Chat)**. Pour obtenir des prix en temps réel, utilisez [Se connecter avec ChatGPT](../AI-Setup/#use-a-chatgpt-account) avec la recherche Web activée. Avec les autres connexions, [joignez un devis fournisseur](#attach-datasheets-and-circuit-images) ou collez les détails de l’offre.
2. Indiquez le fournisseur, la quantité et la devise. Demandez une liste restreinte avant de modifier des champs.

    > Recherche R1 et R2 chez [nom du fournisseur] pour un lot de 25 cartes. Vérifie la résistance, la tolérance, la puissance nominale et le boîtier. Indique la référence fabricant, la référence fournisseur, le lien produit et le prix unitaire en GBP pour la quantité requise. Signale les commandes minimales et les correspondances incertaines. Ne modifie pas encore le dessin.

3. Vérifiez les offres et les prix. Indiquez à l’assistant quelles correspondances utiliser. Par exemple, après avoir approuvé R1, envoyez ce message de suivi.

    > Mets à jour uniquement R1 avec la référence fabricant, le fournisseur, la référence fournisseur, le lien Web et le prix approuvés. Utilise un prix unitaire décimal sans symbole monétaire. Indique le seuil de quantité dans les notes d’approvisionnement. Laisse vides les champs non vérifiés.

4. Vérifiez les [attributs d’approvisionnement](../Bill-Of-Materials/#add-purchasing-information-to-a-symbol) et enregistrez le schéma. Dans un projet, répétez l’opération pour les composants des dessins liés, puis ouvrez le parent.
5. Choisissez **Outils → Nomenclature**. Incluez **Quantité**, **Référence fournisseur**, **Coût unitaire** et **Coût total**, puis [générez et enregistrez la nomenclature](../Bill-Of-Materials/#choose-columns-and-generate-the-bom). Comparez les quantités à votre commande et vérifiez que les prix ne sont pas manquants.

La nomenclature compte les composants de la conception. Un tarif dégressif pour 25 cartes modifie le prix unitaire que vous saisissez. Il ne multiplie pas par 25 les quantités du dessin.

## Vérifier une modification
{: #review-an-edit}

[Inspectez les connexions](../Checking/), comparez les numéros de broche à la fiche technique d’origine et relancez les simulations concernées. Utilisez **Annuler (Undo)** pour annuler les modifications indésirables. Enregistrez le dessin ou la bibliothèque lorsque vous êtes satisfait.
