---
layout: default
---
# Esportare SPICE e personalizzare i modelli
{: #export-spice-and-customise-models}

TinyCAD supporta sia la [simulazione ngspice integrata](../Simulation/) sia l'esportazione di netlist SPICE per un simulatore esterno. Entrambe dipendono dai modelli SPICE e dalla mappatura dei pin del componente. Il solo aspetto di un simbolo non ne descrive il comportamento elettrico.

Per scegliere un modello già incluso in TinyCAD, iniziare da [Modelli SPICE inclusi](../Bundled-SPICE-Models/).

<aside class="manual-ai-callout" markdown="1">

**Assistente IA · TinyCAD Desktop**

**Controllare un modello prima dell'esportazione**

Chiedere all'assistente di trovare un modello SPICE adatto e confrontarne l'ordine dei terminali con i pin del simbolo. Verificare ogni mappatura proposta e segnalare eventuali ipotesi prima dell'esportazione.

**L'IA può sbagliare. Non fare affidamento sull'IA per la progettazione di circuiti critici.**
{: .manual-ai-warning}

[Connettere l'assistente IA](../AI-Setup/)
[Trovare e controllare un modello SPICE](../AI-Tasks/#find-or-attach-a-spice-model)

</aside>

## Modelli, template e ordine dei pin
{: #models-templates-and-pin-order}

Una resistenza può utilizzare un elemento SPICE nativo. Un transistor può richiedere un `.model`; un dispositivo più complesso può utilizzare un `.subckt`. Le impostazioni SPICE di un simbolo posizionato collegano i numeri dei pin fisici ai terminali previsti dal modello. Esaminare la scheda **SPICE** nelle proprietà del simbolo; gli attributi dell'istanza possono sovrascrivere i valori predefiniti del simbolo.

I template utilizzano:

- **`%(pin)`** per la rete connessa al numero di pin TinyCAD specificato.
- **`$(attribute)`** per un attributo del componente.
- **`refnum`** come suffisso di riferimento gestito in modo speciale, affinché il prefisso del dispositivo SPICE del template venga mantenuto.

Ad esempio, un template per una resistenza può essere:

```text
R$(refnum) %(1) %(2) $(Value)
```

Per il riferimento R3, le reti 7 e 9 e Value `10k`, genera:

```spice
R3 7 9 10k
```

L'attributo sottostante del template del modello è **`$$SPICE`**; il testo del prologo è **`$$SPICE_PROLOG`**. Un template può riordinare i pin: non presumere che il pin 1 dello schema sia il primo terminale SPICE. Un elemento BJT si aspetta **collettore, base, emettitore**. Se un simbolo numera la base 1, l'emettitore 2 e il collettore 3, il template deve sostituire `%(3) %(1) %(2)` in quest'ordine. Una sottocircuiteria utilizza l'ordine dichiarato nella relativa riga `.subckt`, che può essere diverso da quello del contenitore del dispositivo.

Esaminare insieme il simbolo effettivo e il modello. I pin di alimentazione, i pin nascosti, le varianti dei transistor e i modelli di amplificatori operazionali sono cause frequenti di incompatibilità. Un modello comportamentale generico in stile 741 non è un macromodello 741 completo e qualificato dal produttore.

## Utilizzare un modello nella simulazione integrata
{: #use-a-model-in-integrated-simulation}

1. Iniziare con un [modello incluso](../Bundled-SPICE-Models/) oppure aggiungere al simbolo un template Custom appropriato. Verificare che la mappatura dei pin corrisponda all'ordine dei terminali del modello.
2. TinyCAD risolve automaticamente i modelli inclusi collegati. Se un modello Custom richiede testo esterno, usare **Setup → SPICE models** per allegarlo con un nome di file logico, ad esempio `part.lib`, `part.cir` o `part.mod`.
3. Risolvere le dipendenze `.include` e `.lib` tramite questi allegati. Salvare il disegno per conservarvi le definizioni necessarie.
4. Collegare la massa **0**, impostare l'analisi in **Setup**, quindi eseguire l'analisi ed esaminare la diagnostica.

Il motore gestito non recupera un modello da un sito Web né legge un percorso assoluto arbitrario sul computer. Fornire esplicitamente le dipendenze. Inoltre, non esegue comandi di shell arbitrari, script `.control`, file di avvio, moduli nativi forniti esternamente o dipendenze dei dispositivi basate su file. Un modello del produttore che utilizza sintassi specifica di un simulatore potrebbe richiedere adattamenti; «compatibile con SPICE» non garantisce dialetti identici.

Il foglio Simulation integrato di TinyCAD gestisce i comandi di analisi e il `.end` finale. **Non è necessario un simbolo RUN legacy.** Quando si adatta un disegno destinato all'esportazione, spostare le vecchie impostazioni di analisi in Setup ed eliminare il simbolo RUN legacy. Rimuovere le istruzioni di analisi e `.end` dagli eventuali attributi dei componenti rimanenti; questi comandi vengono rifiutati nel flusso integrato dei template dei componenti.

Controllare la licenza del modello del produttore prima di ridistribuirlo. Esaminare l'ordine dei pin documentato, le unità, le ipotesi del modello e il simulatore supportato. Conservare la documentazione del produttore insieme alle note di modellazione.

## Esaminare ed esportare una netlist SPICE
{: #inspect-and-export-a-spice-netlist}

Una netlist è una descrizione testuale dei dispositivi e dei nodi che li collegano. La massa è denominata `0`. Il contenuto tipico comprende definizioni dei modelli e dell'impostazione, righe dei componenti, direttive di analisi e un `.end` finale. Tra i controlli utili:

- Ogni componente fa riferimento al modello e al valore previsti?
- I pin collegati condividono i nomi di rete previsti?
- Sono presenti le reti di alimentazione/ritorno, incluso 0?
- L'ordine dei terminali del semiconduttore o della sottocircuiteria è corretto?
- Tutte le definizioni dei modelli e il testo incluso sono disponibili per il motore selezionato?

Per l'impostazione integrata, aprire **Simulation sheet → Diagnostics → Generate circuit text**, esaminare il deck espanso, quindi scegliere **Export circuit** per salvare `simulation.cir`. Questo include l'analisi gestita e può fare riferimento a file di modello separati tramite `.include`. Un simulatore esterno richiede copie di tali file nelle posizioni indicate.

Per l'esportazione legacy basata su template, usare il comando separato **Generate Spice NetList** nel menu File del browser o nel menu Tools di Desktop. È distinto dalla finestra di dialogo [Generate Netlist](../Generate-Netlist/) orientata al PCB. Questo comando incorpora le definizioni incluse a cui si fa riferimento. Fornire tutte le dipendenze esterne utilizzate dai template Custom e verificare che le direttive di analisi e di esecuzione siano adatte al motore esterno. È possibile esaminare direttamente anche un file `.cir` del tutorial associato. **Aprire un disegno `.dzn` in TinyCAD; una netlist `.cir` non è un file di disegno TinyCAD.**

### Template di esportazione legacy
{: #legacy-export-templates}

Il sistema di template orientato all'esportazione supporta un corpo del modello per istanza e un prologo e un epilogo per simbolo. I prologhi/epiloghi identici vengono deduplicati. Le priorità vanno da 0 a 9: i prologhi vengono eseguiti da priorità bassa ad alta; gli epiloghi sono disposti con la priorità 0 per ultima.

I disegni meno recenti possono utilizzare un simbolo **RUN** senza pin, il cui prologo/epilogo fornisce le direttive di analisi e di fine per un deck esportato. Si tratta di una convenzione di esportazione, non di un'istruzione per aggiungere RUN a un foglio Simulation integrato. Esaminare tali istruzioni prima di eseguire il file esportato in un simulatore separato.

### Template condizionali
{: #conditional-templates}

Per i template orientati all'esportazione/Custom, sono supportate le seguenti forme condizionali:

```text
?( defined(attribute), true text, false text )
?( not_defined(attribute), true text, false text )
?( empty(attribute), true text, false text )
?( not_empty(attribute), true text, false text )
?( connected(pin), true text, false text )
?( not_connected(pin), true text, false text )
```

Le condizioni possono essere annidate. Esaminare il deck espanso invece di valutare un template complesso solo dal testo sorgente.

## Notazione numerica e portabilità
{: #numerical-notation-and-portability}

Nel testo SPICE, **`M` indica milli**, proprio come `m`; usare **`Meg`** per mega. `1k`, `100n` e `10u` sono valori comuni. Usare parametri e riferimenti espliciti del modello invece di fare affidamento sui valori predefiniti non specificati di un simulatore.

La documentazione della riga di comando di ngspice esterno descrive un ambiente più ampio rispetto al motore integrato di TinyCAD. Per la sintassi completa degli elementi, i modelli, le analisi e le note di compatibilità, consultare la [documentazione ufficiale di ngspice](https://ngspice.sourceforge.io/docs.html) e il [manuale utente](https://ngspice.sourceforge.io/docs/ngspice-manual.pdf). Proseguire con [come TinyCAD implementa SPICE](../SPICE-Tutorial-11/) per una spiegazione pratica di motori, simboli e netlist.

Per la simulazione integrata, [preparare un disegno](../Prepare-simulation/). Per inviare una simulazione a un altro utente di TinyCAD, [salvare il file .dzn](../Simulation/#save-and-share-results).
