---
layout: default
---
# Archiviazione cloud
{: #cloud-storage}

L’editor nel browser può salvare disegni e progetti su **Google Drive**, **Microsoft OneDrive** o **Dropbox**. Puoi anche aprire e salvare singoli file locali senza collegare un account cloud. Le edizioni Desktop e Workspace usano l’archiviazione del file system; non offrono queste connessioni cloud.

## Collegare un provider
{: #connect-a-provider}

Per aprire un file cloud, scegli **File → Apri** e seleziona un provider. Se il provider è disconnesso, TinyCAD ti chiede di accedere e apre il selettore di file dopo la connessione. Puoi anche connetterti dalla barra degli strumenti in qualsiasi momento.

1. Apri [TinyCAD nel browser](https://online.tinycad.net/fs).
2. Apri **Connessioni cloud** nell’angolo superiore destro. Quando è connesso, lo stesso pulsante mostra il provider e il nome del tuo account. Fai clic sul nome per visualizzare direttamente le azioni; non è presente alcun sottomenu aggiuntivo.
3. Scegli **Connetti a Google Drive**, **Connetti a Microsoft OneDrive** o **Connetti a Dropbox**.

   ![Menu delle connessioni cloud con le opzioni per connettersi a Google Drive, Microsoft OneDrive o Dropbox](/v4/Images/cloud-storage/cloud-connections.png){: width="346" }

4. Leggi la spiegazione dell’accesso e l’[informativa sulla privacy di TinyCAD](https://www.tinycad.net/Privacy#cloud-storage) collegata, quindi scegli **Accedi**.

   ![La finestra di dialogo Connetti a Dropbox di TinyCAD spiega l’accesso alla cartella dell’app e mostra il pulsante Accedi](/v4/Images/cloud-storage/dropbox-sign-in.png){: width="632" }

5. Completa l’accesso e il consenso del provider nell’altra finestra. Consenti le finestre popup di accesso se il browser le blocca. Torna a TinyCAD al termine della connessione.

È possibile collegare a TinyCAD un solo provider cloud alla volta. Quando colleghi un altro provider, TinyCAD disconnette gli altri collegamenti cloud. Non uscirai dall’account sul sito web del provider e i tuoi file non verranno eliminati.

## A quali file può accedere TinyCAD?
{: #which-files-can-tinycad-access}

| Provider | File accessibili |
| --- | --- |
| **Microsoft OneDrive** | La cartella dedicata dell’app TinyCAD, normalmente in `Apps/<application name>`, e le relative sottocartelle. TinyCAD non può accedere ai file che si trovano al di fuori di questa cartella. |
| **Dropbox** | La cartella dedicata dell’app TinyCAD e le relative sottocartelle. L’integrazione usa il tipo di accesso Dropbox **Cartella dell’app**, anziché **Dropbox completo**. I file al di fuori della cartella speciale non sono accessibili. |
| **Google Drive** | File e cartelle creati o caricati da TinyCAD, oltre ai file che apri esplicitamente con TinyCAD. TinyCAD non può sfogliare gli altri file di Drive. Google Drive conserva anche le impostazioni specifiche dell’app TinyCAD. |

Per OneDrive e Dropbox, sposta o copia un disegno esistente nella cartella speciale dell’app usando il gestore file del provider. Per Google Drive, la creazione di una cartella di progetto non autorizza automaticamente tutti i file esistenti al suo interno. Puoi copiare disegni locali in un progetto trascinandoli nel pannello **File** di TinyCAD. Quando accedi a Google Drive, TinyCAD chiede l’autorizzazione per comparire nel menu **Apri con** di Drive. Una volta concessa, puoi aprire direttamente da Drive i file supportati.

La finestra di dialogo di accesso spiega le autorizzazioni prima che tu le conceda. Se Dropbox richiede l’accesso a **Dropbox completo** anziché alla cartella dell’app, annulla e contatta l’operatore di TinyCAD; questi tipi di accesso sono configurati separatamente da Dropbox.

## Progetti e file normali
{: #projects-and-ordinary-files}

Scegli **File → Apri progetto…** e seleziona un provider nel selettore dei progetti. Se devi accedere, usa il pulsante **Connetti a** del provider nel selettore. Dopo la connessione, puoi aprire un progetto esistente o crearne uno nuovo.

Il selettore dei progetti elenca le cartelle di primo livello nello spazio di archiviazione accessibile del provider connesso. I progetti di Google Drive si trovano direttamente in **Il mio Drive**; quelli di OneDrive e Dropbox si trovano nella cartella dell’app TinyCAD. I progetti possono contenere sottocartelle. Consulta [Progetti](../Projects/) per informazioni sulla creazione, l’apertura e l’eliminazione delle cartelle di progetto.

![Finestra di dialogo Apri progetto con Microsoft OneDrive selezionato e la cartella di esempio Amplificatore stereo pronta per l’apertura](/v4/Images/cloud-storage/onedrive-project-picker.png){: width="592" }

**File → Apri** rimane disponibile quando è aperto un progetto. Un disegno all’interno del progetto si apre insieme ai file del progetto. Un file esterno al progetto si apre in una finestra o scheda del browser TinyCAD separata, lasciando intatti il progetto corrente e il lavoro non salvato. **Apri recenti** segue la stessa regola. Questo comportamento si applica anche alle edizioni Desktop e Workspace, che usano i rispettivi file system.

Una piccola icona di caricamento nella barra del titolo indica che è in corso un’operazione cloud. Non copre né blocca l’editor. Attendi il completamento del salvataggio prima di chiudere la finestra.

## Disconnettersi
{: #disconnect}

Fai clic sul nome dell’account e scegli **Disconnetti<provider>**. TinyCAD elimina il cookie di connessione. I tuoi file cloud rimangono presso il provider. Il consenso concesso al provider può rimanere attivo finché non lo revochi separatamente nelle impostazioni dell’account del provider.

## Privacy e cookie di connessione
{: #privacy-and-connection-cookies}

L’accesso è gestito direttamente dal provider. TinyCAD non riceve né memorizza mai la password del provider. Riceve invece token di autorizzazione e informazioni di base sull’account, come il nome visualizzato e l’identificativo dell’account, per eseguire le operazioni richieste.

Questi dati sono conservati in un cookie del browser crittografato, con attributi Secure e HttpOnly, per un massimo di 30 giorni dalla connessione. Un cookie separato per la procedura di accesso dura al massimo 10 minuti. Il backend decrittografa temporaneamente il cookie per le richieste al provider; non salva queste credenziali cloud né i profili nel database degli account TinyCAD.

I contenuti e i metadati dei file cloud transitano temporaneamente attraverso il backend di TinyCAD per eseguire le operazioni richieste. TinyCAD non conserva copie lato server dei file cloud, non ne esamina manualmente i contenuti e non li usa per analisi, pubblicità o addestramento di modelli non pertinenti. Il provider conserva i file secondo le proprie norme. Il browser potrebbe conservare i percorsi recenti, le preferenze del provider e lo stato dell’interfaccia del progetto finché non ne cancelli i dati.

Consulta l’[informativa sulla privacy di TinyCAD](https://www.tinycad.net/Privacy#cloud-storage) per informazioni sulla conservazione, la registrazione e i flussi di dati separati per i caricamenti pubblici e gli strumenti IA facoltativi.
