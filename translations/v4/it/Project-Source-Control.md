---
layout: default
---
# Controllo del codice sorgente
{: #project-source-control}

Seleziona **Git** nella barra degli strumenti a sinistra in [modalità Progetto](../Projects/) per aprire **Controllo del codice sorgente**. Il pannello usa Git per tenere traccia delle modifiche ai file effettivi nella cartella del progetto. Per usare questi controlli, installa Git e rendilo disponibile nel percorso di sistema.

**Disponibilità.** Il pannello **Git** è disponibile in **modalità Progetto di TinyCAD v4 Desktop** su Windows, macOS e Linux. TinyCAD Web e TinyCAD v3 non dispongono di un pannello integrato per il controllo del codice sorgente. Git può anche gestire i file di disegno locali salvati tramite un client Git esterno. Vedi [Differenze tra le funzionalità](../Feature-Differences/).

![Pannello Controllo del codice sorgente accanto a uno schema di amplificatore, con il branch corrente, le modifiche salvate e i controlli per i commit](/v4/Images/projects/source-control.png)

*Il pannello mostra i file salvati in Modifiche, i file nell'area di staging in Modifiche nell'area di staging e il branch corrente sopra entrambi.*


## Inizia con un repository esistente o creane uno
{: #start-with-an-existing-repository-or-create-one}

- Apri una cartella di progetto già contenuta in un repository Git per visualizzarne il branch e le modifiche correnti.
- Scegli **Inizializza repository** per iniziare a tenere traccia delle modifiche nella cartella del progetto aperta.
- Per lavorare da un repository remoto esistente, usa **Azioni repository → Clona repository…**. Inserisci l'origine e il nome della nuova cartella, quindi scegli dove crearla. TinyCAD apre la cartella clonata in modalità Progetto.

## Esamina e conferma le modifiche
{: #review-and-commit-changes}

1. Salva i file che vuoi rendere visibili a Git. Usa **Salva tutto** o **Salva i file di progetto aperti** se hai modifiche in più schede.
2. In **Modifiche**, usa **Aggiungi all'area di staging (Stage)** accanto a un file per includerlo nel commit successivo. Usa **Rimuovi dall'area di staging (Unstage)** in **Modifiche nell'area di staging** per escluderlo dal commit mantenendo le modifiche salvate.
3. Inserisci un **Messaggio di commit**, scegli **Esamina commit**, quindi controlla i file nell'area di staging e scegli **Esegui commit**.

L'aggiunta all'area di staging e il commit usano le versioni salvate dei file. Se una scheda contiene ulteriori modifiche, TinyCAD può avvisarti che non sono ancora state salvate. Un commit registra lo snapshot dei file nell'area di staging nel repository locale. Usa **Push** quando vuoi inviare i tuoi commit al repository remoto.

### Video dimostrativo
{: #video-walkthrough}

{% include video-player.html src="/v4/videos/projects/project-source-control.mp4" poster="/v4/Images/projects/source-control.png" caption="Aggiungi all'area di staging una modifica salvata al README, esamina l'elenco dei file nell'area di staging e crea un commit locale." %}


## Branch, cronologia e repository remoti
{: #branches-history-and-remotes}

Seleziona **Branch corrente** per aprire **Branch**. Il **Grafico dei branch** mostra le relazioni tra le cronologie dei branch. In **Branch locali**, seleziona un branch e scegli **Passa al selezionato** oppure **Unisci il selezionato al branch corrente**. In **Crea un branch**, inserisci un nome per creare un branch a partire da quello corrente. Salva o chiudi i file non salvati prima delle operazioni che possono sostituire i file sul disco, come il passaggio a un altro branch o il recupero delle modifiche. Se Git segnala un conflitto, risolvilo prima di eseguire il commit.

Usa **Azioni repository → Cronologia commit** per esaminare i commit precedenti. Lo stesso menu fornisce **Stash…**, **Worktree…** e **Pubblica branch…** quando applicabili al repository.

Apri **Sincronizza repository** accanto al branch corrente per accedere a queste azioni.

| Azione | Funzione |
| --- | --- |
| **Fetch** | Aggiorna la visualizzazione dei branch remoti senza modificare i file di lavoro. |
| **Pull** | Porta le modifiche dal branch di monitoraggio al branch locale. |
| **Push** | Invia i commit locali al branch remoto di monitoraggio. |
| **Sincronizza modifiche** | Esegue il pull e poi il push del branch corrente. |

Configura un repository remoto o pubblica il branch prima di usare le azioni che richiedono un branch di monitoraggio. Il pull aggiorna il branch locale solo quando è possibile eseguire un avanzamento rapido. Se entrambi i branch contengono nuovi commit, riconciliali in Git prima di riprovare. I conteggi delle modifiche in entrata e in uscita aprono gli elenchi corrispondenti di commit.
