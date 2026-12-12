---
layout: default
---
# Differenze tra funzionalità
{: #feature-differences}

Questa pagina riassume le principali differenze tra TinyCAD web e desktop.

<div class="comparison-legend" aria-label="Feature status legend">
	<span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Supportato</span>
	<span class="feature-pill feature-pill--partial"><span aria-hidden="true">!</span> Parziale</span>
	<span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Non disponibile</span>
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
		<caption>Confronto delle funzionalità tra TinyCAD nel browser, l'app desktop e TinyCAD v3.</caption>
		<thead>
			<tr>
				<th scope="col">Funzionalità</th>
				<th scope="col">TinyCAD (browser)</th>
				<th scope="col">TinyCAD (App)</th>
				<th scope="col">TinyCAD v3</th>
				<th scope="col">Note</th>
			</tr>
		</thead>
		<tbody>
			<tr class="comparison-table-section">
				<th scope="rowgroup" colspan="5">Modifica di base e librerie</th>
			</tr>
			<tr>
				<th scope="row">Modifica assistita dall'IA di simboli, librerie e circuiti</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td>Solo app desktop; l'assistente IA (chatbot) non è disponibile nella versione per browser. Connetti un provider di IA tramite Chat, usando una chiave API, un account ChatGPT idoneo o Ollama in locale. Vedi <a href="../AI-Assistant/">Configurazione dell'assistente IA e prompt</a>.</td>
			</tr>
			<tr>
				<th scope="row">Carica/Salva TinyCAD <code>.dsn</code> file</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td>TinyCAD web punta alla piena compatibilità del formato file con la versione desktop.</td>
			</tr>
			<tr>
				<th scope="row">Carica/Salva TinyCAD compresso <code>.dzn</code> file</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td>File di disegno basati su ZIP che contengono la configurazione della simulazione e, facoltativamente, i risultati. Vedi <a href="../Simulation/#dzn-simulation-drawings">file di simulazione</a>.</td>
			</tr>
			<tr>
				<th scope="row">Cartelle di progetto, pannello File e schede dei file</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td>Nel browser, è necessario usare l'archiviazione cloud (Google Drive, Microsoft OneDrive o Dropbox). Scegli una cartella direttamente in My Drive o nella cartella dell'app TinyCAD di OneDrive o Dropbox. Desktop e Workspace possono aprire una cartella locale. Trascina i file locali nel pannello File per copiarli nel progetto. Vedi <a href="../Projects/">Progetti</a>.</td>
			</tr>
			<tr>
				<th scope="row">Librerie personalizzate specifiche del progetto</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td>Nel browser, è necessario usare l'archiviazione cloud (Google Drive, Microsoft OneDrive o Dropbox). La modalità Progetto ricorda l'elenco delle librerie personalizzate per ogni cartella. Tutte le edizioni supportano anche le normali librerie personalizzate.</td>
			</tr>
			<tr>
				<th scope="row">Controllo del codice sorgente Git integrato</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td>Disponibile in modalità Progetto con Git installato. Vedi <a href="../Project-Source-Control/">Controllo del codice sorgente del progetto</a>.</td>
			</tr>
			<tr>
				<th scope="row">Formattazione Markdown nelle caselle di testo</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td>Le versioni precedenti usano testo semplice. Vedi <a href="../Text/#markdown-text-boxes">Caselle di testo Markdown</a>.</td>
			</tr>
			<tr>
				<th scope="row">Supporto delle lingue dell'interfaccia</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td>Vedi <a href="../Language-translation/">Traduzione della lingua</a>.</td>
			</tr>
			<tr>
				<th scope="row">Carica/Modifica libreria TinyCAD <code>.tclib</code> file</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td>Vedi <a href="../Custom-symbol-libraries/">librerie personalizzate</a>.</td>
			</tr>
			<tr>
				<th scope="row">Librerie di componenti/modelli incluse ed esplorazione degli esempi</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td>Vedi <a href="../Bundled-Libraries/">librerie incluse</a> ed <a href="../Bundled-Examples/">esempi</a>.</td>
			</tr>
			<tr>
				<th scope="row">Importa simboli da TinyCAD.net</th>
				<td><div class="feature-detail"><span class="feature-detail-title">Ricerca integrata</span><span class="feature-detail-copy">Cerca nell'app web. È possibile anche copiare e incollare.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Ricerca integrata</span><span class="feature-detail-copy">Cerca nell'app desktop. È possibile anche copiare e incollare.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Ricerca online</span><span class="feature-detail-copy">Cerca su TinyCAD.net, quindi copia e incolla nel desktop.</span></div></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Importa simboli da KiCad</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Disegni a più fogli</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Etichette</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Bus</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Forme e annotazioni</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Cerca nel disegno</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Verifica delle regole di progettazione</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td>Usa <a href="../Design-Rules-Check/">Strumenti → Verifica regole di progettazione</a> in Desktop. In TinyCAD Web, <a href="../Netlist-Editor/">esamina la netlist</a>.</td>
			</tr>
			<tr>
				<th scope="row">Genera netlist</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Imposta lo stile di più elementi</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td>L'app web consente di selezionare più elementi di annotazione e applicare uno stile e un riempimento comuni.</td>
			</tr>
			<tr>
				<th scope="row">Posizionamento automatico delle giunzioni</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Annulla/Ripeti</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td></td>
			</tr>

			<tr class="comparison-table-section">
				<th scope="rowgroup" colspan="5">Output e integrazione</th>
			</tr>
			<tr>
				<th scope="row">Stampa</th>
				<td><div class="feature-detail"><span class="feature-detail-title">Esportazione PDF</span><span class="feature-detail-copy">Stampa dal browser o da qualsiasi visualizzatore PDF.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Stampa diretta</span><span class="feature-detail-copy">Usa il driver della stampante del sistema operativo.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Stampa diretta</span><span class="feature-detail-copy">Usa il driver della stampante del sistema operativo.</span></div></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Esporta in immagine</th>
				<td><div class="feature-detail"><span class="feature-detail-title">SVG</span><span class="feature-detail-copy">Output vettoriale per browser e strumenti di progettazione moderni.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">SVG</span><span class="feature-detail-copy">Output vettoriale per browser e strumenti di progettazione moderni.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">PNG</span><span class="feature-detail-copy">Formato di esportazione raster.</span></div></td>
				<td>Sono disponibili online convertitori gratuiti da SVG a PNG.</td>
			</tr>
			<tr>
				<th scope="row">Esporta in PDF</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--partial"><span aria-hidden="true">!</span> Parziale</span></td>
				<td>Usa la stampa su PDF in TinyCAD v3.</td>
			</tr>

			<tr class="comparison-table-section">
				<th scope="rowgroup" colspan="5">Funzionalità avanzate</th>
			</tr>
			<tr>
				<th scope="row">Simulazione SPICE analogica integrata</th>
				<td><div class="feature-detail"><span><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></span><span class="feature-detail-copy">ngspice in WebAssembly</span></div></td>
				<td><div class="feature-detail"><span><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></span><span class="feature-detail-copy">ngspice nativo</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td><a href="../Simulation/">Fogli di simulazione, grafici, misure ed esplorazione</a>.</td>
			</tr>
			<tr>
				<th scope="row">Simulazione XSPICE basata su eventi</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span><sup><a href="#xspice-browser-note">1</a></sup></td>
				<td><div class="feature-detail"><span><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></span><span class="feature-detail-copy">Modelli di codice inclusi</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Finestre mobili degli strumenti virtuali</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Output dei file di simulazione SPICE</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Output dei file VHDL</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td>Salva in una destinazione scelta in Desktop o in un provider cloud connesso. L'edizione per browser con file locali scarica l'output. Vedi <a href="../VHDL-output/">Output VHDL</a>.</td>
			</tr>
			<tr>
				<th scope="row">Disegni gerarchici composti da più file</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td>Nel browser, è necessario usare l'archiviazione cloud (Google Drive, Microsoft OneDrive o Dropbox). Usa <a href="../Hierarchical-Designs/">la modalità Progetto</a> in v4. In v3, usa i <a href="/v3/Using-multiple-sheet-schematics/#using-hierarchical-designs">comandi gerarchici legacy</a>.</td>
			</tr>
			<tr>
				<th scope="row">Pannello Gerarchia e selettore dei file di progetto figlio</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td>Nel browser, è necessario usare l'archiviazione cloud (Google Drive, Microsoft OneDrive o Dropbox). Sfoglia, cerca e inserisci disegni collegati in modalità Progetto.</td>
			</tr>
			<tr>
				<th scope="row">Progetto di amplificatore stereo incluso</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td>Nel browser, è necessario usare l'archiviazione cloud (Google Drive, Microsoft OneDrive o Dropbox). L'esempio copia tre disegni collegati in una nuova cartella di progetto. Vedi <a href="../Bundled-Examples/#stereo-transistor-headphone-amplifier-project">Esempi inclusi</a>.</td>
			</tr>

			<tr class="comparison-table-section">
				<th scope="rowgroup" colspan="5">Piattaforme e installazione</th>
			</tr>
			<tr>
				<th scope="row">Supporto Windows</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Completo</span></td>
				<td><div class="feature-detail"><span class="feature-detail-title">App nativa</span><span class="feature-detail-copy">L'installazione desktop è supportata su Windows.</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Completo</span></td>
				<td>Metodo di installazione consigliato su Windows: <a href="https://apps.microsoft.com/detail/9NZQ1M56NM3V">Microsoft Store</a>.</td>
			</tr>
			<tr>
				<th scope="row">Supporto Mac</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Completo</span></td>
				<td><div class="feature-detail"><span class="feature-detail-title">App nativa</span><span class="feature-detail-copy">Disponibile sull'App Store per macOS.</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--partial"><span aria-hidden="true">!</span> Parziale</span></td>
				<td>TinyCAD v3 si affida alla compatibilità di Wine su macOS.</td>
			</tr>
			<tr>
				<th scope="row">Supporto Linux</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Completo</span></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Installazione desktop</span><span class="feature-detail-copy">Disponibile nello Snap Store o tramite pacchetto .dep.</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--partial"><span aria-hidden="true">!</span> Parziale</span></td>
				<td>TinyCAD v3 si affida alla compatibilità di Wine su Linux.</td>
			</tr>
			<tr>
				<th scope="row">Supporto Chrome OS</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Supporto per telefoni/tablet</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--partial"><span aria-hidden="true">!</span> Parziale</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td>È possibile usare il browser, ma per un flusso di lavoro agevole è comunque necessario un mouse o una penna.</td>
			</tr>
			<tr>
				<th scope="row">Installazione richiesta</th>
				<td><div class="feature-detail"><span class="feature-detail-title">No</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Sì</span><span class="feature-detail-copy">App Store e pacchetti di installazione.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Sì</span><span class="feature-detail-copy">È necessario un pacchetto di installazione.</span></div></td>
				<td></td>
			</tr>
		</tbody>
	</table>
</div>

<p id="xspice-browser-note"><sup>1</sup> Le versioni per browser possono aprire per la visualizzazione disegni contenenti risultati XSPICE salvati in precedenza. Per eseguire XSPICE è necessario TinyCAD Desktop.</p>
