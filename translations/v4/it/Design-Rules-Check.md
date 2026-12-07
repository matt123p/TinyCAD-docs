---
layout: default
---
# Verifica delle regole di progettazione
{: #design-rules-check}

Usa la Verifica delle regole di progettazione per individuare problemi evidenti di connettività nello schema prima
di generare output come netlist o VHDL.

Controlla il cablaggio e le combinazioni di tipi di pin alla ricerca di errori elettrici comuni (ad
esempio, uscite in conflitto collegate tra loro). **Non** garantisce che il circuito sia funzionalmente corretto.

Punta a zero errori di progettazione per aumentare la fiducia nella correttezza dello schema.

## Eseguire la Verifica delle regole di progettazione
{: #run-design-rules-check}

1. Apri il progetto.
2. In Desktop, scegli **Tools → Check Design Rules**.
3. Nella finestra di dialogo delle regole, abilita o disabilita i controlli desiderati.
4. Seleziona **OK** per avviare il controllo.

{% include video-player.html
	src="/v4/Images/video/Video 8.mp4"
	width=1622
	height=952
	caption="Video dimostrativo che mostra come eseguire e usare il verificatore delle regole di progettazione."
%}


## Interpretare i risultati
{: #reading-the-results}

- Ogni errore rilevato viene contrassegnato nello schema con un cerchio rosso.
- Accanto al progetto compare un elenco degli errori.
- Selezionando un errore nell'elenco, il disegno viene centrato su quella posizione.
- In un [progetto gerarchico](../Hierarchical-Designs/), esegui il controllo dallo schema principale. Il controllo segue i disegni collegati e segnala gli errori gerarchici, come file mancanti o porte non abbinate. La colonna **File / instance** identifica l'origine. Seleziona un risultato per aprire il disegno interessato e raggiungere la posizione segnalata.

## Cancellare e ripetere il controllo
{: #clear-and-re-check}

- Seleziona **Close** nell'elenco degli errori per rimuovere tutti gli indicatori di errore correnti.
- I cerchi degli errori sono indicatori temporanei per la revisione: non vengono salvati con il
	progetto.

- Torna a [Avanzate](../Advanced/)
- Torna a [indice v4](../CONTENTS/)
