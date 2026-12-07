---
layout: default
---
# Registro delle modifiche di TinyCAD
{: #tinycad-changelog}


## In sviluppo
{: #unreleased}

- Connetti [Google Drive, Microsoft OneDrive o Dropbox](../Cloud-storage/) dal menu dell’account. OneDrive e Dropbox utilizzano una cartella dedicata all’app TinyCAD; Google Drive utilizza l’accesso per singolo file. TinyCAD chiede di accedere quando si apre un file cloud di un provider disconnesso. È possibile accedere anche direttamente dal selettore dei progetti. È possibile connettere un solo provider alla volta. Un discreto indicatore di attività segnala le operazioni cloud in sospeso.
- **File → Open** e **Open Recent** restano disponibili all’interno di un progetto. I file esterni al progetto si aprono in una finestra o scheda separata nelle edizioni Browser, Desktop e Workspace.
- Le traduzioni dell’interfaccia coprono tutte e nove le lingue supportate, inclusi Controllo del codice sorgente del progetto, simulazione e controlli di connessione all’IA.

- La [modalità Progetto](../Projects/) è disponibile in Desktop, Workspace e con Google Drive, Microsoft OneDrive o Dropbox. Trascinare i file locali nell’esplora progetti per copiarli nel progetto o in una sottocartella. Nell’archiviazione cloud del browser, usare **Open Project** per aprire o creare un progetto oppure spostarlo nel Cestino.
- La [pagina di benvenuto](../Getting-started/#welcome-page) e i menu File mostrano i progetti recenti separatamente dai disegni autonomi. La pagina di benvenuto include anche guide e assistenza della community.
- I [progetti gerarchici](../Hierarchical-Designs/) possono collegarsi a disegni all’interno di un progetto. Esplorare il pannello **Hierarchy** e usare [Design Rules Check](../Design-Rules-Check/) per individuare gli errori nei file collegati. Esplorare una gerarchia funzionante nell’[esempio di amplificatore stereo](../Bundled-Examples/#stereo-transistor-headphone-amplifier-project).
- Il [Controllo del codice sorgente](../Project-Source-Control/) di Desktop include un grafico dei branch e controlli per crearli, passare da uno all’altro e unirli.
- Modificare il [tipo e la dimensione del carattere degli attributi dei simboli](../Symbols/#change-the-font-and-size-of-symbol-attributes) per i simboli selezionati oppure impostare valori predefiniti per l’intero disegno. Usare [Wire Properties](../Netlist-Editor/) per modificare il tipo della rete collegata.
- Usare **Save As** per scegliere dove salvare [distinte base](../Bill-Of-Materials/), [netlist](../Generate-Netlist/) e [file VHDL](../VHDL-output/) in Desktop, Workspace e nell’archiviazione cloud connessa. I progetti Desktop memorizzano le destinazioni di esportazione per ciascuno schema. La barra degli strumenti del browser raggruppa SVG e PDF in **Export** e gli output netlist, SPICE e VHDL in **Generate**.

## v4.1.2 — 24 novembre 2026
{: #v412--24-november-2026}
{: #v412}

Questa versione ripristina la stampa diretta su Windows, migliora i nomi dei simboli della libreria standard e amplia il catalogo dei modelli SPICE inclusi.

### Stampa e impostazione della pagina
{: #printing-and-page-setup}

- [L’anteprima di stampa di Desktop](../Printing/) consente di selezionare i fogli e salvare le impostazioni della stampante, del formato carta, dell’orientamento, delle copie, della modalità colore e della stampa fronte-retro. **Print** invia direttamente i fogli selezionati alla stampante scelta o a quella predefinita del sistema.
- **Advanced Print…** apre un PDF dei fogli selezionati. Su Linux, TinyCAD apre anche la finestra di dialogo di stampa del sistema e mantiene aperto il PDF se si annulla. La stampa diretta funziona anche quando si avvia TinyCAD da strumenti come VS Code Snap su GNOME Wayland.
- [Page Size](../Page-Size/) accetta dimensioni in millimetri o pollici.

### Simboli ed esempi
{: #symbols-and-examples}

- Per impostazione predefinita, i simboli della libreria standard appena inseriti mostrano il campo **Name** modificabile. Sono state rimosse le didascalie duplicate dei nomi dai disegni dei simboli.
- I disegni inclusi di apparecchiature e reti dimostrano la formattazione Markdown nelle note.

### Simulazione
{: #simulation}

- Cercare [i modelli SPICE inclusi](../Bundled-SPICE-Models/) offline nell’editor dei simboli o su un componente inserito. Tutti i 29 simboli SPICE essentials hanno modelli collegati e mappature dei pin preimpostate, compresi i modelli OpenJellyBean per LM358 e LM324.
- Se viene richiesto il supporto SPICE, l’[assistente IA](../AI-Assistant/) desktop può cercare nel catalogo, esaminare il testo dei modelli e le mappature dei pin e allegare o impostare un modello.
- [L’importazione di simboli KiCad](../Importing-Symbols-from-KiCAD/) conserva i modelli SPICE incorporati o associati supportati come definizioni Custom modificabili, comprese le mappature dei pin e le sostituzioni dei parametri.
- I componenti standard nelle esercitazioni SPICE e XSPICE usano modelli collegati e mantengono i risultati di simulazione originali.

[Download della versione](https://github.com/matt123p/TinyCADv4/releases/tag/v4.1.2)

## v4.1.1 — 20 novembre 2026
{: #v411--20-november-2026}
{: #v411}

- Risolto l’avvio di Linux Snap includendo le librerie di runtime di Electron e usando XWayland sui desktop Wayland.

[Download della versione](https://github.com/matt123p/TinyCADv4/releases/tag/v4.1.1)

## v4.1.0 — 18 novembre 2026
{: #v410--18-november-2026}
{: #v410}

### Aggiunte
{: #added}

- [Modifica assistita dall’IA di simboli, librerie e circuiti](../AI-Assistant/), con schede tecniche/immagini allegate, ricerca di simboli inclusi e online, modifiche dirette al documento attivo, modifiche annullabili, impostazioni di provider/modello e connessioni locali a Ollama.

- [Simulazione integrata](../Simulation/) con ngspice locale nel browser e in Desktop, con analisi del punto di lavoro, transitoria, AC, sweep DC, rumore, funzione di trasferimento e poli-zeri. [XSPICE a eventi](../XSPICE/) è supportato in Desktop.
- [Sorgenti, sonde e strumenti virtuali](../Simulation-Sources-and-Instruments/), inclusi oscilloscopi, multimetri, generatori di funzioni e alimentatori da banco.
- [Circuit Explorer](../Simulation-Charts-and-Measurements/) per regolazioni, sweep, misure denominate, requisiti, sovrapposizioni DC, studi di tolleranza, casi di test e analisi di potenza/sollecitazione.
- Disegni [TCAD compressi`.dzn`](../Simulation/#dzn-simulation-drawings) che riuniscono circuito, modelli, impostazioni di simulazione e risultati facoltativi. La cronologia delle esecuzioni e l’esportazione dei risultati facilitano il confronto e la condivisione; salvando senza risultati si crea una copia più piccola.
- [Librerie incluse](../Bundled-Libraries/) per layout di rete, schede embedded e moduli per la domotica, audio, apparecchiature di laboratorio, motori/movimento e progettazione solare/batterie, oltre a raccolte SPICE modellate, logiche, funzionali e di sensori. Sceglierle nella scheda Standard del selettore delle librerie.
- [Sette esempi di disegni modificabili](../Bundled-Examples/), che coprono l’amplificatore a transistor originale, una rete per ufficio, una stazione ESP32 per clima/display, una casa con impianto solare/batterie, uno studio podcast, un banco di laboratorio e un banco di controllo motori, con simboli e spiegazioni incorporati.
- [Esercitazioni SPICE e XSPICE](../Simulation-Tutorials/): undici capitoli analogici e sei digitali, con 28 disegni eseguibili distinti, definizioni di modelli, impostazioni di analisi e acquisizioni di riferimento conservate.
- [Riordino del layout](../Layout-Tidy-Up/) per fogli interi o elementi selezionati, con intensità Bassa/Media/Alta, annullamento, controllo delle connessioni e un solo passaggio di Annulla.

### Modifiche
{: #changed}

- Apri esempio e Spiegazione sono nella barra del titolo del browser. Desktop offre File → Open Example e View → View Explanation.
- Il menu View di Desktop include Show Charts; il menu Simulation della barra degli strumenti mantiene il comando di attivazione/disattivazione dei grafici.
- Il layout automatico si trova accanto a Simulation sulla barra degli strumenti ed è disponibile anche nel menu Tools di Desktop.

### Correzioni
{: #fixed}

- Ripristinata l’anteprima trascinabile dei disegni dei componenti nei risultati dei selettori Standard, My Libraries e Online.
- Ridotte a dimensioni pratiche per il layout della pagina le rappresentazioni di controller embedded, sensori e display, preservando identità dei pin e posizioni dei collegamenti.
- Impedito che le modifiche al layout creino connessioni indesiderate alle estremità dei fili, alle pieghe o ai socket; migliorate le uscite dei pin e rimossi i percorsi superflui.
- Rimossi i riquadri delle piccole etichette dei terminali che si sovrapponevano al testo nei simboli di laboratorio e di controllo del movimento; aggiornati gli esempi interessati.
- Migliorati la segnalazione degli errori di simulazione e la diagnostica, le esecuzioni dell’amplificatore nel browser, le finestre separate dei grafici e i pannelli indipendenti di spiegazione degli esempi.
- Applicato il colore di sfondo della pagina quando i righelli sono nascosti e corretto un arresto anomalo durante la selezione di un pin nascosto.

### Manuale
{: #manual}

- Aggiunta una [guida alle immagini](../Images/) che tratta copia e incolla, importazione di file e conversione di formato, proporzioni fisse, ritaglio dei pixel e salvataggio delle immagini con il disegno.

- Aggiunta una [guida completa all’assistente IA](../AI-Assistant/), con creazione di simboli/librerie e circuiti, configurazione dei provider con schermate, Ollama locale, allegati ai documenti, esempi di prompt e revisione dei risultati generati.

- Aggiunte guide per trovare e usare le librerie e gli esempi inclusi; la descrizione SPICE limitata all’esportazione è stata sostituita dal flusso di lavoro della simulazione integrata.
- Aggiunti riferimenti ad analisi, modelli, strumenti, grafici, misure e risoluzione dei problemi, con collegamenti alla documentazione ufficiale di ngspice e XSPICE.
- Inclusi i corsi esistenti completi, disegni/netlist scaricabili e dieci video tutorial su librerie, esempi, riordino del layout, connessioni multi-foglio e SPICE.
- Chiarite le [differenze tra funzionalità](../Feature-Differences/), inclusa la compatibilità di `.dzn` e delle caselle di testo Markdown e il supporto XSPICE nel browser.
- Aggiornato il manuale in tutte e otto le lingue supportate, compresi navigazione, nuove pagine di riferimento, testo delle esercitazioni e sottotitoli dei video.

[Download della versione](https://github.com/matt123p/TinyCADv4/releases/tag/v4.1.0)

## v4.0.11
{: #v4011}
{: #v4011}

Questa versione aggiunge note Markdown formattate, output vettoriale SVG e controlli per l’instradamento dei fili.

- [Caselle di testo Markdown](../Text/#markdown-text-boxes): note formattate con elenchi, liste di attività e blocchi di codice; lo stesso renderer vettoriale per il disegno, l’esportazione SVG e il PDF.
- La formattazione in tempo reale del sorgente mantiene visibili gli indicatori modificabili e segue il carattere di base scelto, con posizionamento del cursore, selezione e ritorno a capo corrispondenti.
- [Modalità di instradamento dei fili](../Wires/#wire-routing-modes): selettore compatto per instradamento a 90°, 45° e libero, che conserva l’anteprima attiva.
- Il pulsante della lente d’ingrandimento compare solo dopo l’input touch sull’area di disegno.

## v4.0.10 — 6 novembre 2026
{: #v4010--6-november-2026}
{: #v4010}

- Mantenuta visibile la barra degli strumenti dell’editor quando il pannello della libreria o dello schema richiede più spazio verticale.

## v4.0.9 — 4 novembre 2026
{: #v409--4-november-2026}

### Aggiunte
{: #added-1}

- [Controlli touch](../Touch-controls/), inclusi modifica diretta, panoramica con due dita
  e zoom con pizzico, e una lente d’ingrandimento con i controlli Click, Drag/Drop, Menu e Close
  per un posizionamento preciso.
- [Pannello della libreria ridimensionabile e ordinamento dei simboli](../Using-Symbol-Libraries/),
  compreso l’ordinamento alfabetico dei risultati della ricerca.
- [Nascondere temporaneamente gli oggetti selezionati](../User-guide/#temporarily-hiding-objects)
  e un comando per ripristinare tutti gli oggetti nascosti nel foglio corrente.
- Traduzione polacca dell’interfaccia e testo tradotto nella finestra di dialogo Replace Symbol.

### Correzioni
{: #fixed-1}

- [Visibilità e aggancio alla griglia](../Snap-to-Grid/) funzionano indipendentemente e
  lo spostamento da tastiera rispetta la disattivazione dell’aggancio.
- Le immagini bitmap vengono visualizzate nei simboli di libreria inseriti.
- [Esc annulla le azioni di disegno e posizionamento](../Shortcuts/), anche quando
  i controlli della barra degli strumenti hanno il focus.
- L’annullamento della richiesta di conferma delle modifiche non salvate in Desktop cancella l’uscita in sospeso.
- Lo zoom con pizzico sull’area di disegno non si somma più allo zoom della pagina del browser.
- Migliorati il posizionamento della lente touch, il feedback del puntatore, la gestione dei gesti e il trascinamento.
- Migliorato il comportamento della finestra Informazioni di Desktop e macOS.

### Pacchetti e manutenzione
{: #packaging-and-maintenance}

- Aggiornate le dipendenze per correggere vulnerabilità di sicurezza.
- Rimossi i pacchetti Linux ARMv7 perché il runtime Electron supporta Linux x64
  e ARM64. I pacchetti Snap sono per x64; i pacchetti Debian sono per x64 e ARM64.

[Download della versione](https://github.com/matt123p/TinyCADv4/releases/tag/v4.0.9)
· [Modifiche al codice sorgente](https://github.com/matt123p/TinyCADv4/compare/v4.0.8...v4.0.9)

## v4.0.8 — 3 maggio 2026
{: #v408--3-may-2026}

- Corretta la rotazione dei simboli di alimentazione durante il salvataggio e la riapertura di un disegno.
- Conservati i tipi di rete dei fili durante il salvataggio e il caricamento, mantenendo coerenti i colori dei fili.

[Download della versione](https://github.com/matt123p/TinyCADv4/releases/tag/v4.0.8)
· [Modifiche al codice sorgente](https://github.com/matt123p/TinyCADv4/compare/v4.0.7...v4.0.8)

## v4.0.7 — 13 aprile 2026
{: #v407--13-april-2026}

- Corretta la stampa nell’applicazione desktop.
- Migliorato il comportamento dello zoom con pizzico per evitare ingrandimenti incontrollati.
- Aggiunto il rendering lato server dei simboli di libreria.
- Automatizzati l’assegnazione dei tag alle build di produzione e la creazione delle release GitHub.

[Download della versione](https://github.com/matt123p/TinyCADv4/releases/tag/v4.0.7)
· [Modifiche al codice sorgente](https://github.com/matt123p/TinyCADv4/compare/4.0.6...v4.0.7)

## v4.0.6 — 29 marzo 2026
{: #v406--29-march-2026}

Questa versione include le modifiche di sviluppo realizzate con la versione 4.0.5; non esistono un tag 4.0.5 distinto né una release GitHub pubblicata.

### Aggiunte
{: #added-2}

- Instradamento automatico dei fili.
- Replace Symbol per convertire un componente esistente in un altro simbolo di libreria.
- Scorrimento automatico durante il trascinamento vicino al bordo del disegno.
- Selezione con doppio clic di un filo completo e selezione con triplo clic oltre giunzioni e diramazioni a T.
- Opzione per disattivare l’indicatore di connessione delle etichette.

### Correzioni e miglioramenti
{: #fixed-and-improved}

- Le cartelle della libreria sono aperte per impostazione predefinita e si espandono durante la ricerca.
- Migliorate la modifica del testo, le scorciatoie degli appunti, i tasti di navigazione e le scorciatoie da tastiera quando il disegno ha il focus.
- Corretti la selezione con Ctrl-clic, il trascinamento di più oggetti selezionati e i controlli di rotazione.
- È possibile trascinare i riquadri di disegno e selezione in entrambe le direzioni.
- Corretta la chiusura su macOS e ridotto il caricamento duplicato delle librerie su macOS.
- Corretti il posizionamento delle etichette, la traduzione del selettore di colori e l’elaborazione in background delle netlist.
- Corretti i nomi delle build del programma di installazione Windows e AppX.

[Download della versione](https://github.com/matt123p/TinyCADv4/releases/tag/4.0.6)
· [Modifiche al codice sorgente](https://github.com/matt123p/TinyCADv4/compare/4.0.4...4.0.6)

## v4.0.4 — tag del codice sorgente, 19 marzo 2026
{: #v404--source-tag-19-march-2026}

- Aggiunte [cartelle delle librerie](../Library-Folders/) per organizzare le librerie di simboli.
- Aggiunta la traduzione olandese dell’interfaccia.
- Aggiunti gli artefatti della build del browser e la distribuzione su GitHub Pages.
- Corretti i pacchetti Snap.

[Modifiche al codice sorgente](https://github.com/matt123p/TinyCADv4/compare/4.0.3...4.0.4)

## v4.0.3 — tag del codice sorgente, 15 marzo 2026
{: #v403--source-tag-15-march-2026}

- Modificata la gestione dell’avvio di macOS per risolvere un problema di avvio.

Il tag del codice sorgente è 4.0.3, anche se i metadati del pacchetto riportano ancora 4.0.2.

[Modifiche al codice sorgente](https://github.com/matt123p/TinyCADv4/compare/4.0.2...4.0.3)

## v4.0.2 — 14 marzo 2026
{: #v402--14-march-2026}

- Corretta la finestra di dialogo di chiusura con modifiche non salvate su Linux.
- Aggiunti pacchetti Debian x64 accanto alle build ARM esistenti.
- Aggiornati gli strumenti di build e la configurazione dei pacchetti.

[Download della versione](https://github.com/matt123p/TinyCADv4/releases/tag/4.0.2)
· [Modifiche al codice sorgente](https://github.com/matt123p/TinyCADv4/compare/4.0.1...4.0.2)

## v4.0.1 — tag iniziale del codice sorgente, 13 marzo 2026
{: #v401--initial-source-tag-13-march-2026}

La prima istantanea del codice sorgente contiene già la riscrittura di TinyCAD per l’uso nel browser e su desktop, con modifica degli schemi, librerie di simboli, supporto per i file `.dsn` e `.tclib` esistenti e flussi di esportazione. Lo sviluppo precedente non è registrato in questo repository.

[Istantanea iniziale del codice sorgente](https://github.com/matt123p/TinyCADv4/tree/4.0.1)

- Torna ai [contenuti della v4](../CONTENTS/)
