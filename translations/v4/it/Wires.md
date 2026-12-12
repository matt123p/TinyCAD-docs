---
layout: default
---
# Collegare i componenti con i fili
{: #connect-components-with-wires}

I fili sono le connessioni elettricamente attive in uno schema TinyCAD.

Se serve una connettività per il DRC, la generazione delle netlist, l'esportazione SPICE/PCB o il collegamento tra fogli,
utilizzare oggetti filo (non linee di annotazione).

## Perché i fili sono importanti
{: #why-wires-matter}

- I fili definiscono le reti elettriche.
- I fili si agganciano ai pin dei simboli e ad altri punti di connessione validi.
- TinyCAD usa la connettività dei fili per il controllo delle regole e per generare gli output.

L'uso di linee di annotazione al posto dei fili può sembrare corretto a livello visivo, ma il circuito risulterà elettricamente disconnesso per gli strumenti.

## Modalità di instradamento dei fili
{: #wire-routing-modes}
{: #wire-routing-modes}

In TinyCAD v4.0.11, usare il selettore accanto a Wire per scegliere come disegnare i nuovi segmenti.

| Modalità | Comportamento |
|---|---|
| **90°** | Instradamento orizzontale e verticale. |
| **45°** | Instradamento vincolato alle direzioni a 45° di TinyCAD. |
| **Libero** | Segmenti rettilinei con qualsiasi angolazione. |

La scelta di una modalità attiva Wire e mantiene l'eventuale anteprima del filo attiva. È possibile cambiare modalità prima di posizionare il segmento successivo. L'aggancio alla griglia resta un'impostazione separata. Per l'instradamento automatico tra due punti di connessione, usare lo [strumento Filo da punto a punto](#auto-routing) adiacente.

![Selettore della barra degli strumenti Wire con le opzioni 90°, 45° e Libero.](../Images/wire-routing-modes.png)

## Posizionare i fili
{: #placing-wires}
{: #placing-wires}

1. Selezionare lo strumento Wire.
2. Fare clic per iniziare da un punto di connessione valido, anche se non è strettamente necessario. È possibile posizionare un filo ovunque. Un cerchio rosso indica se il punto di connessione è valido.
3. Fare clic per posizionare gli angoli e i segmenti necessari.
4. Terminare su un altro punto di connessione valido OPPURE
5. Fare clic con il pulsante destro per terminare la modalità di cablaggio.

{% include video-player.html
	src="/v4/Images/video/Video 4.mp4"
	width=1602
	height=696
	caption="Video che illustra come posizionare i fili."
%}

<p>
	<a href="/v4/examples/Simple%20Drawing.dsn" class="btn btn-primary" download>
		<i class="bi bi-download me-1" aria-hidden="true"></i>&nbsp;Scarica
	</a>
</p>

## Instradamento automatico con Filo da punto a punto
{: #auto-routing-with-point-to-point-wire}
{: #auto-routing}

**Filo da punto a punto (Point-to-Point Wire)** sceglie un percorso tra due punti di connessione e posiziona
per conto dell'utente i segmenti del filo. È utile per il normale lavoro con il mouse e soprattutto
su uno schermo tattile, dove toccare due estremi è più facile che posizionare ogni angolo.

1. Selezionare **Filo da punto a punto (Point-to-Point Wire)**, accanto al selettore della modalità Wire nella barra degli strumenti.
2. Fare clic o toccare il pin di un simbolo iniziale o un filo esistente. Un cerchio rosso indica
   un punto di connessione valido.
3. Spostarsi sul pin o sul filo di destinazione per visualizzare l'anteprima del percorso automatico.
4. Fare clic o toccare la destinazione per posizionare la connessione completa. TinyCAD seleziona
   i nuovi segmenti del filo e disattiva lo strumento di instradamento. Selezionare di nuovo **Filo da punto a punto
   (Point-to-Point Wire)** per creare un'altra connessione.

A differenza del normale strumento Wire, entrambi gli estremi devono essere punti di connessione validi;
fare clic nello spazio vuoto non posiziona un angolo. Fare clic con il pulsante destro per annullare un percorso
incompleto. Se si preferisce scegliere personalmente gli angoli, usare [Wire](#placing-wires).

Provare il [disegno di esempio di instradamento automatico](../examples/Auto-route%20example.dsn).
La resistenza e il LED sono sulla griglia, con la connessione tra di loro lasciata aperta.

Per prima cosa, selezionare Filo da punto a punto e scegliere il pin destro di R1.

![1. Iniziare con R1 e D1 scollegati. Il cerchio rosso indica il pin iniziale di R1.](../Images/wire-auto-route-start.png){: width="435" style="max-width: 50%;"}

Quindi, puntare al pin superiore di D1. L'anteprima mostra il percorso e il relativo angolo prima
di confermarlo.

![2. Visualizzare l'anteprima del percorso automatico verso D1. Il cerchio rosso indica il pin di destinazione.](../Images/wire-auto-route.png){: width="435" style="max-width: 50%;"}

Infine, fare clic o toccare il pin di D1. TinyCAD posiziona tutti i segmenti con un'unica operazione.

![3. Confermare la destinazione per posizionare la connessione completa, incluso il suo angolo.](../Images/wire-auto-route-complete.png){: width="435" style="max-width: 50%;"}

Su uno schermo tattile, è possibile toccare direttamente i due estremi. Per pin piccoli o ravvicinati,
utilizzare la [lente d'ingrandimento](../Touch-controls/#precise-placement-with-the-loupe): puntare
su ciascun estremo e premere **Fai clic**. Non occorre trascinare lungo il percorso né
toccare i relativi angoli. Controllare la connessione completata e, se necessario, regolarne i segmenti.

## Aggancio e giunzioni
{: #snapping-and-junctions}

- I fili si agganciano magneticamente ai pin e ai fili esistenti.
- Le giunzioni vengono aggiunte automaticamente quando necessario.
- I fili che si incrociano non sono collegati, a meno che sia presente una giunzione.

## Riordinare un layout esistente
{: #tidying-an-existing-layout}

Usare [Riordina layout (Layout tidy-up / Auto-layout)](../Layout-Tidy-Up/) per ridisporre i componenti, i fili e le etichette esistenti su un intero foglio o all'interno di una selezione. Filo da punto a punto crea una nuova connessione; Auto-layout riordina le connessioni già presenti.

## Modificare i fili
{: #editing-wires}

Per modificare un filo, è sufficiente fare clic su di esso. A questo punto è possibile trascinare l'intero segmento del filo oppure spostarne le estremità trascinando i riquadri di spostamento.

[Verificare i pin collegati](../Netlist-Editor/) o [correggere una connessione mancante](../Connection-problems/). Per evidenziare le alimentazioni, [modificare il colore e lo spessore della rete](../Netlist-Editor/#how-to-assign-a-type-to-a-net).
