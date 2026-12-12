---
layout: default
---
# Creare o modificare un simbolo
{: #create-or-edit-a-symbol}

## Come funzionano i simboli in TinyCAD
{: #how-symbols-work-in-tinycad}

Disegna il contorno con i consueti strumenti grafici e aggiungi **pin** nei punti in cui devono collegarsi i fili. Un filo o un elemento di alimentazione usato come grafica all'interno di un simbolo non ha alcuna funzione elettrica. Un simbolo non può contenere un altro simbolo.

Salva la definizione in una libreria **.tclib** per riutilizzarla. Per modificare un valore in un singolo disegno, [modifica il componente posizionato](../Component-properties/).

<aside class="manual-ai-callout" markdown="1">

**Assistente IA · TinyCAD Desktop**

**Genera un simbolo di componente**

Allega la scheda tecnica e specifica il package esatto. Chiedi all'assistente di disegnare il simbolo e di etichettarne i pin, quindi controlla la piedinatura prima di collegarlo.

[Connetti l'assistente IA](../AI-Setup/)
[Crea un simbolo da una scheda tecnica](../AI-Tasks/#create-a-symbol-from-a-datasheet)

</aside>

## Prima di iniziare
{: #before-you-start}

Questa pagina presuppone che tu abbia già aperto una libreria da modificare. I passaggi per
aprire o creare una libreria dipendono dall'uso di TinyCAD Web o
dell'applicazione desktop; inizia quindi da [Librerie di simboli personalizzate](../Custom-symbol-libraries/).

Se cerchi informazioni sulla consultazione e sul posizionamento, anziché sulla modifica, consulta [Utilizzo delle librerie di simboli](../Using-Symbol-Libraries/).

## Aprire o creare il simbolo
{: #open-or-create-the-symbol}

1. Apri la libreria.
2. Per modificare un simbolo esistente, fai clic su di esso nell'elenco dei simboli della libreria.
3. Per creare un nuovo simbolo, fai clic sul pulsante `+` nell'elenco dei simboli.
4. Il simbolo selezionato o appena creato viene caricato nell'area di disegno dell'editor.

Puoi quindi modificare la grafica, i pin e gli attributi del simbolo.

{% include video-player.html
	src="/v4/Images/video/Video 12.mp4"
	width=1532
	height=978
	caption="Video dimostrativo che mostra come modificare una libreria."
%}

## Disegnare la forma del simbolo (grafica)
{: #drawing-the-symbol-shape-graphics}

Usa gli strumenti di disegno standard per creare il contorno del simbolo:

- linee/polilinee per i bordi del corpo,
- rettangoli/ellissi/archi per i contorni più comuni dei package,
- testo per eventuali marcature interne.

Mantieni il simbolo leggibile allo zoom normale dello schema. Le forme semplici di solito funzionano
meglio di una grafica molto decorativa.

## Aggiungere pin
{: #adding-pins}

[Aggiungi pin e imposta i relativi tipi elettrici](../Symbol-pins/). Ad esempio, per creare da una scheda tecnica il simbolo di un connettore a due pin, disegnane il contorno, aggiungi due pin passivi sulla griglia e assegna loro i numeri corrispondenti al disegno del connettore. Etichetta chiaramente il pin 1, in modo da poter verificare l'orientamento dopo il posizionamento.

## Simboli multi-parte (parti per package)
{: #multi-part-symbols-parts-per-package}

Per porte logiche o amplificatori che condividono lo stesso package, [definisci le parti e controllane la numerazione](../Multi-part-symbols/).

## Attributi e proprietà del simbolo
{: #symbol-attributes-and-properties}

Puoi modificare gli attributi del simbolo nel pannello **Simbolo**, nel **pannello inferiore**.

Oltre alla grafica e ai pin, definisci con attenzione gli attributi del simbolo:

- Nome primario del simbolo (ed eventuali alias),
- Formato predefinito di **Rif** (ad esempio `U?`, `R?`, `C?`),
- **Nome/Valore** predefinito,
- Attributi/parametri aggiuntivi (ad esempio package/footprint, campi del modello
	di simulazione o metadati specifici del progetto).

## Impostare un modello SPICE
{: #set-a-spice-model}

Seleziona il simbolo in una libreria modificabile e apri la scheda **SPICE**. Scegli **In dotazione → Trova modello SPICE…** per collegare un modello e verificarne la mappatura dei pin, oppure **Personalizzato** per modificare il modello dell'istanza e il testo del modello. Salva la libreria per applicare il valore predefinito ai posizionamenti futuri. Consulta [Modelli SPICE inclusi](../Bundled-SPICE-Models/#set-a-library-default-or-edit-a-custom-copy) per informazioni sulla finestra di selezione, sulla scelta dei modelli e sulle copie personalizzate.

## Salvare, duplicare, rinominare, eliminare
{: #save-duplicate-rename-delete}

Azioni comuni per la gestione dei simboli durante la modifica di una libreria:

- **Salva/aggiorna** il simbolo corrente per registrare le modifiche.
- **Duplica** per creare varianti (consigliato invece di modificare in modo
	distruttivo un simbolo di base).
- **Rinomina** per uniformare i nomi.
- **Elimina** i simboli obsoleti (annulla l'azione se li elimini per errore).

Usa la duplicazione per le varianti di package/valore che condividono la grafica ma differiscono nei
valori predefiniti.

## Elenco di controllo prima di pubblicare un simbolo
{: #validation-checklist-before-publishing-a-symbol}

Prima di usare ampiamente un simbolo, controlla che:

1. I pin siano sulla griglia e facili da collegare.
2. I numeri dei pin siano completi e univoci per ogni parte.
3. I tipi elettrici siano impostati correttamente per tutti i pin.
4. Il comportamento dei pin di alimentazione/nascosti sia intenzionale.
5. La configurazione multi-parte (se presente) sia corretta.
6. I valori predefiniti del nome/riferimento siano appropriati.
7. L'aspetto del simbolo sia leggibile allo zoom normale del disegno.

Posiziona il simbolo in uno schema di prova. In Desktop, [esegui il controllo delle regole di progettazione](../Design-Rules-Check/).

## Suggerimenti per la risoluzione dei problemi
{: #troubleshooting-tips}

- **I fili non si collegano al simbolo:** controlla la posizione degli estremi dei pin e
	l'allineamento alla griglia.
- **Errori DRC imprevisti:** verifica il tipo elettrico di ogni pin.
- **Comportamento errato delle parti nei simboli multi-parte:** ricontrolla la selezione delle parti e la
	numerazione dei pin per ciascuna parte.
- **L'alimentazione non si collega automaticamente:** verifica che i nomi dei pin di alimentazione corrispondano ai nomi di rete
	previsti.

## Pagine correlate
{: #related-pages}

- [Librerie di simboli personalizzate](../Custom-symbol-libraries/)
- [Utilizzo delle librerie di simboli](../Using-Symbol-Libraries/)
- [Simboli](../Symbols/)
- [Controllo delle regole di progettazione](../Design-Rules-Check/)

[Posiziona una copia di prova](../Symbols/) in un nuovo disegno. Confronta i pin nella [vista della netlist](../Netlist-Editor/) con la scheda tecnica prima di condividere la libreria.
