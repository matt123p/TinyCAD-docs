---
layout: default
---
# Eseguire una verifica delle regole di progettazione
{: #run-a-design-rules-check}

In TinyCAD Desktop, usa **Verifica regole di progettazione (Design Rules Check)** per individuare problemi di cablaggio e di tipo dei pin prima di
generare output come netlist o VHDL.

La verifica controlla le combinazioni di cablaggio e di tipo dei pin per rilevare errori elettrici comuni (per
esempio, uscite in conflitto collegate tra loro). **Non** garantisce che il
circuito sia funzionalmente corretto.

Esamina ogni risultato prima di generare file per un altro strumento.

In TinyCAD Web, [esamina la netlist in tempo reale](../Netlist-Editor/) e [controlla le connessioni inattese](../Connection-problems/).

## Eseguire la verifica delle regole di progettazione
{: #run-design-rules-check}

1. Apri il progetto.
2. In Desktop, scegli **Strumenti → Verifica regole di progettazione (Check Design Rules)**.
3. Nella finestra di dialogo delle regole, attiva o disattiva i controlli che desideri.
4. Seleziona **OK** per eseguire la verifica.

{% include video-player.html
	src="/v4/Images/video/Video 8.mp4"
	width=1622
	height=952
	caption="Video dimostrativo che mostra come eseguire e usare il verificatore delle regole di progettazione."
%}

## Interpretare i risultati
{: #reading-the-results}

- Ogni errore rilevato è contrassegnato sullo schema con un cerchio rosso.
- Accanto al progetto viene visualizzato un elenco di errori.
- Selezionando un errore nell'elenco, il disegno viene centrato su quella posizione.
- In un [progetto gerarchico](../Hierarchical-Designs/), esegui la verifica dallo schema principale. La verifica segue i disegni collegati e segnala gli errori gerarchici, come file mancanti o porte non corrispondenti. La colonna **File / istanza** identifica l'origine. Seleziona un risultato per aprire il disegno interessato e raggiungere la posizione indicata.

## Correggere un errore
{: #correct-an-error}

| Risultato | Controlli da eseguire prima di modificare |
| --- | --- |
| Un pin è scollegato | Ingrandisci e ricollega il filo al pin. Se il pin è intenzionalmente inutilizzato, [aggiungi un marcatore di nessuna connessione](../No-Connects/). |
| Le uscite sono in conflitto | [Evidenzia la net](../Netlist-Editor/) e controlla che le etichette non creino collegamenti involontari. Se il circuito è corretto, verifica i [tipi di pin](../Symbol-pins/) del simbolo. |
| Un riferimento è mancante o duplicato | [Controlla la numerazione](../Annotate-Symbols/) nell'intero disegno. |
| Un file figlio o una porta è mancante | [Ripristina il collegamento e confronta i nomi delle porte](../Hierarchical-Designs/#update-symbols-and-repair-links). |

## Cancellare i risultati e ripetere la verifica
{: #clear-and-re-check}

- Seleziona **Chiudi** nell'elenco degli errori per rimuovere tutti gli indicatori di errore correnti.
- I cerchi degli errori sono indicatori temporanei per la revisione: non vengono salvati con il
	progetto.

Dopo aver corretto il disegno, esegui di nuovo **Strumenti → Verifica regole di progettazione (Check Design Rules)** con le stesse regole. Chiudere l'elenco rimuove soltanto gli indicatori. [Esamina la connessione corretta](../Netlist-Editor/) prima di esportare.
