---
layout: default
---
# Ispezionare le connessioni con l'editor Netlist
{: #inspect-connections-with-the-netlist-editor}

Usa l'**Editor Netlist** per verificare quali pin condividono una connessione mentre disegni. Per creare un file per il software PCB, [esporta una netlist PCB](../Generate-Netlist/).

- [Trovare un segnale ed evidenziarne i fili](#find-a-net).
- [Cambiare il colore e lo spessore dei fili](#how-to-assign-a-type-to-a-net) per tutte le net di un tipo.
- [Memorizzare attributi per un tipo di net](#how-to-add-attributes).

## Cos'è la vista Netlist
{: #what-the-netlist-view-is}

`Netlist Editor` è un elenco aggiornato in tempo reale delle net presenti nel disegno.

Una net è una connessione elettrica. TinyCAD la determina in base a:

- fili
- pin
- etichette
- simboli di alimentazione

L'elenco è aggiornato in tempo reale e si aggiorna automaticamente mentre modifichi lo schema.

## Come aprirla
{: #how-to-open-it}

1. Guarda il pannello inferiore dell'editor.
2. Se visualizzi `Symbols`, usa il pulsante della modalità e passa a `Netlist`.

Se è aperto un altro pannello perché è selezionato un elemento, deselezionalo prima.

![Vista Netlist sotto lo schema del partitore, con la riga OUT evidenziata](../Images/netlist-editor/netlist-overview.png)

In questo esempio di partitore incluso, la riga `OUT` connette `R1.2` a `R2.1`.
Passando il puntatore su quella riga, la connessione viene evidenziata nel disegno.

## Significato delle colonne
{: #what-each-column-means}

- `Net`: il nome della net o il numero interno della net
- `Sheet`: il foglio in cui è stato trovato l'elemento principale di quella riga
- `Connections`: il numero di connessioni dei pin su quella net
- `Labels`: le etichette presenti su quella net
- `Type`: il tipo di netlist assegnato a quella net
- `Symbols`: le parti e i pin connessi a quella net

## Come usare la vista Netlist
{: #how-to-use-the-netlist-view}

### Trovare una net
{: #find-a-net}

Usa la casella di ricerca per filtrare l'elenco.

Puoi cercare per:

- nome della net
- nome del foglio
- testo dell'etichetta
- riferimento del simbolo
- nome del tipo

### Evidenziare una net nel disegno
{: #highlight-a-net-in-the-drawing}

Passa il puntatore del mouse su una riga.

TinyCAD evidenzia gli elementi corrispondenti della net nello schema, così puoi vedere dove si trova.

### Passare a una net nel disegno
{: #jump-to-a-net-in-the-drawing}

Fai clic su una riga.

TinyCAD passa all'elemento correlato nel foglio corretto.

Se manca un pin o si illumina un filo non correlato, [individua il problema](../Connection-problems/) prima di modificare lo stile.

## Modificare l'aspetto dei fili connessi
{: #change-the-appearance-of-connected-wires}
{: #how-to-assign-a-type-to-a-net}

Seleziona un filo nello schema e usa **Proprietà filo → Tipo di netlist** per cambiare il tipo della net connessa. Puoi anche aprire la vista **Netlist** e usare l'elenco **Tipo** sulla riga evidenziata. Per creare un tipo con uno stile di filo personalizzato, apri **Tipi di netlist** e definisci prima lo stile.

Un tipo di net è un insieme riutilizzabile di stili di disegno. Assegna lo stesso tipo a più net per conferirgli lo stesso aspetto. Modificando quel tipo, si aggiornano tutte le net che lo usano. Puoi anche assegnare alle net di un tipo colori personalizzati per le etichette e i simboli di alimentazione, oppure memorizzare note come attributi. Le modifiche di stile cambiano l'aspetto del disegno preservandone le connessioni elettriche.

## Esempio – Rendere verde e più spesso il filo OUT del partitore
{: #example--make-the-dividers-out-wire-green-and-thicker}

Apri il disegno `divider` incluso da **Apri esempio** → **Tutorial SPICE** e ingrandisci il circuito. Nel pannello inferiore, passa da **Simboli** a **Netlist**. L'etichetta **OUT** identifica la net tra i pin **R1.2** e **R2.1**. Inizialmente usa il tipo `default` e lo spessore del filo normale.

![Partitore prima della modifica dello stile, con il filo OUT blu e sottile tra R1 e R2](../Images/netlist-editor/netlist-wire-before.png)

### Creare lo stile del filo
{: #create-the-wire-style}

1. Fai clic su **Tipi di netlist**, fai clic su **Aggiungi** e assegna al nuovo tipo il nome `control`.
2. Nella riga `control`, imposta **Spessore filo** su `4`. Il valore `1` corrisponde allo spessore normale della linea. Premi **Tab** per confermare il valore.
3. Nella stessa riga, fai clic sulla cella **Colore filo**. Seleziona **Sostituisci colore** e inserisci `007F5F` nel campo **Esadecimale** per ottenere il verde. L'anteprima mostra il filo con entrambe le impostazioni.
4. Fai clic su **OK** nel selettore dei colori. Controlla il campione verde e il valore dello spessore nella riga `control`, quindi fai clic su **OK** in **Tipi di netlist** per salvare il tipo.

![Selettore del colore del filo per il controllo, con Sostituisci colore selezionato e il filo verde visibile nell'anteprima](../Images/netlist-editor/netlist-wire-colour.png)

![Tipi di netlist con il campione verde di Colore filo e lo Spessore filo impostato su 4 nella riga control](../Images/netlist-editor/netlist-wire-type.png)

### Applicare lo stile a OUT
{: #apply-the-style-to-out}

1. Fai clic sul filo appena sopra **R2** nello schema. TinyCAD evidenzia la riga **OUT** nel pannello **Netlist**.
2. Apri l'elenco **Tipo** sulla riga evidenziata e scegli `control`.
3. Fai clic su un'area vuota dello schema per deselezionare l'elemento. Il filo tra **R1.2** e **R2.1** ora è verde e più spesso. Scegli `default` nell'elenco **Tipo** per ripristinare lo stile normale del filo.

![Filo OUT selezionato nello schema e relativa riga Netlist evidenziata con control selezionato](../Images/netlist-editor/netlist-wire-assignment.png)

![Partitore dopo la modifica dello stile, con il filo OUT verde e più spesso tra R1 e R2](../Images/netlist-editor/netlist-wire-after.png)

Usa **Salva con nome** per conservare la copia modificata dell'esempio.

### Guarda la guida passo passo
{: #watch-the-walkthrough}

{% include video-player.html src="/v4/videos/netlist-editor/netlist-editor.webm" type="video/webm" poster="/v4/Images/netlist-editor/netlist-walkthrough-start.png" caption="Passa a Netlist, crea uno stile di filo verde, quindi fai clic sul filo OUT per trovare la relativa riga e applicare lo stile." %}

## Operazioni disponibili in Tipi di netlist
{: #what-you-can-do-in-netlist-types}

Nella finestra `Netlist Types` puoi:

- aggiungere un nuovo tipo
- duplicare un tipo esistente
- rinominare un tipo
- eliminare un tipo
- cambiare il colore del filo
- cambiare il colore dell'etichetta
- cambiare il colore del simbolo di alimentazione
- cambiare lo spessore del filo
- aggiungere attributi personalizzati
- visualizzare un'anteprima del risultato prima di salvare

## Il tipo predefinito
{: #the-default-type}

Il tipo `default` ha un nome fisso e uno spessore del filo pari a `1`. TinyCAD usa i colori di questa riga come colori normali delle net nel disegno. Le net senza un tipo assegnato usano `default`.

## Come duplicare un tipo
{: #how-to-duplicate-a-type}

È utile quando vuoi creare qualcosa di simile a un tipo esistente.

1. Seleziona la riga del tipo.
2. Fai clic su `Duplicate`.
3. Rinomina la copia e modifica i colori o lo spessore.
4. Fai clic su `OK`.

## Colori delle etichette e dei simboli di alimentazione
{: #label-and-power-symbol-colours}

Usa le schede **Filo**, **Etichetta** e **Alimentazione** nel selettore dei colori per modificare ciascun colore indipendentemente. Per un tipo personalizzato, abilita **Sostituisci colore** in ogni scheda che vuoi personalizzare. Una scheda in cui l'opzione di sostituzione è deselezionata usa il colore predefinito del disegno per quell'elemento.

## Come aggiungere attributi
{: #how-to-add-attributes}

Gli attributi sono semplici coppie nome/valore salvate con il tipo.

Per aggiungerli:

1. Fai clic sulla cella `Attributes` del tipo.
2. Fai clic su `Add Attribute`, quindi inserisci il nome e il valore dell'attributo. Ripeti l'operazione per eventuali altri attributi.
3. Salva gli attributi.
4. Fai clic su `OK` nella finestra di dialogo principale.

![Editor degli attributi con voci relative a scopo e note per il tipo control](../Images/netlist-editor/netlist-attributes.png)

Queste voci di esempio descrivono lo scopo del tipo e aggiungono una nota sul cablaggio. Sono associate al tipo e possono essere condivise da tutte le net a cui è assegnato.

Al momento, questi attributi vengono memorizzati principalmente nel disegno. Sono utili per conservare informazioni aggiuntive sul tipo, anche se non sono ancora utilizzati da tutti i formati di output.

## Pagine correlate
{: #related-pages}

- [Generare una netlist](../Generate-Netlist/)
- [Distinta base](../Bill-Of-Materials/)
- [Verifica delle regole di progettazione](../Design-Rules-Check/)
- [Output SPICE](../SPICE-output/)
- [Output VHDL](../VHDL-output/)
