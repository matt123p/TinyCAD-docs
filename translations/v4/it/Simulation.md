---
layout: default
---
# Simulare un circuito
{: #simulating-a-circuit}

TinyCAD può eseguire simulazioni di circuiti elettronici, tracciare i risultati e misurare il comportamento del circuito senza uscire dal disegno. Il motore integrato è **ngspice**. Sia il browser sia l'app Desktop includono un motore; non è necessaria un'installazione separata di ngspice per il flusso di lavoro integrato.

## Scegliere un punto di partenza
{: #choose-a-starting-point}

- **Provare un esempio funzionante.** [Eseguire il partitore](../First-simulation/) e verificare la presenza di 2.5 V nel punto centrale.
- **Provare il proprio progetto.** [Preparare uno schema esistente](../Prepare-simulation/) oppure [creare una nuova simulazione](#build-a-new-simulation).
- **Imparare passo dopo passo.** Seguire il [corso SPICE analogico](../SPICE-Tutorial/) oppure il [corso XSPICE digitale](../XSPICE-Tutorial/).

Per un esperimento esistente, [scegliere un'analisi](../Simulation-Analyses/), [confrontare le misurazioni](../Simulation-Charts-and-Measurements/) oppure [salvare e condividere i risultati](#save-and-share-results).

<aside class="manual-ai-callout" markdown="1">

**Assistente IA · TinyCAD Desktop**

**Trovare modelli SPICE per il circuito**

Chiedi all'assistente di cercare nel catalogo incluso, controllare le mappature dei pin e segnalare i modelli mancanti. Se suggerisce un sostituto, chiedi quali comportamenti approssima e quali aspetti restano sconosciuti.

**L'IA può sbagliare. Non affidarti all'IA per la progettazione di circuiti critici.**
{: .manual-ai-warning}

[Connettere l'assistente IA (Connect the AI assistant)](../AI-Setup/)
[Trovare e controllare un modello SPICE (Find and check a SPICE model)](../AI-Tasks/#find-or-attach-a-spice-model)

</aside>

## Cosa calcola un simulatore di circuiti
{: #what-a-circuit-simulator-calculates}

SPICE significa *Simulation Program with Integrated Circuit Emphasis*. Un simulatore risolve un modello matematico di un circuito connesso: le resistenze mettono in relazione tensione e corrente, condensatori e induttori immagazzinano energia e i modelli dei semiconduttori descrivono il comportamento non lineare. Può determinare il punto di polarizzazione in continua, calcolare le forme d'onda nel tempo e analizzare la risposta in frequenza ai piccoli segnali.

Uno schema fornisce la **connettività**; un modello SPICE fornisce il **comportamento**; un'analisi specifica **cosa calcolare**. Tutti e tre devono essere corretti. Un disegno realistico di un amplificatore o di un processore non implica che contenga un modello di simulazione. Al contrario, un semplice triangolo o rettangolo può contenere un utile modello comportamentale.

La simulazione è utile per verificare un'idea, confrontare i valori dei componenti e comprendere una risposta inaspettata. Il risultato dipende dal modello e dalle condizioni specificate. I fili ideali non hanno resistenza o induttanza parassita; un modello generico di transistor non costituisce una specifica completa per ogni transistor. Effetti di carico, impedenza di alimentazione, tolleranze e temperatura sono inclusi solo nella misura in cui sono rappresentati dai modelli scelti.

## Motori del browser e Desktop
{: #browser-and-desktop-engines}

| Funzionalità | Browser | App Desktop |
| --- | --- | --- |
| SPICE analogico, grafici, misurazioni ed esplorazione | ngspice WebAssembly incluso, eseguito in un worker | ngspice nativo incluso tramite un processo helper |
| Librerie portabili di logica digitale modellata / blocchi funzionali / sensori e interfacce | Sì | Sì |
| Modelli di codice XSPICE a eventi discreti | Non supportato¹ | Sì, librerie native di modelli di codice incluse |
| Finestre separate dei grafici | Sì | Sì |
| Finestre separate degli strumenti virtuali | No | Sì |

¹ Le versioni per browser possono aprire un disegno contenente risultati XSPICE salvati per visualizzarli. L'esecuzione di XSPICE richiede Desktop.

Il calcolo viene eseguito localmente nel browser o nel motore Desktop. La ricerca online nelle librerie è una funzionalità separata. Il motore incluso attualmente è basato su ngspice 47; la cronologia delle esecuzioni identifica il motore/la build usati per un'acquisizione. Per controllare la sintassi dei modelli o le differenze tra motori, consulta il manuale upstream corrispondente.

## Eseguire la prima simulazione
{: #run-your-first-simulation}

[Aprire il partitore e misurare OUT](../First-simulation/) per un esempio svolto con video.

## Creare una nuova simulazione
{: #build-a-new-simulation}

1. Inserisci componenti modellati da **Standard → Elementi essenziali SPICE**, oppure usa il sottomenu **Simulazione → Componenti SPICE** della barra degli strumenti. **Altro…** apre la raccolta completa degli elementi essenziali SPICE. I relativi simboli hanno già un [modello incluso e una mappatura dei pin](../Bundled-SPICE-Models/).
2. Collega i pin con fili e assegna etichette leggibili ai nodi importanti. Includi un collegamento effettivo a terra **0**: **Simulazione → SPICE → Inserisci terra** fornisce il simbolo di alimentazione corretto.
3. Aggiungi un'eccitazione con **Simulazione → SPICE → Inserisci sorgente**. Imposta il tipo di tensione/corrente e la forma d'onda. Aggiungi [sonde](../Simulation-Sources-and-Instruments/#probes-and-ground) se vuoi grafici pratici.
4. Scegli **Simulazione → Simula** per aggiungere un **foglio di simulazione**.
5. Seleziona un'analisi e le relative impostazioni in **Configurazione**. Imposta i parametri o allega il testo di un modello personalizzato se il circuito ne ha bisogno.
6. Scegli i segnali, esegui la simulazione e controlla il pannello **Grafici di simulazione** e le viste **Dati**, **Cronologia** e **Diagnostica** del foglio. Correggi gli errori di cablaggio o di modello segnalati prima di fare affidamento sui valori.

In un foglio di simulazione, **Esegui** e **Arresta** compaiono sulla barra degli strumenti principale. Il foglio si apre su **Configurazione**. **Cronologia** e **Diagnostica** compaiono dopo un'esecuzione; **Misurazioni** e **Dati** compaiono quando sono disponibili dati numerici. Gli strumenti Circuit Explorer si trovano sotto le impostazioni di analisi in Configurazione; aggiungi solo gli strumenti necessari tramite **Aggiungi strumenti**.

Tutti i fogli schematici di un disegno formano **un unico circuito**. Ogni foglio di simulazione ha una configurazione distinta: analisi, parametri, modelli allegati, selezioni dei segnali, istruzioni e cronologia delle esecuzioni. Aggiungere un secondo foglio di simulazione non crea un secondo circuito schematico isolato. Consente di analizzare lo stesso circuito in un altro modo, per esempio affiancando un'analisi CA a un'analisi transitoria.

Usa un nome di configurazione distinto per ogni analisi. La duplicazione di una configurazione copia le relative definizioni, ma non le acquisizioni. È possibile eseguire una sola acquisizione alla volta; scansioni e studi eseguono i casi in sequenza.

## Terra, connessioni e modelli
{: #ground-connections-and-models}

Il riferimento di tensione di SPICE è il nodo **0**. Un simbolo di alimentazione o un'etichetta di rete con quel valore esatto stabilisce il riferimento. La sola parola **GND** è un normale nome di rete, a meno che non la si colleghi anche al nodo 0. Circuiti flottanti, pin di alimentazione dei modelli non alimentati e ritorni delle sorgenti non collegati sono problemi comuni alla prima esecuzione.

I fili devono incontrare i pin nei relativi punti di connessione. Il testo nelle vicinanze non costituisce una connessione. Un filo che tocca l'estremità di un altro filo o il socket di un componente può creare una giunzione anche se non era nelle intenzioni. Usa [la connettività dei fili](../Wires/) e la netlist generata per risolvere i disegni ambigui.

Ogni componente simulato richiede un template, un modello e una mappatura dei pin validi. Usa le proprietà **SPICE** del componente inserito per controllarli. Consulta [Modelli SPICE e output della netlist](../SPICE-output/) prima di allegare modelli del produttore o adattare un simbolo destinato solo al disegno.

## Configurazione, Esegui e Arresta
{: #setup-run-and-stop}

**Esegui** avvia una nuova acquisizione usando il circuito e la configurazione correnti. I grafici possono aggiornarsi man mano che arrivano i dati. **Arresta** termina l'acquisizione e conserva i dati già arrivati; lo stato e la disponibilità dell'esecuzione indicano cosa è stato mantenuto. Non è un comando di pausa/ripresa. Avvia un'altra esecuzione per ricalcolare.

Le modifiche al circuito, al modello o alla configurazione rendono storico il risultato precedente. TinyCAD contrassegna i risultati che richiedono una nuova esecuzione, invece di presentare i vecchi valori come misurazioni del circuito modificato. La cronologia registra l'identità del circuito e delle impostazioni, il backend, l'ora e l'esito. Selezionare un'acquisizione precedente significa selezionare dati precedenti; non ripristina il vecchio schema come operazione di annullamento.

## Salvare e condividere i risultati
{: #save-and-share-results}

Salva il disegno per conservarne il circuito, i modelli, le configurazioni e i risultati acquisiti. TinyCAD usa automaticamente **`.dzn`** quando un disegno contiene componenti, impostazioni o risultati di simulazione. **Salva senza risultati** conserva le definizioni della simulazione e i metadati scalari/report acquisiti, omettendo però gli array numerici delle forme d'onda; i grafici che richiedono tali array necessitano quindi di una nuova acquisizione.

I dati numerici conservati sono limitati a 64 MiB per esecuzione e 256 MiB per disegno, con un massimo di 1.000 esecuzioni per configurazione. Gli studi lunghi con passi temporali fini possono raggiungere questi limiti. Esporta i grafici importanti e i dati CSV ed elimina i risultati che non ti servono più. Salva gli allegati dei modelli insieme al disegno, così chi lo riceve non deve accedere ai percorsi locali dei tuoi file.

## Disegni di simulazione `.dzn`
{: #dzn-simulation-drawings}
{: #dzn-simulation-drawings}

**`.dzn` è il formato di disegno compresso di TinyCAD, supportato da TinyCAD v4 e versioni successive.** Racchiude in un unico file basato su ZIP lo schema, i simboli incorporati, i fogli di simulazione, le impostazioni delle sorgenti, il testo dei modelli allegati e le eventuali acquisizioni conservate. I dati numerici delle forme d'onda sono archiviati in modo efficiente nel contenitore, inclusi i risultati CA complessi. Il file si apre e si salva con i normali comandi **File → Apri**, **Salva** e **Salva con nome**; non è necessario estrarlo manualmente.

I disegni ordinari usano il formato XML **`.dsn`**. TinyCAD sceglie automaticamente `.dzn` quando è presente contenuto di simulazione, inclusi sorgenti, sonde, strumenti virtuali, attributi SPICE, la terra denominata `0`, fogli di simulazione o risultati. **Salva senza risultati** usa comunque `.dzn` quando conserva la configurazione della simulazione: rimuove gli array di forme d'onda di grandi dimensioni, non le definizioni dell'esperimento.

Usa **Salva senza risultati** per creare una copia più piccola da condividere, se chi la riceve può eseguire di nuovo la simulazione. Conserva i risultati se vuoi che chi la riceve possa esaminare l'acquisizione, le misurazioni e i dettagli del motore senza rieseguire la simulazione. Un'acquisizione salvata descrive il circuito al momento dell'esecuzione; non sostituisce una nuova esecuzione dopo una modifica.

TinyCAD v3 non può aprire i file `.dzn`. Cambiare l'estensione in `.dsn` non converte il formato né rende compatibili con v3 i nuovi record di simulazione. Conserva una copia originale quando scambi un progetto con una versione precedente di TinyCAD. Un'esportazione `.cir` è testo SPICE destinato a un simulatore; è diversa da entrambi i formati di disegno TinyCAD.

## Proseguire con la documentazione di riferimento
{: #continue-with-the-reference}

- [Analisi e impostazioni](../Simulation-Analyses/) — continua, transitoria, CA, rumore, funzione di trasferimento e poli-zeri.
- [Sorgenti, sonde e strumenti virtuali](../Simulation-Sources-and-Instruments/) — eccitazioni, collegamenti di misura e carico.
- [Grafici, misurazioni e Circuit Explorer](../Simulation-Charts-and-Measurements/) — regolazione, scansioni, requisiti e studi.
- [Modelli SPICE inclusi](../Bundled-SPICE-Models/) — trovare, allegare e personalizzare un modello.
- [Modelli SPICE e output della netlist](../SPICE-output/) — template, file di modelli e simulazione esterna.
- [XSPICE e simulazione digitale](../XSPICE/) — modelli a eventi discreti e a segnali misti per Desktop.
- [Risoluzione dei problemi](../Simulation-Troubleshooting/) — diagnosticare problemi di connettività, modelli e calcolo numerico.
- [Esercitazioni](../Simulation-Tutorials/) — i corsi SPICE e XSPICE esistenti completi, con disegni eseguibili.

Per consultare il riferimento sul linguaggio e sui dispositivi del simulatore, usa la [documentazione ufficiale di ngspice](https://ngspice.sourceforge.io/docs.html), il [manuale utente in PDF](https://ngspice.sourceforge.io/docs/ngspice-manual.pdf) e il [manuale HTML](https://ngspice.sourceforge.io/docs/ngspice-html-manual/manual.xhtml). Il manuale descrive ngspice nel suo insieme; TinyCAD espone i flussi di lavoro integrati supportati descritti qui, anziché una shell di comandi senza restrizioni.
