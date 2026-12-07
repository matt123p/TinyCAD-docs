---
layout: default
---
# Esempi inclusi
{: #bundled-examples}

Gli esempi inclusi sono disegni modificabili forniti con TinyCAD. Mostrano come utilizzare le librerie, spiegano le scelte di connessione e forniscono circuiti per le [esercitazioni di simulazione](../Simulation-Tutorials/). Non è necessario scaricare i relativi simboli separatamente.

## Aprire un esempio
{: #open-an-example}

<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Browser
{: #browser}

Scegliere **Open Example** a destra della barra del titolo scura. Dopo aver aperto un esempio con istruzioni, accanto compare **Explanation**. Usare questo pulsante per mostrare o nascondere il pannello esplicativo.

### App desktop
{: #desktop-app}

Scegliere **File → Open Example**. Usare **View → View Explanation** per mostrare o nascondere le istruzioni dell'esempio corrente. Il comando non è disponibile se il disegno non ha una spiegazione associata.

</div>

1. Scegliere **Electronics**, **Schematics**, **SPICE tutorial** oppure **XSPICE and digital tutorial**.
2. Selezionare un esempio per visualizzarne l'anteprima e la descrizione.
3. Per un singolo schema, scegliere **Open drawing** e rispondere a eventuali richieste relative alle modifiche non salvate.
4. Leggere la spiegazione, esaminare le connessioni e provare a modificarle. Usare **Save As** per conservare la propria versione.

Scegliere **All groups** per tornare all'elenco dei gruppi.

{% include video-player.html src="/v4/videos/simulation/examples.mp4" poster="/v4/videos/simulation/examples.jpg" caption="Apri l'esempio della rete e mostra la spiegazione accanto al disegno." %}

## Esempi di apparecchiature e layout
{: #equipment-and-layout-examples}

Aprire **Electronics** per l'amplificatore a transistor originale e la stazione ESP32. Aprire **Schematics** per gli altri disegni della tabella.

| Disegno | Cosa mostra | Prove da fare |
| --- | --- | --- |
| **Amplificatore a transistor** | Lo schema originale dell'amplificatore a transistor AMP.dsn | Seguire i percorsi di polarizzazione e del segnale. Per una ricostruzione modellata ed eseguibile, usare il [capitolo 7 dell'esercitazione SPICE](../SPICE-Tutorial-07/). |
| **Rete per piccolo ufficio** | Router, switch PoE, pannello di permutazione e pannello cieco in un rack, con terminale ISP, punto di accesso e switch desktop | Seguire l'uplink del rack e i cablaggi dell'ufficio; aggiungere un altro pannello 1U dello stesso tipo. |
| **Stazione climatica e display ESP32** | Connessioni del controller, del sensore e del modulo display | Seguire i pin di alimentazione e del segnale contrassegnati, quindi adattare i moduli scelti. |
| **Progetto solare e batterie domestico** | Generazione solare, accumulo e apparecchiature energetiche domestiche su una pagina A3 | Seguire separatamente i percorsi di alimentazione e i collegamenti di monitoraggio/controllo. |
| **Studio podcast per due persone** | Microfoni, mixer/interfaccia, computer per la registrazione e monitoraggio | Seguire gli ingressi dei microfoni, l'uscita di registrazione e i collegamenti delle cuffie. |
| **Banco per carichi CC e forme d'onda** | Collegamenti di alimentatore fisico, carico, generatore di forme d'onda, oscilloscopio e multimetro | Distinguere i cavi completi degli strumenti dai singoli conduttori. |
| **Banco per motore CC e controllo di finecorsa** | Driver del motore, motore con riduttore, collegamenti di controllo e interruttori di finecorsa | Seguire separatamente l'alimentazione del motore e i segnali PWM/direzione e di finecorsa. |

I sei layout delle apparecchiature includono spiegazioni delle connessioni, delle ipotesi e dei possibili ampliamenti. Anche la rete dell'ufficio, il progetto solare e batterie e lo studio podcast utilizzano [Tipi di netlist](../Netlist-Editor/#what-you-can-do-in-netlist-types) modificabili per distinguere i gruppi di cavi in base al colore e allo spessore. Sono disegni fisici/di sistema, senza modelli SPICE. Anche l'amplificatore originale è un esempio di disegno: aprirlo non lo trasforma automaticamente in una simulazione eseguibile.

Le prese aperte possono essere intenzionali. I fili che toccano altri terminali o prese formano connessioni reali: esaminarli con attenzione quando si adatta un layout. La grafica incorporata e i pin rendono portatili questi esempi, ma non sostituiscono la documentazione di cablaggio del dispositivo reale.

## Progetto di amplificatore stereo per cuffie a transistor
{: #stereo-transistor-headphone-amplifier-project}

Questo esempio è disponibile in TinyCAD Desktop e TinyCAD Web con Google Drive, Microsoft OneDrive o Dropbox, e nell'edizione Workspace basata sul filesystem. Salvare o chiudere tutti i file con modifiche non salvate, quindi scegliere **Electronics → Stereo transistor headphone amplifier → Open project**. In Desktop, scegliere una destinazione e TinyCAD vi crea una sottocartella **Amplifier Example**. Nel browser, quando si apre l'esempio come progetto, scegliere un provider. Se è necessario accedere, TinyCAD offre un pulsante di connessione nella finestra del progetto. Google Drive crea la cartella direttamente in **My Drive**; OneDrive e Dropbox la creano all'interno della cartella dell'app TinyCAD. Aprendo di nuovo l'esempio si crea una nuova copia con un nome di cartella univoco.

Lo schema stereo è collegato a due istanze dello stesso circuito mono e a un alimentatore separato. Usare la [guida alla gerarchia](../Hierarchical-Designs/#try-the-stereo-amplifier-project) per esplorare i tre disegni.

## Esempi di simulazione
{: #simulation-examples}

### Esercitazione SPICE
{: #spice-tutorial}

Questo gruppo segue il [corso SPICE in undici capitoli](../SPICE-Tutorial/). Inizia con un partitore di tensione, poi tratta le sorgenti, la carica RC, i filtri AC, la rettificazione con diodi, un amplificatore a transistor ricostruito e indagini di progettazione. La voce **Start here — using the tutorials** apre il primo partitore e spiega il flusso di lavoro.

I disegni incorporano i simboli, il testo dei modelli, le impostazioni di analisi e i risultati di riferimento conservati. Una forma d'onda può quindi essere visibile **prima della prima esecuzione**. Scegliere **Run** per acquisire nuovi dati con il circuito e le impostazioni correnti. Seguire i valori attesi del capitolo e apportare le modifiche suggerite per vedere perché il risultato cambia.

### Esercitazione XSPICE e digitale
{: #xspice-and-digital-tutorial}

Per questo gruppo usare **TinyCAD Desktop**. Il [corso XSPICE in sei capitoli](../XSPICE-Tutorial/) tratta tabelle di verità logiche, ritardi di propagazione, hazard, flip-flop, contatori, interfacce analogico/digitali e stati sconosciuti. XSPICE non è supportato nelle versioni browser. Un browser può comunque aprire e visualizzare disegni contenenti risultati XSPICE salvati.

Nei due gruppi di esercitazioni sono presenti 28 disegni di simulazione distinti. La voce aggiuntiva “Start here” rimanda allo stesso partitore usato nel primo capitolo SPICE. Ogni lezione rimanda a disegni `.dzn` scaricabili e ai relativi netlist `.cir`, come alternativa all'apertura della copia inclusa. Aprire i file `.dzn` in TinyCAD; i file `.cir` sono file di testo da esaminare o utilizzare con un simulatore esterno compatibile.

## Conservare i propri esperimenti
{: #keep-your-experiments}

L'originale incluso resta invariato quando si modifica la copia aperta. Riaprendo lo stesso esempio incluso si ottiene una nuova copia di partenza. Salvare il proprio disegno con un nuovo nome per conservare le modifiche e salvare i risultati della simulazione quando si desidera conservarne i dati numerici.

Il pannello **Explanation** e **Simulation charts** sono indipendenti. Chiuderne uno non richiede di chiudere l'altro. In Desktop, i grafici sono disponibili tramite **View → Show Charts**; in entrambi i prodotti, usare **Simulation → Show charts** sulla barra degli strumenti.

Quando si distribuisce un disegno salvato, includere tutte le note aggiuntive necessarie a chi lo leggerà. La spiegazione inclusa è associata all'apertura dell'esempio: non fare affidamento sul fatto che venga ripristinata quando si apre separatamente una copia salvata. Le note testuali incorporate nel disegno restano parte del file.

Continuare con [la prima simulazione](../Simulation/#run-your-first-simulation) o con [la guida introduttiva alle esercitazioni](../Tutorial-Start-Here/).
