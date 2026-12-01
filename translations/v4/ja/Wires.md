---
layout: default
---

# 配線
{: #wires}

TinyCADの回路図で電気的に有効な接続を行うには、配線を使用します。

DRC、ネットリスト作成、SPICE/PCBへのエクスポート、またはシート間リンクに接続情報が必要な場合は、注釈線ではなく配線オブジェクトを使用してください。

## 配線が重要な理由
{: #why-wires-matter}

- 配線によって電気ネットが定義されます。
- 配線はシンボルのピンや、その他の有効な接続点にスナップします。
- TinyCADは、ルールチェックや生成される出力に配線の接続情報を使用します。

注釈線の代わりに配線を使わないと、見た目は正しくても、回路はツール上で電気的に接続されません。

## 配線モード
{: #wire-routing-modes}
{: #wire-routing-modes}

TinyCAD v4.0.11では、Wireの横にあるセレクターを使って、新しい配線セグメントの描画方法を選択します。

| モード | 動作 |
|---|---|
| **90°** | 水平方向と垂直方向に配線します。 |
| **45°** | TinyCADの45°方向に制限して配線します。 |
| **Free** | 任意の角度の直線セグメントで配線します。 |

モードを選択するとWireが有効になり、アクティブな配線プレビューが維持されます。次のセグメントを配置する前にモードを変更できます。グリッドへのスナップは別の設定です。2つの接続点の間を自動配線するには、隣にある[Point-to-Point Wireツール](#auto-routing)を使用してください。

![90°、45°、Freeの選択肢を表示する配線ツールバーのセレクター。](../Images/wire-routing-modes.png)

## 配線の配置
{: #placing-wires}
{: #placing-wires}

1. Wireツールを選択します。
2. 有効な接続点をクリックして開始します（必須ではありません。配線はどこからでも配置できます）。接続点が有効かどうかは、接続を示す赤い円で確認できます。
3. 必要に応じてクリックし、角やセグメントを配置します。
4. 別の有効な接続点で終了するか、または
5. 右クリックして配線モードを終了します。


{% include video-player.html
	src="/v4/Images/video/Video 4.mp4"
	width=1602
	height=696
	caption="配線の配置方法を紹介する動画。"
%}

<p>
	<a href="/v4/examples/Simple%20Drawing.dsn" class="btn btn-primary" download>
		<i class="bi bi-download me-1" aria-hidden="true"></i>&nbsp;ダウンロード
	</a>
</p>


## Point-to-Point Wireによる自動配線
{: #auto-routing-with-point-to-point-wire}
{: #auto-routing}

**Point-to-Point Wire**は、2つの接続点の間の経路を選び、配線セグメントを自動的に配置します。普段のマウス操作に便利で、特にタッチスクリーンでは、角を一つずつ配置するより、両端をタップするほうが簡単です。

1. ツールバーのWireモードセレクターの横にある**Point-to-Point Wire**を選択します。
2. シンボルのピンまたは既存の配線をクリックまたはタップして始点を指定します。接続可能な点は赤い円で示されます。
3. 終点のピンまたは配線にポインターを移動し、自動配線のプレビューを表示します。
4. 終点をクリックまたはタップして、接続全体を配置します。TinyCADは新しい配線セグメントを選択し、配線ツールを終了します。別の接続を行うには、もう一度**Point-to-Point Wire**を選択します。

通常のWireツールとは異なり、両端とも有効な接続点でなければなりません。空白部分をクリックしても角は配置されません。未完了の経路をキャンセルするには右クリックします。角を自分で選ぶ場合は、[Wire](#placing-wires)を使用してください。

[自動配線のサンプル図](../examples/Auto-route%20example.dsn)をお試しください。
抵抗とLEDはグリッド上に配置されており、両者の間は未接続になっています。

まず、Point-to-Point Wireを選択し、R1の右側のピンを選びます。

![1. R1とD1が未接続の状態から始めます。赤い円はR1の始点ピンを示しています。](../Images/wire-auto-route-start.png){: width="435" style="max-width: 50%;"}

次に、D1の上側のピンにポインターを合わせます。プレビューに、確定前の経路と角が表示されます。

![2. D1への自動配線をプレビューします。赤い円は終点のピンを示しています。](../Images/wire-auto-route.png){: width="435" style="max-width: 50%;"}

最後に、D1のピンをクリックまたはタップします。TinyCADはすべてのセグメントを一度に配置します。

![3. 終点を確定すると、角を含む接続全体が配置されます。](../Images/wire-auto-route-complete.png){: width="435" style="max-width: 50%;"}

タッチスクリーンでは、2つの端点を直接タップできます。ピンが小さい場合や密集している場合は、[ルーペ](../Touch-controls/#precise-placement-with-the-loupe)を使用して各端点を狙い、**クリック**を押してください。経路に沿ってドラッグしたり、角をタップしたりする必要はありません。接続が完了したら確認し、必要に応じてセグメントを調整してください。

## スナップと接合点
{: #snapping-and-junctions}

- 配線はピンや既存の配線に吸着します。
- 必要な箇所には接合点が自動的に追加されます。
- 接合点がない交差配線は接続されません。

## 既存のレイアウトを整える
{: #tidying-an-existing-layout}

[Layout tidy-up (Auto-layout)](../Layout-Tidy-Up/)を使用すると、シート全体または選択範囲内の既存のコンポーネント、配線、ラベルを再配置できます。Point-to-Point Wireは新しい接続を作成し、Auto-layoutは既存の接続を整えます。

## 配線の編集
{: #editing-wires}

配線を編集するには、その配線をクリックします。配線自体をドラッグしてセグメント全体を移動するか、移動ボックスをドラッグして配線の端点を移動できます。

### 配線のネットリストタイプを変更する
{: #change-a-wires-netlist-type}
{: #wire-netlist-type}

配線を1本選択し、エディター下部の**Wire Properties**にある**Netlist type**を使用します。タイプは接続されたネットに適用されます。共有の配線色、線幅、その他のタイプ設定を編集するには、**Netlist Types**を選択します。例については[Netlist Editor](../Netlist-Editor/)を参照してください。

- [Drawing](../User-guide/)に戻る
- [v4 contents](../CONTENTS/)に戻る
