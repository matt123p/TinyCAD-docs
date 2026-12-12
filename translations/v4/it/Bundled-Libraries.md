---
layout: default
---
# Esplorare le librerie fornite
{: #explore-the-supplied-libraries}

Le librerie incluse sono raccolte di simboli pronti da inserire, fornite con TinyCAD sia nel browser sia nell'app desktop. Comprendono sia schemi di apparecchiature sia circuiti elettronici. Puoi usarle senza accedere, scaricare un file di libreria o configurare una cartella delle librerie.

## Trovare e inserire un componente
{: #find-and-place-a-component}

1. Apri il pannello delle librerie a sinistra. Se è compresso, usa il pulsante di espansione.
2. Seleziona **Standard**. **Online** cerca nella raccolta online; **My Libraries** contiene i tuoi file di libreria.
3. Usa **Choose a standard library** per selezionare una raccolta. TinyCAD carica una libreria standard alla volta e ricorda la tua scelta su questo dispositivo.
4. Sfoglia l'elenco oppure digita un nome o una descrizione in **Search libraries...**. Ogni risultato include un'anteprima grafica. Seleziona un risultato per esaminarne l'anteprima ingrandita e la descrizione.
5. Trascina l'anteprima del componente nel disegno. Posizionalo sulla griglia; premi **Escape** o fai clic con il pulsante destro quando hai finito di inserire copie.

Cambiare la libreria selezionata non rimuove i componenti già inseriti. Le loro definizioni sono incorporate nel disegno, quindi chi lo apre non deve caricare le stesse librerie. Le librerie standard sono di sola lettura; usa [librerie personalizzate](../Custom-symbol-libraries/) quando vuoi gestire le tue definizioni di simboli.

{% include video-player.html src="/v4/videos/simulation/libraries.mp4" poster="/v4/videos/simulation/libraries.jpg" caption="Scegli una libreria inclusa, cerca uno switch a otto porte e trascinalo in un disegno." %}

## Librerie di apparecchiature e layout
{: #equipment-and-layout-libraries}

Queste librerie mostrano la disposizione fisica di apparecchiature, schede, morsetti e prese. Ti aiutano a spiegare **che cosa è collegato a che cosa**. Non includono firmware eseguibile, simulazioni meccaniche o modelli SPICE.

| Libreria | Contenuti | Uso tipico |
| --- | --- | --- |
| **Network layout** — 47 simboli | Router, switch e punti di accesso per uso domestico; switch, router, firewall, pannelli patch e pannelli ciechi corrispondenti per rack da 19 pollici | Cablaggio di uffici, reti domestiche e progetti di rack |
| **Embedded processors and smart home** — 44 simboli | Dieci schede di controllo, 26 moduli sensore/attuatore e otto display | Prototipazione di una stazione sensori, domotica o un progetto embedded |
| **Audio & Music** — 99 simboli | Microfoni, mixer, interfacce, strumenti, MIDI, computer, connettori, cuffie, altoparlanti, amplificatori e apparecchiature da palco | Concerti, studi, podcast, registrazioni domestiche, chiese e scuole |
| **Test & Measurement** — 78 simboli | Alimentatori, carichi, oscilloscopi, misuratori, strumenti RF, sonde, acquisizione dati, riscaldatori, relè, controlli, pompe e apparecchiature da banco | Collegamenti di laboratorio e configurazioni sperimentali |
| **Motors & Motion** — 66 simboli | Motori CC e brushless, motori passo-passo, servomotori, schede driver, encoder, interruttori di finecorsa, solenoidi, attuatori elettrici/pneumatici e parti meccaniche | Robotica, automazione e cablaggio per il controllo del movimento |
| **Solar power and batteries** — 52 simboli | Pannelli, array, inverter, batterie, caricabatterie per veicoli elettrici, apparecchiature di backup, protezione, monitoraggio e carichi domestici | Sistema energetico domestico concettuale e relativi collegamenti di alimentazione/controllo |

### Network layout
{: #network-layout}

I punti di connessione Ethernet sono centrati nelle prese. Un punto rappresenta un **cavo intero**, non otto singoli conduttori Ethernet. Gli switch desktop comprendono 4, 5, 8, 16 e 24 porte in rame, incluse opzioni PoE e miste rame/fibra. I layout per rack includono configurazioni da 8/16/24/48 porte con uplink SFP+ a due o quattro cage, oltre ad altri layout generici per la pianificazione di 10 e 32 porte in rame. Considerali come scelte di simboli disponibili, non come affermazione che tutti i layout siano altrettanto comuni. Leggi il nome del simbolo e le etichette del pannello frontale per scegliere il numero di porte e la configurazione degli uplink necessari.

I pannelli da 19 pollici 1U hanno dimensioni uniformi. Mantieni la scala predefinita e impilali verticalmente a **120 unità di disegno** per formare un rack. L'[esempio di rete per piccolo ufficio](../Bundled-Examples/#equipment-and-layout-examples) mostra quattro pannelli corrispondenti e collegamenti più lunghi verso un punto di accesso e uno switch da scrivania. Traccia ciascun cavo patch fino al punto di connessione della presa; la grafica del pannello non collega automaticamente tra loro le diverse prese.

### Embedded processors and smart home
{: #embedded-processors-and-smart-home}

Le schede di controllo includono ESP32 DevKitC V4, ESP32-S3 DevKitC-1, NodeMCU ESP8266, LOLIN D1 mini, Raspberry Pi 3/4/5 e varianti Arduino Uno/Nano/Mega. I moduli sensore includono sensori di temperatura, umidità, luce, pressione, tocco e infrarossi passivi, oltre a uscite come i cicalini. Il PCB, i pad dei connettori e le etichette dei pin restano visibili; una piccola icona della funzione identifica il sensore al posto di un rettangolo anonimo con un chip.

Le opzioni di visualizzazione includono un LCD1602 I2C e un OLED 128×64, un LCD SPI Waveshare da 1,8 pollici e un LCD touch capacitivo Waveshare da 2,8 pollici, un display touch UART Nextion da 2,8 pollici e unità e-paper Waveshare da 2,13/2,9/4,2 pollici. Ogni simbolo abbina due viste di **un solo dispositivo**: la parte anteriore dello schermo a sinistra e i contatti posteriori/intestazioni a destra. Solo i contatti posteriori sono punti di connessione elettrica. Intestazioni ripetute possono esporre gli stessi segnali hardware; non sono canali indipendenti aggiuntivi. Segui le etichette e la revisione indicata.

Controlla la revisione della scheda indicata prima di cablare. Sulle intestazioni Raspberry Pi, **i numeri dei pin fisici e i nomi GPIO BCM sono sistemi di numerazione diversi**. Le posizioni dei pin sulla scheda sono utili per uno schema di cablaggio, ma la grafica non è un footprint PCB né un disegno di produzione. Occorre comunque verificare le linee di alimentazione, i livelli logici, i limiti di corrente e le resistenze di pull-up consultando la documentazione del modulo effettivo.

### Collegamenti audio, di laboratorio e di movimento
{: #audio-laboratory-and-motion-connections}

Negli schemi audio, la maggior parte delle prese rappresenta cavi interi. Etichetta i percorsi di microfoni, linea, altoparlanti, cuffie e MIDI per chiarirne la funzione. Un connettore disegnato non garantisce che due dispositivi abbiano livelli compatibili, cablaggio bilanciato o gli stessi requisiti di alimentazione phantom.

I simboli di laboratorio e di movimento distinguono i singoli conduttori elettrici, i cavi completi e i tubi per fluidi. Per esempio, i collegamenti BNC/USB rappresentano cavi, mentre i terminali di alimentazione, logica e motore di un driver motore sono conduttori separati. Le parti esclusivamente meccaniche possono non avere terminali elettrici. Usa le etichette dei pin e la descrizione del simbolo invece di presumere che ogni elemento visibile sia un collegamento.

**I simboli delle apparecchiature Test & Measurement sono immagini per uno schema di configurazione.** Per gli strumenti che acquisiscono segnali simulati, usa **Simulation → Lab Equipment**; vedi [sorgenti e strumenti virtuali](../Simulation-Sources-and-Instruments/).

I simboli solari rappresentano cavi interi o collegamenti logici. Descrivono l'architettura del sistema; non specificano i singoli terminali di installazione, le portate dei cavi o uno schema di protezione completo.

## Librerie con modelli di simulazione
{: #libraries-with-simulation-models}

Usa queste raccolte quando vuoi [eseguire una simulazione di circuito](../Simulation/).

| Libreria | Contenuti | Scopo della modellazione |
| --- | --- | --- |
| **SPICE essentials** — 29 simboli | Componenti passivi, sorgenti, diodi, LED, transistor, trasformatore, risonatori, 741, LM358 e LM324 | Componenti analogici con un [modello incluso e mappatura dei pin preimpostata](../Bundled-SPICE-Models/) |
| **Digital logic** — 28 simboli | Porte, contatori e memorie | Comportamento logico configurabile implementato con modelli SPICE analogici portabili |
| **Functional blocks** — 17 simboli | ADC/DAC, interfacce di comunicazione, macchine a stati e blocchi I/O programmabili | Esplorare il comportamento a livello di sistema senza implementare un chip completo |
| **Sensors and interfaces** — 10 simboli | Sensori modellati, un punto di test, un interruttore analogico e un modulatore AM | Correlare uno stimolo configurato con l'uscita elettrica |

Questi modelli sono approssimazioni per esplorare il comportamento. Non garantiscono le prestazioni del dispositivo di un produttore specifico. I blocchi funzionali di microcontrollore, PLC o FPGA non eseguono firmware né HDL. La libreria **Digital logic** usa modelli comportamentali analogici ed è eseguibile nel browser; il [corso XSPICE](../XSPICE-Tutorial/) separato usa il motore event-driven della versione desktop.

Leggi le proprietà, le unità e la mappatura dei pin di ciascun modello. I modelli logici possono avere pin di alimentazione nascosti denominati **VCC** e **VSS**. Fornisci le reti di alimentazione corrispondenti e collega **VSS** alla massa SPICE **0**. Un'etichetta contenente la parola GND non crea da sola il nodo 0.

## Rendere i collegamenti elettrici inequivocabili
{: #make-wiring-unambiguous}

Mantieni attiva la griglia e termina i fili sugli effettivi punti di connessione. Un filo che tocca una presa non correlata o il terminale di un altro filo può creare un collegamento elettrico. Instrada i fili attorno a questi punti; una linea apparentemente ordinata non basta a stabilire la netlist desiderata.

Le prese delle apparecchiature non utilizzate possono rimanere scollegate. Alcuni avvisi del verificatore di circuiti relativi a fili che entrano nei contorni fisici dei pannelli sono previsti per questi disegni, ma i cortocircuiti e le giunzioni involontari devono essere corretti. Vedi [Fili](../Wires/) per la connettività elettrica e [Esempi inclusi](../Bundled-Examples/) per layout completi che utilizzano queste raccolte.
