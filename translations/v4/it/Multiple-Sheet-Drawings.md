---
layout: default
---
# Usare più fogli in un unico file
{: #use-multiple-sheets-in-one-file}

Un disegno TinyCAD può contenere diversi fogli schematici in **un unico file**. Ogni foglio ha una propria area di disegno e una scheda sotto l'area di lavoro. Usa le schede per lavorare su un foglio alla volta; insieme, i fogli schematici descrivono un unico circuito.

## Perché usare più fogli?
{: #why-use-multiple-sheets}

Più fogli consentono di organizzare un progetto in sezioni comprensibili, invece di rimpicciolire tutto su un'unica pagina affollata. Ad esempio:

| Foglio | Possibile contenuto |
| --- | --- |
| **Alimentazione** | Connettore di ingresso, protezioni, regolatori e linee di alimentazione |
| **Controllo** | Processore, clock, reset e connessioni di programmazione |
| **Sensori** | Ingressi di misura e relativi circuiti di interfaccia |
| **Uscite** | Driver, relè, motori, display o connettori esterni |

In questo modo ogni sezione è più facile da disegnare, esaminare e stampare a una dimensione leggibile. Puoi tenere insieme i componenti correlati, assegnare a ogni pagina uno scopo chiaro e disporre le pagine in un ordine di lettura utile. Per un progetto piccolo, un unico foglio potrebbe comunque risultare più chiaro.

Un foglio fa parte del disegno corrente. In modalità Project, puoi combinare più fogli con [progetti gerarchici](../Hierarchical-Designs/). Inserisci disegni figli collegati in qualsiasi foglio schematico del progetto principale. Ogni figlio può contenere a sua volta più fogli.

## Creare e cambiare foglio
{: #create-and-switch-sheets}

1. Apri il disegno e individua le schede dei fogli sotto l'area di lavoro.
2. Scegli **+** accanto alle schede. La descrizione comando è **Add new sheet**.
3. Inserisci un **Sheet Name**, ad esempio `Control`, e scegli **Add**.
4. Il nuovo foglio diventa attivo. Inserisci qui componenti e fili oppure sposta gli elementi selezionati da un altro foglio usando Taglia e Incolla.
5. Seleziona la scheda di un foglio per tornare a esso. Cambiare foglio non elimina il suo contenuto.

Usa nomi distinti e descrittivi, così chi legge lo schema può trovare la sezione che gli serve.

## Rinominare un foglio
{: #rename-a-sheet}

1. Seleziona la scheda del foglio.
2. Apri il piccolo menu a freccia accanto al suo nome.
3. Scegli **Rename**, inserisci il nuovo **Sheet Name**, quindi scegli **Rename** nella finestra di dialogo.

Rinominare cambia il nome della pagina. Non rinomina i riferimenti dei componenti o le etichette di rete e non modifica le connessioni elettriche.

## Cambiare l'ordine dei fogli
{: #change-the-sheet-order}

Trascina la scheda di un foglio sopra un'altra scheda per spostarla in quella posizione. Puoi anche selezionare una scheda, aprire il relativo menu a freccia e scegliere **Move left** o **Move right** per spostarla di una posizione alla volta.

Riordinare cambia la sequenza delle pagine, non i componenti né le connessioni del circuito. Usa questa funzione per mettere per prima la sezione di alimentazione, raggruppare funzioni correlate o posizionare le pagine di supporto dopo il circuito principale. Trascina la **scheda** per riordinare le pagine; trascinando un componente, sposti invece quel componente.

## Video: organizzare i fogli e collegarli con le etichette
{: #video-organise-sheets-and-connect-them-with-labels}

La dimostrazione parte da **Open Example → SPICE tutorial → divider**. Rinomina il foglio Circuit in Power, crea Control, riordina le schede e poi sposta R2 in Control. Le etichette OUT corrispondenti e i collegamenti di massa denominati 0 ricollegano il partitore tra i due fogli schematici. La vista Netlist conferma che R1 e R2 condividono la rete OUT.

{% include video-player.html src="/v4/videos/simulation/multiple-sheets.mp4" poster="/v4/videos/simulation/multiple-sheets.jpg" caption="Crea, rinomina e riordina i fogli, quindi usa etichette corrispondenti per collegare un partitore tra Power e Control." %}

L'esempio contiene anche un foglio Simulation contrassegnato da un'icona a forma di clock. Questo foglio memorizza le impostazioni e i risultati dell'analisi; è diverso da una pagina schematica. Tutti i fogli schematici continuano a contribuire allo stesso circuito simulato.

## Creare connessioni tra fogli
{: #make-connections-between-sheets}

Un filo non può proseguire fisicamente su un'altra pagina. Usa invece **etichette elettricamente attive con lo stesso nome** nei punti che vuoi collegare. TinyCAD considera questi punti come un'unica rete in tutti i fogli schematici del disegno.

Ad esempio, un'uscita di regolatore etichettata `+3V3` in Power può alimentare un ingresso del processore etichettato `+3V3` in Control. Un segnale etichettato `RESET` può collegare un circuito di reset su un foglio a un processore su un altro. Le etichette devono essere collegate ai fili o ai pin desiderati.

### Inserire un'etichetta di rete condivisa
{: #place-a-shared-net-label}

1. Sul primo foglio, traccia il filo locale fino al pin del componente come di consueto.
2. Seleziona lo strumento **Label** e posiziona il suo punto di connessione elettrica sul filo o sul pin. Non basta scrivere il testo nelle vicinanze.
3. Modifica il testo dell'etichetta assegnandogli un nome chiaro, ad esempio `RESET` o `I2C_SDA`. Seleziona il testo dell'etichetta per modificarlo; sostituisci il testo predefinito `Label`.
4. Passa all'altro foglio e inserisci un'altra etichetta Label sul filo o sul pin da collegare alla stessa rete.
5. Inserisci **esattamente lo stesso nome**, rispettando ortografia, spazi e maiuscole/minuscole.
6. Ripeti l'operazione sugli altri fogli in cui serve la stessa rete elettrica.

Usa lo [strumento Label](../Labels/), non lo [strumento Text](../Text/). Una nota con scritto RESET documenta il disegno; un'etichetta Label con scritto RESET crea una connessione elettrica.

### Esempio pratico: un partitore su due fogli
{: #worked-example-a-divider-on-two-sheets}

Dividi il normale partitore da 5 V in una sezione di alimentazione e una sezione di carico:

| Foglio | Componenti | Connessioni condivise |
| --- | --- | --- |
| **Power** | V1 = 5 V e R1 = 1 kΩ | Il filo di uscita di R1 è etichettato **OUT**; il ritorno di V1 è collegato alla massa **0**. |
| **Control** | R2 = 1 kΩ | Il pin superiore di R2 è etichettato **OUT** e quello inferiore è collegato a un simbolo di alimentazione di massa denominato **0**. |

OUT collega R1 a R2 tra i fogli. I nomi di massa corrispondenti collegano il ritorno di R2 alla massa 0 in Power. Non è disegnato alcun filo tra le pagine, ma il circuito elettrico rimane V1 → R1 → R2 → ritorno. Con i valori originali, l'uscita del punto di lavoro resta a 2.5 V.

Nel video, R2 viene spostato con **Taglia e Incolla**, mantenendo il proprio riferimento invece di creare un secondo R2. Quando aggiungi altri componenti, mantieni riferimenti univoci nell'intero disegno, così le netlist e i rapporti identificano il componente previsto.

## I nomi delle etichette si applicano all'intero disegno
{: #label-names-apply-to-the-whole-drawing}

I nomi condivisi sono utili, ma possono anche collegare accidentalmente sezioni non correlate. Un'etichetta denominata `OUT` su tre fogli diversi collega tutte e tre le posizioni: non è locale a ciascuna pagina. Usa nomi più specifici, come `SENSOR_OUT` e `AUDIO_OUT`, quando i segnali devono restare separati.

I nomi dei fogli e l'ordine delle schede non forniscono isolamento elettrico. Anche la forma di un'etichetta è solo una convenzione visiva: gli stili di etichetta semplici, di ingresso, di uscita e bidirezionali con lo stesso nome appartengono alla stessa rete. Scegli le forme per aiutare chi legge a seguire la direzione prevista del segnale e i nomi per definire la connettività.

Anche i [simboli di alimentazione](../Power-symbols/) forniscono connessioni di alimentazione condivise e denominate. Mantieni coerenti i nomi: `+3V3` e `3V3` sono nomi diversi. Per SPICE, usa una connessione effettiva al nodo **0**; una rete separata denominata GND non è automaticamente il riferimento di massa del simulatore.

## Verificare le connessioni tra fogli
{: #check-the-cross-sheet-connections}

Usa il menu delle modalità nel pannello dell'elenco inferiore per passare da **Symbols** a **Netlist**. Individua l'etichetta condivisa ed esamina i riferimenti dei componenti e i numeri dei pin collegati. La colonna Sheet indica l'elemento principale rappresentato dalla riga; la colonna Symbols può includere componenti di altri fogli sulla stessa rete. Nell'esempio, OUT include sia R1 sia R2.

Se manca la connessione, controlla il punto di collegamento dell'etichetta e il testo esatto su entrambe le pagine. Se componenti non correlati condividono una rete, cerca nel disegno altri usi dello stesso nome di etichetta. [Design Rules Check](../Design-Rules-Check/) può aiutare a individuare problemi elettrici, ma non può stabilire se volevi tenere separate due reti con nomi identici.

Per maggiori dettagli, consulta [Netlist Editor](../Netlist-Editor/) e [Labels](../Labels/). In un disegno di simulazione, esegui di nuovo l'analisi dopo aver modificato il circuito, affinché il risultato rifletta tutti i fogli schematici aggiornati.

## Salvare il disegno completo
{: #save-the-complete-drawing}

**Save** salva insieme tutti i fogli. I disegni normali usano `.dsn`; i disegni che contengono contenuti di simulazione usano [`.dzn`](../Simulation/#dzn-simulation-drawings). Non è necessario salvare ogni foglio separatamente.
