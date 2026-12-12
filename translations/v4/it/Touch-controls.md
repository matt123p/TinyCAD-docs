---
layout: default
---
# Disegnare su un touchscreen
{: #draw-on-a-touchscreen}

Su un touchscreen puoi modificare il disegno direttamente oppure usare la lente
per posizionare gli elementi con maggiore precisione. Questi controlli funzionano
nel browser e nell'editor desktop.

## Tocco diretto
{: #direct-touch}

- Tocca per selezionare o posizionare un oggetto con lo strumento attivo.
- Trascina con un dito per spostare gli oggetti o effettuare una selezione, come con il mouse.
- Tieni un dito fermo per circa un secondo per aprire il menu contestuale del disegno.
- Muovi due dita insieme per spostare la vista del disegno; allontanale o avvicinale
  per ingrandire o ridurre la vista attorno al gesto.
- Trascina un'anteprima di simbolo dal pannello della libreria sul disegno per posizionarla.

## Instradare automaticamente i fili con due tocchi
{: #auto-route-wires-with-two-taps}
{: #auto-route-wires}

Usa **Filo da punto a punto (Point-to-Point Wire)** nella barra degli strumenti per collegare due pin, o un pin e un filo esistente, senza posizionare ogni angolo. Tocca il punto di connessione iniziale,
quindi tocca quello di destinazione. TinyCAD sceglie il percorso e posiziona i segmenti del filo.
Questa funzione è utile anche con il mouse, ma è particolarmente comoda su un touchscreen perché
riduce il numero di posizionamenti precisi.

Se gli estremi sono piccoli o ravvicinati, usa il comando **Clic (Click)** della lente su ciascun
estremo invece di toccare direttamente i pin. Vedi [instradamento automatico dei fili](../Wires/#auto-routing)
per la procedura completa e un esempio.

## Posizionamento preciso con la lente
{: #precise-placement-with-the-loupe}
{: #precise-placement-with-the-loupe}

La lente ingrandisce l'area attorno a un mirino, così il dito non
copre il punto di connessione che stai cercando di raggiungere.

1. Se necessario, tocca il disegno per visualizzare **Mostra lente (Show Loupe)**, quindi tocca quel pulsante
   nella parte inferiore del disegno.
2. Fai scorrere un dito sulla tela per orientare il mirino. Il movimento è più lento
   rispetto al dito, per un controllo più preciso; sollevando il dito, il mirino resta nella posizione scelta.
3. Usa i controlli con etichetta sotto la lente:

   | Controllo | Azione |
   |---|---|
   | **Clic (Click)** | Fai clic sul mirino per selezionare un oggetto o posizionare un punto con lo strumento attivo. |
   | **Trascina (Drag)** | Inizia a trascinare dal mirino. Fai scorrere un dito sulla tela per spostare il puntatore. |
   | **Rilascia (Drop)** | Termina il trascinamento. Sostituisce **Trascina (Drag)** mentre è in corso un trascinamento. |
   | **Menu** | Apri il menu contestuale in corrispondenza del mirino. |
   | **Chiudi (Close)** | Chiudi la lente e torna al tocco diretto. |

4. Tocca **Nascondi lente (Hide Loupe)** per tornare al tocco diretto.

![Lente touch con un'area di connessione ingrandita, un mirino e i controlli Clic, Trascina e Menu.](../Images/touch-loupe.png)

Ad esempio, per disegnare un filo, scegli **Filo (Wire)**, orienta il mirino sul pin iniziale e tocca
**Clic (Click)**. Fai scorrere il dito per orientare il mirino sul punto successivo e tocca di nuovo **Clic (Click)**.
Usa **Menu** per accedere ai comandi contestuali dello strumento quando vuoi terminare o annullare.

Lo spostamento della vista con due dita e lo zoom con pizzico funzionano anche con la lente aperta. Termina un trascinamento attivo con **Rilascia (Drop)** prima di modificare la vista.
