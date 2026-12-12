---
layout: default
---
# Creare componenti multi-unità
{: #create-multi-part-components}

## Simboli multi-unità (unità per contenitore)
{: #multi-part-symbols-parts-per-package}

TinyCAD supporta dispositivi con più unità logiche in un unico contenitore (ad
esempio, porte quadruple).

Si utilizzano due stili di simboli multi-unità:

1. Simboli multi-unità **omogenei**:
	 - le unità condividono lo stesso contorno,
	 - differiscono solitamente solo per i numeri dei pin.
2. Simboli multi-unità **eterogenei**:
	 - le unità possono avere contorni diversi,
	 - le unità possono anche avere gruppi di pin o funzioni differenti.

Usate lo stile omogeneo quando le unità sono intercambiabili; usate quello eterogeneo quando ogni unità
ha una funzione distinta.

### Flusso di lavoro per le unità multiple
{: #multi-part-workflow}

1. Decidete innanzitutto se usare unità omogenee o eterogenee.
2. Impostate il numero di unità per contenitore.

Per le unità omogenee:
- La prima unità definisce la forma del simbolo e la disposizione dei pin

Per le unità eterogenee:
- È possibile disegnare una forma diversa per ogni unità

## Verificare il contenitore
{: #check-the-package}

Per una porta quadrupla, disegnate una porta e usate la tabella del produttore per assegnare i numeri degli ingressi e delle uscite per ciascuna delle quattro unità. Verificate i [pin di alimentazione](../Symbol-pins/#power-and-hidden-pins) rispetto allo stesso schema del contenitore.

<details markdown="1">
<summary>Confrontare due porte in un contenitore a 14 pin</summary>

Selezionate **Unità A (Part A)**. La prima porta usa i pin 1 e 2 per gli ingressi e il pin 3 per l'uscita.

![Unità A di una porta NAND quadrupla con i pin 1, 2 e 3 e i pin di alimentazione condivisi 7 e 14](/v4/Images/tasks/unit-a.png)

Selezionate **Unità B (Part B)**. La seconda porta usa i pin 4 e 5 per gli ingressi e il pin 6 per l'uscita. Entrambe le porte appartengono allo stesso dispositivo.

![Unità B selezionata nello stesso componente di libreria, con i numeri di pin 4, 5 e 6](/v4/Images/tasks/unit-b.png)

</details>

Salvate la libreria. Inserite le unità in un disegno di prova, [verificate i riferimenti](../Annotate-Symbols/) e controllate i numeri dei pin nella [netlist](../Netlist-Editor/). Verificate che l'[elenco componenti](../Bill-Of-Materials/) conteggi correttamente il contenitore fisico.
