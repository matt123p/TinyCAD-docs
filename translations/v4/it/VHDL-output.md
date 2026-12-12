---
layout: default
---
# Generare VHDL
{: #generate-vhdl}

TinyCAD usa la connettività dello schema, le definizioni dei pin dei simboli e i simboli orientati a VHDL per generare una descrizione VHDL del progetto.

L'esportazione VHDL è disponibile in Desktop e TinyCAD Web. Desktop, Workspace e l'archiviazione cloud connessa consentono di scegliere dove salvare il file. La modalità con file locali del browser lo scarica.

## A cosa serve VHDL
{: #what-vhdl-is-used-for}

VHDL è l'acronimo di Very High Speed Integrated Circuit Hardware Description Language. Si usa per descrivere hardware digitale, come porte logiche, contatori, macchine a stati, bus e blocchi riutilizzabili più grandi.

VHDL è comunemente usato per:

- simulare la logica digitale prima di realizzare l'hardware
- descrivere blocchi di progetto riutilizzabili con ingressi e uscite definiti
- realizzare progetti FPGA o ASIC gerarchici a partire da moduli più piccoli
- trasferire un progetto a strumenti di sintesi o verifica nelle fasi successive

In pratica, un progetto VHDL definisce di solito:

- un'**entity**: le porte esterne del blocco
- un'**architecture**: la logica o la struttura interna

Il supporto VHDL di TinyCAD è particolarmente utile quando si vuole rappresentare la struttura di un progetto digitale come schema ed esportarla in formato VHDL.

## Preparare lo schema
{: #preparing-the-schematic}

Per creare un output VHDL, realizzare lo schema con simboli della libreria VHDL. Questi simboli sono progettati affinché TinyCAD possa riconoscere quali pin sono ingressi, uscite e connessioni denominate.

È possibile trovare simboli orientati a VHDL anche su [tinycad.net](https://www.tinycad.net/Search?key=%23vhdl).

Usare i simboli come qualsiasi altro simbolo TinyCAD, prestando però particolare attenzione alle denominazioni:

- Per gli ingressi e le uscite di livello superiore, usare i simboli della libreria VHDL e assegnare a ciascuno il nome di segnale richiesto.
- I fili interni devono avere denominazioni coerenti ovunque sia necessario connettere lo stesso segnale.
- I nomi, le direzioni e i numeri dei pin dei simboli personalizzati devono essere corretti.

TinyCAD assegna automaticamente un nome ai fili connessi, ma le etichette esplicite restano il modo più chiaro per controllare i nomi dei segnali esportati.

## Come TinyCAD abbina i simboli a VHDL
{: #how-tinycad-pairs-symbols-with-vhdl}

È possibile usare TinyCAD per progettare in modo gerarchico con VHDL senza ricorrere alla funzionalità di TinyCAD per schemi gerarchici su più file.

Il flusso di lavoro previsto è il seguente:

1. Creare o raccogliere i file VHDL che definiscono il comportamento dei blocchi riutilizzabili.
2. Creare nella libreria del progetto i simboli TinyCAD corrispondenti a tali blocchi.
3. Assegnare a ogni simbolo lo stesso nome del file VHDL o dell'unità di progetto corrispondente.
4. Verificare che ogni pin del simbolo abbia il nome, la direzione e un numero di pin univoco corretti.

Ogni volta che si inserisce nello schema uno di questi simboli, TinyCAD può abbinarne l'istanza al blocco VHDL con lo stesso nome.

Questo consente di realizzare agevolmente progetti più grandi a partire da moduli più piccoli definiti in VHDL, disegnando comunque la struttura di livello superiore come schema.

## Lavorare con i bus
{: #working-with-buses}

Per l'output VHDL, non usare la funzionalità di disegno BUS di TinyCAD per definire logicamente il bus. Definire invece i bus assegnando direttamente un nome ai fili.

Esempi:

- `A(7:0)` definisce un bus a 8 bit denominato `A`
- `A(3)` fa riferimento a un bit del bus
- `A(7:4)` fa riferimento a una porzione del bus

Usare lo stesso stile di denominazione per i simboli di ingresso e di uscita quando rappresentano bus.

Per gli intervalli di bus nella forma `A(i:j)`, mantenere `i` maggiore di `j`.

È comunque possibile disegnare una giunzione del bus per maggiore chiarezza, ma per l'esportazione VHDL è importante assegnare un nome ai fili, non la rappresentazione grafica del bus.

## Generare il file VHDL
{: #generating-the-vhdl-file}

Quando lo schema è pronto, scegliere **Strumenti (Tools) → Crea file VHDL (Create VHDL file)** in Desktop oppure **File → Genera (Generate) → Crea file VHDL (Create VHDL file)** nella barra degli strumenti del browser. Eseguire prima il [Controllo delle regole di progettazione (Design Rules Check)](../Design-Rules-Check/) per individuare eventuali problemi di cablaggio o dei simboli prima di generare l'output.

## Lista di controllo pratica
{: #practical-checklist}

Prima di esportare, verificare quanto segue:

- gli ingressi e le uscite di livello superiore hanno esattamente i nomi desiderati in VHDL
- i simboli personalizzati hanno le direzioni dei pin corrette
- i numeri dei pin sono univoci per ogni simbolo
- le reti che devono essere connesse condividono effettivamente lo stesso nome
- i bus sono denominati con intervalli in stile VHDL, come `DATA(15:0)`

Se il VHDL generato non corrisponde a quanto previsto, la causa è in genere una definizione errata dei pin, un nome mancante per un filo o una denominazione incoerente dei bus.

## Progetti di esempio
{: #example-designs}

L'albero dei sorgenti di TinyCAD include un piccolo esempio VHDL basato su un progetto di processore a 4 bit. Esaminare quei file è un modo utile per comprendere la denominazione prevista per i simboli e la struttura del progetto.

L'esempio è disponibile nella [cartella del repository degli esempi VHDL di TinyCAD](https://github.com/matt123p/TinyCAD/tree/master/examples/vhdl).
