---
layout: default
---
# Spostare e condividere progetti
{: #move-and-share-projects}

Un disegno principale può dipendere da disegni secondari situati in altre cartelle. Mantieni invariati i percorsi relativi, così il progetto si aprirà anche su un altro computer.

## Importare un disegno esistente in un progetto
{: #bring-an-existing-drawing-into-a-project}

1. [Apri una cartella di progetto](../Projects/#open-switch-or-close-a-project). In **File (Files)**, crea le sottocartelle necessarie.
2. Trascina i file locali dal file manager sulla cartella di destinazione in **File (Files)**. Per copiare il contenuto di una cartella, crea la cartella in TinyCAD e trascinaci i file. Conserva gli originali finché non hai verificato la copia.
3. Apri la copia da **File (Files)**. Un file aperto al di fuori del progetto può apparire in una finestra o scheda separata.
4. Copia nel progetto i file **.tclib** condivisi. Fai clic con il pulsante destro su ciascuno in **File (Files)** e scegli **Aggiungi alle librerie personalizzate (Add to Custom Libraries)**. [Librerie di progetto](../Projects/#project-libraries) spiega come TinyCAD registra questi percorsi.

## Preparare la consegna
{: #prepare-the-handover}

- Usa **Salva tutto (Save All)**. Includi il disegno principale, tutti i disegni secondari collegati, il file **.tcproject** del progetto, se presente, e tutte le librerie e i file di supporto necessari al destinatario. Quando copi, controlla che non vi siano file nascosti.
- Indica il disegno principale in un breve README. Elenca eventuali dipendenze esterne e specifica quali risultati o esportazioni sono aggiornati.
- Esamina la cartella per individuare note private e materiale non pertinente. Per uno snapshot, copia i file del progetto e le relative sottocartelle in una cartella separata e archiviala. Escludi la cronologia Git, a meno che tu non intenda condividerla. Per il lavoro continuativo, consulta [controllo del codice sorgente](../Project-Source-Control/).
- Per l'archiviazione cloud, rispetta i [limiti di accesso del provider](../Cloud-storage/#which-files-can-tinycad-access). Se scarichi i file singolarmente, ricrea la struttura delle cartelle prima di riaprire il progetto.

## Verificare la copia
{: #test-the-copy}

Apri la cartella copiata come progetto, quindi apri il disegno principale. Espandi **Gerarchia (Hierarchy)** e apri ogni disegno secondario. Se un simbolo mostra **?**, [ripara il collegamento](../Hierarchical-Designs/#update-symbols-and-repair-links). Verifica che le librerie personalizzate siano presenti e confronta la [BOM del disegno principale](../Bill-Of-Materials/#project-mode) con l'originale prima di distribuire la copia.

![Progetto stereo copiato con Audio.tclib, il disegno principale stereo, Mono amplifier.dsn e Power supply.dsn in File](/v4/Images/tasks/stereo-files.png)

In questa copia, il disegno principale e i due file secondari si trovano accanto alla libreria condivisa. **Gerarchia (Hierarchy)** mostra due istanze dello stesso file dell'amplificatore mono, U1 e U2. U3 è collegato all'alimentatore.

![L'amplificatore stereo riaperto contiene due istanze dell'amplificatore mono e un disegno secondario dell'alimentatore](/v4/Images/tasks/stereo-tree.png)
