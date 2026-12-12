---
layout: default
---
# Creare e ispezionare progetti con l'IA
{: #create-and-inspect-designs-with-ai}

[Collegare un provider](../AI-Setup/) in TinyCAD Desktop. Aprire il disegno o la libreria da modificare. Per un primo tentativo, salvare una copia di lavoro e chiedere all'assistente di descrivere il circuito prima di modificarlo.

## Usare l'assistente mentre si disegna
{: #use-the-assistant-while-drawing}

Digitare una richiesta nella casella dei messaggi e fare clic su **Send** (Invia), oppure premere **Enter**. Usare **Shift+Enter** per inserire un'altra riga. Iniziare con un'attività circoscritta, esaminare il risultato, quindi chiedere la modifica successiva.

![Pannello di chat connesso, con una richiesta di esempio pronta per l'invio](../Images/ai-assistant/chat-ready.png)

Specificare il foglio, i riferimenti, i valori e i collegamenti interessati. «Collega la parte superiore di R2 a OUT nel foglio Control» è più facile da verificare di «sistema il filo». Quando si estende un circuito esistente, indicare cosa deve rimanere invariato.

L'assistente può ispezionare i contenuti non salvati dell'editor. Dopo averne esaminato il lavoro, salvare normalmente il disegno o la libreria. I disegni incorporano i propri simboli; per riutilizzare le definizioni in altri progetti, salvarle in una libreria personalizzata.

**Working** raggruppa l'attività degli strumenti e gli aggiornamenti intermedi in una riga comprimibile. Aprirla per visualizzare i dettagli sui progressi, i risultati degli strumenti e le eventuali immagini ispezionate dal modello. La risposta finale viene visualizzata separatamente. Se la connessione lo supporta, l'assistente può mostrare i riepiloghi del ragionamento forniti dal provider; non si tratta di un'impostazione che rivela ogni passaggio del ragionamento interno.

Usare **Stop** per annullare la richiesta corrente. Le modifiche già applicate rimangono nel documento. **Undo** e **Redo** funzionano con le modifiche dell'IA come con quelle normali; una richiesta articolata in più passaggi può generare diverse modifiche annullabili. Se si modifica il disegno mentre l'assistente è al lavoro, una successiva scrittura potrebbe essere rifiutata perché la versione di origine non è aggiornata. Chiedere all'assistente di rileggere il disegno e proseguire.

L'icona **New chat** nell'intestazione cancella la conversazione, la bozza e gli allegati. Non annulla le modifiche al disegno. Cambiando modello la conversazione viene mantenuta; collegando un altro provider o una nuova chiave si avvia una nuova chat.

### Allegare schede tecniche e immagini di circuiti
{: #attach-datasheets-and-circuit-images}

Usare **Import PDF/image** (Importa PDF/immagine) accanto ai controlli dei messaggi per allegare file PDF, PNG, JPEG o WebP. È possibile allegare fino a **sei file per un totale di 10 MiB**; si applicano anche i limiti del provider. Specificare l'esatta variante del componente, il package e le pagine pertinenti del PDF, indicando se la vista del diagramma dei pin è dall'alto o dal basso.

Per gli endpoint compatibili e Ollama, **PDF pages** seleziona le pagine da convertire localmente, ad esempio `1-4,12`; lasciare il campo vuoto per tutte le pagine, entro il limite di conversione di 20 pagine. Se le immagini convertite superano i 10 MiB, selezionare meno pagine. ChatGPT/OpenAI, Claude e Gemini ricevono direttamente i PDF. La capacità di interpretare i diagrammi dipende comunque dal modello scelto.

La ricerca nella libreria pubblica di simboli di TinyCAD è disponibile indipendentemente dalla navigazione web generale. La ricerca web nativa è disponibile per le connessioni **Sign in with ChatGPT** idonee, se consentita dalle policy del modello e dell'account; le citazioni appaiono come collegamenti nella risposta. Le connessioni tramite chiave API e gli altri provider non ottengono attualmente la ricerca web generale tramite TinyCAD. Se l'assistente non riesce ad aprire il sito del produttore, allegare la scheda tecnica o l'immagine pertinente.

## Esempi di prompt
{: #example-prompts}

Usare questi prompt come punto di partenza. Sostituire il componente, il package, i numeri dei pin e i requisiti di alimentazione con quelli del proprio progetto.

### Creare un simbolo da una scheda tecnica
{: #create-a-symbol-from-a-datasheet}

1. Aprire il disegno in TinyCAD Desktop e selezionare **Chat**. Per una definizione riutilizzabile, [aprire una libreria da modificare](../Custom-symbol-libraries/).
2. Usare **Import PDF/image** (Importa PDF/immagine) per [allegare la scheda tecnica](#attach-datasheets-and-circuit-images). Specificare il numero esatto del componente, il package e la pagina con il diagramma dei pin.
3. Chiedere un simbolo modificabile. Ad esempio, provare questo prompt in un disegno.

> Crea un simbolo compatto per l'NE555P nel package PDIP a 8 pin, basandoti su questa scheda tecnica. Verifica il numero, il nome e il tipo elettrico di ciascun pin fisico. Cerca prima i simboli esistenti. Posiziona i pin di alimentazione in alto e la massa in basso, convalida il simbolo e inseriscilo in questo disegno, pronto per il cablaggio. Segnala tutto ciò che non riesci a verificare.

Confrontare ogni numero, nome e tipo elettrico dei pin con il diagramma del package. Controllare l'orientamento del disegno e gli eventuali pin di alimentazione. [Correggere i pin](../Symbol-pins/) se necessario, quindi salvare il disegno o la libreria.

Per un modulo fisico, provare questa richiesta.

> Usando il diagramma dei pin allegato relativo a questa esatta revisione della scheda sensore, crea un simbolo modificabile che mostri il profilo del PCB e i contatti dell'header etichettati nel loro ordine fisico. Mantienilo abbastanza compatto per uno schema di cablaggio in formato A4. Posiziona i punti di connessione sui pad dell'header e usa una piccola icona di temperatura per identificarne la funzione.

### Creare una libreria riutilizzabile
{: #build-a-reusable-library}

Per prima cosa, creare o aprire una `.tclib` personalizzata da modificare:

> Aggiungi una piccola libreria di componenti di interfaccia a unità singola: un PC817 in DIP-4, un ULN2003A in DIP-16 e un connettore terminale a 4 vie con passo da 2,54 mm. Usa le schede tecniche allegate per le mappe dei pin degli integrati. Assegna a ogni componente un nome, una descrizione e un prefisso di riferimento chiari, convalidalo e aggiungilo a questa libreria aperta. Conserva il simbolo che sto modificando.

Dopo aver verificato il primo gruppo, prosegui con un altro. Salvare normalmente il `.tclib` oppure richiedere esplicitamente una libreria scaricabile, se è quello il risultato desiderato.

### Creare un circuito completo
{: #create-a-complete-circuit}

> Disegna sul foglio corrente un oscillatore astabile NE555 a 5 V usando il componente PDIP-8. Punta a circa 1 Hz. Includi le resistenze e il condensatore di temporizzazione, il collegamento di reset, il condensatore sul pin di controllo, il disaccoppiamento dell'alimentazione e un LED di uscita con una resistenza di limitazione della corrente. Spiega i calcoli della temporizzazione, controlla i collegamenti dei pin fisici e riordina il layout. Elenca le ipotesi e gli eventuali problemi irrisolti relativi alle regole di progettazione.

Questa richiesta produce un progetto modificabile e i relativi calcoli. Per verificare il comportamento simulato, esaminare i modelli e usare [Simulation](../Simulation/) personalmente; una spiegazione sicura di sé dell'IA non equivale a una simulazione effettivamente eseguita.

### Generare un blocco di circuito
{: #generate-a-circuit-block}

Aprire il foglio interessato in TinyCAD Desktop e scegliere **Chat**. Indicare all'assistente una posizione, i nomi dei segnali e tutto ciò che deve lasciare invariato. Ad esempio, provare questa richiesta su un foglio vuoto.

> Disegna un filtro passa-basso RC con una resistenza in serie da 1 kΩ tra IN e OUT e un condensatore da 100 nF tra OUT e RETURN. Aggiungi etichette di rete a tutte e tre le connessioni. Usa componenti e fili modificabili. Indicami quali pin sono collegati a OUT.

[Ispezionare OUT nella vista Netlist](../Netlist-Editor/). Dovrebbe collegare un pin della resistenza a un pin del condensatore. Su un foglio esistente, controllare se sono già in uso [nomi di etichette](../Labels/) prima di accettare la modifica. Usare **Undo** per annullare la modifica se il blocco è stato collegato a un segnale non pertinente.

### Creare un sottoblocco riutilizzabile
{: #create-a-reusable-sub-block}

1. In [modalità Project](../Projects/), scegliere **Files → New File → Schematic (.dsn)**. Salvare il nuovo disegno come **Filter.dsn** e mantenere attivo il suo normale foglio schematico.
2. Aprire **Chat** in quel disegno. Usare [la richiesta per il filtro riportata sopra](#generate-a-circuit-block) oppure descrivere un sottoblocco personalizzato e indicare ogni connessione necessaria al progetto principale. Esaminare il risultato e salvare il foglio figlio.
3. In **Hierarchy**, scegliere **+** accanto a **Child Design files** per [aggiungere un simbolo gerarchico](../Hierarchical-Designs/#create-a-child-drawing). Disegnarne il contorno e aggiungere pin denominati **IN**, **OUT** e **RETURN**, esattamente come le etichette del foglio figlio. Salvare di nuovo.
4. Aprire il progetto principale, [posizionare il foglio figlio](../Hierarchical-Designs/#place-the-child-in-a-parent) e collegarne i pin. Se necessario, posizionare una seconda copia. Eseguire [Design Rules Check](../Design-Rules-Check/) dal progetto principale e risolvere eventuali porte non corrispondenti.

Ogni copia utilizza lo stesso disegno figlio. Modificando il filtro si aggiornano tutte le istanze. Per inserire il filtro in un altro blocco, posizionarlo nel disegno di quel blocco ed esporre le connessioni necessarie al successivo progetto principale.

### Trovare o associare un modello SPICE
{: #find-or-attach-a-spice-model}

Aprire il disegno in TinyCAD Desktop e scegliere **Chat**. Specificare il componente, il package e il comportamento da esaminare. L'assistente può cercare nel [catalogo SPICE incluso](../Bundled-SPICE-Models/) senza accesso al web.

> Trova un modello SPICE incluso per Q1, un 2N3904. Mostra l'origine, l'ordine dei terminali e la mappatura proposta sui pin del simbolo. Se non esiste una corrispondenza esatta, spiega cosa può approssimare un'alternativa e cosa rimane non verificato. Lascia invariato il disegno.

1. Confrontare il modello proposto con la scheda tecnica del produttore relativa al componente e al package esatti. Verificare l'ordine dei terminali rispetto ai numeri dei pin fisici, inclusi i pin di alimentazione.
2. Chiedere all'assistente di distinguere i valori ricavati dal modello o dalla scheda tecnica dalle ipotesi. Per una simulazione esplorativa, chiedere un intervallo di valori plausibili e le ragioni di ciascuna stima.
3. Dopo aver verificato la mappatura, chiedere all'assistente di associare il modello a Q1. Per un componente di libreria riutilizzabile, è possibile chiedergli di salvare un modello incluso o Custom come predefinito.
4. [Eseguire la simulazione](../Prepare-simulation/) e variare i valori incerti. Se la conclusione cambia, procurarsi dati migliori prima di utilizzarla.

**L'IA può sbagliare. Non affidarsi all'IA per la progettazione di circuiti critici.**
{: .manual-ai-warning}

### Verificare le ipotesi XSPICE
{: #check-xspice-assumptions}

In TinyCAD Desktop, aprire **File → Open Example → XSPICE and digital tutorial → logic-hazard**. Salvare una copia, aprire **Chat** e chiedere informazioni sulla temporizzazione dei due percorsi.

> Spiega perché l'uscita può generare un impulso anche se il risultato logico a regime è zero. Identifica i ritardi delle porte specificati nel modello. Prevedi cosa potrebbe cambiare se dimezzassi il ritardo dell'invertitore. Indica tutte le ipotesi e lascia invariato il disegno.

[Eseguire l'esempio originale](../XSPICE-Tutorial-03/) e misurare l'impulso. Modificare il ritardo dell'invertitore nella copia, eseguire di nuovo la simulazione e confrontare le forme d'onda. Per un circuito a segnali misti, verificare anche le [soglie del bridge e i livelli di uscita](../XSPICE/#analogue-and-digital-nodes). Chiedere valori stimati solo quando mancano dati e mantenere visibili gli stati logici sconosciuti.

**L'IA può sbagliare. Non affidarsi all'IA per la progettazione di circuiti critici.**
{: .manual-ai-warning}

Verificare il modello e la temporizzazione rispetto a specifiche e misurazioni indipendenti. Una simulazione può riprodurre le ipotesi di un modello anche quando queste rappresentano in modo errato l'hardware.

### Aggiungere componenti senza ridisegnare il circuito
{: #add-parts-without-redrawing-the-circuit}

> Aggiungi un condensatore di disaccoppiamento da 100 nF tra l'alimentazione e la massa di U1, vicino a U1. Identifica i pin di alimentazione effettivi prima di collegarlo. Mantieni invariato il resto del circuito, i riferimenti e i valori, quindi controlla le reti interessate.

> Aggiungi sul foglio Sensors un connettore a 4 pin etichettato per +3V3, GND, SDA e SCL. Collega SDA e SCL alle reti etichettate esistenti. Usa i pull-up esistenti, se presenti, e dimmi se ne servono altri prima di aggiungerne.

### Ricostruire un diagramma allegato
{: #reconstruct-an-attached-diagram}

> Ricrea il circuito a pagina 3 del PDF allegato, usando componenti e fili TinyCAD modificabili su un nuovo foglio. Conserva i valori e le etichette mostrati. Chiedi chiarimenti sui valori illeggibili o sugli incroci ambigui dei fili invece di fare supposizioni. Confronta le reti ricostruite con l'immagine e riordina il foglio completato.

### Spiegare, ispezionare o migliorare un disegno esistente
{: #explain-inspect-or-improve-an-existing-drawing}

> Spiega il percorso del segnale da J1 a U2 ed elenca i componenti e i pin fisici collegati a OUT. Non modificare il disegno.

> Controlla se nel disegno corrente ci sono pin obbligatori non collegati, uscite in conflitto ed etichette di alimentazione incoerenti. Indica il foglio e il riferimento per ogni problema e proponi le modifiche prima di applicarle.

> Riordina solo il blocco del driver del motore intorno a U3 e J4. Mantieni invariati i collegamenti e i valori e lascia al suo posto il blocco di ingresso dell'alimentazione.

### Cercare componenti per una distinta base
{: #research-parts-for-a-bill-of-materials}

1. Aprire lo schema in TinyCAD Desktop e scegliere **Chat**. Per consultare prezzi aggiornati, usare [Sign in with ChatGPT](../AI-Setup/#use-a-chatgpt-account) con la ricerca web disponibile. Con le altre connessioni, [allegare un preventivo del fornitore](#attach-datasheets-and-circuit-images) o incollare i dettagli dell'inserzione.
2. Specificare il fornitore, la quantità e la valuta. Chiedere una rosa di candidati prima di modificare qualsiasi campo.

    > Cerca R1 e R2 presso [nome del fornitore] per un lotto di 25 schede. Controlla la resistenza, la tolleranza, la potenza nominale e il package. Mostra il codice prodotto del produttore, il codice articolo del fornitore, il collegamento al prodotto e il prezzo unitario in GBP per la quantità richiesta. Segnala gli ordini minimi e le corrispondenze incerte. Per ora, lascia invariato il disegno.

3. Controllare le inserzioni e i prezzi. Comunicare all'assistente quali corrispondenze utilizzare. Ad esempio, dopo aver approvato R1, inviare questo messaggio di seguito.

    > Aggiorna solo R1 con il codice prodotto del produttore, il fornitore, il codice articolo, il collegamento web e il prezzo approvati. Usa un prezzo unitario decimale senza simbolo di valuta. Inserisci la quantità minima d'acquisto nelle note di approvvigionamento. Lascia vuoti i campi non verificati.

4. Controllare gli [attributi di approvvigionamento](../Bill-Of-Materials/#add-purchasing-information-to-a-symbol) e salvare lo schema. In un progetto, ripetere l'operazione per i componenti nei disegni collegati, quindi aprire il progetto principale.
5. Scegliere **Tools → Bill of Materials**. Includere **Quantity**, **SKU**, **Unit Cost** e **Total Cost**, quindi [generare e salvare la distinta base](../Bill-Of-Materials/#choose-columns-and-generate-the-bom). Confrontare le quantità con l'ordine e verificare che non ci siano prezzi mancanti.

La distinta base conteggia i componenti presenti nel progetto. Il prezzo previsto per un lotto di 25 schede modifica il prezzo unitario inserito, ma non moltiplica per 25 le quantità del disegno.

## Verificare una modifica
{: #review-an-edit}

[Ispezionare i collegamenti](../Checking/), confrontare i numeri dei pin con la scheda tecnica originale ed eseguire di nuovo le simulazioni interessate. Usare **Undo** per annullare le modifiche indesiderate. Quando si è soddisfatti, salvare il disegno o la libreria.
