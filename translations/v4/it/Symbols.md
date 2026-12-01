---
layout: default
---

# Simboli
{: #symbols}

I simboli sono gli elementi fondamentali di uno schema TinyCAD. Si inseriscono i simboli dalle librerie, se ne impostano gli attributi e poi si collegano i pin per realizzare un progetto elettricamente valido.

Il selettore delle librerie a sinistra offre tre origini: **Standard** per le librerie incluse, **Online** per la ricerca su TinyCAD.net e **My Libraries** per i propri file di libreria.

L’[assistente IA ](../AI-Assistant/) può anche trovare o creare un simbolo a partire da una scheda tecnica e inserirlo direttamente nel disegno. Aprire una libreria personalizzata per modificarla quando si desidera che vi crei componenti riutilizzabili.

## Trovare un simbolo
{: #find-a-symbol}

### Usare le librerie incluse
{: #use-the-bundled-libraries}

Selezionare **Standard**, quindi scegliere una raccolta da **Choose a standard library**. Esplorarne i componenti oppure digitare un nome in **Search libraries...** per filtrare la raccolta selezionata. È possibile cambiare raccolta senza rimuovere i simboli già inseriti nel disegno.

Le [librerie incluse ](../Bundled-Libraries/) contengono componenti circuitali modellati e apparecchiature fisiche per schemi di rete, sistemi embedded, audio, laboratorio, controllo del movimento e impianti solari. Sono fornite con TinyCAD sia nel browser sia nell’app desktop; non servono account, download separati o importazioni di librerie. Consultare la guida alle librerie per conoscere il contenuto e lo scopo di ciascuna raccolta.

### Cercare online
{: #search-online}

Se le raccolte incluse non contengono ciò che serve, selezionare **Online** e immettere il nome di un componente o il codice prodotto in **Search libraries...**. TinyCAD cerca nella raccolta di simboli TinyCAD.net e mostra i simboli corrispondenti con anteprime grafiche. La ricerca online richiede una connessione a Internet.

Selezionare un risultato per esaminarne l’anteprima e la descrizione, quindi trascinarne la grafica nel disegno. Non è necessario scaricare prima una libreria separata. Verificare che i nomi e i numeri dei pin corrispondano al componente e al package che si intende utilizzare.

### Se non si trova il simbolo desiderato
{: #if-you-cannot-find-the-symbol-you-want}

Usare [Librerie di simboli personalizzate ](../Custom-symbol-libraries/) per creare una libreria `.tclib` o aprirne una già esistente. Le proprie librerie sono disponibili nel selettore tramite **My Libraries**.

È possibile disegnare un nuovo simbolo o adattare una copia di un simbolo esistente adatto; vedere [Modificare un simbolo ](../Editing-a-Symbol/) per informazioni su grafica, pin e proprietà. È anche possibile [importare simboli da KiCad ](../Importing-Symbols-from-KiCAD/) in una libreria personalizzata. Le librerie incluse sono di sola lettura, quindi conservare le proprie definizioni in una libreria personalizzata.

## Inserire il simbolo scelto
{: #place-the-chosen-symbol}

1. Scegliere **Standard**, **Online** o **My Libraries**, quindi esplorare o cercare nell’origine selezionata.
2. Selezionare un risultato per esaminarne l’anteprima ingrandita e la descrizione.
3. Trascinare la grafica del simbolo dall’elenco o dall’anteprima nel disegno, quindi posizionarla sulla griglia.
4. Premere **Escape** o fare clic con il pulsante destro del mouse dopo aver terminato di inserire le copie.

Il video seguente mostra come trovare e inserire un simbolo. Per ulteriori informazioni su come esplorare e gestire il selettore, vedere [Usare le librerie di simboli ](../Using-Symbol-Libraries/).

{% include video-player.html
	src="/v4/Images/video/Video 6.mp4"
	width=1280
	height=822
	caption="Video dimostrativo che mostra come trovare e inserire un simbolo."
%}



## Orientamento durante l’inserimento
{: #orientation-while-placing}

Durante l’inserimento di un simbolo, impostarne l’orientamento usando i pulsanti di rotazione e capovolgimento sulla barra degli strumenti.

<img src="/v4/Images/media/image5.png" alt="Rotate and flip controls used to change symbol orientation" />


## Modificare e spostare il testo dei simboli
{: #editing-and-moving-symbol-text}

Dopo l’inserimento, è possibile spostare l’intero simbolo trascinandolo.

È anche possibile spostare indipendentemente i campi di testo del simbolo (ad esempio valore/nome/riferimento), selezionando il simbolo e trascinando ciascun campo nella posizione desiderata.

È possibile modificare il testo facendo clic su di esso.

{% include video-player.html
	src="/v4/Images/video/Video 1.mp4"
	width=284
	height=248
	caption="Video dimostrativo che mostra come modificare e riposizionare il testo di un simbolo."
%}

## Attributi dei simboli in uno schema
{: #symbol-attributes-in-a-schematic}

I simboli inseriti includono in genere questi attributi principali:

- **Nome/Valore**: identifica il componente (ad esempio `10k`, `100nF`, tipo di dispositivo)
- **Riferimento**: identificativo univoco nel foglio/progetto (ad esempio `R1`, `U3`)
- **Package** (facoltativo): identificativo dell’impronta/package usato nei flussi di esportazione successivi

I campi di riferimento devono essere univoci. Se necessario, gli strumenti di TinyCAD possono aiutare a generare automaticamente o riassegnare i riferimenti.

È possibile aggiungere attributi supplementari per i metadati del progetto, il flusso PCB o i metadati di simulazione, secondo necessità.

## Modificare il carattere e la dimensione degli attributi dei simboli
{: #change-the-font-and-size-of-symbol-attributes}

1. Selezionare un simbolo inserito e aprire **Text Size** nel pannello **Symbol Properties** nella parte inferiore dell'editor.
2. Per ciascun attributo da formattare, scegliere un **Font** o modificarne la **Size**. La scheda elenca solo gli attributi visualizzati nello schema. Per includere un attributo nascosto, selezionare prima la casella **Show** corrispondente nell'elenco delle proprietà.
3. Selezionare **Reset** nella riga di un attributo per ripristinare il carattere e la dimensione predefiniti del disegno per quell'attributo.

Le modifiche vengono applicate durante la modifica e mantengono invariati il testo e la posizione dell'attributo. Per formattare più simboli contemporaneamente, selezionarli insieme e aprire **Text Size**. **Mixed** indica impostazioni diverse. Modificando una riga si applica la modifica agli attributi visibili corrispondenti nei simboli selezionati.

![Scheda Text Size di un transistor selezionato, con Ref impostato alla dimensione 18 e Name che eredita il valore predefinito del disegno pari a 12](../Images/symbol-attribute-fonts/symbol-text-size.png)

### Impostare i valori predefiniti del disegno
{: #set-defaults-for-the-drawing}

1. Selezionare **Defaults** accanto alle schede **Text Size** oppure scegliere **Settings → Default Symbol Attribute Fonts**.
2. Impostare **Font** e **Size** per ciascun attributo da modificare. La finestra di dialogo elenca gli attributi visibili in almeno un foglio.
3. Selezionare **OK** per applicare le modifiche a tutti i fogli.

I simboli esistenti e quelli inseriti in seguito ereditano queste impostazioni. Se si sostituisce solo il carattere o solo la dimensione di un simbolo, quest'ultimo continua a ereditare l'altra impostazione. I valori predefiniti e le sostituzioni vengono salvati con il disegno.

![Finestra di dialogo Default Symbol Attribute Fonts con la dimensione 14 per Ref e la dimensione 12 per Name](../Images/symbol-attribute-fonts/symbol-font-defaults.png)

## Pagine correlate
{: #related-pages}

- [Fili ](../Wires/)
- [Etichette ](../Labels/)
- [Nessuna connessione ](../No-Connects/)
- [Modificare un simbolo ](../Editing-a-Symbol/)

- Torna a [Disegno ](../User-guide/)
- Torna all’[indice dei contenuti della v4 ](../CONTENTS/)
