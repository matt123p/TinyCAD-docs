---
layout: default
---
# Distinta base
{: #bill-of-materials}

<aside class="manual-ai-callout" markdown="1">

[Compila gli attributi della distinta base con AI](../AI-Assistant/#attach-datasheets-and-circuit-images)

Con una connessione a ChatGPT abilitata al web, chiedi all’assistente TinyCAD di cercare informazioni sui componenti e aggiornare gli attributi della distinta base nello schema aperto. Indica il sito web del fornitore preferito, così potrà cercarvi codici SKU, prezzi unitari e link ai prodotti.

</aside>

La distinta base (BOM) elenca i componenti presenti in uno schema, raggruppa quelli corrispondenti e calcola il totale dei prezzi inseriti. In [modalità Progetto](../Projects/), la generazione di una distinta base da uno schema principale include anche i componenti dei disegni collegati.

## Aggiungere informazioni di acquisto a un simbolo
{: #add-purchasing-information-to-a-symbol}

Seleziona un simbolo posizionato e apri **Aggiungi attributo (Add Attribute)** in **Proprietà simbolo (Symbol Properties)**. Scegli un campo dal menu, quindi inserisci il relativo valore nella tabella delle proprietà. Tutti i campi sono facoltativi.

| Attributo del simbolo | Cosa inserire |
| --- | --- |
| **Codice articolo del produttore** | Il codice articolo assegnato dal produttore. |
| **Note di acquisto** | Istruzioni per l’ordine, ad esempio una quantità minima d’ordine o un sostituto accettabile. |
| **Fornitore** | Il fornitore da cui si prevede di effettuare l’ordine. |
| **SKU** | Il codice d’ordine del fornitore. |
| **Prezzo** | Il prezzo di un singolo componente, usando il punto come separatore decimale, ad esempio `0.08`. Usa la stessa valuta in tutto il progetto. |
| **Link web** | Un link alla scheda del fornitore o alla pagina del prodotto del produttore. |

![Il menu Aggiungi attributo in Proprietà simbolo, con Note di acquisto e Codice articolo del produttore](/v4/Images/bom/symbol-attributes.png)

## Scegliere le colonne e generare la distinta base
{: #choose-columns-and-generate-the-bom}

1. In TinyCAD Desktop, scegli **Strumenti → Distinta base (Tools → Bill of Materials)** dal menu dell’applicazione. In TinyCAD Web o Workspace, scegli **File → Distinta base (Bill of Materials)** sulla barra degli strumenti dell’editor.
2. In **Scegli colonne distinta base (Choose BOM columns)**, usa **Aggiungi colonna (Add column)** per includere un campo. Trascina una riga usando la maniglia sul lato sinistro per cambiare l’ordine di output. Puoi anche usare le frecce su e giù. Passa il puntatore su una riga o selezionala per visualizzare le frecce e il pulsante del cestino, che rimuove la colonna.
3. Seleziona **Genera distinta base (Generate BOM)**. Salva lo schema per mantenere la selezione e l’ordine delle colonne nel relativo file `.dsn` o `.dzn`.

![Finestra di dialogo Scegli colonne distinta base con la riga Codice articolo del produttore selezionata e i pulsanti di spostamento e rimozione visibili](/v4/Images/bom/bom-columns.png)

Le colonne disponibili sono **Riferimento**, **Quantità**, **Nome**, **Fornitore**, **SKU**, **Codice articolo del produttore**, **Note di acquisto**, **Costo unitario**, **Link web** e **Costo totale**. **Costo unitario** deriva dall’attributo **Prezzo** del simbolo. **Costo totale** somma i prezzi di tutti i componenti della riga. Il **Totale generale** in fondo somma tutti i prezzi disponibili, compresi quelli dei componenti la cui colonna **Costo unitario** è nascosta. Se manca un prezzo, le celle di costo corrispondenti rimangono vuote.

### Come TinyCAD raggruppa i componenti
{: #how-tinycad-groups-parts}

I componenti fisici separati condividono una riga quando i loro valori corrispondono nelle colonne di dettaglio selezionate. **Riferimento**, **Quantità** e **Costo totale** vengono calcolati per il gruppo. Ad esempio, due resistori identici sono elencati come **R1, R2** con una quantità pari a **2**. Se i resistori hanno note di acquisto diverse, mostrando **Note di acquisto** ciascun resistore avrà una propria riga. Nascondendo questa colonna, possono condividere una riga se gli altri dettagli selezionati corrispondono.

Per un simbolo multiparte, TinyCAD conta una sola volta il package fisico. Se **U6A** e **U6B** differiscono solo per le note di acquisto, la distinta base mostra una sola riga **U6** e indica le note diverse per unità quando è selezionato **Note di acquisto**. Se differisce un altro dettaglio selezionato, TinyCAD mostra righe separate nell’ordine delle unità, ad esempio **U6A** e poi **U6B**. Solo la prima riga riporta la quantità e il costo.

## Modalità Normale (disegno autonomo)
{: #normal-mode-a-standalone-drawing}

La distinta base si apre come foglio **BOM** aggiuntivo nella finestra del disegno. Per conservare un file CSV separato, usa **Salva con nome (Save As)** sulla barra degli strumenti della distinta base. **Salva (Save)** è disponibile quando TinyCAD ha memorizzato una posizione di esportazione. Nella modalità file locale del browser, usa **Scarica distinta base (Download BOM)**. Seleziona **Chiudi distinta base (Close BOM)** per tornare allo schema.

![Foglio BOM autonomo con R1 e R2 raggruppati in quantità due, un costo totale di 0.16 e la barra degli strumenti BOM](/v4/Images/bom/standalone-bom.png)

## Modalità Progetto
{: #project-mode}

La distinta base si apre come scheda di un file **CSV** separato e non salvato, accanto allo schema. Il punto sulla scheda indica modifiche non salvate. Usa **Salva (Save)** o **Salva tutto (Save All)** per conservare il CSV nel progetto. Lo schema e il CSV sono file separati, quindi salva anche lo schema se vuoi mantenere le impostazioni della distinta base.

![Workspace del progetto con una scheda CSV non salvata dell’esempio Parts accanto allo schema sorgente e la distinta base aperta nella vista Tabella](/v4/Images/bom/project-bom.png)

### Visualizzare e ridimensionare le colonne CSV
{: #view-and-resize-csv-columns}

Per impostazione predefinita, i file CSV si aprono nella vista **Tabella**, con intestazioni di colonna che rimangono visibili durante lo scorrimento. Passa alla vista **Testo** per modificare il contenuto del CSV.

Le colonne hanno inizialmente una larghezza basata sul contenuto, limitata a circa 250 pixel. Trascina il bordo destro dell’intestazione di una colonna per ridimensionarla oppure porta lo stato attivo sul divisore e usa i tasti freccia sinistra e destra. Per una distinta base di progetto generata, ridimensiona le colonne mentre lo schema sorgente è aperto, quindi salva lo schema per riutilizzare tali larghezze la volta successiva che generi una distinta base da esso.

- Torna a [Disegno](../User-guide/)
- Torna all’[indice di v4](../CONTENTS/)
