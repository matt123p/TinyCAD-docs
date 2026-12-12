---
layout: default
---
# Definire i pin e le proprietà elettriche
{: #define-pins-and-electrical-properties}

[Apri il simbolo della libreria](../Editing-a-Symbol/#open-or-create-the-symbol) e tieni accanto all’editor il disegno del package riportato nel datasheet. Verifica se mostra la vista dall’alto o dal basso.

## Aggiungere pin
{: #adding-pins}

I pin sono l’unica parte elettricamente attiva di un simbolo.

Per ogni pin, imposta:

- **Numero del pin** (obbligatorio e univoco all’interno di un componente),
- **Nome del pin** (facoltativo ma fortemente consigliato),
- **Tipo elettrico** (obbligatorio per un DRC accurato),
- **Stile/forma del pin** (stile visivo),
- **Visibilità** del testo del nome/numero del pin, secondo necessità.

Posiziona con cura i pin sulla griglia, in modo da facilitare il cablaggio nello schema.

{% include video-player.html
	src="/v4/Images/video/Video 13.mp4"
	width=1532
	height=978
	caption="Video dimostrativo che mostra come aggiungere pin."
%}

## Pannello Pin
{: #pin-panel}

Nell’editor della libreria, apri **Pins** (Pin). Abbina il numero accanto a ciascun punto di connessione al disegno del package. In questo esempio DB9, il pin 1 è la connessione in alto a sinistra e il suo tipo elettrico è **Passive** (Passivo).

![Connettore DB9 con il pin 1 in alto a sinistra e il relativo numero e tipo Passive nella tabella Pins](/v4/Images/tasks/db-pin.png)

Puoi modificare i pin nel pannello **Pin** nell’area del **pannello inferiore**.

Le modifiche nel pannello Pin sono **immediate**: ogni modifica a un campo attiva un’azione di aggiornamento del pin (non è necessario un passaggio separato con OK/Applica).

Sezioni del pannello Pin:

1. **Nome**
	- Casella di controllo Mostra (`show_name`)
	- Campo di testo Nome (`name`)
	- Casella di controllo Centra sul pin (`centre_name`)
2. **Numero**
	- Casella di controllo Mostra (`show_number`)
	- Campo di testo Numero (`number`)
	- Campo numerico Scostamento (`number_pos`)
3. **Tipo**
	- Menu a discesa Forma (`which`)
	- Menu a discesa Elettrico (`elec`)
	- Campo numerico Lunghezza (`length`, intervallo nell’interfaccia utente 5..50)

Note:

- La forma controlla l’aspetto del simbolo e alcuni comportamenti visivi speciali.
- La forma `Cross` e il tipo elettrico `Not Connected` disegnano entrambi un marcatore a croce.
- Gli stili di forma `Power` e `Hidden` vengono visualizzati usando il colore dei pin nascosti.

## Tipi elettrici dei pin e comportamento del DRC
{: #pin-electrical-types-and-drc-behavior}

La scelta del tipo elettrico corretto è essenziale. Il DRC usa questi tipi per rilevare gli errori di connessione.

Valori attualmente presenti nel codice sorgente di TinyCAD v4 (`elec`):

- `0` Input
- `1` Output
- `2` Tristate
- `3` Open Collector
- `4` Passive
- `5` Input/Output
- `6` Not Connected
- `7` Free
- `8` Unspecified
- `9` Power Input
- `10` Power Output
- `11` Open Emitter

Indicazioni generali:

- Imposta i segnali effettivamente pilotati come **Output**.
- Imposta i segnali destinati solo alla ricezione come **Input**.
- Usa **Power Input/Power Output** quando la semantica di pilotaggio dell’alimentazione è rilevante per il DRC.
- Usa **Not Connected** solo per i pin che devono essere intenzionalmente non connessi.
- Usa **Free**/**Unspecified** con cautela e in modo coerente in tutta la libreria.

Implicazioni pratiche per il DRC:

- Un tipo di pin errato può causare falsi errori DRC (o nascondere errori reali).
- I nomi dei pin di alimentazione devono corrispondere ai nomi di alimentazione previsti per il funzionamento automatico.

## Pin di alimentazione e pin nascosti
{: #power-and-hidden-pins}

I pin di alimentazione e i pin nascosti sono visibili durante la modifica del simbolo, ma in genere sono nascosti quando il simbolo viene inserito in un disegno.

In particolare, per i **pin di alimentazione**:

- Il nome del pin funge da nome della rete di alimentazione.
- La connettività è automatica quando i nomi di alimentazione coincidono.
- Nella vista del simbolo inserito, normalmente non si disegnano fili direttamente fino a questi pin di alimentazione nascosti.

Per i **pin nascosti**:

- Sono comunque elettricamente attivi.
- Usali quando desideri disegnare la forma del pin e le relative etichette.

Inserisci una copia di prova e collega ogni pin visibile. [Esamina i numeri dei pin nella vista Netlist](../Netlist-Editor/), comprese le alimentazioni. Torna alla [lista di controllo della convalida](../Editing-a-Symbol/#validation-checklist-before-publishing-a-symbol).
