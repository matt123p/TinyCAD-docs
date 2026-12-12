---
layout: default
---
# 回路図を描く
{: #drawing-a-circuit}

TinyCADを使うのは初めてですか？ [バッテリー、抵抗器、LEDを使って最初の回路を描きましょう](../Your-first-drawing/)。

<aside class="manual-ai-callout" markdown="1">

**AIアシスタント · TinyCAD Desktop**

**回路ブロックを生成する**

入力、出力、部品の値を説明してください。ほかの回路には手を加えずに、シート上にブロックを描画して配線するようアシスタントに依頼できます。

[AIアシスタントに接続する](../AI-Setup/)
[回路ブロックを描く](../AI-Tasks/#generate-a-circuit-block)

</aside>

## 回路を作成する
{: #build-the-circuit}

1. [部品を検索して配置する](../Symbols/)。次に[値とリファレンスを設定する](../Component-properties/)。
2. [ワイヤでピンを接続する](../Wires/)。ワイヤがピンに届かない場合は、[スナップを確認する](../Snap-to-Grid/)。
3. [信号に名前を付ける](../Labels/)と、離れた位置にある点を接続できます。共通電源には[電源シンボル](../Power-symbols/)を、信号のまとまりには[バス](../Buses/)を使用します。
4. [意図的に未使用のピンをマークする](../No-Connects/)。次に[回路を確認する](../Checking/)。

## 既存の図面を改善する
{: #improve-an-existing-drawing}

[部品を検索する](../Searching-your-Drawing/)、[ワイヤの色と太さを変更する](../Netlist-Editor/#how-to-assign-a-type-to-a-net)、または[レイアウトを整える](../Layout-Tidy-Up/)ことができます。図面が1枚のシートに収まらないほど大きくなった場合は、[整理方法を選ぶ](../Organising-designs/)ことができます。

## オブジェクトを一時的に非表示にする
{: #temporarily-hiding-objects}

混み合った領域で作業するには、[選択したオブジェクトを非表示にして復元します](../Searching-your-Drawing/#temporarily-hiding-objects)。非表示のオブジェクトも印刷出力には表示されます。

メモ、画像、出力については、[プレゼンテーション用に図面を準備する](../Presentation/)。
