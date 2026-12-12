---
layout: default
---
# Usare la griglia e l’aggancio
{: #use-the-grid-and-snapping}

Aggancia alla griglia (Snap to Grid) fa sì che la posizione del mouse si agganci al punto della griglia più vicino mentre si disegnano o si posizionano gli elementi. In questo modo simboli e fili restano allineati e si garantisce che le connessioni raggiungano esattamente i punti di connessione validi.

## Perché è importante
{: #why-it-matters}

- Mantiene collegati i capi dei fili e i pin dei simboli: se non si usa Aggancia alla griglia, si rischia che i fili non si connettano ai pin.
- Evita disallineamenti visivi che possono sembrare corretti, ma che risultano elettricamente non connessi agli strumenti di TinyCAD.

Per il normale lavoro sugli schemi, Aggancia alla griglia dovrebbe rimanere attivo.

## Visualizzare la griglia e attivare l’aggancio
{: #showing-the-grid-and-enabling-snapping}

Aprire il menu della barra degli strumenti **Impostazioni (Settings)**, quindi scegliere **Impostazioni (Settings)** per modificare queste opzioni indipendenti:

- **Mostra la griglia (Show the grid)** controlla i punti della griglia visibili. Disattivando questa opzione, l’aggancio non viene disabilitato.
- **Aggancia alla griglia (Snap to grid)** controlla l’allineamento durante il posizionamento e lo spostamento degli oggetti. Disattivando questa opzione, la griglia non viene nascosta.

I punti della griglia potrebbero non essere visualizzati se lo zoom è troppo ridotto per distinguerli chiaramente.

![Finestra di dialogo Impostazioni con caselle di controllo separate Mostra la griglia e Aggancia alla griglia.](../Images/grid-settings.png)

Con gli oggetti selezionati, i tasti freccia li spostano di un intervallo della griglia quando l’aggancio è attivo. Con l’aggancio disattivato, li spostano a piccoli passi senza riallinearli alla griglia. Tenere premuto **Ctrl** per spostamenti a piccoli passi, indipendentemente dall’impostazione di aggancio. Se non è selezionato alcun elemento, i tasti freccia fanno scorrere la vista.

## Spaziatura della griglia
{: #grid-spacing}

TinyCAD supporta 3 modalità di spaziatura della griglia:

- **Spaziatura normale della griglia (Normal grid spacing)**: ideale per la maggior parte delle modifiche agli schemi.
- **Spaziatura fine della griglia (Fine grid spacing)**: maggiore densità di punti (il doppio dei punti), utile per le annotazioni e il disegno dei simboli.
- **Spaziatura personalizzata della griglia (User grid spacing)**: valore di spaziatura personalizzato inserito nella finestra di dialogo delle impostazioni, in mm o pollici a seconda delle unità correnti.

Si consiglia di usare **Griglia fine (Fine grid)** per tutti i disegni.

Prova a [collegare due pin](../Wires/). Se un filo sembra soltanto collegato, [controllane gli estremi](../Connection-problems/).
