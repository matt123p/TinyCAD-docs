---
layout: default
---

# Registro delle modifiche di TinyCAD
{: #tinycad-changelog}


## v4.1.3 — 1 dicembre 2026
{: #v413--1-december-2026}
{: #v413}

Questa versione aggiunge una pagina di benvenuto con guida localizzata, maggiori opzioni per le etichette dei simboli e una modifica più semplice degli stili dei fili.

- La [pagina di benvenuto](../Getting-started/#welcome-page) mostra la versione di TinyCAD e offre collegamenti rapidi per iniziare un disegno, aprire file e riprendere il lavoro recente. È possibile scegliere se mostrarla all'avvio.
- Apri le prime guide al disegno, alla simulazione e all'Assistente IA nella [lingua selezionata](../Language-translation/). TinyCAD si avvia nella prima lingua di sistema o del browser supportata e memorizza la selezione.
- Imposta [tipo di carattere e dimensioni degli attributi dei simboli](../Symbols/) per l'intero disegno e sovrascrivili per uno o più simboli selezionati.
- Usa [Proprietà filo (Wire Properties)](../Wires/#wire-netlist-type) per impostare il tipo della rete collegata. Imposta i colori di fili, etichette e simboli di alimentazione nell'[editor dei tipi di netlist](../Netlist-Editor/) usando campioni, campi Hex e RGB oppure i controlli di tonalità, saturazione e luminosità.
- Gli [esempi inclusi](../Bundled-Examples/) sono organizzati in **Elettronica**, **Schemi**, **Esercitazione SPICE** e **Esercitazione XSPICE e digitale**. Gli esempi di rete, solare e podcast distinguono i gruppi di cavi con colori e larghezze dei fili modificabili.
- Le [note di disegno in grassetto e corsivo](../Text/#editable-markdown-source) vanno a capo all'interno delle rispettive caselle di testo sia in modalità di visualizzazione sia di modifica.
- La finestra di dialogo Informazioni su usa **TinyCAD** come titolo.

[Download della versione](https://github.com/matt123p/TinyCADv4/releases/tag/v4.1.3)

## v4.1.2 — 24 novembre 2026
{: #v412--24-november-2026}
{: #v412}

Questa versione ripristina la stampa diretta su Windows, migliora i nomi dei simboli della libreria standard e amplia il catalogo di modelli SPICE incluso.

### Stampa e impostazione della pagina
{: #printing-and-page-setup}

- [L'anteprima di stampa desktop](../Printing/) consente di selezionare i fogli e salvare le impostazioni di stampante, formato carta, orientamento, copie, modalità colore e stampa fronte-retro. **Stampa** invia i fogli selezionati direttamente alla stampante scelta o a quella predefinita del sistema.
- **Avanzate… (Advanced Print…)** apre un PDF dei fogli selezionati. Su Linux, TinyCAD apre anche la finestra di dialogo di stampa del sistema e mantiene aperto il PDF se si annulla. La stampa diretta funziona anche quando si avvia TinyCAD da strumenti come VS Code Snap su GNOME Wayland.
- [Formato pagina (Page Size)](../Page-Size/) accetta dimensioni in millimetri o pollici.

### Simboli ed esempi
{: #symbols-and-examples}

- I simboli della libreria standard appena inseriti mostrano per impostazione predefinita il campo **Nome** modificabile. Le didascalie duplicate dei nomi sono state rimosse dalle immagini dei simboli.
- I disegni di apparecchiature e reti inclusi dimostrano la formattazione Markdown nelle note.

### Simulazione
{: #simulation}

- Cerca offline i [modelli SPICE inclusi](../Bundled-SPICE-Models/) nell'editor dei simboli o su un componente inserito. Tutti i 29 simboli SPICE essentials hanno modelli collegati e mappature dei pin preimpostate, compresi i modelli OpenJellyBean per LM358 e LM324.
- Se viene richiesto supporto SPICE, l'[assistente IA desktop](../AI-Assistant/) può cercare nel catalogo, esaminare il testo dei modelli e le mappature dei pin, nonché allegare o impostare un modello.
- L'[importazione di simboli KiCad](../Importing-Symbols-from-KiCAD/) conserva i modelli SPICE incorporati o associati supportati come definizioni personalizzate modificabili, incluse le mappature dei pin e le sovrascritture dei parametri.
- I componenti standard delle esercitazioni SPICE e XSPICE usano modelli collegati e mantengono i risultati di simulazione originali.

[Download della versione](https://github.com/matt123p/TinyCADv4/releases/tag/v4.1.2)

## v4.1.1 — 20 novembre 2026
{: #v411--20-november-2026}
{: #v411}

- Risolto l'avvio di Linux Snap includendo le librerie di runtime di Electron e usando XWayland sui desktop Wayland.

[Download della versione](https://github.com/matt123p/TinyCADv4/releases/tag/v4.1.1)

## v4.1.0 — 18 novembre 2026
{: #v410--18-november-2026}
{: #v410}

### Aggiunte
{: #added}

- [Modifica assistita dall'IA di simboli, librerie e circuiti](../AI-Assistant/), compresi datasheet/immagini allegati, ricerca di simboli inclusi e online, modifiche dirette al documento attivo, modifiche annullabili, impostazioni di provider/modello e connessioni locali Ollama.

- [Simulazione integrata](../Simulation/) con ngspice locale nel browser e nell'applicazione Desktop, con analisi del punto di funzionamento, transitoria, AC, sweep DC, rumore, funzione di trasferimento e poli-zeri. In Desktop è supportata [XSPICE basata su eventi](../XSPICE/).
- [Sorgenti, sonde e strumenti virtuali](../Simulation-Sources-and-Instruments/), inclusi oscilloscopi, multimetri, generatori di funzioni e alimentatori da banco.
- [Circuit Explorer](../Simulation-Charts-and-Measurements/) per regolazioni, sweep, misure denominate, requisiti, sovrapposizioni DC, studi di tolleranza, casi di test e analisi di potenza/sollecitazione.
- Disegni [TCAD compressi`.dzn`](../Simulation/#dzn-simulation-drawings) che raccolgono circuito, modelli, impostazioni di simulazione e risultati facoltativi. La cronologia delle esecuzioni e l'esportazione dei risultati consentono confronti e condivisione; Salva senza risultati crea una copia più leggera.
- [Librerie incluse](../Bundled-Libraries/) per layout di rete, schede embedded e moduli domotici, audio, apparecchiature di laboratorio, motori/movimento e progettazione solare/batterie, oltre a raccolte SPICE, logiche, funzionali e di sensori con modelli. Selezionale nella scheda Standard del selettore di librerie.
- [Sette esempi di disegno modificabili](../Bundled-Examples/), dedicati all'amplificatore a transistor originale, alla rete di un ufficio, alla stazione ESP32 per clima/display, alla casa con impianto solare/batteria, allo studio podcast, al banco di laboratorio e al banco di controllo motore, con simboli incorporati e spiegazioni.
- [Esercitazioni SPICE e XSPICE](../Simulation-Tutorials/): undici capitoli analogici e sei digitali, con 28 disegni eseguibili distinti, definizioni di modelli, impostazioni di analisi e acquisizioni di riferimento conservate.
- [Riordino del layout](../Layout-Tidy-Up/) per interi fogli o elementi selezionati, con intensità Bassa/Media/Alta, annullamento, controlli dei collegamenti e un solo passaggio di Annulla.

### Modifiche
{: #changed}

- Apri esempio e Spiegazione si trovano nella barra del titolo del browser. Desktop offre File → Apri esempio e Visualizza → Visualizza spiegazione.
- Il menu Visualizza di Desktop include Mostra grafici; il menu Simulazione della barra degli strumenti mantiene l'opzione per mostrare/nascondere i grafici.
- Layout automatico si trova accanto a Simulazione nella barra degli strumenti ed è disponibile anche nel menu Strumenti di Desktop.

### Corretto
{: #fixed}

- Ripristinate le anteprime trascinabili dei disegni dei componenti nei risultati dei selettori Standard, My Libraries e Online.
- Ridotte le dimensioni dei disegni di controller embedded, sensori e display, portandole a valori pratici per l'impaginazione, preservando l'identità dei pin e le posizioni dei collegamenti.
- Impedito che le modifiche al layout creino connessioni indesiderate alle estremità dei fili, nelle curve o nei socket; migliorate le uscite dei pin e rimossi i percorsi tortuosi non necessari.
- Rimosse le piccole caselle delle etichette dei terminali che si sovrappongono al testo nei simboli di laboratorio e di controllo del movimento, e aggiornati gli esempi interessati.
- Migliorate la segnalazione degli errori di simulazione e la diagnostica, le esecuzioni dell'amplificatore nel browser, le finestre separate dei grafici e i pannelli indipendenti per le spiegazioni degli esempi.

- Applicato il colore di sfondo della pagina quando i righelli sono nascosti e risolto un arresto anomalo durante la selezione di un pin nascosto.

### Manuale
{: #manual}

- Aggiunta una [guida alle immagini](../Images/) che illustra copia e incolla, importazione di file e conversione di formato, proporzioni fisse, ritaglio dei pixel e salvataggio delle immagini insieme al disegno.

- Aggiunta una [guida completa all'assistente IA ](../AI-Assistant/), che illustra la creazione di simboli/librerie e circuiti, la configurazione dei provider con schermate, Ollama locale, allegati ai documenti, esempi di prompt e revisione dei risultati generati.

- Aggiunte guide per trovare e usare le librerie e gli esempi inclusi; sostituita la descrizione SPICE limitata all'esportazione con il flusso di lavoro della simulazione integrata.
- Aggiunti riferimenti ad analisi, modelli, strumenti, grafici, misure e risoluzione dei problemi, con collegamenti alla documentazione ufficiale di ngspice e XSPICE.
- Inclusi i corsi esistenti completi, disegni/netlist scaricabili e dieci video tutorial che trattano librerie, esempi, riordino del layout, connessioni su più fogli e SPICE.
- Chiarite le [differenze tra funzionalità](../Feature-Differences/), incluse la compatibilità di `.dzn` e dei riquadri di testo Markdown, e il supporto XSPICE nel browser.
- Aggiornato il manuale in tutte le otto lingue supportate, includendo navigazione, nuove pagine di riferimento, testo dei tutorial e didascalie dei video.

[Download della versione](https://github.com/matt123p/TinyCADv4/releases/tag/v4.1.0)

## v4.0.11
{: #v4011}
{: #v4011}

Questa versione aggiunge note in Markdown formattato, output vettoriale SVG e controlli per il percorso dei fili.

- [Riquadri di testo Markdown](../Text/#markdown-text-boxes): note formattate con elenchi, elenchi di attività e blocchi di codice; lo stesso renderer vettoriale per il disegno, l'esportazione SVG e PDF.
- La formattazione in tempo reale del sorgente mantiene visibili gli indicatori modificabili e segue il carattere di base scelto, con posizionamento del cursore, selezione e ritorno a capo corrispondenti.
- [Modalità di instradamento dei fili](../Wires/#wire-routing-modes): un selettore compatto per instradamento a 90°, 45° e libero, che mantiene attiva l'anteprima.
- Il pulsante della lente di ingrandimento appare solo dopo un input tattile sulla tela di disegno.

## v4.0.10 — 6 novembre 2026
{: #v4010--6-november-2026}
{: #v4010}

- Mantiene visibile la barra degli strumenti dell'editor quando i pannelli delle librerie o degli schemi richiedono più spazio verticale.

## v4.0.9 — 4 novembre 2026
{: #v409--4-november-2026}

### Aggiunte
{: #added-1}

- [Controlli touch](../Touch-controls/), inclusi modifica diretta, panoramica a due dita
  e zoom con pizzicamento, oltre a una lente d'ingrandimento con controlli Clic, Trascina/Rilascia, Menu e Chiudi
  per un posizionamento preciso.
- [Pannello delle librerie ridimensionabile e ordinamento dei simboli](../Using-Symbol-Libraries/),
  compreso l'ordinamento alfabetico dei risultati della ricerca.
- [Nascondere temporaneamente gli oggetti selezionati](../User-guide/#temporarily-hiding-objects)
  e un comando per ripristinare tutti gli oggetti nascosti nel foglio corrente.
- Traduzione dell'interfaccia in polacco e testo tradotto nella finestra di dialogo Sostituisci simbolo.

### Corretto
{: #fixed-1}

- [Visibilità della griglia e aggancio](../Snap-to-Grid/) funzionano in modo indipendente, e
  lo spostamento da tastiera rispetta la disattivazione dell'aggancio.
- Le immagini bitmap vengono visualizzate nei simboli di libreria inseriti.
- [Esc annulla le operazioni di disegno e posizionamento](../Shortcuts/), anche quando
  i controlli della barra degli strumenti hanno lo stato attivo.
- L'annullamento della richiesta di conferma per le modifiche non salvate nell'applicazione Desktop cancella l'uscita in sospeso.
- Lo zoom con pizzico sulla tela non si somma più allo zoom della pagina del browser.
- Migliorati il posizionamento della lente touch, il feedback del puntatore, la gestione dei gesti e il trascinamento.
- Migliorato il comportamento della finestra Informazioni su nell'applicazione Desktop e in macOS.

### Pacchetti e manutenzione
{: #packaging-and-maintenance}

- Aggiornate le dipendenze per risolvere vulnerabilità di sicurezza.
- Rimossi i pacchetti Linux ARMv7 perché il runtime Electron supporta Linux x64
  e ARM64. I pacchetti Snap sono destinati a x64; i pacchetti Debian a x64 e ARM64.

[Download della versione](https://github.com/matt123p/TinyCADv4/releases/tag/v4.0.9)
· [Modifiche al sorgente](https://github.com/matt123p/TinyCADv4/compare/v4.0.8...v4.0.9)

## v4.0.8 — 3 maggio 2026
{: #v408--3-may-2026}

- Corretto il comportamento della rotazione dei simboli di alimentazione durante il salvataggio e la riapertura di un disegno.
- Mantenuti i tipi di rete dei fili durante il salvataggio e il caricamento, mantenendo coerenti i colori dei fili.

[Download della versione](https://github.com/matt123p/TinyCADv4/releases/tag/v4.0.8)
· [Modifiche al sorgente](https://github.com/matt123p/TinyCADv4/compare/v4.0.7...v4.0.8)

## v4.0.7 — 13 aprile 2026
{: #v407--13-april-2026}

- Corretta la stampa nell'applicazione Desktop.
- Migliorato il comportamento dello zoom con pizzico per impedire ingrandimenti incontrollati.
- Aggiunto il rendering lato server dei simboli di libreria.
- Automatizzati l'assegnazione dei tag alle build di produzione e la creazione delle release GitHub.

[Download della versione](https://github.com/matt123p/TinyCADv4/releases/tag/v4.0.7)
· [Modifiche al sorgente](https://github.com/matt123p/TinyCADv4/compare/4.0.6...v4.0.7)

## v4.0.6 — 29 marzo 2026
{: #v406--29-march-2026}

Questa versione include le modifiche di sviluppo apportate con la versione 4.0.5; non esistono un tag 4.0.5 separato né una release GitHub pubblicata.

### Aggiunte
{: #added-2}

- Instradamento automatico dei fili.
- Sostituisci simbolo per cambiare un componente esistente con un altro simbolo di libreria.
- Scorrimento automatico durante il trascinamento vicino al bordo del disegno.
- Selezione con doppio clic di un filo completo e con triplo clic oltre giunzioni e derivazioni a T.
- Opzione per disattivare l'indicatore di collegamento delle etichette.

### Corretto e migliorato
{: #fixed-and-improved}

- Le cartelle delle librerie si aprono per impostazione predefinita e si espandono quando si esegue una ricerca.
- Migliorate la modifica del testo, le scorciatoie degli appunti, i tasti di navigazione e gli acceleratori da tastiera quando il disegno ha lo stato attivo.
- Corretti la selezione con Ctrl-clic, il trascinamento di più oggetti selezionati e i controlli di selezione numerica.
- I rettangoli di disegno e selezione possono essere trascinati in entrambe le direzioni.
- Corretta la chiusura su macOS e ridotto il caricamento duplicato delle librerie su macOS.
- Corretti il posizionamento delle etichette, la traduzione del selettore di colori e l'elaborazione in background della netlist.
- Corretti i nomi delle build del programma di installazione Windows e AppX.

[Download della versione](https://github.com/matt123p/TinyCADv4/releases/tag/4.0.6)
· [Modifiche al sorgente](https://github.com/matt123p/TinyCADv4/compare/4.0.4...4.0.6)

## v4.0.4 — tag sorgente, 19 marzo 2026
{: #v404--source-tag-19-march-2026}

- Aggiunte [cartelle di librerie](../Library-Folders/) per organizzare le librerie di simboli.
- Aggiunta la traduzione dell'interfaccia in olandese.
- Aggiunti gli artefatti della build per browser e la distribuzione su GitHub Pages.
- Corretti i pacchetti Snap.

[Modifiche al sorgente](https://github.com/matt123p/TinyCADv4/compare/4.0.3...4.0.4)

## v4.0.3 — tag sorgente, 15 marzo 2026
{: #v403--source-tag-15-march-2026}

- Modificata la gestione dell'avvio su macOS per risolvere un problema di avvio.

Il tag sorgente è 4.0.3, sebbene i metadati del pacchetto riportino ancora 4.0.2.

[Modifiche al sorgente](https://github.com/matt123p/TinyCADv4/compare/4.0.2...4.0.3)

## v4.0.2 — 14 marzo 2026
{: #v402--14-march-2026}

- Corretta la finestra di dialogo di chiusura con modifiche non salvate su Linux.
- Aggiunti pacchetti Debian x64 oltre alle build ARM esistenti.
- Aggiornati gli strumenti di build e la configurazione dei pacchetti.

[Download della versione](https://github.com/matt123p/TinyCADv4/releases/tag/4.0.2)
· [Modifiche al sorgente](https://github.com/matt123p/TinyCADv4/compare/4.0.1...4.0.2)

## v4.0.1 — tag sorgente iniziale, 13 marzo 2026
{: #v401--initial-source-tag-13-march-2026}

La prima istantanea del sorgente contiene già la riscrittura di TinyCAD per l'uso nel browser e su desktop, con modifica di schemi, librerie di simboli, supporto per i file `.dsn` e `.tclib` esistenti e flussi di esportazione. Lo sviluppo precedente non è documentato in questo repository.

[Istantanea iniziale del sorgente](https://github.com/matt123p/TinyCADv4/tree/4.0.1)

- Torna ai [contenuti di v4](../CONTENTS/)
