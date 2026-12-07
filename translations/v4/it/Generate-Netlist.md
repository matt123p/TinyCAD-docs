---
layout: default
---
# Genera netlist (Generate Netlist)
{: #generate-netlist}

TinyCAD può generare un file netlist da usare nella progettazione di PCB e in altri strumenti delle fasi successive.

Una netlist è una descrizione testuale di due elementi principali:

- quali istanze di componenti sono presenti nel progetto
- quali pin sono collegati tra loro in ciascuna rete

TinyCAD legge le connessioni elettriche dello schema e scrive queste informazioni nel formato di output scelto.

## A cosa serve una netlist generata
{: #what-a-generated-netlist-is-for}

La netlist generata serve principalmente a trasferire uno schema completato a un altro strumento, in particolare a un programma per la progettazione del layout di un PCB.

Gli usi tipici includono:

- importare il circuito in uno strumento per PCB
- verificare che le connessioni del PCB corrispondano a quelle dello schema
- esaminare i riferimenti dei componenti e i nomi delle reti in formato testo semplice

TinyCAD non realizza il layout del PCB. Esporta i dati delle connessioni affinché possano essere usati da un altro strumento.

## Prima di generare la netlist
{: #before-generating-the-netlist}

L'esportazione della netlist dipende dal fatto che lo schema sia collegato elettricamente nel modo previsto da TinyCAD. È buona norma eseguire prima il [Controllo delle regole di progettazione](../Design-Rules-Check/).

## L'attributo `Package`
{: #the-package-attribute}

Per l'esportazione verso un PCB, molti strumenti di destinazione richiedono che ogni componente abbia un nome di impronta o di package.

In TinyCAD, questo è solitamente memorizzato come attributo del simbolo denominato `Package`.

Quando la netlist viene esportata, TinyCAD scrive tale attributo nell'output, affinché il programma per PCB possa associare il simbolo dello schema all'impronta corretta.

Lo stesso simbolo può usare valori di package diversi in parti diverse di un progetto; controlla quindi l'attributo del componente posizionato, non solo il valore predefinito nella libreria.

## Come generare la netlist
{: #how-to-generate-the-netlist}

1. Apri il progetto da esportare.
2. Scegli **Strumenti → Genera netlist (Generate Netlist)** in Desktop oppure **File → Genera → Genera netlist (Generate Netlist)** nella barra degli strumenti del browser.
3. Scegli il formato di output richiesto dallo strumento di destinazione.
4. Usa **Salva con nome (Save As)** per scegliere il nome del file e la destinazione in Desktop, Workspace o nell'archiviazione cloud connessa. Nella modalità file locale del browser, scegli **Scarica (Download)**.


## Formati nella finestra di dialogo Genera netlist
{: #formats-in-the-generate-netlist-dialog}

La finestra di dialogo offre attualmente i seguenti formati:

- `PADS-PCB`
- `PADS-PCB-WITH-VALUE`
- `Eagle SCR`
- `Protel`
- `gEDA PCB`

## Significato dei formati
{: #what-the-formats-mean}

### PADS-PCB
{: #pads-pcb}

Crea un file netlist in formato PADS.

### PADS-PCB-WITH-VALUE
{: #pads-pcb-with-value}

Crea un file netlist in formato PADS e include anche il valore del componente, se disponibile.

### Eagle SCR
{: #eagle-scr}

Crea un file di script Eagle.

### Protel
{: #protel}

Crea un file netlist in formato Protel.

### gEDA PCB
{: #geda-pcb}

Crea un file netlist per gEDA PCB.

## SPICE e VHDL
{: #spice-and-vhdl}

Le esportazioni SPICE e VHDL sono gestite separatamente dalla finestra di dialogo principale `Generate Netlist`.

Se ti servono, usa:

- `Generate Spice NetList`
- `Create VHDL File`

Questi comandi generano comunque prima i dati della netlist, ma usano esportatori dedicati.

## Nome del file utilizzato
{: #what-file-name-is-used}

TinyCAD usa il nome del disegno corrente e modifica l'estensione del file in base al formato di esportazione.

Esempi:

- `.net`
- `.scr`
- `.cir`
- `.vhdl`


## Cosa controllare dopo l'esportazione
{: #what-to-check-after-export}

Poiché le netlist sono file di testo, è facile esaminarle con un editor di testo.

Controlla almeno i seguenti punti:

- i riferimenti dei componenti sono presenti e univoci
- nel file compaiono i nomi delle reti previsti
- i valori dei package o delle impronte sono presenti dove richiesto
- non mancano componenti o connessioni evidenti

Se il risultato non sembra corretto, di solito la causa è nei dati dello schema, non nella procedura di esportazione.

## Cause comuni di netlist errate
{: #common-causes-of-incorrect-netlists}

- è stata usata una linea di disegno al posto di un filo
- un filo termina vicino a un pin, ma non è effettivamente agganciato a esso
- a un componente manca il riferimento
- manca un attributo `Package` richiesto oppure il suo valore non è coerente
- le etichette che avrebbero dovuto collegarsi non corrispondono esattamente

## Pagine correlate
{: #related-pages}

- [Editor netlist](../Netlist-Editor/)
- [Controllo delle regole di progettazione](../Design-Rules-Check/)
- [Output SPICE](../SPICE-output/)

- Torna a [Avanzate](../Advanced/)
- Torna a [Indice di v4](../CONTENTS/)
