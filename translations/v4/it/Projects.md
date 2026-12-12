---
layout: default
---
# Aprire una cartella di progetto
{: #open-a-project-folder}
{: #open-a-project-and-manage-files}

Tieni disegni, librerie e schede tecniche insieme. Riaprendo il progetto ritroverai i file su cui stavi lavorando.

<div id="open-switch-or-close-a-project" class="manual-tabset" data-tabset="product-mode" data-modes="browser desktop workspace" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Browser
{: #browser}
{: #browser-cloud-storage}

#### Aprire un progetto cloud
{: #open-a-cloud-project}

1. Scegli **File → Apri progetto…**.
2. Seleziona Google Drive, OneDrive o Dropbox. Se richiesto, scegli **Connetti a** e accedi.
3. Seleziona una cartella e scegli **Apri progetto**. Per iniziare da zero, scegli **Nuovo progetto**, inserisci un nome e seleziona **Crea e apri**.

<details markdown="1">
<summary>Quali cartelle può vedere TinyCAD?</summary>

La finestra di dialogo elenca le cartelle di primo livello idonee nell'archivio accessibile del provider selezionato: **Il mio Drive** per Google Drive oppure la cartella dell'app di TinyCAD per OneDrive e Dropbox. Un progetto può contenere sottocartelle, che puoi esplorare da **File** dopo aver aperto il progetto.

Drive concede a TinyCAD l'accesso a singoli elementi. Il selettore dei progetti e l'albero dei file mostrano gli elementi a cui TinyCAD può accedere, compresi i file che crea. Per importare in un nuovo progetto Drive un insieme di disegni esistente, scarica i file sul computer e trascinali in **File**. Vedi [limiti di accesso al cloud](../Cloud-storage/#which-files-can-tinycad-access).

Per i singoli file locali, usa **File → Apri**. Vedi [archiviazione cloud](../Cloud-storage/) per informazioni su autorizzazioni dell'account, cambio di account e privacy.

</details>

<details markdown="1">
<summary>Spostare un progetto cloud nel Cestino</summary>

Chiudi prima il progetto. Passa il puntatore sulla riga della cartella oppure selezionala con la tastiera, quindi seleziona l'icona del cestino. La richiesta di conferma sostituisce l'elenco delle cartelle. Digita esattamente il nome del progetto e scegli **Sposta nel Cestino** per inviare la cartella e il suo contenuto nell'area degli elementi eliminati del provider. Usa **Indietro** per tornare all'elenco.

</details>

### App desktop
{: #desktop-app}
{: #desktop}

#### Aprire un progetto locale
{: #open-a-local-project}

1. Crea una cartella dedicata nel gestore file oppure scegline una esistente.
2. In TinyCAD, scegli **File → Apri cartella progetto…** e seleziona la cartella.

Puoi anche aprire un file **.tcproject** esistente dal gestore file. L'app desktop supporta progetti su Windows, macOS e Linux.

### Workspace
{: #workspace}
{: #workspace-edition}

#### Aprire un progetto Workspace
{: #open-a-workspace-project}

I progetti Workspace usano il file system del server configurato, non una connessione a Google Drive, OneDrive o Dropbox. Apri o crea una cartella di progetto usando il selettore dei progetti Workspace.

Usa il menu **Impostazioni** della barra degli strumenti per scegliere **All'avvio, riapri il progetto recente** oppure **All'avvio, apri un disegno vuoto**.

</div>

## Lavorare con i file di progetto
{: #work-with-project-files}
{: #the-project-workspace}

Usa **File** per aprire un disegno. Le schede sopra l'editor consentono di passare da un file all'altro. Le schede sotto il disegno consentono di passare da un foglio all'altro.

![TinyCAD Desktop con l'albero dei file di progetto a sinistra e le schede dei file dell'amplificatore e README sopra l'editor](/v4/Images/projects/workspace.png)

*File elenca tutto il contenuto della cartella di progetto. Le schede in alto mostrano i file attualmente aperti.*

La barra degli strumenti a sinistra consente di passare da una vista all'altra.

| Pulsante | Elemento visualizzato |
| --- | --- |
| **File** | L'albero delle cartelle del progetto |
| **Git** | [Controllo del codice sorgente](../Project-Source-Control/) in Desktop |
| **Librerie** | Il browser della libreria di simboli, comprese le librerie personalizzate del progetto |
| **Gerarchia** | La [gerarchia](../Hierarchical-Designs/) del disegno attivo e il selettore **File di progetto figlio**. Usa **+** nell'intestazione del selettore per [aggiungere un foglio simbolo](../Hierarchical-Designs/#create-a-child-drawing). |

Un punto su una scheda indica che il file contiene modifiche non salvate. **Salva** salva il file attivo. Usa **Salva tutto** a destra delle schede dei file per salvare le modifiche a tutti i file di progetto aperti.

## Pannello File
{: #files-panel}

Espandi le cartelle con le frecce accanto ai nomi. Fai clic su un file per visualizzarne l'anteprima. L'anteprima può essere sostituita da un'altra finché non modifichi il file o non fai doppio clic per mantenere aperta la scheda. Fai clic con il tasto destro su una scheda per visualizzare comandi come **Fissa**, **Chiudi tutte le altre** e **Chiudi tutte**.

- **Nuovo file** crea uno schema, una libreria di simboli, un file di testo o un altro tipo supportato. **Nuova cartella** crea una sottocartella.
- Fai clic con il tasto destro su un file o una cartella per visualizzare comandi come **Rinomina**, **Taglia**, **Copia**, **Incolla** ed **Elimina**. In Desktop, usa **Mostra in Esplora file**, **Mostra nel Finder** o **Mostra nel gestore file** per aprire la posizione dell'elemento. Nell'archiviazione cloud del browser, fai clic con il tasto destro su un file e scegli **Scarica** per salvarne una copia locale.
- Apri PDF e immagini accanto al disegno come riferimento. I file Markdown dispongono delle schede **Anteprima** e **Sorgente**. I file CSV si aprono nella vista **Tabella** e dispongono di una scheda **Testo** per la modifica.
- Usa **Aggiorna file** se l'albero non ha rilevato una modifica effettuata fuori da TinyCAD.

### Aggiungere file tramite trascinamento
{: #add-files-by-dragging-and-dropping}

1. Apri un progetto e seleziona **File** nella barra degli strumenti a sinistra.
2. Nel gestore file del computer, seleziona uno o più file.
3. Trascinali su una riga di cartella per copiarli in quella cartella oppure su uno spazio vuoto nel pannello **File** per copiarli nella cartella di primo livello del progetto. La destinazione viene evidenziata mentre ci trascini sopra.

TinyCAD lascia i file originali nella posizione iniziale. Per copiare il contenuto di una cartella locale, crea prima la destinazione in **File**, quindi apri la cartella locale e trascina i file al suo interno. Per **spostare** un file già presente nel progetto, trascina la relativa riga nel pannello **File** sulla cartella di destinazione.

## Cambiare progetto, riaprirlo o chiuderlo
{: #switch-reopen-or-close-a-project}
{: #return-to-a-project}

In **File**, seleziona un disegno esistente oppure usa **Nuovo file → Schema (.dsn)** per iniziarne uno. Usa **Progetti recenti** nella pagina iniziale o nel menu **File** per riaprire un progetto. I disegni aperti all'interno di un progetto sono rappresentati dal progetto in questi elenchi. La pagina iniziale e il menu File elencano anche i disegni autonomi aperti di recente. In modalità Project, puoi usare **Apri cartella progetto…** nella barra degli strumenti a sinistra per cambiare progetto.

**File → Apri** rimane disponibile mentre un progetto è aperto. I file all'interno del progetto si aprono nelle sue schede; quelli al di fuori si aprono in una finestra di TinyCAD separata o in un'altra scheda del browser, senza chiudere il progetto. **Apri recenti** segue la stessa regola nelle edizioni browser, Desktop e Workspace.

Prima di aprire un'altra cartella di progetto, salva o chiudi i file con modifiche non salvate. TinyCAD impedisce il cambio se ci sono modifiche non salvate aperte. Quando il cambio riesce, i file precedenti vengono chiusi e vengono ripristinate le schede del nuovo progetto, se lo avevi già aperto.

Usa **Chiudi progetto** nella barra degli strumenti a sinistra per tornare all'editor di disegni singoli. Salva i file da conservare prima di chiudere il progetto.

### Video dimostrativo
{: #video-walkthrough}

{% include video-player.html src="/v4/videos/projects/project-workspace.mp4" poster="/v4/Images/projects/workspace.png" caption="Apri l'amplificatore incluso come progetto, passa dallo schema al README e poi chiudi il progetto." %}

## Generare una distinta base
{: #generate-a-bill-of-materials}

Genera una [distinta base](../Bill-Of-Materials/#project-mode) dallo schema attivo per aprire una scheda CSV separata e non salvata. La distinta base di uno schema principale include i componenti dei disegni collegati. Salva il CSV per conservarlo nel progetto e salva lo schema per conservare le impostazioni delle colonne.

<aside class="manual-ai-callout" markdown="1">

**Assistente IA · TinyCAD Desktop**

**Cercare componenti e prezzi per la distinta base**

Apri lo schema che contiene i componenti e chiedi all'assistente di cercare i prezzi. Salva ogni disegno modificato, quindi genera la distinta base combinata dallo schema principale.

[Connettere l'assistente IA ](../AI-Setup/)
[Cercare i prezzi dei componenti e generare una distinta base](../AI-Tasks/#research-parts-for-a-bill-of-materials)

</aside>

## Librerie di progetto
{: #project-libraries}

Conserva i file `.tclib` condivisi nella cartella di progetto, così potranno essere trasferiti insieme ai disegni. In **File**, fai clic con il tasto destro su una libreria e scegli **Aggiungi alle librerie personalizzate**. Puoi anche aprire **Librerie → Le mie librerie** e usare il comando per aggiungere una libreria. Il selettore dei file si apre nella cartella del progetto.

TinyCAD registra l'elenco delle librerie personalizzate del progetto nel suo file `.tcproject`. Salva l'elenco iniziale quando modifichi il progetto per la prima volta e registra le modifiche quando aggiungi o rimuovi esplicitamente una libreria. Le librerie all'interno del progetto vengono registrate con percorsi relativi; quando condividi il progetto, mantieni la stessa struttura delle cartelle. Vedi [Librerie personalizzate](../Custom-symbol-libraries/).

## Quando usare un progetto
{: #when-to-use-a-project}

- **Tenere insieme un progetto e i relativi riferimenti.** Inserisci schemi, schede tecniche, tabelle di cablaggio, note ed esportazioni in un'unica cartella. Aprili accanto al disegno mentre lavori.
- **Riutilizzare un circuito in più punti.** Inserisci un circuito, come un alimentatore o uno stadio amplificatore, in un disegno dedicato, quindi posizionalo come blocco in uno schema principale. Vedi [Progetti gerarchici](../Hierarchical-Designs/).
- **Spostare un progetto esistente o inviarne una copia.** [Raccogli i disegni e le librerie e verifica la copia](../Share-projects/).
- **Tenere traccia delle modifiche con Git.** Esamina i file modificati, conferma le revisioni e lavora con i rami dal [pannello Controllo del codice sorgente](../Project-Source-Control/). Git è facoltativo.

Per un singolo disegno, puoi usare **File → Apri**. Se ti serve solo più spazio all'interno di quel disegno, aggiungi [altri fogli](../Multiple-Sheet-Drawings/) allo stesso file.

[Confrontare disegni singoli, fogli e progetti](../Organising-designs/) oppure [confrontare le edizioni](../Feature-Differences/).
