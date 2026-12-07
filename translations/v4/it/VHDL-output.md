---
layout: default
---
# Output VHDL
{: #vhdl-output}

TinyCAD utilizza la connettività dello schema, le definizioni dei pin dei simboli e i simboli orientati a VHDL per generare una descrizione VHDL del progetto.

L'esportazione VHDL è disponibile in TinyCAD Desktop e TinyCAD Web. Desktop, Workspace e l'archiviazione cloud connessa consentono di scegliere dove salvare il file. La modalità browser con file locali lo scarica.

## A cosa serve VHDL
{: #what-vhdl-is-used-for}

VHDL è l'acronimo di Very High Speed Integrated Circuit Hardware Description Language. Si usa per descrivere hardware digitale, come porte logiche, contatori, macchine a stati, bus e blocchi riutilizzabili di dimensioni maggiori.

VHDL è comunemente usato per:

- simulare la logica digitale prima di costruire l'hardware
- descrivere blocchi di progetto riutilizzabili con ingressi e uscite definiti
- realizzare progetti gerarchici FPGA o ASIC a partire da moduli più piccoli
- trasferire un progetto agli strumenti successivi di sintesi o verifica

In pratica, un progetto VHDL definisce di solito:

- un'**entità**: le porte esterne del blocco
- un'**architettura**: la logica o la struttura interna

Il supporto VHDL di TinyCAD è particolarmente utile quando si desidera rappresentare la struttura di un progetto digitale come schema ed esportarla in formato VHDL.

## Preparazione dello schema
{: #preparing-the-schematic}

Per generare un output VHDL, realizzare lo schema usando simboli della libreria VHDL. Questi simboli sono progettati affinché TinyCAD possa riconoscere quali pin sono ingressi, uscite e connessioni denominate.

È possibile trovare simboli orientati a VHDL anche su [tinycad.net](https://www.tinycad.net/Search?key=%23vhdl).

Usare i simboli come qualsiasi altro simbolo di TinyCAD, prestando però particolare attenzione alla denominazione:

- Per gli ingressi e le uscite di livello superiore, usare i simboli della libreria VHDL e assegnare a ciascuno il nome di segnale richiesto.
- Assegnare ai fili interni nomi coerenti ovunque debba essere collegato lo stesso segnale.
- I nomi, le direzioni e i numeri dei pin dei simboli personalizzati devono essere corretti.

TinyCAD assegna automaticamente un nome ai fili collegati, ma le etichette esplicite restano il modo più chiaro per controllare i nomi dei segnali esportati.

## Come TinyCAD abbina i simboli a VHDL
{: #how-tinycad-pairs-symbols-with-vhdl}

TinyCAD può essere usato per la progettazione gerarchica orientata a VHDL senza ricorrere alla funzione di TinyCAD per gli schemi gerarchici in più file.

Il flusso di lavoro previsto è il seguente:

1. Creare o raccogliere i file VHDL che definiscono il comportamento dei blocchi riutilizzabili.
2. Creare simboli TinyCAD corrispondenti per questi blocchi in una libreria di progetto.
3. Assegnare a ciascun simbolo lo stesso nome del corrispondente file VHDL o unità di progetto.
4. Verificare che ogni pin del simbolo abbia il nome, la direzione e un numero di pin univoco corretti.

Ogni volta che si inserisce nello schema uno di questi simboli, TinyCAD può abbinarne l'istanza al blocco VHDL con lo stesso nome.

Questo consente di realizzare progetti di grandi dimensioni a partire da moduli più piccoli definiti in VHDL, rappresentando comunque la struttura di livello superiore come schema.

## Uso dei bus
{: #working-with-buses}

Per l'output VHDL, non usare la funzione di disegno BUS di TinyCAD per definire logicamente il bus. Definire invece i bus assegnando direttamente nomi ai fili.

Esempi:

- `A(7:0)` definisce un bus a 8 bit denominato `A`
- `A(3)` si riferisce a un bit di quel bus
- `A(7:4)` si riferisce a una porzione di quel bus

Usare lo stesso stile di denominazione nei simboli di ingresso e di uscita quando rappresentano bus.

Per intervalli di bus della forma `A(i:j)`, mantenere `i` maggiore di `j`.

È comunque possibile disegnare una giunzione di bus per maggiore chiarezza, ma nell'esportazione VHDL è importante assegnare nomi ai fili, non l'aspetto grafico del bus.

## Generazione del file VHDL
{: #generating-the-vhdl-file}

Quando lo schema è pronto, scegliere **Strumenti → Crea file VHDL (Create VHDL file)** in Desktop oppure **File → Genera → Crea file VHDL (Create VHDL file)** nella barra degli strumenti del browser. Eseguire prima il [Controllo delle regole di progettazione (Design Rules Check)](../Design-Rules-Check/) per individuare eventuali problemi di cablaggio o dei simboli prima di generare l'output.

## Lista di controllo pratica
{: #practical-checklist}

Prima di esportare, verificare quanto segue:

- gli ingressi e le uscite di livello superiore hanno esattamente i nomi desiderati in VHDL
- i simboli personalizzati hanno le direzioni dei pin corrette
- i numeri dei pin sono univoci in ogni simbolo
- le reti condivise che devono essere collegate hanno davvero lo stesso nome
- i bus sono denominati con intervalli nello stile VHDL, ad esempio `DATA(15:0)`

Se il VHDL generato non corrisponde a quanto previsto, la causa è solitamente una definizione dei pin errata, un nome di filo mancante o una denominazione incoerente dei bus.

## Progetti di esempio
{: #example-designs}

Il codice sorgente di TinyCAD include un piccolo esempio VHDL basato su un progetto di processore a 4 bit. Esaminare questi file è un modo utile per comprendere la denominazione prevista dei simboli e la struttura del progetto.

L'esempio è disponibile nella [cartella del repository degli esempi VHDL di TinyCAD](https://github.com/matt123p/TinyCAD/tree/master/examples/vhdl).

- Torna a [Avanzate](../Advanced/)
- Torna a [contenuti della v4](../CONTENTS/)
