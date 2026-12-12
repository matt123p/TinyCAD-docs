---
layout: default
---
# Trovare e modificare oggetti
{: #find-and-edit-objects}

1. Apri **Cerca (Search)** nel pannello inferiore oppure premi **Ctrl+F** mentre il disegno è attivo.
2. Inserisci del testo, ad esempio **R1**. Seleziona un risultato e controlla quale elemento viene evidenziato.
3. Seleziona il componente nel foglio per [modificarne il valore o il riferimento](../Component-properties/). Cerca di nuovo per verificare il nuovo testo.

Per seguire un segnale attraverso più componenti, usa invece [la vista Netlist](../Netlist-Editor/#find-a-net). Per un disegno collegato, usa [Cerca nella gerarchia (Search hierarchy)](../Hierarchical-Designs/#browse-the-hierarchy).

Prova a trovare un riferimento nell'esempio scaricabile qui sotto.

{% include video-player.html
	src="/v4/Images/video/Video 3.mp4"
	width=1330
	height=888
	caption="Video dimostrativo che mostra come cercare in un disegno."
%}

<p>
	<a href="/v4/examples/Simple%20Drawing.dsn" class="btn btn-primary" download>
		<i class="bi bi-download me-1" aria-hidden="true"></i>&nbsp;Scarica
	</a>
</p>

## Nascondere temporaneamente gli oggetti
{: #temporarily-hiding-objects}

Per raggiungere gli oggetti sotto una parte affollata del disegno:

1. Seleziona gli oggetti che vuoi spostare momentaneamente.
2. Apri il menu contestuale del disegno (fai clic con il tasto destro oppure tieni premuto su un touchscreen)
   e scegli **Nascondi selezionati (Hide selected)**.
3. Al termine, apri il menu contestuale e scegli **Mostra tutti gli oggetti nascosti (Show all hidden objects)**
   per ripristinare tutti gli oggetti nascosti nel foglio corrente.

Gli oggetti nascosti non possono essere selezionati nell'area di disegno mentre sono nascosti. Nascondere gli oggetti è un'impostazione temporanea della visualizzazione: non elimina gli oggetti né salva un flag di visibilità nel file di disegno. Gli oggetti nascosti continuano a partecipare alla connettività elettrica e alle netlist e compaiono comunque nell'output stampato e nei PDF.
