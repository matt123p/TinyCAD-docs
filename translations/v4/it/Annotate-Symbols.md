---
layout: default
---
# Numerazione dei componenti
{: #number-components}
{: #number-components-automatically-with-annotate-symbols}

Due resistori possono essere entrambi da **1 kΩ**. I loro riferimenti, come **R1** e **R2**, permettono di distinguerli nel disegno, nell'elenco dei componenti e nella netlist. **R?** indica che al resistore deve ancora essere assegnato un numero.

Usa **Annota simboli** (Annota simboli) per [completare i numeri mancanti](#fill-in-missing-numbers) in un disegno oppure [usare il pennello dei riferimenti](#use-the-reference-painter) per scegliere personalmente l'ordine.

TinyCAD numera i componenti dall'alto verso il basso in ogni foglio. Quando i centri dei simboli sono allineati, procede da sinistra a destra. Ogni prefisso ha una propria sequenza, quindi R1 e R2 possono trovarsi ai lati opposti di C1.

## Completare i numeri mancanti
{: #fill-in-missing-numbers}

1. Salva una copia se il disegno contiene già un elenco dei componenti o un layout PCB.
2. In TinyCAD Desktop, scegli **Tools → Annotate Symbols**. Nel browser, scegli **File → Annotate Symbols**.
3. Scegli **Aggiungi riferimenti** e **Riferimenti non numerati**. Lascia **Valore iniziale** su **0** per continuare dal numero più alto esistente per ogni prefisso.
4. Scegli **Tutti i fogli** per tenere conto dei numeri in tutto il disegno. **Questo foglio** controlla solo il foglio attivo, quindi può riutilizzare numeri presenti in altri fogli.
5. Seleziona **OK**. Controlla che i punti interrogativi siano scomparsi e che i riferimenti esistenti siano rimasti invariati.

![Annotate Symbols con Add References, Start value 0, Unnumbered references e All Sheets selezionati](/v4/Images/tasks/number-dialog.png)

<details markdown="1">
<summary>Scopri come TinyCAD numera tre resistori</summary>

Il primo resistore ha già un riferimento. Gli altri due mostrano ancora **R?**.

![Tre resistori contrassegnati R1, R? e R?](/v4/Images/tasks/number-before.png)

**Riferimenti non numerati** mantiene **R1** e assegna **R2** e **R3** agli altri due.

![Gli stessi tre resistori contrassegnati R1, R2 e R3](/v4/Images/tasks/number-after.png)

</details>

## Usare il pennello dei riferimenti
{: #use-the-reference-painter}

Usa il pennello quando la numerazione deve seguire un percorso nel circuito. Ad esempio, puoi numerare i componenti dall'ingresso all'uscita anche se li hai inseriti in un ordine diverso.

1. Apri **Annota simboli** da **Tools** in Desktop o da **File** nel browser.
2. Imposta **Valore iniziale** sul numero più basso che vuoi usare. Lascialo su **0** per iniziare la numerazione da 1.
3. Seleziona **Assegna riferimenti con un clic**. Il cursore diventa un mirino.
4. Fai **clic con il pulsante sinistro** su ogni simbolo nell'ordine desiderato. TinyCAD assegna subito un numero, anche se il simbolo ne ha già uno. Fai **clic con il pulsante destro** su un simbolo per cancellarne il numero, ad esempio da **R10** a **R?**.
5. Premi <kbd>Esc</kbd> oppure seleziona **Termina assegnazione riferimenti** sulla barra degli strumenti. Usa **Undo** o **Redo** per annullare o ripetere una modifica alla volta.

Il pennello controlla solo il **foglio corrente**. Per ogni prefisso, esamina gli altri simboli e prosegue dal numero più alto, usando il valore iniziale come limite minimo. Se servono riferimenti univoci in tutti i fogli, verifica la presenza di duplicati prima dell'esportazione.

In questo esempio, il valore iniziale è **10**. Fai clic per primo sul resistore a destra per assegnargli **R10**, poi su quello centrale per assegnargli **R11**. Il resistore a sinistra mantiene **R1**.

![Pennello dei riferimenti attivo con R1 a sinistra, R11 al centro e R10 a destra](/v4/Images/tasks/reference-painter.png)

Per i [dispositivi composti da più parti](../Multi-part-symbols/), le unità intercambiabili dello stesso dispositivo possono condividere il numero di package. Il pennello assegna l'unità disponibile successiva nell'ultimo package prima di crearne un altro. Le parti con sagome diverse mantengono l'unità selezionata.

## Modificare i numeri esistenti
{: #change-existing-numbers}

Per modificare più riferimenti contemporaneamente, apri **Annota simboli**, scegli l'azione e l'ambito, quindi seleziona **OK**.

| Obiettivo | Scelta |
| --- | --- |
| Rinumerare tutti i componenti nell'ambito selezionato | Scegli **Aggiungi riferimenti** e **Tutti i riferimenti**. I numeri esistenti possono cambiare. |
| Rinumerare una famiglia | Scegli **Aggiungi riferimenti** e **Riferimenti corrispondenti**. Inserisci un prefisso, ad esempio **R?**. Verifica la presenza di altri prefissi che iniziano anch'essi con R. |
| Iniziare da un numero specifico | Inserisci un **Valore iniziale**, ad esempio **101**. Controlla che non vi siano conflitti con i numeri da mantenere. |
| Cancellare la numerazione | Scegli **Rimuovi riferimenti** e verifica l'ambito prima di confermare. Un riferimento come **R12** torna a **R?**. |

Per assegnare un numero specifico, [modifica il campo Ref del componente](../Component-properties/).

Dopo aver rinumerato, [controlla le reti](../Netlist-Editor/) e rigenera gli [elenchi dei componenti e i file di progetto interessati](../Advanced/). Prima di consegnare il progetto, confronta i riferimenti con quelli di qualsiasi scheda esistente.
