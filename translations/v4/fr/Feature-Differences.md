---
layout: default
---
# Différences entre les fonctionnalités
{: #feature-differences}

Cette page résume les principales différences entre TinyCAD pour le Web et la version de bureau.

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
				<th scope="rowgroup" colspan="5">Édition de base et bibliothèques</th>
			</tr>
			<tr>
				<th scope="row">Édition assistée par IA des symboles, bibliothèques et circuits</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Non</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Non</span></td>
				<td>Application de bureau uniquement ; l’assistant IA (chatbot) n’est pas disponible dans la version pour navigateur. Connectez un fournisseur d’IA à l’aide de Chat, avec une clé API, un compte ChatGPT admissible ou Ollama en local. Voir <a href="../AI-Assistant/">Configuration et invites de l’assistant IA</a>.</td>
			</tr>
			<tr>
				<th scope="row">Chargement/enregistrement de TinyCAD <code>.dsn</code> fichiers</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td>TinyCAD Web vise une compatibilité complète des formats de fichiers avec la version de bureau.</td>
			</tr>
			<tr>
				<th scope="row">Chargement/enregistrement de fichiers TinyCAD compressés <code>.dzn</code> fichiers</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Non</span></td>
				<td>Fichiers de dessin basés sur ZIP contenant la configuration de simulation et, éventuellement, les résultats. Voir <a href="../Simulation/#dzn-simulation-drawings">fichiers de simulation</a>.</td>
			</tr>
			<tr>
				<th scope="row">Dossiers de projet, panneau Files et onglets de fichiers</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Non</span></td>
				<td>Dans le navigateur, cette fonctionnalité nécessite un stockage cloud (Google Drive, Microsoft OneDrive ou Dropbox). Choisissez un dossier directement dans My Drive ou dans le dossier de l’application TinyCAD sur OneDrive ou Dropbox. Desktop et Workspace peuvent ouvrir un dossier local. Déposez des fichiers locaux dans le panneau Files pour les copier dans le projet. Voir <a href="../Projects/">Projets</a>.</td>
			</tr>
			<tr>
				<th scope="row">Bibliothèques personnalisées propres aux projets</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Non</span></td>
				<td>Dans le navigateur, cette fonctionnalité nécessite un stockage cloud (Google Drive, Microsoft OneDrive ou Dropbox). Le mode Projet mémorise une liste de bibliothèques personnalisées pour chaque dossier. Toutes les éditions prennent également en charge les bibliothèques personnalisées classiques.</td>
			</tr>
			<tr>
				<th scope="row">Gestion de versions Git intégrée</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Non</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Non</span></td>
				<td>Disponible en mode Projet avec Git installé. Voir <a href="../Project-Source-Control/">Gestion du code source du projet</a>.</td>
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
				<td>Voir <a href="../Language-translation/">Traduction de la langue</a>.</td>
			</tr>
			<tr>
				<th scope="row">Chargement/édition d’une bibliothèque TinyCAD <code>.tclib</code> fichiers</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td>Voir <a href="../Custom-symbol-libraries/">bibliothèques personnalisées</a>.</td>
			</tr>
			<tr>
				<th scope="row">Bibliothèques de composants/modèles et navigateur d’exemples fournis</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Non</span></td>
				<td>Voir <a href="../Bundled-Libraries/">bibliothèques fournies</a> et <a href="../Bundled-Examples/">exemples</a>.</td>
			</tr>
			<tr>
				<th scope="row">Importer des symboles depuis TinyCAD.net</th>
				<td><div class="feature-detail"><span class="feature-detail-title">Recherche intégrée</span><span class="feature-detail-copy">Recherche dans l’application Web. Le copier-coller fonctionne également.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Recherche intégrée</span><span class="feature-detail-copy">Recherche dans l’application de bureau. Le copier-coller fonctionne également.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Recherche en ligne</span><span class="feature-detail-copy">Recherchez sur TinyCAD.net, puis copiez-collez dans la version de bureau.</span></div></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Importer des symboles depuis KiCad</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Non</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Dessins à plusieurs feuilles</th>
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
				<th scope="row">Rechercher dans le dessin</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Vérification des règles de conception</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Non</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td>Utilisez <a href="../Design-Rules-Check/">Outils → Vérifier les règles de conception (Tools → Check Design Rules)</a> dans Desktop. Dans TinyCAD Web, <a href="../Netlist-Editor/">inspectez la netlist</a>.</td>
			</tr>
			<tr>
				<th scope="row">Générer une netlist</th>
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
				<td>L’application Web permet de sélectionner plusieurs éléments d’annotation et de leur appliquer un style et un remplissage communs.</td>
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
				<td><div class="feature-detail"><span class="feature-detail-title">Exportation PDF</span><span class="feature-detail-copy">Imprimez depuis le navigateur ou depuis n’importe quel lecteur PDF.</span></div></td>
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
				<td><div class="feature-detail"><span><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></span><span class="feature-detail-copy">ngspice en WebAssembly</span></div></td>
				<td><div class="feature-detail"><span><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></span><span class="feature-detail-copy">ngspice natif</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Non</span></td>
				<td><a href="../Simulation/">Feuilles de simulation, graphiques, mesures et exploration</a>.</td>
			</tr>
			<tr>
				<th scope="row">Simulation XSPICE pilotée par événements</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Non</span><sup><a href="#xspice-browser-note">1</a></sup></td>
				<td><div class="feature-detail"><span><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></span><span class="feature-detail-copy">Modèles de code fournis</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Non</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Fenêtres détachées des instruments virtuels</th>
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
				<td>Enregistrez à l’emplacement de votre choix dans Desktop ou auprès d’un fournisseur cloud connecté. La version pour navigateur utilisant des fichiers locaux télécharge la sortie. Voir <a href="../VHDL-output/">Sortie VHDL</a>.</td>
			</tr>
			<tr>
				<th scope="row">Dessins hiérarchiques répartis sur plusieurs fichiers</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td>Dans le navigateur, cette fonctionnalité nécessite un stockage cloud (Google Drive, Microsoft OneDrive ou Dropbox). Utilisez le <a href="../Hierarchical-Designs/">mode Projet</a> dans v4. Dans v3, utilisez les <a href="/v3/Using-multiple-sheet-schematics/#using-hierarchical-designs">anciennes commandes de hiérarchie</a>.</td>
			</tr>
			<tr>
				<th scope="row">Panneau Hiérarchie et sélecteur de fichiers de conception enfant</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Non</span></td>
				<td>Dans le navigateur, cette fonctionnalité nécessite un stockage cloud (Google Drive, Microsoft OneDrive ou Dropbox). Parcourez, recherchez et placez des dessins liés en mode Projet.</td>
			</tr>
			<tr>
				<th scope="row">Projet d’amplificateur stéréo fourni</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Oui</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Non</span></td>
				<td>Dans le navigateur, cette fonctionnalité nécessite un stockage cloud (Google Drive, Microsoft OneDrive ou Dropbox). L’exemple copie trois dessins liés dans un nouveau dossier de projet. Voir <a href="../Bundled-Examples/#stereo-transistor-headphone-amplifier-project">Exemples fournis</a>.</td>
			</tr>

			<tr class="comparison-table-section">
				<th scope="rowgroup" colspan="5">Plateformes et installation</th>
			</tr>
			<tr>
				<th scope="row">Prise en charge de Windows</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Complète</span></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Application native</span><span class="feature-detail-copy">L’installation de la version de bureau est prise en charge sous Windows.</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Complète</span></td>
				<td>Méthode d’installation recommandée sous Windows : <a href="https://apps.microsoft.com/detail/9NZQ1M56NM3V">Microsoft Store</a>.</td>
			</tr>
			<tr>
				<th scope="row">Prise en charge de Mac</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Complète</span></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Application native</span><span class="feature-detail-copy">Disponible dans l’App Store sur macOS.</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--partial"><span aria-hidden="true">!</span> Partiel</span></td>
				<td>TinyCAD v3 repose sur la compatibilité de Wine sous macOS.</td>
			</tr>
			<tr>
				<th scope="row">Prise en charge de Linux</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Complète</span></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Installation de l’application de bureau</span><span class="feature-detail-copy">Disponible dans le Snap Store ou sous forme de paquet .dep.</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--partial"><span aria-hidden="true">!</span> Partiel</span></td>
				<td>TinyCAD v3 repose sur la compatibilité de Wine sous Linux.</td>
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
				<td><div class="feature-detail"><span class="feature-detail-title">Oui</span><span class="feature-detail-copy">Boutiques d’applications et paquets d’installation.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Oui</span><span class="feature-detail-copy">Paquet d’installation requis.</span></div></td>
				<td></td>
			</tr>
		</tbody>
	</table>
</div>

<p id="xspice-browser-note"><sup>1</sup> Les versions pour navigateur peuvent ouvrir, pour les consulter, des dessins contenant des résultats XSPICE précédemment enregistrés. L’exécution de XSPICE nécessite TinyCAD Desktop.</p>
