---
layout: default
---
# Aggiungere alimentazione e massa
{: #add-power-and-ground}

I simboli di alimentazione indicano la connessione a reti di alimentazione denominate, come `GND`, `+5V`,
`VCC` o `+3V3`.

Tutti i simboli di alimentazione con lo stesso nome sono considerati collegati elettricamente.

{% include video-player.html
	src="/v4/Images/video/Video 5.mp4"
	width=1596
	height=700
	caption="Video dimostrativo che mostra come posizionare i simboli di alimentazione."
%}

<p>
	<a href="/v4/examples/Simple%20Drawing.dsn" class="btn btn-primary" download>
		<i class="bi bi-download me-1" aria-hidden="true"></i>&nbsp;Scarica
	</a>
</p>

## Funzionamento dei simboli di alimentazione
{: #how-power-symbols-work}

- La connettività delle reti si basa sul **nome dell'alimentazione**.
- La **forma** è solo visiva e non modifica la connettività.
- Le opzioni di orientamento e forma servono per migliorare la leggibilità e lo stile del disegno.

Usa nomi coerenti in tutto il progetto per evitare reti di alimentazione separate.

## Regole di posizionamento
{: #placement-rules}

1. Seleziona lo strumento Alimentazione.
2. Scegli l'orientamento, la forma e il nome.
3. Posiziona il simbolo e collega il filo all'estremità del pin del simbolo.

Collega i fili all'estremità del pin del simbolo di alimentazione (non semplicemente vicino alla grafica), in modo che la
connessione venga riconosciuta.

## Pin di alimentazione nascosti nei simboli
{: #hidden-power-pins-on-symbols}

Alcuni simboli di libreria utilizzano pin di alimentazione nascosti (per esempio, molte famiglie logiche).
Questi pin si collegano automaticamente alle reti di alimentazione con i nomi corrispondenti.

Usa gli stessi nomi previsti dalla libreria dei simboli (per esempio `VCC`/`GND`, quando
necessario) affinché i collegamenti automatici di alimentazione funzionino correttamente.

## Modifica e stili
{: #editing-and-styles}

Puoi cambiare la forma di un simbolo di alimentazione selezionandolo e poi scegliendo una nuova forma nella
barra degli strumenti.

## Comportamento su più fogli
{: #multi-sheet-behavior}

I nomi delle reti di alimentazione sono globali nel contesto del progetto utilizzato per generare la netlist.
Usare nomi coerenti nei vari fogli garantisce la connettività di alimentazione prevista.

[Verifica i pin di alimentazione nascosti](../Symbol-pins/#power-and-hidden-pins) durante la creazione di un simbolo di libreria. Per la simulazione, [collega il nodo SPICE 0](../Simulation/#ground-connections-and-models). Una rete denominata solo GND non stabilisce tale riferimento.
