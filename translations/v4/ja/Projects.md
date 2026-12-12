---
layout: default
---
# プロジェクトフォルダーを開く
{: #open-a-project-folder}
{: #open-a-project-and-manage-files}

図面、ライブラリ、データシートをまとめておきます。プロジェクトを再度開くと、作業していたファイルが復元されます。

<div id="open-switch-or-close-a-project" class="manual-tabset" data-tabset="product-mode" data-modes="browser desktop workspace" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### ブラウザー
{: #browser}
{: #browser-cloud-storage}

#### クラウドプロジェクトを開く
{: #open-a-cloud-project}

1. **File → Open project…** を選択します。
2. Google Drive、OneDrive、Dropbox のいずれかを選択します。表示された場合は、**Connect to** を選択してサインインします。
3. フォルダーを選択し、**Open project** を選択します。最初から始める場合は、**New project** を選択し、名前を入力して **Create and open** を選択します。

<details markdown="1">
<summary>TinyCADから参照できるフォルダーはどれですか？</summary>

ダイアログには、選択したプロバイダーのアクセス可能なストレージ内にある、条件を満たすトップレベルフォルダーが表示されます。Google Drive の場合は **My Drive**、OneDrive と Dropbox の場合は TinyCAD のアプリフォルダーです。プロジェクトにはサブフォルダーを含めることができ、プロジェクトを開いた後に **Files** から参照できます。

Drive は TinyCAD に個々の項目へのアクセスを許可します。プロジェクト選択画面とファイルツリーには、TinyCADがアクセスできる項目（TinyCADが作成したファイルを含む）が表示されます。既存の図面一式を新しい Drive プロジェクトに取り込むには、ファイルをコンピューターにダウンロードし、**Files** にドロップします。[クラウドアクセスの制限](../Cloud-storage/#which-files-can-tinycad-access)を参照してください。

個々のローカルファイルを開くには、**File → Open** を使用します。アカウントの権限、切り替え、プライバシーについては、[クラウドストレージ](../Cloud-storage/)を参照してください。

</details>

<details markdown="1">
<summary>クラウドプロジェクトをゴミ箱に移動する</summary>

最初にプロジェクトを閉じます。フォルダーの行にカーソルを合わせるか、キーボードでフォーカスしてから、ゴミ箱アイコンを選択します。確認画面がフォルダー一覧に置き換わります。プロジェクト名を正確に入力し、**Move to Trash** を選択すると、フォルダーとその内容がプロバイダーの削除済みアイテム領域に移動します。一覧に戻るには **Back** を使用します。

</details>

### デスクトップアプリ
{: #desktop-app}
{: #desktop}

#### ローカルプロジェクトを開く
{: #open-a-local-project}

1. ファイルマネージャーで専用フォルダーを作成するか、既存のフォルダーを選択します。
2. TinyCAD で **File → Open Project Folder…** を選択し、フォルダーを選択します。

ファイルマネージャーから既存の **.tcproject** ファイルを開くこともできます。デスクトップ版は Windows、macOS、Linux 上のプロジェクトに対応しています。

### ワークスペース
{: #workspace}
{: #workspace-edition}

#### ワークスペースプロジェクトを開く
{: #open-a-workspace-project}

ワークスペースプロジェクトは、Google Drive、OneDrive、Dropbox への接続ではなく、設定済みのサーバーファイルシステムを使用します。ワークスペースのプロジェクト選択画面を使って、プロジェクトフォルダーを開くか作成します。

ツールバーの **Settings** メニューで、**At startup, reopen the recent project** または **At startup, open a blank design** を選択します。

</div>

## プロジェクトファイルを操作する
{: #work-with-project-files}
{: #the-project-workspace}

**Files** を使って図面を開きます。エディターの上にあるタブでファイルを切り替えます。図面の下にあるタブでシートを切り替えます。

![左側にプロジェクトのファイルツリー、エディターの上にアンプとREADMEのファイルタブが表示されたTinyCADデスクトップ版](/v4/Images/projects/workspace.png)

*Files にはプロジェクトフォルダー内のすべての項目が一覧表示されます。上部のタブには、現在開いているファイルが表示されます。*

左側のツールバーでこれらのビューを切り替えます。

| ボタン | 開く内容 |
| --- | --- |
| **Files** | プロジェクトフォルダーのツリー |
| **Git** | デスクトップ版の[ソース管理](../Project-Source-Control/) |
| **Libraries** | プロジェクトのカスタムライブラリを含むシンボルライブラリブラウザー |
| **Hierarchy** | アクティブな図面の[階層](../Hierarchical-Designs/)と **Child Design files** 選択画面。選択画面のヘッダーにある **+** を使って[シンボルシートを追加](../Hierarchical-Designs/#create-a-child-drawing)します。 |

ファイルタブ上の点は、未保存の変更があることを示します。**Save** はアクティブなファイルを保存します。ファイルタブの右側にある **Save All** を使うと、開いているすべてのプロジェクトファイルの変更を保存できます。

## Files パネル
{: #files-panel}

名前の横にある矢印でフォルダーを展開します。ファイルをクリックするとプレビューが表示されます。ファイルを編集するか、ダブルクリックしてタブを開いたままにするまでは、別のプレビューで置き換えることができます。タブを右クリックすると、**Pin**、**Close All but This**、**Close All** などのコマンドが表示されます。

- **New File** は、回路図、シンボルライブラリ、テキストファイル、その他の対応形式のファイルを作成します。**New Folder** はサブフォルダーを作成します。
- ファイルまたはフォルダーを右クリックすると、**Rename**、**Cut**、**Copy**、**Paste**、**Delete** などのコマンドが表示されます。デスクトップ版では、**Reveal in File Explorer**、**Reveal in Finder**、または **Reveal in File Manager** を使って、項目の場所を開きます。ブラウザーのクラウドストレージでは、ファイルを右クリックして **Download** を選択すると、ローカルコピーを保存できます。
- 図面と並べてPDFや画像を開き、参照できます。Markdownファイルには **Preview** タブと **Source** タブがあります。CSVファイルは **Table** ビューで開き、編集用の **Text** タブもあります。
- ツリーに TinyCAD 外部で行った変更が反映されていない場合は、**Refresh files** を使用します。

### ドラッグ＆ドロップでファイルを追加する
{: #add-files-by-dragging-and-dropping}

1. プロジェクトを開き、左側のツールバーで **Files** を選択します。
2. コンピューターのファイルマネージャーで、1つ以上のファイルを選択します。
3. フォルダーの行にドロップすると、そのフォルダーにコピーされます。または、**Files** パネルの空白部分にドロップすると、プロジェクトのトップレベルフォルダーにコピーされます。ドラッグ中は、ドロップ先が強調表示されます。

TinyCAD は元のファイルをそのまま残します。ローカルフォルダーの内容をコピーするには、まず **Files** でコピー先を作成し、次にローカルフォルダーを開いて、その中のファイルをドラッグします。プロジェクト内にあるファイルを**移動**するには、**Files** パネル内でその行をコピー先フォルダーにドラッグします。

## プロジェクトを切り替える、再度開く、閉じる
{: #switch-reopen-or-close-a-project}
{: #return-to-a-project}

**Files** で既存の図面を選択するか、**New File → Schematic (.dsn)** を使って新しい図面を作成します。プロジェクトを再度開くには、ウェルカムページまたは **File** メニューの **Recent projects** を使用します。プロジェクト内で開いた図面は、これらの一覧ではプロジェクトとして表示されます。ウェルカムページと File メニューには、最近開いた単独の図面も表示されます。Project モードでは、左側のツールバーにある **Open Project Folder…** を使ってプロジェクトを切り替えられます。

プロジェクトを開いている間も **File → Open** は使用できます。プロジェクト内のファイルはそのプロジェクトのタブで開き、プロジェクト外のファイルはプロジェクトを閉じずに別の TinyCAD ウィンドウまたはブラウザータブで開きます。ブラウザー版、デスクトップ版、ワークスペース版では、**Open Recent** も同じ規則に従います。

別のプロジェクトフォルダーを開く前に、未保存の変更があるファイルを保存するか閉じてください。未保存の作業が開いている間、TinyCAD は切り替えをブロックします。切り替えが成功すると、前のファイルが閉じ、新しいプロジェクトを以前に開いたことがあれば、そのプロジェクトのタブが復元されます。

左側のツールバーにある **Close project** を使うと、単一図面エディターに戻ります。プロジェクトを閉じる前に、保持したいファイルを保存してください。

### 動画での解説
{: #video-walkthrough}

{% include video-player.html src="/v4/videos/projects/project-workspace.mp4" poster="/v4/Images/projects/workspace.png" caption="サンプルのアンプをプロジェクトとして開き、回路図とREADMEを切り替えてから、プロジェクトを閉じます。" %}

## 部品表を生成する
{: #generate-a-bill-of-materials}

アクティブな回路図から[部品表](../Bill-Of-Materials/#project-mode)を生成すると、未保存のCSVタブが別に開きます。親回路図のBOMには、リンクされた図面の部品も含まれます。CSVを保存するとプロジェクト内に保持され、回路図を保存すると列の設定が保持されます。

<aside class="manual-ai-callout" markdown="1">

**AIアシスタント · TinyCADデスクトップ版**

**BOMの部品と価格を調べる**

部品を含む回路図を開き、その中で価格を調査するようアシスタントに依頼します。編集した図面をそれぞれ保存してから、親回路図で統合BOMを生成します。

[AIアシスタントを接続](../AI-Setup/)
[部品の価格を調べてBOMを生成](../AI-Tasks/#research-parts-for-a-bill-of-materials)

</aside>

## プロジェクトライブラリ
{: #project-libraries}

共有する`.tclib`ファイルはプロジェクトフォルダー内に保存して、図面と一緒に持ち運べるようにします。**Files** でライブラリを右クリックし、**Add to Custom Libraries** を選択します。また、**Libraries → My Libraries** を開き、ライブラリ追加コマンドを使うこともできます。ファイル選択画面はプロジェクトフォルダーから始まります。

TinyCAD は、プロジェクトのカスタムライブラリ一覧をその`.tcproject`ファイルに記録します。プロジェクトを初めて編集したときに初期一覧を保存し、ライブラリを明示的に追加または削除したときに変更を記録します。プロジェクト内のライブラリは相対パスで記録されるため、プロジェクトを共有する際はフォルダー構成を維持してください。[カスタムライブラリ](../Custom-symbol-libraries/)を参照してください。

## プロジェクトを使う場合
{: #when-to-use-a-project}

- **設計と関連資料をまとめて管理する。** 回路図、データシート、配線表、メモ、エクスポートファイルを1つのフォルダーにまとめます。作業中は図面と並べて開いておけます。
- **回路を複数の場所で再利用する。** 電源やアンプチャンネルなどの回路を独立した図面に配置し、それを親回路図にブロックとして配置します。[階層設計](../Hierarchical-Designs/)を参照してください。
- **既存の設計を移動したり、コピーを送ったりする。** [図面とライブラリをまとめ、コピーをテスト](../Share-projects/)します。
- **Gitで変更を追跡する。** [ソース管理パネル](../Project-Source-Control/)から、変更されたファイルを確認し、リビジョンをコミットし、ブランチを使って作業します。Gitは任意です。

個別の図面を開くには **File → Open** を使用できます。その図面内のスペースを増やしたいだけの場合は、同じファイルに[シートを追加](../Multiple-Sheet-Drawings/)します。

[単一図面、シート、プロジェクトを比較](../Organising-designs/)、または[エディションを比較](../Feature-Differences/)します。
