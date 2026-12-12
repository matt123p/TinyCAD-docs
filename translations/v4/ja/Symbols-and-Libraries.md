---
layout: default
---
# シンボルの作成と管理
{: #creating-and-managing-symbols}

1つの抵抗器だけの値を変更するには、[配置したコンポーネント](../Component-properties/)を編集します。後の図面で異なる図柄、ピン、または既定の属性を再利用するには、ライブラリを編集します。

## シンボルはどこで入手できますか？
{: #where-can-i-get-a-symbol}

- [ライブラリを選択](../Using-Symbol-Libraries/)するか、[付属のコレクションを参照](../Bundled-Libraries/)します。部品が見つかったら、[図面に配置](../Symbols/)します。
- すでにファイルをお持ちですか？[TinyCADライブラリを開く](../Custom-symbol-libraries/)か、[KiCadシンボルをインポート](../Importing-Symbols-from-KiCAD/)します。再利用できるよう、インポート先にライブラリを選択してください。
- データシートをもとに作業していますか？[シンボルを作成](../Editing-a-Symbol/)し、[ピンを定義](../Symbol-pins/)します。また、複数のゲートが1つのパッケージを共有する場合は、[パーツを定義](../Multi-part-symbols/)します。

<aside class="manual-ai-callout" markdown="1">

**AIアシスタント · TinyCAD Desktop**

**コンポーネントシンボルを生成**

データシートを添付し、パッケージを正確に指定してください。アシスタントにシンボルの作図とピンのラベル付けを依頼し、配線する前にピン配置を確認してください。

[AIアシスタントに接続](../AI-Setup/)
[データシートからシンボルを作成](../AI-Tasks/#create-a-symbol-from-a-datasheet)

</aside>

## ライブラリをいつでも使えるようにする
{: #keep-your-library-available}

[カスタムライブラリを作成](../Custom-symbol-libraries/)して、作業を保存します。テスト用のコピーを図面に配置し、ピン番号をメーカーのパッケージ図と照合してください。シミュレーションでは、[モデルのマッピングを確認](../Bundled-SPICE-Models/)します。

Desktopでは、[ライブラリ一覧をフォルダーに整理](../Library-Folders/)できます。実際のライブラリを設計とともに配布するには、[そのファイルをプロジェクトに追加](../Projects/#project-libraries)し、[フォルダーを共有](../Share-projects/)します。
