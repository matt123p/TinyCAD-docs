---
layout: default
---
# 最初の回路を描く
{: #draw-your-first-circuit}

電池、抵抗器、LEDを接続します。次に配線を確認し、図面をPDFとして保存します。

<div class="example-circuit" id="example-circuit">
  <img src="/v4/Images/media/image1.png" alt="Battery, resistor and LED connected in a loop" />
  <div><strong>完成した回路</strong>
    <a href="/v4/examples/First%20Drawing.dsn" download><i class="bi bi-download" aria-hidden="true"></i>例をダウンロード（.dsn）</a>
  </div>
</div>

## コンポーネントを配置する
{: #place-the-components}
{: #symbol-libraries}

1. ウェルカムページで **New drawing**（新しい図面）を選択します。
2. シンボル選択画面で **battery** を検索します。**Multi Cell Battery** をシートにドラッグします。
3. **resistor** と **LED** を検索します。それぞれ1つずつ配置し、<kbd>Esc</kbd>を押します。

<details markdown="1">
<summary>コンポーネントを回転、反転、または位置変更する</summary>

部品が見つからない場合は、[コンポーネントを探す](../Symbols/)を参照してください。

ツールバーの回転／反転コントロールを使って、シンボルの向きを調整します。

<img src="/v4/Images/media/image5.png" alt="Rotate and flip controls used to change symbol orientation" />

間違えた場合は、元に戻す／やり直しを使います。

<img src="/v4/Images/media/image6.png" alt="Undo and Redo toolbar buttons" />

図面は次のようになります。

<img src="/v4/Images/media/image7.png" alt="Battery, resistor, and LED symbols placed on the drawing before wiring" style="width: 3.76042in; height: 2.52083in;" />

</details>

## 回路を配線する
{: #wire-the-circuit}
{: #wiring-up-a-circuit}

1. **Wire**（配線）ツールを選択します。
2. 電池の端子をクリックして、配線を開始します。
3. 抵抗器の端子まで移動し、もう一度クリックして配線を配置します。
4. もう一方の抵抗器端子をLEDのピンの1つに接続します。残りのLEDピンを、空いている電池端子に接続します。例と同じ向きにしてください。
5. **Esc** を押して配線を終了します。

配線は、有効なシンボル接続点にスナップします。赤い円はスナップ
位置を示します。

ヒント：キーボードの`W`を押すと、すばやく配線モードに戻れます。

配線後は、次のようになります。

<img src="/v4/Images/media/image8.png" alt="Example circuit after the battery, resistor, and LED have been wired together" style="width: 3.40625in; height: 2.38542in;" />

## 値と参照番号を設定する
{: #set-values-and-references}
{: #annotating-the-drawing}

シンボルにはコンポーネント値と参照番号が必要です。TinyCADでは通常、シンボルの **Name** フィールドと **Ref** フィールドを使用します。

1. 電池をクリックします。
2. 下部の **Symbol** パネルに移動します。
3. `BATTERY_2`を`9V`に変更します。
4. 参照番号を`B1`に変更します。Analogライブラリでは`B?`から始まります。

ほかの部品についても同様に設定します。

- 抵抗器：Name `1K`、Ref `R1`
- LED：Name `Red Led`、Ref `D1`

名前／参照番号が表示されていない場合は、チェックボックスを使って図面上のテキストの表示／非表示を切り替えます。

## 操作ビデオ
{: #video-walkthrough}

このビデオではAnalogライブラリと [Point-to-Point Wire](../Wires/#auto-routing) を使い、各接続を自動的に配線します。お使いのライブラリではシンボル名が異なる場合があります。

{% include video-player.html src="/v4/videos/tasks/first-circuit.mp4" poster="/v4/videos/tasks/first-circuit.jpg" width=1280 height=880 caption="B1、R1、D1を配置して接続し、3つのネットを確認します。ダウンロードした図面を再度開き、PDFにエクスポートします。" %}

## 3つの接続を確認する
{: #check-the-three-connections}

選択を解除します。下部パネルで **Symbols** から[ネットリスト](../Netlist-Editor/)に切り替えます。個別の接続が3つあることを確認してください。各行にカーソルを合わせ、ハイライト表示を追ってください。

| 接続 | 想定されるコンポーネント |
| --- | --- |
| 電池から抵抗器 | B1およびR1 |
| 抵抗器からLED | R1およびD1 |
| LEDから電池に戻る | D1およびB1 |

部品の組み合わせが欠けている場合や、3つの部品すべてが1本の配線を共有している場合は、[配線の端点を確認する](../Connection-problems/)。Desktopでは、[デザインルールチェック（Design Rules Check）を実行する](../Design-Rules-Check/)こともできます。

## 読み込みと保存
{: #loading-and-saving}

<div class="manual-tabset" data-tabset="product-mode" data-modes="browser browser-cloud desktop" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### ブラウザーのローカルファイル
{: #browser-local-files}

ツールバーで **Save As**（名前を付けて保存）または **Save**（保存）を選択します。入力を求められた場合は、**First Drawing** と入力し、TinyCADが提案する拡張子をそのまま使用します。ブラウザーがコピーをダウンロードした場合は、ダウンロードフォルダーでファイル名を確認してください。ビデオでは、コピーを **First Drawing.dzn** として再度開きます。

<img src="/v4/Images/media/image2.png" alt="The toolbar buttons for Save and Save As"  />

### ブラウザーのクラウドストレージ
{: #browser-cloud-storage}

最初の図面が完成しました。名前を変更するには、次の手順に従います。

1. 上部の図面名（例：`tCad1.dsn`）をクリックします。
2. 名前を`First Drawing.dsn`に変更します。
3. Enterキーを押します。

<img src="/v4/Images/media/image13.png" alt="Editable drawing title field used to rename the current design" style="width: 4.15625in; height: 0.92708in;" />

アカウントメニューからGoogle Drive、Microsoft OneDrive、またはDropboxを接続し、**Save** アイコンを使用します。OneDriveとDropboxでは、TinyCADのアプリフォルダー内に保存されます。図面を再度開くには、**File → Open** または **Open Recent** を使用します。アクセス許可とプロジェクトフォルダーについては、[クラウドストレージ](../Cloud-storage/)を参照してください。

TinyCADでGoogle Driveにサインインし、メニュー連携の許可を与えると、Driveから直接 **Open with TinyCAD** を使用できます。

Google Driveから再度読み込むには、次の手順に従います。

1. <https://drive.google.com/drive/>を開きます。
2. 図面を見つけます。
3. 右クリックして、**Open with → TinyCAD** を選択します。

<img src="/v4/Images/media/image14.png" alt="Google Drive context menu showing Open with TinyCAD for a drawing file" style="width: 5.09138in; height: 3.90625in;" />

Google Drive内のTinyCADデザインの名前を変更したり、削除したりすることもできます。

### デスクトップアプリ
{: #desktop-app}

最初の図面が完成しました。デスクトップアプリから保存するには、次の手順に従います。

1. **File → Save As** を開きます。
2. コンピューター上のフォルダーを選択します。
3. 図面を`First Drawing.dsn`として保存します。

後で再度読み込むには、次の手順に従います。

1. **File → Open** を開きます。
2. `First Drawing.dsn`に移動します。
3. ファイルを選択して開きます。

TinyCAD DesktopとTinyCAD Webは、どちらも同じ.dsnファイルを開けます。クラウドストレージからコピーをダウンロードし、コンピューター上で開くことができます。

</div>

## 図面を再度開いてPDFを作成する
{: #reopen-the-drawing-and-make-a-pdf}

1. [保存したコピーを再度開き](../Save-and-share/)、B1、R1、D1に設定した値が保持されていることを確認します。
2. **File → Export → Export to PDF** を選択します。ブラウザーでは、PDFビューアーを使ってコピーを保存します。
3. PDFを開きます。3つの値がすべて読み取れること、回路がページ内に収まっていることを確認します。必要に応じて、[ページサイズを調整し](../Page-Size/)、もう一度エクスポートします。

編集用に図面を保管してください。次は、[より大きな回路を描く](../User-guide/)、[プロジェクトを詳しく見る](../Organising-designs/)、または[準備済みの分圧回路をシミュレーションする](../First-simulation/)ことができます。
