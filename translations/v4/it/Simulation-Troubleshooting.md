---
layout: default
---
# Risoluzione dei problemi delle simulazioni
{: #troubleshoot-simulations}

Leggere lo stato di acquisizione e l'output diagnostico prima di modificare le impostazioni. Distinguere tra **un'esecuzione non riuscita**, **un'esecuzione valida con comportamento inatteso** e **una misura non disponibile nel risultato selezionato**. Richiedono verifiche diverse.

## La simulazione non si avvia
{: #the-simulation-will-not-start}

| Sintomo | Verifica |
| --- | --- |
| Massa mancante / circuito flottante | Collegare un simbolo di alimentazione o un'etichetta con valore **0**. Un'etichetta GND separata non corrisponde automaticamente al nodo 0. Controllare i ritorni delle sorgenti e i sottocircuiti isolati. |
| Modello del componente mancante | Selezionare il simbolo e controllare **SPICE**. Usare un componente di libreria con modello oppure [associare una definizione inclusa o personalizzata](../Bundled-SPICE-Models/). |
| Nessun modello corrisponde alla ricerca | Cancellare la ricerca o provare un alias del componente o una famiglia di dispositivi. Un simbolo SPICE essentials mostra solo i modelli verificati. |
| Attributi mancanti o mappatura dei pin non valida | Esaminare le proprietà SPICE del componente e l'ordine effettivo dei terminali del modello. Le sostituzioni dell'istanza possono modificare i valori predefiniti. |
| Modello/include non trovato | Associare il testo del modello e le relative dipendenze al foglio Simulation usando nomi file logici corrispondenti. Un percorso assoluto locale o un URL web non viene recuperato automaticamente. |
| Direttive di analisi in un componente | Rimuovere `.op`, `.tran`, `.ac`, `.end` legacy e il testo di controllo dell'esecuzione dagli attributi del componente. Il foglio Simulation integrato gestisce le impostazioni di analisi. |
| Modello XSPICE non disponibile nel browser | Aprire il disegno in Desktop per avviare una nuova esecuzione nativa. È comunque possibile esaminare nel browser i risultati salvati. |
| Sorgente o intervallo non valido | Controllare i campi della forma d'onda, i tempi PWL crescenti, i valori iniziale/finale, la direzione dello sweep e le quantità positive di frequenza/tempo. |

## Il risultato è errato o il risolutore non converge
{: #a-result-is-wrong-or-the-solver-does-not-converge}

**Esaminare prima il circuito.** Una linea che oltrepassa l'estremità di un filo o una presa inutilizzata può creare una connessione accidentale. Controllare le giunzioni a T, le effettive estremità dei pin, le etichette di rete e le alimentazioni nascoste. Una sonda di corrente o un amperometro collegati ai capi di una sorgente possono cortocircuitarla. Usare la netlist generata per verificare cosa ha ricevuto il simulatore.

Verificare orientamento e ordine del modello: polarità del diodo, collettore/base/emettitore del BJT, pin di alimentazione dell'amplificatore operazionale e ordine dei pin del sottocircuito. Usare riferimenti univoci e significativi e verificare che il riferimento della sorgente nelle configurazioni sweep/rumore/trasferimento corrisponda alla sorgente prevista.

Verificare la polarizzazione DC con Operating Point prima di esaminare l'AC. Anelli di sorgenti ideali, nodi flottanti, transizioni ideali brusche e parametri del modello irragionevoli possono rendere difficile o impossibile la risoluzione del circuito. Aggiungere resistenze fisicamente giustificate o tempi di fronte finiti quando rappresentano l'esperimento reale. Ridurre un circuito complesso alla più piccola sezione che presenta il problema prima di modificare le opzioni numeriche.

Controllare i suffissi numerici: **1M nel testo SPICE indica 1 milli-unità, non un mega-unità**; usare `1Meg` per mega. Esaminare separatamente temperatura, valore DC della sorgente e impostazioni transitorie/AC. L'ampiezza transitoria di una sorgente non diventa automaticamente la sua ampiezza AC a piccolo segnale.

## La forma d'onda sembra incompleta
{: #the-waveform-looks-incomplete}

- Aumentare la durata transitoria se l'avvio non si è stabilizzato o il ciclo richiesto è al di fuori dell'esecuzione.
- Ridurre il passo massimo per risolvere fronti rapidi o impulsi stretti. Lo zoom della visualizzazione non può ricreare campioni mancanti.
- Controllare la configurazione selezionata, l'acquisizione, il grafico dei risultati, la visibilità della legenda, le unità e l'intervallo degli assi.
- Per l'AC, usare un numero sufficiente di punti vicino a una risonanza stretta e il rapporto ingresso/uscita corretto.
- Se l'esecuzione è stata interrotta o non è riuscita, controllare la disponibilità effettiva dei dati; una traccia parziale non è un esperimento completato.

## I grafici o le letture delle sonde non sono aggiornati
{: #charts-or-probe-readings-are-stale}

Le modifiche al cablaggio, ai valori, al testo del modello o alla configurazione richiedono un nuovo **Run**. Le acquisizioni salvate descrivono i dati di ingresso originali. La selezione della cronologia non annulla le modifiche al disegno. Un tutorial incluso può aprirsi con un risultato di riferimento conservato prima che si avvii una simulazione.

Usare **Simulation → Show charts**, oppure in Desktop **View → Show Charts**, se il pannello è nascosto. Se si rimuove un grafico automatico di una sonda, rimane rimosso finché non lo si aggiunge di nuovo esplicitamente. Quando viene chiusa, una finestra separata del grafico torna al pannello.

## Una misura non è disponibile
{: #a-measurement-is-unavailable}

Controllare l'associazione del segnale, l'unità, la finestra, la soglia e i livelli iniziale/finale espliciti. Le misure temporali richiedono attraversamenti/cicli completi. Una misura di assestamento deve terminare all'interno della banda finale dichiarata. La frequenza di taglio richiede l'attraversamento richiesto e il riferimento di guadagno; la larghezza di banda richiede due attraversamenti. Una risonanza al limite dello sweep non è risolta. Le correnti/potenze dei dispositivi non supportate non vengono stimate.

Un requisito non disponibile non è superato. Esportare le condizioni e lo stato di errore nei rapporti dello studio e mantenere visibili i casi di tolleranza non convergenti. Se uno studio non ha requisiti valutabili, non è disponibile alcuna stima della resa.

## Salvataggio e riproduzione di un'indagine
{: #saving-and-reproducing-an-investigation}

Mantenere insieme il disegno, gli allegati dei modelli, le impostazioni di analisi, le impostazioni delle sorgenti, la temperatura e le acquisizioni pertinenti. Se si è salvato senza risultati numerici o li si è rimossi per ridurre le dimensioni del file, eseguire di nuovo la simulazione per ripristinare i grafici. Le istantanee conservate di valori scalari/rapporti non ricreano gli array delle forme d'onda mancanti.

Un rapporto riproducibile specifica le ipotesi del modello, il motore, la finestra di misura e le condizioni. Per isolare un problema relativo al linguaggio del simulatore, confrontare i risultati con i [valori attesi del tutorial](../Simulation-Tutorials/) e il [manuale ufficiale di ngspice](https://ngspice.sourceforge.io/docs.html).
