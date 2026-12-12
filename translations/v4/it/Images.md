---
layout: default
---
# Aggiungere loghi e immagini
{: #add-logos-and-images}

Aggiungi immagini a un disegno per loghi, immagini di riferimento o schemi scansionati. Puoi incollare un'immagine dagli appunti oppure selezionare un file usando **File → Importa → Immagine…** sia in TinyCAD Desktop sia nell'app browser.

Le immagini sono elementi grafici sul foglio. Non creano componenti, pin o connessioni elettriche. Per trasformare l'immagine di un circuito in simboli e fili modificabili, usa invece l'[assistente AI](../AI-Assistant/) Desktop.

## Copiare e incollare
{: #copy-and-paste}

1. In un'altra applicazione, copia l'immagine vera e propria, non il suo nome file o un collegamento. Ad esempio, usa **Copia immagine** in un browser oppure copia una selezione in un editor di immagini.
2. Torna a TinyCAD e fai clic nell'area di disegno, assicurandoti di non stare modificando un campo di testo.
3. Premi **Ctrl+V** (**Cmd+V** su macOS).
4. Seleziona l'immagine incollata e trascinala nella posizione desiderata.

Sono supportate le immagini negli appunti in formato PNG o JPEG. Se non riesci a incollare un'immagine, salvala come file e usa invece Importa. Puoi anche copiare e incollare immagini già inserite in un disegno TinyCAD.

## Importare da un file
{: #import-from-a-file}

1. Apri **File → Importa → Immagine…**. Nell'app browser, apri il menu **File** usando l'icona del documento nella barra degli strumenti.
2. Seleziona un file immagine e conferma nella finestra di selezione file.
3. L'immagine appare sul foglio corrente. Selezionala per spostarla, ridimensionarla o ritagliarla.

I file PNG e JPEG vengono incorporati direttamente. Gli altri formati che il browser è in grado di decodificare, come GIF, WebP, BMP e SVG, vengono convertiti in PNG. Le immagini importate restano immagini statiche; l'animazione non viene mantenuta. Il supporto dei formati dipende dal browser o dal motore del browser incluso in TinyCAD Desktop. Un file illeggibile o non supportato genera un errore.

Puoi anche trascinare un file PNG o JPEG sul disegno per inserirlo nella posizione di rilascio.

## Spostare e ridimensionare
{: #move-and-resize}

Fai clic su un'immagine per selezionarla. Trascina il corpo per spostarla oppure trascina una maniglia d'angolo o del bordo per ridimensionarla.

La barra delle proprietà in basso mostra una sezione **Immagine** quando è selezionata un'immagine. Attiva **Mantieni proporzioni** per conservare il rapporto larghezza-altezza corrente durante il ridimensionamento. Disattivalo per ridimensionare larghezza e altezza indipendentemente. Lo spostamento dell'immagine non ne modifica le proporzioni.

**Ripristina proporzioni** ripristina le proporzioni originali dell'immagine visibile, tenendo conto dell'eventuale ritaglio. Mantiene la larghezza e la posizione in alto a sinistra correnti e regola l'altezza. La casella Mantieni proporzioni conserva l'impostazione corrente. È possibile annullare il ripristino.

## Ritagliare i bordi
{: #clip-the-edges}

Usa **Ritaglio sinistro (px)**, **Ritaglio destro (px)**, **Ritaglio superiore (px)** e **Ritaglio inferiore (px)** nelle proprietà dell'immagine per nascondere bordi indesiderati o parti di un'immagine.

- I valori sono numeri interi di pixel misurati nell'immagine originale, indipendentemente dalle dimensioni visualizzate o dalla griglia del disegno.
- Ad esempio, impostando **Ritaglio sinistro (px)** su **20** si nascondono i 20 pixel più a sinistra dell'immagine sorgente.
- Il ritaglio mantiene i pixel rimanenti alla scala e nella posizione correnti; il bordo visibile si sposta verso l'interno, invece di deformare l'immagine.
- Deve rimanere almeno un pixel in ciascuna direzione. I controlli limitano di conseguenza ciascun bordo.
- Reimposta un bordo su **0** per ripristinarlo. Il ritaglio non rimuove pixel dall'originale incorporato.

**Annulla** e **Ripeti** si applicano all'inserimento delle immagini e alle modifiche delle proprietà, oltre che allo spostamento e al ridimensionamento.

## Salvataggio e output
{: #saving-and-output}

Le immagini vengono incorporate nel file di disegno, quindi non è necessario che il file originale resti nella posizione da cui è stato importato. Salva normalmente il disegno per conservarne le immagini, le impostazioni di mantenimento delle proporzioni e il ritaglio. Queste impostazioni vengono mantenute alla riapertura e anche nei disegni `.dzn` compressi.

Il ritaglio è specifico di ciascuna immagine inserita, quindi copie separate possono mostrare parti diverse della stessa immagine. L'immagine visibile è inclusa nella stampa e nell'output PDF e SVG.
