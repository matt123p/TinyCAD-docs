---
layout: default
---
# カスタムシンボルライブラリ
{: #custom-symbol-libraries}

<aside class="manual-ai-callout" markdown="1">

[AIでライブラリシンボルを追加](../AI-Assistant/#build-a-reusable-library)

編集するカスタムライブラリを開き、TinyCADアシスタントに追加する部品とパッケージを伝えます。データシートをアップロードするか、ウェブ対応のChatGPT接続で検索するよう依頼してください。生成されたシンボルを確認してから、ライブラリを保存します。

</aside>

このページでは、ライブラリレベルの作業について説明します。TinyCADへのライブラリの追加、
編集用に開くこと、新しいライブラリファイルの作成、追加、
複製、名前変更、削除などの簡単なシンボル管理操作を行う方法です。

ライブラリを参照してシンボルを図面に配置する方法については、 [シンボル
ライブラリの使用](../Using-Symbol-Libraries/). をご覧ください。ピンやシンボルのプロパティを含む、シンボル
そのものの作成や変更については、 [シンボル
の編集](../Editing-a-Symbol/).

をご覧ください。 `.tclib` ライブラリファイルには
拡張子が使用され、コンピューター上に保存できます。また、クラウド接続があれば、Google Drive、Microsoft OneDrive、Dropboxにも保存できます。OneDriveとDropboxのライブラリは、TinyCAD専用のアプリフォルダー内に置く必要があります。これらは
TinyCADのデスクトップ版とブラウザー版の間で相互に互換性があります。

TinyCADの旧バージョンv3で作成されたライブラリも読み込めます。

<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### ブラウザー
{: #browser}

#### ローカルファイルから既存のライブラリを開く
{: #open-an-existing-library-from-a-local-file}

1. TinyCADの別のブラウザータブまたはウィンドウを開きます。
2. 「 **開く** 」を使って `.tclib` ライブラリファイル。
3. ライブラリを操作している間は、そのタブを開いたままにしてください。

ライブラリを開いたら、そのウィンドウからシンボルを参照したり、図面にドラッグしたり、
ライブラリ内のシンボル定義を編集したりできます。

#### OneDrive または Dropbox のライブラリを利用可能にする
{: #make-a-onedrive-or-dropbox-library-available}

アカウントメニューからプロバイダーに接続します。次をコピーします `.tclib` ファイルを TinyCAD 専用のアプリフォルダーまたはプロジェクトのサブフォルダーにコピーしてから、次の操作で開きます。 **ファイル → 開く**. アプリフォルダー外のライブラリにはアクセスできません。プロジェクト固有のライブラリリストについては、 [プロジェクト](../Projects/).

#### Google Drive のライブラリを利用可能にする
{: #make-a-google-drive-library-available}

デスクトップ版 TinyCAD で作成したライブラリがある場合は、TinyCAD web に権限を付与します
それぞれにアクセスするには：

1. Google Driveで、 `.tclib` ファイルを右クリックします。
2. 選択します **［アプリで開く］→［TinyCAD］**.

<img src="/v4/Images/media2/image1.png" alt="Google Drive context menu showing Open with TinyCAD for a library file" style="width: 6.26806in; height: 4.54514in;" />

これを繰り返します **すべての** 利用可能にしたいライブラリについて。

この操作により、ライブラリが編集用に開きます。アクセスするだけでよい場合は、
その後、そのタブ／ウィンドウを閉じてもかまいません。

**注：** Google Driveでは、大文字と小文字が区別される場合があります。もし `TinyCAD`
には表示されません **で開く**, 次のことを確認してください `.tclib` 小文字です。

作図セッションに戻ります。

1. 開く **マイライブラリ**.
2. クリックします **更新** の横にある **マイライブラリ**.

<img src="/v4/Images/media2/image2.png" alt="My Libraries panel with the Refresh button used to reload available libraries" />

更新後、ライブラリが一覧表示されます。

<img src="/v4/Images/media2/image4.png" alt="My Libraries panel listing available custom symbol libraries"  />

ライブラリを展開すると、その内容を参照できます。

<img src="/v4/Images/media2/image3.png" alt="Library browser showing symbol search results and a preview button"  />

#### 新しいライブラリの作成
{: #creating-a-new-library}

メニュー項目 **新しいカスタムライブラリ**:

<img src="/v4/Images/media2/image5.png" alt="Menu with the New Custom Library command"/>

#### ライブラリの編集
{: #edit-a-library}

TinyCAD webで既存のライブラリを開いて編集します。 **編集** ライブラリのボタン。

### デスクトップアプリ
{: #desktop-app}

#### ライブラリの追加または削除
{: #add-or-remove-libraries}

ライブラリのシンボルを使用する前に、そのライブラリを
のライブラリ一覧に追加する必要があります。 **マイライブラリ**.

![マイライブラリのサイドパネル](/v4/Images/media/image9.png)

この一覧にライブラリを追加するには、次をクリックします **追加**. ファイル選択ダイアログが
表示されます。拡張子が `.tclib` のライブラリファイルを選択します。

リストからライブラリを削除するには、ライブラリの編集アイコンをクリックして
ライブラリダイアログを開き、次に **削除**をクリックします。ファイルは削除されず、
リストから削除されるだけです。

#### ライブラリの編集
{: #edit-a-library-1}

ライブラリ編集ダイアログを使ってライブラリを選択し、 **編集**をクリックします。新しい
ウィンドウが開き、ライブラリのサムネイルが表示されます。

![シンボルのサムネイルを表示したライブラリエディター](/v4/Images/media/image10.png)

ライブラリ編集ウィンドウでは、次の操作ができます。

- ライブラリ内のシンボルのサムネイルを表示する
- ライブラリに新しいシンボルを追加する
- ライブラリ内のシンボルを削除、複製、名前変更する
- シンボルのグラフィック、ピン、名前、属性を編集する
- シンボルを別のライブラリに移動する

シンボルをクリックして選択します。選択後、メイン
ウィンドウで編集するか、コントロールを使って複製または削除できます。

ライブラリの編集が終わったら、通常の **Save**
または **名前を付けて保存** コマンド。

シンボルレベルの編集ワークフローについては、 [シンボルの編集](../Editing-a-Symbol/).

#### 新しいシンボルライブラリの作成
{: #creating-a-new-symbol-library}

を使用します **新規** ライブラリパネルのボタンです。空のライブラリを含む
新しいウィンドウが開きます。

</div>

- 戻る [シンボルとライブラリ](../Symbols-and-Libraries/)
- 戻る [v4 の目次](../CONTENTS/)
