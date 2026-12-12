---
layout: default
---
# Een provider verbinden en privacy beheren
{: #connect-a-provider-and-manage-privacy}

Open **Chat** op de werkbalk in TinyCAD Desktop. Bekijk voordat u een tekening of gegevensblad toevoegt [wat er naar de provider wordt verzonden](#settings-privacy-and-saving).

## Een verbinding instellen
{: #set-up-a-connection}

### 1. Een provider kiezen
{: #choose-a-provider}

1. Open **Chat** op de werkbalk.
2. Klik op **Click here to Sign in to use AI** of op het tandwiel **AI settings** in de kop van het paneel.
3. Selecteer bij **Step 1 — Choose provider** een provider en klik vervolgens op **Next**.

![AI-instellingen met de stap Provider](../Images/ai-assistant/setup-provider.png)

U kunt met één provider tegelijk verbinding maken.

| Provider in TinyCAD | Wat u nodig hebt |
| --- | --- |
| **ChatGPT** | Een in aanmerking komend betaald ChatGPT-account met **Sign In with ChatGPT**, of een OpenAI API-sleutel met **Use API Key**. Aanmelden met een account is beschikbaar in de Desktop-app. |
| **Anthropic Claude** | Een API-sleutel van de [Claude Console](https://platform.claude.com/settings/keys), met API-toegang en facturering voor de modellen die u gebruikt. |
| **Google Gemini** | Een API-sleutel van [Google AI Studio](https://aistudio.google.com/apikey). Sommige modellen hebben een beperkte gratis API-laag; beschikbaarheid en quota zijn van toepassing. |
| **OpenAI compatible** | De API-sleutel van de service, de API-basis-URL en een model dat tool calling ondersteunt. |
| **Ollama (hosted locally)** | Een actieve lokale Ollama-server en een geïnstalleerd model met toolondersteuning. Voor lokale modellen is geen API-sleutel nodig. |

Een abonnement op de gewone chatwebsite van een provider biedt niet automatisch API-facturering of een API-sleutel. De expliciete optie om met een ChatGPT-account aan te melden is een afzonderlijke verbindingsmethode. Voor Gemini gebruikt de wizard een API-sleutel; aanmelden bij de Google Drive-opslag van TinyCAD maakt geen verbinding met de AI-assistent.

### 2. Een account of API-sleutel verbinden
{: #connect-an-account-or-api-key}

#### Een ChatGPT-account gebruiken
{: #use-a-chatgpt-account}

Kies in TinyCAD Desktop **ChatGPT** en vervolgens **Sign In with ChatGPT** bij stap 2.

1. Klik op **Sign in with ChatGPT**. Rond het aanmelden af in de externe browser.
2. Sta het gebruik van uw ChatGPT-abonnement toe wanneer daarom wordt gevraagd. Alleen aanmelden is niet voldoende om AI-verzoeken te verzenden; u moet ook het gebruik van het abonnement inschakelen.
3. Ga terug naar TinyCAD en kies een model wanneer de wizard doorgaat naar stap 3.

Als een account wordt onthouden, biedt het scherm **Continue as …** of **Sign in with a different account**. TinyCAD bewaart één account tegelijk. Na de verbinding verschijnen **Using ChatGPT plan** en **Manage usage** boven het berichtvak. Bij het eerste gebruik wordt uitgelegd dat verzoeken gebruikmaken van uw abonnementslimiet of beschikbare tegoed.

![AI-instellingen van Desktop met de opties Sign In with ChatGPT en Use API Key](../Images/ai-assistant/setup-chatgpt-desktop.png)

Voor aanmelden met ChatGPT is een in aanmerking komend betaald account vereist; account-, werkruimte- en app-limieten zijn nog steeds van toepassing. Bij een geweigerd verzoek schakelt deze optie niet ongemerkt over op facturering via een API-sleutel. Zie de documentatie van OpenAI over [aanmelden met ChatGPT](https://developers.openai.com/siwc/token-sharing-open-source) voor de verbinding met een accountabonnement.

#### Een API-sleutel gebruiken
{: #use-an-api-key}

1. Maak een sleutel aan via de providerkoppeling die bij stap 2 wordt weergegeven. Controleer of het project of account toegang heeft tot de modellen die u wilt gebruiken.
2. Selecteer voor **ChatGPT** **Use API Key**. Bij andere gehoste providers wordt de pagina voor het invoeren van de sleutel direct weergegeven.
3. Plak de sleutel in **API key**. De sleutel is gemaskeerd; met **Show API key** wordt deze tijdens het typen zichtbaar, indien nodig.
4. Voer voor **OpenAI compatible** ook de **API base URL** van de service in.
5. Klik op **Next**. TinyCAD controleert de verbinding en haalt automatisch de beschikbare modellen op.

![Invoer van een ChatGPT API-sleutel met een gemaskeerd sleutelveld en providerinstructies](../Images/ai-assistant/setup-api-key.png)

Als een endpoint geen modellen kan weergeven, vraagt TinyCAD bij stap 2 om een **Model ID**. Voer de exacte identificatie van de provider in en klik nogmaals op **Next**; een korte begroeting controleert deze. Deze controles kunnen providercota verbruiken. Bij een mislukte verbinding blijft u op stap 2 en wordt de fout weergegeven.

Maak voor Gemini een project aan in Google AI Studio of selecteer er een, en kopieer de API-sleutel naar TinyCAD. Op de [prijsinformatiepagina van de Gemini API van Google](https://ai.google.dev/gemini-api/docs/pricing) wordt uitgelegd welke modellen en welk gebruik in aanmerking komen voor de gratis laag. Voor betaalde modellen of meer gebruik kan facturering vereist zijn.

![Google Gemini-configuratie met de koppeling naar de sleutel in Google AI Studio](../Images/ai-assistant/setup-gemini.png)

### 3. Een model en denkniveau kiezen
{: #pick-a-model-and-thinking-level}

Kies na een geslaagde verbinding een model bij **Step 3 — Pick Model**, stel **Thinking** in en klik vervolgens op **Finish**.

![Modelselectie en schuifregelaar Thinking in de laatste instelstap](../Images/ai-assistant/setup-model.png)

De modellenlijst in deze afbeelding is slechts een voorbeeld; uw lijst is afhankelijk van de provider, het endpoint en het account. ChatGPT toont de ondersteunde modellen Sol, Luna en Astra die via uw verbinding worden aangeboden. De nieuwste versies staan bovenaan; oudere opties vindt u onder **More models** en er worden maximaal zes recente keuzes onthouden.

Kies een model dat **tools** ondersteunt, zodat het TinyCAD-documenten kan inspecteren en bewerken. Als u circuitafbeeldingen of gegevensbladen met diagrammen wilt interpreteren, kiest u ook een model dat **vision** ondersteunt. Een algemeen tekstchat-endpoint volstaat niet voor elke taak.

**Thinking** loopt van **Minimal** tot **Max** en begint op **Medium**. Welke niveaus beschikbaar zijn, hangt af van de provider. Hogere instellingen kunnen langer duren en meer tegoed gebruiken; Max is de hoogste instelling die door die provider wordt ondersteund. Tussen antwoorden door kunt u het model en denkniveau wijzigen met het modelpictogram naast het berichtvak.

### Alternatief: lokale Ollama gebruiken
{: #alternative-use-local-ollama}

1. [Installeer Ollama](https://ollama.com/download) en start de server.
2. Download een model met [ondersteuning voor tool calling](https://docs.ollama.com/capabilities/tool-calling), waarbij u `ollama pull MODEL_NAME` vervangt door de werkelijke naam van het model. Controleer voor taken met afbeeldingen/PDF's ook de ondersteuning voor vision en de contextcapaciteit.
3. Kies in de providerstap van TinyCAD **Ollama (hosted locally)**.
4. Gebruik **Ollama API URL**, normaal gesproken `http://localhost:11434/v1`, en klik vervolgens op **Next** om de geïnstalleerde modellen weer te geven.
5. Kies een model en denkniveau en klik vervolgens op **Finish**.

![Ollama-configuratie met de lokale API-URL en richtlijnen voor de browser-oorsprong](../Images/ai-assistant/setup-ollama.png)

De Ollama-verbinding accepteert localhost-/loopback-URL's. Kies voor een externe server in plaats daarvan **OpenAI compatible**. Geef een lokaal model voldoende context voor het gesprek en de TinyCAD-tools; zie [de contextconfiguratie van Ollama](https://docs.ollama.com/api/openai-compatibility#setting-the-local-context-size).

Verzoeken aan lokale Ollama gaan rechtstreeks naar de lokale server. Kies voor lokale inferentie een model dat lokaal wordt uitgevoerd: cloudmodellen die via een Ollama-server zijn geconfigureerd, kunnen nog steeds een clouddienst gebruiken.

Zodra u verbinding hebt, [probeert u een kleine wijziging in een kopie van uw tekening](../AI-Tasks/).

## Instellingen, privacy en opslaan
{: #settings-privacy-and-saving}

Het tandwiel **AI settings** toont de huidige provider en verbindingsmethode, met bedieningselementen voor model/denkniveau en **Save**. Bij een verbinding met een sleutel biedt het **Clear API key**; bij een ChatGPT-account **Sign out**; en bij lokale Ollama **Disconnect Ollama**. Verbreek eerst de verbinding voordat u een andere provider instelt. Met **Cancel** behoudt u de bestaande verbinding en opgeslagen instellingen.

![AI-instellingen voor een bestaande verbinding met een API-sleutel](../Images/ai-assistant/connection-settings.png)

API-sleutels en gespreksgeschiedenis blijven in het applicatiegeheugen; sleutels worden niet opgeslagen bij voorkeuren of tekeningen. Na herladen/opnieuw starten moet u een API-sleutel opnieuw invoeren. Niet-geheime voorkeuren voor provider, endpoint, model en denkniveau kunnen worden onthouden. De autorisatie van een ChatGPT-account wordt afzonderlijk beheerd door de lokale runtime en kan na opnieuw starten behouden blijven; Desktop gebruikt waar mogelijk veilige versleuteling van het besturingssysteem.

Bij gehoste AI worden berichten, bijlagen en de documentinhoud of -voorbeelden waar de tools om vragen naar de geselecteerde provider verzonden. Verbindingen met gehoste API-sleutels sturen verzoeken rechtstreeks naar het geselecteerde endpoint; TinyCAD biedt geen doorstuurdienst voor providers. Compatibele services moeten browsertoegang (CORS) toestaan en gebruiken normaal gesproken HTTPS; localhost vormt hierop een uitzondering. Gebruik voor een volledig lokale workflow een lokaal Ollama-model en meegeleverde lokale referentiedocumenten, en vermijd online zoeksessies naar symbolen en cloudmodellen.

Gegenereerde onderdelen en schakelingen moeten nog steeds technisch worden gecontroleerd. Controleer de exacte aansluitingen van de behuizing, het vermogen, de voedingsspanning, de logicaniveaus en de bedrijfsgrenzen aan de hand van de echte gegevensbladen. De structurele validatie, ontwerpregelcontroles en aansluitingscontroles van de layout in TinyCAD helpen fouten op te sporen; ze bewijzen niet dat de schakeling werkt, vervangen geen simulatie en tonen niet aan dat de hardware is getest.

## Problemen oplossen
{: #troubleshooting}

| Symptoom | Wat u moet controleren |
| --- | --- |
| **Chat is niet beschikbaar of ontbreekt** | Gebruik een actuele TinyCAD v4-build. Open de gewenste tekening of bibliotheek en zoek Chat op de werkbalk. |
| **Aanmelden met een ChatGPT-account is niet beschikbaar** | Gebruik TinyCAD Desktop. Als uw provider dit ondersteunt, kunt u ook verbinding maken met een API-sleutel. Sta het externe aanmeldvenster toe en schakel tijdens de toestemming het gebruik van het ChatGPT-abonnement in. |
| **U kunt stap 2 niet voltooien** | Lees de verbindingsfout. Controleer de sleutel, modeltoegang, API-facturering/-quota, de endpoint-URL en de internetverbinding. TinyCAD voert deze controle uit wanneer u op Next klikt. |
| **Er worden geen modellen weergegeven** | Controleer de toegang tot de provider. Voer voor endpoints zonder modeldetectie de gevraagde Model ID in. Installeer een model met toolondersteuning voordat u Ollama verbindt. |
| **Lokale Ollama kan geen verbinding maken** | Start de server, controleer de lokale API-URL, sta de exacte oorsprong van TinyCAD toe via OLLAMA_ORIGINS, start Ollama opnieuw en sta browsertoegang tot het lokale netwerk toe als daarom wordt gevraagd. |
| **De assistent antwoordt, maar kan geen afbeeldingen bewerken of lezen** | Controleer de ondersteuning voor tools/vision van het model. Voeg een leesbare uitsnede of minder PDF-pagina's toe. |
| **Een tool meldt dat de tekening is gewijzigd** | Laat de assistent de huidige staat opnieuw lezen en probeer het opnieuw. Eerder toegepaste wijzigingen blijven beschikbaar via Ongedaan maken. |
| **Een antwoord stopt vanwege een providerlimiet** | Probeer een kleinere taak of een lager denkniveau. TinyCAD kan onvolledige antwoorden automatisch opnieuw proberen; nieuwe pogingen kunnen extra tegoed gebruiken. Voltooide bewerkingen kunnen ongedaan worden gemaakt. |

Ga verder met [aangepaste symboolbibliotheken](../Custom-symbol-libraries/), [symbolen bewerken](../Editing-a-Symbol/), [de layout opruimen](../Layout-Tidy-Up/) of [simulatie](../Simulation/).
