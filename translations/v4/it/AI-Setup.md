---
layout: default
---
# Collegare un provider e gestire la privacy
{: #connect-a-provider-and-manage-privacy}

Apri **Chat** nella barra degli strumenti di TinyCAD Desktop. Prima di allegare un disegno o una scheda tecnica, consulta [quali dati vengono inviati al provider](#settings-privacy-and-saving).

## Configurare una connessione
{: #set-up-a-connection}

### 1. Scegliere un provider
{: #choose-a-provider}

1. Apri **Chat** nella barra degli strumenti.
2. Fai clic su **Fai clic qui per accedere e usare l'IA** (Click here to Sign in to use AI) oppure sull'icona a forma di ingranaggio **Impostazioni IA** (AI settings) nell'intestazione del pannello.
3. In **Passaggio 1 — Scegli provider**, seleziona un provider, quindi fai clic su **Avanti** (Next).

![Impostazioni IA con il passaggio Provider](../Images/ai-assistant/setup-provider.png)

Puoi collegare un solo provider alla volta.

| Provider in TinyCAD | Requisiti |
| --- | --- |
| **ChatGPT** | Un account ChatGPT a pagamento idoneo con **Accedi con ChatGPT** (Sign In with ChatGPT), oppure una chiave API OpenAI con **Usa chiave API** (Use API Key). L'accesso all'account è disponibile nell'app Desktop. |
| **Anthropic Claude** | Una chiave API dalla [Claude Console](https://platform.claude.com/settings/keys), con accesso API e fatturazione per i modelli che utilizzi. |
| **Google Gemini** | Una chiave API da [Google AI Studio](https://aistudio.google.com/apikey). Alcuni modelli dispongono di un livello API gratuito limitato; sono previste limitazioni di disponibilità e quote. |
| **Compatibile con OpenAI** | La chiave API del servizio, l'URL di base API e un modello che supporti la chiamata degli strumenti. |
| **Ollama (in hosting locale)** | Un server Ollama locale in esecuzione e un modello installato che supporti gli strumenti. I modelli locali non richiedono una chiave API. |

Un abbonamento al normale sito di chat di un provider non fornisce automaticamente la fatturazione API o una chiave API. L'opzione esplicita di accesso all'account ChatGPT è un metodo di connessione distinto. Per Gemini, la procedura guidata usa una chiave API; l'accesso allo spazio di archiviazione Google Drive di TinyCAD non collega il suo assistente IA.

### 2. Collegare un account o una chiave API
{: #connect-an-account-or-api-key}

#### Usare un account ChatGPT
{: #use-a-chatgpt-account}

In TinyCAD Desktop, scegli **ChatGPT**, quindi **Accedi con ChatGPT** (Sign In with ChatGPT) al passaggio 2.

1. Fai clic su **Accedi con ChatGPT** (Sign in with ChatGPT). Completa l'accesso nel browser esterno.
2. Quando richiesto, autorizza l'uso del tuo piano ChatGPT. Accedere senza abilitare l'utilizzo del piano non basta per inviare richieste IA.
3. Torna a TinyCAD e scegli un modello quando la procedura guidata passa al passaggio 3.

Se è stato memorizzato un account, la schermata offre **Continua come …** (Continue as …) oppure **Accedi con un altro account** (Sign in with a different account). TinyCAD conserva un account alla volta. Dopo la connessione, sopra la casella del messaggio compaiono **Piano ChatGPT in uso** (Using ChatGPT plan) e **Gestisci utilizzo** (Manage usage). Il messaggio al primo utilizzo spiega che le richieste consumano la quota del piano o i crediti disponibili.

![Impostazioni IA di Desktop che offrono Accedi con ChatGPT o Usa chiave API](../Images/ai-assistant/setup-chatgpt-desktop.png)

L'accesso a ChatGPT richiede un account a pagamento idoneo; continuano ad applicarsi i limiti dell'account, dello spazio di lavoro e dell'app. Se una richiesta viene rifiutata, il sistema non passa silenziosamente alla fatturazione tramite chiave API. Consulta la [documentazione di OpenAI sull'accesso con ChatGPT](https://developers.openai.com/siwc/token-sharing-open-source) per la connessione tramite piano dell'account.

#### Usare una chiave API
{: #use-an-api-key}

1. Crea una chiave usando il link del provider mostrato al passaggio 2. Verifica che il progetto o l'account abbia accesso ai modelli che intendi usare.
2. Per **ChatGPT**, seleziona **Usa chiave API** (Use API Key). Gli altri provider in hosting mostrano direttamente la pagina di inserimento della chiave.
3. Incolla la chiave in **Chiave API** (API key). È mascherata; se necessario, **Mostra chiave API** (Show API key) la rende visibile mentre digiti.
4. Per **Compatibile con OpenAI**, inserisci anche l'**URL di base API** (API base URL) del servizio.
5. Fai clic su **Avanti** (Next). TinyCAD verifica la connessione e recupera automaticamente i modelli disponibili.

![Inserimento della chiave API di ChatGPT con un campo per la chiave mascherata e istruzioni del provider](../Images/ai-assistant/setup-api-key.png)

Se un endpoint non riesce a elencare i modelli, TinyCAD richiede un **ID modello** (Model ID) al passaggio 2. Inserisci l'identificatore esatto del provider e fai di nuovo clic su **Avanti** (Next); un breve messaggio di saluto ne verifica il funzionamento. Queste verifiche possono consumare la quota del provider. Se la connessione non riesce, la procedura resta al passaggio 2 e mostra l'errore.

Per Gemini, crea o seleziona un progetto in Google AI Studio e copia la relativa chiave API in TinyCAD. La [pagina dei prezzi dell'API Gemini di Google](https://ai.google.dev/gemini-api/docs/pricing) spiega quali modelli e utilizzi rientrano nel livello gratuito. I modelli a pagamento o un utilizzo superiore potrebbero richiedere la fatturazione.

![Configurazione di Google Gemini con il link alla chiave di Google AI Studio](../Images/ai-assistant/setup-gemini.png)

### 3. Scegliere un modello e il livello di ragionamento
{: #pick-a-model-and-thinking-level}

Dopo una connessione riuscita, scegli un modello in **Passaggio 3 — Scegli modello** (Step 3 — Pick Model), regola **Ragionamento** (Thinking), quindi fai clic su **Fine** (Finish).

![Selezione del modello e cursore Ragionamento nel passaggio finale della configurazione](../Images/ai-assistant/setup-model.png)

L'elenco dei modelli in questa illustrazione è un esempio; l'elenco effettivo dipende dal provider, dall'endpoint e dall'account. ChatGPT mostra i modelli Sol, Luna e Astra supportati restituiti dalla connessione. Le versioni più recenti sono mostrate per prime; le versioni precedenti si trovano in **Altri modelli** (More models) e vengono memorizzate fino a sei scelte recenti.

Scegli un modello che supporti gli **strumenti** (tools), così potrà esaminare e modificare i documenti TinyCAD. Per interpretare immagini di circuiti o schede tecniche contenenti diagrammi, scegli anche un modello che supporti la **visione** (vision). Un endpoint generico per chat testuale non è sufficiente per tutte le attività.

**Ragionamento** (Thinking) va da **Minimo** (Minimal) a **Massimo** (Max), con valore iniziale **Medio** (Medium). I livelli disponibili dipendono dal provider. Le impostazioni più alte possono richiedere più tempo e consumare una quota maggiore; Massimo indica il livello più elevato supportato dal provider. Puoi cambiare modello e livello di ragionamento tra una risposta e l'altra usando l'icona del modello accanto alla casella del messaggio.

### Alternativa: usare Ollama in locale
{: #alternative-use-local-ollama}

1. [Installa Ollama](https://ollama.com/download) e avvia il relativo server.
2. Scarica un modello con [supporto alla chiamata degli strumenti](https://docs.ollama.com/capabilities/tool-calling), usando `ollama pull MODEL_NAME` con il nome effettivo del modello. Per le attività con immagini/PDF, verifica anche il supporto alla visione e la capacità del contesto.
3. Nel passaggio del provider di TinyCAD, scegli **Ollama (in hosting locale)** (Ollama (hosted locally)).
4. Usa **URL API Ollama** (Ollama API URL), normalmente `http://localhost:11434/v1`, quindi fai clic su **Avanti** (Next) per elencare i modelli installati.
5. Scegli un modello e un livello di ragionamento, quindi fai clic su **Fine** (Finish).

![Configurazione di Ollama con l'URL API locale e le indicazioni sull'origine del browser](../Images/ai-assistant/setup-ollama.png)

La connessione Ollama accetta URL localhost/loopback. Per un server remoto, scegli **Compatibile con OpenAI** (OpenAI compatible). Assegna a un modello locale un contesto sufficiente per la conversazione e gli strumenti di TinyCAD; consulta la [configurazione del contesto di Ollama](https://docs.ollama.com/api/openai-compatibility#setting-the-local-context-size).

Le richieste a Ollama locale vengono inviate direttamente al server locale. Per l'inferenza locale, scegli un modello in esecuzione localmente: i modelli cloud configurati tramite un server Ollama possono comunque utilizzare un servizio cloud.

Una volta connesso, [prova una piccola modifica su una copia del disegno](../AI-Tasks/).

## Impostazioni, privacy e salvataggio
{: #settings-privacy-and-saving}

L'icona a forma di ingranaggio **Impostazioni IA** (AI settings) mostra il provider e il metodo di connessione correnti, insieme ai controlli di modello/ragionamento e a **Salva** (Save). Per una connessione con chiave offre **Cancella chiave API** (Clear API key); per un account ChatGPT offre **Esci** (Sign out); per Ollama locale offre **Disconnetti Ollama** (Disconnect Ollama). Disconnettiti prima di configurare un altro provider. **Annulla** (Cancel) mantiene la connessione esistente e le impostazioni salvate.

![Impostazioni IA per una connessione esistente con chiave API](../Images/ai-assistant/connection-settings.png)

Le chiavi API e la cronologia delle conversazioni restano nella memoria dell'applicazione; le chiavi non vengono salvate nelle preferenze o nei disegni. Dopo aver ricaricato/riavviato, devi reinserire una chiave API. Le preferenze non segrete relative a provider, endpoint, modello e ragionamento possono essere memorizzate. L'autorizzazione dell'account ChatGPT è gestita separatamente dal runtime locale e può persistere dopo i riavvii; Desktop usa la cifratura sicura del sistema operativo quando disponibile.

Per l'IA in hosting, messaggi, allegati e contenuto o anteprime del documento richiesti dai relativi strumenti vengono inviati al provider selezionato. Le connessioni in hosting tramite chiave API inviano le richieste direttamente all'endpoint selezionato; TinyCAD non fornisce un relay del provider. I servizi compatibili devono consentire l'accesso dal browser (CORS) e normalmente usare HTTPS; localhost è un'eccezione. Per un flusso di lavoro interamente locale, usa un modello Ollama locale e documenti di riferimento locali forniti dall'utente, evitando ricerche online di simboli e modelli cloud.

I componenti e i circuiti generati richiedono comunque una verifica ingegneristica. Controlla la piedinatura esatta del package, la potenza nominale, la tensione di alimentazione, i livelli logici e i limiti operativi consultando le schede tecniche reali. La convalida strutturale di TinyCAD, i controlli delle regole di progettazione e i controlli delle connessioni del layout aiutano a individuare gli errori; non dimostrano che il circuito funzioni, non sostituiscono la simulazione e non attestano che l'hardware sia stato collaudato.

## Risoluzione dei problemi
{: #troubleshooting}

| Sintomo | Cosa verificare |
| --- | --- |
| **Chat non è disponibile o non compare** | Usa una versione aggiornata di TinyCAD v4. Apri il disegno o la libreria desiderati e cerca Chat nella relativa barra degli strumenti. |
| **L'accesso all'account ChatGPT non è disponibile** | Usa TinyCAD Desktop. Se il provider lo supporta, puoi anche connetterti con una chiave API. Consenti l'apertura della finestra di accesso esterna e abilita l'uso del piano ChatGPT durante la richiesta di autorizzazione. |
| **Il passaggio 2 non prosegue** | Leggi l'errore di connessione. Controlla la chiave, l'accesso ai modelli, la fatturazione/quota API, l'URL dell'endpoint e la connessione Internet. TinyCAD esegue questa verifica quando fai clic su Avanti. |
| **Non compare alcun modello** | Controlla l'accesso al provider. Per gli endpoint senza rilevamento dei modelli, inserisci l'ID modello richiesto. Installa un modello compatibile con gli strumenti prima di collegare Ollama. |
| **Ollama locale non riesce a connettersi** | Avvia il server, controlla l'URL API locale, consenti l'origine esatta di TinyCAD tramite OLLAMA_ORIGINS, riavvia Ollama e consenti l'accesso alla rete locale dal browser se richiesto. |
| **L'assistente risponde ma non riesce a modificare o leggere le immagini** | Controlla il supporto del modello per strumenti/visione. Allega un ritaglio leggibile o un numero inferiore di pagine PDF. |
| **Uno strumento segnala che il disegno è cambiato** | Fai rileggere all'assistente lo stato corrente e riprova. Le modifiche già applicate restano disponibili tramite Annulla. |
| **Una risposta si interrompe a causa di un limite del provider** | Prova un'attività più semplice o un livello di ragionamento inferiore. TinyCAD può riprovare automaticamente le risposte incomplete; i nuovi tentativi possono consumare ulteriore quota. Le modifiche completate possono essere annullate. |

Continua con [librerie di simboli personalizzate](../Custom-symbol-libraries/), [modifica dei simboli](../Editing-a-Symbol/), [riordino del layout](../Layout-Tidy-Up/) o [simulazione](../Simulation/).
