---
layout: default
---
# Aprire, salvare e condividere i disegni
{: #open-save-and-share-drawings}

Usa **Nuovo disegno** per creare un foglio vuoto oppure **File → Apri** per aprire un file esistente. Per provare delle modifiche senza alterare l'originale, scegli **Salva con nome** e assegna alla copia un nome diverso prima di modificarla.

## Dove verrà salvato il file?
{: #where-will-the-file-go}

| Edizione | Salvare un disegno | Riaprirlo |
| --- | --- | --- |
| TinyCAD Desktop | Scegli **File → Salva con nome**, seleziona una cartella e immetti un nome file. Usa **Salva** per le modifiche successive. | Scegli **File → Apri** oppure seleziona il disegno dall'elenco dei file recenti. |
| TinyCAD Web con file locali | Usa **Salva** o **Salva con nome**. Se l'accesso diretto ai file non è disponibile, il browser scarica una copia. | Scegli **Apri file… → File locale** e seleziona la copia più recente. Se sono presenti copie numerate, controlla la cartella Download. |
| TinyCAD Web con archiviazione cloud | [Connetti un provider](../Cloud-storage/) e scegli la destinazione al momento del salvataggio. | Apri il file dallo stesso account. Se non è presente, controlla le cartelle accessibili del provider. |
| Workspace | Salva nel file system del server disponibile nel tuo workspace. | Riapri il file o [progetto](../Projects/) in quel workspace. |

All'interno di un progetto, **Salva** si applica al file attivo. **Salva tutto** mantiene le modifiche apportate ai file aperti. Prima di passare da un progetto all'altro, controlla i punti sulle schede dei file.

<details markdown="1">
<summary>Confronto tra un download del browser e un salvataggio in Workspace</summary>

**Download locale dal browser**

Quando il browser scarica una copia, apri l'elenco dei download. Usa il pulsante della cartella accanto al file più recente per individuarlo. Questo esempio proviene da una sessione locale di TinyCAD Web.

![L'elenco dei download del browser mostra LED.dzn e un pulsante per aprire la relativa cartella](/v4/Images/tasks/download-list.png)

**Workspace**

Scegli **Salva con nome**, seleziona la destinazione in **Workspace**, immetti un nome file e scegli **Salva**. Riapri il file da quel workspace.

![Finestra di dialogo Salva file di Workspace con Indicator.dsn inserito nella casella del nome file](/v4/Images/tasks/workspace-save.png)

</details>

## Inviare una copia
{: #send-a-copy}

1. Salva il disegno. Riapri il file salvato e verifica una modifica recente.
2. Per consentire la modifica, invia il file **.dsn** o **.dzn**. Mantieni l'estensione scelta da TinyCAD. Per un file di simulazione più piccolo, consulta [salvare senza risultati](../Simulation/#save-and-share-results).
3. Per i disegni collegati, [condividi il progetto completo](../Share-projects/). Se il destinatario deve solo visualizzarlo, [esportalo in PDF o SVG](../Printing/).

Conserva una copia di backup separata prima di sostituire un progetto esistente. [Formati di file](../File-formats/) spiega quali file TinyCAD può riaprire.
