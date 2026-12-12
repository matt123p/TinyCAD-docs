---
layout: default
---
# 部品表と設計ファイルの生成
{: #generating-parts-lists-and-design-files}

[まず回路を確認](../Checking/)してください。受け取る相手に必要な形式を選びます。

| 受け取る相手または作業 | 作成するもの |
| --- | --- |
| 部品を注文する、またはコストを見積もる | [部品表を生成](../Bill-Of-Materials/)します。仕入先、部品番号、価格のフィールドを追加してから、CSVとして保存します。 |
| 接続情報をPCBツールに転送する | [リファレンスとフットプリントを準備](../PCB-Preparation/)してから、転送先ツールの形式で[ネットリストをエクスポート](../Generate-Netlist/)します。 |
| 外部シミュレーターを実行する | [SPICEネットリストをエクスポート](../SPICE-output/#inspect-and-export-a-spice-netlist)し、モデルの依存関係を確認します。 |
| デジタルハードウェアを記述する | [シンボルを準備してVHDLを生成](../VHDL-output/)します。 |
| 回路をレポートに掲載する | [印刷するか、PDFまたはSVGにエクスポート](../Printing/)します。 |

<aside class="manual-ai-callout" markdown="1">

**AIアシスタント · TinyCAD Desktop**

**BOM用の部品と価格を検索する**

Web検索を有効にすると、アシスタントに仕入先コードと単価を検索させることができます。購入用フィールドに入力する前に、検索結果を確認してください。

[AIアシスタントを接続](../AI-Setup/)
[部品の価格を調べてBOMを生成](../AI-Tasks/#research-parts-for-a-bill-of-materials)

</aside>

編集中にどのピンが接続されているかを確認するには、[ライブNetlistビュー](../Netlist-Editor/)を使用します。ファイルをエクスポートせずに[ TinyCAD内でシミュレーションを実行](../Simulation/)することもできます。

元の図面も保存してください。部品表やエクスポートしたネットリストから、回路図のレイアウトを復元することはできません。
