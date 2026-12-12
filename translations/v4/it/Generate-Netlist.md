---
layout: default
---
# Esportare una netlist per PCB
{: #export-a-pcb-netlist}

TinyCAD può generare un file netlist da utilizzare nella progettazione di PCB e in altri strumenti a valle.

Una netlist è una descrizione testuale di due elementi principali:

- quali istanze di componenti sono presenti nel progetto
- quali pin sono collegati tra loro in ciascuna rete

TinyCAD legge le connessioni elettriche dello schema dal disegno e scrive queste informazioni nel formato di output scelto.

## A cosa serve una netlist generata
{: #what-a-generated-netlist-is-for}

La netlist generata viene usata principalmente per trasferire uno schema completato a un altro strumento, in particolare a un programma per la progettazione del PCB.

Gli usi tipici includono:

- importare il circuito in uno strumento per PCB
- verificare che le connessioni del PCB corrispondano allo schema
- esaminare i riferimenti dei componenti e i nomi delle reti in formato testo semplice

TinyCAD non progetta il PCB al posto tuo. Esporta i dati delle connessioni affinché un altro strumento possa utilizzarli.

## Prima di generare la netlist
{: #before-generating-the-netlist}

[Verifica i riferimenti dei componenti, le impronte e le mappature dei pin](../PCB-Preparation/) con lo strumento PCB di destinazione.

L'esportazione della netlist dipende dal fatto che lo schema sia collegato elettricamente nel modo previsto da TinyCAD. È buona norma eseguire prima il [Controllo delle regole di progettazione (Design Rules Check)](../Design-Rules-Check/).

## L'attributo `Package`
{: #the-package-attribute}

Per l'esportazione verso PCB, molti strumenti di destinazione richiedono che ogni componente abbia un nome di impronta o di package.

In TinyCAD questo viene di solito memorizzato come attributo del simbolo denominato `Package`.

Quando la netlist viene esportata, TinyCAD scrive tale attributo nell'output, in modo che il programma per PCB possa associare il simbolo dello schema all'impronta corretta.

Lo stesso simbolo può usare valori di package diversi in parti diverse del progetto, quindi controlla l'attributo sul componente posizionato, non solo il valore predefinito nella libreria.

## Come generare la netlist
{: #how-to-generate-the-netlist}

1. Apri il progetto che vuoi esportare.
2. Scegli **Strumenti (Tools) → Genera netlist (Generate Netlist)** nell'applicazione Desktop oppure **File → Genera (Generate) → Genera netlist (Generate Netlist)** nella barra degli strumenti del browser.
3. Scegli il formato di output richiesto dallo strumento di destinazione.
4. Usa **Salva con nome (Save As)** per scegliere il nome del file e la destinazione nell'applicazione Desktop, nell'area di lavoro o nell'archiviazione cloud connessa. Nella modalità file locale del browser, scegli **Scarica (Download)**.

## Formati nella finestra di dialogo Genera netlist
{: #formats-in-the-generate-netlist-dialog}

La finestra di dialogo offre attualmente questi formati:

- `PADS-PCB`
- `PADS-PCB-WITH-VALUE`
- `Eagle SCR`
- `Protel`
- `gEDA PCB`

## Significato dei formati
{: #what-the-formats-mean}

### PADS-PCB
{: #pads-pcb}

Crea un file netlist in stile PADS.

### PADS-PCB-WITH-VALUE
{: #pads-pcb-with-value}

Crea un file netlist in stile PADS e include anche il valore del componente, se disponibile.

### Eagle SCR
{: #eagle-scr}

Crea un file di script Eagle.

### Protel
{: #protel}

Crea un file netlist in stile Protel.

### gEDA PCB
{: #geda-pcb}

Crea un file netlist per gEDA PCB.

## SPICE e VHDL
{: #spice-and-vhdl}

Le esportazioni SPICE e VHDL vengono gestite separatamente dalla finestra di dialogo principale `Generate Netlist`.

Se ti servono, usa:

- [Genera netlist Spice (Generate Spice NetList)](../SPICE-output/#inspect-and-export-a-spice-netlist)
- [Crea file VHDL (Create VHDL File)](../VHDL-output/)

Questi comandi generano comunque prima i dati della rete, ma usano esportatori dedicati.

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

Poiché le netlist sono file di testo, è facile esaminarle in un editor di testo.

Controlla almeno questi punti:

- i riferimenti dei componenti sono presenti e univoci
- nel file compaiono i nomi delle reti previsti
- i valori di package o impronta sono presenti dove richiesto
- non mancano componenti o connessioni evidenti

Se il risultato non è corretto, di solito la causa si trova nei dati dello schema, non nella procedura di esportazione.

## Cause comuni di netlist errate
{: #common-causes-of-incorrect-netlists}

- è stata usata una linea di disegno invece di un filo
- un filo termina vicino a un pin, ma non è effettivamente agganciato a esso
- a un componente manca un riferimento
- manca un attributo `Package` richiesto, oppure il suo valore è incoerente
- le etichette che avrebbero dovuto collegarsi non corrispondono esattamente

## Pagine correlate
{: #related-pages}

- [Editor di netlist (Netlist Editor)](../Netlist-Editor/)
- [Controllo delle regole di progettazione (Design Rules Check)](../Design-Rules-Check/)
- [Output SPICE (SPICE output)](../SPICE-output/)
