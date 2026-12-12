---
layout: default
---
# ライブラリをフォルダーに整理する
{: #organise-libraries-into-folders}

**TinyCAD Desktop**では、**My Libraries**内でライブラリをグループ化すると、見つけやすくなります。これらのグループはライブラリ選択画面を整理するためのものです。設計データと一緒にライブラリファイルを移動する方法については、[プロジェクトライブラリ](../Projects/#project-libraries)を参照してください。

<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### ブラウザー版
{: #browser}

TinyCADのブラウザー版では、ライブラリフォルダーはサポートされていません。

### デスクトップアプリ
{: #desktop-app}

フォルダーはライブラリ一覧と一緒に保存されるため、次回TinyCADを開いたときも構成が保持されます。

ライブラリフォルダーはデスクトップアプリでのみ使用できます。

ブラウザー版のモードでも、対応している場合はMy Librariesが表示されますが、フォルダーの作成、グループ化、ドラッグ＆ドロップには対応していません。

![Circuit componentsが展開され、空のSensors and modulesフォルダーとUnfiled librariesが表示されたデスクトップ版My Libraries。](../Images/library-folders/folders-overview.png){: width="460" style="max-width: 100%;"}

#### できること
{: #what-you-can-do}

- 関連するライブラリをまとめるフォルダーの作成
- フォルダー名の変更
- フォルダーの削除
- ドラッグ＆ドロップによるフォルダーの並べ替え
- ドラッグ＆ドロップによるフォルダー間のライブラリ移動
- 複数の既存ライブラリファイルの一括追加
- 現在選択しているフォルダーへのライブラリの直接追加

フォルダーに割り当てられていないライブラリは、Unfiledセクションに表示されます。

#### フォルダーを作成する
{: #create-a-folder}

1. Librariesパネルを開きます。
2. My Librariesに切り替えます。
3. パネルヘッダーのフォルダーボタンを選択します。
4. 新しいフォルダー名を入力します。例：`Project libraries`。
5. **Add**を選択します。

![Project librariesと入力され、Addボタンで確定できる状態のフォルダー作成ダイアログ。](../Images/library-folders/folder-create.png){: width="600" style="max-width: 100%;"}

新しいフォルダーがライブラリ一覧に表示され、すぐに選択できます。

#### フォルダーを選択する
{: #select-a-folder}

フォルダーの行をクリックして選択します。

既存のライブラリを追加するときは、選択中のフォルダーが追加先になります。

ライブラリをクリックすると、TinyCADはそのライブラリが属するフォルダーを自動的に選択します。これにより、新しく追加するライブラリの配置先が明確になります。

#### フォルダーにライブラリを追加する
{: #add-libraries-to-a-folder}

1. My Librariesで追加先のフォルダーを選択します。
2. Addを選択します。
3. 1つ以上の既存ライブラリファイルを選択します。

選択したライブラリが、選択中のフォルダーに追加されます。

![My LibrariesでProject librariesが選択され、空のドロップ領域とヘッダーのライブラリ追加ボタンが表示されている状態。](../Images/library-folders/folder-selected.png){: width="460" style="max-width: 100%;"}

カスタムフォルダーを選択していない場合、ライブラリはUnfiledに追加されます。

#### フォルダー間でライブラリを移動する
{: #move-libraries-between-folders}

ライブラリを現在の場所からドラッグし、別のフォルダーにドロップします。

ライブラリをUnfiledにドロップして、カスタムフォルダーから外すこともできます。

フォルダーが空の場合、TinyCADはドロップ先を表示するため、そこにライブラリを移動できます。

![Sensor interfacesがUnfiledからSensors and modulesに移動され、選択中のフォルダーの並べ替え、名前変更、削除の各コントロールが表示されている状態。](../Images/library-folders/folder-organise.png){: width="460" style="max-width: 100%;"}

#### フォルダーを並べ替える
{: #reorder-folders}

パネル内でフォルダーを直接並べ替えられます。

1. 移動するフォルダーにカーソルを合わせます。
2. 並べ替えハンドルをドラッグします。
3. 目的の位置にフォルダーをドロップします。

新しい順序は自動的に保存されます。

#### フォルダーの名前を変更または削除する
{: #rename-or-delete-a-folder}

フォルダーにカーソルを合わせるか選択すると、フォルダー操作ボタンが表示されます。

- **フォルダー名を変更（Rename folder）**（鉛筆アイコン）を選択して、フォルダー名を変更します。新しい名前を入力し、**Rename**を選択します。
- **フォルダーを削除（Remove folder）**（ごみ箱アイコン）を選択して、フォルダーを削除します。**Delete**を選択して確定します。

![Sensors and modulesをSensors and displaysに変更するフォルダー名変更ダイアログ。](../Images/library-folders/folder-rename.png){: width="600" style="max-width: 100%;"}

フォルダーを削除すると、その中のライブラリはすべてUnfiledに移動されます。ライブラリファイル自体はTinyCADから削除されません。

#### 未分類のライブラリ
{: #unfiled-libraries}

Unfiledは、カスタムフォルダーに割り当てられていないライブラリの既定の場所です。

- カスタムフォルダーが選択されていない場合、新しいライブラリはUnfiledに追加されます
- 削除したフォルダー内のライブラリはUnfiledに移動されます
- Unfiledから任意のカスタムフォルダーへライブラリをドラッグできます

カスタムフォルダーがない場合、TinyCADはUnfiledの見出しを表示せず、ライブラリ一覧のみを表示します。

#### 注意事項
{: #notes}

- フォルダーの整理に関する変更は、保存済みのライブラリ設定と一緒に保存されます
- 既存のライブラリファイルを選択する際、複数のライブラリを一度に追加できます
- フォルダーの順序とライブラリのフォルダーへの割り当ては、セッションをまたいで保持されます

</div>

図面に実際のファイルを含めるには、[プロジェクトライブラリ](../Projects/#project-libraries)を使用してください。
