---
layout: default
---
# 部品を検索して配置する
{: #find-and-place-components}

シンボルは、TinyCADの回路図を構成する基本要素です。ライブラリからシンボルを配置し、属性を設定してから、ピンを配線して電気的に有効な設計を作成します。

左側のライブラリ選択欄には、3つのソースがあります。付属ライブラリの **Standard**、TinyCAD.netを検索する **Online**、および独自のライブラリファイルを使用する **My Libraries** です。

## シンボルを検索する
{: #find-a-symbol}

### 付属ライブラリを使用する
{: #use-the-bundled-libraries}

**Standard** を選択し、**Choose a standard library** からコレクションを選びます。その中の部品を閲覧するか、**Search libraries...** に名前を入力して、選択したコレクションを絞り込みます。図面にすでに配置したシンボルを削除せずに、コレクションを切り替えられます。

[付属ライブラリ](../Bundled-Libraries/)には、モデル化された回路部品のほか、ネットワーク、組み込み、オーディオ、実験室、モーション制御、太陽光発電のレイアウト向けの実機器も含まれています。ブラウザー版とDesktop Appの両方でTinyCADとともに提供されるため、アカウント登録、個別のダウンロード、ライブラリのインポートは不要です。各コレクションの内容と用途については、ライブラリガイドを参照してください。

### オンラインで検索する
{: #search-online}

付属コレクションに必要なものがない場合は、**Online** を選択し、**Search libraries...** に部品名または型番を入力します。TinyCADはTinyCAD.netのシンボルコレクションを検索し、一致したシンボルを図のプレビューとともに表示します。オンライン検索にはインターネット接続が必要です。

検索結果を選択してプレビューと説明を確認し、図の部分を図面にドラッグします。事前に別のライブラリをダウンロードする必要はありません。ピン名とピン番号が、使用する部品およびパッケージに一致していることを確認してください。

### 目的のシンボルが見つからない場合
{: #if-you-cannot-find-the-symbol-you-want}

<aside class="manual-ai-callout" markdown="1">

**AIアシスタント · TinyCAD Desktop**

**部品シンボルを生成する**

データシートを添付し、正確なパッケージ名を指定します。アシスタントにシンボルの作成とピンのラベル付けを依頼し、配線する前にピン配置を確認してください。

[AIアシスタントに接続](../AI-Setup/)
[データシートからシンボルを作成](../AI-Tasks/#create-a-symbol-from-a-datasheet)

</aside>

[カスタムシンボルライブラリ](../Custom-symbol-libraries/)を使用して`.tclib`ライブラリを作成するか、既存のライブラリを開きます。ライブラリ選択欄の **My Libraries** から独自のライブラリを利用できます。

新しいシンボルを描くことも、適切な既存のシンボルを複製して調整することもできます。図形、ピン、プロパティについては、[シンボルの編集](../Editing-a-Symbol/)を参照してください。また、[KiCadからシンボルをインポート](../Importing-Symbols-from-KiCAD/)してカスタムライブラリに追加することもできます。付属ライブラリは読み取り専用なので、独自の定義はカスタムライブラリに保存してください。

## 選択したシンボルを配置する
{: #place-the-chosen-symbol}

1. **Standard**、**Online**、**My Libraries** のいずれかを選択し、そのソースを閲覧または検索します。
2. 検索結果を選択して、大きなプレビューと説明を確認します。
3. シンボルの図をリストまたはプレビューから図面にドラッグし、グリッド上に配置します。
4. 複製の配置が終わったら、**Escape** を押すか右クリックします。

以下の動画では、シンボルの検索と配置の方法を説明します。選択欄の閲覧と管理について詳しくは、[シンボルライブラリの使用](../Using-Symbol-Libraries/)を参照してください。

{% include video-player.html
	src="/v4/Images/video/Video 6.mp4"
	width=1280
	height=822
	caption="シンボルの検索と配置方法を示す操作動画。"
%}

## 配置中の向き
{: #orientation-while-placing}

シンボルの配置中は、ツールバーの回転ボタンと反転ボタンを使って向きを設定します。

<img src="/v4/Images/media/image5.png" alt="Rotate and flip controls used to change symbol orientation" />

## シンボルのテキストを編集・移動する
{: #editing-and-moving-symbol-text}

[配置済みの部品を編集](../Component-properties/)すると、フィールドを個別に移動できます。

## 回路図内のシンボル属性
{: #symbol-attributes-in-a-schematic}

部品表を生成する前に、[値、参照番号、パッケージ情報を設定](../Component-properties/#symbol-attributes-in-a-schematic)してください。

## シンボル属性のフォントとサイズを変更する
{: #change-the-font-and-size-of-symbol-attributes}

[個々のテキストサイズまたは既定値を変更](../Component-properties/#change-the-font-and-size-of-symbol-attributes)してください。

## 関連ページ
{: #related-pages}

- [配線](../Wires/)
- [ラベル](../Labels/)
- [未接続](../No-Connects/)
- [シンボルの編集](../Editing-a-Symbol/)
