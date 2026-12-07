---
layout: default
---
# Avvio rapido di TinyCAD Web
{: #tinycad-web-quick-start}

TinyCAD per il Web funziona nel browser senza installazione. Apre disegni `.dsn` e `.dzn` compressi, oltre a librerie `.tclib` compatibili con TinyCAD Desktop.

## Prima di iniziare
{: #before-you-start}

Usa un browser aggiornato. Chrome o Edge consentono l’accesso diretto ai file locali, se supportato dal browser; con altri browser puoi usare la procedura di caricamento e scaricamento dei file locali. Consenti il popup di accesso del provider quando colleghi un servizio di archiviazione cloud. Leggi i [Termini e condizioni](https://www.tinycad.net/TCs) e l’[Informativa sulla privacy](https://www.tinycad.net/Privacy).

## Aprire TinyCAD
{: #open-tinycad}

Vai a <https://online.tinycad.net/fs>. Puoi lavorare con un disegno locale o collegare Google Drive, Microsoft OneDrive o Dropbox nello stesso editor del browser. Non è necessario usare il vecchio indirizzo `/ga` per scegliere Google Drive.

La pagina di benvenuto propone **Nuovo disegno** e **Apri file…**. I controlli dei progetti diventano disponibili dopo aver collegato un provider cloud. Per assistenza, usa [TinyCAD Discord](https://discord.gg/bdXnjhrSYQ).

## Salvare un disegno locale
{: #save-a-local-drawing}

Scegli **Nuovo disegno** oppure **Apri file… → File locale**. Salva tramite la finestra di selezione file del browser, se disponibile; altrimenti, scarica la copia salvata. Per i singoli file locali non è necessario collegare un servizio cloud. L’edizione per browser con file locali non crea un progetto basato sul file system.

## Salvare nell’archiviazione cloud
{: #save-in-cloud-storage}

1. Apri **Connessioni cloud** nella barra del titolo e scegli un provider.
2. Leggi la spiegazione sull’accesso nella finestra di dialogo di connessione e scegli **Accedi**.
3. Completa l’accesso e concedi il consenso al provider, quindi torna a TinyCAD.
4. Usa **File → Apri** per selezionare un file locale o un provider collegato. Salva i file cloud di nuovo presso quel provider.
5. Fai clic sul nome dell’account collegato per disconnetterlo o cambiare provider. L’accesso a Google Drive richiede anche l’autorizzazione per aggiungere **Apri con TinyCAD** a Drive.

TinyCAD mantiene collegato un solo provider cloud alla volta. OneDrive e Dropbox sono limitati alla cartella speciale dell’app TinyCAD e alle sue sottocartelle. Google Drive mostra i file creati o caricati da TinyCAD, oltre a quelli che apri esplicitamente con TinyCAD. Per i dettagli sulle autorizzazioni, consulta [Archiviazione cloud](../Cloud-storage/).

## Avviare un progetto
{: #start-a-project}

Dopo aver stabilito la connessione, scegli **File → Apri progetto…**. Seleziona il provider nella finestra di dialogo del progetto, quindi apri una cartella esistente oppure scegli **Nuovo progetto → Crea e apri**. I controlli dei progetti sono disattivati quando il browser è disconnesso. Consulta [Progetti](../Projects/) per le operazioni sulle cartelle, le librerie condivise e gli schemi collegati.

Quando un progetto è aperto, **Apri** e **Apri recenti** mantengono aperti nel progetto i disegni che ne fanno parte. I file esterni si aprono in una finestra o scheda TinyCAD separata, lasciando invariato il progetto corrente.

## Privacy
{: #privacy}

La modifica dei disegni locali non carica il disegno tramite l’integrazione con l’archiviazione cloud. Le operazioni cloud inoltrano temporaneamente i contenuti dei file e i metadati tramite il backend di TinyCAD; TinyCAD non conserva copie dei file cloud sul server né ne esamina manualmente i contenuti. Le password dei provider non vengono mai trasmesse a TinyCAD. I token di autorizzazione e i dati essenziali del profilo vengono memorizzati in un cookie del browser crittografato, non nel database degli account TinyCAD. Leggi [Privacy dell’archiviazione cloud](../Cloud-storage/#privacy-and-connection-cookies) e l’[informativa completa sulla privacy](https://www.tinycad.net/Privacy#cloud-storage).

Le ricerche online facoltative, le analisi, i caricamenti pubblici e le funzionalità di IA hanno flussi di dati separati. La scelta di un file locale non disattiva automaticamente queste funzionalità.

## Passaggio successivo
{: #next-step}

Continua con [Il tuo primo disegno](../Your-first-drawing/) oppure torna a [Introduzione](../Getting-started/).
