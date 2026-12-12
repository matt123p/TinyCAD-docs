---
layout: default
---
# Aggiungere note e testo formattato
{: #add-notes-and-formatted-text}

Il testo serve per la documentazione e la chiarezza visiva.

Lo strumento Testo di TinyCAD crea una casella di testo nel disegno. Le caselle di testo sono il
modo principale per aggiungere note leggibili, istruzioni, richiami e titoli direttamente
in uno schema. Usano [Markdown](https://{{ page.manual_language | default: 'en' | replace: 'zh-CN', 'zh' }}.wikipedia.org/wiki/Markdown), così puoi formattare il testo con titoli, grassetto,
corsivo, elenchi, elenchi di attività e blocchi di codice senza uscire dall'area di disegno.

Questi oggetti non sono elettrici e vengono ignorati dalla generazione della netlist e dai controlli delle regole di
progettazione.

## Testo e etichette
{: #text-vs-labels}

- Usa Testo per note, richiami, titoli e istruzioni di produzione.
- Usa le [etichette](../Labels/) per i nomi di rete con funzione elettrica.

Se usi il testo al posto di un'etichetta, la rete non verrà connessa.

## Cos'è Markdown?
{: #what-is-markdown}
{: #what-is-markdown}

Markdown aggiunge formattazione al testo semplice usando semplici marcatori digitati. TinyCAD legge
questi marcatori e visualizza titoli, testo in grassetto ed elenchi.

| Cosa digiti | Significato |
|---|---|
| `# Power supply` | Un titolo |
| `**Check polarity**` | Testo in grassetto |
| `*Optional*` | Testo in corsivo |
| `- R1: 10 kΩ` | Un elemento di elenco puntato |
| `` `R1` `` | Codice in linea |

Inserisci uno spazio dopo `#` o `-` quando si trovano all'inizio di una riga. Lascia una riga vuota tra
paragrafi.

Per più righe di codice, inserisci `~~~` da solo su una riga prima e dopo il codice.
L'esempio completo di nota qui sotto lo mostra.

## Caselle di testo Markdown
{: #markdown-text-boxes}
{: #markdown-text-boxes}

Le caselle di testo Markdown sono disponibili in [TinyCAD v4.0.11](../Changelog/#v4011).

1. Scegli Testo (Text) (oppure premi T) e trascina una casella nel disegno.
2. Fai clic all'interno della casella e inserisci Markdown. La formattazione appare mentre digiti.
3. Fai clic altrove per vedere la nota formattata senza i marcatori Markdown. Ridimensiona
   la casella se il contenuto è tagliato.

![Nota Markdown renderizzata in SVG con un titolo, un elenco di componenti, un elenco di attività e un blocco di codice.](../Images/markdown-preview.png)

### Sorgente Markdown modificabile
{: #editable-markdown-source}
{: #editable-markdown-source}

I titoli, il grassetto, il corsivo e il barrato mostrano la formattazione, mentre i relativi
marcatori restano visibili e modificabili. Il cursore, la selezione e l'a capo automatico
seguono il testo formattato. Il codice delimitato e rientrato resta letterale; non viene applicata
la colorazione della sintassi.

La famiglia di caratteri, la dimensione, il grassetto e il corsivo scelti definiscono lo stile di base.
I titoli sono scalati rispetto a tale dimensione; anche il codice usa la famiglia scelta. Annullamento,
copia e incolla e salvataggio conservano la sorgente Markdown.

![Modifica della stessa nota con i marcatori visibili di titolo, grassetto, elenco, elenco di attività e delimitatori del blocco di codice.](../Images/markdown-source-editor.png)

### Formattazione supportata
{: #supported-formatting}
{: #supported-formatting}

La formattazione supportata comprende titoli, grassetto, corsivo, barrato, citazioni,
elenchi numerati e puntati, elenchi di attività, righe orizzontali, codice in linea e
blocchi di codice delimitati o rientrati. Le interruzioni di riga normali vengono mantenute. Le tabelle,
i collegamenti, le immagini e l'HTML vengono visualizzati come testo letterale, senza formattazione
speciale né caricamento di immagini remote.

Ad esempio, inserisci questa sorgente per creare la nota illustrata:

````markdown
# RC filter
**Time constant:** τ = R × C

- R1: 10 kΩ
- C1: 100 nF

- [x] Draw the circuit
- [ ] Measure the response

~~~python
tau = 10_000 * 100e-9
~~~
````

- Vedi anche: [Forme](../Shapes/)
