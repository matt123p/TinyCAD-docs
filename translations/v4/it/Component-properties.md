---
layout: default
---
# Modificare valori, riferimenti e attributi
{: #change-values-references-and-attributes}

Seleziona un componente nello schema. Le modifiche apportate qui si applicano a questa istanza. Per modificare ciò che puoi inserire nei disegni futuri, [modifica il simbolo della libreria](../Editing-a-Symbol/).

## Modificare una resistenza
{: #change-one-resistor}

1. Seleziona la resistenza e individua **Nome (Name)** e **Rif (Ref)** nel pannello **Simbolo (Symbol)** in basso.
2. Imposta **Nome (Name)** su `10k` e **Rif (Ref)** su un riferimento non ancora utilizzato, come `R3`. Usa i controlli di visibilità per visualizzarli.
3. Deseleziona il componente. Verifica che il testo sia leggibile e [cerca R3](../Searching-your-Drawing/) per ritrovarlo.

![Resistenza selezionata con Rif R3, Nome 10k, Package e le caselle Show in Proprietà simbolo](/v4/Images/tasks/resistor.png)

## Modificare e spostare il testo del simbolo
{: #editing-and-moving-symbol-text}

Dopo il posizionamento, puoi spostare l'intero simbolo trascinandolo.

Puoi anche spostare indipendentemente i campi di testo del simbolo (ad esempio valore/nome/riferimento): seleziona il simbolo e trascina ciascun campo nella posizione desiderata.

Puoi modificare il testo facendo clic su di esso.

{% include video-player.html
	src="/v4/Images/video/Video 1.mp4"
	width=284
	height=248
	caption="Video dimostrativo che mostra come modificare e riposizionare il testo del simbolo."
%}

## Attributi del simbolo nello schema
{: #symbol-attributes-in-a-schematic}

I simboli posizionati includono solitamente questi attributi principali:

- **Nome/Valore**: indica di che componente si tratta (ad esempio `10k`, `100nF`, tipo di dispositivo)
- **Riferimento**: identificativo univoco nel foglio/progetto (ad esempio `R1`, `U3`)
- **Package** (facoltativo): identificativo dell'impronta/package utilizzato nei flussi di esportazione successivi

[Compila i riferimenti mancanti](../Annotate-Symbols/#fill-in-missing-numbers) nel disegno oppure [usa il pennello dei riferimenti](../Annotate-Symbols/#use-the-reference-painter) per numerare i componenti nell'ordine in cui fai clic. Verifica **Package** su ciascun componente posizionato prima dell'[esportazione PCB](../PCB-Preparation/).

Usa **Aggiungi attributo (Add Attribute)** in **Proprietà simbolo (Symbol Properties)** per aggiungere campi di acquisto come **Note di acquisto (Purchasing Notes)** e **Numero di parte del produttore (Manufacturer Part Number)**. La [guida alla distinta base](../Bill-Of-Materials/#add-purchasing-information-to-a-symbol) spiega quali campi sono disponibili e come includerli nell'output.

## Modificare il tipo di carattere e le dimensioni degli attributi del simbolo
{: #change-the-font-and-size-of-symbol-attributes}

Seleziona uno o più simboli e apri **Dimensione testo (Text Size)** in **Proprietà simbolo (Symbol Properties)**. Imposta il tipo di carattere o le dimensioni per un attributo visibile, come **Rif (Ref)**, **Nome (Name)** o un attributo personalizzato. **Ripristina (Reset)** riporta l'attributo alle impostazioni predefinite del disegno. Modificare il tipo di carattere o le dimensioni non altera il valore né la posizione del testo.

Scegli **Predefiniti (Defaults)** nella stessa scheda per impostare il tipo di carattere e le dimensioni predefiniti per tutti i fogli del disegno. I simboli esistenti e quelli posizionati in seguito ereditano queste impostazioni, a meno che non abbiano una modifica individuale.
