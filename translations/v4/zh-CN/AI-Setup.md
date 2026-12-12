---
layout: default
---
# 连接提供商并管理隐私
{: #connect-a-provider-and-manage-privacy}

在 TinyCAD Desktop 工具栏上打开 **Chat**。附加图纸或数据手册之前，请查看[发送给提供商的内容](#settings-privacy-and-saving)。

## 设置连接
{: #set-up-a-connection}

### 1. 选择提供商
{: #choose-a-provider}

1. 在工具栏上打开 **Chat**。
2. 点击 **Click here to Sign in to use AI**，或点击面板标题栏中的 **AI settings** 齿轮图标。
3. 在 **Step 1 — Choose provider** 中选择一个提供商，然后点击 **Next**。

![显示“Provider”步骤的 AI 设置](../Images/ai-assistant/setup-provider.png)

一次只能连接一个提供商。

| TinyCAD 中的提供商 | 所需条件 |
| --- | --- |
| **ChatGPT** | 满足条件的付费 ChatGPT 账户，可通过 **Sign In with ChatGPT** 登录；或者使用 OpenAI API 密钥，通过 **Use API Key** 连接。账户登录仅在 Desktop App 中提供。 |
| **Anthropic Claude** | 从 [Claude Console](https://platform.claude.com/settings/keys) 获取的 API 密钥，以及所用模型的 API 访问权限和计费设置。 |
| **Google Gemini** | 从 [Google AI Studio](https://aistudio.google.com/apikey) 获取的 API 密钥。部分模型提供有限的免费 API 额度；具体取决于可用性和配额。 |
| **OpenAI compatible** | 服务的 API 密钥、API 基础 URL，以及支持工具调用的模型。 |
| **Ollama (hosted locally)** | 正在运行的本地 Ollama 服务器，以及已安装且支持工具的模型。本地模型不需要 API 密钥。 |

订阅提供商的常规聊天网站服务，并不会自动提供 API 计费或 API 密钥。ChatGPT 的专用账户登录选项是一种独立的连接方式。对于 Gemini，向导使用 API 密钥；登录 TinyCAD 的 Google Drive 存储服务并不会连接其 AI 助手。

### 2. 连接账户或 API 密钥
{: #connect-an-account-or-api-key}

#### 使用 ChatGPT 账户
{: #use-a-chatgpt-account}

在 TinyCAD Desktop 中选择 **ChatGPT**，然后在第 2 步中选择 **Sign In with ChatGPT**。

1. 点击 **Sign in with ChatGPT**。在外部浏览器中完成登录。
2. 按提示批准使用你的 ChatGPT 套餐。仅登录而未启用套餐使用权限，不足以发送 AI 请求。
3. 返回 TinyCAD；向导进入第 3 步后，选择一个模型。

如果系统记住了某个账户，屏幕会显示 **Continue as …** 或 **Sign in with a different account**。TinyCAD 一次只保留一个账户。连接后，消息框上方会显示 **Using ChatGPT plan** 和 **Manage usage**。首次使用时的提示会说明，请求将使用你的套餐额度或可用积分。

![Desktop AI 设置提供 Sign In with ChatGPT 或 Use API Key 选项](../Images/ai-assistant/setup-chatgpt-desktop.png)

ChatGPT 登录需要符合条件的付费账户；账户、工作区和应用限制仍然适用。如果请求被拒绝，它不会悄悄切换到 API 密钥计费。有关账户套餐连接，请参阅 OpenAI 的 [Sign in with ChatGPT 文档](https://developers.openai.com/siwc/token-sharing-open-source)。

#### 使用 API 密钥
{: #use-an-api-key}

1. 使用第 2 步中显示的提供商链接创建密钥。确认项目或账户有权访问你打算使用的模型。
2. 对于 **ChatGPT**，选择 **Use API Key**。其他托管提供商会直接显示密钥输入页面。
3. 将密钥粘贴到 **API key** 中。密钥会被遮蔽；如有需要，输入时可点击 **Show API key** 显示密钥。
4. 对于 **OpenAI compatible**，还需输入服务的 **API base URL**。
5. 点击 **Next**。TinyCAD 会检查连接并自动获取可用模型。

![ChatGPT API 密钥输入界面，含遮蔽的密钥字段和提供商说明](../Images/ai-assistant/setup-api-key.png)

如果端点无法列出模型，TinyCAD 会在第 2 步要求输入 **Model ID**。输入提供商的准确标识符，然后再次点击 **Next**；系统会发送一条简短问候语进行检查。这些检查可能会消耗提供商配额。连接失败时，界面会停留在第 2 步并显示错误。

对于 Gemini，请在 Google AI Studio 中创建或选择一个项目，然后将其 API 密钥复制到 TinyCAD 中。Google 的 [Gemini API 定价页面](https://ai.google.dev/gemini-api/docs/pricing) 说明了哪些模型和用量符合免费额度条件。付费模型或更高用量可能需要启用计费。

![Google Gemini 设置，其中包含 Google AI Studio 密钥链接](../Images/ai-assistant/setup-gemini.png)

### 3. 选择模型和思考级别
{: #pick-a-model-and-thinking-level}

连接成功后，在 **Step 3 — Pick Model** 中选择一个模型，调整 **Thinking**，然后点击 **Finish**。

![最终设置步骤中的模型选择和 Thinking 滑块](../Images/ai-assistant/setup-model.png)

此图中的模型列表仅为示例；你的列表取决于提供商、端点和账户。ChatGPT 会显示连接返回的受支持 Sol、Luna 和 Astra 模型。最新版本显示在最前面，较旧的选项位于 **More models** 下，并会记住最多六个最近使用的选项。

选择支持 **tools** 的模型，以便它能够检查和编辑 TinyCAD 文档。若要解读包含电路图的数据手册或电路图像，请选择还支持 **vision** 的模型。通用文本聊天端点无法满足所有任务的要求。

**Thinking** 范围为 **Minimal** 到 **Max**，默认从 **Medium** 开始。可用级别取决于提供商。较高设置可能耗时更长并消耗更多额度；Max 表示该提供商所支持的最高设置。你可以在两次回复之间使用消息框旁边的模型图标更改模型和思考级别。

### 替代方案：使用本地 Ollama
{: #alternative-use-local-ollama}

1. [安装 Ollama](https://ollama.com/download) 并启动其服务器。
2. 下载一个[支持工具调用的模型](https://docs.ollama.com/capabilities/tool-calling)，使用 `ollama pull MODEL_NAME` 替换为该模型的实际名称。对于图像/PDF 任务，还应检查其视觉能力支持情况和上下文容量。
3. 在 TinyCAD 的提供商步骤中，选择 **Ollama (hosted locally)**。
4. 使用 **Ollama API URL**，通常为 `http://localhost:11434/v1`，然后点击 **Next** 列出已安装的模型。
5. 选择一个模型和思考级别，然后点击 **Finish**。

![Ollama 设置，显示本地 API URL 和浏览器来源说明](../Images/ai-assistant/setup-ollama.png)

Ollama 连接接受 localhost/loopback URL。对于远程服务器，请改选 **OpenAI compatible**。为本地模型提供足够的上下文，以处理对话和 TinyCAD 工具；请参阅 [Ollama 的上下文配置](https://docs.ollama.com/api/openai-compatibility#setting-the-local-context-size)。

发往本地 Ollama 的请求会直接发送到本地服务器。若要进行本地推理，请选择正在本地运行的模型：通过 Ollama 服务器配置的云模型仍可能使用云服务。

连接后，[尝试在图纸副本中进行一项小修改](../AI-Tasks/)。

## 设置、隐私和保存
{: #settings-privacy-and-saving}

**AI settings** 齿轮会显示当前的提供商和连接方式，以及模型/思考控制项和 **Save**。对于密钥连接，它提供 **Clear API key**；对于 ChatGPT 账户，它提供 **Sign out**；对于本地 Ollama，它提供 **Disconnect Ollama**。请先断开连接，再设置其他提供商。**Cancel** 会保留现有连接和已保存的设置。

![现有 API 密钥连接的 AI 设置](../Images/ai-assistant/connection-settings.png)

API 密钥和对话历史记录保留在应用程序内存中；密钥不会与首选项或图纸一起保存。重新加载/重启后，需要重新输入 API 密钥。非机密的提供商、端点、模型和思考偏好可以记住。ChatGPT 账户授权由本地运行时单独管理，重启后可能仍然有效；Desktop 在可用时会使用操作系统安全加密。

对于托管 AI，消息、附件以及其工具请求的文档内容或预览都会发送给所选提供商。使用托管 API 密钥的连接会将请求直接发送到所选端点；TinyCAD 不提供提供商中继。兼容服务必须允许浏览器访问 (CORS)，并且通常需要使用 HTTPS；localhost 是例外。若要实现完全本地的工作流程，请使用本地 Ollama 模型和提供的本地参考文档，并避免在线搜索符号或使用云模型。

生成的元件和电路仍需经过工程审查。请对照实际数据手册检查准确的封装引脚排列、功率额定值、电源电压、逻辑电平和工作极限。TinyCAD 的结构验证、设计规则检查和布局连接检查有助于发现错误；但它们不能证明电路能够工作，不能替代仿真，也不能证明硬件已经过测试。

## 故障排除
{: #troubleshooting}

| 症状 | 检查事项 |
| --- | --- |
| **Chat 不可用或未显示** | 使用当前版本的 TinyCAD v4。打开目标图纸或库，并在其工具栏上查找 Chat。 |
| **无法使用 ChatGPT 账户登录** | 使用 TinyCAD Desktop。如果你的提供商支持，也可以使用 API 密钥连接。允许打开外部登录窗口，并在授权过程中启用 ChatGPT 套餐使用权限。 |
| **第 2 步无法继续** | 查看其中显示的连接错误。检查密钥、模型访问权限、API 计费/配额、端点 URL 和互联网连接。TinyCAD 会在点击 Next 时执行此检查。 |
| **未显示模型** | 检查提供商访问权限。对于不支持模型发现的端点，请输入所要求的 Model ID。连接 Ollama 前，请先安装支持工具的模型。 |
| **本地 Ollama 无法连接** | 启动服务器，检查本地 API URL，通过 OLLAMA_ORIGINS 允许 TinyCAD 的确切来源，重启 Ollama，并在浏览器提示时允许本地网络访问。 |
| **助手有回复，但无法编辑或读取图像** | 检查模型是否支持工具/视觉。附加易于读取的裁剪图，或减少 PDF 页数。 |
| **工具报告图纸已更改** | 让助手重新读取当前状态并重试。先前应用的更改仍可通过 Undo 撤销。 |
| **回复因提供商限制而停止** | 尝试拆分为较小任务，或降低思考级别。TinyCAD 可以自动重试未完成的回复；重试可能会额外消耗额度。已完成的编辑仍可撤销。 |

继续阅读[自定义符号库](../Custom-symbol-libraries/)、[编辑符号](../Editing-a-Symbol/)、[布局整理](../Layout-Tidy-Up/)或[仿真](../Simulation/)。
