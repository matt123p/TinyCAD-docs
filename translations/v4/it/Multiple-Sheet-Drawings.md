---
layout: default
---
# Disegni con più fogli
{: #multiple-sheet-drawings}

Un disegno TinyCAD può contenere più fogli di schema in **un solo file**. Ogni foglio ha una propria area di disegno e una scheda sotto la tela. Usa le schede per lavorare su un foglio alla volta; insieme, i fogli dello schema descrivono un unico circuito.

## Perché usare più fogli?
{: #why-use-multiple-sheets}

Più fogli permettono di organizzare un progetto in sezioni comprensibili, invece di rimpicciolire tutto su un'unica pagina affollata. Per esempio:

| Foglio | Possibile contenuto |
| --- | --- |
| **Alimentazione** | Connettore di ingresso, protezioni, regolatori e linee di alimentazione |
| **Controllo** | Processore, clock, reset e connessioni di programmazione |
| **Sensori** | Ingressi di misura e relativi circuiti di interfaccia |
| **Uscite** | Driver, relè, motori, display o connettori esterni |

In questo modo ogni sezione è più facile da disegnare, rivedere e stampare a una dimensione leggibile. Puoi tenere insieme i componenti correlati, assegnare a ogni pagina uno scopo chiaro e disporre le pagine in un ordine di lettura utile. Per un progetto piccolo, un solo foglio potrebbe comunque risultare più chiaro.

Un foglio fa parte del disegno corrente. In modalità Progetto, puoi combinare più fogli con [progetti gerarchici](../Hierarchical-Designs/). Posiziona i disegni figli collegati su qualsiasi foglio dello schema padre. Ogni figlio può avere a sua volta più fogli.

## Creare e passare da un foglio all'altro
{: #create-and-switch-sheets}

1. Apri il disegno e individua le schede dei fogli sotto la tela.
2. Scegli **+** accanto alle schede. La descrizione del comando è **Add new sheet**.
3. Inserisci un **Sheet Name**, ad esempio `Control`, e scegli **Add**.
4. Il nuovo foglio diventa attivo. Inserisci lì componenti e fili oppure sposta gli elementi selezionati da un altro foglio usando Taglia e Incolla.
5. Seleziona la scheda di un foglio per tornare a visualizzarlo. Il passaggio da un foglio all'altro non ne elimina il contenuto.

Usa nomi distinti e descrittivi, in modo che chi legge lo schema possa trovare la sezione che gli serve.

## Rinominare un foglio
{: #rename-a-sheet}

1. Seleziona la scheda del foglio.
2. Apri il menu a freccia accanto al nome.
3. Scegli **Rename**, inserisci il nuovo **Sheet Name**, quindi scegli **Rename** nella finestra di dialogo.

La ridenominazione modifica il nome della pagina. Non rinomina i riferimenti dei componenti o le etichette delle reti e non modifica i collegamenti elettrici.

## Modificare l'ordine dei fogli
{: #change-the-sheet-order}

Trascina la scheda di un foglio sopra un'altra scheda per spostarla in quella posizione. Puoi anche selezionare una scheda, aprire il relativo menu a freccia e scegliere **Move left** o **Move right** per spostarla di una posizione alla volta.

Riordinare i fogli modifica la sequenza delle pagine, non i componenti né i collegamenti del circuito. Usa questa funzione per mettere per prima la sezione di alimentazione, raggruppare funzioni correlate o collocare le pagine di supporto dopo il circuito principale. Trascina la **scheda** per riordinare le pagine; trascinando un componente, invece, sposti il componente.

## Video: organizzare i fogli e collegarli con le etichette
{: #video-organise-sheets-and-connect-them-with-labels}

La procedura guidata inizia con **Open Example → SPICE tutorial → divider**. Rinomina il foglio Circuit in Power, crea Control, riordina le schede e poi sposta R2 in Control. Le etichette OUT corrispondenti e i collegamenti di terra denominati 0 ricollegano il partitore tra i due fogli dello schema. La vista Netlist conferma che R1 e R2 condividono la rete OUT.

{% include video-player.html src="/v4/videos/simulation/multiple-sheets.mp4" poster="/v4/videos/simulation/multiple-sheets.jpg" caption="Crea, rinomina e riordina i fogli, quindi usa etichette corrispondenti per collegare un partitore tra Power e Control." %}

L'esempio contiene anche un foglio Simulation contrassegnato da un'icona a forma di clock. Questo foglio memorizza le impostazioni e i risultati dell'analisi; è diverso da una pagina dello schema. Tutti i fogli dello schema contribuiscono comunque allo stesso circuito simulato.

## Creare collegamenti tra fogli
{: #make-connections-between-sheets}

Un filo non può proseguire fisicamente su un'altra pagina. Usa invece **etichette elettricamente attive con lo stesso nome** nei punti che vuoi collegare. TinyCAD considera quei punti come un'unica rete in tutti i fogli dello schema del disegno.

Per esempio, un'uscita del regolatore etichettata `+3V3` sul foglio Power può alimentare un ingresso del processore etichettato `+3V3` sul foglio Control. Un segnale etichettato `RESET` può collegare un circuito di reset su un foglio a un processore su un altro. Le etichette devono essere collegate ai fili o ai pin previsti.

### Posizionare un'etichetta di rete condivisa
{: #place-a-shared-net-label}

1. Sul primo foglio, traccia normalmente il filo locale fino al pin del componente.
2. Seleziona lo strumento **Label** e posiziona il suo punto di connessione elettrica sul filo o sul pin. Non basta disegnare del testo nelle vicinanze.
3. Modifica il testo dell'etichetta assegnandole un nome chiaro, ad esempio `RESET` o `I2C_SDA`. Seleziona il testo dell'etichetta per modificarlo; sostituisci il testo predefinito `Label`.
4. Passa all'altro foglio e posiziona un'altra etichetta Label sul filo o sul pin da unire alla stessa rete.
5. Inserisci **esattamente lo stesso nome**, con la stessa ortografia, gli stessi spazi e le stesse maiuscole e minuscole.
6. Ripeti l'operazione sugli altri fogli in cui serve la stessa rete elettrica.

Usa lo [strumento Label](../Labels/), non lo [strumento Text](../Text/). Una nota con scritto RESET descrive il disegno; un'etichetta Label con scritto RESET crea un collegamento elettrico.

### Esempio pratico: un partitore su due fogli
{: #worked-example-a-divider-on-two-sheets}

Dividi il normale partitore da 5 V in una sezione di alimentazione e una sezione di carico:

| Foglio | Componenti | Collegamenti condivisi |
| --- | --- | --- |
| **Power** | V1 = 5 V e R1 = 1 kΩ | Il filo di uscita di R1 è etichettato **OUT**; il ritorno di V1 è collegato alla massa **0**. |
| **Control** | R2 = 1 kΩ | Il pin superiore di R2 è etichettato **OUT** e il pin inferiore è collegato a un simbolo di alimentazione di massa denominato **0**. |

OUT collega R1 a R2 tra i fogli. I nomi di massa corrispondenti collegano il ritorno di R2 alla massa 0 in Power. Non c'è alcun filo disegnato tra le pagine, ma il circuito elettrico resta V1 → R1 → R2 → ritorno. Con i valori originali, l'uscita del punto di lavoro resta 2,5 V.

Nel video R2 viene spostata con **Cut and Paste**, conservandone il riferimento invece di creare una seconda R2. Quando aggiungi altri componenti, mantieni riferimenti univoci nell'intero disegno, affinché le netlist e i rapporti identifichino il componente previsto.

## I nomi delle etichette si applicano all'intero disegno
{: #label-names-apply-to-the-whole-drawing}

I nomi condivisi sono utili, ma possono anche causare collegamenti accidentali tra sezioni non correlate. Un'etichetta denominata `OUT` su tre fogli diversi collega tutte e tre le posizioni; non è locale a ciascuna pagina. Usa nomi più specifici, come `SENSOR_OUT` e `AUDIO_OUT`, quando i segnali devono rimanere separati.

I nomi dei fogli e l'ordine delle schede non forniscono isolamento elettrico. Anche la forma di un'etichetta è solo una convenzione visiva: le etichette plain, input, output e bidirectional con lo stesso nome appartengono alla stessa rete. Scegli le forme per aiutare chi legge a seguire la direzione prevista del segnale e i nomi per definire la connettività.

Anche i [simboli di alimentazione](../Power-symbols/) forniscono connessioni di alimentazione denominate e condivise. Mantieni coerenti i nomi: `+3V3` e `3V3` sono nomi diversi. Per SPICE, usa un collegamento effettivo al nodo **0**; una rete separata denominata GND non diventa automaticamente il riferimento di massa del simulatore.

## Verificare i collegamenti tra fogli
{: #check-the-cross-sheet-connections}

Usa il menu delle modalità nel pannello dell'elenco in basso per passare da **Symbols** a **Netlist**. Individua l'etichetta condivisa e controlla i riferimenti dei componenti collegati e i numeri dei pin. La colonna Sheet indica l'elemento principale rappresentato dalla riga; la colonna Symbols può includere componenti di altri fogli appartenenti alla stessa rete. Nell'esempio, OUT include sia R1 che R2.

Se manca il collegamento, controlla il punto di connessione dell'etichetta e il testo esatto su entrambe le pagine. Se componenti non correlati condividono una rete, cerca nel disegno altri usi dello stesso nome di etichetta. [Design Rules Check](../Design-Rules-Check/) può aiutare a individuare problemi elettrici, ma non può stabilire se intendevi mantenere separate due reti con nomi identici.

Per ulteriori dettagli, consulta [Netlist Editor](../Netlist-Editor/) e [Labels](../Labels/). In un disegno di simulazione, esegui di nuovo l'analisi dopo aver modificato il circuito, affinché il risultato rifletta tutti i fogli dello schema correnti.

## Salvare il disegno completo
{: #save-the-complete-drawing}

**Save** salva insieme tutti i fogli. I disegni normali usano `.dsn`; i disegni che contengono contenuti di simulazione usano [`.dzn`](../Simulation/#dzn-simulation-drawings). Non è necessario salvare separatamente ogni foglio.

- Torna a [Disegno](../User-guide/)
