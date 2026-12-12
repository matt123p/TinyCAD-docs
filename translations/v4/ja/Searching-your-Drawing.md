---
layout: default
---
# オブジェクトの検索と編集
{: #find-and-edit-objects}

1. 下部パネルで **検索 (Search)** を開くか、図面にフォーカスがある状態で **Ctrl+F** を押します。
2. **R1** などのテキストを入力します。検索結果を選択し、どの項目がハイライト表示されるか確認します。
3. シート上のコンポーネントを選択して[値またはリファレンスを編集](../Component-properties/)します。新しいテキストを確認するため、もう一度検索します。

複数のコンポーネントを経由する信号をたどるには、代わりに[ネットリストビュー](../Netlist-Editor/#find-a-net)で検索します。リンクされた図面の場合は、[階層を検索](../Hierarchical-Designs/#browse-the-hierarchy)を使用します。

以下のダウンロード可能なサンプルで、リファレンスを検索してみましょう。

{% include video-player.html
	src="/v4/Images/video/Video 3.mp4"
	width=1330
	height=888
	caption="図面の検索方法を紹介するビデオチュートリアル。"
%}

<p>
	<a href="/v4/examples/Simple%20Drawing.dsn" class="btn btn-primary" download>
		<i class="bi bi-download me-1" aria-hidden="true"></i>&nbsp;ダウンロード
	</a>
</p>

## オブジェクトを一時的に非表示にする
{: #temporarily-hiding-objects}

図面の混み合った部分の下にあるオブジェクトにアクセスするには:

1. 邪魔にならないよう移動したいオブジェクトを選択します。
2. 図面のコンテキストメニューを開き（右クリック、またはタッチスクリーンで長押し）、
   **選択項目を非表示 (Hide selected)** を選択します。
3. 終了したら、コンテキストメニューを開き、**非表示のオブジェクトをすべて表示 (Show all hidden objects)** を選択して、現在のシート上の非表示オブジェクトをすべて元に戻します。

非表示のオブジェクトは、非表示の間はキャンバス上で選択できません。非表示は
一時的な表示設定です。オブジェクトを削除したり、図面ファイルに非表示フラグを
保存したりすることはありません。非表示のオブジェクトも電気的接続や
ネットリストに引き続き反映され、印刷出力やPDF出力にも表示されます。
