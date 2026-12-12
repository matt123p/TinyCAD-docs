---
layout: default
---
# Correggere connessioni mancanti o inattese
{: #fix-missing-or-unexpected-connections}

Scegli due pin che dovrebbero essere connessi. [Apri la vista Netlist (Netlist view)](../Netlist-Editor/), cerca il riferimento del primo componente e trova il suo pin in **Simboli**. Passa il puntatore su quella riga. L'evidenziazione raggiunge il secondo pin?

## Manca un pin o un filo
{: #a-pin-or-wire-is-missing}

| Cosa vedi | Cosa provare |
| --- | --- |
| Una linea raggiunge un pin, ma il pin è assente dalla net | Ingrandisci. Ridisegna l'ultimo segmento con [Filo (Wire)](../Wires/) e attendi l'indicatore di aggancio sul pin. Le linee grafiche non trasportano segnali. |
| Una diramazione termina vicino a un filo | Controlla la giunzione e la [spaziatura della griglia](../Snap-to-Grid/). Ricollega la diramazione nel punto previsto. |
| Due segnali con nome rimangono separati | Controlla l'ortografia e il collegamento di entrambe le [etichette](../Labels/). Il testo semplice non ha effetti elettrici. |
| Un bus sembra continuo, ma manca un segnale | Controlla i singoli fili con etichetta in corrispondenza di entrambi gli [ingressi del bus](../Buses/). Il nome del bus descrive il gruppo. |
| Manca un'alimentazione | Controlla il [nome dell'alimentazione e i pin nascosti](../Power-symbols/). Per SPICE controlla anche il [nodo 0](../Simulation/#ground-connections-and-models). |
| Un blocco mostra un punto interrogativo o una porta mancante | [Ripara il collegamento al foglio figlio](../Hierarchical-Designs/#update-symbols-and-repair-links), fai corrispondere i nomi dei pin alle etichette del foglio figlio e ricarica il simbolo. |

## Pin non correlati condividono una net
{: #unrelated-pins-share-a-net}

1. Passa il puntatore sulla net e cerca un filo che termina su un altro filo o pin. Sposta o ridisegna il percorso della connessione indesiderata.
2. Controlla [tutti i fogli](../Multiple-Sheet-Drawings/) per individuare etichette e nomi di alimentazione ripetuti. Rinomina solo il segnale che dovrebbe essere separato.
3. Se il controllo di Desktop segnala uscite in conflitto, confronta le funzioni dei pin con la scheda tecnica prima di modificare i [tipi di pin](../Symbol-pins/). Contrassegna un pin come [non utilizzato](../No-Connects/) solo quando il progetto consente di lasciarlo aperto.

## Verificare la correzione
{: #verify-the-repair}

In questo esempio, segui il filo evidenziato da R1.1. Si interrompe appena sopra il LED. La net 3 elenca solo R1.1, mentre D1.1 compare su una riga separata.

![La net 3 evidenziata si interrompe prima di D1.1 ed elenca solo R1.1](/v4/Images/tasks/missed.png)

Ridisegna l'ultimo segmento in modo che si agganci a D1.1. Passa di nuovo il puntatore sulla net 3. Ora l'evidenziazione raggiunge il LED e **Simboli** elenca entrambi i pin.

![La stessa net ora raggiunge il LED ed elenca R1.1 e D1.1](/v4/Images/tasks/connected.png)

Verifica che non rimangano pin non correlati. In Desktop, [ripeti il controllo delle regole di progettazione](../Design-Rules-Check/). Rigenera una netlist esportata o ripeti una simulazione per verificare il cambiamento nei risultati.
