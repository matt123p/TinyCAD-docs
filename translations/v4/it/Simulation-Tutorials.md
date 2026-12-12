---
layout: default
title: Simulation tutorial downloads and resources
---
# Download e risorse del tutorial
{: #tutorial-downloads-and-resources}

Usa questa pagina per trovare una registrazione o un disegno specifico e il relativo testo SPICE. Per seguire le lezioni in ordine, [scegli un corso](../Tutorial-Start-Here/) e segui l'elenco dei capitoli [SPICE](../SPICE-Tutorial/) o [XSPICE](../XSPICE-Tutorial/).

Tutti questi esempi sono inclusi nel pacchetto. Usa **Apri esempio (Open Example)** nel browser oppure **File → Apri esempio (Open Example)** nell'applicazione desktop, scegli il corso e il disegno, quindi seleziona **Apri disegno (Open Drawing)**. Usa **Salva con nome (Save As)** per conservare le modifiche.

- [Video dimostrativi](#video-walkthroughs)
- [Disegni analogici e netlist](#analogue-drawing-downloads)
- [Disegni digitali e netlist](#xspice-drawing-downloads)

## Video dimostrativi
{: #video-walkthroughs}

Cinque brevi video mostrano le operazioni per le quali è particolarmente utile vedere i controlli.
I video utilizzano TinyCAD nel browser con ngspice incluso. Riproducili nel
lettore incorporato della lezione oppure usa questi collegamenti in un visualizzatore Markdown:

| Lezione | Dimostrazione |
| --- | --- |
| 1 | [Aprire, eseguire e modificare un partitore](/v4/videos/simulation-tutorials/spice/first-run.mp4) |
| 3 | [Impostazioni della sorgente e anteprima della forma d'onda](/v4/videos/simulation-tutorials/spice/source-settings.mp4) |
| 4 | [Carica RC, passo temporale e costante di tempo](/v4/videos/simulation-tutorials/spice/rc-transient.mp4) |
| 5 | [Modulo CA, dB, fase e frequenza di taglio](/v4/videos/simulation-tutorials/spice/ac-response.mp4) |
| 6 | [Misurare l'ondulazione a regime del raddrizzatore](/v4/videos/simulation-tutorials/spice/rectifier-ripple.mp4) |

I video integrano le istruzioni scritte e le figure. Consulta il testo del capitolo
per le equazioni, le ipotesi e i valori previsti. I menu della versione desktop differiscono da quelli del browser; lì usa File → Apri esempio (Open Example).

## Esempi digitali
{: #digital-examples}
{: #xspice-and-digital-simulation}

Gli esempi XSPICE richiedono il motore nativo di TinyCAD Desktop. I normali esempi SPICE
usano modelli analogici, ma la verifica numerica di questo pacchetto è stata
effettuata con ngspice 47 nativo incluso. Un'esecuzione nativa riuscita non
significa che siano state verificate tutte le combinazioni di browser e versione.

Le figure dei circuiti sono generate da disegni TinyCAD riaperti. Le figure dei risultati
sono grafici di dati effettivi del risolutore, non forme d'onda previste disegnate a mano. Le didascalie
identificano separatamente le schermate dell'applicazione. Piccole differenze numeriche rispetto ai valori
stampati sono normali quando cambiano il modello, la temperatura, il passo temporale o la versione del motore.

## Riferimenti del manuale
{: #manual-reference}

Per informazioni aggiornate sui controlli, i modelli, le impostazioni di analisi, i grafici e la risoluzione dei problemi, consulta [Simulazione](/v4/Simulation/) e [Esempi inclusi](/v4/Bundled-Examples/). Nella versione desktop, usa **File → Apri esempio (Open Example)** e **Visualizza → Visualizza spiegazione (View Explanation)**.

## Download dei disegni analogici
{: #analogue-drawing-downloads}

Usa il browser degli esempi inclusi oppure scarica un disegno qui e aprilo in TinyCAD. I netlist sono forniti separatamente come testo.

| Esempio | Disegno | Netlist |
| --- | --- | --- |
| amp-ac | [Disegno TinyCAD](/v4/examples/simulation-tutorials/spice/amp-ac.dzn) | [Testo SPICE](/v4/examples/simulation-tutorials/spice/amp-ac.cir) |
| amp-bias | [Disegno TinyCAD](/v4/examples/simulation-tutorials/spice/amp-bias.dzn) | [Testo SPICE](/v4/examples/simulation-tutorials/spice/amp-bias.cir) |
| amp-clipping | [Disegno TinyCAD](/v4/examples/simulation-tutorials/spice/amp-clipping.dzn) | [Testo SPICE](/v4/examples/simulation-tutorials/spice/amp-clipping.cir) |
| amp-small-signal | [Disegno TinyCAD](/v4/examples/simulation-tutorials/spice/amp-small-signal.dzn) | [Testo SPICE](/v4/examples/simulation-tutorials/spice/amp-small-signal.cir) |
| controlled-source | [Disegno TinyCAD](/v4/examples/simulation-tutorials/spice/controlled-source.dzn) | [Testo SPICE](/v4/examples/simulation-tutorials/spice/controlled-source.cir) |
| dc-sweep | [Disegno TinyCAD](/v4/examples/simulation-tutorials/spice/dc-sweep.dzn) | [Testo SPICE](/v4/examples/simulation-tutorials/spice/dc-sweep.cir) |
| divider | [Disegno TinyCAD](/v4/examples/simulation-tutorials/spice/divider.dzn) | [Testo SPICE](/v4/examples/simulation-tutorials/spice/divider.cir) |
| rc-ac | [Disegno TinyCAD](/v4/examples/simulation-tutorials/spice/rc-ac.dzn) | [Testo SPICE](/v4/examples/simulation-tutorials/spice/rc-ac.cir) |
| rc-noise | [Disegno TinyCAD](/v4/examples/simulation-tutorials/spice/rc-noise.dzn) | [Testo SPICE](/v4/examples/simulation-tutorials/spice/rc-noise.cir) |
| rc-pz | [Disegno TinyCAD](/v4/examples/simulation-tutorials/spice/rc-pz.dzn) | [Testo SPICE](/v4/examples/simulation-tutorials/spice/rc-pz.cir) |
| rc-step | [Disegno TinyCAD](/v4/examples/simulation-tutorials/spice/rc-step.dzn) | [Testo SPICE](/v4/examples/simulation-tutorials/spice/rc-step.cir) |
| rc-tf | [Disegno TinyCAD](/v4/examples/simulation-tutorials/spice/rc-tf.dzn) | [Testo SPICE](/v4/examples/simulation-tutorials/spice/rc-tf.cir) |
| rectifier | [Disegno TinyCAD](/v4/examples/simulation-tutorials/spice/rectifier.dzn) | [Testo SPICE](/v4/examples/simulation-tutorials/spice/rectifier.cir) |
| source-current | [Disegno TinyCAD](/v4/examples/simulation-tutorials/spice/source-current.dzn) | [Testo SPICE](/v4/examples/simulation-tutorials/spice/source-current.cir) |
| source-dc | [Disegno TinyCAD](/v4/examples/simulation-tutorials/spice/source-dc.dzn) | [Testo SPICE](/v4/examples/simulation-tutorials/spice/source-dc.cir) |
| source-exponential | [Disegno TinyCAD](/v4/examples/simulation-tutorials/spice/source-exponential.dzn) | [Testo SPICE](/v4/examples/simulation-tutorials/spice/source-exponential.cir) |
| source-fm | [Disegno TinyCAD](/v4/examples/simulation-tutorials/spice/source-fm.dzn) | [Testo SPICE](/v4/examples/simulation-tutorials/spice/source-fm.cir) |
| source-pulse | [Disegno TinyCAD](/v4/examples/simulation-tutorials/spice/source-pulse.dzn) | [Testo SPICE](/v4/examples/simulation-tutorials/spice/source-pulse.cir) |
| source-pwl | [Disegno TinyCAD](/v4/examples/simulation-tutorials/spice/source-pwl.dzn) | [Testo SPICE](/v4/examples/simulation-tutorials/spice/source-pwl.cir) |
| source-sine | [Disegno TinyCAD](/v4/examples/simulation-tutorials/spice/source-sine.dzn) | [Testo SPICE](/v4/examples/simulation-tutorials/spice/source-sine.cir) |
| source-triangle | [Disegno TinyCAD](/v4/examples/simulation-tutorials/spice/source-triangle.dzn) | [Testo SPICE](/v4/examples/simulation-tutorials/spice/source-triangle.cir) |

## Download dei disegni XSPICE
{: #xspice-drawing-downloads}

Usa il browser degli esempi inclusi oppure scarica un disegno qui e aprilo in TinyCAD. I netlist sono forniti separatamente come testo.

| Esempio | Disegno | Netlist |
| --- | --- | --- |
| logic-buffer | [Disegno TinyCAD](/v4/examples/simulation-tutorials/xspice/logic-buffer.dzn) | [Testo SPICE](/v4/examples/simulation-tutorials/xspice/logic-buffer.cir) |
| logic-counter | [Disegno TinyCAD](/v4/examples/simulation-tutorials/xspice/logic-counter.dzn) | [Testo SPICE](/v4/examples/simulation-tutorials/xspice/logic-counter.cir) |
| logic-dff | [Disegno TinyCAD](/v4/examples/simulation-tutorials/xspice/logic-dff.dzn) | [Testo SPICE](/v4/examples/simulation-tutorials/xspice/logic-dff.cir) |
| logic-filter | [Disegno TinyCAD](/v4/examples/simulation-tutorials/xspice/logic-filter.dzn) | [Testo SPICE](/v4/examples/simulation-tutorials/xspice/logic-filter.cir) |
| logic-hazard | [Disegno TinyCAD](/v4/examples/simulation-tutorials/xspice/logic-hazard.dzn) | [Testo SPICE](/v4/examples/simulation-tutorials/xspice/logic-hazard.cir) |
| logic-nand | [Disegno TinyCAD](/v4/examples/simulation-tutorials/xspice/logic-nand.dzn) | [Testo SPICE](/v4/examples/simulation-tutorials/xspice/logic-nand.cir) |
| logic-unknown | [Disegno TinyCAD](/v4/examples/simulation-tutorials/xspice/logic-unknown.dzn) | [Testo SPICE](/v4/examples/simulation-tutorials/xspice/logic-unknown.cir) |
