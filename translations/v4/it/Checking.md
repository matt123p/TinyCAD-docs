---
layout: default
---
# Verifica del circuito
{: #checking-your-circuit}

Inizia con un collegamento che puoi prevedere osservando il circuito. Ad esempio, nell'[esempio del partitore](../Bundled-Examples/), il punto centrale **OUT** dovrebbe collegare il pin 2 di R1 al pin 1 di R2.

1. [Numera i componenti](../Annotate-Symbols/) in modo da poter distinguere i componenti simili nei rapporti.
2. [Esamina la rete](../Netlist-Editor/). Cerca **OUT**, passa il puntatore sulla riga e confronta i fili evidenziati e l'elenco dei pin con lo schema. Ripeti per le alimentazioni e i segnali che attraversano più fogli.
3. In TinyCAD Desktop, [esegui il controllo delle regole di progettazione (Design Rules Check)](../Design-Rules-Check/). Seleziona un risultato per trovare il pin interessato o il disegno collegato.
4. [Correggi i collegamenti mancanti o imprevisti](../Connection-problems/) e ripeti i controlli.

Un controllo può individuare tipi di pin in conflitto. Non può stabilire se intendevi collegare due segnali con la stessa etichetta. Verifica il circuito previsto prima di [generare l'output](../Advanced/) o [eseguire una simulazione](../Prepare-simulation/).
