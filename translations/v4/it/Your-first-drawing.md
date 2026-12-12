---
layout: default
---
# Disegna il tuo primo circuito
{: #draw-your-first-circuit}

Collega una batteria, un resistore e un LED. Poi controlla il cablaggio e salva il disegno come PDF.

<div class="example-circuit" id="example-circuit">
  <img src="/v4/Images/media/image1.png" alt="Battery, resistor and LED connected in a loop" />
  <div><strong>Il circuito completato</strong>
    <a href="/v4/examples/First%20Drawing.dsn" download><i class="bi bi-download" aria-hidden="true"></i> Scarica l'esempio (.dsn)</a>
  </div>
</div>

## Posiziona i componenti
{: #place-the-components}
{: #symbol-libraries}

1. Scegli **Nuovo disegno** nella pagina di benvenuto.
2. Cerca **battery** nel selettore dei simboli. Trascina **Multi Cell Battery** sul foglio.
3. Cerca **resistor** e **LED**. Posizionane uno per tipo, quindi premi <kbd>Esc</kbd>.

<details markdown="1">
<summary>Ruota, capovolgi o riposiziona un componente</summary>

Consulta [ricerca dei componenti](../Symbols/) se manca un componente.

Usa i controlli di rotazione/capovolgimento della barra degli strumenti per orientare i simboli:

<img src="/v4/Images/media/image5.png" alt="Rotate and flip controls used to change symbol orientation" />

Se commetti un errore, usa Annulla/Ripristina:

<img src="/v4/Images/media/image6.png" alt="Undo and Redo toolbar buttons" />

Il disegno dovrebbe essere simile a:

<img src="/v4/Images/media/image7.png" alt="Battery, resistor, and LED symbols placed on the drawing before wiring" style="width: 3.76042in; height: 2.52083in;" />

</details>

## Collega il circuito
{: #wire-the-circuit}
{: #wiring-up-a-circuit}

1. Seleziona lo strumento **Filo**.
2. Fai clic su un terminale della batteria per iniziare un filo.
3. Spostati sul terminale del resistore e fai di nuovo clic per posizionare il filo.
4. Collega l'altro terminale del resistore a un pin del LED. Collega il pin rimanente del LED al terminale libero della batteria. Segui l'orientamento dell'esempio.
5. Premi **Esc** per terminare il cablaggio.

I fili si agganciano ai punti di connessione validi dei simboli. Un cerchio rosso indica una posizione di aggancio.

Suggerimento: premi `W` sulla tastiera per tornare rapidamente alla modalità filo.

Dopo aver completato il cablaggio, il risultato dovrebbe essere simile a:

<img src="/v4/Images/media/image8.png" alt="Example circuit after the battery, resistor, and LED have been wired together" style="width: 3.40625in; height: 2.38542in;" />

## Imposta valori e riferimenti
{: #set-values-and-references}
{: #annotating-the-drawing}

I simboli richiedono valori e riferimenti dei componenti. In TinyCAD, di solito
si tratta dei campi **Name** e **Ref** del simbolo.

1. Fai clic sulla batteria.
2. Vai al pannello **Symbol** in basso.
3. Modifica `BATTERY_2` in `9V`.
4. Modifica il riferimento in `B1`. La libreria Analog inizia con `B?`.

Ripeti per gli altri componenti:

- Resistore: Name `1K`, Ref `R1`
- LED: Name `Red Led`, Ref `D1`

Se un nome/riferimento è nascosto, usa le caselle di controllo per mostrare o nascondere il testo
nel disegno.

## Video dimostrativo
{: #video-walkthrough}

Il video usa la libreria Analog e [Point-to-Point Wire](../Wires/#auto-routing) per instradare automaticamente ogni connessione. La tua libreria potrebbe usare nomi di simboli diversi.

{% include video-player.html src="/v4/videos/tasks/first-circuit.mp4" poster="/v4/videos/tasks/first-circuit.jpg" width=1280 height=880 caption="Posiziona e collega B1, R1 e D1, controlla tutte e tre le reti, riapri il disegno scaricato ed esporta un PDF." %}

## Controlla le tre connessioni
{: #check-the-three-connections}

Deseleziona tutto. Nel pannello inferiore, passa da **Symbols** a [Netlist](../Netlist-Editor/). Cerca tre connessioni separate. Passa il puntatore su ogni riga e segui l'evidenziazione.

| Connessione | Componenti previsti |
| --- | --- |
| Batteria al resistore | B1 e R1 |
| Resistore al LED | R1 e D1 |
| LED alla batteria | D1 e B1 |

Se manca una coppia o tutti e tre i componenti condividono un unico filo, [controlla le estremità dei fili](../Connection-problems/). Nella versione Desktop puoi anche [eseguire il controllo delle regole di progettazione](../Design-Rules-Check/).

## Caricamento e salvataggio
{: #loading-and-saving}

<div class="manual-tabset" data-tabset="product-mode" data-modes="browser browser-cloud desktop" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### File locali nel browser
{: #browser-local-files}

Scegli **Save As** o **Save** nella barra degli strumenti. Se richiesto, inserisci **First Drawing** e mantieni l'estensione suggerita da TinyCAD. Se il browser scarica una copia, controlla il nome del file nella cartella Download. Nel video, la copia viene riaperta come **First Drawing.dzn**.

<img src="/v4/Images/media/image2.png" alt="The toolbar buttons for Save and Save As"  />

### Archiviazione cloud nel browser
{: #browser-cloud-storage}

Il tuo primo disegno è completo. Per rinominarlo:

1. Fai clic sul nome del disegno in alto (ad esempio `tCad1.dsn`).
2. Rinominalo in `First Drawing.dsn`.
3. Premi Invio.

<img src="/v4/Images/media/image13.png" alt="Editable drawing title field used to rename the current design" style="width: 4.15625in; height: 0.92708in;" />

Collega Google Drive, Microsoft OneDrive o Dropbox dal menu dell'account, quindi usa l'icona **Save**. OneDrive e Dropbox salvano nella cartella dell'app TinyCAD. Usa **File → Open** o **Open Recent** per riaprire un disegno. Consulta [Archiviazione cloud](../Cloud-storage/) per informazioni su autorizzazioni e cartelle di progetto.

Dopo aver effettuato l'accesso a Google Drive in TinyCAD e aver concesso l'autorizzazione per l'integrazione del menu, puoi usare **Open with TinyCAD** direttamente da Drive.

Per caricarlo di nuovo da Google Drive:

1. Apri <https://drive.google.com/drive/>.
2. Individua il disegno.
3. Fai clic con il pulsante destro e scegli **Open with → TinyCAD**.

<img src="/v4/Images/media/image14.png" alt="Google Drive context menu showing Open with TinyCAD for a drawing file" style="width: 5.09138in; height: 3.90625in;" />

Puoi anche rinominare ed eliminare i progetti TinyCAD in Google Drive.

### App Desktop
{: #desktop-app}

Il tuo primo disegno è completo. Per salvarlo dall'app desktop:

1. Apri **File → Save As**.
2. Scegli una cartella sul computer.
3. Salva il disegno come `First Drawing.dsn`.

Per caricarlo di nuovo in seguito:

1. Apri **File → Open**.
2. Sfoglia fino a `First Drawing.dsn`.
3. Seleziona il file e aprilo.

TinyCAD Desktop e TinyCAD Web aprono entrambi lo stesso file .dsn. Puoi scaricare una copia dall'archiviazione cloud e aprirla sul computer.

</div>

## Riapri il disegno e crea un PDF
{: #reopen-the-drawing-and-make-a-pdf}

1. [Riapri la copia salvata](../Save-and-share/) e controlla che B1, R1 e D1 abbiano ancora i valori impostati.
2. Scegli **File → Export → Export to PDF**. Nel browser, usa il visualizzatore PDF per salvare una copia.
3. Apri il PDF. Controlla che tutti e tre i valori siano leggibili e che il circuito rientri nella pagina. [Modifica le dimensioni della pagina](../Page-Size/) ed esporta di nuovo, se necessario.

Conserva il disegno per poterlo modificare. Poi [disegna un circuito più grande](../User-guide/), [esplora un progetto](../Organising-designs/) o [esegui una simulazione con un partitore già pronto](../First-simulation/).
