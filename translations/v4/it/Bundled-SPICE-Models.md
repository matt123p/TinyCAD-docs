---
layout: default
---
# Trovare e collegare modelli SPICE
{: #find-and-attach-spice-models}

TinyCAD include un catalogo offline di modelli SPICE. Usa un modello incluso per simulare un componente con ngspice, confrontare dispositivi candidati o avviare un modello Custom partendo da una definizione funzionante nota. I modelli sono disponibili sia in TinyCAD Web sia nell'app Desktop. Il selettore funziona localmente dopo il caricamento dell'applicazione.

<aside class="manual-ai-callout" markdown="1">

**Assistente AI · TinyCAD Desktop**

**Confrontare modelli SPICE con l'AI**

Fornisci all'assistente un riferimento di componente e un codice parte. Chiedi la fonte del modello, l'ordine dei terminali e le limitazioni. Confronta la mappatura proposta con la scheda tecnica del package esatto.

**L'AI può sbagliare. Non fare affidamento sull'AI per la progettazione di circuiti critici.**
{: .manual-ai-warning}

[Connettere l'assistente AI](../AI-Setup/)
[Trovare e verificare un modello SPICE](../AI-Tasks/#find-or-attach-a-spice-model)

</aside>

## Iniziare con un simbolo modellato
{: #start-with-a-modelled-symbol}

Apri **Standard → Elementi SPICE essenziali (SPICE essentials)** nel pannello laterale oppure usa **Simulazione → Componenti SPICE (SPICE components)** nella barra degli strumenti. Scegli **Altro… (More…)** per sfogliare la libreria completa di simboli. Tutti i 29 simboli SPICE essentials hanno un modello incluso e una mappatura dei pin preimpostata. La maggior parte usa un modello **TinyCAD Basic**. LM358 e LM324 usano modelli completi di package OpenJellyBean.

Posiziona un simbolo, selezionalo nel disegno e apri **SPICE** nel pannello inferiore **Simbolo (Symbol)**. **Incluso (Bundled)** mostra il modello collegato e la relativa fonte. I normali campi del simbolo, come **Valore (Value)**, **Cursore (Wiper)** e **Tensione iniziale (Initial Voltage)**, continuano a controllare i modelli TinyCAD Basic che usano questi campi. Per esempio, imposta **Valore (Value)** di un resistore su `10k` per simulare 10 kΩ con il modello predefinito **Resistore ideale (Ideal resistor)**.

![La scheda SPICE del simbolo posizionato mostra Inclusi selezionato e i collegamenti al modello TinyCAD Basic del LED giallo.](/v4/Images/simulation/bundled-spice-properties.png)

Per provare il funzionamento in un circuito completo, scegli **Apri esempio (Open Example) → Esercitazione SPICE (SPICE tutorial) → partitore (divider)** e seleziona uno dei resistori. La scheda **SPICE** mostra il collegamento **Resistore ideale (Ideal resistor)**. Modifica il valore del resistore, quindi esegui di nuovo la configurazione Operating Point dell'esempio. Il risultato conservato rappresenta il circuito prima della modifica.

## Scegliere e collegare un modello
{: #choose-and-attach-a-model}

1. Apri la scheda **SPICE** del simbolo. Seleziona **Incluso (Bundled)**, quindi **Trova modello SPICE… (Find SPICE model…)**.
2. Inserisci un codice parte, un alias, un ID modello o una famiglia di dispositivi. Cancella il campo di ricerca per visualizzare le scelte disponibili per quel simbolo.
3. Seleziona una riga. I dettagli sotto la tabella mostrano la descrizione del modello, la fonte, l'ordine dei terminali e gli eventuali parametri regolabili. Espandi **Visualizza definizione SPICE (View SPICE definition)** per vedere il modello d'istanza e le eventuali schede modello o sottocircuiti utilizzati. Seleziona il collegamento alla fonte per la definizione originale oppure per l'archivio upstream e il nome del file contenuto.
4. Esamina la mappatura dei pin e imposta eventuali sovrascritture dei parametri. Scegli **Seleziona modello SPICE (Select SPICE model)**. In un disegno, questa operazione modifica il posizionamento selezionato e può essere annullata.

![Finestra Trova modello SPICE per un LED giallo. Il modello circsim selezionato mostra la fonte e i numeri verificati dei pin di anodo e catodo.](/v4/Images/simulation/bundled-spice-picker.png)

I simboli **SPICE essentials** elencano solo i modelli con mappature verificate per la disposizione dei pin di quel simbolo. Alcuni simboli hanno solo il modello Basic predefinito. Per esempio, un LED giallo offre il proprio modello Basic e il modello circsim per LED giallo. Un transistor NPN standard può usare il modello generico o un'alternativa, come `2N3904_OJ` di OpenJellyBean, con collettore, base ed emettitore già mappati rispettivamente ai pin 3, 1 e 2.

**Altri simboli**, compresi i posizionamenti più vecchi senza l'identità della libreria, possono sfogliare il catalogo completo per la propria edizione. Esamina le corrispondenze suggerite e seleziona un pin fisico distinto per ciascun terminale del modello. Includi i pin di alimentazione, anche quando sono nascosti nello schema. Usa il pinout del package verificato del simbolo e l'ordine dei terminali del modello. Lascia fuori dalla mappatura i pin fisici omessi dal modello. Un simbolo temporaneo con un numero o una funzione errati dei pin deve essere corretto prima di poter rappresentare il dispositivo.

![Mappatura manuale dei pin per un simbolo 741 in una libreria personalizzata, con i cinque terminali circsim LM741 assegnati ai pin fisici 3, 2, 6, 7 e 4.](/v4/Images/simulation/bundled-spice-pin-mapping.png)

L'esempio mappa il modello `LM741` di circsim a un simbolo 741 usando i pin 3 (non invertente), 2 (invertente), 6 (uscita), 7 (alimentazione positiva) e 4 (alimentazione negativa). Il modello omette i pin di azzeramento dell'offset. Per un simbolo di libreria con più sezioni, TinyCAD offre i numeri dei pin condivisi dalle sezioni che useranno il modello d'istanza. Scegli un modello completo di package quando il simbolo e la simulazione richiedono il package completo.

Se il selettore mostra **Nessun modello corrisponde alla ricerca (No models match this search)**, cancella la ricerca o prova un termine più generico. Un simbolo contrassegnato può offrire solo le proprie opzioni verificate. Per usare un altro modello, verifica il pinout del dispositivo e usa un [simbolo di libreria personalizzato](../Custom-symbol-libraries/) appropriato oppure una definizione Custom.

## Scegliere il livello di dettaglio appropriato
{: #choose-the-right-level-of-detail}

| Cosa vuoi sapere | Modello da cui iniziare |
| --- | --- |
| Verificare un partitore, una costante di tempo RC o il comportamento di base del circuito | Usa TinyCAD Basic. I modelli ideali sono utili quando parassiti e tolleranze non rientrano nell'oggetto dell'analisi. |
| Esaminare polarizzazione, guadagno, caduta diretta del diodo o commutazione con un componente specifico | Cerca il componente esatto o un equivalente documentato. Esamina la descrizione e le ipotesi del modello alle tensioni, correnti, temperature e frequenze in uso. |
| Esaminare un sostituto quando non è disponibile un modello esatto | Usa un candidato documentato compatibile direttamente oppure un modello generico per la famiglia del dispositivo. Verifica separatamente le funzioni dei pin del package, la polarità dell'alimentazione e i limiti operativi. Annota i comportamenti approssimati. |
| Analizzare un limite, come rumore, intervallo di modo comune in ingresso, deriva termica o un angolo di processo | Verifica se il modello copre esplicitamente l'effetto. Se necessario, usa un modello di processo o del produttore appropriato come [definizione Custom](../SPICE-output/#models-templates-and-pin-order). |

I modelli inclusi descrivono il comportamento tipico. Per esempio, il modello circsim 741 rappresenta guadagno nominale, larghezza di banda, velocità di variazione, offset e corrente di alimentazione. Usa uno stadio d'ingresso ad alta impedenza. Il modello circsim del LED giallo descrive il comportamento elettrico intorno a una curva adattata a 2.10 V e 20 mA. L'emissione luminosa, i valori nominali del dispositivo e il comportamento nelle condizioni peggiori richiedono prove specifiche.

## Impostare un modello predefinito per una libreria o modificare una copia Custom
{: #set-a-library-default-or-edit-a-custom-copy}

- **Per i posizionamenti futuri**, apri una libreria `.tclib` modificabile e seleziona il simbolo. Apri la sua scheda **SPICE** e usa lo stesso selettore di modelli. Salva la libreria. La definizione scelta diventa quella predefinita per i futuri posizionamenti da quella voce. I posizionamenti esistenti mantengono le definizioni salvate.
- **Per un singolo posizionamento**, selezionalo nello schema e modifica le sue proprietà **SPICE**. È utile per confrontare due modelli affiancati nello stesso disegno.
- **Per modificare il testo del modello**, seleziona **Custom** su un simbolo collegato. TinyCAD copia il modello d'istanza e le definizioni necessarie nei campi modificabili, insieme ai pin mappati. Per i modelli con definizioni, la copia locale usa nomi circoscritti al posizionamento, così può essere eseguita insieme all'originale incluso. Per un resistore ideale, il modello d'istanza è sufficiente da solo.

Tornando a **Incluso (Bundled)** si ripristina il modello collegato. Seleziona di nuovo **Custom** per recuperare le modifiche. La modalità selezionata determina quale definizione viene usata ed entrambe le impostazioni vengono mantenute dopo il salvataggio e la riapertura. **Rimuovi modello collegato (Remove attached model)** rimuove il collegamento e ripristina il modello d'istanza precedente, se salvato.

Un'[importazione SPICE di KiCad](../Importing-Symbols-from-KiCAD/#import-spice-models-with-symbols) supportata appare sotto **Custom**. Se vuoi conservare la definizione importata per i posizionamenti futuri, importala in una libreria modificabile e salvala.

## Eseguire, salvare e condividere
{: #run-save-and-share}

1. Collega i pin mappati e le alimentazioni, compreso un collegamento alla massa SPICE **0**.
2. Crea o apri un [foglio di simulazione](../Simulation/), seleziona l'analisi in **Configurazione (Setup)** e scegli **Esegui (Run)**. I modelli inclusi attivi vengono risolti automaticamente. Usa **Configurazione → Modelli SPICE (Setup → SPICE models)** per collegare i file aggiuntivi richiesti da un modello Custom.
3. Apri **Diagnostica → Genera testo del circuito (Diagnostics → Generate circuit text)** per esaminare le righe d'istanza espanse e i riferimenti ai modelli. Se un risultato sembra errato, controlla l'ordine dei pin e le reti di alimentazione.

I disegni conservano revisione, pin mappati e impostazioni dei parametri di ciascun modello, con una copia salvata per ogni pack referenziato. Salva il disegno per condividere il circuito e le relative definizioni dei modelli. I modelli XSPICE disponibili solo su Desktop richiedono ancora il motore Desktop per essere eseguiti. **Genera netlist Spice (Generate Spice NetList)** incorpora le definizioni incluse referenziate nell'output SPICE. Consulta [Modelli SPICE e output della netlist](../SPICE-output/#inspect-and-export-a-spice-netlist) per le opzioni di esportazione e la differenza tra un deck di simulazione e un disegno.

## Contenuto e fonti del catalogo
{: #catalog-contents-and-sources}

TinyCAD Web include 97 modelli di catalogo. L'app Desktop aggiunge tre definizioni che richiedono XSPICE nativo. Usa il collegamento nei dettagli di ciascun modello per consultare la fonte precisa. TinyCAD distribuisce gli avvisi di licenza insieme ai pack; tali avvisi sono disponibili anche in **Informazioni su TinyCAD (About TinyCAD)**.

| Pack | Modelli | Esempi |
| --- | ---: | --- |
| TinyCAD Basic | 20 | Resistori, condensatori e induttori ideali, generatori indipendenti, modelli d'istanza per potenziometri e trasformatori, semiconduttori generici, 741 e risonatori |
| OpenJellyBean | 42 | BJT, MOSFET, JFET, diodi di segnale e Schottky, zener, LED, canali e package di amplificatori operazionali e un potenziometro |
| circsim | 15 | LM741, LED giallo, LM393, LM339, NE5532, NE555, optoisolatori, regolatori e MOSFET di potenza |
| Spice_Files | 14 | Diodi e LED generici, ponte raddrizzatore, optoisolatori, interruttore, relè, quarzo da 16 MHz e trasformatore 10:1 |
| ngspice special models | 1 | Generatore di forme d'onda ICL8038 |
| ngspice special models (Desktop) | 3 | Invertitore di tensione LTC1044HV, regolatore LR8 e amplificatore operazionale ausiliario |
| SkyWater SKY130 | 1 | Transistor PNP integrato nominale con terminale di substrato |
| GlobalFoundries GF180MCU | 3 | Condensatori MIM nominali a 1.0, 1.5 e 2.0 fF/µm² |
| IHP SG13G2 | 1 | Transistor PNP integrato nominale pnpMPA |

Le voci delle fonderie sono modelli nominali selezionati. I kit di processo completi forniscono alberi di modelli, corner e configurazioni del simulatore separati. Consulta il [riferimento del catalogo](https://github.com/matt123p/TinyCADv4/blob/main/docs/bundled-spice-models.md#catalog-sources) per l'inventario delle fonti, le licenze e le alternative verificate per SPICE essentials.

## Chiedere aiuto all'assistente AI di Desktop
{: #ask-the-desktop-ai-assistant}

Quando chiedi esplicitamente supporto SPICE, l'[assistente AI di Desktop](../AI-Assistant/) può cercare nel catalogo locale, esaminare il testo e le fonti dei modelli e verificare la mappatura al simbolo. Può collegare un modello a un componente posizionato oppure salvarlo come predefinito quando aggiunge un nuovo componente di libreria. Chiede conferma prima di sostituire un modello d'istanza Custom esistente. Per le normali operazioni su schemi o simboli, conserva le impostazioni predefinite fornite.

Per un confronto in sola lettura, prova: «Trova un modello SPICE incluso per Q1. Confronta l'ordine dei terminali e le limitazioni con il componente previsto. Lascia invariato il disegno.»

Per richiedere una modifica, prova: «Collega il modello 2N3904 incluso a Q1 dopo aver verificato la mappatura dei pin fisici. Mostrami la fonte e le eventuali ipotesi.»
