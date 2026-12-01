---
layout: default
---

# Esempi inclusi
{: #bundled-examples}

Gli esempi inclusi sono disegni modificabili forniti con TinyCAD. Mostrano come usare le librerie, spiegano le scelte di connessione e forniscono circuiti per le [esercitazioni di simulazione](../Simulation-Tutorials/). Non è necessario scaricare i relativi simboli separatamente.

## Aprire un esempio
{: #open-an-example}

<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Browser
{: #browser}

Scegliere **Apri esempio** a destra della barra del titolo scura per aprire la pagina di benvenuto. Dopo aver aperto un esempio con istruzioni, accanto ad esso appare **Spiegazione**. Usare questo pulsante per mostrare o nascondere il pannello della spiegazione.

### App desktop
{: #desktop-app}

Scegliere **File → Apri esempio**, sotto **Apri recenti**, per aprire la pagina di benvenuto. Usare **Visualizza → Visualizza spiegazione** per mostrare o nascondere le istruzioni dell'esempio corrente. Il comando non è disponibile se al disegno non è associata una spiegazione.

</div>

1. In **Esplora gli esempi**, scegliere **Electronics**, **Schematics**, **SPICE tutorial** oppure **XSPICE and digital tutorial**.
2. Selezionare un disegno per visualizzarne l'anteprima e la descrizione. Questa selezione non sostituisce ancora il disegno corrente.
3. Scegliere **Apri disegno**. Se sono presenti modifiche non salvate, rispondere alla richiesta di salvataggio prima di continuare.
4. Leggere la spiegazione, esaminare le connessioni e modificare la copia modificabile. Usare **Salva con nome** per conservare la propria versione.

Per esplorare un altro gruppo, usare il pulsante Indietro con il nome del gruppo corrente, quindi scegliere **Tutti i gruppi**.

{% include video-player.html src="/v4/videos/simulation/examples.mp4" poster="/v4/videos/simulation/examples.jpg" caption="Scoprite come un disegno di apparecchiature e la relativa spiegazione funzionano insieme. Per aprire questo esempio in v4.1.3, scegliere Schematics nella pagina di benvenuto." %}

## Esempi di apparecchiature e layout
{: #equipment-and-layout-examples}

Scegliere **Electronics** per l'amplificatore a transistor e la stazione climatica ESP32. Scegliere **Schematics** per gli altri cinque disegni.

| Disegno | Cosa illustra | Cose da provare |
| --- | --- | --- |
| **Amplificatore a transistor** | Lo schema originale dell'amplificatore a transistor AMP.dsn | Seguire i percorsi di polarizzazione e del segnale. Per una ricostruzione modellata ed eseguibile, usare il [capitolo 7 del tutorial SPICE](../SPICE-Tutorial-07/). |
| **Rete di piccolo ufficio** | Router, switch PoE, pannello di permutazione e pannello vuoto in un rack, con terminale ISP, punto di accesso e switch desktop | Seguire il collegamento uplink del rack e i percorsi dei cavi dell'ufficio, quindi provare ad aggiungere un altro pannello 1U dello stesso tipo. |
| **Stazione climatica e display ESP32** | Collegamenti del controller, del sensore e del modulo display | Seguire i pin di alimentazione e del segnale contrassegnati, quindi adattare i moduli scelti. |
| **Impianto solare domestico e batterie** | Generazione solare, accumulo e apparecchiature energetiche domestiche su una pagina A3 | Seguire separatamente i percorsi di alimentazione e i collegamenti di monitoraggio/controllo. |
| **Studio podcast per due persone** | Microfoni, mixer/interfaccia, computer per la registrazione e monitoraggio | Seguire gli ingressi dei microfoni, l'uscita di registrazione e le linee delle cuffie. |
| **Banco con carico CC e forme d'onda** | Collegamenti di alimentatore fisico, carico, generatore di forme d'onda, oscilloscopio e multimetro | Distinguere i cavi completi degli strumenti dai singoli conduttori. |
| **Banco con motore CC e controllo dei finecorsa** | Driver del motore, motore con riduttore, collegamenti di controllo e finecorsa | Seguire separatamente l'alimentazione del motore e i segnali PWM/direzione e dei finecorsa. |

I sei layout delle apparecchiature includono spiegazioni dei collegamenti, delle ipotesi e delle possibili estensioni. Sono disegni fisici/di sistema, senza modelli SPICE. Anche l'amplificatore originale è un esempio di disegno; aprirlo non lo trasforma automaticamente in una simulazione eseguibile.

La rete di piccolo ufficio, l'impianto solare e a batterie e lo studio podcast usano i [Tipi di netlist](../Netlist-Editor/) per distinguere i gruppi di cavi in base al colore e allo spessore della linea. Selezionare un filo e aprire **Tipi di netlist (Netlist Types)** per modificarne l'aspetto.

Le prese aperte possono essere intenzionali. I fili che toccano altri terminali o prese formano connessioni effettive: esaminarle quindi con attenzione quando si adatta un layout. Le immagini e i pin incorporati rendono portatili questi esempi, ma non sostituiscono la documentazione di cablaggio del dispositivo reale.

## Esempi di simulazione
{: #simulation-examples}

### Esercitazione SPICE
{: #spice-tutorial}

Questo gruppo segue il [corso SPICE in undici capitoli](../SPICE-Tutorial/). Inizia con un partitore di tensione, quindi tratta sorgenti, carica RC, filtri CA, raddrizzamento a diodi, un amplificatore a transistor ricostruito e analisi progettuali. La voce **Inizia qui — uso delle esercitazioni (Start here — using the tutorials)** apre il primo partitore e spiega il flusso di lavoro.

I disegni incorporano i simboli, il testo dei modelli, le impostazioni di analisi e i risultati di riferimento conservati. Una forma d'onda può quindi essere visibile **prima della prima esecuzione**. Scegli **Esegui (Run)** per acquisire nuovi dati per il circuito e le impostazioni correnti. Segui i valori attesi del capitolo e apporta le modifiche suggerite per vedere perché il risultato cambia.

### Esercitazione XSPICE e digitale
{: #xspice-and-digital-tutorial}

Per questo gruppo usa **TinyCAD Desktop**. Il [corso XSPICE in sei capitoli](../XSPICE-Tutorial/) tratta tabelle di verità logiche, ritardo di propagazione, hazard, flip-flop, contatori, interfacce analogico/digitali e stati sconosciuti. XSPICE non è supportato nelle versioni browser. Un browser può comunque aprire per la visualizzazione disegni contenenti risultati XSPICE salvati.

Nei due gruppi di esercitazioni ci sono 28 disegni di simulazione distinti. La voce aggiuntiva «Inizia qui» rimanda allo stesso partitore usato nel primo capitolo SPICE. Ogni lezione include collegamenti ai disegni `.dzn` scaricabili e ai netlist `.cir` associati, come alternativa all'apertura della copia inclusa. Apri i file `.dzn` in TinyCAD; i file `.cir` sono testo da esaminare o usare con un simulatore esterno compatibile.

## Conserva i tuoi esperimenti
{: #keep-your-experiments}

L'originale incluso non cambia quando modifichi la copia aperta. Riaprendo lo stesso esempio incluso ottieni un nuovo punto di partenza. Salva il tuo disegno con un nuovo nome per conservare le modifiche e salva i risultati della simulazione quando vuoi mantenere le prove numeriche.

Il pannello **Spiegazione (Explanation)** e i **Grafici della simulazione (Simulation charts)** sono indipendenti. Chiudere l'uno non richiede di chiudere l'altro. In Desktop, i grafici sono disponibili tramite **Visualizza → Mostra grafici (View → Show Charts)**; in entrambi i prodotti, usa **Simulazione → Mostra grafici (Simulation → Show charts)** sulla barra degli strumenti.

Quando distribuisci un disegno salvato, includi eventuali note separate di cui il lettore ha bisogno. La spiegazione inclusa è associata all'apertura dell'esempio: non fare affidamento sul fatto che venga ripristinata quando si apre autonomamente una copia salvata. Le note testuali incorporate nel disegno restano parte del file.

Continua con [la tua prima simulazione](../Simulation/#run-your-first-simulation) oppure con [la guida introduttiva alle esercitazioni](../Tutorial-Start-Here/).
