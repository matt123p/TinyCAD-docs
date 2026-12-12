---
layout: default
---
# Simulare circuiti digitali
{: #simulate-digital-circuits}
{: #simulate-digital-and-mixed-signal-circuits}

Usa XSPICE in TinyCAD Desktop per testare porte logiche, clock e circuiti che combinano segnali analogici e digitali.

## Eseguire un esempio digitale
{: #run-a-digital-example}
{: #run-the-digital-course}

1. Scegli **File → Apri esempio (Open Example) → XSPICE and digital tutorial**.
2. Apri **logic-hazard** e seleziona il foglio Simulation.
3. Scegli **Esegui (Run)**. Confronta l’impulso in uscita con l’[esempio di temporizzazione](../XSPICE-Tutorial-03/).

<aside class="manual-ai-callout" markdown="1">

**Assistente IA · TinyCAD Desktop**

**Verifica le ipotesi alla base di un modello digitale**

Chiedi all’assistente di individuare i ritardi delle porte e le soglie dei bridge nel modello. Se mancano dati, chiedi stime chiaramente etichettate e riesegui il circuito con valori diversi.

**L’IA può sbagliare. Non affidarti all’IA per la progettazione di circuiti critici.**
{: .manual-ai-warning}

[Connetti l’assistente IA](../AI-Setup/)
[Verifica le ipotesi XSPICE](../AI-Tasks/#check-xspice-assumptions)

</aside>

**Usi un browser?** Puoi visualizzare i risultati XSPICE salvati. Per eseguire una nuova simulazione XSPICE, apri il disegno in Desktop.

## Scegliere il modello logico corretto
{: #choose-the-right-logic-model}

| Approccio | Funzionamento | Ambito di utilizzo |
| --- | --- | --- |
| **Digital logic** e **Functional blocks** inclusi | Modelli SPICE comportamentali analogici portabili, con alimentazioni e soglie configurate | Analisi a livello di sistema in browser e Desktop |
| Simboli/modelli del tutorial XSPICE | Logica a eventi, ritardi, memorizzazione e bridge analogico/digitali espliciti | Simulazione nativa mista in Desktop |

Una porta dall’aspetto simile può quindi avere un contratto di modellazione diverso. Non sostituire l’una con l’altra basandoti solo sull’aspetto. Nessuno dei due approcci fa eseguire firmware all’immagine di una scheda ESP32, Raspberry Pi o Arduino. L’integrazione di TinyCAD non è un ambiente generico per l’esecuzione di HDL o software embedded.

## Nodi analogici e digitali
{: #analogue-and-digital-nodes}

I nodi analogici trasportano tensioni/correnti a valore continuo. I nodi di eventi digitali trasportano stati. Un **bridge ADC** applica soglie per convertire l’ingresso analogico in stati digitali; un **bridge DAC** converte uno stato digitale in un livello di uscita analogico. Questi bridge descrivono la conversione tra domini del simulatore, non necessariamente un dispositivo ADC/DAC fisico completo.

Verifica le soglie, i livelli di alimentazione e il carico in uscita. Una tensione compresa tra le soglie logiche valide può produrre uno stato sconosciuto. La memorizzazione può rimanere sconosciuta finché le condizioni di clock/reset non la definiscono. Uno stato sconosciuto è un’informazione diagnostica utile; sostituirlo con uno 0 presunto può nascondere un problema reale di temporizzazione o inizializzazione.

Il ritardo di propagazione rende importante il tempo. Porte con ritardi di percorso diversi possono produrre un hazard anche quando una tabella di verità statica sembra corretta. Scegli un passo massimo dell’analisi transitoria che consenta di risolvere la risposta analogica e la temporizzazione che vuoi misurare. Non dedurre un ritardo di evento dalla sola visualizzazione approssimativa.

## Esplorare il corso sul digitale
{: #explore-the-digital-course}

Il [tutorial XSPICE in sei capitoli](../XSPICE-Tutorial/) tratta i bridge e la prima esecuzione, le porte e le tabelle di verità, gli hazard, i flip-flop, i contatori e il filtraggio a segnali misti. Include schemi elettrici, grafici del solver e materiali scaricabili di accompagnamento.

Usa **Visualizza → Visualizza spiegazione (View → View Explanation)** per le note della lezione. Ogni esempio include i modelli di codice e un’esecuzione salvata. Salva una copia prima di modificare soglie, ritardi, reset o temporizzazione del clock.

## Riferimenti upstream
{: #upstream-reference}

XSPICE estende ngspice con modelli di codice e un sistema di simulazione a eventi coordinato con il solver analogico. È utile per porte, clock, memorizzazione e sistemi misti analogico/digitali. Consulta la [panoramica ufficiale di XSPICE](https://ngspice.sourceforge.io/xspice.html) per l’architettura upstream.

Consulta la [documentazione e il manuale ufficiali di ngspice](https://ngspice.sourceforge.io/docs.html) per la sintassi dei modelli di codice e le porte supportate. [XSPICE HOWTO](https://ngspice.sourceforge.io/xspicehowto.html) tratta lo sviluppo di modelli di codice, mentre [Uso di XSPICE](https://ngspice.sourceforge.io/xspiceusage.html) offre ulteriori esempi e informazioni di contesto. Queste risorse descrivono ngspice nel suo complesso. TinyCAD usa i moduli nativi inclusi; non carica modelli di codice compilati arbitrari forniti dall’utente tramite un allegato al disegno.
