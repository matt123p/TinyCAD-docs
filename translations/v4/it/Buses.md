---
layout: default
---
# Raggruppare i segnali con i bus
{: #group-signals-with-buses}

Un bus è un ausilio grafico per gli schemi che permette di rappresentare gruppi di segnali correlati. I bus migliorano la leggibilità, soprattutto quando molti fili simili corrono affiancati.

In TinyCAD, la connettività elettrica effettiva è comunque realizzata tramite **fili ed etichette di rete**. Un bus, da solo, non collega elettricamente i segnali.

## Esempio di disegno
{: #example-drawing}

<img src="/v4/Images/Image 1.svg" alt="A example of using Buses" />

<p>
	<a href="/v4/examples/Bus%20Example.dsn" class="btn btn-primary" download>
		<i class="bi bi-download me-1" aria-hidden="true"></i>&nbsp;Scarica
	</a>
</p>

## Flusso di lavoro con i bus
{: #bus-workflow}

1. Disegna la linea del bus lungo il percorso dei segnali raggruppati.
2. Posiziona gli ingressi del bus nei punti in cui i singoli segnali si diramano.
3. Disegna i fili dagli ingressi del bus ai pin dei simboli o ai punti di connessione.
4. Posiziona le etichette sui fili (ad esempio `D0`, `D1`, `D2`...).
5. Ripeti le etichette e i fili sul bus di destinazione, usando gli stessi nomi.

Quando le etichette corrispondono, le reti sono connesse.

## Oggetti bus in TinyCAD
{: #bus-objects-in-tinycad}

- **Bus**: percorso principale raggruppato; utile per organizzare molte connessioni.
- **Ingresso bus (Bus Entry)**: ingresso/uscita visivo dal bus a un singolo filo.
- **Nome bus (Bus Name)**: testo riportato sul bus (ad esempio `Data Bus` o il numero di conduttori).

I nomi dei bus descrivono l'intento per le persone; le etichette sui fili forniscono agli strumenti l'identità elettrica della rete.

## Suggerimenti per la denominazione e la ripetizione
{: #naming-and-repeat-tips}

- Mantieni coerenti da un'estremità all'altra le etichette dei segnali del bus (`A0..A15`, `D0..D7`, ecc.).
- Usa le opzioni di ripetizione per velocizzare il posizionamento degli ingressi e la numerazione sequenziale delle etichette.
- L'ordine dei nomi dei segnali può variare a ciascuna estremità, purché i nomi corrispondano.

## Giunzioni
{: #junctions}

I bus non richiedono punti di giunzione sulla linea del bus stessa.

## Bus e disegni su più fogli
{: #buses-and-multi-sheet-drawings}

Nei vari fogli, riutilizza le stesse etichette di segnale per collegare le reti corrispondenti.
La grafica e i nomi dei bus migliorano la leggibilità, mentre i nomi delle etichette definiscono la connettività per la generazione della netlist e il DRC.

[Controlla le etichette dei segnali](../Labels/) su ciascun [foglio](../Multiple-Sheet-Drawings/), quindi [evidenzia ogni rete](../Netlist-Editor/) per verificare i punti terminali.
