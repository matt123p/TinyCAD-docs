---
layout: default
---
# Scegliere una libreria di simboli
{: #choose-a-symbol-library}

## Che cos'è una libreria di simboli?
{: #what-is-a-symbol-library}

Nella progettazione di circuiti, una **libreria di simboli** è una raccolta di simboli schematici archiviati in un unico file. Ogni simbolo rappresenta un componente elettronico, come una resistenza, un condensatore, un circuito integrato, un connettore, un transistor o qualsiasi altra parte, raffigurato con un simbolo grafico standardizzato e punti di connessione elettrica definiti.

Le librerie di simboli di TinyCAD usano il formato di file `.tclib`. Un singolo file di libreria può contenere decine o centinaia di simboli correlati, in genere raggruppati per categoria o funzione. Ad esempio, potresti avere una libreria per i componenti passivi, un'altra per i circuiti integrati logici e un'altra ancora per i connettori.

## A cosa servono le librerie di simboli?
{: #what-are-symbol-libraries-used-for}

Le librerie di simboli svolgono diverse funzioni importanti nella creazione degli schemi elettrici:

- **Riutilizzo nei progetti.** Una volta definito un simbolo in una libreria, è possibile inserirlo in qualsiasi schema senza doverlo ricreare. Ciò fa risparmiare tempo e garantisce coerenza tra i progetti.
- **Rappresentazione standardizzata.** Le librerie impongono uno stile visivo e una configurazione dei pin comuni per ciascun componente. Ogni istanza di un timer 555 o di un amplificatore operazionale ha lo stesso aspetto e le stesse definizioni dei pin, riducendo il rischio di interpretazioni errate.
- **Correttezza elettrica.** Ogni simbolo include informazioni sui pin: nomi, numeri e tipi elettrici (ingresso, uscita, alimentazione, passivo ecc.). Questi dati alimentano i processi successivi, come la generazione della netlist, i controlli delle regole di progettazione e l'esportazione verso gli strumenti di progettazione PCB.
- **Organizzazione.** Raggruppare i simboli in librerie per funzione, produttore o progetto semplifica la ricerca del componente giusto. TinyCAD consente di caricare solo le librerie necessarie per un determinato progetto.
- **Condivisione e collaborazione.** I file delle librerie possono essere condivisi tra i membri del team o scaricati dalla comunità, così tutti lavorano con le stesse definizioni di simboli verificate.

## Librerie integrate e personalizzate
{: #built-in-and-custom-libraries}

TinyCAD include [librerie in dotazione](../Bundled-Libraries/) per schemi di apparecchiature e circuiti elettronici modellati. Seleziona **Standard** nel selettore a sinistra, quindi scegli una raccolta da **Scegli una libreria standard**. Non è necessario importare librerie separatamente. Per i componenti non inclusi, puoi:

- Creare le tue [librerie di simboli personalizzate](../Custom-symbol-libraries/)
- [Importare simboli da librerie KiCad](../Importing-Symbols-from-KiCAD/)
- Scaricare altre librerie dal sito web TinyCAD.net

## Scegliere una sorgente
{: #choose-a-source}

| Se hai… | Dove cercare |
| --- | --- |
| Un componente comune o una famiglia di dispositivi | Scegli **Standard** e [seleziona una raccolta fornita](../Bundled-Libraries/). |
| Un codice componente specifico | Scegli **Online** e cerca su TinyCAD.net. Controlla l'anteprima e il package prima di inserirlo. |
| Un tuo file .tclib | [Aggiungi la libreria](../Custom-symbol-libraries/), quindi seleziona **Le mie librerie**. |
| Una libreria KiCad | [Importane i simboli](../Importing-Symbols-from-KiCAD/). |

[Effettua la ricerca, visualizza l'anteprima e inserisci un componente](../Symbols/) dopo aver scelto una sorgente. L'inserimento non modifica la definizione nella libreria.

## Ridimensionare il pannello delle librerie
{: #resizing-the-library-panel}

Trascina il bordo destro del pannello delle librerie per allargarlo o restringerlo. Un pannello più largo facilita la lettura dei nomi e delle descrizioni lunghi dei simboli. TinyCAD ricorda la larghezza su questo dispositivo quando è disponibile l'archiviazione locale.

## Ordinare i simboli
{: #sorting-symbols}

In **Le mie librerie**, usa il pulsante di ordinamento accanto ai controlli delle librerie per alternare tra **ordine delle librerie**, **dalla A alla Z** e **dalla Z alla A**. La descrizione del pulsante indica la modalità corrente.
L'ordinamento si applica ai simboli all'interno delle librerie e ai risultati della ricerca, inclusi quelli online; non riordina i file o le cartelle delle librerie. TinyCAD ricorda la modalità di ordinamento su questo dispositivo quando è disponibile l'archiviazione locale.

Il selettore nel browser e in Desktop offre le schede **Standard**, **Online** e **Le mie librerie**. La sorgente e la libreria standard scelta vengono ricordate su questo dispositivo.

Per gestire raccolte più ampie in Desktop, [raggruppa le librerie in cartelle](../Library-Folders/). Per modificare una definizione da riutilizzare, [modifica il simbolo](../Editing-a-Symbol/).
