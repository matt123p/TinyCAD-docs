---
layout: default
---
# Simulazione e SPICE
{: #simulation-and-spice}

<aside class="manual-ai-callout" markdown="1">

[Prepara un progetto per SPICE con AI](../AI-Assistant/#find-or-attach-a-spice-model)

Chiedi all'assistente TinyCAD di trasformare lo schema aperto in un progetto pronto per SPICE. Può trovare e collegare modelli, controllare le corrispondenze tra i pin dei modelli e quelli dei simboli e individuare impostazioni mancanti, come la massa, le sorgenti o i parametri di analisi. Controlla le modifiche e i suggerimenti prima di avviare la simulazione.

</aside>

TinyCAD può eseguire simulazioni di circuiti elettronici, tracciare i risultati e misurare il comportamento del circuito senza uscire dal disegno. Il motore integrato è **ngspice**. Sia il browser sia l'app desktop includono un motore; per il flusso di lavoro integrato non serve installare ngspice separatamente.

Non hai mai usato la simulazione? Inizia con il [corso guidato su SPICE](../SPICE-Tutorial/). Per ottenere rapidamente un primo risultato, segui i passaggi per il partitore qui sotto. Questa guida di riferimento spiega i controlli e come interpretarne i risultati.

## Calcoli eseguiti da un simulatore di circuiti
{: #what-a-circuit-simulator-calculates}

SPICE significa *Simulation Program with Integrated Circuit Emphasis*. Un simulatore risolve un modello matematico di un circuito connesso: le resistenze mettono in relazione tensione e corrente, i condensatori e gli induttori immagazzinano energia e i modelli dei semiconduttori descrivono il comportamento non lineare. Può trovare il punto di lavoro in continua, calcolare le forme d'onda nel tempo e analizzare la risposta in frequenza ai piccoli segnali.

Uno schema fornisce la **connettività**; un modello SPICE fornisce il **comportamento**; un'analisi specifica **cosa calcolare**. Tutti e tre devono essere corretti. Un'immagine realistica di un amplificatore o di un processore non implica che contenga un modello di simulazione. Viceversa, un semplice triangolo o rettangolo può contenere un utile modello comportamentale.

La simulazione è utile per verificare un'idea, confrontare i valori dei componenti e comprendere una risposta inattesa. Il risultato dipende dal modello e dalle condizioni specificate. I fili ideali non hanno resistenza o induttanza parassite; un modello generico di transistor non costituisce una specifica completa per tutti i transistor. Carico, impedenza di alimentazione, tolleranze e temperatura sono rappresentati solo nella misura in cui lo consentono i modelli scelti.

## Motori del browser e dell'app desktop
{: #browser-and-desktop-engines}

| Funzionalità | Browser | App desktop |
| --- | --- | --- |
| SPICE analogico, grafici, misure ed esplorazione | ngspice WebAssembly incluso, eseguito in un worker | ngspice nativo incluso, tramite un processo helper |
| Librerie portatili di logica digitale modellata / blocchi funzionali / sensori e interfacce | Sì | Sì |
| Modelli di codice XSPICE event-driven | Non supportati¹ | Sì, librerie native di modelli di codice incluse |
| Finestre di grafici separate | Sì | Sì |
| Finestre separate per strumenti virtuali | No | Sì |

¹ Le versioni per browser possono aprire un disegno contenente risultati XSPICE salvati per visualizzarli. L'esecuzione XSPICE richiede l'app desktop.

I calcoli vengono eseguiti localmente nel browser o nel motore dell'app desktop. La ricerca nelle librerie online è una funzionalità separata. Il motore attualmente incluso è basato su ngspice 47; la cronologia delle esecuzioni identifica il motore/la build usati per un'acquisizione. Per verificare la sintassi dei modelli o le differenze tra motori, consulta il manuale upstream corrispondente.

## Esegui la prima simulazione
{: #run-your-first-simulation}

1. Apri **Apri esempio** nella barra del titolo del browser oppure **File → Apri esempio** nell'app desktop.
2. Seleziona **Tutorial SPICE → partitore → Apri disegno**.
3. Esamina il circuito: una sorgente da 5 V alimenta due resistenze da 1 kΩ in serie. **OUT** è il loro punto intermedio e il filo inferiore è la massa **0**.
4. Seleziona il **foglio Simulation partitore** nella barra dei fogli. L'icona a forma di orologio lo distingue da un foglio schematico. Apri **Impostazioni** e lascia selezionato **Punto di lavoro**.
5. Scegli **Esegui**. Al termine, apri **Cronologia** e seleziona la nuova acquisizione completata.
6. Apri **Dati**. Il punto intermedio è a **2.5 V**. La corrente della sorgente è **−2.5 mA** perché il riferimento della corrente di una sorgente di tensione in ngspice è diretto verso il suo terminale positivo; in questo circuito una sorgente che eroga corrente ha corrente negativa.
7. Modifica una resistenza, quindi esegui di nuovo. Confronta il nuovo risultato con l'acquisizione originale.

{% include video-player.html src="/v4/videos/simulation/first-simulation.mp4" poster="/v4/videos/simulation/first-simulation.jpg" caption="Apri il partitore incluso, esamina le relative impostazioni ed esegui una nuova acquisizione ngspice nel browser. La tabella Dati conferma 2.5 V su OUT e −2.5 mA attraverso la sorgente." %}

L'esempio include un'acquisizione di riferimento conservata. Visualizzare subito un risultato dopo averlo aperto non significa che sia stato eseguito un nuovo calcolo. **Cronologia** distingue i dati salvati dall'acquisizione creata con Esegui.

## Crea una nuova simulazione
{: #build-a-new-simulation}

1. Inserisci componenti dotati di modello da **Standard → Essenziali SPICE** oppure usa il sottomenu **Simulazione → Componenti SPICE** della barra degli strumenti. **Altro…** apre la raccolta completa degli essenziali SPICE. I relativi simboli dispongono già di un [modello incluso e di una corrispondenza dei pin](../Bundled-SPICE-Models/).
2. Collega i pin con fili e assegna etichette leggibili ai nodi importanti. Includi un collegamento effettivo alla massa **0**: **Simulazione → SPICE → Inserisci massa** inserisce il simbolo di alimentazione corretto.
3. Aggiungi un segnale di stimolo con **Simulazione → SPICE → Inserisci sorgente**. Imposta il tipo di tensione/corrente e la forma d'onda. Aggiungi [sonde](../Simulation-Sources-and-Instruments/#probes-and-ground) se desideri grafici pratici.
4. Scegli **Simulazione → Simula** per aggiungere un **foglio Simulation**.
5. Seleziona un'analisi e le relative impostazioni in **Impostazioni**. Imposta i parametri o allega testo di modelli personalizzati, se il circuito ne ha bisogno.
6. Scegli i segnali, avvia l'esecuzione ed esamina il pannello **Grafici di simulazione** e le viste **Dati**, **Cronologia** e **Diagnostica** del foglio. Correggi gli errori di cablaggio o di modello segnalati prima di fare affidamento sui valori.

Su un foglio Simulation, **Esegui** e **Ferma** sono disponibili nella barra degli strumenti principale. Il foglio si apre con **Impostazioni**. **Cronologia** e **Diagnostica** compaiono dopo un'esecuzione; **Misurazioni** e **Dati** compaiono quando sono disponibili dati numerici. Gli strumenti di Circuit Explorer si trovano sotto le impostazioni di analisi in Impostazioni; aggiungi solo gli strumenti necessari tramite **Aggiungi strumenti**.

Tutti i fogli schematici di un disegno formano **un unico circuito**. Ogni foglio Simulation dispone di impostazioni separate: analisi, parametri, modelli allegati, selezioni dei segnali, istruzioni e cronologia delle esecuzioni. L'aggiunta di un secondo foglio Simulation non crea un secondo circuito schematico isolato. Consente di esaminare lo stesso circuito in un altro modo, ad esempio affiancando un'analisi AC a un'analisi transitoria.

Usa un nome di impostazione distinto per ogni indagine. La duplicazione di un'impostazione copia le relative definizioni, ma non le acquisizioni. È possibile eseguire una sola acquisizione alla volta; le scansioni e gli studi eseguono i rispettivi casi in sequenza.

## Massa, collegamenti e modelli
{: #ground-connections-and-models}

Il riferimento di tensione di SPICE è il nodo **0**. Un simbolo di alimentazione o un'etichetta di rete con esattamente quel valore stabilisce il riferimento. La sola parola **GND** è un normale nome di rete, a meno che non venga collegata anche al nodo 0. Circuiti flottanti, pin di alimentazione dei modelli non alimentati e ritorni delle sorgenti non collegati sono problemi comuni al primo avvio.

I fili devono raggiungere i pin nei rispettivi punti di connessione. Il testo vicino non costituisce un collegamento. Un filo che tocca l'estremità di un altro filo o il socket di un componente può creare una giunzione anche se non era nelle intenzioni. Usa la [connettività dei fili](../Wires/) e la netlist generata per risolvere le ambiguità del disegno.

Ogni componente simulato richiede un template, un modello e una corrispondenza dei pin validi. Usa le proprietà **SPICE** del componente inserito per esaminarli. Consulta [Modelli SPICE e output della netlist](../SPICE-output/) prima di allegare modelli di produttori o adattare un simbolo creato solo per il disegno.

## Impostazioni, Esegui e Ferma
{: #setup-run-and-stop}

**Esegui** avvia una nuova acquisizione usando il circuito e le impostazioni correnti. I grafici possono aggiornarsi man mano che arrivano i dati. **Ferma** termina l'acquisizione e conserva i dati già arrivati; lo stato dell'esecuzione e i dati disponibili indicano cosa è stato mantenuto. Non è un comando di pausa/ripresa. Avvia un'altra esecuzione per effettuare di nuovo il calcolo.

Le modifiche al circuito, al modello o alle impostazioni rendono storico il risultato precedente. TinyCAD contrassegna i risultati che devono essere ricalcolati, anziché presentare i vecchi valori come misure del circuito modificato. La cronologia registra l'identità del circuito e delle impostazioni, il backend, l'ora e l'esito. Selezionare un'acquisizione precedente significa selezionare dati precedenti; non ripristina lo schema precedente come farebbe un'operazione di annullamento.

## Salva e condividi i risultati
{: #save-and-share-results}

Salva il disegno per conservare il circuito, i modelli, le impostazioni e i risultati acquisiti. TinyCAD usa automaticamente **`.dzn`** quando un disegno contiene componenti, impostazioni o risultati di simulazione. **Salva senza risultati** conserva le definizioni della simulazione e i metadati acquisiti di tipo scalare/report, omettendo però gli array numerici delle forme d'onda; i grafici che richiedono tali array necessitano quindi di una nuova acquisizione.

I dati numerici conservati sono limitati a 64 MiB per esecuzione e 256 MiB per disegno, con un massimo di 1.000 esecuzioni per impostazione. Gli studi lunghi con passi temporali fini possono raggiungere questi limiti. Esporta i grafici importanti e i dati CSV e rimuovi i risultati non più necessari. Salva gli allegati dei modelli insieme al disegno, così chi lo riceve non dovrà disporre dei percorsi dei tuoi file locali.

## Disegni di simulazione `.dzn`
{: #dzn-simulation-drawings}
{: #dzn-simulation-drawings}

**`.dzn` è il formato di disegno compresso di TinyCAD, supportato da TinyCAD v4 e successive.** Raccoglie in un unico file basato su ZIP lo schema, i simboli incorporati, i fogli Simulation, le impostazioni delle sorgenti, il testo dei modelli allegati e le eventuali acquisizioni conservate. I dati numerici delle forme d'onda sono archiviati in modo efficiente nel contenitore, compresi i risultati AC complessi. Il file si apre e si salva con i normali comandi **File → Apri**, **Salva** e **Salva con nome**; non serve estrarlo manualmente.

I disegni normali usano il formato XML **`.dsn`**. TinyCAD sceglie automaticamente `.dzn` quando sono presenti contenuti di simulazione, inclusi sorgenti, sonde, strumenti virtuali, attributi SPICE, una massa denominata `0`, fogli Simulation o risultati. Anche **Salva senza risultati** usa `.dzn` se conserva le impostazioni della simulazione: rimuove i grandi array delle forme d'onda, non le definizioni dell'esperimento.

Usa **Salva senza risultati** per creare una copia più piccola da condividere quando il destinatario può eseguire di nuovo la simulazione. Conserva i risultati se vuoi che il destinatario possa esaminare l'acquisizione, le misure e i dettagli del motore senza ripetere l'esecuzione. Un'acquisizione salvata descrive il circuito al momento dell'esecuzione; non sostituisce una nuova esecuzione dopo una modifica.

TinyCAD v3 non può aprire i file `.dzn`. Cambiare l'estensione in `.dsn` non converte il formato né rende compatibili con v3 i nuovi dati di simulazione. Conserva una copia originale quando scambi un progetto con una versione precedente di TinyCAD. Un'esportazione `.cir` è testo SPICE destinato a un simulatore; è diversa da entrambi i formati di disegno di TinyCAD.

## Prosegui con la guida di riferimento
{: #continue-with-the-reference}

- [Analisi e impostazioni](../Simulation-Analyses/) — DC, transitoria, AC, rumore, funzione di trasferimento e poli-zeri.
- [Sorgenti, sonde e strumenti virtuali](../Simulation-Sources-and-Instruments/) — segnali di stimolo, connessioni di misura e carico.
- [Grafici, misure e Circuit Explorer](../Simulation-Charts-and-Measurements/) — regolazione, scansioni, requisiti e studi.
- [Modelli SPICE inclusi](../Bundled-SPICE-Models/) — trovare, allegare e personalizzare un modello.
- [Modelli SPICE e output della netlist](../SPICE-output/) — template, file di modello e simulazione esterna.
- [XSPICE e simulazione digitale](../XSPICE/) — modelli Desktop event-driven e a segnali misti.
- [Risoluzione dei problemi](../Simulation-Troubleshooting/) — diagnosticare problemi di connettività, modelli e calcoli numerici.
- [Tutorial](../Simulation-Tutorials/) — i corsi SPICE e XSPICE completi già disponibili, con disegni eseguibili.

Per consultare il riferimento al linguaggio e ai dispositivi del simulatore, usa la [documentazione ufficiale di ngspice](https://ngspice.sourceforge.io/docs.html), il [manuale utente PDF](https://ngspice.sourceforge.io/docs/ngspice-manual.pdf) e il [manuale HTML](https://ngspice.sourceforge.io/docs/ngspice-html-manual/manual.xhtml). Il manuale descrive ngspice nel suo complesso; TinyCAD mette a disposizione i flussi di lavoro integrati supportati descritti qui, anziché una shell di comandi senza restrizioni.
