---
layout: default
---
# Progetti gerarchici
{: #hierarchical-designs}

Uno schema gerarchico consente di disegnare un circuito una sola volta, salvarlo in un file dedicato e usarlo come blocco in un altro schema. Il **genitore** è il disegno che mostra il blocco e i fili circostanti. Il **figlio** è il file collegato che contiene i componenti e i fili all’interno del blocco. I pin del blocco definiscono a quali connessioni del figlio può collegarsi il genitore.

La gerarchia multi-file, il pannello **Gerarchia** e i **File di progetto figlio** sono disponibili in [modalità Progetto](../Projects/) in **TinyCAD v4 Desktop**, l’edizione Workspace basata sul filesystem, e **TinyCAD Web con Google Drive, Microsoft OneDrive o Dropbox**. L’edizione del browser con file locali supporta [più fogli](../Multiple-Sheet-Drawings/) in un singolo disegno.

## A cosa serve una gerarchia
{: #what-a-hierarchy-gives-you}

Nell’esempio dell’amplificatore stereo, il genitore mostra i due percorsi audio. Ciascun percorso attraversa un blocco **AMPLIFICATORE MONO**. Entrambi i blocchi, **U1** e **U2**, puntano a `Mono amplifier.dsn`. L’ingresso sinistro è collegato a U1 e quello destro a U2. Se si modifica il valore di una resistenza nel disegno mono, entrambi i canali usano il valore aggiornato. I rispettivi segnali audio seguono i fili separati disegnati nel genitore. Un terzo blocco, **U3**, è collegato a un disegno separato dell’alimentatore e fornisce alimentazione a entrambi i canali.

![Schema stereo con due blocchi AMPLIFICATORE MONO e il pannello Gerarchia che elenca Mono amplifier.dsn due volte come U1 e U2](/v4/Images/projects/hierarchy.png)

*Il genitore mostra l’intero sistema. L’albero gerarchico identifica ogni disegno collegato. Il pulsante **+** nell’intestazione **File di progetto figlio** aggiunge un foglio simboli al disegno attivo.*


Quando TinyCAD genera una netlist dal genitore, segue i collegamenti e include i componenti figli per ogni istanza. Un pin denominato `IN` sul simbolo figlio collega il filo del genitore su quel pin alla rete figlia con etichetta `IN`. Un figlio può collegarsi a un altro figlio allo stesso modo, quando occorre un ulteriore livello di dettaglio.

## Quando usarlo
{: #when-to-use-it}

| Se occorre… | Usare… |
| --- | --- |
| Distribuire un circuito su più pagine | [Più fogli](../Multiple-Sheet-Drawings/) in un disegno. Le etichette con lo stesso nome si collegano tra i fogli. |
| Tenere insieme più disegni indipendenti | Una cartella di progetto con disegni normali. Ogni disegno può essere aperto e modificato autonomamente. |
| Ripetere lo stesso circuito o rappresentare un sottosistema come blocco | Un progetto gerarchico. Assegnare al sottosistema un disegno dedicato e definirne i collegamenti con pin denominati. |

La gerarchia è adatta ai canali ripetuti di amplificatori, sensori o driver. È utile anche per sottosistemi singoli, come un alimentatore, quando uno schema di livello superiore è più leggibile se i dettagli del circuito sono in un disegno separato. È possibile combinare disegni a più fogli con una gerarchia multi-file. Sia i disegni genitori sia quelli figli possono avere più fogli schematici. Per esempio, un genitore può inserire i circuiti dei sensori collegati in un foglio Ingressi e un alimentatore collegato in un foglio Alimentazione. Ogni figlio può usare più fogli per il proprio circuito.

## Creare un disegno figlio
{: #create-a-child-drawing}

1. Aprire o creare lo schema del figlio all’interno della cartella di progetto. Disegnare il circuito sui normali fogli schematici.
2. Aprire il pannello **Gerarchia** e selezionare **+** nell’intestazione **File di progetto figlio**. La descrizione del pulsante è **Aggiungi simbolo gerarchico** (Add Hierarchical Symbol). Il pulsante appare solo quando il disegno attivo non ha un foglio simboli. TinyCAD aggiunge un foglio **Simbolo gerarchico** all’inizio del disegno.
3. Sul primo foglio, disegnare il contorno del blocco e aggiungere un pin per ogni collegamento necessario al genitore. Assegnare a ciascun pin un nome chiaro, ad esempio `IN`, `OUT` o `VCC`.
4. Sui normali fogli schematici del figlio, aggiungere un’[etichetta di rete](../Labels/) con lo stesso nome a ciascun collegamento corrispondente del circuito. Far corrispondere il **nome** del pin all’etichetta di rete, rispettando ortografia e maiuscole/minuscole. Usare **Salva** affinché TinyCAD possa collegarsi al file figlio.

Il foglio simboli definisce ciò che vede il genitore. I normali fogli schematici definiscono il contenuto elettrico del blocco. Una modifica al circuito nel figlio viene applicata a ogni istanza. I segnali di un’istanza si collegano a quelli di un’altra solo tramite i collegamenti effettivi del circuito.

![Il foglio Simbolo gerarchico di Mono amplifier.dsn mostra il blocco amplificatore e i suoi pin denominati](/v4/Images/projects/child-symbol.png)

*Il foglio Simbolo gerarchico definisce i pin e la grafica visualizzati nel genitore. L’altro foglio schematico contiene i componenti e i fili.*

## Inserire il figlio in un genitore
{: #place-the-child-in-a-parent}

1. Aprire il disegno genitore e selezionare il foglio schematico in cui si desidera inserire il blocco.
2. Selezionare **Gerarchia** nella barra degli strumenti a sinistra. In **File di progetto figlio**, selezionare il nome del file figlio per visualizzarne l’anteprima del simbolo.
3. Trascinare l’anteprima sullo schema. In alternativa, fare clic sull’anteprima e poi sullo schema per inserire il simbolo. In **File** è possibile anche fare clic con il pulsante destro del mouse sul disegno figlio e scegliere **Inserisci come simbolo gerarchico** (Insert as Hierarchical Symbol).
4. Collegare i pin del nuovo simbolo al circuito genitore e salvare. Inserire una seconda istanza se serve un’altra copia dello stesso circuito. Collegare ciascuna istanza alle reti previste.

TinyCAD memorizza ogni collegamento come percorso relativo al disegno genitore e lo risolve all’interno della cartella di progetto. Per spostare o condividere il progetto, copiare l’intera cartella di progetto mantenendone la struttura interna.

## Esplorare la gerarchia
{: #browse-the-hierarchy}

Selezionare un disegno, quindi aprire **Gerarchia** per visualizzare gli alberi che lo contengono. Espandere una riga per vedere i disegni figli e fare clic su un nome file per aprire quel disegno. Nello schema genitore, fare doppio clic su un simbolo gerarchico per aprire il disegno collegato sul relativo foglio circuitale. Se un figlio è usato due volte, appare due volte con i rispettivi riferimenti. **Cerca nella gerarchia** filtra l’albero per nome file, percorso o riferimento e filtra anche **File di progetto figlio** per nome o percorso. Cancellare la ricerca per visualizzare di nuovo tutte le voci.

L’albero include le modifiche apportate a disegni ancora aperti e non salvati. TinyCAD analizza i disegni del progetto e riutilizza il proprio indice per i file invariati. In Desktop, l’analisi ignora i percorsi esclusi da `.gitignore`. Usare **Aggiorna gerarchia** (Refresh hierarchy) dopo aver apportato modifiche esterne a TinyCAD. Se il pannello segnala un limite di analisi, aprire una cartella di progetto più piccola che contenga i disegni pertinenti.

## Aggiornare i simboli e riparare i collegamenti
{: #update-symbols-and-repair-links}

TinyCAD ricarica i simboli collegati all’apertura del genitore. Dopo aver modificato il foglio simboli di un figlio, salvare il figlio e controllare il genitore. Per aggiornare un’istanza in un genitore aperto, fare clic con il pulsante destro del mouse su di essa e scegliere **Ricarica schema collegato** (Reload Linked Schematic). Se un pin è stato spostato, rinominato o rimosso, verificare che i fili del genitore raggiungano ancora i pin previsti e che le etichette del figlio corrispondano.

| Cosa si vede | Cosa controllare |
| --- | --- |
| Un **?** al posto di un simbolo | Il file collegato potrebbe mancare o non essere leggibile, oppure il relativo foglio Simbolo gerarchico potrebbe essere stato rimosso. Ripristinare il file o il foglio simboli oppure fare clic con il pulsante destro del mouse sul blocco e scegliere **Modifica schema collegato…** (Change Linked Schematic…) per selezionare il disegno corretto. |
| **Ciclo rilevato** nell’albero | Un collegamento rimanda a un disegno già presente nel ramo. L’albero si interrompe in corrispondenza di quel collegamento. Rimuovere o sostituire un collegamento per interrompere il ciclo. Usare lo stesso figlio in due rami separati è valido. |
| Un pin gerarchico non ha un’etichetta corrispondente | Controllare il nome del pin nel foglio simboli e l’etichetta sulla rete circuitale del figlio. |

Consultare gli errori di collegamento nel pannello **Gerarchia**. In Desktop, è possibile anche eseguire il [Controllo delle regole di progettazione](../Design-Rules-Check/) dal genitore per trovare collegamenti non risolti e porte non corrispondenti. [Genera netlist](../Generate-Netlist/) si interrompe se un collegamento non è risolto. Correggere i problemi segnalati prima di generare di nuovo la netlist.

## Provare il progetto dell’amplificatore stereo
{: #try-the-stereo-amplifier-project}

Aprire [Esempi inclusi](../Bundled-Examples/#stereo-transistor-headphone-amplifier-project) in Desktop, Workspace o in un provider cloud connesso dal browser. Scegliere **Elettronica → Amplificatore stereo per cuffie a transistor → Apri progetto**. TinyCAD copia l’esempio in una cartella di progetto e apre lo schema stereo.

In **Gerarchia**, espandere **Stereo amplifier.dsn**. I riferimenti **U1** e **U2** aprono entrambi **Mono amplifier.dsn**, mentre **U3** apre **Power supply.dsn**. Confrontare i collegamenti sinistro e destro nel genitore per vedere come un unico progetto figlio serve due canali indipendenti.

{% include video-player.html src="/v4/videos/projects/project-hierarchy.mp4" poster="/v4/Images/projects/hierarchy.png" caption="Fare doppio clic su un blocco dell’amplificatore mono per aprire il relativo circuito, cercare U2 nell’albero, quindi usare il pulsante più in File di progetto figlio per aggiungere un foglio simboli a un nuovo disegno." %}
