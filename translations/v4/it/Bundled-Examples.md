---
layout: default
---
# Esplorare i disegni di esempio
{: #explore-example-drawings}

Gli esempi inclusi sono disegni modificabili forniti con TinyCAD. Mostrano come usare le librerie, spiegano le scelte di connessione e forniscono circuiti per le [esercitazioni di simulazione](../Simulation-Tutorials/). Non è necessario scaricare i relativi simboli separatamente.

## Aprire un esempio
{: #open-an-example}

<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Browser
{: #browser}

Scegli **Apri esempio (Open Example)** a destra della barra del titolo scura. Dopo aver aperto un esempio con istruzioni, accanto compare **Spiegazione (Explanation)**. Usa questo pulsante per mostrare o nascondere il pannello della spiegazione.

### App desktop
{: #desktop-app}

Scegli **File → Apri esempio (Open Example)**. Usa **Visualizza → Visualizza spiegazione (View → View Explanation)** per mostrare o nascondere le istruzioni dell'esempio corrente. Il comando non è disponibile se il disegno non ha una spiegazione associata.

</div>

1. Scegli **Elettronica (Electronics)**, **Schemi elettrici (Schematics)**, **Esercitazione SPICE (SPICE tutorial)** oppure **Esercitazione XSPICE e digitale (XSPICE and digital tutorial)**.
2. Seleziona un esempio per visualizzarne l'anteprima e la descrizione.
3. Per uno schema singolo, scegli **Apri disegno (Open drawing)** e rispondi a eventuali richieste relative alle modifiche non salvate.
4. Leggi la spiegazione, esamina le connessioni e prova a modificarle. Usa **Salva con nome (Save As)** per conservare la tua versione.

Scegli **Tutti i gruppi (All groups)** per tornare all'elenco dei gruppi.

{% include video-player.html src="/v4/videos/simulation/examples.mp4" poster="/v4/videos/simulation/examples.jpg" caption="Apri l'esempio della rete e mostra la spiegazione accanto al disegno." %}

## Esempi di apparecchiature e layout
{: #equipment-and-layout-examples}

Apri **Elettronica (Electronics)** per l'amplificatore a transistor originale e la stazione ESP32. Apri **Schemi elettrici (Schematics)** per gli altri disegni della tabella.

| Disegno | Cosa illustra | Cosa provare |
| --- | --- | --- |
| **Amplificatore a transistor** | Lo schema dell'amplificatore a transistor originale AMP.dsn | Segui i percorsi di polarizzazione e del segnale. Per una ricostruzione modellata ed eseguibile, usa [il capitolo 7 dell'esercitazione SPICE](../SPICE-Tutorial-07/). |
| **Rete per piccolo ufficio** | Router, switch PoE, pannello di permutazione e pannello vuoto in un rack, con terminale ISP, punto di accesso e switch desktop | Segui l'uplink del rack e i cavi dell'ufficio; aggiungi un altro pannello 1U uguale. |
| **Stazione climatica e display ESP32** | Connessioni del controller, del sensore e del modulo display | Segui i pin di alimentazione e segnale etichettati, quindi adatta i moduli scelti. |
| **Impianto solare domestico e piano batterie** | Generazione solare, accumulo e apparecchiature per l'energia domestica su una pagina A3 | Segui separatamente i percorsi di alimentazione e i collegamenti di monitoraggio/controllo. |
| **Studio podcast per due persone** | Microfoni, mixer/interfaccia, computer per la registrazione e monitoraggio | Segui gli ingressi dei microfoni, l'uscita di registrazione e le connessioni delle cuffie. |
| **Banco per carichi CC e forme d'onda** | Connessioni dell'alimentatore, del carico, del generatore di forme d'onda, dell'oscilloscopio e del misuratore | Distingui i cavi completi degli strumenti dai singoli conduttori. |
| **Banco per motore CC e controllo di finecorsa** | Un driver per motore, un motoriduttore, i collegamenti di controllo e i finecorsa | Segui separatamente l'alimentazione del motore e i segnali PWM/direzione e di finecorsa. |

I sei layout di apparecchiature includono spiegazioni delle connessioni, delle ipotesi e delle possibili estensioni. Anche la rete per ufficio, il piano per l'impianto solare e le batterie e lo studio podcast usano [Tipi di netlist (Netlist Types)](../Netlist-Editor/#what-you-can-do-in-netlist-types) modificabili per distinguere i gruppi di cavi tramite colore e spessore. Sono disegni fisici/di sistema, senza modelli SPICE. Anche l'amplificatore originale è un esempio di disegno: aprirlo non lo trasforma automaticamente in una simulazione eseguibile.

Le prese non collegate possono essere intenzionali. I fili che toccano altri punti terminali o prese creano connessioni effettive: esaminali attentamente quando adatti un layout. Le immagini incorporate e i pin rendono questi esempi portatili, ma non sostituiscono la documentazione di cablaggio del dispositivo reale.

## Progetto di amplificatore stereo per cuffie a transistor
{: #stereo-transistor-headphone-amplifier-project}

Questo esempio è disponibile in TinyCAD Desktop e TinyCAD Web con Google Drive, Microsoft OneDrive o Dropbox, nonché nell'edizione Workspace basata sul file system. Salva o chiudi tutti i file con modifiche non salvate, quindi scegli **Elettronica → Amplificatore stereo per cuffie a transistor → Apri progetto (Open project)**. In Desktop, scegli una destinazione e TinyCAD crea lì una sottocartella **Amplifier Example**. Nel browser, quando apri l'esempio come progetto, scegli un provider. Se devi accedere, TinyCAD offre un pulsante di connessione nella finestra di dialogo del progetto. Google Drive crea la cartella direttamente in **Il mio Drive (My Drive)**; OneDrive e Dropbox la creano nella cartella dell'app TinyCAD. Aprendo di nuovo l'esempio viene creata una nuova copia con un nome di cartella univoco.

Lo schema stereo rimanda a due istanze dello stesso circuito mono e a un alimentatore separato. Usa la [guida dettagliata alla gerarchia](../Hierarchical-Designs/#try-the-stereo-amplifier-project) per esplorare i tre disegni.

## Esempi di simulazione
{: #simulation-examples}

### Esercitazione SPICE
{: #spice-tutorial}

Questo gruppo segue il [corso SPICE in undici capitoli](../SPICE-Tutorial/). Inizia con un partitore di tensione, quindi tratta sorgenti, carica RC, filtri CA, raddrizzamento a diodi, una ricostruzione di un amplificatore a transistor e indagini di progetto. La voce **Per iniziare — uso delle esercitazioni** apre il primo partitore e spiega il flusso di lavoro.

I disegni incorporano i simboli, il testo dei modelli, le impostazioni di analisi e i risultati di riferimento conservati. Una forma d'onda può quindi essere visibile **prima della prima esecuzione**. Scegli **Esegui (Run)** per effettuare una nuova acquisizione con il circuito e le impostazioni correnti. Segui i valori previsti nel capitolo e apporta le modifiche suggerite per capire perché il risultato cambia.

### Esercitazione XSPICE e digitale
{: #xspice-and-digital-tutorial}

Per questo gruppo usa **TinyCAD Desktop**. Il [corso XSPICE in sei capitoli](../XSPICE-Tutorial/) tratta tabelle di verità logiche, ritardo di propagazione, hazard, flip-flop, contatori, interfacce analogico/digitali e stati sconosciuti. XSPICE non è supportato nelle versioni per browser. Un browser può comunque aprire per la visualizzazione disegni contenenti risultati XSPICE salvati.

Nei due gruppi di esercitazioni ci sono 28 disegni di simulazione distinti. La voce aggiuntiva «Per iniziare» rimanda allo stesso partitore usato nel primo capitolo SPICE. Ogni lezione rimanda a disegni `.dzn` scaricabili e ai relativi netlist `.cir`, in alternativa all'apertura della copia inclusa. Apri i file `.dzn` in TinyCAD; i file `.cir` sono testo da esaminare o usare con un simulatore esterno compatibile.

## Conservare le proprie prove
{: #keep-your-experiments}

L'originale incluso non viene modificato quando cambi la copia aperta. Riaprendo lo stesso esempio incluso, ottieni un nuovo punto di partenza. Salva il tuo disegno con un nuovo nome per conservare le modifiche e salva i risultati della simulazione quando vuoi conservare i dati numerici.

Il pannello **Spiegazione (Explanation)** e i **Grafici della simulazione (Simulation charts)** sono indipendenti. Chiudere uno non richiede di chiudere l'altro. In Desktop, i grafici sono accessibili tramite **Visualizza → Mostra grafici (View → Show Charts)**; in entrambi i prodotti, usa **Simulazione → Mostra grafici (Simulation → Show charts)** sulla barra degli strumenti.

Quando distribuisci un disegno salvato, includi tutte le note separate di cui il lettore potrebbe aver bisogno. La spiegazione inclusa è associata all'apertura dell'esempio: non dare per scontato che venga ripristinata quando una copia salvata viene aperta autonomamente. Le note di testo incorporate nel disegno fanno invece parte del file.

Continua con [la tua prima simulazione](../Simulation/#run-your-first-simulation) oppure con [la guida introduttiva all'esercitazione](../Tutorial-Start-Here/).
