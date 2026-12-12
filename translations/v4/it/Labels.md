---
layout: default
---
# Collegare i segnali con le etichette
{: #connect-signals-with-labels}

Le etichette sono nomi di rete elettricamente attivi. Tutti i fili con lo stesso nome di etichetta
sono considerati collegati, anche quando non è disegnato alcun filo fisico tra loro.

Usare le etichette per:

- collegare punti molto distanti sullo stesso foglio,
- ridurre il disordine visivo negli schemi densi,
- collegare reti tra fogli dello stesso disegno,
- collegare i pin dei simboli gerarchici alle reti interne.

## Funzionamento delle etichette
{: #how-labels-work}

- Un'etichetta si collega al filo sottostante.
- La connettività si basa sul **testo dell'etichetta**, non sulla posizione.
- La **forma** dell'etichetta è solo uno stile visivo e non modifica la connettività,
	la generazione della netlist o il comportamento del DRC.
- Usare lo stesso nome ovunque si intenda rappresentare un'unica rete elettrica.

## Linee guida per i nomi delle etichette
{: #label-naming-guidelines}

- Usare nomi di rete chiari, ad esempio `RESET`, `SCL`, `+5V`, `ADC_IN0`.
- Mantenere una nomenclatura coerente in tutto il progetto.
- Evitare variazioni involontarie (`GND` rispetto a `GN D`, `CLK` rispetto a `Clk`), perché creano reti diverse.
- Se i nomi includono numeri, il posizionamento ripetuto può incrementare/decrementare i suffissi numerici usando le opzioni del nome Repeat Direction.

## Forme delle etichette e relativi usi
{: #label-shapes-and-why-to-use-them}

TinyCAD offre diverse forme di etichetta nelle opzioni dello strumento Etichetta (Label). Scegliere la forma
in base alla leggibilità e allo stile di disegno; tutte le forme sono elettricamente equivalenti.

Motivi tipici per usare forme diverse:

- distinguere le reti riutilizzate frequentemente dalle reti locali usate una sola volta,
- mettere in evidenza visivamente i collegamenti fuori foglio o tra blocchi,
- indicare la direzione o lo scopo del segnale ai lettori,
- rispettare lo stile degli schemi del proprio team o della propria azienda.

Regola pratica: scegliere un numero ridotto di forme e usarle in modo coerente, così che i lettori
possano esaminare rapidamente il diagramma.

## Posizionare e modificare le etichette
{: #placing-and-editing-labels}

1. Selezionare lo strumento Etichetta (Label).
2. Immettere il nome della rete.
3. Scegliere l'orientamento/la forma secondo necessità.
4. Posizionare l'etichetta sul filo desiderato.
5. Ripetere l'operazione per ogni posizione che deve essere collegata a quella rete.

## Etichette nei disegni a più fogli
{: #labels-with-multi-sheet-drawings}

In un file di disegno a più fogli, le etichette sono il metodo standard per collegare le reti tra
fogli. Vedere [Disegni a più fogli](../Multiple-Sheet-Drawings/) per un esempio pratico e un video sulla gestione dei fogli e sulle etichette tra fogli.

- Lo stesso nome di etichetta su fogli diversi indica la stessa rete elettrica.
- Questo collegamento tra fogli viene usato durante la generazione delle netlist.
- Usare nomi stabili e non ambigui per le reti condivise (`+3V3`, `GND`, `I2C_SDA`,
	`I2C_SCL`, ecc.).

Flusso di lavoro consigliato:

1. Definire in anticipo i nomi delle reti comuni.
2. Riutilizzare gli stessi nomi esatti su ciascun foglio.
3. [Esaminare la rete](../Netlist-Editor/) e confrontare l'elenco dei pin con i collegamenti previsti.
