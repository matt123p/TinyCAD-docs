---
layout: default
---
# Progetti
{: #projects}

La modalità Progetto mantiene disegni, librerie di simboli e file di supporto in un'unica cartella. Usa il pannello **File** per sfogliarli, le schede dei file per passare da un file aperto all'altro e **Gerarchia** per lavorare con gli schemi collegati.

La modalità Progetto è disponibile in **TinyCAD v4 Desktop** per Windows, macOS e Linux, in **TinyCAD Web con Google Drive, Microsoft OneDrive o Dropbox** e nell'edizione Workspace basata sul filesystem. Desktop include anche il [controllo del codice sorgente Git](../Project-Source-Control/). L'edizione del browser con file locali apre singoli disegni. Vedi [Differenze tra funzionalità](../Feature-Differences/).

## Quando usare un progetto
{: #when-to-use-a-project}

- **Tieni insieme un progetto e i suoi riferimenti.** Metti schemi, schede tecniche, tabelle di cablaggio, note ed esportazioni in un'unica cartella. Aprili accanto al disegno mentre lavori.
- **Riutilizza un circuito in più punti.** Metti un circuito, come un alimentatore o un canale amplificatore, in un disegno separato, quindi inseriscilo come blocco in uno schema principale. Vedi [Progetti gerarchici](../Hierarchical-Designs/).
- **Tieni traccia delle modifiche con Git.** Esamina i file modificati, conferma le revisioni e lavora con i rami dal [pannello Controllo del codice sorgente](../Project-Source-Control/). Git è facoltativo.

Per un singolo disegno, puoi usare **File → Apri**. Se ti serve solo più spazio all'interno di quel disegno, aggiungi [altri fogli](../Multiple-Sheet-Drawings/) allo stesso file.

## Aprire, cambiare o chiudere un progetto
{: #open-switch-or-close-a-project}

### Desktop
{: #desktop}

Crea una cartella dedicata nel file manager oppure scegli una cartella esistente. In TinyCAD, seleziona **File → Apri cartella progetto…**, quindi seleziona la cartella. Se il progetto contiene già un file `.tcproject`, puoi anche aprirlo dal file manager.

### Archiviazione cloud nel browser
{: #browser-cloud-storage}

Scegli **File → Apri progetto…** e seleziona un provider nel selettore dei progetti. Se devi accedere, usa il pulsante **Connetti a** del provider nel selettore. Vedi [Archiviazione cloud](../Cloud-storage/) per informazioni su autorizzazioni dell'account, cambio provider e privacy.

La finestra di dialogo elenca le cartelle di primo livello idonee nell'archiviazione accessibile del provider selezionato: **Il mio Drive** per Google Drive oppure la cartella dell'app TinyCAD per OneDrive e Dropbox. Un progetto può contenere sottocartelle, che puoi esplorare da **File** dopo aver aperto il progetto.

- **Aprire un progetto esistente.** Seleziona una cartella e scegli **Apri progetto**, oppure fai doppio clic sulla cartella.
- **Creare un progetto.** Scegli **Nuovo progetto**, inserisci un nome e seleziona **Crea e apri**. TinyCAD crea la cartella direttamente nella radice accessibile selezionata del provider.
- **Eliminare un progetto.** Passa il puntatore sulla riga della cartella oppure selezionala con la tastiera, quindi seleziona l'icona del cestino. La conferma sostituisce l'elenco delle cartelle. Digita esattamente il nome del progetto e scegli **Sposta nel cestino** per inviare la cartella e il suo contenuto nell'area degli elementi eliminati del provider. Usa **Indietro** per tornare all'elenco. Chiudi il progetto corrente prima di eliminarlo.

Drive concede a TinyCAD l'accesso a singoli elementi. Il selettore dei progetti e l'albero dei file mostrano gli elementi a cui TinyCAD può accedere, compresi i file che crea. Per trasferire un insieme di disegni esistente in un nuovo progetto Drive, scarica i file sul computer e trascinali in **File**. Vedi [limiti dell'accesso cloud](../Cloud-storage/#which-files-can-tinycad-access).

### Edizione Workspace
{: #workspace-edition}

I progetti Workspace usano il filesystem del server configurato, non una connessione a Google Drive, OneDrive o Dropbox. Apri o crea una cartella di progetto usando il selettore dei progetti Workspace.

Usa il menu **Impostazioni** della barra degli strumenti per scegliere **All'avvio, riapri il progetto recente** oppure **All'avvio, apri un progetto vuoto**.

### Tornare a un progetto
{: #return-to-a-project}

In **File**, seleziona un disegno esistente oppure usa **Nuovo file → Schema (.dsn)** per iniziarne uno. Usa **Progetti recenti** nella pagina di benvenuto o nel menu **File** per riaprire un progetto. I disegni aperti all'interno di un progetto sono rappresentati dal progetto in questi elenchi. La pagina di benvenuto e il menu File elencano anche i disegni autonomi recenti. In modalità Progetto, puoi usare **Apri cartella progetto…** sulla barra degli strumenti a sinistra per cambiare progetto.

**File → Apri** rimane disponibile mentre è aperto un progetto. I file all'interno del progetto si aprono nelle relative schede; i file esterni si aprono in una finestra TinyCAD o scheda del browser separata, senza chiudere il progetto. **Apri recenti** segue la stessa regola nelle edizioni browser, Desktop e Workspace.

Prima di aprire un'altra cartella di progetto, salva o chiudi i file con modifiche non salvate. TinyCAD impedisce il cambio finché è aperto del lavoro non salvato. Quando il cambio riesce, i file precedenti vengono chiusi e vengono ripristinate le schede del nuovo progetto, se lo avevi già aperto in precedenza.

Usa **Chiudi progetto** sulla barra degli strumenti a sinistra per tornare all'editor di un singolo disegno. Salva i file che vuoi conservare prima di chiudere il progetto.

### Guida video
{: #video-walkthrough}

{% include video-player.html src="/v4/videos/projects/project-workspace.mp4" poster="/v4/Images/projects/workspace.png" caption="Apri l'amplificatore incluso come progetto, passa dallo schema al README e poi chiudi il progetto." %}


## L'area di lavoro del progetto
{: #the-project-workspace}

![TinyCAD Desktop con l'albero dei file del progetto a sinistra e le schede dei file dell'amplificatore e README sopra l'editor](/v4/Images/projects/workspace.png)

*File elenca tutto ciò che si trova nella cartella del progetto. Le schede in alto mostrano i file attualmente aperti.*

La barra degli strumenti a sinistra consente di passare da una vista all'altra.

| Pulsante | Contenuto aperto |
| --- | --- |
| **File** | L'albero delle cartelle del progetto |
| **Git** | [Controllo del codice sorgente](../Project-Source-Control/) in Desktop |
| **Librerie** | Il browser delle librerie di simboli, comprese le librerie personalizzate del progetto |
| **Gerarchia** | La [gerarchia](../Hierarchical-Designs/) del disegno attivo e il selettore **File di progetto figlio**. Usa **+** nell'intestazione del selettore per [aggiungere un foglio di simboli](../Hierarchical-Designs/#create-a-child-drawing). |

Le schede dei file sopra l'editor consentono di passare da un file aperto all'altro. Le schede dei fogli sotto uno schema consentono di passare da un foglio all'altro all'interno di quel file. Un punto su una scheda indica che il file contiene modifiche non salvate. **Salva** salva il file attivo. Usa **Salva tutto** a destra delle schede dei file per salvare le modifiche in tutti i file di progetto aperti.

## Pannello File
{: #files-panel}

Espandi le cartelle con le frecce accanto ai nomi. Fai clic su un file per visualizzarne un'anteprima. Un'altra anteprima può sostituirla finché non modifichi il file o non fai doppio clic per mantenere aperta la scheda. Fai clic con il pulsante destro del mouse su una scheda per comandi come **Fissa**, **Chiudi tutte le altre** e **Chiudi tutto**.

- **Nuovo file** crea uno schema, una libreria di simboli, un file di testo o un altro tipo supportato. **Nuova cartella** crea una sottocartella.
- Fai clic con il pulsante destro del mouse su un file o una cartella per comandi come **Rinomina**, **Taglia**, **Copia**, **Incolla** ed **Elimina**. In Desktop, usa **Mostra in Esplora file**, **Mostra nel Finder** o **Mostra nel file manager** per aprire la posizione di un elemento. Nell'archiviazione cloud del browser, fai clic con il pulsante destro del mouse su un file e scegli **Scarica** per salvarne una copia locale.
- Apri PDF e immagini accanto al disegno come riferimento. I file Markdown hanno le schede **Anteprima** e **Sorgente**. I file CSV si aprono nella vista **Tabella** e hanno una scheda **Testo** per la modifica.
- Usa **Aggiorna file** se l'albero non ha rilevato una modifica effettuata al di fuori di TinyCAD.

### Aggiungere file con il trascinamento
{: #add-files-by-dragging-and-dropping}

1. Apri un progetto e seleziona **File** nella barra degli strumenti a sinistra.
2. Nel file manager del computer, seleziona uno o più file.
3. Trascinali su una riga di cartella per copiarli in quella cartella, oppure su uno spazio vuoto nel pannello **File** per copiarli nella cartella di primo livello del progetto. La destinazione viene evidenziata mentre la trascini.

TinyCAD lascia i file originali nella posizione corrente. Per copiare il contenuto di una cartella locale, crea prima la destinazione in **File**, quindi apri la cartella locale e trascina i relativi file. Per **spostare** un file già presente nel progetto, trascina la relativa riga all'interno del pannello **File** sulla cartella di destinazione.

## Generare una distinta base
{: #generate-a-bill-of-materials}

Genera una [Distinta base](../Bill-Of-Materials/#project-mode) dallo schema attivo per aprire una scheda CSV separata e non salvata. La distinta base di uno schema principale include i componenti dei disegni collegati. Salva il CSV per conservarlo nel progetto e salva lo schema per conservare le impostazioni delle colonne.

## Librerie del progetto
{: #project-libraries}

Conserva i file `.tclib` condivisi all'interno della cartella del progetto, così potranno essere trasferiti insieme ai disegni. In **File**, fai clic con il pulsante destro del mouse su una libreria e scegli **Aggiungi alle librerie personalizzate**. Puoi anche aprire **Librerie → Le mie librerie** e usare il comando per aggiungere una libreria. Il selettore dei file si apre nella cartella del progetto.

TinyCAD registra l'elenco delle librerie personalizzate del progetto nel file `.tcproject`. Salva l'elenco iniziale la prima volta che modifichi il progetto e registra le modifiche quando aggiungi o rimuovi esplicitamente una libreria. Le librerie contenute nel progetto vengono registrate con percorsi relativi, quindi mantieni la stessa struttura di cartelle quando condividi il progetto. Vedi [Librerie personalizzate](../Custom-symbol-libraries/).
