---
layout: default
---
# Riordinare automaticamente un circuito
{: #tidy-up-a-circuit-automatically}

**Auto-layout (disposizione automatica)** riordina uno schema esistente modificando la posizione dei componenti, dei fili e delle etichette. Usalo per rendere più leggibile un circuito affollato, ridurre le pieghe non necessarie o migliorare la spaziatura di riferimenti e valori.

Funziona sul **foglio schematico corrente**, sia nel browser sia nell'app Desktop. Mantiene le connessioni elettriche esistenti: non deduce quali connessioni intendevi disegnare e non crea un circuito da zero.

## Aprire Auto-layout
{: #open-auto-layout}

In entrambi i prodotti, scegli **Auto-layout (disposizione automatica)** sulla barra degli strumenti, subito accanto a **Simulation (Simulazione)**. In Desktop puoi anche scegliere **Tools (Strumenti) → Auto-layout (disposizione automatica)**.

Seleziona prima un foglio schematico. Lo strumento non è disponibile durante la modifica di una libreria o la visualizzazione di un foglio Simulation.

## Scegliere cosa riordinare
{: #choose-what-to-tidy}

L'impostazione **Apply to (Applica a)** della finestra di dialogo offre:

- **Whole sheet (Intero foglio)** — riordina gli elementi del circuito supportati nel foglio corrente.
- **Selected Items (Elementi selezionati)** — riordina solo gli elementi del circuito selezionati, mantenendo fissi gli elementi esterni alla selezione e preservando le connessioni sul suo perimetro.

Per lavorare su una piccola area, seleziona i componenti insieme ai fili e alle etichette che vuoi modificare prima di aprire la finestra di dialogo. Selected Items è l'impostazione predefinita quando la selezione contiene un elemento del circuito supportato. È disattivata se la selezione contiene solo oggetti non supportati, come riquadri di note o forme di disegno, oppure se non è selezionato nulla.

Una selezione può includere simboli, fili, etichette di rete, simboli di alimentazione, marcatori di connessione assente e giunzioni. Un componente esterno alla selezione non si sposta solo perché è collegato a un componente selezionato.

## Scegliere l'intensità
{: #choose-the-strength}

**Strength (Intensità)** controlla quanto può cambiare la posizione dei componenti:

| Intensità | Cosa può cambiare |
| --- | --- |
| **Low (Bassa)** | Mantiene fissi i componenti grandi; i componenti più piccoli, i fili e le etichette possono comunque spostarsi. |
| **Medium (Media)** | Consente di spostare fino a due componenti grandi, oltre ai componenti più piccoli, ai fili e alle etichette. È l'impostazione predefinita. |
| **High (Alta)** | Consente di spostare tutti i componenti idonei, insieme ai fili e alle etichette. |

Inizia con Low se vuoi preservare la disposizione principale. Usa Medium o High quando il circuito ha bisogno di più spazio per riorganizzarsi. Low non è un'opzione limitata alle etichette: può modificare anche la posizione dei componenti piccoli e i percorsi dei fili.

La definizione di «grande» dipende dalla geometria del simbolo e dal numero di pin, non dalla sua importanza elettrica. Modificare l'intensità non ruota, ridimensiona né sostituisce i componenti e non modifica i relativi riferimenti, valori o impostazioni del modello.

## Eseguire l'operazione e controllare il risultato
{: #run-and-review-the-result}

1. Apri un disegno o una copia modificabile di un [esempio incluso](../Bundled-Examples/).
2. Se vuoi limitare l'operazione, seleziona l'area da riordinare.
3. Apri **Auto-layout**, scegli **Apply to (Applica a)** e **Strength (Intensità)**, quindi scegli **Apply (Applica)**.
4. Attendi mentre viene visualizzato **Arranging layout… (Disposizione in corso…)**. Se l'operazione riesce, il risultato viene applicato immediatamente e la finestra di dialogo si chiude.
5. Controlla il risultato. Usa **Undo (Annulla)** per ripristinare l'intera disposizione precedente in un solo passaggio.

[Scarica la catena disordinata di resistori](/v4/examples/Resistor-chain.dsn) per provare gli stessi passaggi. Scegli **Whole sheet (Intero foglio)** e **High (Alta)**. Confronta le coppie di pin nel pannello Netlist prima e dopo aver riordinato i fili.

{% include video-player.html src="/v4/videos/tasks/auto-layout.mp4" poster="/v4/videos/tasks/auto-layout.jpg" width=1280 height=880 caption="Accorcia le deviazioni dei fili tra sei resistori. Usa Undo e Redo per confrontare il percorso mantenendo lo stesso livello di zoom." %}

**Cancel (Annulla)** interrompe il calcolo e chiude la finestra di dialogo senza applicare modifiche. Se il foglio cambia mentre lo strumento è in esecuzione, il risultato viene scartato; esegui di nuovo l'operazione sul foglio corrente.

**No layout improvements were found (Non sono stati rilevati miglioramenti della disposizione)** significa che lo strumento non ha trovato modifiche accettabili nell'ambito e con l'intensità scelti. Il disegno rimane invariato. Puoi chiudere la finestra di dialogo, selezionare un'altra area, provare un'intensità diversa o apportare una modifica manuale.

## Cosa migliora lo strumento
{: #what-the-tool-improves}

Auto-layout cerca diversi tipi di miglioramento:

- Posizioni più leggibili per il testo di riferimento e valore dei componenti, mantenendo raggruppati i campi e distanziandoli da elementi grafici vicini, fili e altro testo.
- Posizioni migliori per le etichette di rete semplici lungo i fili che le supportano, allineando le etichette correlate quando possibile.
- Percorsi ortogonali dei fili più semplici, deviazioni superflue più brevi e uscite più chiare dai pin dei componenti.
- Disposizione più compatta dei componenti collegati e spaziatura regolare dei componenti ripetuti.
- Percorsi paralleli ordinati per i fili correlati, quando le connessioni e lo spazio disponibile lo consentono.

Non ridisegna i riquadri di note, i bus, i contrassegni di porta sagomati, gli elementi grafici delle librerie o gli elementi fissi della pagina. Alcuni simboli densi o insoliti richiedono comunque un intervento manuale. Un filo più lungo può essere preferibile se lascia spazio a un'etichetta o mantiene chiara una connessione.

## Controllare le connessioni prima di riordinare
{: #check-connections-before-tidying}

Auto-layout considera la **connettività esistente del disegno come punto di partenza**. Prima di accettare le modifiche, controlla sia l'appartenenza alle reti elettriche sia le connessioni fisiche dei fili. In questi controlli, le etichette di rete con nome non possono nascondere un filo fisicamente interrotto.

Un filo che attraversa l'estremità di un altro filo o una presa può creare una connessione elettrica anche senza un punto di giunzione visibile. Se il contatto è accidentale, correggilo prima di eseguire Auto-layout: lo strumento non può stabilire che una connessione esistente sia un errore di disegno. Non sposta le giunzioni ambigue per unire reti precedentemente separate.

Dopo il riordino, controlla le diramazioni, le connessioni ai pin e i percorsi intorno alle prese inutilizzate. Usa [Design Rules Check](../Design-Rules-Check/) se opportuno e confronta il circuito con le connessioni previste. Se un disegno di simulazione è contrassegnato come modificato, [esegui di nuovo la simulazione](../Simulation/) prima di considerare i vecchi risultati come misure del disegno corrente.

## Auto-layout o filo punto a punto?
{: #auto-layout-or-point-to-point-wire}

Usa **Auto-layout** per riordinare la geometria già presente nello schema. Usa [Point-to-Point Wire](../Wires/#auto-routing) quando vuoi creare una nuova connessione instradata tra due estremi. Il normale [strumento Wire](../Wires/#placing-wires) ti consente di scegliere singolarmente gli angoli.

Vedi anche [Snap to Grid](../Snap-to-Grid/), [Labels](../Labels/) e [Page Size](../Page-Size/).
