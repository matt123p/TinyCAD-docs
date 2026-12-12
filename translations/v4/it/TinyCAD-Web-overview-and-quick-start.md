---
layout: default
---
# Avviare TinyCAD Web
{: #start-tinycad-web}

TinyCAD per il Web viene eseguito nel browser senza installazione. Apre disegni `.dsn` e disegni compressi `.dzn`, nonché librerie `.tclib` compatibili con TinyCAD Desktop.

## Prima di iniziare
{: #before-you-start}

Usa un browser aggiornato. Chrome o Edge consentono l'accesso diretto ai file locali, se supportato dal browser; gli altri browser possono usare la procedura di caricamento e download dei file locali. Consenti il popup di accesso del provider quando ti connetti allo spazio di archiviazione cloud. Leggi i [Termini e condizioni](https://www.tinycad.net/TCs) e l'[Informativa sulla privacy](https://www.tinycad.net/Privacy).

## Aprire TinyCAD
{: #open-tinycad}

Vai a <https://online.tinycad.net/fs>. Puoi lavorare con un disegno locale o connettere Google Drive, Microsoft OneDrive o Dropbox nello stesso editor del browser. Non è necessario usare il vecchio indirizzo `/ga` per scegliere Google Drive.

La pagina iniziale offre **Nuovo disegno (New drawing)** e **Apri file… (Open file…)**. I controlli dei progetti diventano disponibili dopo la connessione a un provider cloud. Per assistenza, usa [TinyCAD Discord](https://discord.gg/bdXnjhrSYQ).

## Salvare un disegno locale
{: #save-a-local-drawing}

Scegli **Nuovo disegno (New drawing)** oppure **Apri file… (Open file…) → File locale (Local file)**. Salva tramite il selettore di file del browser, se disponibile; altrimenti, scarica la copia salvata. Non è necessaria una connessione cloud per i singoli file locali. L'edizione per browser con file locali non crea un progetto basato sul filesystem.

## Salvare nell'archivio cloud
{: #save-in-cloud-storage}

1. Apri **Connessioni cloud (Cloud connections)** nella barra del titolo e scegli un provider.
2. Leggi la spiegazione dell'accesso nella finestra di dialogo di connessione e scegli **Accedi (Sign in)**.
3. Completa l'accesso e concedi il consenso al provider, quindi torna a TinyCAD.
4. Usa **File → Apri (Open)** per selezionare un file locale o un provider connesso. Salva i file cloud di nuovo presso quel provider.
5. Fai clic sul nome dell'account connesso per disconnetterlo o cambiare provider. L'accesso a Google Drive richiede anche l'autorizzazione ad aggiungere **Apri con TinyCAD (Open with TinyCAD)** a Drive.

TinyCAD mantiene connesso un solo provider cloud alla volta. OneDrive e Dropbox sono limitati alla cartella speciale dell'app TinyCAD e alle relative sottocartelle. Google Drive mostra i file creati o caricati da TinyCAD, oltre ai file che apri esplicitamente con TinyCAD. Per i dettagli sulle autorizzazioni, vedi [Archiviazione cloud](../Cloud-storage/).

## Avviare un progetto
{: #start-a-project}

Dopo la connessione, scegli **File → Apri progetto… (Open project…)**. Seleziona il provider nella finestra di dialogo del progetto, quindi apri una cartella esistente oppure scegli **Nuovo progetto → Crea e apri (New project → Create and open)**. I controlli dei progetti sono disabilitati quando il browser è disconnesso. Vedi [Progetti](../Projects/) per le operazioni sulle cartelle, le librerie condivise e gli schemi collegati.

Quando è aperto un progetto, **Apri (Open)** e **Apri recenti (Open Recent)** mantengono i disegni all'interno di quel progetto. I file esterni si aprono in una finestra o scheda TinyCAD separata, preservando il progetto corrente.

## Privacy
{: #privacy}

La modifica dei disegni locali non carica il disegno tramite l'integrazione con l'archiviazione cloud. Le operazioni cloud trasferiscono temporaneamente i contenuti dei file e i metadati tramite il backend di TinyCAD; TinyCAD non conserva copie dei file cloud lato server né ne esamina manualmente i contenuti. Le password dei provider non arrivano mai a TinyCAD. I token di autorizzazione e i dati di base del profilo sono conservati in un cookie del browser crittografato, non nel database degli account di TinyCAD. Leggi [Privacy dell'archiviazione cloud](../Cloud-storage/#privacy-and-connection-cookies) e l'[informativa completa sulla privacy](https://www.tinycad.net/Privacy#cloud-storage).

Le ricerche online facoltative, le analisi, i caricamenti pubblici e le funzionalità di IA prevedono flussi di dati distinti. La scelta di un file locale non disattiva automaticamente queste funzionalità.

## Passaggio successivo
{: #next-step}

Continua con [Il tuo primo disegno](../Your-first-drawing/) oppure torna a [Introduzione](../Getting-started/).
