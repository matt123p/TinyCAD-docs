---
layout: default
---
# Importare simboli da KiCad
{: #import-symbols-from-kicad}

L'importazione di simboli da una libreria di simboli KiCad è una nuova funzionalità di TinyCAD v4.

## Informazioni su KiCad
{: #kicad-background}

[KiCad](https://www.kicad.org/) è una popolare suite open source per la progettazione elettronica. Il suo editor di simboli archivia i simboli schematici in file di libreria di simboli. Nelle versioni attuali di KiCad, queste librerie di simboli usano normalmente il moderno formato `.kicad_sym` basato su S-expression.

## Cosa può importare TinyCAD
{: #what-tinycad-can-import}

Attualmente TinyCAD importa simboli da:

- file `.kicad_sym`

Il file deve essere un file di libreria di simboli KiCad con un elemento radice `kicad_symbol_lib`. In pratica, ciò significa:

- Supportati: librerie di simboli KiCad moderne salvate come `.kicad_sym`
- Non supportate: librerie di simboli KiCad legacy `.lib`
- Non supportati: footprint KiCad, file PCB, progetti, schemi o altri file che non contengono simboli

## Dove si trova il comando nell'interfaccia
{: #where-the-command-is-in-the-ui}

Il comando di importazione si chiama **Import KiCad Symbols** (Importa simboli KiCad).

A seconda di come si esegue TinyCAD, lo si trova in uno dei seguenti punti:

- App desktop (Electron): **File > Import > KiCad Symbols...**
- Modalità browser/sistema di file: menu **File** della barra degli strumenti, quindi **Import KiCad Symbols** (Importa simboli KiCad)

Selezionare una libreria `.kicad_sym` e gli eventuali file SPICE complementari necessari. TinyCAD legge la libreria e mostra la finestra di dialogo di importazione per il disegno corrente o per l'editor di librerie.

## Due modalità di importazione
{: #two-import-modes}

Il comportamento dell'importazione varia a seconda che si stia modificando un progetto o una libreria.

### Importare in un progetto
{: #import-into-a-design}

Usare questa modalità quando si desidera inserire un simbolo KiCad nello schema corrente senza salvarlo prima in una libreria TinyCAD.

Cosa succede:

- TinyCAD apre la finestra di dialogo **Import Symbol** (Importa simbolo).
- È possibile scegliere un simbolo dal file `.kicad_sym` selezionato.
- Facendo clic su **Insert** (Inserisci), TinyCAD inserisce il simbolo direttamente nel disegno corrente.
- Il simbolo viene inserito nella posizione corrente del mouse.
- Questa operazione **non** aggiunge il simbolo a una delle librerie esterne `.tclib`.

È il modo più rapido se serve un simbolo solo per il progetto corrente.

### Importare in una libreria
{: #import-into-a-library}

Usare questa modalità quando si desidera conservare i simboli KiCad importati come simboli riutilizzabili di una libreria TinyCAD.

Cosa succede:

- È necessario aprire prima una libreria TinyCAD da modificare.
- TinyCAD apre la finestra di dialogo **Import KiCad Symbols** (Importa simboli KiCad).
- Tutti i simboli importati sono preselezionati.
- È possibile selezionare o deselezionare i simboli oppure usare **Select all** (Seleziona tutto).
- Facendo clic su **Import selected** (Importa selezionati), i simboli vengono uniti alla libreria TinyCAD corrente.
- TinyCAD apre automaticamente nell'editor di librerie l'ultimo simbolo importato.
- Quindi si salva la libreria come di consueto.

Questa è la modalità giusta se si desidera riutilizzare i simboli importati in più disegni.

## Procedura dettagliata: importare in un progetto
{: #step-by-step-import-into-a-design}

1. Aprire il progetto schematico su cui si desidera lavorare.
2. Eseguire **Import KiCad Symbols** (Importa simboli KiCad) dal menu File.
3. Scegliere un file KiCad `.kicad_sym`.
4. Nella finestra di dialogo **Import Symbol** (Importa simbolo), fare clic sul simbolo desiderato.
5. Esaminare la breve riga di metadati visualizzata per ogni simbolo:
   - il prefisso di riferimento, ad esempio `U?`
   - il numero di unità, per i simboli multi-unità
6. Fare clic su **Insert** (Inserisci).
7. Il simbolo viene posizionato nel disegno corrente, nella posizione corrente del mouse.
8. Dopo l'importazione, se necessario, regolare il testo, la visibilità dei pin o gli elementi grafici.

## Procedura dettagliata: importare in una libreria
{: #step-by-step-import-into-a-library}

1. Aprire o creare una libreria TinyCAD da modificare.
2. Se si usa l'app desktop, una procedura comune è:
   - aprire il pannello **Libraries** (Librerie)
   - usare **Add** (Aggiungi) per caricare una libreria esistente oppure **New** (Nuova) per crearne una
   - aprire la libreria in modalità di modifica
3. Eseguire **Import KiCad Symbols** (Importa simboli KiCad).
4. Scegliere un file KiCad `.kicad_sym`.
5. Nella finestra di dialogo **Import KiCad Symbols** (Importa simboli KiCad), lasciare selezionati tutti i simboli oppure deselezionare quelli che non si desidera.
6. Fare clic su **Import selected** (Importa selezionati).
7. Esaminare i simboli importati nell'editor di librerie.
8. Salvare la libreria.

## Importare modelli SPICE insieme ai simboli
{: #import-spice-models-with-symbols}

TinyCAD legge i modelli SPICE supportati incorporati in una moderna libreria di simboli KiCad. Per i modelli archiviati separatamente, selezionare i file dei modelli insieme al file `.kicad_sym` nella finestra di selezione dei file. Includere anche tutti i file dei modelli a cui fa riferimento `.include`.

Se non è stato possibile importare una definizione SPICE, la finestra di dialogo mostra **SPICE model skipped** (Modello SPICE ignorato) con la motivazione. È comunque possibile importare la grafica e le proprietà del simbolo. Aprire le impostazioni **SPICE → Custom** (SPICE → Personalizzato) del simbolo importato per esaminare il modello d'istanza e l'eventuale testo del modello in **Prologue** (Prologo). TinyCAD usa le assegnazioni dei pin e le sostituzioni dei parametri di KiCad per costruire la definizione.

Gli input supportati includono simboli a unità singola con normali schede di modello o sottocircuiti, resistori, condensatori e induttori ideali, nonché sorgenti di tensione o corrente DC. Per una definizione SPICE KiCad legacy, aprirla e salvarla prima in una versione recente di KiCad. Se serve un modello diverso, usare il [selettore di modelli incluso](../Bundled-SPICE-Models/).

## Funzionalità dei simboli supportate
{: #supported-symbol-features}

Attualmente TinyCAD importa le seguenti funzionalità dei simboli KiCad:

- Nomi dei simboli, prefissi di riferimento e descrizioni
- Proprietà aggiuntive dei simboli come attributi TinyCAD
- Stato nascosto o visibile per campi comuni come Value e Reference
- Pin, inclusi nomi, numeri, lunghezza, tipo elettrico e diverse forme dei pin
- Simboli multi-unità
- Simboli ereditati che usano il meccanismo `extends` di KiCad
- Varianti De Morgan, importate come simboli separati con ` (De Morgan)` aggiunto al nome
- Elementi grafici di base usati nei corpi dei simboli:
  - rettangoli
  - cerchi
  - polilinee
  - archi
  - curve di Bezier
  - testo
- Stili di linea e riempimenti di base, laddove TinyCAD dispone di un equivalente

## Cosa non funziona o potrebbe non corrispondere esattamente
{: #what-will-not-work-or-may-not-match-exactly}

L'importatore è utile, ma non è un motore completo di conversione da KiCad a TinyCAD. Di seguito sono riportate le principali limitazioni riscontrabili nell'implementazione attuale.

### Limitazioni del formato dei file
{: #file-format-limits}

- Sono accettati solo file `.kicad_sym`.
- Se il file è vuoto, malformato o non è una libreria di simboli KiCad, l'importazione non riesce.

### Limitazioni della grafica e del layout
{: #graphics-and-layout-limits}

- Vengono importate solo le primitive grafiche elencate sopra.
- Qualsiasi contenuto dei simboli KiCad che non rientra tra le primitive supportate viene ignorato.
- I simboli di libreria importati vengono riposizionati in modo da rientrare nella pagina TinyCAD con un margine e cercando di allinearli alla griglia di TinyCAD.
- Alcuni elementi geometrici possono apparire leggermente diversi perché KiCad e TinyCAD usano modelli di disegno interni differenti.
- Gli archi di KiCad vengono approssimati tramite punti di curva TinyCAD.

### Limitazioni del testo e dello stile
{: #text-and-styling-limits}

- La famiglia di caratteri non viene mantenuta; il testo importato usa le impostazioni dei caratteri di TinyCAD.
- I dettagli più fini del layout del testo, come la giustificazione, non vengono preservati completamente.
- La rotazione del testo viene convertita nel modello di orientamento più semplice di TinyCAD, anziché mantenere ogni angolo arbitrario.
- Il colore del testo dei pin non viene mantenuto.

### Differenze nel comportamento dei simboli
{: #symbol-behavior-differences}

- L'importazione in un progetto inserisce il simbolo solo nel disegno corrente. Non crea né aggiorna una voce riutilizzabile nella libreria `.tclib`.
- L'importazione in una libreria crea voci riutilizzabili nella libreria TinyCAD, ma sarà comunque necessario salvare la libreria in seguito.
- Se i nomi dei simboli importati coincidono con nomi già presenti nella libreria di destinazione, TinyCAD rinomina automaticamente le nuove voci aggiungendo un suffisso numerico.
- Se un simbolo KiCad include una variante De Morgan, TinyCAD la importa come voce di simbolo separata anziché come commutazione dinamica di stile.

## Consigli pratici
{: #practical-advice}

- Se serve un simbolo una sola volta, importarlo nel progetto.
- Se si prevede di riutilizzare il simbolo, importarlo in una libreria.
- Iniziare con una piccola libreria `.kicad_sym` per verificare come appaiono in TinyCAD i tratti, il testo e il posizionamento dei pin.
- Dopo l'importazione, controllare attentamente le parti multi-unità e le varianti De Morgan.
- Se un simbolo non appare correttamente, aprirlo nell'editor di librerie TinyCAD e sistemare manualmente il posizionamento del testo, i tratti o gli attributi.

## Riepilogo
{: #summary}

L'importazione di KiCad in TinyCAD è pensata per trasferire rapidamente in TinyCAD le moderne librerie di simboli KiCad, soprattutto i simboli schematici standard composti da pin, testo e primitive di disegno semplici. Funziona al meglio con file `.kicad_sym` ed è particolarmente utile se si desidera:

- inserire un simbolo direttamente nel disegno corrente, oppure
- migrare simboli KiCad selezionati in una libreria TinyCAD per poterli riutilizzare

Per tutto ciò che è più avanzato, è prevedibile dover effettuare una breve sistemazione manuale dopo l'importazione.

## Pagine correlate
{: #related-pages}

- [Modificare un simbolo](../Editing-a-Symbol/)
- [Usare le librerie di simboli](../Using-Symbol-Libraries/)
