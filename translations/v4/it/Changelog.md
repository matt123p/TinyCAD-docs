---
layout: default
---
# Registro delle modifiche di TinyCAD
{: #tinycad-changelog}

## In arrivo
{: #unreleased}

- Connettiti a [Google Drive, Microsoft OneDrive o Dropbox](../Cloud-storage/) dal menu dell'account. OneDrive e Dropbox utilizzano una cartella dedicata dell'app TinyCAD; Google Drive utilizza l'accesso per singolo file. TinyCAD ti chiede di accedere quando apri un file cloud da un provider disconnesso. Puoi anche accedere direttamente dal selettore dei progetti. È possibile connettere un solo provider alla volta. Un discreto indicatore di attività mostra le operazioni cloud in sospeso.
- **File → Open** e **Open Recent** restano disponibili all'interno di un progetto. I file esterni al progetto si aprono in una finestra o scheda separata nelle edizioni Browser, Desktop e Workspace.
- Le traduzioni dell'interfaccia coprono tutte e nove le lingue supportate, inclusi Controllo del codice sorgente del progetto, simulazione e controlli di connessione AI.

- La [modalità Progetto](../Projects/) è disponibile in Desktop, Workspace e con Google Drive, Microsoft OneDrive o Dropbox. Trascina i file locali nell'esplora progetti per copiarli nel progetto o in una sottocartella. Nell'archiviazione cloud del browser, usa **Open Project** per aprire, creare o spostare un progetto nel Cestino.
- La [pagina di benvenuto](../Getting-started/#welcome-page) e i menu File mostrano separatamente i progetti recenti e i disegni autonomi. La pagina di benvenuto include anche guide e assistenza della community.
- I [progetti gerarchici](../Hierarchical-Designs/) possono collegarsi ai disegni all'interno di un progetto. Esplora il pannello **Hierarchy** e usa [Controllo delle regole di progettazione](../Design-Rules-Check/) per individuare gli errori nei file collegati. Esplora una gerarchia funzionante nell'[esempio di amplificatore stereo](../Bundled-Examples/#stereo-transistor-headphone-amplifier-project).
- Il [Controllo del codice sorgente](../Project-Source-Control/) di Desktop include un grafico dei branch e controlli per creare, cambiare e unire branch.
- Modifica il [tipo e la dimensione del carattere degli attributi dei simboli](../Component-properties/#change-the-font-and-size-of-symbol-attributes) per i simboli selezionati oppure imposta valori predefiniti per l'intero disegno. Usa [Proprietà del filo](../Netlist-Editor/) per modificare il tipo della rete connessa.
- Usa **Save As** per scegliere dove salvare [distinte base](../Bill-Of-Materials/), [netlist](../Generate-Netlist/) e [file VHDL](../VHDL-output/) in Desktop, Workspace e nell'archiviazione cloud connessa. I progetti Desktop ricordano le destinazioni di esportazione per ogni schema. La barra degli strumenti del browser raggruppa SVG e PDF sotto **Export** e l'output netlist, SPICE e VHDL sotto **Generate**.

## v4.1.2 — 24 novembre 2026
{: #v412--24-november-2026}
{: #v412}

Questa versione ripristina la stampa diretta su Windows, migliora i nomi dei simboli della libreria standard e amplia il catalogo di modelli SPICE incluso.

### Stampa e impostazione della pagina
{: #printing-and-page-setup}

- [L'anteprima di stampa di Desktop](../Printing/) consente di selezionare i fogli e salvare le impostazioni di stampante, formato carta, orientamento, copie, modalità colore e fronte-retro. **Print** invia i fogli selezionati direttamente alla stampante scelta o a quella predefinita del sistema.
- **Advanced Print…** apre un PDF dei fogli selezionati. Su Linux, TinyCAD apre anche la finestra di dialogo di stampa del sistema e lascia aperto il PDF se annulli. La stampa diretta funziona anche avviando TinyCAD da strumenti come VS Code Snap su GNOME Wayland.
- [Formato pagina](../Page-Size/) accetta dimensioni in millimetri o pollici.

### Simboli ed esempi
{: #symbols-and-examples}

- I simboli della libreria standard appena inseriti mostrano per impostazione predefinita il campo **Name** modificabile. Sono state rimosse le didascalie dei nomi duplicate dalla grafica.
- I disegni inclusi di apparecchiature e reti dimostrano la formattazione Markdown nelle note.

### Simulazione
{: #simulation}

- Cerca offline i [modelli SPICE inclusi](../Bundled-SPICE-Models/) nell'editor dei simboli o su un componente posizionato. Tutti i 29 simboli SPICE essentials hanno modelli collegati e mappature dei pin preimpostate, inclusi i modelli OpenJellyBean per LM358 e LM324.
- Se viene richiesto supporto SPICE, l'[assistente AI](../AI-Assistant/) desktop può cercare nel catalogo, esaminare il testo dei modelli e le mappature dei pin, nonché allegare o impostare un modello.
- L'[importazione di simboli KiCad](../Importing-Symbols-from-KiCAD/) conserva i modelli SPICE incorporati o associati supportati come definizioni Custom modificabili, incluse le mappature dei pin e le sostituzioni dei parametri.
- I componenti standard dei tutorial SPICE e XSPICE utilizzano modelli collegati e conservano i risultati di simulazione originali.

[Download della versione](https://github.com/matt123p/TinyCADv4/releases/tag/v4.1.2)

## v4.1.1 — 20 novembre 2026
{: #v411--20-november-2026}
{: #v411}

- Risolto il problema di avvio di Linux Snap includendo le librerie di runtime di Electron e utilizzando XWayland sui desktop Wayland.

[Download della versione](https://github.com/matt123p/TinyCADv4/releases/tag/v4.1.1)

## v4.1.0 — 18 novembre 2026
{: #v410--18-november-2026}
{: #v410}

### Aggiunto
{: #added}

- [Modifica assistita dall'AI di simboli, librerie e circuiti](../AI-Assistant/), con schede tecniche/immagini allegate, ricerca di simboli inclusi e online, modifiche dirette al documento attivo, modifiche annullabili, impostazioni di provider/modello e connessioni locali a Ollama.

- [Simulazione integrata](../Simulation/) con ngspice locale nel browser e in Desktop, con analisi del punto di lavoro, transitoria, AC, scansione DC, rumore, funzione di trasferimento e poli-zeri. [XSPICE](../XSPICE/) a eventi è supportato in Desktop.
- [Sorgenti, sonde e strumenti virtuali](../Simulation-Sources-and-Instruments/), inclusi oscilloscopi, multimetri, generatori di funzioni e alimentatori da banco.
- [Circuit Explorer](../Simulation-Charts-and-Measurements/) per la regolazione, le scansioni, le misure denominate, i requisiti, le sovrapposizioni DC, gli studi di tolleranza, i casi di test e le verifiche di potenza/sollecitazione.
- Disegni [`.dzn` compressi](../Simulation/#dzn-simulation-drawings) che contengono insieme circuito, modelli, impostazioni di simulazione e risultati facoltativi. La cronologia delle esecuzioni e l'esportazione dei risultati consentono il confronto e la condivisione; salvando senza risultati si crea una copia più piccola.
- [Librerie incluse](../Bundled-Libraries/) per layout di rete, schede embedded e moduli smart home, audio, apparecchiature di laboratorio, motori/movimento e pianificazione solare/batterie, insieme a raccolte SPICE modellate, logiche, funzionali e di sensori. Selezionale nella scheda Standard del selettore di librerie.
- [Sette esempi di disegno modificabili](../Bundled-Examples/), relativi all'amplificatore a transistor originale, a una rete aziendale, a una stazione ESP32 per clima/display, a una casa con impianto solare e batteria, a uno studio per podcast, a un banco di laboratorio e a un banco di controllo motori, con simboli incorporati e spiegazioni.
- [Tutorial SPICE e XSPICE](../Simulation-Tutorials/): undici capitoli analogici e sei digitali, con 28 disegni eseguibili distinti, definizioni di modelli, impostazioni di analisi e acquisizioni di riferimento conservate.
- [Riordino del layout](../Layout-Tidy-Up/) per fogli interi o elementi selezionati, con intensità Bassa/Media/Alta, annullamento, controlli delle connessioni e un singolo comando Annulla.

### Modificato
{: #changed}

- Apri esempio e Spiegazione sono nella barra del titolo del browser. Desktop offre File → Open Example e View → View Explanation.
- Il menu View di Desktop include Show Charts; il menu Simulation della barra degli strumenti mantiene l'interruttore dei grafici.
- Il layout automatico è accanto a Simulation nella barra degli strumenti ed è disponibile anche nel menu Tools di Desktop.

### Corretto
{: #fixed}

- Ripristinata l'anteprima trascinabile della grafica dei componenti nei risultati del selettore Standard, My Libraries e Online.
- Ridotte a dimensioni pratiche per il layout di pagina le grafiche di controller embedded, sensori e display, preservando l'identità dei pin e la posizione dei cablaggi.
- Impedita la creazione di connessioni indesiderate alle estremità dei fili, alle pieghe o alle prese in seguito alle modifiche di layout; migliorate le uscite dei pin e rimossi i percorsi inutilmente tortuosi.
- Rimossi i piccoli riquadri delle etichette dei terminali che si sovrapponevano al testo nei simboli di laboratorio e controllo del movimento e aggiornati gli esempi interessati.
- Migliorati i messaggi di errore e la diagnostica della simulazione, le esecuzioni dell'amplificatore nel browser, le finestre separate dei grafici e i pannelli indipendenti di spiegazione degli esempi.
- Applicato il colore di sfondo della pagina quando i righelli sono nascosti e corretto un arresto anomalo nella selezione di un pin nascosto.

### Manuale
{: #manual}

- Aggiunta una [guida alle immagini](../Images/) che illustra copia e incolla, importazione di file e conversione di formato, proporzioni fisse, ritaglio dei pixel e salvataggio delle immagini insieme al disegno.

- Aggiunta una [guida completa all'assistente AI](../AI-Assistant/), che illustra la creazione di simboli/librerie e circuiti, la configurazione dei provider con schermate, Ollama locale, allegati ai documenti, esempi di prompt e revisione dei risultati generati.

- Aggiunte guide per trovare e usare le librerie e gli esempi inclusi; la descrizione di SPICE incentrata solo sull'esportazione è stata sostituita dal flusso di lavoro della simulazione integrata.
- Aggiunti riferimenti per analisi, modelli, strumenti, grafici, misure e risoluzione dei problemi, con collegamenti alla documentazione ufficiale di ngspice e XSPICE.
- Inclusi i corsi esistenti completi, i disegni/netlist scaricabili e dieci video dimostrativi su librerie, esempi, riordino del layout, connessioni multi-foglio e SPICE.
- Chiarite le [differenze tra le funzionalità](../Feature-Differences/), inclusa la compatibilità di `.dzn` e dei riquadri di testo Markdown, nonché il supporto XSPICE nel browser.
- Aggiornato il manuale in tutte e otto le lingue supportate, inclusi navigazione, nuove pagine di riferimento, testo dei tutorial e didascalie dei video.

[Download della versione](https://github.com/matt123p/TinyCADv4/releases/tag/v4.1.0)

## v4.0.11
{: #v4011}
{: #v4011}

Questa versione aggiunge note Markdown formattate, output vettoriale SVG e controlli per il instradamento dei fili.

- [Riquadri di testo Markdown](../Text/#markdown-text-boxes): note formattate con elenchi, elenchi di attività e blocchi di codice; lo stesso renderer vettoriale per il disegno, l'esportazione SVG e PDF.
- La formattazione del sorgente in tempo reale mantiene visibili i marcatori modificabili e segue il carattere di base scelto, con posizionamento del cursore, selezione e ritorno a capo corrispondenti.
- [Modalità di instradamento dei fili](../Wires/#wire-routing-modes): selettore compatto per instradamento a 90°, 45° e libero, che conserva un'anteprima attiva.
- Il pulsante della lente d'ingrandimento compare solo dopo aver toccato l'area di disegno.

## v4.0.10 — 6 novembre 2026
{: #v4010--6-november-2026}
{: #v4010}

- Mantiene visibile la barra degli strumenti dell'editor quando i pannelli delle librerie o degli schemi richiedono più spazio verticale.

## v4.0.9 — 4 novembre 2026
{: #v409--4-november-2026}

### Aggiunto
{: #added-1}

- [Controlli touch](../Touch-controls/), inclusi modifica diretta, panoramica con due dita
  e zoom tramite pizzicamento, oltre a una lente d'ingrandimento con controlli Click, Drag/Drop, Menu e Close
  per un posizionamento preciso.
- [Pannello libreria ridimensionabile e ordinamento dei simboli](../Using-Symbol-Libraries/),
  incluso l'ordinamento alfabetico dei risultati di ricerca.
- [Nascondere temporaneamente gli oggetti selezionati](../Searching-your-Drawing/#temporarily-hiding-objects)
  e un comando per ripristinare tutti gli oggetti nascosti nel foglio corrente.
- Traduzione polacca dell'interfaccia e testo tradotto nella finestra di dialogo Replace Symbol.

### Corretto
{: #fixed-1}

- [Visibilità della griglia e aggancio](../Snap-to-Grid/) funzionano indipendentemente e
  lo spostamento da tastiera rispetta l'aggancio disabilitato.
- Le immagini bitmap vengono visualizzate nei simboli di libreria posizionati.
- [Escape annulla le operazioni di disegno e posizionamento](../Shortcuts/), anche quando
  i controlli della barra degli strumenti hanno il focus.
- Annullando la richiesta di modifiche non salvate sul desktop viene cancellata l'uscita in sospeso.
- Lo zoom tramite pizzicamento sulla tela non si somma più allo zoom della pagina del browser.
- Migliorati il posizionamento della lente touch, il feedback del puntatore, la gestione dei gesti e il trascinamento.
- Migliorato il comportamento delle finestre di dialogo Informazioni su Desktop e macOS.

### Pacchetti e manutenzione
{: #packaging-and-maintenance}

- Aggiornate le dipendenze per risolvere vulnerabilità di sicurezza.
- Rimossi i pacchetti Linux ARMv7 perché il runtime Electron supporta Linux x64
  e ARM64. I pacchetti Snap sono destinati a x64; i pacchetti Debian a x64 e ARM64.

[Download della versione](https://github.com/matt123p/TinyCADv4/releases/tag/v4.0.9)
· [Modifiche al codice sorgente](https://github.com/matt123p/TinyCADv4/compare/v4.0.8...v4.0.9)

## v4.0.8 — 3 maggio 2026
{: #v408--3-may-2026}

- Corretto il comportamento di rotazione dei simboli di alimentazione quando si salva e riapre un disegno.
- Conservati i tipi di rete dei fili durante il salvataggio e il caricamento, mantenendo coerenti i colori dei fili.

[Download della versione](https://github.com/matt123p/TinyCADv4/releases/tag/v4.0.8)
· [Modifiche al codice sorgente](https://github.com/matt123p/TinyCADv4/compare/v4.0.7...v4.0.8)

## v4.0.7 — 13 aprile 2026
{: #v407--13-april-2026}

- Corretta la stampa nell'applicazione desktop.
- Migliorato il comportamento dello zoom tramite pizzicamento per impedire ingrandimenti incontrollati.
- Aggiunto il rendering lato server dei simboli di libreria.
- Automatizzati il tagging delle build di produzione e la creazione delle release GitHub.

[Download della versione](https://github.com/matt123p/TinyCADv4/releases/tag/v4.0.7)
· [Modifiche al codice sorgente](https://github.com/matt123p/TinyCADv4/compare/4.0.6...v4.0.7)

## v4.0.6 — 29 marzo 2026
{: #v406--29-march-2026}

Questa versione include le modifiche di sviluppo apportate con la versione 4.0.5; non esiste
un tag 4.0.5 separato né una release GitHub pubblicata.

### Aggiunto
{: #added-2}

- Instradamento automatico dei fili.
- Replace Symbol per sostituire un componente esistente con un altro simbolo di libreria.
- Scorrimento automatico durante il trascinamento vicino al bordo del disegno.
- Selezione con doppio clic di un filo completo e selezione con triplo clic oltre
  giunzioni e nodi a T.
- Opzione per disattivare l'indicatore di connessione delle etichette.

### Corretto e migliorato
{: #fixed-and-improved}

- Le cartelle delle librerie si aprono per impostazione predefinita e si espandono durante la ricerca.
- Migliorati la modifica del testo, le scorciatoie degli appunti, i tasti di navigazione e gli acceleratori da tastiera
  quando il disegno ha il focus.
- Corretti la selezione con Ctrl-clic, il trascinamento di più oggetti selezionati e i controlli di rotazione.
- I rettangoli di disegno e selezione possono essere trascinati in entrambe le direzioni.
- Corretta la chiusura su macOS e ridotto il caricamento duplicato delle librerie su macOS.
- Corretti il posizionamento delle etichette, la traduzione del selettore dei colori e l'elaborazione in background delle netlist.
- Corretti i nomi delle build del programma di installazione Windows e di AppX.

[Download della versione](https://github.com/matt123p/TinyCADv4/releases/tag/4.0.6)
· [Modifiche al codice sorgente](https://github.com/matt123p/TinyCADv4/compare/4.0.4...4.0.6)

## v4.0.4 — tag sorgente, 19 marzo 2026
{: #v404--source-tag-19-march-2026}

- Aggiunte [cartelle di libreria](../Library-Folders/) per organizzare le librerie di simboli.
- Aggiunta la traduzione olandese dell'interfaccia.
- Aggiunti gli artefatti della build browser e la distribuzione su GitHub Pages.
- Corretti i pacchetti Snap.

[Modifiche al codice sorgente](https://github.com/matt123p/TinyCADv4/compare/4.0.3...4.0.4)

## v4.0.3 — tag sorgente, 15 marzo 2026
{: #v403--source-tag-15-march-2026}

- Modificata la gestione dell'avvio di macOS per risolvere un problema di avvio.

Il tag sorgente è 4.0.3, anche se i metadati del pacchetto indicano ancora 4.0.2.

[Modifiche al codice sorgente](https://github.com/matt123p/TinyCADv4/compare/4.0.2...4.0.3)

## v4.0.2 — 14 marzo 2026
{: #v402--14-march-2026}

- Corretta la finestra di dialogo di chiusura per le modifiche non salvate su Linux.
- Aggiunti pacchetti Debian x64 oltre alle build ARM esistenti.
- Aggiornati gli strumenti di build e la configurazione dei pacchetti.

[Download della versione](https://github.com/matt123p/TinyCADv4/releases/tag/4.0.2)
· [Modifiche al codice sorgente](https://github.com/matt123p/TinyCADv4/compare/4.0.1...4.0.2)

## v4.0.1 — tag sorgente iniziale, 13 marzo 2026
{: #v401--initial-source-tag-13-march-2026}

La prima istantanea del codice sorgente contiene già la riscrittura di TinyCAD per l'uso nel browser e
su desktop, con modifica degli schemi, librerie di simboli, supporto per i file esistenti
`.dsn` e `.tclib` e flussi di lavoro di esportazione. Lo sviluppo precedente non è
registrato in questo repository.

[Istantanea iniziale del codice sorgente](https://github.com/matt123p/TinyCADv4/tree/4.0.1)
