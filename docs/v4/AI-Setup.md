---
layout: default
---

# Connect a provider and manage privacy

Open **Chat** on the toolbar in TinyCAD Desktop. Before attaching a drawing or datasheet, review [what is sent to the provider](#settings-privacy-and-saving).

## Set up a connection

### 1. Choose a provider

1. Open **Chat** on the toolbar.
2. Click **Click here to Sign in to use AI**, or the **AI settings** gear in the panel header.
3. In **Step 1 — Choose provider**, select a provider, then click **Next**.

![AI settings showing the Provider step](../Images/ai-assistant/setup-provider.png)

You can connect one provider at a time.

| Provider in TinyCAD | What you need |
| --- | --- |
| **ChatGPT** | Either an eligible paid ChatGPT account using **Sign In with ChatGPT**, or an OpenAI API key using **Use API Key**. Account sign-in is available in the Desktop App. |
| **Anthropic Claude** | An API key from the [Claude Console](https://platform.claude.com/settings/keys), with API access and billing for the models you use. |
| **Google Gemini** | An API key from [Google AI Studio](https://aistudio.google.com/apikey). Some models have a limited free API tier; availability and quotas apply. |
| **OpenAI compatible** | The service's API key, API base URL and a model that supports tool calling. |
| **Ollama (hosted locally)** | A running local Ollama server and an installed model with tool support. Local models do not require an API key. |

A subscription to a provider's normal chat website does not automatically provide API billing or an API key. ChatGPT's explicit account-sign-in option is a separate connection method. For Gemini, the wizard uses an API key; signing into TinyCAD's Google Drive storage does not connect its AI assistant.

### 2. Connect an account or API key

#### Use a ChatGPT account

In TinyCAD Desktop, choose **ChatGPT**, then **Sign In with ChatGPT** on step 2.

1. Click **Sign in with ChatGPT**. Complete sign-in in the external browser.
2. Approve use of your ChatGPT plan when prompted. Signing in without enabling plan usage is not enough to send AI requests.
3. Return to TinyCAD and choose a model when the wizard advances to step 3.

If an account is remembered, the screen offers **Continue as …** or **Sign in with a different account**. TinyCAD retains one account at a time. After connection, **Using ChatGPT plan** and **Manage usage** appear above the message box. The first-use message explains that requests use your plan allowance or available credits.

![Desktop AI settings offering Sign In with ChatGPT or Use API Key](../Images/ai-assistant/setup-chatgpt-desktop.png)

ChatGPT sign-in requires an eligible paid account; account, workspace and app limits still apply. It does not silently switch to API-key billing when a request is refused. See OpenAI's [Sign in with ChatGPT documentation](https://developers.openai.com/siwc/token-sharing-open-source) for the account-plan connection.

#### Use an API key

1. Create a key using the provider link shown on step 2. Check that the project or account has access to the models you intend to use.
2. For **ChatGPT**, select **Use API Key**. Other hosted providers show their key-entry page directly.
3. Paste the key into **API key**. It is masked; **Show API key** reveals it while you type if required.
4. For **OpenAI compatible**, also enter the service's **API base URL**.
5. Click **Next**. TinyCAD checks the connection and retrieves the available models automatically.

![ChatGPT API-key entry with a masked-key field and provider instructions](../Images/ai-assistant/setup-api-key.png)

If an endpoint cannot list models, TinyCAD asks for a **Model ID** on step 2. Enter the provider's exact identifier and click **Next** again; a short greeting checks it. These checks can use provider quota. A failed connection stays on step 2 and displays the error.

For Gemini, create or select a project in Google AI Studio and copy its API key into TinyCAD. Google's [Gemini API pricing page](https://ai.google.dev/gemini-api/docs/pricing) explains which models and usage qualify for the free tier. Paid models or higher usage may require billing.

![Google Gemini setup with the Google AI Studio key link](../Images/ai-assistant/setup-gemini.png)

### 3. Pick a model and thinking level

After a successful connection, choose a model in **Step 3 — Pick Model**, adjust **Thinking**, then click **Finish**.

![Model selection and Thinking slider in the final setup step](../Images/ai-assistant/setup-model.png)

The model list in this illustration is an example; your list depends on the provider, endpoint and account. ChatGPT shows supported Sol, Luna and Astra models returned by your connection. Newest versions are shown first, with older choices under **More models** and up to six recent choices remembered.

Choose a model that supports **tools** so it can inspect and edit TinyCAD documents. To interpret circuit images or datasheets containing diagrams, choose a model that also supports **vision**. A general text-chat endpoint is not sufficient for every task.

**Thinking** runs from **Minimal** to **Max**, starting at **Medium**. The available levels depend on the provider. Higher settings can take longer and use more allowance; Max means that provider's highest supported setting. You can change the model and thinking level between replies using the model icon beside the message box.

### Alternative: use local Ollama

1. [Install Ollama](https://ollama.com/download) and start its server.
2. Download a model with [tool-calling support](https://docs.ollama.com/capabilities/tool-calling), using `ollama pull MODEL_NAME` with the model's actual name. For image/PDF tasks, also check its vision support and context capacity.
3. In TinyCAD's provider step, choose **Ollama (hosted locally)**.
4. Use **Ollama API URL**, normally `http://localhost:11434/v1`, then click **Next** to list installed models.
5. Choose a model and thinking level, then **Finish**.

![Ollama setup showing the local API URL and browser-origin guidance](../Images/ai-assistant/setup-ollama.png)

The Ollama connection accepts localhost/loopback URLs. For a remote server, choose **OpenAI compatible** instead. Give a local model sufficient context for the conversation and TinyCAD tools; see [Ollama's context configuration](https://docs.ollama.com/api/openai-compatibility#setting-the-local-context-size).

Requests to local Ollama go directly to the local server. Choose a locally running model for local inference: cloud models configured through an Ollama server can still use a cloud service.

Once connected, [try a small change in a copy of your drawing](../AI-Tasks/).

## Settings, privacy and saving

The **AI settings** gear shows the current provider and connection method, with model/thinking controls and **Save**. For a key connection it offers **Clear API key**; for a ChatGPT account it offers **Sign out**; for local Ollama it offers **Disconnect Ollama**. Disconnect first to set up another provider. **Cancel** keeps the existing connection and saved settings.

![AI settings for an existing API-key connection](../Images/ai-assistant/connection-settings.png)

API keys and conversation history stay in application memory; keys are not saved with preferences or drawings. You need to re-enter an API key after reloading/restarting. Non-secret provider, endpoint, model and thinking preferences can be remembered. ChatGPT account authorization is managed separately by the local runtime and can survive restarts; Desktop uses secure OS encryption when available.

For hosted AI, messages, attachments and the document content or previews requested by its tools are sent to the selected provider. Hosted API-key connections send requests directly to the selected endpoint; TinyCAD does not provide a provider relay. Compatible services must permit browser access (CORS) and normally use HTTPS; localhost is the exception. For a wholly local workflow, use a local Ollama model and supplied local reference documents, and avoid online symbol searches or cloud models.

Generated parts and circuits still need engineering review. Check exact package pinouts, power ratings, supply voltage, logic levels and operating limits against the real datasheets. TinyCAD's structural validation, design-rule checks and layout connection checks help find errors; they do not prove the circuit works, replace simulation or establish that hardware has been tested.

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| **Chat is unavailable or missing** | Use a current TinyCAD v4 build. Open the intended drawing or library and look for Chat on its toolbar. |
| **ChatGPT account sign-in is unavailable** | Use TinyCAD Desktop. If your provider supports it, you can also connect with an API key. Allow the external sign-in window and enable ChatGPT plan usage during consent. |
| **Step 2 will not advance** | Read its connection error. Check the key, model access, API billing/quota, endpoint URL and internet connection. TinyCAD performs this check on Next. |
| **No models appear** | Check provider access. For endpoints without model discovery, enter the requested Model ID. Install a tool-capable model before connecting Ollama. |
| **Local Ollama cannot connect** | Start the server, check the local API URL, allow TinyCAD's exact origin through OLLAMA_ORIGINS, restart Ollama and allow browser local-network access if requested. |
| **The assistant replies but cannot edit or read images** | Check model tool/vision support. Attach a readable crop or fewer PDF pages. |
| **A tool reports that the drawing changed** | Let the assistant reread the current state and retry. Previously applied changes remain available through Undo. |
| **A reply stops at a provider limit** | Try a smaller task or lower thinking level. TinyCAD can retry incomplete replies automatically; retries may use extra allowance. Completed edits remain undoable. |

Continue with [custom symbol libraries](../Custom-symbol-libraries/), [editing symbols](../Editing-a-Symbol/), [layout tidy-up](../Layout-Tidy-Up/) or [simulation](../Simulation/).
