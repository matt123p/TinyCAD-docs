---
layout: default
---
# 最初のシミュレーションを実行する
{: #run-your-first-simulation}

TinyCAD Web または Desktop で、用意されている分圧回路を使います。等しい抵抗器2個で5 Vの電源電圧を均等に分圧します。OUTの電圧は **2.5 V** になるはずです。

## 中点を測定する
{: #measure-the-midpoint}

1. ブラウザーのタイトルバーで **Open Example** を選択するか、Desktopで **File → Open Example** を選択します。
2. **SPICE tutorial → divider → Open drawing** を選択します。
3. 回路を確認します。5 V電源から、直列に接続された1 kΩの抵抗器2個に電流が流れます。**OUT** はその中点で、下側の配線はグラウンド **0** です。
4. シート一覧で **divider Simulation** シートを選択します。時計のようなアイコンが、回路図シートとの見分けになります。**Setup** を開き、**Operating Point** が選択された状態にしておきます。
5. **Run** を選択します。完了したら、**History** を開き、新たに完了した解析結果を選択します。
6. **Data** を開きます。中点の電圧は **2.5 V** です。ngspiceの電圧源電流の基準方向は正端子に流れ込む向きなので、この回路では電源から電流が供給されており、電源電流は **−2.5 mA** になります。
7. 回路シートでR2の **Value** を **2k** に設定し、R1は **1k** のままにします。Simulationシートに戻ります。もう一度実行し、新しい解析結果を選択します。OUTは約 **3.33 V**（5 × 2 / 3）に上昇するはずです。

{% include video-player.html src="/v4/videos/simulation/first-simulation.mp4" poster="/v4/videos/simulation/first-simulation.jpg" caption="同梱の分圧回路を開き、セットアップを確認して、新しいブラウザー上のngspice解析を実行します。Dataテーブルで、OUTが2.5 V、電源を流れる電流が−2.5 mAであることを確認できます。" %}

この例には、保持された参照用の解析結果が含まれています。開いた直後に結果が表示されても、新しい計算が実行されたとは限りません。**History** では、保存済みの結果と、Runで作成した解析結果を区別できます。

値が変わらない場合は、**History** で選択されている実行結果と、抵抗値を確認してください。実行に失敗した場合は、[シミュレーションのトラブルシューティング](../Simulation-Troubleshooting/) を参照してください。

**Save As** を使って[結果を保存](../Simulation/#save-and-share-results)します。計算については[最初のSPICEレッスン](../SPICE-Tutorial-01/)に進むか、[独自の回路を準備](../Prepare-simulation/)してください。
