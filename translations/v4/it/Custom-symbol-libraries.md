---
layout: default
---
# Aggiungere e creare librerie personalizzate
{: #add-and-create-custom-libraries}

Questa pagina tratta le operazioni a livello di libreria: aggiungere librerie a TinyCAD, aprirle per modificarle, creare nuovi file di libreria ed eseguire semplici operazioni di gestione dei simboli, come aggiungerli, duplicarli, rinominarli ed eliminarli.

Per sfogliare le librerie e inserire simboli in un disegno, vedere [Uso delle librerie di simboli](../Using-Symbol-Libraries/). Per disegnare o modificare il simbolo stesso, inclusi i pin e le proprietà del simbolo, vedere [Modifica di un simbolo](../Editing-a-Symbol/).

I file di libreria usano l'estensione `.tclib` e possono essere archiviati sul computer oppure, con una connessione cloud, in Google Drive, Microsoft OneDrive o Dropbox. Le librerie di OneDrive e Dropbox devono trovarsi nella cartella dedicata dell'app TinyCAD. Sono compatibili tra la versione desktop di TinyCAD e quella per browser.

È inoltre possibile caricare librerie create con la versione legacy v3 di TinyCAD.

<aside class="manual-ai-callout" markdown="1">

**Assistente IA · TinyCAD Desktop**

**Genera simboli per la tua libreria**

Apri una libreria personalizzata e allega le schede tecniche dei componenti. Chiedi all'assistente di aggiungere simboli modificabili in piccoli gruppi, così potrai controllare ogni package e numero di pin.

[Connettere l'assistente IA](../AI-Setup/)
[Aggiungere simboli a una libreria](../AI-Tasks/#build-a-reusable-library)

</aside>

<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Browser
{: #browser}

#### Aprire una libreria esistente da un file locale
{: #open-an-existing-library-from-a-local-file}

1. Apri un'altra scheda/finestra di TinyCAD web.
2. Usa **Apri** per aprire un file di libreria `.tclib`.
3. Tieni aperta quella scheda mentre lavori con la libreria.

Una volta aperta la libreria, puoi sfogliarla o trascinare simboli da quella finestra nel disegno, oppure modificare le definizioni dei simboli nella libreria.

#### Rendere disponibile una libreria di OneDrive o Dropbox
{: #make-a-onedrive-or-dropbox-library-available}

Connetti il provider dal menu dell'account. Copia il file `.tclib` nella cartella dedicata dell'app TinyCAD o in una sottocartella del progetto, quindi aprilo con **File → Apri**. Le librerie esterne alla cartella dell'app non sono accessibili. Per gli elenchi di librerie specifici di un progetto, vedere [Progetti](../Projects/).

#### Rendere disponibile una libreria di Google Drive
{: #make-a-google-drive-library-available}

Se hai già librerie create con TinyCAD desktop, concedi a TinyCAD web l'accesso a ciascuna di esse:

1. In Google Drive, fai clic con il pulsante destro del mouse sul file `.tclib`.
2. Scegli **Apri con -> TinyCAD**.

<img src="/v4/Images/media2/image1.png" alt="Google Drive context menu showing Open with TinyCAD for a library file" style="width: 6.26806in; height: 4.54514in;" />

Ripeti questa operazione per **ogni** libreria che vuoi rendere disponibile.

Questa azione apre la libreria per la modifica. Se ti serve solo accedervi, puoi chiudere la scheda/finestra in seguito.

**Nota:** Google Drive a volte può distinguere tra maiuscole e minuscole. Se `TinyCAD` non compare in **Apri con**, assicurati che `.tclib` sia in minuscolo.

Torna alla sessione di disegno:

1. Apri **Le mie librerie**.
2. Fai clic su **Aggiorna** accanto a **Le mie librerie**.

<img src="/v4/Images/media2/image2.png" alt="My Libraries panel with the Refresh button used to reload available libraries" />

Dopo l'aggiornamento, le librerie vengono elencate:

<img src="/v4/Images/media2/image4.png" alt="My Libraries panel listing available custom symbol libraries"  />

Puoi sfogliare le librerie espandendole:

<img src="/v4/Images/media2/image3.png" alt="Library browser showing symbol search results and a preview button"  />

#### Creare una nuova libreria
{: #creating-a-new-library}

Usa la voce di menu **Nuova libreria personalizzata**:

<img src="/v4/Images/media2/image5.png" alt="Menu with the New Custom Library command"/>

#### Modificare una libreria
{: #edit-a-library}

Modifica una libreria esistente aprendola in TinyCAD web tramite il pulsante **Modifica** sulla libreria.

### App Desktop
{: #desktop-app}

#### Aggiungere o rimuovere librerie
{: #add-or-remove-libraries}

Prima di poter usare i simboli di una libreria, è necessario aggiungere la libreria all'elenco in **Le mie librerie**.

![Pannello laterale Le mie librerie](/v4/Images/media/image9.png)

Per aggiungere una libreria a questo elenco, fai clic su **Aggiungi**. Verrà visualizzata una finestra di selezione dei file. Seleziona un file di libreria con estensione `.tclib`.

Per rimuovere una libreria dall'elenco, fai clic sull'icona di modifica della libreria per aprire la finestra di dialogo della libreria, quindi fai clic su **Rimuovi**. Il file non viene eliminato: viene soltanto rimosso dall'elenco.

#### Modificare una libreria
{: #edit-a-library-1}

Usa la finestra di dialogo per la modifica delle librerie per selezionare la libreria e fai clic su **Modifica**. Si apre una nuova finestra con una vista in miniatura della libreria.

![Editor di librerie con miniature dei simboli](/v4/Images/media/image10.png)

Usa la finestra di modifica della libreria per:

- Visualizzare le miniature dei simboli presenti nella libreria
- Aggiungere nuovi simboli alla libreria
- Eliminare, duplicare e rinominare i simboli nella libreria
- Modificare la grafica, i pin, i nomi e gli attributi di un simbolo
- Spostare simboli da una libreria all'altra

Seleziona un simbolo facendo clic su di esso. Una volta selezionato, puoi modificarlo nella finestra principale oppure usare i comandi per duplicarlo o eliminarlo.

Al termine della modifica della libreria, salvala con i normali comandi **Salva** o **Salva con nome**.

Per il flusso di lavoro di modifica a livello di simbolo, vedere [Modifica di un simbolo](../Editing-a-Symbol/).

#### Creare una nuova libreria di simboli
{: #creating-a-new-symbol-library}

Usa il pulsante **Nuovo** nel pannello delle librerie. Si aprirà una nuova finestra con una libreria vuota.

</div>

[Aggiungi la libreria a un progetto](../Projects/#project-libraries) per condividerla con il disegno. Su Desktop, [organizza l'elenco delle librerie in cartelle](../Library-Folders/).
