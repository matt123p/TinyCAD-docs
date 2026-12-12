---
layout: default
title: Simulation tutorial downloads and resources
---
# チュートリアルのダウンロードとリソース
{: #tutorial-downloads-and-resources}

このページでは、録画または特定の回路図とそのSPICEテキストを探せます。レッスンを順番に学ぶには、[コース](../Tutorial-Start-Here/)を選び、[SPICE](../SPICE-Tutorial/)または[XSPICE](../XSPICE-Tutorial/)の章一覧に従ってください。

これらの例はすべて同梱されています。ブラウザーでは**例を開く**、デスクトップ版では**ファイル → 例を開く**を使用し、コースと回路図を選択してから**回路図を開く**を選択します。変更を保存するには**名前を付けて保存**を使用してください。

- [ビデオによる解説](#video-walkthroughs)
- [アナログ回路図とネットリスト](#analogue-drawing-downloads)
- [デジタル回路図とネットリスト](#xspice-drawing-downloads)

## ビデオによる解説
{: #video-walkthroughs}

操作部を見たほうが分かりやすい手順を、5本の短い動画で解説します。
動画では、同梱のngspiceを使用するブラウザー版TinyCADを使います。
レッスンに埋め込まれたプレーヤーで再生するか、Markdownビューアーで次のリンクを使用してください。

| レッスン | 解説内容 |
| --- | --- |
| 1 | [分圧回路を開き、実行して変更する](/v4/videos/simulation-tutorials/spice/first-run.mp4) |
| 3 | [ソース設定と波形プレビュー](/v4/videos/simulation-tutorials/spice/source-settings.mp4) |
| 4 | [RC充電、時間刻み、時定数](/v4/videos/simulation-tutorials/spice/rc-transient.mp4) |
| 5 | [ACの振幅、dB、位相、カットオフ周波数](/v4/videos/simulation-tutorials/spice/ac-response.mp4) |
| 6 | [整定後の整流器リップルを測定する](/v4/videos/simulation-tutorials/spice/rectifier-ripple.mp4) |

動画は、文章による手順と図を補足するものです。数式、前提条件、期待値については章の本文を参照してください。デスクトップ版ではブラウザー版とメニューが異なります。デスクトップ版では「ファイル → 例を開く」を使用してください。

## デジタルの例
{: #digital-examples}
{: #xspice-and-digital-simulation}

XSPICEの例には、TinyCAD Desktopのネイティブエンジンが必要です。通常のSPICEの例ではアナログモデルを使用していますが、このバンドルの数値検証は、同梱のネイティブngspice 47で実施しました。ネイティブエンジンで正常に実行できたことは、すべてのブラウザーとバージョンの組み合わせでテスト済みであることを意味しません。

回路図は、TinyCADで開き直した回路図から描画しています。結果の図は、手描きの期待波形ではなく、実際のソルバーのデータをプロットしたものです。キャプションでは、アプリケーションのスクリーンショットを別途明記しています。モデル、温度、時間刻み、またはエンジンのバージョンが変わると、印刷された値との間にわずかな数値差が生じるのは正常です。

## マニュアルの参照先
{: #manual-reference}

現在の操作項目、モデル、解析設定、グラフ、トラブルシューティングについては、[シミュレーション](/v4/Simulation/)と[同梱の例](/v4/Bundled-Examples/)を参照してください。デスクトップ版では**ファイル → 例を開く**および**表示 → 説明を表示**からアクセスできます。

## アナログ回路図のダウンロード
{: #analogue-drawing-downloads}

同梱のサンプルブラウザーを使用するか、ここから回路図をダウンロードしてTinyCADで開いてください。ネットリストは別途テキストで提供されています。

| 例 | 回路図 | ネットリスト |
| --- | --- | --- |
| amp-ac | [TinyCAD回路図](/v4/examples/simulation-tutorials/spice/amp-ac.dzn) | [SPICEテキスト](/v4/examples/simulation-tutorials/spice/amp-ac.cir) |
| amp-bias | [TinyCAD回路図](/v4/examples/simulation-tutorials/spice/amp-bias.dzn) | [SPICEテキスト](/v4/examples/simulation-tutorials/spice/amp-bias.cir) |
| amp-clipping | [TinyCAD回路図](/v4/examples/simulation-tutorials/spice/amp-clipping.dzn) | [SPICEテキスト](/v4/examples/simulation-tutorials/spice/amp-clipping.cir) |
| amp-small-signal | [TinyCAD回路図](/v4/examples/simulation-tutorials/spice/amp-small-signal.dzn) | [SPICEテキスト](/v4/examples/simulation-tutorials/spice/amp-small-signal.cir) |
| controlled-source | [TinyCAD回路図](/v4/examples/simulation-tutorials/spice/controlled-source.dzn) | [SPICEテキスト](/v4/examples/simulation-tutorials/spice/controlled-source.cir) |
| dc-sweep | [TinyCAD回路図](/v4/examples/simulation-tutorials/spice/dc-sweep.dzn) | [SPICEテキスト](/v4/examples/simulation-tutorials/spice/dc-sweep.cir) |
| divider | [TinyCAD回路図](/v4/examples/simulation-tutorials/spice/divider.dzn) | [SPICEテキスト](/v4/examples/simulation-tutorials/spice/divider.cir) |
| rc-ac | [TinyCAD回路図](/v4/examples/simulation-tutorials/spice/rc-ac.dzn) | [SPICEテキスト](/v4/examples/simulation-tutorials/spice/rc-ac.cir) |
| rc-noise | [TinyCAD回路図](/v4/examples/simulation-tutorials/spice/rc-noise.dzn) | [SPICEテキスト](/v4/examples/simulation-tutorials/spice/rc-noise.cir) |
| rc-pz | [TinyCAD回路図](/v4/examples/simulation-tutorials/spice/rc-pz.dzn) | [SPICEテキスト](/v4/examples/simulation-tutorials/spice/rc-pz.cir) |
| rc-step | [TinyCAD回路図](/v4/examples/simulation-tutorials/spice/rc-step.dzn) | [SPICEテキスト](/v4/examples/simulation-tutorials/spice/rc-step.cir) |
| rc-tf | [TinyCAD回路図](/v4/examples/simulation-tutorials/spice/rc-tf.dzn) | [SPICEテキスト](/v4/examples/simulation-tutorials/spice/rc-tf.cir) |
| rectifier | [TinyCAD回路図](/v4/examples/simulation-tutorials/spice/rectifier.dzn) | [SPICEテキスト](/v4/examples/simulation-tutorials/spice/rectifier.cir) |
| source-current | [TinyCAD回路図](/v4/examples/simulation-tutorials/spice/source-current.dzn) | [SPICEテキスト](/v4/examples/simulation-tutorials/spice/source-current.cir) |
| source-dc | [TinyCAD回路図](/v4/examples/simulation-tutorials/spice/source-dc.dzn) | [SPICEテキスト](/v4/examples/simulation-tutorials/spice/source-dc.cir) |
| source-exponential | [TinyCAD回路図](/v4/examples/simulation-tutorials/spice/source-exponential.dzn) | [SPICEテキスト](/v4/examples/simulation-tutorials/spice/source-exponential.cir) |
| source-fm | [TinyCAD回路図](/v4/examples/simulation-tutorials/spice/source-fm.dzn) | [SPICEテキスト](/v4/examples/simulation-tutorials/spice/source-fm.cir) |
| source-pulse | [TinyCAD回路図](/v4/examples/simulation-tutorials/spice/source-pulse.dzn) | [SPICEテキスト](/v4/examples/simulation-tutorials/spice/source-pulse.cir) |
| source-pwl | [TinyCAD回路図](/v4/examples/simulation-tutorials/spice/source-pwl.dzn) | [SPICEテキスト](/v4/examples/simulation-tutorials/spice/source-pwl.cir) |
| source-sine | [TinyCAD回路図](/v4/examples/simulation-tutorials/spice/source-sine.dzn) | [SPICEテキスト](/v4/examples/simulation-tutorials/spice/source-sine.cir) |
| source-triangle | [TinyCAD回路図](/v4/examples/simulation-tutorials/spice/source-triangle.dzn) | [SPICEテキスト](/v4/examples/simulation-tutorials/spice/source-triangle.cir) |

## XSPICE回路図のダウンロード
{: #xspice-drawing-downloads}

同梱のサンプルブラウザーを使用するか、ここから回路図をダウンロードしてTinyCADで開いてください。ネットリストは別途テキストで提供されています。

| 例 | 回路図 | ネットリスト |
| --- | --- | --- |
| logic-buffer | [TinyCAD回路図](/v4/examples/simulation-tutorials/xspice/logic-buffer.dzn) | [SPICEテキスト](/v4/examples/simulation-tutorials/xspice/logic-buffer.cir) |
| logic-counter | [TinyCAD回路図](/v4/examples/simulation-tutorials/xspice/logic-counter.dzn) | [SPICEテキスト](/v4/examples/simulation-tutorials/xspice/logic-counter.cir) |
| logic-dff | [TinyCAD回路図](/v4/examples/simulation-tutorials/xspice/logic-dff.dzn) | [SPICEテキスト](/v4/examples/simulation-tutorials/xspice/logic-dff.cir) |
| logic-filter | [TinyCAD回路図](/v4/examples/simulation-tutorials/xspice/logic-filter.dzn) | [SPICEテキスト](/v4/examples/simulation-tutorials/xspice/logic-filter.cir) |
| logic-hazard | [TinyCAD回路図](/v4/examples/simulation-tutorials/xspice/logic-hazard.dzn) | [SPICEテキスト](/v4/examples/simulation-tutorials/xspice/logic-hazard.cir) |
| logic-nand | [TinyCAD回路図](/v4/examples/simulation-tutorials/xspice/logic-nand.dzn) | [SPICEテキスト](/v4/examples/simulation-tutorials/xspice/logic-nand.cir) |
| logic-unknown | [TinyCAD回路図](/v4/examples/simulation-tutorials/xspice/logic-unknown.dzn) | [SPICEテキスト](/v4/examples/simulation-tutorials/xspice/logic-unknown.cir) |
