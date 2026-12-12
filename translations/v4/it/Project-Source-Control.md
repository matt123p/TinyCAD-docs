---
layout: default
---
# Tenere traccia delle modifiche con Git
{: #track-changes-with-git}

Seleziona **Git** nella barra degli strumenti a sinistra in [modalità Progetto](../Projects/) per aprire **Controllo del codice sorgente (Source Control)**. Il pannello usa Git per tenere traccia delle modifiche ai file effettivi nella cartella del progetto. Per usare questi controlli, installa Git e rendilo disponibile nel percorso di sistema.

**Disponibilità.** Il pannello **Git** è disponibile in **TinyCAD v4 Desktop in modalità Progetto** su Windows, macOS e Linux. TinyCAD Web e TinyCAD v3 non dispongono di un pannello integrato di Controllo del codice sorgente. Git può anche gestire i file di disegno locali salvati tramite un client Git esterno. Vedi [Differenze tra le funzionalità](../Feature-Differences/).

![Pannello Controllo del codice sorgente accanto a uno schema di amplificatore, con il ramo corrente, le modifiche salvate e i controlli per il commit](/v4/Images/projects/source-control.png)

*Il pannello mostra i file salvati in Modifiche, i file preparati per il commit in Modifiche preparate e il ramo corrente sopra entrambi.*

## Iniziare con un repository esistente o crearne uno
{: #start-with-an-existing-repository-or-create-one}

- Apri una cartella di progetto già inclusa in un repository Git per visualizzarne il ramo corrente e le modifiche.
- Scegli **Inizializza repository (Initialize Repository)** per iniziare a tenere traccia delle modifiche nella cartella del progetto aperta.
- Per lavorare da un repository remoto esistente, usa **Azioni repository → Clona repository… (Repository actions → Clone Repository…)**. Inserisci l'origine e il nome della nuova cartella, quindi scegli dove crearla. TinyCAD apre la cartella clonata in modalità Progetto.

## Esaminare e registrare le modifiche
{: #review-and-commit-changes}

1. Salva i file che vuoi rendere visibili a Git. Usa **Salva tutto (Save All)** oppure **Salva i file di progetto aperti (Save open project files)** se sono state apportate modifiche in più schede.
2. In **Modifiche (Changes)**, usa **Prepara (Stage)** accanto a un file per includerlo nel commit successivo. Usa **Rimuovi dalla preparazione (Unstage)** in **Modifiche preparate (Staged Changes)** per escluderlo dal commit mantenendo le modifiche salvate.
3. Inserisci un **Messaggio di commit (Commit message)**, scegli **Esamina commit (Review Commit)**, quindi controlla i file preparati e scegli **Esegui commit (Commit)**.

La preparazione e il commit usano le versioni salvate dei file. Se una scheda contiene altre modifiche, TinyCAD può avvisarti che non sono ancora state salvate. Un commit registra lo snapshot preparato nel repository locale. Usa **Push** quando vuoi inviare i tuoi commit al repository remoto.

### Video dimostrativo
{: #video-walkthrough}

{% include video-player.html src="/v4/videos/projects/project-source-control.mp4" poster="/v4/Images/projects/source-control.png" caption="Prepara per il commit una modifica salvata a README, esamina l'elenco dei file preparati e crea un commit locale." %}

## Rami, cronologia e repository remoti
{: #branches-history-and-remotes}

Seleziona **Ramo corrente (Current branch)** per aprire **Rami (Branches)**. Il **Grafo dei rami (Branch graph)** mostra i collegamenti tra le cronologie dei rami. In **Rami locali (Local branches)**, seleziona un ramo e scegli **Passa al ramo selezionato (Switch to selected)** oppure **Unisci il ramo selezionato a quello corrente (Merge selected into current)**. In **Crea un ramo (Create a branch)**, inserisci un nome per creare un ramo a partire da quello corrente. Salva o chiudi i file non salvati prima di eseguire operazioni che possono sostituire i file su disco, come il passaggio a un altro ramo o il recupero delle modifiche. Se Git segnala un conflitto, risolvilo prima di eseguire il commit.

Usa **Azioni repository → Cronologia commit (Repository actions → Commit History)** per esaminare i commit precedenti. Lo stesso menu offre **Stash…**, **Worktree…** e **Pubblica ramo… (Publish Branch…)** quando sono disponibili per il repository.

Apri **Sincronizza repository (Synchronize repository)** accanto al ramo corrente per accedere a queste azioni.

| Azione | Descrizione |
| --- | --- |
| **Fetch** | Aggiorna la visualizzazione dei rami remoti senza modificare i file di lavoro. |
| **Pull** | Integra le modifiche dal ramo di tracciamento nel ramo locale. |
| **Push** | Invia i commit locali al ramo di tracciamento remoto. |
| **Sincronizza modifiche (Sync Changes)** | Esegue prima il pull e poi il push del ramo corrente. |

Configura un repository remoto o pubblica il ramo prima di usare le azioni che richiedono un ramo di tracciamento. Pull aggiorna il ramo locale solo se è possibile eseguire un avanzamento lineare. Se entrambi i rami hanno nuovi commit, riconciliali in Git prima di riprovare. I conteggi delle modifiche in entrata e in uscita aprono i rispettivi elenchi di commit.
