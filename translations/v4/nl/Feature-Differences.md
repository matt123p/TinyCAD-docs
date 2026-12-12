---
layout: default
---
# Functieverschillen
{: #feature-differences}

Deze pagina geeft een overzicht van de belangrijkste verschillen tussen TinyCAD web en desktop.

<div class="comparison-legend" aria-label="Feature status legend">
	<span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ondersteund</span>
	<span class="feature-pill feature-pill--partial"><span aria-hidden="true">!</span> Gedeeltelijk</span>
	<span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Niet beschikbaar</span>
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
			<caption>Functievergelijking van TinyCAD in de browser, de desktop-app en TinyCAD v3.</caption>
		<thead>
			<tr>
				<th scope="col">Functie</th>
				<th scope="col">TinyCAD (browser)</th>
				<th scope="col">TinyCAD (App)</th>
				<th scope="col">TinyCAD v3</th>
				<th scope="col">Opmerkingen</th>
				</tr>
		</thead>
		<tbody>
			<tr class="comparison-table-section">
				<th scope="rowgroup" colspan="5">Bewerking en bibliotheken</th>
			</tr>
			<tr>
				<th scope="row">AI-ondersteunde bewerking van symbolen, bibliotheken en schakelingen</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nee</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nee</span></td>
				<td>Alleen de desktop-app; de AI-assistent (chatbot) is niet beschikbaar in de browserversie. Verbind een AI-provider via Chat, met een API-sleutel, een geschikt ChatGPT-account of lokale Ollama. Zie <a href="../AI-Assistant/">AI-assistent instellen en prompts</a>.</td>
		</tr>
		<tr>
				<th scope="row">TinyCAD-bestanden <code>.dsn</code> laden/opslaan</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td>TinyCAD web streeft naar volledige compatibiliteit van bestandsindelingen met de desktopversie.</td>
		</tr>
		<tr>
				<th scope="row">Gecomprimeerde TinyCAD-bestanden <code>.dzn</code> laden/opslaan</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nee</span></td>
				<td>ZIP-tekenbestanden met simulatie-instellingen en optionele resultaten. Zie <a href="../Simulation/#dzn-simulation-drawings">simulatiebestanden</a>.</td>
		</tr>
		<tr>
				<th scope="row">Projectmappen, deelvenster Bestanden en bestandstabbladen</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nee</span></td>
				<td>In de browser is hiervoor cloudopslag nodig (Google Drive, Microsoft OneDrive of Dropbox). Kies een map rechtstreeks in Mijn Drive of in de OneDrive- of Dropbox-appmap van TinyCAD. Desktop en Workspace kunnen een lokale map openen. Sleep lokale bestanden naar het deelvenster Bestanden om ze naar het project te kopiëren. Zie <a href="../Projects/">Projecten</a>.</td>
			</tr>
			<tr>
				<th scope="row">Projectspecifieke aangepaste bibliotheken</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nee</span></td>
				<td>In de browser is hiervoor cloudopslag nodig (Google Drive, Microsoft OneDrive of Dropbox). De projectmodus onthoudt voor elke map de lijst met aangepaste bibliotheken. Alle edities ondersteunen ook gewone aangepaste bibliotheken.</td>
		</tr>
				<tr>
				<th scope="row">Geïntegreerd Git-broncodebeheer</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nee</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nee</span></td>
				<td>Beschikbaar in de projectmodus wanneer Git is geïnstalleerd. Zie <a href="../Project-Source-Control/">Projectbroncodebeheer</a>.</td>
		</tr>
				<tr>
				<th scope="row">Markdown-opmaak in tekstvakken</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nee</span></td>
				<td>Eerdere versies gebruiken platte tekst. Zie <a href="../Text/#markdown-text-boxes">Markdown-tekstvakken</a>.</td>
		</tr>
				<tr>
				<th scope="row">Taalondersteuning van de interface</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nee</span></td>
				<td>Zie <a href="../Language-translation/">Taalvertaling</a>.</td>
		</tr>
				<tr>
				<th scope="row">TinyCAD-bibliotheekbestanden <code>.tclib</code> laden/bewerken</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td>Zie <a href="../Custom-symbol-libraries/">aangepaste bibliotheken</a>.</td>
		</tr>
				<tr>
				<th scope="row">Meegeleverde apparatuur-/modelbibliotheken en voorbeeldenbrowser</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nee</span></td>
				<td>Zie <a href="../Bundled-Libraries/">meegeleverde bibliotheken</a> en <a href="../Bundled-Examples/">voorbeelden</a>.</td>
		</tr>
				<tr>
				<th scope="row">Symbolen importeren uit TinyCAD.net</th>
				<td><div class="feature-detail"><span class="feature-detail-title">Ingebouwde zoekfunctie</span><span class="feature-detail-copy">Zoek in de webapp. Kopiëren en plakken werkt ook.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Ingebouwde zoekfunctie</span><span class="feature-detail-copy">Zoek in de desktop-app. Kopiëren en plakken werkt ook.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Online zoeken</span><span class="feature-detail-copy">Zoek op TinyCAD.net en kopieer en plak de resultaten vervolgens naar de desktop-app.</span></div></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Symbolen uit KiCad importeren</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nee</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Tekeningen met meerdere bladen</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Labels</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td></td>
		</tr>
			<tr>
				<th scope="row">Bussen</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td></td>
		</tr>
		<tr>
				<th scope="row">Vormen en annotaties</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td></td>
		</tr>
			<tr>
				<th scope="row">Tekening doorzoeken</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td></td>
		</tr>
			<tr>
				<th scope="row">Ontwerpregelcontrole (Design Rules Check)</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nee</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td>Gebruik <a href="../Design-Rules-Check/">Tools → Check Design Rules</a> in Desktop. In TinyCAD Web kunt u <a href="../Netlist-Editor/">de netlijst inspecteren</a>.</td>
		</tr>
			<tr>
				<th scope="row">Netlijst genereren</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td></td>
		</tr>
		<tr>
				<th scope="row">Stijl toepassen op meerdere items</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nee</span></td>
				<td>De webapp ondersteunt het selecteren van meerdere annotatie-items en het toepassen van een gedeelde stijl en vulling.</td>
		</tr>
			<tr>
				<th scope="row">Automatische plaatsing van knooppunten</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td></td>
		</tr>
			<tr>
				<th scope="row">Ongedaan maken/opnieuw uitvoeren</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td></td>
		</tr>

			<tr class="comparison-table-section">
				<th scope="rowgroup" colspan="5">Uitvoer en integratie</th>
		</tr>
		<tr>
				<th scope="row">Afdrukken</th>
				<td><div class="feature-detail"><span class="feature-detail-title">PDF-export</span><span class="feature-detail-copy">Afdrukken vanuit de browser of een willekeurige PDF-viewer.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Direct afdrukken</span><span class="feature-detail-copy">Gebruikt het printerstuurprogramma van het besturingssysteem.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Direct afdrukken</span><span class="feature-detail-copy">Gebruikt het printerstuurprogramma van het besturingssysteem.</span></div></td>
				<td></td>
		</tr>
		<tr>
				<th scope="row">Exporteren als afbeelding</th>
				<td><div class="feature-detail"><span class="feature-detail-title">SVG</span><span class="feature-detail-copy">Vectoruitvoer voor browsers en moderne ontwerptools.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">SVG</span><span class="feature-detail-copy">Vectoruitvoer voor browsers en moderne ontwerptools.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">PNG</span><span class="feature-detail-copy">Rasterexportindeling.</span></div></td>
				<td>Gratis SVG-naar-PNG-converters zijn online beschikbaar.</td>
		</tr>
		<tr>
				<th scope="row">Exporteren naar PDF</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--partial"><span aria-hidden="true">!</span> Gedeeltelijk</span></td>
				<td>Gebruik afdrukken naar PDF in TinyCAD v3.</td>
		</tr>

			<tr class="comparison-table-section">
				<th scope="rowgroup" colspan="5">Geavanceerde functies</th>
		</tr>
				<tr>
				<th scope="row">Geïntegreerde analoge SPICE-simulatie</th>
				<td><div class="feature-detail"><span><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></span><span class="feature-detail-copy">WebAssembly ngspice</span></div></td>
				<td><div class="feature-detail"><span><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></span><span class="feature-detail-copy">Native ngspice</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nee</span></td>
				<td><a href="../Simulation/">Simulatiebladen, grafieken, metingen en verkenning</a>.</td>
		</tr>
			<tr>
				<th scope="row">Gebeurtenisgestuurde XSPICE-simulatie</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nee</span><sup><a href="#xspice-browser-note">1</a></sup></td>
				<td><div class="feature-detail"><span><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></span><span class="feature-detail-copy">Meegeleverde codemodellen</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nee</span></td>
				<td></td>
		</tr>
			<tr>
				<th scope="row">Pop-outvensters voor virtuele instrumenten</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nee</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nee</span></td>
				<td></td>
		</tr>
			<tr>
				<th scope="row">SPICE-simulatiebestandsuitvoer</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td></td>
		</tr>
		<tr>
				<th scope="row">VHDL-bestandsuitvoer</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td>Sla op op een gekozen locatie in Desktop of bij een verbonden cloudprovider. De browsereditie met lokale bestanden downloadt de uitvoer. Zie <a href="../VHDL-output/">VHDL-uitvoer</a>.</td>
		</tr>
			<tr>
				<th scope="row">Hiërarchische tekeningen met meerdere bestanden</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td>In de browser is hiervoor cloudopslag nodig (Google Drive, Microsoft OneDrive of Dropbox). Gebruik <a href="../Hierarchical-Designs/">Projectmodus</a> in v4. Gebruik in v3 de <a href="/v3/Using-multiple-sheet-schematics/#using-hierarchical-designs">verouderde hiërarchieopdrachten</a>.</td>
			</tr>
		<tr>
				<th scope="row">Hiërarchiepaneel en bestandskiezer voor onderliggende ontwerpen</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nee</span></td>
				<td>In de browser is hiervoor cloudopslag nodig (Google Drive, Microsoft OneDrive of Dropbox). Blader, zoek en plaats gekoppelde tekeningen in de projectmodus.</td>
		</tr>
		<tr>
				<th scope="row">Meegeleverd stereoversterkerproject</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nee</span></td>
				<td>In de browser is hiervoor cloudopslag nodig (Google Drive, Microsoft OneDrive of Dropbox). Het voorbeeld kopieert drie gekoppelde tekeningen naar een nieuwe projectmap. Zie <a href="../Bundled-Examples/#stereo-transistor-headphone-amplifier-project">Meegeleverde voorbeelden</a>.</td>
		</tr>

			<tr class="comparison-table-section">
				<th scope="rowgroup" colspan="5">Platform en installatie</th>
		</tr>
		<tr>
				<th scope="row">Windows-ondersteuning</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Volledig</span></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Native app</span><span class="feature-detail-copy">Desktopinstallatie ondersteund op Windows.</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Volledig</span></td>
				<td>Aanbevolen installatiemethode op Windows: <a href="https://apps.microsoft.com/detail/9NZQ1M56NM3V">Microsoft Store</a>.</td>
		</tr>
			<tr>
				<th scope="row">Mac-ondersteuning</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Volledig</span></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Native app</span><span class="feature-detail-copy">Verkrijgbaar in de App Store voor macOS.</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--partial"><span aria-hidden="true">!</span> Gedeeltelijk</span></td>
				<td>TinyCAD v3 is op macOS afhankelijk van Wine-compatibiliteit.</td>
		</tr>
			<tr>
				<th scope="row">Linux-ondersteuning</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Volledig</span></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Desktopinstallatie</span><span class="feature-detail-copy">Verkrijgbaar in de Snap Store of als .dep-pakket.</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--partial"><span aria-hidden="true">!</span> Gedeeltelijk</span></td>
				<td>TinyCAD v3 is op Linux afhankelijk van Wine-compatibiliteit.</td>
		</tr>
			<tr>
				<th scope="row">Chrome OS-ondersteuning</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nee</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nee</span></td>
				<td></td>
		</tr>
			<tr>
				<th scope="row">Ondersteuning voor telefoons/tablets</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--partial"><span aria-hidden="true">!</span> Gedeeltelijk</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nee</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nee</span></td>
				<td>Gebruik in de browser is mogelijk, maar voor een vlotte workflow is nog steeds een muis of stylus nodig.</td>
		</tr>
		<tr>
				<th scope="row">Installatie vereist</th>
				<td><div class="feature-detail"><span class="feature-detail-title">Nee</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Ja</span><span class="feature-detail-copy">App Stores en installatiepakketten.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Ja</span><span class="feature-detail-copy">Installatiepakket vereist.</span></div></td>
				<td></td>
		</tr>
		</tbody>
	</table>
</div>

<p id="xspice-browser-note"><sup>1</sup> Browserversies kunnen tekeningen met eerder opgeslagen XSPICE-resultaten openen om deze te bekijken. Voor het uitvoeren van XSPICE is TinyCAD Desktop vereist.</p>
