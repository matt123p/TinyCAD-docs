---
layout: default
---
# Generare una distinta base
{: #generate-a-bill-of-materials}
{: #generate-and-cost-a-bill-of-materials}

Crea un elenco dei componenti dallo schema e salvalo come CSV. Includi i prezzi unitari per stimare il costo totale.

## Generare l’elenco dei componenti
{: #generate-the-parts-list}
{: #choose-columns-and-generate-the-bom}

1. Apri lo schema e [controlla la numerazione](../Annotate-Symbols/). Per un progetto con disegni collegati, apri lo **schema principale** per includere i componenti dei disegni secondari.
2. Scegli **Strumenti → Distinta base** in Desktop oppure **File → Distinta base** in TinyCAD Web e Workspace.
3. Seleziona **Aggiungi colonna** per includere i campi necessari. Trascina le righe per disporre le colonne nell’ordine desiderato.
4. Seleziona **Genera distinta base**. Verifica le quantità confrontandole con il disegno.

<aside class="manual-ai-callout" markdown="1">

**Assistente IA · TinyCAD Desktop**

**Cerca componenti e prezzi per la distinta base**

Con la ricerca web abilitata, chiedi all’assistente di trovare i codici dei fornitori e i prezzi unitari. Verifica i risultati prima che compili i campi per l’acquisto.

[Connettere l’assistente IA](../AI-Setup/)
[Calcolare i prezzi dei componenti e generare una distinta base](../AI-Tasks/#research-parts-for-a-bill-of-materials)

</aside>

![Finestra di dialogo Scegli colonne distinta base, con la riga Manufacturer Part Number selezionata e i relativi pulsanti di spostamento e rimozione visibili](/v4/Images/bom/bom-columns.png)

Usa le frecce su e giù per riordinare le colonne oppure il pulsante del cestino per rimuoverne una. Passa il puntatore su una riga o selezionala per visualizzare i controlli. Salva il disegno per mantenere le impostazioni delle colonne.

## Salvare il CSV
{: #save-the-csv}

### Disegno autonomo
{: #standalone-drawing}
{: #normal-mode-a-standalone-drawing}

La distinta base si apre come foglio **BOM** aggiuntivo nella finestra del disegno. Per conservare un CSV separato, usa **Salva con nome** nella barra degli strumenti della BOM. **Salva** è disponibile quando TinyCAD ha memorizzato una posizione di esportazione. Nella modalità file locale del browser, usa **Scarica BOM**. Seleziona **Chiudi BOM** per tornare allo schema.

![Foglio BOM autonomo che mostra R1 e R2 raggruppate con una quantità di due, un costo totale di 0.16 e la barra degli strumenti della BOM](/v4/Images/bom/standalone-bom.png)

### Modalità progetto
{: #project-mode}

La distinta base si apre come scheda di un file **CSV** separato e non salvato, accanto allo schema. Il punto sulla scheda indica la presenza di modifiche non salvate. Usa **Salva** o **Salva tutto** per conservare il CSV nel progetto. Lo schema e il CSV sono file separati: salva anche lo schema se vuoi mantenere le impostazioni della distinta base.

![Area di lavoro del progetto con la scheda CSV non salvata dell’esempio Parts accanto allo schema sorgente e la BOM aperta nella vista Tabella](/v4/Images/bom/project-bom.png)

#### Visualizzare e ridimensionare le colonne CSV
{: #view-and-resize-csv-columns}

Per impostazione predefinita, i file CSV si aprono nella vista **Tabella**, con intestazioni di colonna sempre visibili durante lo scorrimento. Passa a **Testo** per modificare il contenuto del CSV.

Inizialmente, la larghezza delle colonne si basa sul contenuto, fino a un massimo di circa 250 pixel. Trascina il bordo destro dell’intestazione di una colonna per ridimensionarla oppure seleziona il separatore e usa i tasti freccia Sinistra e Destra. Per una BOM di progetto generata, ridimensiona le colonne mentre lo schema sorgente è aperto, quindi salva lo schema per riutilizzare quelle larghezze la prossima volta che generi una BOM.

## Aggiungere informazioni di acquisto a un simbolo
{: #add-purchasing-information-to-a-symbol}

Seleziona un simbolo posizionato e apri **Aggiungi attributo** in **Proprietà simbolo**. Scegli un campo dal menu, quindi inserisci il relativo valore nella tabella delle proprietà. Tutti i campi sono facoltativi.

| Attributo del simbolo | Cosa inserire |
| --- | --- |
| **Manufacturer Part Number** | Il numero di parte assegnato dal produttore. |
| **Purchasing Notes** | Istruzioni per l’ordine, ad esempio una quantità minima ordinabile o un sostituto accettabile. |
| **Vendor** | Il fornitore da cui intendi ordinare. |
| **SKU** | Il codice d’ordine del fornitore. |
| **Price** | Il prezzo di un singolo componente, usando il punto come separatore decimale, ad esempio `0.08`. Usa la stessa valuta in tutto il progetto. |
| **Web Link** | Un collegamento alla scheda del prodotto del fornitore o alla pagina del prodotto del produttore. |

![Menu Aggiungi attributo in Proprietà simbolo, con Purchasing Notes e Manufacturer Part Number](/v4/Images/bom/symbol-attributes.png)

## Verificare il totale
{: #check-the-total}

Le colonne disponibili sono **Reference**, **Quantity**, **Name**, **Vendor**, **SKU**, **Manufacturer Part Number**, **Purchasing Notes**, **Unit Cost**, **Web Link** e **Total Cost**. **Unit Cost** deriva dall’attributo **Price** del simbolo. **Total Cost** somma i prezzi di tutti i componenti della riga. Il **Grand Total** in fondo somma i prezzi disponibili, compresi quelli dei componenti la cui colonna **Unit Cost** è nascosta. Se manca un prezzo, le celle di costo corrispondenti restano vuote.

Controlla che non vi siano prezzi mancanti e rigenera l’elenco dopo aver aggiornato i campi di acquisto.

## Come TinyCAD raggruppa i componenti
{: #how-tinycad-groups-parts}

Componenti fisici distinti condividono una riga quando i loro valori coincidono nelle colonne dei dettagli selezionate. **Reference**, **Quantity** e **Total Cost** sono calcolati per il gruppo. Ad esempio, due resistori identici sono elencati come **R1, R2** con una quantità di **2**. Se i resistori hanno note di acquisto diverse, mostrando **Purchasing Notes** si assegna a ciascun resistore una riga separata. Nascondendo quella colonna, possono condividere una riga quando gli altri dettagli selezionati coincidono.

Per un simbolo composto da più unità, TinyCAD conta una sola volta il contenitore fisico. Se **U6A** e **U6B** differiscono solo per le note di acquisto, la BOM mostra una sola riga **U6** e, quando è selezionato **Purchasing Notes**, indica le note diverse per unità. Se differisce un altro dettaglio selezionato, TinyCAD mostra righe separate nell’ordine delle unità, ad esempio prima **U6A** e poi **U6B**. Solo la prima riga riporta la quantità e il costo.
