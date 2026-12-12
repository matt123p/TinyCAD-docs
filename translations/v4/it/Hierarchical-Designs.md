---
layout: default
---
# Riutilizzare circuiti e riparare i collegamenti
{: #reuse-circuits-and-repair-links}

Uno schema gerarchico consente di disegnare un circuito una sola volta, salvarlo in un file dedicato e usarlo come blocco in un altro schema. Il **padre** è il disegno che mostra il blocco e i fili circostanti. Il **figlio** è il file collegato che contiene i componenti e i fili all'interno del blocco. I pin del blocco definiscono a quali connessioni del figlio può collegarsi il padre.

La gerarchia multi-file, il pannello **Gerarchia (Hierarchy)** e i **File di progetto figlio (Child Design files)** sono disponibili in [modalità Progetto](../Projects/) in **TinyCAD v4 Desktop**, l'edizione Workspace basata sul filesystem, e **TinyCAD Web con Google Drive, Microsoft OneDrive o Dropbox**. L'edizione del browser con file locali supporta [più fogli](../Multiple-Sheet-Drawings/) in un unico disegno.

## A cosa serve una gerarchia
{: #what-a-hierarchy-gives-you}

Nell'esempio dell'amplificatore stereo, il padre mostra i due percorsi audio. Ciascun percorso passa attraverso un blocco **MONO AMP**. Entrambi i blocchi, **U1** e **U2**, puntano a `Mono amplifier.dsn`. L'ingresso sinistro è collegato a U1 e quello destro a U2. Se si modifica il valore di una resistenza nel disegno mono, entrambi i canali usano il valore aggiornato. I segnali audio seguono i fili separati disegnati nel padre. Un terzo blocco, **U3**, è collegato a un disegno separato dell'alimentatore e alimenta entrambi i canali.

![Schema stereo con due blocchi MONO AMP e il pannello Gerarchia che elenca due volte Mono amplifier.dsn come U1 e U2](/v4/Images/projects/hierarchy.png)

*Il padre mostra l'intero sistema. L'albero gerarchico identifica ogni disegno collegato. Il **+** nell'intestazione **File di progetto figlio (Child Design files)** aggiunge un foglio simboli al disegno attivo.*

Quando TinyCAD genera una netlist dal padre, segue i collegamenti e include i componenti figli per ciascuna istanza. Un pin denominato `IN` sul simbolo figlio collega il filo del padre su quel pin alla rete figlia etichettata `IN`. Un figlio può collegarsi a un altro figlio allo stesso modo, se occorre un ulteriore livello di dettaglio.

## Quando usarla
{: #when-to-use-it}

| Se occorre… | Usare… |
| --- | --- |
| Adattare un circuito a più pagine | [Più fogli](../Multiple-Sheet-Drawings/) in un unico disegno. Le etichette con nomi corrispondenti collegano i fogli tra loro. |
| Tenere insieme più disegni indipendenti | Una cartella di progetto con disegni ordinari. Ogni disegno può essere aperto e modificato singolarmente. |
| Ripetere lo stesso circuito o mostrare un sottosistema come blocco | Un progetto gerarchico. Assegnare al sottosistema un disegno dedicato e definirne le connessioni con pin denominati. |

La gerarchia è utile per canali ripetuti di amplificatori, sensori o driver. È utile anche per sottosistemi singoli, come un alimentatore, quando un disegno di livello superiore risulta più leggibile tenendo i dettagli del circuito in un disegno separato. È possibile combinare disegni a più fogli con una gerarchia multi-file. Sia i disegni padre sia quelli figli possono avere più fogli di schema. Per esempio, un padre può inserire circuiti sensore collegati in un foglio Ingressi e un alimentatore collegato in un foglio Alimentazione. Ogni figlio può usare più fogli per il proprio circuito.

## Creare un disegno figlio
{: #create-a-child-drawing}

<aside class="manual-ai-callout" markdown="1">

**Assistente AI · TinyCAD Desktop**

**Generare un sottoblocco riutilizzabile**

Chiedi all'assistente di disegnare il circuito in uno schema figlio e di etichettarne le connessioni. Fai corrispondere queste etichette ai pin aggiunti sul simbolo gerarchico.

[Connetti l'assistente AI](../AI-Setup/)
[Crea e riutilizza un sottoblocco](../AI-Tasks/#create-a-reusable-sub-block)

</aside>

1. Apri o crea lo schema del figlio all'interno della cartella di progetto. Disegna il circuito sui suoi normali fogli di schema.
2. Apri il pannello **Gerarchia (Hierarchy)** e seleziona **+** nell'intestazione **File di progetto figlio (Child Design files)**. La descrizione comando è **Aggiungi simbolo gerarchico (Add Hierarchical Symbol)**. Il pulsante appare solo quando il disegno attivo non ha un foglio simboli. TinyCAD aggiunge un foglio **Simbolo gerarchico (Hierarchical Symbol)** all'inizio del disegno.
3. Su questo primo foglio, disegna il contorno del blocco e aggiungi un pin per ogni connessione necessaria al padre. Assegna a ogni pin un nome chiaro, come `IN`, `OUT` o `VCC`.
4. Sui normali fogli di schema del figlio, collega un'[etichetta di rete](../Labels/) con lo stesso nome a ciascuna connessione corrispondente del circuito. Fai corrispondere il **nome** del pin all'etichetta di rete, rispettando ortografia e maiuscole/minuscole. Usa **Salva (Save)** affinché TinyCAD possa collegarsi al file figlio.

Il foglio simboli definisce ciò che vede il padre. I normali fogli di schema definiscono ciò che è elettricamente contenuto nel blocco. Una modifica al circuito nel figlio si applica a ogni istanza. I segnali di un'istanza si collegano a un'altra istanza solo tramite le connessioni effettive del circuito.

![Il foglio Simbolo gerarchico di Mono amplifier.dsn mostra il blocco amplificatore e i suoi pin denominati](/v4/Images/projects/child-symbol.png)

*Il foglio Simbolo gerarchico definisce i pin e la grafica che appaiono nel padre. L'altro foglio di schema contiene i componenti e i fili.*

## Inserire il figlio in un padre
{: #place-the-child-in-a-parent}

1. Apri il disegno padre e seleziona il foglio di schema in cui vuoi inserire il blocco.
2. Seleziona **Gerarchia (Hierarchy)** nella barra degli strumenti a sinistra. In **File di progetto figlio (Child Design files)**, seleziona il nome file del figlio per visualizzarne l'anteprima del simbolo.
3. Trascina l'anteprima sullo schema. Puoi anche fare clic sull'anteprima e poi sullo schema per posizionare il simbolo. In **File (Files)**, un'altra possibilità è fare clic con il pulsante destro sul disegno figlio e scegliere **Inserisci come simbolo gerarchico (Insert as Hierarchical Symbol)**.
4. Collega i pin del nuovo simbolo al circuito padre e salva. Inserisci una seconda istanza se ti serve un'altra copia dello stesso circuito. Collega ogni istanza alle reti che deve usare.

TinyCAD memorizza ogni collegamento in relazione al disegno padre e lo risolve all'interno della cartella di progetto. Per spostare o condividere il progetto, copia l'intera cartella e mantieni la struttura interna delle cartelle.

## Esplorare la gerarchia
{: #browse-the-hierarchy}

Seleziona un disegno, quindi apri **Gerarchia (Hierarchy)** per visualizzare l'albero o gli alberi che lo contengono. Espandi una riga per vederne i figli e fai clic su un nome file per aprire quel disegno. Nello schema padre, fai doppio clic su un simbolo gerarchico per aprire il disegno collegato sul suo foglio di circuito. Se un figlio è usato due volte, appare due volte con i relativi riferimenti distinti. **Cerca nella gerarchia (Search hierarchy)** filtra l'albero per nome file, percorso o riferimento e filtra anche **File di progetto figlio (Child Design files)** per nome o percorso. Cancella la ricerca per visualizzare nuovamente tutte le voci.

L'albero include le modifiche apportate ai disegni ancora aperti e non salvati. TinyCAD esamina i disegni del progetto e riutilizza il proprio indice per i file invariati. In Desktop, l'esame esclude i percorsi ignorati da `.gitignore`. Usa **Aggiorna gerarchia (Refresh hierarchy)** dopo aver apportato modifiche al di fuori di TinyCAD. Se il pannello segnala un limite di scansione, apri una cartella di progetto più piccola che contenga i disegni pertinenti.

## Aggiornare i simboli e riparare i collegamenti
{: #update-symbols-and-repair-links}

TinyCAD ricarica i simboli collegati all'apertura del padre. Dopo aver modificato il foglio simboli di un figlio, salva il figlio e controlla il padre. Per aggiornare un'istanza in un padre aperto, fai clic con il pulsante destro su di essa e scegli **Ricarica schema collegato (Reload Linked Schematic)**. Se hai spostato, rinominato o rimosso un pin, verifica che i fili del padre raggiungano ancora i pin desiderati e che le etichette del figlio corrispondano.

| Cosa vedi | Cosa controllare |
| --- | --- |
| Un **?** al posto di un simbolo | Il file collegato potrebbe mancare o non essere leggibile, oppure il suo foglio simboli gerarchico potrebbe essere stato rimosso. Ripristina il file o il relativo foglio simboli oppure fai clic con il pulsante destro sul blocco e scegli **Modifica schema collegato… (Change Linked Schematic…)** per selezionare il disegno corretto. |
| **Ciclo rilevato (Cycle detected)** nell'albero | Un collegamento rimanda a un disegno già presente in quel ramo. L'albero si interrompe in corrispondenza di quel collegamento. Rimuovi o sostituisci un collegamento per interrompere il ciclo. È valido usare lo stesso figlio in due rami separati. |
| Un pin gerarchico non ha un'etichetta corrispondente | Controlla il nome del pin sul foglio simboli e l'etichetta sulla rete del circuito figlio. |

Leggi gli errori di collegamento nel pannello **Gerarchia (Hierarchy)**. In Desktop, puoi anche eseguire il [Controllo delle regole di progettazione](../Design-Rules-Check/) dal padre per trovare collegamenti irrisolti e porte non corrispondenti. [Genera netlist](../Generate-Netlist/) si interrompe se un collegamento non è risolto. Correggi i problemi segnalati prima di generare nuovamente la netlist.

## Provare il progetto dell'amplificatore stereo
{: #try-the-stereo-amplifier-project}

Apri [Esempi inclusi](../Bundled-Examples/#stereo-transistor-headphone-amplifier-project) in Desktop, Workspace o un provider cloud del browser connesso. Scegli **Elettronica → Amplificatore stereo a transistor per cuffie → Apri progetto**. TinyCAD copia l'esempio in una cartella di progetto e apre lo schema stereo.

In **Gerarchia (Hierarchy)**, espandi **Stereo amplifier.dsn**. I riferimenti **U1** e **U2** aprono entrambi **Mono amplifier.dsn**, mentre **U3** apre **Power supply.dsn**. Confronta i cablaggi sinistro e destro nel padre per vedere come un unico progetto figlio serve due canali indipendenti.

{% include video-player.html src="/v4/videos/projects/project-hierarchy.mp4" poster="/v4/Images/projects/hierarchy.png" caption="Fai doppio clic su un blocco di amplificatore mono per aprire il circuito, cerca U2 nell'albero, quindi usa il pulsante più in File di progetto figlio per aggiungere un foglio simboli a un nuovo disegno." %}

Prima di inviare il progetto, [prova una copia dell'intero progetto](../Share-projects/).
