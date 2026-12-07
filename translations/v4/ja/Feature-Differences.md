---
layout: default
---
# 機能の違い
{: #feature-differences}

このページでは、TinyCADのWeb版とデスクトップ版の主な違いをまとめています。

<div class="comparison-legend" aria-label="Feature status legend">
	<span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> 対応</span>
	<span class="feature-pill feature-pill--partial"><span aria-hidden="true">!</span> 一部対応</span>
	<span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> 利用不可</span>
</div>

<div class="comparison-table-wrap">
	<table class="comparison-table">
		<colgroup>
			<col class="comparison-col-feature" />
			<col class="comparison-col-browser" />
			<col class="comparison-col-app" />
			<col class="comparison-col-v3" />
			<col class="comparison-col-notes" />
			</colgroup>
			<caption>TinyCADのブラウザー版、デスクトップアプリ、TinyCAD v3の機能比較。</caption>
		<thead>
			<tr>
				<th scope="col">機能</th>
				<th scope="col">TinyCAD（ブラウザー版）</th>
				<th scope="col">TinyCAD（アプリ）</th>
				<th scope="col">TinyCAD v3</th>
				<th scope="col">備考</th>
			</tr>
		</thead>
		<tbody>
			<tr class="comparison-table-section">
				<th scope="rowgroup" colspan="5">基本的な編集とライブラリ</th>
			</tr>
			<tr>
				<th scope="row">AIによるシンボル、ライブラリ、回路の編集支援</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> いいえ</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> いいえ</span></td>
				<td>デスクトップアプリのみ。AIアシスタント（チャットボット）はブラウザー版では利用できません。Chatから、APIキー、対象となるChatGPTアカウント、またはローカルのOllamaを使ってAIプロバイダーに接続します。<a href="../AI-Assistant/">AIアシスタントの設定とプロンプト</a>を参照してください。</td>
		</tr>
		<tr>
				<th scope="row">TinyCAD <code>.dsn</code>ファイルの読み込み／保存</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td>TinyCAD Webは、デスクトップ版との完全なファイル形式互換を目指しています。</td>
		</tr>
		<tr>
				<th scope="row">圧縮されたTinyCAD <code>.dzn</code>ファイルの読み込み／保存</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> いいえ</span></td>
				<td>シミュレーション設定と任意の結果を含むZIP形式の回路図ファイル。<a href="../Simulation/#dzn-simulation-drawings">シミュレーションファイル</a>を参照してください。</td>
		</tr>
		<tr>
				<th scope="row">プロジェクトフォルダー、ファイルパネル、ファイルタブ</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> いいえ</span></td>
				<td>ブラウザー版では、クラウドストレージ（Google Drive、Microsoft OneDrive、またはDropbox）が必要です。My Drive内、またはTinyCADのOneDrive／Dropboxアプリフォルダー内のフォルダーを直接選択します。デスクトップ版とWorkspaceでは、ローカルフォルダーを開けます。ローカルファイルをファイルパネルにドロップすると、プロジェクトにコピーできます。<a href="../Projects/">プロジェクト</a>を参照してください。</td>
		</tr>
		<tr>
				<th scope="row">プロジェクト固有のカスタムライブラリ</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> いいえ</span></td>
				<td>ブラウザー版では、クラウドストレージ（Google Drive、Microsoft OneDrive、またはDropbox）が必要です。プロジェクトモードでは、フォルダーごとにカスタムライブラリのリストが記憶されます。すべてのエディションで通常のカスタムライブラリも使用できます。</td>
		</tr>
		<tr>
				<th scope="row">Gitソース管理の統合</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> いいえ</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> いいえ</span></td>
				<td>Gitがインストールされている場合、プロジェクトモードで利用できます。<a href="../Project-Source-Control/">プロジェクトのソース管理</a>を参照してください。</td>
		</tr>
		<tr>
				<th scope="row">テキストボックス内のMarkdown書式</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> いいえ</span></td>
				<td>旧バージョンではプレーンテキストを使用します。<a href="../Text/#markdown-text-boxes">Markdownテキストボックス</a>を参照してください。</td>
		</tr>
		<tr>
				<th scope="row">インターフェース言語のサポート</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> いいえ</span></td>
				<td><a href="../Language-translation/">言語翻訳</a>を参照してください。</td>
		</tr>
		<tr>
				<th scope="row">TinyCADライブラリ <code>.tclib</code>ファイルの読み込み／編集</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td><a href="../Custom-symbol-libraries/">カスタムライブラリ</a>を参照してください。</td>
		</tr>
		<tr>
				<th scope="row">機器／モデルライブラリとサンプルブラウザーを同梱</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> いいえ</span></td>
				<td><a href="../Bundled-Libraries/">同梱ライブラリ</a>および<a href="../Bundled-Examples/">サンプル</a>を参照してください。</td>
		</tr>
		<tr>
				<th scope="row">TinyCAD.netからシンボルをインポート</th>
				<td><div class="feature-detail"><span class="feature-detail-title">組み込み検索</span><span class="feature-detail-copy">Webアプリで検索します。コピー＆ペーストも利用できます。</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">組み込み検索</span><span class="feature-detail-copy">デスクトップアプリで検索します。コピー＆ペーストも利用できます。</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">オンライン検索</span><span class="feature-detail-copy">TinyCAD.netで検索してから、デスクトップにコピー＆ペーストします。</span></div></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">KiCADからシンボルをインポート</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> いいえ</span></td>
				<td></td>
		</tr>
		<tr>
				<th scope="row">複数シートの回路図</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td></td>
		</tr>
			<tr>
				<th scope="row">ラベル</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td></td>
		</tr>
			<tr>
				<th scope="row">バス</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td></td>
		</tr>
		<tr>
				<th scope="row">図形と注釈</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td></td>
		</tr>
		<tr>
				<th scope="row">回路図内検索</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td></td>
		</tr>
		<tr>
				<th scope="row">デザインルールチェック</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td></td>
		</tr>
		<tr>
				<th scope="row">ネットリストを生成</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td></td>
		</tr>
		<tr>
				<th scope="row">複数の項目にスタイルを設定</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> いいえ</span></td>
				<td>Webアプリでは、複数の注釈項目を選択し、共通のスタイルと塗りつぶしを適用できます。</td>
		</tr>
		<tr>
				<th scope="row">ジャンクションの自動配置</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td></td>
		</tr>
		<tr>
				<th scope="row">元に戻す／やり直し</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td></td>
		</tr>

			<tr class="comparison-table-section">
				<th scope="rowgroup" colspan="5">出力と連携</th>
		</tr>
		<tr>
				<th scope="row">印刷</th>
				<td><div class="feature-detail"><span class="feature-detail-title">PDFエクスポート</span><span class="feature-detail-copy">ブラウザーまたは任意のPDFビューアーから印刷します。</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">直接印刷</span><span class="feature-detail-copy">オペレーティングシステムのプリンタードライバーを使用します。</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">直接印刷</span><span class="feature-detail-copy">オペレーティングシステムのプリンタードライバーを使用します。</span></div></td>
				<td></td>
		</tr>
		<tr>
				<th scope="row">画像にエクスポート</th>
				<td><div class="feature-detail"><span class="feature-detail-title">SVG</span><span class="feature-detail-copy">ブラウザーや最新の設計ツール向けのベクター出力。</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">SVG</span><span class="feature-detail-copy">ブラウザーや最新の設計ツール向けのベクター出力。</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">PNG</span><span class="feature-detail-copy">ラスター形式のエクスポート。</span></div></td>
				<td>無料のSVGからPNGへの変換ツールがオンラインで利用できます。</td>
		</tr>
		<tr>
				<th scope="row">PDFにエクスポート</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--partial"><span aria-hidden="true">!</span> 一部対応</span></td>
				<td>TinyCAD v3では「PDFに印刷」を使用します。</td>
		</tr>

			<tr class="comparison-table-section">
				<th scope="rowgroup" colspan="5">高度な機能</th>
		</tr>
		<tr>
				<th scope="row">アナログSPICEシミュレーションの統合</th>
				<td><div class="feature-detail"><span><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></span><span class="feature-detail-copy">WebAssembly ngspice</span></div></td>
				<td><div class="feature-detail"><span><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></span><span class="feature-detail-copy">ネイティブngspice</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> いいえ</span></td>
				<td><a href="../Simulation/">シミュレーションシート、グラフ、測定、検討</a>。</td>
		</tr>
		<tr>
				<th scope="row">イベント駆動型XSPICEシミュレーション</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> いいえ</span><sup><a href="#xspice-browser-note">1</a></sup></td>
				<td><div class="feature-detail"><span><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></span><span class="feature-detail-copy">同梱コードモデル</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> いいえ</span></td>
				<td></td>
		</tr>
		<tr>
				<th scope="row">仮想計測器のポップアウト</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> いいえ</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> いいえ</span></td>
				<td></td>
		</tr>
		<tr>
				<th scope="row">SPICEシミュレーションファイル出力</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td></td>
		</tr>
		<tr>
				<th scope="row">VHDLファイル出力</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td>デスクトップ版または接続済みクラウドプロバイダーで保存先を指定して保存します。ローカルファイル版のブラウザーエディションでは、出力をダウンロードします。<a href="../VHDL-output/">VHDL出力</a>を参照してください。</td>
		</tr>
		<tr>
				<th scope="row">複数ファイルの階層型回路図</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td>ブラウザー版では、クラウドストレージ（Google Drive、Microsoft OneDrive、またはDropbox）が必要です。v4では<a href="../Hierarchical-Designs/">プロジェクトモード</a>を使用します。v3では<a href="/v3/Using-multiple-sheet-schematics/#using-hierarchical-designs">従来の階層コマンド</a>を使用します。</td>
		</tr>
		<tr>
				<th scope="row">階層パネルと子設計ファイルの選択ツール</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> いいえ</span></td>
				<td>ブラウザー版では、クラウドストレージ（Google Drive、Microsoft OneDrive、またはDropbox）が必要です。プロジェクトモードで、リンクされた回路図を参照、検索、配置できます。</td>
		</tr>
		<tr>
				<th scope="row">同梱のステレオアンププロジェクト</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> いいえ</span></td>
				<td>ブラウザー版では、クラウドストレージ（Google Drive、Microsoft OneDrive、またはDropbox）が必要です。このサンプルでは、リンクされた3つの回路図を新しいプロジェクトフォルダーにコピーします。<a href="../Bundled-Examples/#stereo-transistor-headphone-amplifier-project">同梱サンプル</a>を参照してください。</td>
		</tr>

			<tr class="comparison-table-section">
				<th scope="rowgroup" colspan="5">プラットフォームとインストール</th>
		</tr>
		<tr>
				<th scope="row">Windowsのサポート</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> 完全</span></td>
				<td><div class="feature-detail"><span class="feature-detail-title">ネイティブアプリ</span><span class="feature-detail-copy">Windowsへのデスクトップ版のインストールに対応。</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> 完全</span></td>
				<td>Windowsでの推奨インストール方法：<a href="https://apps.microsoft.com/detail/9NZQ1M56NM3V">Microsoft Store</a>。</td>
		</tr>
		<tr>
				<th scope="row">Macのサポート</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> 完全</span></td>
				<td><div class="feature-detail"><span class="feature-detail-title">ネイティブアプリ</span><span class="feature-detail-copy">macOSのApp Storeから入手できます。</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--partial"><span aria-hidden="true">!</span> 一部対応</span></td>
				<td>TinyCAD v3はmacOS上でWine互換レイヤーに依存します。</td>
		</tr>
		<tr>
				<th scope="row">Linuxのサポート</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> 完全</span></td>
				<td><div class="feature-detail"><span class="feature-detail-title">デスクトップ版をインストール</span><span class="feature-detail-copy">Snapストアまたは.debパッケージから入手できます。</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--partial"><span aria-hidden="true">!</span> 一部対応</span></td>
				<td>TinyCAD v3はLinux上でWine互換レイヤーに依存します。</td>
		</tr>
		<tr>
				<th scope="row">Chrome OSのサポート</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> いいえ</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> いいえ</span></td>
				<td></td>
		</tr>
		<tr>
				<th scope="row">スマートフォン／タブレットのサポート</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--partial"><span aria-hidden="true">!</span> 一部対応</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> いいえ</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> いいえ</span></td>
				<td>ブラウザーで使用できますが、快適に作業するにはマウスまたはペンが必要です。</td>
		</tr>
		<tr>
				<th scope="row">インストールの要否</th>
				<td><div class="feature-detail"><span class="feature-detail-title">いいえ</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">はい</span><span class="feature-detail-copy">アプリストアまたはインストーラーパッケージ。</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">はい</span><span class="feature-detail-copy">インストーラーパッケージが必要です。</span></div></td>
				<td></td>
		</tr>
		</tbody>
	</table>
</div>

<p id="xspice-browser-note"><sup>1</sup> ブラウザー版では、以前に保存したXSPICEの結果を含む回路図を開いて閲覧できます。XSPICEの実行にはTinyCAD Desktopが必要です。</p>

- [リファレンス](../Reference/)に戻る
- [v4の目次](../CONTENTS/)に戻る
