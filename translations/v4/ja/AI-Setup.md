---
layout: default
---
# プロバイダーに接続してプライバシーを管理する
{: #connect-a-provider-and-manage-privacy}

TinyCAD Desktop のツールバーで **Chat** を開きます。図面やデータシートを添付する前に、[プロバイダーに送信される内容](#settings-privacy-and-saving)を確認してください。

## 接続を設定する
{: #set-up-a-connection}

### 1. プロバイダーを選択する
{: #choose-a-provider}

1. ツールバーで **Chat** を開きます。
2. **Click here to Sign in to use AI**、またはパネルヘッダーの **AI settings** ギアをクリックします。
3. **Step 1 — Choose provider** でプロバイダーを選択し、**Next** をクリックします。

![プロバイダーのステップを表示するAI設定](../Images/ai-assistant/setup-provider.png)

一度に接続できるプロバイダーは1つです。

| TinyCAD のプロバイダー | 必要なもの |
| --- | --- |
| **ChatGPT** | **Sign In with ChatGPT** を使用する対象の有料 ChatGPT アカウント、または **Use API Key** を使用する OpenAI API キー。アカウントでのサインインは Desktop App で利用できます。 |
| **Anthropic Claude** | [Claude Console](https://platform.claude.com/settings/keys)から取得したAPIキー、および使用するモデルのAPIアクセスと課金設定。 |
| **Google Gemini** | [Google AI Studio](https://aistudio.google.com/apikey)から取得したAPIキー。一部のモデルには限定的な無料API枠があります。利用可否と割り当て制限が適用されます。 |
| **OpenAI compatible** | サービスのAPIキー、APIベースURL、およびツール呼び出しに対応するモデル。 |
| **Ollama (hosted locally)** | 起動中のローカルOllamaサーバーと、ツールに対応したインストール済みモデル。ローカルモデルにはAPIキーは不要です。 |

プロバイダーの通常のチャットWebサイトのサブスクリプションを契約していても、API課金やAPIキーが自動的に提供されるわけではありません。ChatGPTの明示的なアカウントサインインオプションは、別の接続方法です。GeminiではウィザードでAPIキーを使用します。TinyCADのGoogle Driveストレージへのサインインでは、AIアシスタントに接続されません。

### 2. アカウントまたはAPIキーを接続する
{: #connect-an-account-or-api-key}

#### ChatGPTアカウントを使用する
{: #use-a-chatgpt-account}

TinyCAD Desktop で **ChatGPT** を選択し、ステップ2で **Sign In with ChatGPT** を選択します。

1. **Sign in with ChatGPT** をクリックします。外部ブラウザーでサインインを完了します。
2. プロンプトが表示されたら、ChatGPTプランの使用を承認します。プランの使用を有効にせずにサインインしただけでは、AIリクエストを送信できません。
3. TinyCADに戻り、ウィザードがステップ3に進んだらモデルを選択します。

アカウントが記憶されている場合、画面に **Continue as …** または **Sign in with a different account** が表示されます。TinyCADが保持できるアカウントは一度に1つです。接続後、メッセージボックスの上に **Using ChatGPT plan** と **Manage usage** が表示されます。初回利用時のメッセージで、リクエストにはプランの利用枠または利用可能なクレジットが使われることが説明されます。

![Sign In with ChatGPTまたはUse API Keyを選択できるDesktop AI設定](../Images/ai-assistant/setup-chatgpt-desktop.png)

ChatGPTのサインインには対象の有料アカウントが必要です。アカウント、ワークスペース、アプリの制限も適用されます。リクエストが拒否された場合に、APIキー課金へ無断で切り替わることはありません。アカウントプラン接続については、OpenAIの[Sign in with ChatGPTドキュメント](https://developers.openai.com/siwc/token-sharing-open-source)を参照してください。

#### APIキーを使用する
{: #use-an-api-key}

1. ステップ2に表示されるプロバイダーのリンクからキーを作成します。使用するモデルにプロジェクトまたはアカウントがアクセスできることを確認してください。
2. **ChatGPT** の場合は、**Use API Key** を選択します。他のホスト型プロバイダーでは、キー入力ページが直接表示されます。
3. キーを **API key** に貼り付けます。キーはマスク表示されます。必要に応じて、入力中に **Show API key** で表示できます。
4. **OpenAI compatible** の場合は、サービスの **API base URL** も入力します。
5. **Next** をクリックします。TinyCADが接続を確認し、利用可能なモデルを自動的に取得します。

![マスクされたキー入力欄とプロバイダーの説明を表示するChatGPT APIキー入力画面](../Images/ai-assistant/setup-api-key.png)

エンドポイントからモデル一覧を取得できない場合、TinyCADはステップ2で **Model ID** の入力を求めます。プロバイダーの正確な識別子を入力し、もう一度 **Next** をクリックします。短いあいさつ文でモデルを確認します。これらの確認でプロバイダーの利用枠が消費される場合があります。接続に失敗するとステップ2にとどまり、エラーが表示されます。

Geminiの場合は、Google AI Studioでプロジェクトを作成または選択し、そのAPIキーをTinyCADにコピーします。Googleの[Gemini API料金ページ](https://ai.google.dev/gemini-api/docs/pricing)では、無料枠の対象となるモデルと使用量について説明しています。有料モデルや使用量の増加には、課金設定が必要になる場合があります。

![Google AI Studioのキーリンクを表示するGoogle Gemini設定](../Images/ai-assistant/setup-gemini.png)

### 3. モデルと思考レベルを選択する
{: #pick-a-model-and-thinking-level}

接続に成功したら、**Step 3 — Pick Model** でモデルを選択し、**Thinking** を調整してから **Finish** をクリックします。

![最終設定ステップのモデル選択と思考スライダー](../Images/ai-assistant/setup-model.png)

この図に示されているモデル一覧は一例です。実際の一覧はプロバイダー、エンドポイント、アカウントによって異なります。ChatGPTでは、接続によって返される、対応するSol、Luna、Astraモデルが表示されます。新しいバージョンが先に表示され、以前のモデルは **More models** の下に表示されます。また、最近選択したモデルが最大6つ記憶されます。

TinyCADのドキュメントを調査・編集できるように、**tools** に対応したモデルを選択してください。図を含む回路画像やデータシートを解釈するには、**vision** にも対応するモデルを選択してください。一般的なテキストチャット用エンドポイントでは、すべてのタスクに対応できるとは限りません。

**Thinking** は **Minimal** から **Max** まで設定でき、初期値は **Medium** です。利用できるレベルはプロバイダーによって異なります。設定を高くすると処理に時間がかかり、利用枠の消費量も増える場合があります。Maxは、そのプロバイダーがサポートする最高の設定を意味します。メッセージボックスの横にあるモデルアイコンを使って、応答ごとにモデルと思考レベルを変更できます。

### 代替方法: ローカルのOllamaを使用する
{: #alternative-use-local-ollama}

1. [Ollama](https://ollama.com/download)をインストールし、サーバーを起動します。
2. [ツール呼び出しに対応したモデル](https://docs.ollama.com/capabilities/tool-calling)を、モデルの実際の名前を指定して`ollama pull MODEL_NAME`を使ってダウンロードします。画像/PDFのタスクでは、vision対応とコンテキスト容量も確認してください。
3. TinyCADのプロバイダーステップで **Ollama (hosted locally)** を選択します。
4. **Ollama API URL** を使用します。通常は `http://localhost:11434/v1` です。その後 **Next** をクリックして、インストール済みモデルを一覧表示します。
5. モデルと思考レベルを選択し、**Finish** をクリックします。

![ローカルAPI URLとブラウザーのオリジンに関する案内を表示するOllama設定](../Images/ai-assistant/setup-ollama.png)

Ollama接続では、localhost/ループバックURLを使用できます。リモートサーバーの場合は、**OpenAI compatible** を選択してください。会話とTinyCADツールを扱える十分なコンテキストをローカルモデルに設定してください。[Ollamaのコンテキスト設定](https://docs.ollama.com/api/openai-compatibility#setting-the-local-context-size)を参照してください。

ローカルOllamaへのリクエストは、ローカルサーバーに直接送信されます。ローカル推論には、ローカルで実行中のモデルを選択してください。Ollamaサーバー経由で設定されたクラウドモデルは、クラウドサービスを引き続き使用する場合があります。

接続したら、[図面のコピーで簡単な変更を試してください](../AI-Tasks/)。

## 設定、プライバシー、保存
{: #settings-privacy-and-saving}

**AI settings** ギアには、現在のプロバイダーと接続方法が表示され、モデル/思考のコントロールと **Save** もあります。キー接続の場合は **Clear API key**、ChatGPTアカウントの場合は **Sign out**、ローカルOllamaの場合は **Disconnect Ollama** が表示されます。別のプロバイダーを設定するには、先に接続を解除してください。**Cancel** をクリックすると、既存の接続と保存済み設定が維持されます。

![既存のAPIキー接続のAI設定](../Images/ai-assistant/connection-settings.png)

APIキーと会話履歴はアプリケーションのメモリ内に保持されます。キーは設定や図面とともに保存されません。再読み込み/再起動後はAPIキーを再入力する必要があります。秘密情報ではないプロバイダー、エンドポイント、モデル、思考の設定は記憶させることができます。ChatGPTアカウントの認証はローカルランタイムが別途管理するため、再起動後も維持される場合があります。Desktopでは、利用可能な場合はOSのセキュアな暗号化を使用します。

ホスト型AIでは、メッセージ、添付ファイル、ツールが要求するドキュメントの内容またはプレビューが、選択したプロバイダーに送信されます。ホスト型APIキー接続では、リクエストは選択したエンドポイントに直接送信されます。TinyCADはプロバイダー中継を提供しません。互換サービスではブラウザーアクセス（CORS）が許可されている必要があり、通常はHTTPSを使用します。localhostは例外です。完全にローカルなワークフローにするには、ローカルOllamaモデルと提供済みのローカル参照ドキュメントを使用し、オンラインのシンボル検索やクラウドモデルは避けてください。

生成された部品や回路は、引き続き技術的なレビューが必要です。実際のデータシートを参照し、正確なパッケージのピン配置、電力定格、電源電圧、ロジックレベル、動作限界を確認してください。TinyCADの構造検証、デザインルールチェック、レイアウト接続チェックはエラーの発見に役立ちますが、回路の動作を保証するものではなく、シミュレーションの代わりにも、ハードウェアの試験を実証するものにもなりません。

## トラブルシューティング
{: #troubleshooting}

| 症状 | 確認事項 |
| --- | --- |
| **Chatが利用できない、または見つからない** | 最新のTinyCAD v4ビルドを使用してください。対象の図面またはライブラリを開き、ツールバーにChatがあるか確認してください。 |
| **ChatGPTアカウントでサインインできない** | TinyCAD Desktopを使用してください。プロバイダーが対応している場合は、APIキーで接続することもできます。外部サインインウィンドウを許可し、同意時にChatGPTプランの使用を有効にしてください。 |
| **ステップ2から先に進めない** | 接続エラーを確認してください。キー、モデルへのアクセス、APIの課金/利用枠、エンドポイントURL、インターネット接続を確認します。TinyCADはNextをクリックしたときにこの確認を行います。 |
| **モデルが表示されない** | プロバイダーへのアクセスを確認してください。モデル検出に対応していないエンドポイントでは、要求されたModel IDを入力します。Ollamaを接続する前に、ツール対応モデルをインストールしてください。 |
| **ローカルOllamaに接続できない** | サーバーを起動し、ローカルAPI URLを確認してください。OLLAMA_ORIGINSでTinyCADの正確なオリジンを許可し、Ollamaを再起動します。要求された場合は、ブラウザーのローカルネットワークアクセスも許可してください。 |
| **アシスタントは応答するが、編集や画像の読み取りができない** | モデルのツール/vision対応を確認してください。読み取りやすい範囲に切り抜くか、PDFページ数を減らして添付してください。 |
| **ツールが図面の変更を報告する** | アシスタントに現在の状態を再読み込みさせてから、やり直してください。適用済みの変更は、元に戻す操作で引き続き取り消せます。 |
| **プロバイダーの制限で応答が止まる** | タスクを小さくするか、思考レベルを下げてください。TinyCADは未完了の応答を自動的に再試行する場合があります。再試行で利用枠が追加消費されることがあります。完了した編集は元に戻せます。 |

[カスタムシンボルライブラリ](../Custom-symbol-libraries/)、[シンボルの編集](../Editing-a-Symbol/)、[レイアウトの整理](../Layout-Tidy-Up/)、または[シミュレーション](../Simulation/)に進んでください。
