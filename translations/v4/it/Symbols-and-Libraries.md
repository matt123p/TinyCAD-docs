---
layout: default
---
# Creazione e gestione dei simboli
{: #creating-and-managing-symbols}

Per modificare il valore di una sola resistenza, [modifica il componente posizionato](../Component-properties/). Per riutilizzare disegni, pin o attributi predefiniti diversi nei disegni successivi, modifica una libreria.

## Dove posso trovare un simbolo?
{: #where-can-i-get-a-symbol}

- [Scegli una libreria](../Using-Symbol-Libraries/) oppure [sfoglia le raccolte fornite](../Bundled-Libraries/). Se trovi il componente, [posizionalo nel disegno](../Symbols/).
- Hai già un file? [Apri una libreria TinyCAD](../Custom-symbol-libraries/) oppure [importa un simbolo KiCad](../Importing-Symbols-from-KiCAD/). Scegli una libreria come destinazione dell'importazione per poterlo riutilizzare.
- Stai lavorando a partire da un datasheet? [Crea un simbolo](../Editing-a-Symbol/), [definisci i pin](../Symbol-pins/) e, se più porte condividono un package, [definisci le parti](../Multi-part-symbols/).

<aside class="manual-ai-callout" markdown="1">

**Assistente AI · TinyCAD Desktop**

**Genera un simbolo di componente**

Allega il datasheet e indica il package esatto. Chiedi all'assistente di disegnare il simbolo e di etichettarne i pin, quindi verifica la piedinatura prima di collegarlo.

[Connetti l'assistente AI](../AI-Setup/)
[Crea un simbolo da un datasheet](../AI-Tasks/#create-a-symbol-from-a-datasheet)

</aside>

## Mantieni disponibile la libreria
{: #keep-your-library-available}

[Crea una libreria personalizzata](../Custom-symbol-libraries/) e salva il lavoro. Inserisci una copia di prova in un disegno e confronta i numeri dei pin con lo schema del package del produttore. Per la simulazione, [verifica la mappatura del modello](../Bundled-SPICE-Models/).

In Desktop, [organizza l'elenco delle librerie in cartelle](../Library-Folders/). Per distribuire la libreria effettiva insieme a un progetto, [aggiungi il file al progetto](../Projects/#project-libraries) e [condividi la cartella](../Share-projects/).
