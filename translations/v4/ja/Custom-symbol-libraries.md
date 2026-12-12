---
layout: default
---
# カスタムライブラリの追加と作成
{: #add-and-create-custom-libraries}

このページでは、ライブラリに関する作業、つまり TinyCAD へのライブラリの追加、編集のためのライブラリのオープン、新しいライブラリファイルの作成、シンボルの追加、複製、名前変更、削除などの簡単な管理操作について説明します。

ライブラリを参照してシンボルを図面に配置する方法については、[シンボルライブラリの使用](../Using-Symbol-Libraries/)を参照してください。ピンやシンボルのプロパティを含め、シンボル自体を描画または変更する方法については、[シンボルの編集](../Editing-a-Symbol/)を参照してください。

ライブラリファイルの拡張子は `.tclib` で、コンピューター上に保存できます。また、クラウドに接続している場合は、Google Drive、Microsoft OneDrive、Dropbox に保存することもできます。OneDrive と Dropbox のライブラリは、TinyCAD 専用のアプリフォルダー内に置く必要があります。これらのライブラリは、TinyCAD のデスクトップ版とブラウザー版の間で相互に互換性があります。

従来の TinyCAD v3 で作成されたライブラリも読み込めます。

<aside class="manual-ai-callout" markdown="1">

**AI アシスタント · TinyCAD デスクトップ版**

**ライブラリ用のシンボルを生成**

カスタムライブラリを開き、コンポーネントのデータシートを添付します。各パッケージとピン番号を確認できるよう、編集可能なシンボルを少数ずつ追加するようアシスタントに依頼してください。

[AI アシスタントに接続](../AI-Setup/)
[ライブラリにシンボルを追加](../AI-Tasks/#build-a-reusable-library)

</aside>

<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### ブラウザー
{: #browser}

#### ローカルファイルから既存のライブラリを開く
{: #open-an-existing-library-from-a-local-file}

1. TinyCAD のウェブ版を別のタブまたはウィンドウで開きます。
2. **開く (Open)** を使用して、`.tclib` ライブラリファイルを開きます。
3. ライブラリを使っている間は、そのタブを開いたままにします。

ライブラリを開くと、そのウィンドウからシンボルを参照したり、図面にドラッグしたり、ライブラリ内のシンボル定義を編集したりできます。

#### OneDrive または Dropbox のライブラリを使用可能にする
{: #make-a-onedrive-or-dropbox-library-available}

アカウントメニューからプロバイダーに接続します。`.tclib` ファイルを TinyCAD 専用のアプリフォルダーまたはプロジェクトのサブフォルダーにコピーし、 **ファイル → 開く (File → Open)** で開きます。アプリフォルダー外のライブラリにはアクセスできません。プロジェクトごとのライブラリリストについては、[プロジェクト](../Projects/)を参照してください。

#### Google Drive のライブラリを使用可能にする
{: #make-a-google-drive-library-available}

デスクトップ版 TinyCAD で作成したライブラリがある場合は、それぞれに TinyCAD ウェブ版からアクセスできるようにします。

1. Google Drive で `.tclib` ファイルを右クリックします。
2. **次のアプリケーションで開く → TinyCAD (Open with -> TinyCAD)** を選択します。

<img src="/v4/Images/media2/image1.png" alt="Google Drive context menu showing Open with TinyCAD for a library file" style="width: 6.26806in; height: 4.54514in;" />

使用可能にする **すべて** ライブラリごとに、この操作を繰り返します。

この操作により、ライブラリが編集用に開きます。アクセスできればよいだけの場合は、その後タブまたはウィンドウを閉じてもかまいません。

**注:** Google Drive では、大文字と小文字が区別される場合があります。`TinyCAD` が **次のアプリケーションで開く (Open with)** に表示されない場合は、`.tclib` が小文字になっていることを確認してください。

図面の作業セッションに戻り、次の操作を行います。

1. **マイライブラリ** を開きます。
2. **マイライブラリ** の横にある **更新** をクリックします。

<img src="/v4/Images/media2/image2.png" alt="My Libraries panel with the Refresh button used to reload available libraries" />

更新すると、ライブラリが一覧表示されます。

<img src="/v4/Images/media2/image4.png" alt="My Libraries panel listing available custom symbol libraries"  />

ライブラリを展開すると、内容を参照できます。

<img src="/v4/Images/media2/image3.png" alt="Library browser showing symbol search results and a preview button"  />

#### 新しいライブラリを作成する
{: #creating-a-new-library}

メニュー項目 **新しいカスタムライブラリ** を使用します。

<img src="/v4/Images/media2/image5.png" alt="Menu with the New Custom Library command"/>

#### ライブラリを編集する
{: #edit-a-library}

ライブラリ上の **編集** ボタンを使って TinyCAD ウェブ版で開くと、既存のライブラリを編集できます。

### デスクトップアプリ
{: #desktop-app}

#### ライブラリの追加または削除
{: #add-or-remove-libraries}

ライブラリのシンボルを使用するには、まず **マイライブラリ** のライブラリ一覧にそのライブラリを追加する必要があります。

![マイライブラリのサイドパネル](/v4/Images/media/image9.png)

この一覧にライブラリを追加するには、 **追加** をクリックします。ファイル選択ダイアログが表示されます。拡張子が `.tclib` のライブラリファイルを選択します。

一覧からライブラリを削除するには、ライブラリの編集アイコンをクリックしてライブラリダイアログを開き、 **削除** をクリックします。これによってファイルが削除されることはなく、一覧から除外されるだけです。

#### ライブラリを編集する
{: #edit-a-library-1}

ライブラリ編集ダイアログでライブラリを選択し、 **編集** をクリックします。ライブラリのサムネイルが表示された新しいウィンドウが開きます。

![シンボルのサムネイルを表示したライブラリエディター](/v4/Images/media/image10.png)

ライブラリ編集ウィンドウでは、次の操作ができます。

- ライブラリ内のシンボルのサムネイルを表示する
- ライブラリに新しいシンボルを追加する
- ライブラリ内のシンボルを削除、複製、名前変更する
- シンボルの図形、ピン、名前、属性を編集する
- シンボルを別のライブラリに移動する

シンボルをクリックして選択します。選択したシンボルはメインウィンドウで編集できるほか、コントロールを使って複製または削除できます。

ライブラリの編集が完了したら、通常の **保存** または **名前を付けて保存** コマンドで保存します。

シンボル単位の編集手順については、[シンボルの編集](../Editing-a-Symbol/)を参照してください。

#### 新しいシンボルライブラリを作成する
{: #creating-a-new-symbol-library}

ライブラリパネルの **新規作成** ボタンを使用します。空のライブラリを含む新しいウィンドウが開きます。

</div>

[ライブラリをプロジェクトに追加](../Projects/#project-libraries)すると、図面で共有できます。デスクトップ版では、[ライブラリ一覧をフォルダーに整理](../Library-Folders/)できます。
