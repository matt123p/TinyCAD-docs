---
layout: default
---
# Simulare un circuito esistente
{: #simulate-an-existing-circuit}

Salva una copia del disegno. Individua cosa vuoi misurare, ad esempio la tensione nel punto centrale di un partitore. [Verifica la connettività](../Checking/) e assegna un nome al nodo con un'[etichetta](../Labels/).

## Controllare ogni componente
{: #check-each-part}

Seleziona ogni componente e controlla le sue proprietà **SPICE**. Un simbolo schematico può avere una rappresentazione grafica e dei pin, ma non un modello. [Associa un modello](../Bundled-SPICE-Models/) e confronta i terminali del modello con i numeri dei pin fisici. Se necessario, controlla i [modelli personalizzati](../SPICE-output/).

Nell'esempio del partitore, seleziona R1 e apri **SPICE → Visualizza definizione SPICE**. Il modello del resistore ideale usa i pin 1 e 2. Il percorso di ritorno è collegato al nodo 0.

![Partitore di tensione con massa 0 e R1 selezionato, con i pin 1 e 2 nel modello del resistore ideale](/v4/Images/tasks/divider-model.png)

<aside class="manual-ai-callout" markdown="1">

**Assistente AI · TinyCAD Desktop**

**Colmare le lacune nella configurazione della simulazione**

Chiedi all'assistente di trovare un modello per ogni componente privo di modello. Fai in modo che elenchi separatamente i valori ipotizzati rispetto a quelli ricavati dalle schede tecniche, così potrai verificare come influiscono sul risultato.

**L'AI può sbagliare. Non affidarti all'AI per la progettazione di circuiti critici.**
{: .manual-ai-warning}

[Collegare l'assistente AI.](../AI-Setup/)
[Trovare e verificare un modello SPICE.](../AI-Tasks/#find-or-attach-a-spice-model)

</aside>

## Impostare un esperimento
{: #set-up-an-experiment}

1. [Collegare la massa al nodo 0](../Simulation/#ground-connections-and-models). Controlla i pin di alimentazione e il percorso di ritorno.
2. Verifica che una sorgente piloti il circuito. Se necessario, usa **Simulazione → SPICE → Inserisci sorgente**. [Aggiungi una sonda](../Simulation-Sources-and-Instruments/#probes-and-ground) nel punto che vuoi misurare.
3. Scegli **Simulazione → Simula** per aggiungere un foglio di simulazione o aprire una configurazione esistente. Per una tensione continua a regime, scegli **Punto di funzionamento**. Per segnali variabili, [scegli un'analisi](../Simulation-Analyses/) che risponda alla tua domanda.
4. Seleziona i segnali, scegli **Esegui** e apri l'acquisizione completata più recente in **Cronologia**. Confronta i **Dati** o i [grafici](../Simulation-Charts-and-Measurements/) con la tua previsione.

![Configurazione nel foglio di simulazione del partitore, con Misura CC — Punto di funzionamento selezionato](/v4/Images/tasks/op-setup.png)

Se l'esecuzione non riesce, inizia da **Diagnostica** e [controlla il problema segnalato](../Simulation-Troubleshooting/). Dopo una modifica, esegui di nuovo la simulazione prima di confrontare i risultati. [Salva l'esperimento](../Simulation/#save-and-share-results) come disegno .dzn.
