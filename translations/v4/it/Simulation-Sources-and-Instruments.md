---
layout: default
---
# Aggiungere sorgenti, sonde e strumenti
{: #add-sources-probes-and-instruments}

Il menu **Simulazione (Simulation)** della barra degli strumenti contiene gli strumenti di inserimento **SPICE** e **Strumenti di laboratorio (Lab Equipment)**. Scegliere uno strumento e posizionarlo su uno schema. Fare clic con il pulsante destro o premere Esc per annullare il posizionamento. Gli strumenti selezionati da un foglio Simulazione passano a uno schema per il posizionamento; le relative definizioni sono incorporate nel disegno.

## Sorgenti indipendenti
{: #independent-sources}

Scegliere **Simulazione (Simulation) → SPICE → Inserisci sorgente (Insert Source)**. Il relativo editor si apre prima del posizionamento. Selezionare tensione o corrente e un tipo di segnale. Selezionare il corpo di una sorgente già posizionata per riaprire l'editor in basso.

| Tipo di segnale | Utile per | Impostazioni da verificare |
| --- | --- | --- |
| DC | Polarizzazione e alimentazione costante | Valore DC e polarità |
| Sinusoidale (Sine) | Un ingresso analogico periodico | Offset, ampiezza di picco, frequenza, fase, ritardo e smorzamento |
| Onda quadra/impulsiva (Square/pulse) | Commutazione e temporizzazione | Livelli basso/alto, ritardo, tempo di salita/discesa, larghezza dell'impulso e periodo |
| Triangolare (Triangle) | Una rampa ripetitiva | Livelli, periodo e temporizzazione della rampa |
| Lineare a tratti (PWL) | Una sequenza definita | Coppie tempo/valore crescenti, una coppia per riga |
| Esponenziale (Exponential) | Una transizione sagomata | Livelli, ritardi e costanti di tempo |
| FM | Modulazione di frequenza | Impostazioni della portante e della modulazione |

![Editor della sorgente sinusoidale e anteprima della forma d'onda](../Images/simulation/source-settings.png)

L'anteprima riflette le impostazioni numeriche della forma d'onda. Usarla per individuare offset, picchi o temporizzazioni inattesi prima dell'esecuzione. Impostazioni non valide impediscono l'avvio. L'icona di una sorgente cambia in base alla sua forma d'onda; una sorgente di corrente mantiene la freccia che ne indica la direzione.

**L'ampiezza e la fase AC sono impostazioni separate** per l'analisi in frequenza a piccoli segnali. Sono indipendenti dall'ampiezza della sinusoide transitoria. Anche la polarizzazione DC della sorgente e la forma d'onda transitoria devono essere scelte con attenzione. Vedere [analisi](../Simulation-Analyses/) e [il tutorial sulle sorgenti](../SPICE-Tutorial-03/).

Le nuove sorgenti e sonde hanno un interasse dei terminali compatto di 8 mm. Nei vecchi controlli di grandi dimensioni è disponibile l'opzione **Usa simbolo compatto (Use compact symbol)** nell'editor in basso. La conversione mantiene ancorato il primo terminale ed estende i collegamenti esistenti fino ai terminali ridimensionati, come un'unica modifica annullabile. Dopo aver cambiato le dimensioni, controllare i collegamenti.

## Sonde e massa
{: #probes-and-ground}

| Strumento in **Simulazione (Simulation) → SPICE** | Collegamento | Significato |
| --- | --- | --- |
| **Inserisci sonda (Insert Probe)** | Una punta su una rete | Tensione relativa alla massa 0 |
| **Inserisci sonda differenziale (Insert Differential Probe)** | + e − su due reti | `V(+) − V(−)` |
| **Inserisci sonda di corrente (Insert Current Probe)** | In serie in un ramo | Corrente da + verso − |
| **Inserisci massa (Insert Ground)** | Sulla rete di riferimento del circuito | Collega il simbolo di alimentazione Terra con valore 0 |

L'inserimento di sonde e massa si aggancia a un filo e lo divide nel punto di collegamento. Controllare la posizione effettiva della punta e la polarità. Una sonda di corrente è una **sorgente ideale di tensione da zero volt**: deve essere in serie. Posizionandola ai capi di un'alimentazione si crea un cortocircuito. Quando si inserisce una misura in serie, rimuovere o interrompere il filo parallelo originale.

I pannelli delle sonde consentono di selezionare l'acquisizione e la modalità di visualizzazione. I segnali del punto di lavoro possono mostrare letture scalari; i risultati AC complessi possono essere visualizzati come parte reale, modulo, dB e fase. Se il risultato richiesto non è disponibile o appartiene a un circuito modificato, il pannello spiega perché non è disponibile o perché occorre rieseguire la simulazione.

### Sorgenti controllate
{: #controlled-sources}

**Inserisci sorgente controllata (Insert Controlled Source)** offre una sorgente di tensione controllata in tensione (**E**) o una sorgente di corrente controllata in tensione (**G**). I terminali di uscita sono +/−, numerati 1/2; i terminali di controllo sono C+/C−, numerati 3/4. Collegare entrambi i lati dell'ingresso di controllo e verificare la caratteristica di trasferimento nell'editor. Una porta di controllo non è un terminale di alimentazione in uscita.

## Strumentazione virtuale di laboratorio
{: #virtual-laboratory-equipment}

Scegliere questi strumenti da **Simulazione (Simulation) → Strumenti di laboratorio (Lab Equipment)**. Sono modelli operativi con controlli di acquisizione. Le immagini con nomi simili in **Standard → Test e misure (Test & Measurement)** servono per disegnare la disposizione di un banco fisico e non eseguono misurazioni di simulazione.

Per un circuito già cablato, scaricare [Virtual laboratory.dzn](../examples/simulation/virtual-laboratory.dzn) e usare **File → Apri (Open)**. È un file dimostrativo complementare, non una voce con nome specifico nel browser degli esempi inclusi.

### Oscilloscopio
{: #oscilloscope}

L'oscilloscopio ha due canali differenziali: **1 A+**, **2 A−**, **3 B+**, **4 B−**. Collegare ciascun ingresso negativo oltre a quello positivo. L'impedenza di ingresso predefinita è **1 MΩ**; può influire su un circuito ad alta impedenza.

Usare time/div e volts/div con la visualizzazione a dieci divisioni orizzontali per otto verticali. Le modalità di trigger sono **Auto**, **Normal** e **Single**. **Acquisisci (Acquire)** richiede dieci divisioni temporali di dati transitori, con un passo massimo approssimativamente pari a time/div diviso 100. Modificare la scala di visualizzazione dopo un'esecuzione non avvia una nuova acquisizione né recupera i fronti mancanti.

L'accoppiamento AC rimuove dal segnale visualizzato la media ponderata nel tempo; non rappresenta un modello fisico di ingresso analogico passa-alto. L'accoppiamento GND visualizza zero mentre il carico dello strumento resta collegato. I controlli di tempo e livello dell'oscilloscopio aiutano a esaminare i dati; non trasformano un'esecuzione sottocampionata in una misura temporale valida.

### Multimetro
{: #multimeter}

Usare **VΩ e COM** per tensione o resistenza, e **A e COM** per corrente. La misura di corrente deve essere in serie. L'ingresso di tensione predefinito è **10 MΩ**; la modalità corrente usa una **resistenza di burden da 1 Ω** e una sorgente di rilevamento da zero volt. Cambiare modalità modifica quindi il carico sul circuito e richiede una nuova esecuzione.

La modalità DC visualizza la grandezza costante/media pertinente. La modalità AC usa il valore efficace ponderato nel tempo, con la componente DC rimossa. Un valore fuori scala mostra **OL**. Si tratta di comportamenti dello strumento modellati, senza simulazione dei guasti di fusibile o termici.

La misura di resistenza è un test temporaneo separato, eseguito senza alimentazione. Durante il test le sorgenti indipendenti vengono disattivate e i collegamenti dello strumento vengono scollegati. La rete supportata comprende R/C/L e sonde: i condensatori sono circuiti aperti in DC e gli induttori sono cortocircuiti. Componenti attivi o modelli non supportati rendono non disponibile il test di resistenza. Non interpretarlo come una lettura della resistenza in circuito di un dispositivo elettronico arbitrario alimentato.

### Generatore di funzioni
{: #function-generator}

Il generatore fornisce forme d'onda sinusoidali, impulsive/quadre, triangolari e PWL, con controlli di ampiezza, offset, frequenza e temporizzazione. L'anteprima mostra la forma d'onda **a vuoto**. La resistenza di uscita predefinita di **50 Ω** può ridurre l'ampiezza ai terminali quando è collegato un carico.

L'uscita disattivata approssima una porta aperta con una dispersione di **1 TΩ**. L'ampiezza AC a piccoli segnali rimane separata dall'ampiezza transitoria. Prima di confrontare la forma d'onda programmata con un valore misurato, verificare se l'ampiezza richiesta è di picco, picco-picco o efficace.

### Alimentatore da banco
{: #bench-supply}

Impostare la tensione, il limite di corrente, la resistenza di uscita, l'attivazione e l'eventuale tempo di rampa. Il modello usa un limite di corrente comportamentale regolare e una resistenza finita; il pannello indica V/I misurati e il funzionamento **CV/CC**. Se il limite di corrente viene ridotto al di sotto della richiesta del carico, la tensione fornita diminuisce.

Può erogare o assorbire corrente entro lo stesso limite. Non è un modello di alimentatore switching di un produttore né un modello termico. L'uscita disattivata usa un'approssimazione di dispersione da 1 TΩ. La rampa influisce sull'analisi transitoria; il punto di lavoro DC usa la tensione finale programmata.

Le proprietà numeriche del generatore e dell'alimentatore possono essere associate a [Esplora circuito (Circuit Explorer)](../Simulation-Charts-and-Measurements/) per regolazioni temporanee o condizioni di test. Desktop può aprire i pannelli degli strumenti in finestre separate; le finestre separate dei grafici sono disponibili in entrambi i prodotti.

## Il carico fa parte dell'esperimento
{: #loading-is-part-of-the-experiment}

Una sonda di tensione ideale e un ingresso dell'oscilloscopio con carico non producono lo stesso risultato nel circuito. Prima di confrontare i risultati, tenere conto dell'impedenza del generatore, del burden del multimetro, del carico dell'ingresso dell'oscilloscopio e dei ritorni condivisi. Usare una misura differenziale quando nessuna delle estremità del segnale è collegata a massa. Se l'esecuzione non riesce dopo aver aggiunto uno strumento, controllarne il cablaggio e la modalità prima di modificare le impostazioni del risolutore.
