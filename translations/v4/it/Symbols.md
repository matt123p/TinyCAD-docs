---
layout: default
---
# Cercare e posizionare componenti
{: #find-and-place-components}

I simboli sono gli elementi fondamentali di uno schema TinyCAD. Si inseriscono simboli dalle librerie, se ne impostano gli attributi e poi si collegano i pin con fili per realizzare un progetto elettricamente valido.

Il selettore delle librerie a sinistra offre tre origini: **Standard** per le librerie incluse, **Online** per la ricerca su TinyCAD.net e **My Libraries** per i propri file di libreria.

## Trovare un simbolo
{: #find-a-symbol}

### Usare le librerie incluse
{: #use-the-bundled-libraries}

Selezionare **Standard**, quindi scegliere una raccolta da **Choose a standard library**. Esplorare i componenti oppure digitare un nome in **Search libraries...** per filtrare la raccolta selezionata. È possibile passare da una raccolta all'altra senza rimuovere i simboli già inseriti nel disegno.

Le [librerie incluse](../Bundled-Libraries/) contengono componenti circuitali modellati, oltre ad apparecchiature fisiche per schemi di rete, sistemi embedded, audio, laboratorio, controllo del movimento e impianti solari. Sono fornite con TinyCAD sia nel browser sia nell'app Desktop; non è necessario un account, un download separato o importare librerie. Consultare la guida alle librerie per conoscere i contenuti e lo scopo di ciascuna raccolta.

### Cercare online
{: #search-online}

Se le raccolte incluse non contengono ciò che serve, selezionare **Online** e immettere il nome di un componente o il codice prodotto in **Search libraries...**. TinyCAD cerca nella raccolta di simboli TinyCAD.net e mostra i simboli corrispondenti con un'anteprima grafica. La ricerca online richiede una connessione a Internet.

Selezionare un risultato per esaminarne l'anteprima e la descrizione, quindi trascinarne il disegno nel proprio schema. Non è necessario scaricare prima una libreria separata. Verificare che i nomi e i numeri dei pin corrispondano al componente e al package che si intende usare.

### Se non si riesce a trovare il simbolo desiderato
{: #if-you-cannot-find-the-symbol-you-want}

<aside class="manual-ai-callout" markdown="1">

**Assistente AI · TinyCAD Desktop**

**Generare un simbolo di componente**

Allegare il datasheet e specificare il package esatto. Chiedere all'assistente di disegnare il simbolo e indicare i nomi dei pin, quindi controllare la piedinatura prima di collegarli.

[Connettere l'assistente AI (Connect the AI assistant)](../AI-Setup/)
[Creare un simbolo da un datasheet (Create a symbol from a datasheet)](../AI-Tasks/#create-a-symbol-from-a-datasheet)

</aside>

Usare [Librerie di simboli personalizzate (Custom Symbol Libraries)](../Custom-symbol-libraries/) per creare una libreria `.tclib` o aprirne una già esistente. Le proprie librerie sono disponibili nel selettore tramite **My Libraries**.

È possibile disegnare un nuovo simbolo o adattare una copia di un simbolo esistente adatto; vedere [Modificare un simbolo (Editing a Symbol)](../Editing-a-Symbol/) per informazioni su grafica, pin e proprietà. È inoltre possibile [importare simboli da KiCad](../Importing-Symbols-from-KiCAD/) in una libreria personalizzata. Le librerie incluse sono di sola lettura, quindi conservare le proprie definizioni in una libreria personalizzata.

## Posizionare il simbolo scelto
{: #place-the-chosen-symbol}

1. Scegliere **Standard**, **Online** o **My Libraries**, quindi esplorare o cercare in quella sorgente.
2. Selezionare un risultato per esaminarne l'anteprima ingrandita e la descrizione.
3. Trascinare il disegno del simbolo dall'elenco o dall'anteprima nello schema, quindi posizionarlo sulla griglia.
4. Premere **Escape** o fare clic con il pulsante destro del mouse una volta terminato il posizionamento delle copie.

Il video qui sotto mostra come trovare e posizionare un simbolo. Per ulteriori informazioni su come esplorare e gestire il selettore, vedere [Usare le librerie di simboli (Using Symbol Libraries)](../Using-Symbol-Libraries/).

{% include video-player.html
	src="/v4/Images/video/Video 6.mp4"
	width=1280
	height=822
	caption="Video dimostrativo che mostra come trovare e posizionare un simbolo."
%}

## Orientamento durante il posizionamento
{: #orientation-while-placing}

Durante il posizionamento di un simbolo, impostarne l'orientamento usando i pulsanti di rotazione e ribaltamento sulla barra degli strumenti.

<img src="/v4/Images/media/image5.png" alt="Rotate and flip controls used to change symbol orientation" />

## Modificare e spostare il testo dei simboli
{: #editing-and-moving-symbol-text}

[Modificare un componente già posizionato (Edit a placed component)](../Component-properties/) per spostare i campi in modo indipendente.

## Attributi dei simboli in uno schema
{: #symbol-attributes-in-a-schematic}

[Impostare valori, riferimenti e informazioni sui package (Set values, references and package information)](../Component-properties/#symbol-attributes-in-a-schematic) prima di generare una distinta dei componenti.

## Cambiare tipo e dimensione del carattere degli attributi dei simboli
{: #change-the-font-and-size-of-symbol-attributes}

[Modificare le dimensioni del testo o i valori predefiniti (Change individual text sizes or defaults)](../Component-properties/#change-the-font-and-size-of-symbol-attributes).

## Pagine correlate
{: #related-pages}

- [Fili (Wires)](../Wires/)
- [Etichette (Labels)](../Labels/)
- [Nessuna connessione (No Connects)](../No-Connects/)
- [Modificare un simbolo (Editing a Symbol)](../Editing-a-Symbol/)
