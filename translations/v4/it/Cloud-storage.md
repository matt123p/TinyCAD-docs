---
layout: default
---
# Collegare l’archiviazione cloud
{: #connect-cloud-storage}

L’editor nel browser può salvare disegni e progetti su **Google Drive**, **Microsoft OneDrive** o **Dropbox**. Puoi anche aprire e salvare singoli file locali senza collegare un account cloud. Le edizioni Desktop e Workspace usano il proprio filesystem; non offrono queste connessioni cloud.

## Collegare un provider
{: #connect-a-provider}

Per aprire un file cloud, scegli **File → Apri (Open)** e seleziona un provider. Se il provider non è collegato, TinyCAD ti chiede di accedere e, dopo il collegamento, apre il selettore file. Puoi anche collegarti dalla barra degli strumenti in qualsiasi momento.

1. Apri [TinyCAD nel browser](https://online.tinycad.net/fs).
2. Apri **Connessioni cloud** nell’angolo in alto a destra. Quando è collegato, lo stesso pulsante mostra il provider e il nome del tuo account. Fai clic sul nome per visualizzare direttamente le azioni; non è presente un ulteriore sottomenu.
3. Scegli **Connetti a Google Drive (Connect to Google Drive)**, **Connetti a Microsoft OneDrive (Connect to Microsoft OneDrive)** o **Connetti a Dropbox (Connect to Dropbox)**.

   ![Menu Connessioni cloud con le opzioni per connettersi a Google Drive, Microsoft OneDrive o Dropbox](/v4/Images/cloud-storage/cloud-connections.png){: width="346" }

4. Leggi la spiegazione sull’accesso e l’[informativa sulla privacy di TinyCAD](https://www.tinycad.net/Privacy#cloud-storage) collegata, quindi scegli **Accedi (Sign in)**.

   ![La finestra di dialogo Connetti a Dropbox di TinyCAD spiega l’accesso alla cartella dell’app e mostra il pulsante Accedi](/v4/Images/cloud-storage/dropbox-sign-in.png){: width="632" }

5. Completa l’accesso e il consenso del provider nell’altra finestra. Consenti i popup di accesso se il browser li blocca. Torna a TinyCAD al termine del collegamento.

È possibile collegare a TinyCAD un solo provider cloud alla volta. Collegando un altro provider, vengono scollegati gli altri collegamenti cloud di TinyCAD. Questo non ti disconnette dal sito web del provider e non elimina i tuoi file.

## A quali file può accedere TinyCAD?
{: #which-files-can-tinycad-access}

| Provider | File accessibili |
| --- | --- |
| **Microsoft OneDrive** | La cartella dedicata dell’app TinyCAD, normalmente in `Apps/<application name>`, e le relative sottocartelle. TinyCAD non può accedere ai file al di fuori di questa cartella. |
| **Dropbox** | La cartella dedicata dell’app TinyCAD e le relative sottocartelle. L’integrazione usa il tipo di accesso **Cartella dell’app (App folder)** di Dropbox, anziché **Dropbox completo (Full Dropbox)**. I file al di fuori della cartella speciale non sono accessibili. |
| **Google Drive** | File e cartelle creati o caricati da TinyCAD, oltre ai file che apri esplicitamente con TinyCAD. TinyCAD non può sfogliare gli altri file di Drive. Google Drive conserva anche le impostazioni specifiche dell’app TinyCAD. |

Per OneDrive e Dropbox, sposta o copia un disegno esistente nella cartella speciale dell’app usando il gestore file del provider. Per Google Drive, la creazione di una cartella di progetto non autorizza automaticamente tutti i file esistenti al suo interno. Puoi copiare disegni locali in un progetto trascinandoli nel pannello **File** di TinyCAD. Quando accedi a Google Drive, TinyCAD chiede il permesso di comparire nel menu **Apri con** di Drive. Dopo averlo concesso, puoi aprire i file supportati direttamente da Drive.

La finestra di accesso spiega i permessi prima che tu li autorizzi. Se Dropbox richiede l’accesso **Dropbox completo (Full Dropbox)** anziché alla cartella dell’app, annulla e contatta l’operatore di TinyCAD; Dropbox configura separatamente questi tipi di accesso.

## Progetti e file ordinari
{: #projects-and-ordinary-files}

Scegli **File → Apri progetto… (Open project…)** e seleziona un provider nel selettore dei progetti. Se devi accedere, usa il pulsante **Connetti a (Connect to)** del provider nel selettore. Dopo il collegamento, puoi aprire un progetto esistente o crearne uno nuovo.

Il selettore dei progetti elenca le cartelle di primo livello nell’archiviazione accessibile del provider collegato. I progetti di Google Drive si trovano direttamente in **Il mio Drive**; quelli di OneDrive e Dropbox si trovano nella cartella dell’app TinyCAD. I progetti possono contenere sottocartelle. Consulta [Progetti](../Projects/) per informazioni su come creare, aprire ed eliminare cartelle di progetto.

![Finestra di dialogo Apri progetto con Microsoft OneDrive selezionato e la cartella di esempio Stereo amplifier pronta per l’apertura](/v4/Images/cloud-storage/onedrive-project-picker.png){: width="592" }

**File → Apri (Open)** resta disponibile quando è aperto un progetto. Un disegno all’interno del progetto si apre insieme ai file del progetto. Un file esterno al progetto si apre in una finestra o scheda del browser TinyCAD separata, lasciando aperti il progetto corrente e il lavoro non salvato. **Apri recenti (Open Recent)** segue la stessa regola. Questo comportamento vale anche per le edizioni Desktop e Workspace, che usano i rispettivi filesystem.

Una piccola icona di caricamento nella barra del titolo indica che è in corso un’operazione cloud. Non copre né blocca l’editor. Attendi il completamento del salvataggio prima di chiudere la finestra.

## Disconnettere
{: #disconnect}

Fai clic sul nome dell’account e scegli **Disconnetti (Disconnect)<provider>**. TinyCAD cancella il proprio cookie di connessione. I tuoi file cloud restano presso il provider. Il consenso fornito al provider può rimanere attivo finché non lo revochi separatamente nelle impostazioni dell’account del provider.

## Privacy e cookie di connessione
{: #privacy-and-connection-cookies}

L’accesso viene gestito direttamente dal provider. TinyCAD non riceve né memorizza mai la password del provider. Riceve invece token di autorizzazione e informazioni di base sull’account, come il nome visualizzato e l’identificativo dell’account, per eseguire le operazioni richieste.

Queste informazioni vengono conservate in un cookie del browser crittografato, Secure e HttpOnly, per un massimo di 30 giorni dal collegamento. Un cookie separato per il flusso di accesso dura fino a 10 minuti. Il backend decifra temporaneamente il cookie per le richieste al provider; non salva queste credenziali cloud o questi profili nel database degli account di TinyCAD.

I contenuti e i metadati dei file cloud transitano temporaneamente attraverso il backend di TinyCAD per eseguire le operazioni richieste. TinyCAD non conserva copie dei file cloud sul server, non ne esamina manualmente i contenuti e non li usa per analisi, pubblicità o addestramento di modelli non pertinenti. Il provider conserva i file secondo le proprie politiche. Il browser può conservare percorsi recenti, preferenze del provider e lo stato dell’interfaccia dei progetti finché non ne cancelli i dati di archiviazione.

Consulta l’[informativa sulla privacy di TinyCAD](https://www.tinycad.net/Privacy#cloud-storage) per informazioni sulla conservazione, sulla registrazione e sui flussi di dati separati per i caricamenti pubblici e gli strumenti IA opzionali.
