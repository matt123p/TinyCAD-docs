---
layout: default
---
# Esegui la tua prima simulazione
{: #run-your-first-simulation}

Usa il partitore di tensione preparato in TinyCAD Web o Desktop. Due resistori uguali dividono a metà l'alimentazione da 5 V. Aspettati **2.5 V** su OUT.

## Misura il punto centrale
{: #measure-the-midpoint}

1. Scegli **Apri esempio (Open Example)** nella barra del titolo del browser oppure **File → Apri esempio (Open Example)** in Desktop.
2. Seleziona **Tutorial SPICE → partitore → Apri disegno**.
3. Esamina il circuito: una sorgente da 5 V alimenta due resistori da 1 kΩ in serie. **OUT** è il loro punto centrale e il filo inferiore è la massa **0**.
4. Seleziona il **foglio di simulazione divider** nella barra dei fogli. L'icona a forma di orologio lo distingue da un foglio schematico. Apri **Configurazione (Setup)** e lascia selezionato **Punto di funzionamento (Operating Point)**.
5. Scegli **Esegui (Run)**. Al termine, apri **Cronologia (History)** e seleziona la nuova acquisizione completata.
6. Apri **Dati (Data)**. Il punto centrale è a **2.5 V**. La corrente della sorgente è **−2.5 mA** perché il riferimento della corrente di una sorgente di tensione in ngspice è diretto verso il suo terminale positivo; in questo circuito una sorgente che eroga corrente ha corrente negativa.
7. Nel foglio del circuito, imposta **Valore** di R2 su **2k**, lasciando R1 a **1k**. Torna al foglio di simulazione. Esegui di nuovo e seleziona la nuova acquisizione. OUT dovrebbe salire a circa **3.33 V** (5 × 2 / 3).

{% include video-player.html src="/v4/videos/simulation/first-simulation.mp4" poster="/v4/videos/simulation/first-simulation.jpg" caption="Apri il partitore incluso, esamina la configurazione ed esegui una nuova acquisizione ngspice nel browser. La tabella Dati conferma 2.5 V su OUT e −2.5 mA attraverso la sorgente." %}

L'esempio include un'acquisizione di riferimento conservata. Vedere subito un risultato dopo averlo aperto non significa che sia stato eseguito un nuovo calcolo. **Cronologia (History)** distingue i dati salvati dall'acquisizione creata con Esegui.

Se il valore non cambia, controlla l'esecuzione selezionata in **Cronologia (History)** e il valore del resistore. Consulta [la risoluzione dei problemi di simulazione](../Simulation-Troubleshooting/) se l'esecuzione non è riuscita.

Usa **Salva con nome (Save As)** per [conservare i risultati](../Simulation/#save-and-share-results). Continua con [la prima lezione SPICE](../SPICE-Tutorial-01/) per il calcolo oppure [prepara il tuo circuito](../Prepare-simulation/).
