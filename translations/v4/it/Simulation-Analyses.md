---
layout: default
---
# Scegliere un'analisi
{: #choose-an-analysis}

Scegli un'analisi nella scheda **Setup** di un [foglio di simulazione](../Simulation/). Selezionala in base alla domanda a cui vuoi rispondere. Una sinusoide nel dominio del tempo e uno sweep di frequenza AC sono esperimenti diversi, anche quando usano lo stesso simbolo di sorgente.

| Analisi | Domanda | Risultato principale |
| --- | --- | --- |
| **Operating Point** | Quali sono le tensioni e le correnti di polarizzazione DC? | Valori scalari |
| **Transient** | Cosa accade dopo una variazione o durante cicli ripetuti? | Segnali nel tempo |
| **AC** | Come cambia un piccolo segnale in funzione della frequenza? | Segnali complessi in funzione della frequenza |
| **DC sweep** | Come cambia il comportamento DC al variare di una sorgente indipendente? | Segnali in funzione del valore della sorgente |
| **Noise** | Quale rumore raggiunge l'uscita scelta? | Grafici del rumore spettrale e integrato |
| **Transfer Function** | Qual è la funzione di trasferimento DC a piccolo segnale da una sorgente specificata? | Guadagno e resistenza d'ingresso/uscita |
| **Pole-Zero** | Dove si trovano i poli e gli zeri della funzione di trasferimento configurata? | Risultati complessi di poli/zeri |

## Punto di lavoro
{: #operating-point}

Il punto di lavoro determina una soluzione DC a regime. I condensatori ideali sono circuiti aperti e gli induttori ideali sono cortocircuiti in DC. I dispositivi non lineari, come diodi e transistor, vengono risolti alle rispettive condizioni di polarizzazione. Verifica questa analisi prima di esaminare la risposta in frequenza di un amplificatore a transistor: un transistor polarizzato in modo errato verrà linearizzato attorno allo stato sbagliato.

Usa **Data** per visualizzare le tensioni di nodo e le correnti di ramo. La tensione è riferita alla massa 0. Il segno della corrente segue l'ordine dei terminali dichiarato dal dispositivo; una corrente negativa nell'alimentazione può semplicemente indicare che sta erogando potenza. L'[esercitazione DC](../SPICE-Tutorial-02/) illustra tensione, corrente e potenza.

![Risultati scalari di tensione e corrente ottenuti da una nuova esecuzione del punto di lavoro del partitore](../Images/simulation/simulation-data.png)

## Transient: comportamento nel tempo
{: #transient-behaviour-over-time}

Imposta **Duration** abbastanza lunga da includere l'evento e la parte della risposta che devi misurare. Imposta **Maximum step** sufficientemente piccolo da risolvere la caratteristica più rapida di rilievo. Per un impulso, potrebbe trattarsi del fronte anziché del periodo di ripetizione. Una visualizzazione dall'aspetto uniforme non può ricostruire transizioni che il risolutore non ha risolto.

Per un circuito RC in carica, la costante di tempo è `τ = R × C`. Circa cinque costanti di tempo mostrano gran parte della risposta di assestamento del primo ordine. Per misurare il ripple o il valore RMS, simula un numero sufficiente di cicli per raggiungere una condizione di regime e misura una finestra successiva, evitando di includere involontariamente l'avvio.

Il risolutore usa passi temporali adattivi. Il passo massimo ne limita l'ampiezza, ma non garantisce una griglia di campionamento equidistante. Gli algoritmi di misura tengono conto degli effettivi istanti di campionamento. Lo zoom del grafico modifica la visualizzazione, non il passo temporale di acquisizione.

Per impostazione predefinita, un'esecuzione transitoria calcola prima un punto di lavoro DC. L'opzione delle condizioni iniziali che salta questo passaggio corrisponde a SPICE **UIC**. Usala deliberatamente quando lo stato iniziale specificato fa parte dell'esperimento; non è una soluzione generica per un circuito collegato in modo errato. Vedi [carica di un circuito RC](../SPICE-Tutorial-04/) e [raddrizzamento e ripple](../SPICE-Tutorial-06/).

## AC: risposta in frequenza a piccolo segnale
{: #ac-small-signal-frequency-response}

L'analisi AC calcola prima il punto di lavoro, linearizza in quel punto i dispositivi non lineari e calcola la risposta a una piccola perturbazione sinusoidale. **Non** esegue uno sweep di una grande sinusoide transitoria fino al clipping. Usa l'analisi transitoria per studiare clipping, distorsione ed escursioni di grande segnale.

Imposta le frequenze iniziale e finale e i punti per decade. Uno sweep logaritmico è utile quando si studiano diversi ordini di grandezza. Aumenta la risoluzione in frequenza in prossimità di una risonanza stretta o di frequenze di taglio ravvicinate.

Imposta l'**ampiezza AC** e la fase della sorgente separatamente dalle impostazioni della sua forma d'onda transitoria. Un'ampiezza AC di **1 V** con fase **0°** rende facile interpretare il trasferimento di tensione con un solo ingresso. La sola ampiezza di una sinusoide transitoria non abilita uno stimolo AC. Per un ingresso generico, calcola il rapporto complesso `V(out) / V(in)`; la sola tensione d'uscita non è sempre il guadagno.

![Impostazioni dello sweep AC per il filtro RC incluso](../Images/simulation/ac-setup.png)

Per un filtro passa-basso del primo ordine con R = 1 kΩ e C = 1 µF, `fc = 1 / (2πRC) ≈ 159.15 Hz`. A tale frequenza, un filtro con banda passante unitaria ha un guadagno di circa 0,707, ovvero −3,0103 dB, e una fase di circa −45°. L'[esercitazione sui filtri](../SPICE-Tutorial-05/) mostra modulo, dB e fase.

![Risultati AC effettivi ottenuti eseguendo da zero l'esempio RC nel browser](../Images/simulation/ac-charts.png)

## DC sweep
{: #dc-sweep}

Scegli il **riferimento della sorgente**, ad esempio `V1`, e inserisci i valori iniziale, finale e di passo. Il riferimento identifica una sorgente indipendente di tensione/corrente; non è un'etichetta di rete. Scegli un passo che proceda dal valore iniziale verso quello finale.

Uno sweep DC risolve una successione di condizioni di polarizzazione. È utile per ottenere la curva I–V di un diodo o la curva di trasferimento statica di un amplificatore. Non modella la rapidità con cui cambia la sorgente né la carica accumulata durante una rampa. Per questo, applica una forma d'onda variabile nel tempo e usa l'analisi transitoria.

Questa analisi è diversa dallo **sweep di una variabile di Circuit Explorer**, che esegue ripetutamente un'analisi selezionata modificando un componente numerico o un parametro di configurazione. Ad esempio, esegui lo sweep di R1 su cinque valori ripetendo un'analisi AC per confrontare le frequenze di taglio del filtro.

## Rumore
{: #noise}

Specifica la sorgente d'ingresso e i nodi di uscita/riferimento, quindi l'intervallo di frequenze e la risoluzione. L'uscita è una differenza di tensione; verifica il riferimento scelto. L'analisi del rumore usa i contributi di rumore a piccolo segnale attorno al punto di lavoro. Richiede modelli di dispositivi con caratteristiche di rumore; a un blocco comportamentale ideale e privo di rumore non viene assegnato automaticamente lo spettro di rumore di un dispositivo fisico.

Seleziona il grafico dei risultati corretto: la densità **spettrale** e il rumore **integrato** sono grandezze diverse. Fai attenzione alle unità del grafico; una densità di ampiezza in V/√Hz non è una tensione finché non viene integrata su una banda definita. Vedi [analisi di progettazione](../SPICE-Tutorial-10/).

## Funzione di trasferimento e poli-zeri
{: #transfer-function-and-pole-zero}

**Funzione di trasferimento** (`.tf`) usa una sorgente indipendente specificata esplicitamente e una porta di uscita per calcolare il guadagno DC a piccolo segnale e la resistenza d'ingresso/uscita. Non è lo sweep completo in frequenza di un'analisi AC. Verifica il riferimento della sorgente e che l'uscita sia misurata rispetto al nodo corretto.

L'analisi **Pole-Zero** esamina i poli e gli zeri della funzione di trasferimento a piccolo segnale configurata. Le scelte di porta e funzione di trasferimento sono importanti: non si tratta di una ricerca di ogni possibile comportamento di uno schema. Interpreta i risultati nel piano complesso insieme ai risultati AC e transitori, anziché considerarli un sostituto di un modello polarizzato correttamente.

## Temperatura, unità e parametri
{: #temperature-units-and-parameters}

La temperatura di configurazione è espressa in **°C**. Influisce sui dispositivi i cui modelli implementano la dipendenza dalla temperatura; non aggiunge fisica termica a un componente ideale. I parametri di configurazione con nome consentono di riutilizzare un valore numerico nelle espressioni SPICE compatibili e nei collegamenti di esplorazione.

I controlli numerici accettano la notazione ingegneristica, come `5ms`, `10us` e `1kHz`. Nel **testo SPICE**, i suffissi seguono le regole SPICE: `k` è kilo, `u` micro, `n` nano e **`m` o `M` significa milli**. Scrivi **`Meg`** per mega, ad esempio `1Meg` per un megaohm. Non presumere che `1M` significhi un milione.

Il calcolo diretto di una costante di tempo o di una frequenza di taglio è un controllo utile. Non sostituisce la valutazione degli effetti di carico: la resistenza d'uscita di un generatore, la resistenza d'ingresso di un misuratore o lo stadio successivo possono modificare la risposta effettiva.

Per la sintassi completa delle analisi e il comportamento dei modelli, consulta il [manuale ufficiale di ngspice](https://ngspice.sourceforge.io/docs.html). Per i controlli di TinyCAD, continua con [sorgenti e strumenti](../Simulation-Sources-and-Instruments/) o [grafici e misure](../Simulation-Charts-and-Measurements/).
