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
				<th scope="col">TinyCAD (app)</th>
				<th scope="col">TinyCAD v3</th>
				<th scope="col">Note</th>
				</tr>
		</thead>
		<tbody>
			<tr class="comparison-table-section">
				<th scope="rowgroup" colspan="5">Modifica e librerie di base</th>
			</tr>
			<tr>
				<th scope="row">Modifica assistita dall'IA di simboli, librerie e circuiti</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td>Solo nell'app desktop; l'assistente IA (chatbot) non è disponibile nella versione browser. Collega un provider IA tramite Chat, usando una chiave API, un account ChatGPT idoneo o Ollama in locale. Vedi <a href="../AI-Assistant/">Configurazione dell'assistente IA e prompt</a>.</td>
		</tr>
		<tr>
				<th scope="row">Carica/Salva file TinyCAD <code>.dsn</code></th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td>TinyCAD web punta alla piena compatibilità del formato dei file con la versione desktop.</td>
		</tr>
		<tr>
				<th scope="row">Carica/Salva file TinyCAD compressi <code>.dzn</code></th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td>File di disegno basati su ZIP che contengono la configurazione della simulazione e risultati facoltativi. Vedi <a href="../Simulation/#dzn-simulation-drawings">file di simulazione</a>.</td>
		</tr>
		<tr>
				<th scope="row">Cartelle di progetto, pannello File e schede dei file</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td>Nel browser, è necessario usare un archivio cloud (Google Drive, Microsoft OneDrive o Dropbox). Scegli una cartella direttamente in My Drive o all'interno della cartella dell'app TinyCAD su OneDrive o Dropbox. Desktop e Workspace possono aprire una cartella locale. Trascina i file locali nel pannello File per copiarli nel progetto. Vedi <a href="../Projects/">Progetti</a>.</td>
			</tr>
			<tr>
				<th scope="row">Librerie personalizzate specifiche del progetto</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td>Nel browser, è necessario usare un archivio cloud (Google Drive, Microsoft OneDrive o Dropbox). La modalità Progetto ricorda l'elenco delle librerie personalizzate per ciascuna cartella. Tutte le edizioni supportano anche le normali librerie personalizzate.</td>
			</tr>
			<tr>
				<th scope="row">Controllo versione Git integrato</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td>Disponibile in modalità Progetto con Git installato. Vedi <a href="../Project-Source-Control/">Controllo versione del progetto</a>.</td>
		</tr>
		<tr>
				<th scope="row">Formattazione Markdown nelle caselle di testo</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td>Le versioni precedenti usano testo semplice. Vedi <a href="../Text/#markdown-text-boxes">caselle di testo Markdown</a>.</td>
		</tr>
		<tr>
				<th scope="row">Supporto delle lingue dell'interfaccia</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td>Vedi <a href="../Language-translation/">Traduzione della lingua</a>.</td>
		</tr>
		<tr>
				<th scope="row">Carica/Modifica file di libreria TinyCAD <code>.tclib</code></th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td>Vedi <a href="../Custom-symbol-libraries/">librerie personalizzate</a>.</td>
		</tr>
			<tr>
				<th scope="row">Librerie di apparecchiature/modelli incluse e browser di esempi</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td>Vedi <a href="../Bundled-Libraries/">librerie incluse</a> e <a href="../Bundled-Examples/">esempi</a>.</td>
		</tr>
		<tr>
				<th scope="row">Importa simboli da TinyCAD.net</th>
				<td><div class="feature-detail"><span class="feature-detail-title">Ricerca integrata</span><span class="feature-detail-copy">Cerca nell'app web. Funzionano anche il copia e incolla.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Ricerca integrata</span><span class="feature-detail-copy">Cerca nell'app desktop. Funzionano anche il copia e incolla.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Ricerca online</span><span class="feature-detail-copy">Cerca su TinyCAD.net, quindi copia e incolla nell'app desktop.</span></div></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Importa simboli da KiCAD</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Disegni multi-foglio</th>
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
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td></td>
		</tr>
		<tr>
				<th scope="row">Genera netlist</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td></td>
		</tr>
		<tr>
				<th scope="row">Imposta lo stile per più elementi</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td>L'app web supporta la selezione di più elementi di annotazione e l'applicazione di uno stile e di un riempimento comuni.</td>
		</tr>
		<tr>
				<th scope="row">Posizionamento automatico delle giunzioni</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td></td>
		</tr>
			<tr>
				<th scope="row">Annulla/Ripristina</th>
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
				<td><div class="feature-detail"><span class="feature-detail-title">Stampa diretta</span><span class="feature-detail-copy">Usa il driver di stampa del sistema operativo.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Stampa diretta</span><span class="feature-detail-copy">Usa il driver di stampa del sistema operativo.</span></div></td>
				<td></td>
		</tr>
		<tr>
				<th scope="row">Esporta come immagine</th>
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
				<th scope="row">Simulazione analogica SPICE integrata</th>
				<td><div class="feature-detail"><span><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></span><span class="feature-detail-copy">ngspice WebAssembly</span></div></td>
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
				<th scope="row">Finestre separate degli strumenti virtuali</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td></td>
		</tr>
		<tr>
				<th scope="row">Output di file di simulazione SPICE</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td></td>
		</tr>
		<tr>
				<th scope="row">Output di file VHDL</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td>Salva in una destinazione scelta in Desktop o presso un provider cloud connesso. L'edizione browser con file locali scarica l'output. Vedi <a href="../VHDL-output/">Output VHDL</a>.</td>
		</tr>
		<tr>
				<th scope="row">Disegni gerarchici composti da più file</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td>Nel browser, è necessario usare un archivio cloud (Google Drive, Microsoft OneDrive o Dropbox). Usa <a href="../Hierarchical-Designs/">la modalità Progetto</a> in v4. In v3, usa i <a href="/v3/Using-multiple-sheet-schematics/#using-hierarchical-designs">comandi gerarchici legacy</a>.</td>
		</tr>
		<tr>
				<th scope="row">Pannello Gerarchia e selettore dei file di progetto figlio</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td>Nel browser, è necessario usare un archivio cloud (Google Drive, Microsoft OneDrive o Dropbox). Sfoglia, cerca e posiziona disegni collegati in modalità Progetto.</td>
		</tr>
		<tr>
				<th scope="row">Progetto di amplificatore stereo incluso</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sì</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td>Nel browser, è necessario usare un archivio cloud (Google Drive, Microsoft OneDrive o Dropbox). L'esempio copia tre disegni collegati in una nuova cartella di progetto. Vedi <a href="../Bundled-Examples/#stereo-transistor-headphone-amplifier-project">Esempi inclusi</a>.</td>
		</tr>

			<tr class="comparison-table-section">
				<th scope="rowgroup" colspan="5">Piattaforme e installazione</th>
		</tr>
		<tr>
				<th scope="row">Supporto Windows</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Completo</span></td>
				<td><div class="feature-detail"><span class="feature-detail-title">App nativa</span><span class="feature-detail-copy">Installazione desktop supportata su Windows.</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Completo</span></td>
				<td>Metodo di installazione consigliato su Windows: <a href="https://apps.microsoft.com/detail/9NZQ1M56NM3V">Microsoft Store</a>.</td>
		</tr>
		<tr>
				<th scope="row">Supporto Mac</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Completo</span></td>
				<td><div class="feature-detail"><span class="feature-detail-title">App nativa</span><span class="feature-detail-copy">Disponibile su macOS nell'App Store.</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--partial"><span aria-hidden="true">!</span> Parziale</span></td>
				<td>TinyCAD v3 si basa sulla compatibilità di Wine su macOS.</td>
		</tr>
		<tr>
				<th scope="row">Supporto Linux</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Completo</span></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Installazione desktop</span><span class="feature-detail-copy">Disponibile nello Snap Store o tramite pacchetto .dep.</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--partial"><span aria-hidden="true">!</span> Parziale</span></td>
				<td>TinyCAD v3 si basa sulla compatibilità di Wine su Linux.</td>
		</tr>
		<tr>
				<th scope="row">Supporto Chrome OS </th>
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
				<td>È possibile usare il browser, ma per lavorare agevolmente è comunque necessario un mouse o una penna.</td>
		</tr>
		<tr>
				<th scope="row">Installazione richiesta</th>
				<td><div class="feature-detail"><span class="feature-detail-title">No</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Sì</span><span class="feature-detail-copy">App Store e pacchetti di installazione.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Sì</span><span class="feature-detail-copy">È richiesto un pacchetto di installazione.</span></div></td>
		<td></td>
		</tr>
		</tbody>
	</table>
</div>

<p id="xspice-browser-note"><sup>1</sup> Le versioni browser possono aprire per la visualizzazione disegni con risultati XSPICE salvati in precedenza. Per eseguire XSPICE è necessario TinyCAD Desktop.</p>

- Torna a [Riferimento](../Reference/)
- Torna a [contenuti v4](../CONTENTS/)
