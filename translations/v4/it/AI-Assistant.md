---
layout: default
---
# Lavorare con l'assistente IA
{: #working-with-the-ai-assistant}

L'assistente IA di TinyCAD trasforma istruzioni scritte, schede tecniche e immagini di circuiti in simboli e disegni modificabili. Lavora insieme al normale editor: puoi chiedergli di creare un circuito, aggiungere componenti al disegno già aperto, creare una libreria di simboli o spiegare un collegamento esistente.

**Solo desktop:** l'assistente IA (chatbot) è disponibile solo nell'app TinyCAD Desktop. Non è disponibile nella versione per browser.

Per utilizzarlo, apri **Chat** dalla barra degli strumenti dell'app Desktop. [Connetti un provider](../AI-Setup/), quindi [prova un'attività di disegno o di libreria](../AI-Tasks/).

## Cosa può fare
{: #what-it-can-do}

| Attività | Come aiuta l'assistente |
| --- | --- |
| **Creare il simbolo di un componente** | Genera illustrazioni modificabili, numeri fisici dei pin, nomi dei pin e tipi elettrici a partire da un componente e da un package specificati. Allega la scheda tecnica del produttore quando la piedinatura è importante. |
| **Creare o ampliare una libreria di simboli** | Aggiunge diversi componenti riutilizzabili alla libreria `.tclib` aperta per la modifica, inclusi nomi, descrizioni e mappature dei pin. Le raccolte più ampie possono essere create in più fasi. |
| **Disegnare un circuito** | Cerca simboli adatti, posiziona i componenti, imposta valori e riferimenti, collega i pin con fili ed etichette e aggiunge note esplicative. |
| **Ampliare un disegno esistente** | Aggiunge un connettore, un condensatore di disaccoppiamento, un sensore, un driver o un altro blocco funzionale, mantenendo il resto del disegno. |
| **Spiegare o esaminare un circuito** | Legge il disegno e la netlist correnti, descrive i percorsi dei segnali, identifica i pin appartenenti a una rete ed esamina la connettività o gli errori delle regole di progettazione. |
| **Ricostruire un disegno da un documento** | Legge un PDF o un'immagine di circuito allegati e crea una base modificabile, chiedendo chiarimenti sulle parti o sui collegamenti poco chiari. |
| **Riordinare il layout** | Ridispone un intero foglio o una sua parte specificata, utilizzando gli strumenti di layout e i controlli delle connessioni di TinyCAD. |
| **Esportare un risultato** | Produce un disegno o una libreria di simboli scaricabili quando chiedi esplicitamente un file. |

I risultati sono oggetti TinyCAD che puoi selezionare, modificare, cablare e salvare. In un disegno, i simboli appena creati vengono posizionati e sono pronti per essere collegati. In una libreria, i nuovi componenti diventano voci della libreria. Non devi copiare XML dalla conversazione né configurare un server MCP separato.

L'assistente cerca prima nelle [librerie incluse](../Bundled-Libraries/) e, se necessario, cerca nella raccolta pubblica TinyCAD.net. Può cercare nelle raccolte incluse che non sono attualmente selezionate nel selettore delle librerie. La ricerca di simboli pubblici richiede una connessione Internet, anche quando usi un modello IA locale.

Per i componenti riutilizzabili, [crea o apri innanzitutto una libreria personalizzata per modificarla](../Custom-symbol-libraries/), quindi apri Chat nella finestra di quella libreria. Per un circuito, mantieni attiva la finestra del disegno desiderato. Indica all'assistente a quale foglio, riferimento del componente o blocco funzionale ti riferisci. Il recupero e il posizionamento dei simboli IA attualmente supportano **simboli a unità singola**; per i componenti con più unità che l'assistente non può importare, usa il normale editor di simboli.

{% include video-player.html src="/v4/videos/ai-assistant/ai-assistant-demo.mp4" poster="/v4/Images/ai-assistant/chat-open-desktop.png" caption="Creazione di un simbolo da una scheda tecnica in TinyCAD Desktop. Le attese per l'elaborazione IA sono mostrate a velocità 12× e contrassegnate sullo schermo; l'interazione e i risultati sono mostrati a velocità normale." %}

## Configurare una connessione
{: #set-up-a-connection}

[Scegli il provider e connettiti](../AI-Setup/). Consulta [privacy e salvataggio](../AI-Setup/#settings-privacy-and-saving) prima di caricare file.

## Scegli la prossima attività
{: #choose-your-next-task}

- [Allegare schede tecniche e immagini di circuiti](../AI-Tasks/#attach-datasheets-and-circuit-images).
- [Generare un blocco di circuito](../AI-Tasks/#generate-a-circuit-block) o [riutilizzare un sottoblocco in un progetto](../AI-Tasks/#create-a-reusable-sub-block).
- [Disegnare un circuito](../AI-Tasks/#create-a-complete-circuit) o [ampliare un disegno](../AI-Tasks/#add-parts-without-redrawing-the-circuit).
- [Creare un componente da una scheda tecnica](../AI-Tasks/#create-a-symbol-from-a-datasheet) o [creare una libreria](../AI-Tasks/#build-a-reusable-library).
- [Trovare un modello SPICE](../AI-Tasks/#find-or-attach-a-spice-model) o [verificare le ipotesi XSPICE](../AI-Tasks/#check-xspice-assumptions).
- [Cercare informazioni sugli acquisti](../AI-Tasks/#research-parts-for-a-bill-of-materials).
- [Esaminare le modifiche](../AI-Tasks/#review-an-edit) o [risolvere un problema di connessione](../AI-Setup/#troubleshooting).
