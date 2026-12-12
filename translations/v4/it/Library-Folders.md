---
layout: default
---
# Organizzare le librerie in cartelle
{: #organise-libraries-into-folders}

In **TinyCAD Desktop**, raggruppa le librerie in **My Libraries** per trovarle più facilmente. Questi gruppi organizzano il selettore. Per spostare i file delle librerie insieme a un progetto, consulta [librerie di progetto](../Projects/#project-libraries).

<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Browser
{: #browser}

Le cartelle delle librerie non sono supportate nella versione Browser di TinyCAD.

### App desktop
{: #desktop-app}

Le cartelle vengono salvate insieme all'elenco delle librerie, quindi la struttura viene mantenuta alla successiva apertura di TinyCAD.

Le cartelle delle librerie sono disponibili solo nell'app desktop.

Le modalità basate su browser mostrano comunque My Libraries, se supportato, ma non consentono di creare cartelle, raggrupparle o trascinarle.

![My Libraries nella versione desktop, con Circuit components espansa, una cartella Sensors and modules vuota e librerie Unfiled.](../Images/library-folders/folders-overview.png){: width="460" style="max-width: 100%;"}

#### Operazioni disponibili
{: #what-you-can-do}

- Creare cartelle per raggruppare librerie correlate
- Rinominare le cartelle
- Eliminare le cartelle
- Riordinare le cartelle trascinandole
- Spostare le librerie tra cartelle trascinandole
- Aggiungere più file di libreria esistenti in una sola operazione
- Aggiungere librerie direttamente nella cartella attualmente selezionata

Le librerie non assegnate a una cartella vengono visualizzate nella sezione Unfiled.

#### Creare una cartella
{: #create-a-folder}

1. Apri il pannello Libraries.
2. Passa a My Libraries.
3. Seleziona il pulsante delle cartelle nell'intestazione del pannello.
4. Inserisci un nome per la nuova cartella, ad esempio `Project libraries`.
5. Scegli **Add**.

![Finestra di dialogo per la creazione di una cartella, con Project libraries inserito e il pulsante Add pronto per confermare.](../Images/library-folders/folder-create.png){: width="600" style="max-width: 100%;"}

La nuova cartella viene visualizzata nell'elenco delle librerie e può essere selezionata immediatamente.

#### Selezionare una cartella
{: #select-a-folder}

Fai clic su una riga di cartella per selezionarla.

La cartella selezionata viene utilizzata quando aggiungi librerie esistenti.

Se fai clic su una libreria, TinyCAD seleziona automaticamente la cartella a cui appartiene. In questo modo è chiaro dove verranno collocate le librerie aggiunte.

#### Aggiungere librerie a una cartella
{: #add-libraries-to-a-folder}

1. Seleziona la cartella di destinazione in My Libraries.
2. Seleziona Add.
3. Scegli uno o più file di libreria esistenti.

Le librerie selezionate vengono aggiunte alla cartella selezionata.

![Project libraries selezionata in My Libraries, con un'area di rilascio vuota e il pulsante per aggiungere librerie nell'intestazione.](../Images/library-folders/folder-selected.png){: width="460" style="max-width: 100%;"}

Se non selezioni una cartella personalizzata, le librerie vengono aggiunte a Unfiled.

#### Spostare librerie tra cartelle
{: #move-libraries-between-folders}

Trascina una libreria dalla posizione attuale e rilasciala su un'altra cartella.

Puoi anche rilasciare una libreria su Unfiled per rimuoverla da una cartella personalizzata.

Se una cartella è vuota, TinyCAD mostra un'area di rilascio in cui puoi spostare le librerie.

![Sensor interfaces spostate da Unfiled a Sensors and modules, con i controlli per riordinare, rinominare e rimuovere la cartella selezionata visibili.](../Images/library-folders/folder-organise.png){: width="460" style="max-width: 100%;"}

#### Riordinare le cartelle
{: #reorder-folders}

Puoi riordinare le cartelle direttamente nel pannello.

1. Passa il puntatore sulla cartella da spostare.
2. Trascina il relativo indicatore di riordino.
3. Rilascia la cartella nella posizione di destinazione.

Il nuovo ordine viene salvato automaticamente.

#### Rinominare o eliminare una cartella
{: #rename-or-delete-a-folder}

I pulsanti delle azioni relative alla cartella vengono mostrati quando passi il puntatore sulla cartella o la selezioni.

- Seleziona **Rename folder** (l'icona a forma di matita) per rinominare la cartella. Inserisci il nuovo nome e scegli **Rename**.
- Seleziona **Remove folder** (l'icona del cestino) per rimuovere la cartella. Conferma con **Delete**.

![Finestra di dialogo per rinominare una cartella, che modifica Sensors and modules in Sensors and displays.](../Images/library-folders/folder-rename.png){: width="600" style="max-width: 100%;"}

Quando elimini una cartella, le librerie che contiene vengono spostate in Unfiled. I file delle librerie non vengono rimossi da TinyCAD.

#### Librerie Unfiled
{: #unfiled-libraries}

Unfiled è la posizione predefinita per le librerie non assegnate a una cartella personalizzata.

- Le nuove librerie vengono inserite in Unfiled se non è selezionata alcuna cartella personalizzata
- Le librerie contenute in una cartella eliminata vengono spostate in Unfiled
- Puoi trascinare le librerie da Unfiled in qualsiasi cartella personalizzata

Se non esistono cartelle personalizzate, TinyCAD mostra semplicemente l'elenco delle librerie senza un'intestazione Unfiled.

#### Note
{: #notes}

- Le modifiche all'organizzazione delle cartelle vengono salvate nella configurazione delle librerie salvata
- È possibile aggiungere più librerie contemporaneamente quando si scelgono file di libreria esistenti
- L'ordine delle cartelle e le assegnazioni delle librerie alle cartelle vengono mantenuti tra le sessioni

</div>

Per includere i file effettivi in un disegno, usa [librerie di progetto](../Projects/#project-libraries).
