---
layout: default
---
# Generazione di distinte base e file di progetto
{: #generating-parts-lists-and-design-files}

[Controllare prima il circuito](../Checking/). Scegliere il risultato in base alle esigenze del destinatario.

| Destinatario o attività | Cosa produrre |
| --- | --- |
| Ordinare i componenti o stimare i costi | [Generare una distinta base](../Bill-Of-Materials/). Aggiungere i campi fornitore, codice componente e prezzo, quindi salvare il CSV. |
| Trasferire le connessioni a uno strumento per PCB | [Preparare i riferimenti e i package](../PCB-Preparation/), quindi [esportare la netlist](../Generate-Netlist/) nel formato dello strumento di destinazione. |
| Eseguire un simulatore esterno | [Esportare una netlist SPICE ](../SPICE-output/#inspect-and-export-a-spice-netlist) e controllare le dipendenze dei modelli. |
| Descrivere hardware digitale | [Preparare i simboli e generare VHDL](../VHDL-output/). |
| Inserire un circuito in una relazione | [Stampare o esportare in PDF o SVG](../Printing/). |

<aside class="manual-ai-callout" markdown="1">

**Assistente AI · TinyCAD Desktop**

**Cercare componenti e prezzi per la distinta base**

Con la ricerca sul Web abilitata, chiedere all'assistente di trovare i codici dei fornitori e i prezzi unitari. Esaminare i risultati prima di fargli compilare i campi di acquisto.

[Connettere l'assistente AI](../AI-Setup/)
[Assegnare prezzi ai componenti e generare una distinta base](../AI-Tasks/#research-parts-for-a-bill-of-materials)

</aside>

Per controllare quali pin sono collegati durante la modifica, usare la [vista Netlist in tempo reale](../Netlist-Editor/). È anche possibile [eseguire una simulazione in TinyCAD](../Simulation/) senza esportare un file.

Salvare anche il disegno originale. Una distinta base o una netlist esportata non possono ripristinare l'impaginazione dello schema.
