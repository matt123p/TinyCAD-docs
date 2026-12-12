---
layout: default
---
# Tracciare, misurare e confrontare i risultati
{: #plot-measure-and-compare-results}

Dopo un [run di simulazione](../Simulation/), usa i grafici per esplorare la forma d'onda e le misure denominate per registrare quantità ripetibili. Circuit Explorer aggiunge regolazioni temporanee, esecuzioni ripetute, requisiti e rapporti di studio.

Apri **Foglio di simulazione → Setup**, quindi scorri fino a **Circuit Explorer**. Usa **Aggiungi strumenti** per aggiungere Misure, Regolazione / sweep, Requisiti, Sovrapposizione DC o Laboratorio di analisi, secondo necessità. Gli strumenti configurati compaiono nell'elenco a sinistra. **Nascondi strumento** nasconde i controlli mantenendone le impostazioni salvate. I grafici restano nel pannello separato a destra.

## Visualizzare e disporre i grafici
{: #show-and-arrange-charts}

Sia nel browser sia in Desktop, scegli **Simulazione → Mostra grafici** nella barra degli strumenti. Desktop offre anche **Visualizza → Mostra grafici**. Trascina il bordo sinistro del pannello **Grafici di simulazione** a destra per ridimensionarlo. Seleziona un setup e un'acquisizione; usa **Esegui** o **Arresta** senza uscire dallo schema.

I grafici delle sonde vengono aggiunti automaticamente. Se non ci sono sonde, al setup viene assegnato un grafico di uscita. Usa **Aggiungi grafico** per un'altra sonda o una vista personalizzata, quindi **Scegli segnali**. I titoli dei grafici sono modificabili. Un'analisi con più grafici, come l'analisi del rumore, dispone di un selettore dei grafici dei risultati.

Fai clic sulle voci della legenda per nascondere le tracce. Tensione, corrente e altre unità usano assi etichettati; non leggere una corrente sulla scala della tensione. I dati AC complessi possono mostrare parti reale/immaginaria, modulo, dB o fase. Il modulo dell'uscita in dB non è automaticamente un guadagno di trasferimento, a meno che l'ingresso non sia normalizzato in modo appropriato.

Usa la rotella/pizzica per ingrandire, trascina per spostare, **Maiusc-trascina** per selezionare una regione e **Adatta** per ripristinare la vista. I cursori numerici consentono di ispezionare le posizioni dei campioni. Per mantenere reattiva la panoramica, i risultati di grandi dimensioni vengono visualizzati con dati ridotti; l'ingrandimento affina la vista. Le baseline compatibili fissate compaiono come sovrapposizioni tratteggiate.

### Sganciare ed esportare
{: #pop-out-and-export}

**Sgancia grafico** apre una finestra indipendente in entrambi i prodotti. È possibile sganciare più grafici. Chiudendo una finestra sganciata, il grafico torna nel pannello; × su un grafico ancorato rimuove il grafico. I grafici sganciati condividono i dati dei risultati correnti e non avviano simulazioni separate.

**Scarica CSV** esporta tutti i campioni conservati per i segnali selezionati e la relativa scala, inclusi i valori immaginari. L'esportazione è indipendente dall'ingrandimento o dal campionamento visualizzati. I grafici principali offrono anche il download in **PNG**. Insieme a un rapporto, conserva il setup, l'acquisizione e le unità selezionati, affinché chi lo legge possa sapere a quale esperimento si riferiscono i dati.

## Provare l'indagine RC preparata
{: #try-the-prepared-rc-investigation}

Scarica [RC low-pass.dzn](../examples/simulation/rc-low-pass.dzn), aprilo tramite **File → Apri** ed eseguilo. Questo file complementare è separato dall'esempio di tutorial incluso denominato **rc-ac**. Contiene definizioni preparate di misure, requisiti e regolazione.

Con R1 = 1 kΩ e C = 1 µF, la frequenza di taglio nominale è circa 159.15 Hz. **Misure** include la frequenza di taglio, il guadagno a 100 Hz e la fase alla frequenza di taglio ideale; **Requisiti** verifica che la frequenza di taglio sia compresa tra 150 e 170 Hz.

![Controlli di regolazione di Circuit Explorer nel disegno RC complementare](../Images/simulation/explorer-tuning.png)

## Regolare senza modificare il circuito salvato
{: #tune-without-changing-the-saved-circuit}

In **Regolazione / sweep**, seleziona un componente e una proprietà numerica, quindi **Aggiungi controllo di regolazione**. Selezionando un componente nello schema, questo viene preselezionato nel selettore. È inoltre possibile associare impostazioni supportate di sorgenti/strumenti e parametri del setup denominati. Testo arbitrario, espressioni e contenuto dei file modello non sono regolabili tramite slider.

I controlli supportano unità, limiti, scale lineari/logaritmiche e arrotondamento ai valori preferenziali E12/E24/E96. Dopo una modifica, l'esecuzione viene pianificata dopo circa 500 ms. I valori temporanei sono separati dai valori dei componenti salvati.

- **Annulla regolazione** ripristina la modifica temporanea precedente.
- **Reimposta** ripristina i valori originali e l'acquisizione.
- **Applica** scrive le modifiche nello schema come un'unica operazione annullabile.

Una proprietà numerica influenza il circuito solo se il template SPICE del componente la usa effettivamente. Non presumere che la modifica di un attributo inutilizzato cambi il modello.

### Sweep a una variabile
{: #one-variable-sweeps}

Espandi **Sweep a una variabile** e scegli un controllo. Usa da 2 a 100 punti lineari/logaritmici oppure da 1 a 100 valori espliciti, separati da spazi o punti e virgola. **Esegui sweep** esegue l'analisi selezionata per ciascun valore. **Annulla** interrompe la pianificazione di ulteriori casi e conserva i risultati completati.

Il file RC complementare prepara i valori 1 kΩ, 2.2 kΩ, 4.7 kΩ, 6.8 kΩ e 10 kΩ. Le rispettive frequenze di taglio ideali sono circa 159.15, 72.34, 33.86, 23.41 e 15.92 Hz. Confronta le sovrapposizioni o una metrica denominata rispetto al valore del parametro. È diverso dall'[analisi DC sweep](../Simulation-Analyses/#dc-sweep), che varia una sorgente indipendente nell'ambito di un'analisi DC.

Le definizioni dello sweep, i valori, le unità, lo stato di esecuzione e le metriche acquisite vengono salvati in `.dzn`. **Sweep salvato** riapre un gruppo. La rimozione dei risultati grezzi elimina le sovrapposizioni delle forme d'onda, ma le tabelle scalari acquisite e i metadati del rapporto possono rimanere. Vengono conservati fino a 100 gruppi di sweep, nel rispetto dei normali limiti di acquisizione e dei dati.

## Definire misure denominate
{: #define-named-measurements}

In **Misure**, aggiungi un nome, seleziona un segnale/componente ed espandi le relative impostazioni. Imposta una finestra temporale/di frequenza significativa e i livelli o riferimenti necessari. I collegamenti a componenti/sonde usano l'identità del foglio e il riferimento, così da poter sopravvivere alla riapertura.

![Misure preparate di frequenza di taglio, guadagno e fase](../Images/simulation/explorer-measurements.png)

| Misura | Interpretazione |
| --- | --- |
| Valore, minimo, massimo, picco-picco | Valore di un segnale in una posizione oppure estremi entro la finestra scelta |
| Media, RMS, RMS dell'ondulazione | Quantità transitorie ponderate nel tempo; il valore RMS dell'ondulazione rimuove la media |
| Integrale | Area nel tempo; integrando i watt si ottengono joule |
| Tempo di salita/discesa | Prima transizione completa dal 10% al 90% tra i livelli basso/alto dichiarati |
| Periodo, frequenza, duty cycle, durata dell'impulso | Primo ciclo/impulso completo, usando una soglia esplicita o il livello medio della finestra |
| Ritardo | Primo attraversamento crescente dell'uscita meno il primo attraversamento del riferimento, alla stessa soglia |
| Sovraelongazione/sottoelongazione | Escursione rispetto ai livelli iniziale/finale dichiarati e all'ampiezza del gradino |
| Tempo di assestamento | Ultimo ingresso nella banda di tolleranza del valore finale, misurato dall'inizio della finestra |
| Costante di tempo | Primo attraversamento di iniziale + (finale − iniziale) × (1 − 1/e), misurato dall'inizio della finestra |
| Guadagno/fase AC | Rapporto complesso uscita/ingresso alla frequenza scelta |
| Frequenza di taglio/banda passante | Attraversamenti a metà potenza, −3.0103 dB rispetto al riferimento di guadagno scelto |
| Risonanza | Picco di modulo interno più elevato; un massimo al limite non costituisce una risonanza determinata |
| Metriche di risposta aggiuntive | Ripple di banda passante, attenuazione di banda eliminata, modulo dell'impedenza di porta e ritardo di gruppo |

L'integrazione transitoria tiene conto dei passi temporali disuguali e degli estremi della finestra interpolati. Il valore RMS include la componente continua; il valore RMS dell'ondulazione la rimuove. Il ritardo può essere negativo se l'attraversamento dell'uscita precede quello del riferimento. Le metriche temporali richiedono che nella finestra sia presente una porzione sufficiente della transizione o del ciclo pertinente.

Dichiara i livelli iniziale/finale per le metriche del gradino. Un livello finale errato rende fuorvianti il tempo di assestamento e la sovraelongazione. Un campione finale non assestato, un attraversamento mancante, un collegamento ambiguo, un'unità non corrispondente o una finestra non valida produce **non disponibile**, non uno zero inventato.

Per la frequenza di taglio, usa un guadagno di riferimento lineare esplicito oppure **picco**. Un riferimento unitario è adatto al semplice filtro RC, ma un amplificatore con guadagno 20 richiede un riferimento diverso. La banda passante richiede due attraversamenti validi; l'interpolazione della frequenza è logaritmica. Un picco arbitrario al limite dello sweep non determina una risonanza.

## Requisiti e sovrapposizioni DC
{: #requirements-and-dc-overlays}

Usa **Requisiti** per verificare una misura denominata rispetto a **almeno**, **al massimo** o un intervallo inclusivo **compreso tra**. Le unità devono corrispondere. Gli esiti sono **superato**, **non superato** o **non disponibile**; una metrica non disponibile non equivale a un requisito superato.

![Requisito sulla frequenza di taglio RC con un intervallo di accettabilità esplicito](../Images/simulation/explorer-requirements.png)

Seleziona una misura disponibile per esaminarne gli elementi probatori e l'eventuale evidenziazione applicabile nello schema. Conserva le definizioni delle misure, le finestre e le soglie insieme ai risultati esportati. L'evidenziazione bidirezionale generale delle sonde non è completa per ogni tipo di segnale o modello.

La sovrapposizione DC sullo schema richiede un'acquisizione del punto di funzionamento completata e aggiornata. La tensione è riferita a 0; il verso della corrente segue l'ordine dei terminali configurato. La potenza assorbita è positiva, quindi una sorgente che eroga potenza può avere potenza negativa. La corrente di un resistore ideale può essere ricavata da V/R; le correnti dei dispositivi non supportati vengono omesse invece di essere inventate.

## Laboratorio di analisi
{: #analysis-lab}

![Flussi di lavoro del laboratorio di analisi in Circuit Explorer](../Images/simulation/analysis-lab.png)

### Risposta in frequenza e degli amplificatori
{: #frequency-and-amplifier-response}

Scegli ingresso/uscita, intervallo di frequenza e frequenza di lettura. Esegui AC per esaminare guadagno, fase, frequenza di taglio, banda passante, risonanza, Q del passa-banda e ritardo di gruppo. Per Q del passa-banda si intende `f₀ / half-power bandwidth`. I calcoli della funzione di trasferimento usano uno stimolo denominato esplicitamente. L'impedenza di porta richiede una configurazione di prova di tensione/corrente deliberata; il rapporto arbitrario tra nodi non è una misura del guadagno d'anello.

### Tolleranze e casi estremi
{: #tolerance-and-corners}

Uno studio Monte Carlo ripete le esecuzioni con distribuzioni dei componenti configurate: uniforme limitata con tolleranza ± oppure normale illimitata, specificata tramite deviazione standard. Imposta un seed casuale senza segno e da 2 a 100 casi. Riutilizzando seed e setup, il campionamento è ripetibile. I gruppi completamente correlati positivamente condividono un'estrazione standardizzata e devono usare un unico tipo di distribuzione.

I valori campionati non positivi per resistenza, capacità, induttanza o frequenza fisiche costituiscono casi non riusciti. Esamina gli errori invece di escluderli silenziosamente. Media, deviazione standard campionaria e istogrammi descrivono i risultati campionati, non tutti i componenti fabbricati possibili.

La ricerca dei casi estremi enumera fino a sei variabili indipendenti, ovvero 64 vertici. Ignora i gruppi di correlazione Monte Carlo. Il risultato peggiore osservato riportato non dimostra il caso peggiore globale tra i vertici. La resa è indicativa e dipende dalle ipotesi sul modello/distribuzione inserite; uno studio senza requisiti valutabili non fornisce una stima della resa.

### Casi di test
{: #test-cases}

Acquisisci un'analisi, i parametri, le definizioni e i collegamenti di tracce/misure/requisiti come caso. Assegna ai casi temperature o override diversi per parametri, stimoli e carichi, quindi esegui la suite. I casi condividono lo **schema e i modelli correnti**; non sono revisioni storiche indipendenti del circuito. Ogni esecuzione registra l'identità dei propri input.

I rapporti JSON contengono condizioni, esiti e cronologia dello studio. Gli studi vengono eseguiti in sequenza e possono essere annullati; i casi non riusciti o non convergenti restano visibili. Definizioni, seed, condizioni dei casi e riferimenti ai gruppi persistono in `.dzn`. Vengono conservati gli ultimi 100 gruppi di studio, entro i normali limiti dei risultati.

### Potenza, efficienza e sollecitazioni
{: #power-efficiency-and-stress}

Scegli i segnali di potenza dei componenti supportati e i limiti espliciti per tensione, corrente o potenza di picco. Le misure Media/RMS/Integrale forniscono potenza media, corrente RMS ed energia. Per calcolare l'efficienza occorrono un confine di ingresso alimentante con segno corretto e un confine di carico utile assorbente. Correnti dei dispositivi non supportate o ambigue rendono il risultato non disponibile.

L'analisi AC a piccolo segnale non è una prova di sollecitazione a grande segnale. Un limite numerico inserito in TinyCAD non aggiunge un modello termico del package, una specifica per impulsi o un meccanismo di protezione. Usa condizioni transitorie e modelli appropriati alla domanda e conserva le relative ipotesi nel rapporto.

## Limiti attuali
{: #current-limits}

I flussi di lavoro implementati non includono analisi FFT/distorsione armonica, iniezione automatica di guasti, sweep multidimensionali senza restrizioni, ottimizzazione automatica o Live/Pause collaborativo. Quando esamini i risultati, considera lo stato dell'esecuzione (completata/interrotta/non riuscita) e l'effettiva disponibilità dei dati. Consulta [risoluzione dei problemi](../Simulation-Troubleshooting/) se una metrica o un'acquisizione non è disponibile.
