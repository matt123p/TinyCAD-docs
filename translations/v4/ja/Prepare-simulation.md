---
layout: default
---
# 既存の回路をシミュレーションする
{: #simulate-an-existing-circuit}

図面のコピーを保存します。分圧器の中点の電圧など、測定したいものを特定します。[接続を確認](../Checking/)し、[ラベル](../Labels/)でノードに名前を付けます。

## 各部品を確認する
{: #check-each-part}

各部品を選択し、その **SPICE** プロパティを確認します。回路図シンボルに図形とピンがあっても、モデルがない場合があります。[モデルを割り当て](../Bundled-SPICE-Models/)、モデルの端子と物理ピン番号を照合します。必要に応じて[カスタムテンプレート](../SPICE-output/)を確認します。

分圧器の例では、R1を選択し、**SPICE → View SPICE definition**を開きます。理想抵抗のテンプレートではピン1と2を使用します。帰路はノード0に接続します。

![グラウンド0とR1を選択した分圧器。理想抵抗のテンプレートでピン1と2が示されている](/v4/Images/tasks/divider-model.png)

<aside class="manual-ai-callout" markdown="1">

**AI assistant · TinyCAD Desktop**

**シミュレーション設定の不足を補う**

アシスタントに、モデルが設定されていない各部品のモデルを探すよう依頼します。結果への影響をテストできるよう、仮定した値とデータシートの値を分けて一覧にするよう指示します。

**AIは誤る可能性があります。重要な回路設計でAIに依存しないでください。**
{: .manual-ai-warning}

[AI assistantに接続](../AI-Setup/)
[SPICEモデルを検索して確認](../AI-Tasks/#find-or-attach-a-spice-model)

</aside>

## 実験を設定する
{: #set-up-an-experiment}

1. [グラウンドをノード0に接続](../Simulation/#ground-connections-and-models)します。電源ピンと帰路を確認します。
2. ソースが回路を駆動していることを確認します。必要に応じて、**Simulation → SPICE → Insert Source**を使用します。測定したい位置に[プローブを追加](../Simulation-Sources-and-Instruments/#probes-and-ground)します。
3. **Simulation → Simulate**を選択して、Simulationシートを追加するか、既存の設定を開きます。定常DC電圧の場合は、**Operating Point**を選択します。変化する信号の場合は、質問に答えられる[解析方法を選択](../Simulation-Analyses/)します。
4. 信号を選択し、**Run**を選択して、**History**で最新の完了したアクイジションを開きます。**Data**または[チャート](../Simulation-Charts-and-Measurements/)を予測と比較します。

![Measure DC — Operating Pointを選択した、分圧器シミュレーションシートの設定](/v4/Images/tasks/op-setup.png)

実行に失敗した場合は、まず**Diagnostics**を確認し、[報告された問題を確認](../Simulation-Troubleshooting/)します。編集後は結果を比較する前に再実行します。[実験を保存](../Simulation/#save-and-share-results)し、.dzn図面として保存します。
