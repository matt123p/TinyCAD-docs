---
layout: default
---
# Simboli
{: #symbols}

<aside class="manual-ai-callout" markdown="1">

[Genera un simbolo con AI](../AI-Assistant/#create-a-symbol-from-a-datasheet)

Chiedi all’assistente TinyCAD di creare e posizionare un simbolo modificabile per un componente e un package specifici. Carica una scheda tecnica oppure usa una connessione ChatGPT abilitata al Web per chiedergli di trovare la scheda tecnica del produttore. Verifica la piedinatura prima di cablare il simbolo.

</aside>

I simboli sono gli elementi fondamentali di uno schema TinyCAD. Inserisci i simboli dalle librerie, ne imposti gli attributi e poi colleghi i pin con fili per realizzare un progetto elettricamente valido.

Il selettore delle librerie a sinistra offre tre sorgenti: **Standard** per le librerie incluse, **Online** per la ricerca su TinyCAD.net e **My Libraries** per i tuoi file di libreria.

## Trovare un simbolo
{: #find-a-symbol}

### Usare le librerie incluse
{: #use-the-bundled-libraries}

Seleziona **Standard**, quindi scegli una raccolta da **Choose a standard library**. Esplora i componenti oppure digita un nome in **Search libraries...** per filtrare la raccolta selezionata. Puoi cambiare raccolta senza rimuovere i simboli già inseriti nel disegno.

Le [librerie incluse](../Bundled-Libraries/) comprendono componenti circuitali con modello, oltre ad apparecchiature fisiche per schemi di rete, sistemi embedded, audio, laboratorio, controllo del movimento ed energia solare. Sono fornite con TinyCAD sia nel browser sia nell’app Desktop; non servono un account, un download separato o l’importazione di librerie. Consulta la guida alle librerie per conoscere i contenuti e la funzione di ciascuna raccolta.

### Cercare online
{: #search-online}

Se le raccolte incluse non contengono ciò che ti serve, seleziona **Online** e inserisci il nome di un componente o il numero di parte in **Search libraries...**. TinyCAD cerca nella raccolta di simboli di TinyCAD.net e mostra i simboli corrispondenti con anteprime grafiche. La ricerca online richiede una connessione Internet.

Seleziona un risultato per esaminarne l’anteprima e la descrizione, quindi trascinane la grafica nel disegno. Non è necessario scaricare prima una libreria separata. Verifica che i nomi e i numeri dei pin corrispondano al componente e al package che intendi usare.

### Se non riesci a trovare il simbolo desiderato
{: #if-you-cannot-find-the-symbol-you-want}

Usa [Librerie di simboli personalizzate](../Custom-symbol-libraries/) per creare una libreria `.tclib` oppure aprirne una esistente. Le tue librerie sono disponibili nel selettore tramite **My Libraries**.

Puoi disegnare un nuovo simbolo o adattare una copia di un simbolo esistente adatto; consulta [Modificare un simbolo](../Editing-a-Symbol/) per informazioni sulla grafica, sui pin e sulle proprietà. Puoi anche [importare simboli da KiCad](../Importing-Symbols-from-KiCAD/) in una libreria personalizzata. Le librerie incluse sono di sola lettura, quindi conserva le tue definizioni in una libreria personalizzata.

## Inserire il simbolo scelto
{: #place-the-chosen-symbol}

1. Scegli **Standard**, **Online** o **My Libraries**, quindi esplora o cerca in quella sorgente.
2. Seleziona un risultato per esaminarne l’anteprima ingrandita e la descrizione.
3. Trascina la grafica del simbolo dall’elenco o dall’anteprima nel disegno, quindi posizionalo sulla griglia.
4. Premi **Escape** oppure fai clic con il pulsante destro del mouse quando hai terminato di inserire le copie.

Il video seguente mostra come trovare e inserire un simbolo. Per ulteriori informazioni su come esplorare e gestire il selettore, consulta [Usare le librerie di simboli](../Using-Symbol-Libraries/).

{% include video-player.html
	src="/v4/Images/video/Video 6.mp4"
	width=1280
	height=822
	caption="Video dimostrativo che mostra come trovare e inserire un simbolo."
%}



## Orientamento durante l’inserimento
{: #orientation-while-placing}

Durante l’inserimento di un simbolo, impostane l’orientamento usando i pulsanti di rotazione e ribaltamento sulla barra degli strumenti.

<img src="/v4/Images/media/image5.png" alt="Rotate and flip controls used to change symbol orientation" />


## Modificare e spostare il testo dei simboli
{: #editing-and-moving-symbol-text}

Dopo l’inserimento, puoi spostare l’intero simbolo trascinandolo.

Puoi anche spostare separatamente i campi di testo del simbolo (per esempio valore/nome/riferimento): seleziona il simbolo e trascina ciascun campo nella posizione più adatta.

Puoi modificare il testo facendo clic su di esso.

{% include video-player.html
	src="/v4/Images/video/Video 1.mp4"
	width=284
	height=248
	caption="Video dimostrativo che mostra come modificare e riposizionare il testo di un simbolo."
%}

## Attributi dei simboli in uno schema
{: #symbol-attributes-in-a-schematic}

I simboli inseriti includono in genere questi attributi chiave:

- **Nome/Valore**: indica di che componente si tratta (per esempio `10k`, `100nF`, tipo di dispositivo)
- **Riferimento**: identificativo univoco nel foglio/progetto (per esempio `R1`, `U3`)
- **Package** (facoltativo): identificativo dell’impronta/package usato nei flussi di esportazione successivi

I campi di riferimento devono essere univoci. Quando necessario, gli strumenti di TinyCAD possono aiutarti a generare automaticamente o rinumerare i riferimenti.

Usa **Add Attribute** in **Symbol Properties** per aggiungere campi per gli acquisti, come **Purchasing Notes** e **Manufacturer Part Number**. La [guida alla distinta base](../Bill-Of-Materials/#add-purchasing-information-to-a-symbol) spiega quali campi sono disponibili e come includerli nell’output.

## Modificare il tipo di carattere e le dimensioni degli attributi dei simboli
{: #change-the-font-and-size-of-symbol-attributes}

Seleziona uno o più simboli e apri **Text Size** in **Symbol Properties**. Imposta il tipo di carattere o le dimensioni di un attributo visibile, come **Ref**, **Name** o un attributo personalizzato. **Reset** ripristina l’impostazione predefinita del disegno. Modificando il tipo di carattere o le dimensioni, il valore e la posizione del testo restano invariati.

Scegli **Defaults** nella stessa scheda per impostare i valori predefiniti del tipo di carattere e delle dimensioni per tutti i fogli del disegno. I simboli esistenti e quelli inseriti successivamente ereditano queste impostazioni, a meno che non dispongano di una sovrascrittura individuale.

## Pagine correlate
{: #related-pages}

- [Fili](../Wires/)
- [Etichette](../Labels/)
- [Non connessi](../No-Connects/)
- [Modificare un simbolo](../Editing-a-Symbol/)

- Torna a [Disegno](../User-guide/)
- Torna a [Indice di v4](../CONTENTS/)
