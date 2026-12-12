---
layout: default
---
# Preparare un disegno per il layout PCB
{: #prepare-a-drawing-for-pcb-layout}

Chiedere quale formato di netlist e quali nomi di footprint si aspetta il programma PCB di destinazione. TinyCAD esporta i dati dei componenti e delle connessioni. Il posizionamento dei componenti e il tracciamento delle piste si eseguono nel programma PCB.

## Controllare lo schema
{: #check-the-schematic}

1. Salvare il disegno. In un [progetto gerarchico](../Hierarchical-Designs/), aprire il progetto principale e risolvere eventuali riferimenti mancanti ai fogli figli.
2. [Assegnare i riferimenti](../Annotate-Symbols/). Controllare che non siano presenti punti interrogativi o identificativi duplicati tra i fogli. Quando si modifica un progetto, mantenere stabili i riferimenti dei componenti già presenti sulla scheda.
3. [Selezionare ciascun componente posizionato](../Component-properties/) e verificare che il suo campo **Package** corrisponda alla libreria di footprint di destinazione. Confrontare i numeri dei pin fisici con i pad del footprint, inclusi i pin di alimentazione nascosti e le unità multiple.
4. [Esaminare le reti](../Netlist-Editor/). Tracciare le alimentazioni, i connettori e i segnali che attraversano i confini dei fogli. In Desktop, [eseguire il controllo delle regole di progettazione (Design Rules Check)](../Design-Rules-Check/) e verificare ogni risultato.
5. [Generare la netlist PCB](../Generate-Netlist/). Selezionare un formato supportato e accettato dal programma di destinazione.

## Verificare il trasferimento
{: #verify-the-transfer}

Aprire il file esportato in un editor di testo. Scegliere un segnale noto e confrontare le coppie componente-pin con quelle di TinyCAD. Nell’esempio del partitore, **OUT** deve collegare **R1.2** e **R2.1**.

<details markdown="1">
<summary>Confrontare un resistore posizionato con la sua esportazione PADS-PCB</summary>

Selezionare R1. In questo esempio, il campo **Package** contiene `R_0805_2012Metric`. Usare il nome del footprint richiesto dalla propria libreria PCB.

![R1 selezionato nello schema con Package impostato su R_0805_2012Metric](/v4/Images/tasks/package.png)

Trovare R1 nella sezione `*PART*` del file esportato. Il nome associato dovrebbe corrispondere esattamente al campo Package.

![L’esportazione PADS-PCB associa R1 a R_0805_2012Metric](/v4/Images/tasks/pads.png)

</details>

Dopo l’importazione, controllare i footprint mancanti e i pad non associati. Confrontare i componenti fisici con la [distinta dei materiali](../Bill-Of-Materials/). Se manca una connessione, [correggerla nel disegno](../Connection-problems/) e rigenerare il file, così le esportazioni successive manterranno la correzione.
