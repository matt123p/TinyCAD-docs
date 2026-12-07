---
layout: default
---
# Différences entre les fonctionnalités
{: #feature-differences}

Cette page résume les principales différences entre TinyCAD web et la version de bureau.

<div class="comparison-legend" aria-label="Feature status legend">
	<span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Pris en charge</span>
	<span class="feature-pill feature-pill--partial"><span aria-hidden="true">!</span> Partiel</span>
	<span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Non disponible</span>
</div>

<div class="comparison-table-wrap">
	<table class="comparison-table">
		<colgroup>
			<col class="comparison-col-feature" />
			<col class="comparison-col-browser" />
			<col class="comparison-col-app" />
			<col class="comparison-col-v3" />
			<col class="comparison-col-notes" />
		</colgroup>
		<caption>Comparaison des fonctionnalités de TinyCAD dans le navigateur, de l’application de bureau et de TinyCAD v3.</caption>
		<thead>
			<tr>
				<th scope="col">Fonctionnalité</th>
				<th scope="col">TinyCAD (navigateur)</th>
				<th scope="col">TinyCAD (application)</th>
				<th scope="col">TinyCAD v3</th>
				<th scope="col">Remarques</th>
			</tr>
		</thead>
		<tbody>
			<tr class="comparison-table-section">
				<th scope="rowgroup" colspan="5">Édition et bibliothèques principales</th>
			</tr>
			<tr>
				<th scope="row">Édition de symboles, de bibliothèques et de circuits assistée par l’IA</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Non</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Non</span></td>
				<td>Application de bureau uniquement ; l’assistant IA (chatbot) n’est pas disponible dans la version pour navigateur. Connectez un fournisseur d’IA à l’aide de Chat, avec une clé API, un compte ChatGPT admissible ou Ollama en local. Voir <a href="../AI-Assistant/">Configuration et invites de l’assistant IA</a>.</td>
			</tr>
			<tr>
				<th scope="row">Chargement/enregistrement de fichiers TinyCAD <code>.dsn</code> files</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td>TinyCAD web vise une compatibilité totale des formats de fichiers avec la version de bureau.</td>
			</tr>
			<tr>
				<th scope="row">Chargement/enregistrement de fichiers TinyCAD compressés <code>.dzn</code> files</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Non</span></td>
				<td>Fichiers de dessin basés sur ZIP contenant la configuration de simulation et, éventuellement, les résultats. Voir <a href="../Simulation/#dzn-simulation-drawings">fichiers de simulation</a>.</td>
			</tr>
			<tr>
				<th scope="row">Dossiers de projet, panneau Fichiers et onglets de fichiers</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Non</span></td>
				<td>Dans le navigateur, cela nécessite un stockage cloud (Google Drive, Microsoft OneDrive ou Dropbox). Choisissez un dossier directement dans Mon Drive ou dans le dossier d’application TinyCAD de OneDrive ou Dropbox. La version de bureau et Workspace peuvent ouvrir un dossier local. Déposez des fichiers locaux dans le panneau Fichiers pour les copier dans le projet. Voir <a href="../Projects/">Projets</a>.</td>
			</tr>
			<tr>
				<th scope="row">Bibliothèques personnalisées propres au projet</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Non</span></td>
				<td>Dans le navigateur, cela nécessite un stockage cloud (Google Drive, Microsoft OneDrive ou Dropbox). Le mode Projet mémorise une liste de bibliothèques personnalisées pour chaque dossier. Toutes les éditions prennent également en charge les bibliothèques personnalisées ordinaires.</td>
			</tr>
			<tr>
				<th scope="row">Contrôle de version Git intégré</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Non</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Non</span></td>
				<td>Disponible en mode Projet avec Git installé. Voir <a href="../Project-Source-Control/">Contrôle de version du projet</a>.</td>
			</tr>
			<tr>
				<th scope="row">Mise en forme Markdown dans les zones de texte</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Non</span></td>
				<td>Les versions antérieures utilisent du texte brut. Voir <a href="../Text/#markdown-text-boxes">Zones de texte Markdown</a>.</td>
			</tr>
			<tr>
				<th scope="row">Prise en charge des langues de l’interface</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Non</span></td>
				<td>Voir <a href="../Language-translation/">Traduction de l’interface</a>.</td>
			</tr>
			<tr>
				<th scope="row">Charger/Modifier une bibliothèque TinyCAD <code>.tclib</code> files</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td>Voir <a href="../Custom-symbol-libraries/">bibliothèques personnalisées</a>.</td>
			</tr>
			<tr>
				<th scope="row">Bibliothèques d’équipements et de modèles fournies et explorateur d’exemples</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Non</span></td>
				<td>Voir <a href="../Bundled-Libraries/">bibliothèques fournies</a> et <a href="../Bundled-Examples/">exemples</a>.</td>
			</tr>
			<tr>
				<th scope="row">Importer des symboles depuis TinyCAD.net</th>
				<td><div class="feature-detail"><span class="feature-detail-title">Recherche intégrée</span><span class="feature-detail-copy">Rechercher dans l’application web. Le copier-coller fonctionne également.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Recherche intégrée</span><span class="feature-detail-copy">Rechercher dans l’application de bureau. Le copier-coller fonctionne également.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Recherche en ligne</span><span class="feature-detail-copy">Rechercher sur TinyCAD.net, puis copier et coller dans l’application de bureau.</span></div></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Importer des symboles depuis KiCAD</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Non</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Schémas à plusieurs feuilles</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Étiquettes</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Bus</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Formes et annotations</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Rechercher dans le schéma</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Vérification des règles de conception</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Générer la netlist</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Définir le style de plusieurs éléments</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Non</span></td>
				<td>L’application web permet de sélectionner plusieurs éléments d’annotation et de leur appliquer un style et un remplissage communs.</td>
			</tr>
			<tr>
				<th scope="row">Placement automatique des jonctions</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Annuler/Rétablir</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td></td>
			</tr>

			<tr class="comparison-table-section">
				<th scope="rowgroup" colspan="5">Sortie et intégration</th>
			</tr>
			<tr>
				<th scope="row">Impression</th>
				<td><div class="feature-detail"><span class="feature-detail-title">Exportation en PDF</span><span class="feature-detail-copy">Imprimez depuis le navigateur ou depuis n’importe quelle visionneuse PDF.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Impression directe</span><span class="feature-detail-copy">Utilise le pilote d’imprimante du système d’exploitation.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Impression directe</span><span class="feature-detail-copy">Utilise le pilote d’imprimante du système d’exploitation.</span></div></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Exporter en image</th>
				<td><div class="feature-detail"><span class="feature-detail-title">SVG</span><span class="feature-detail-copy">Sortie vectorielle pour les navigateurs et les outils de conception modernes.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">SVG</span><span class="feature-detail-copy">Sortie vectorielle pour les navigateurs et les outils de conception modernes.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">PNG</span><span class="feature-detail-copy">Format d’exportation matriciel.</span></div></td>
				<td>Des convertisseurs SVG vers PNG gratuits sont disponibles en ligne.</td>
			</tr>
			<tr>
				<th scope="row">Exporter en PDF</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--partial"><span aria-hidden="true">!</span> Partiel</span></td>
				<td>Utilisez l’impression en PDF dans TinyCAD v3.</td>
			</tr>

			<tr class="comparison-table-section">
				<th scope="rowgroup" colspan="5">Fonctionnalités avancées</th>
			</tr>
			<tr>
				<th scope="row">Simulation analogique SPICE intégrée</th>
				<td><div class="feature-detail"><span><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></span><span class="feature-detail-copy">ngspice WebAssembly</span></div></td>
				<td><div class="feature-detail"><span><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></span><span class="feature-detail-copy">ngspice natif</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Non</span></td>
				<td><a href="../Simulation/">Feuilles de simulation, graphiques, mesures et exploration</a>.</td>
			</tr>
			<tr>
				<th scope="row">Simulation XSPICE pilotée par événements</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Non</span><sup><a href="#xspice-browser-note">1</a></sup></td>
				<td><div class="feature-detail"><span><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></span><span class="feature-detail-copy">Modèles de code inclus</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Non</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Fenêtres détachées d’instruments virtuels</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Non</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Non</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Sortie de fichier de simulation SPICE</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Sortie de fichier VHDL</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td>Enregistrez à l’emplacement de votre choix sur le bureau ou chez un fournisseur cloud connecté. Dans l’édition navigateur avec fichiers locaux, le résultat est téléchargé. Voir <a href="../VHDL-output/">Sortie VHDL</a>.</td>
			</tr>
			<tr>
				<th scope="row">Schémas hiérarchiques à plusieurs fichiers</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td>Dans le navigateur, cela nécessite un stockage cloud (Google Drive, Microsoft OneDrive ou Dropbox). Utilisez le <a href="../Hierarchical-Designs/">Mode projet</a> dans v4. Dans v3, utilisez les <a href="/v3/Using-multiple-sheet-schematics/#using-hierarchical-designs">anciennes commandes de hiérarchie</a>.</td>
			</tr>
			<tr>
				<th scope="row">Panneau Hiérarchie et sélecteur de fichiers de conception enfant</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Non</span></td>
				<td>Dans le navigateur, cela nécessite un stockage cloud (Google Drive, Microsoft OneDrive ou Dropbox). Parcourez, recherchez et placez des schémas liés en mode Projet.</td>
			</tr>
			<tr>
				<th scope="row">Projet d’amplificateur stéréo fourni</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Non</span></td>
				<td>Dans le navigateur, cela nécessite un stockage cloud (Google Drive, Microsoft OneDrive ou Dropbox). L’exemple copie trois schémas liés dans un nouveau dossier de projet. Voir <a href="../Bundled-Examples/#stereo-transistor-headphone-amplifier-project">Exemples fournis</a>.</td>
			</tr>

			<tr class="comparison-table-section">
				<th scope="rowgroup" colspan="5">Plateformes et installation</th>
			</tr>
			<tr>
				<th scope="row">Prise en charge de Windows</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Complète</span></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Application native</span><span class="feature-detail-copy">Installation de bureau prise en charge sous Windows.</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Complète</span></td>
				<td>Méthode d’installation recommandée sous Windows : <a href="https://apps.microsoft.com/detail/9NZQ1M56NM3V">Microsoft Store</a>.</td>
			</tr>
			<tr>
				<th scope="row">Prise en charge de Mac</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Complète</span></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Application native</span><span class="feature-detail-copy">Disponible sur l’App Store sous macOS.</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--partial"><span aria-hidden="true">!</span> Partiel</span></td>
				<td>TinyCAD v3 s’appuie sur la compatibilité Wine sous macOS.</td>
			</tr>
			<tr>
				<th scope="row">Prise en charge de Linux</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Complète</span></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Installation de bureau</span><span class="feature-detail-copy">Disponible dans le Snap Store ou sous forme de paquet .dep.</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--partial"><span aria-hidden="true">!</span> Partiel</span></td>
				<td>TinyCAD v3 s’appuie sur la compatibilité Wine sous Linux.</td>
			</tr>
			<tr>
				<th scope="row">Prise en charge de Chrome OS</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Non</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Non</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Prise en charge des téléphones et tablettes</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--partial"><span aria-hidden="true">!</span> Partiel</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Non</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Non</span></td>
				<td>L’utilisation dans un navigateur est possible, mais une souris ou un stylet reste nécessaire pour un flux de travail fluide.</td>
			</tr>
			<tr>
				<th scope="row">Installation requise</th>
				<td><div class="feature-detail"><span class="feature-detail-title">Non</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Oui</span><span class="feature-detail-copy">App Stores et paquets d’installation.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Oui</span><span class="feature-detail-copy">Paquet d’installation requis.</span></div></td>
				<td></td>
			</tr>
		</tbody>
	</table>
</div>

<p id="xspice-browser-note"><sup>1</sup> Les versions du navigateur peuvent ouvrir des schémas contenant des résultats XSPICE précédemment enregistrés pour les consulter. L’exécution de XSPICE nécessite TinyCAD Desktop.</p>

- Retour à [Référence](../Reference/)
- Retour à [Sommaire de la v4](../CONTENTS/)
