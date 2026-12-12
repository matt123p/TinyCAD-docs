---
layout: default
---
# 機能の違い
{: #feature-differences}

このページでは、TinyCAD web とデスクトップ版の主な違いをまとめています。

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
			<caption>TinyCAD ブラウザー版、デスクトップアプリ、TinyCAD v3 の機能比較。</caption>
		<thead>
			<tr>
				<th scope="col">機能</th>
				<th scope="col">TinyCAD（ブラウザー）</th>
				<th scope="col">TinyCAD（アプリ）</th>
				<th scope="col">TinyCAD v3</th>
				<th scope="col">注記</th>
				</tr>
		</thead>
		<tbody>
			<tr class="comparison-table-section">
				<th scope="rowgroup" colspan="5">基本的な編集とライブラリ</th>
			</tr>
			<tr>
				<th scope="row">AIによるシンボル、ライブラリ、回路編集の支援</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> いいえ</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> いいえ</span></td>
				<td>デスクトップアプリのみ。AIアシスタント（チャットボット）はブラウザー版では利用できません。Chat から、APIキー、対象となる ChatGPT アカウント、またはローカルの Ollama を使用してAIプロバイダーに接続してください。<a href="../AI-Assistant/">AIアシスタントの設定とプロンプト</a>を参照してください。</td>
		</tr>
		<tr>
			<th scope="row">TinyCAD <code>.dsn</code>ファイルの読み込み／保存</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td>TinyCAD web は、デスクトップ版との完全なファイル形式互換を目指しています。</td>
		</tr>
		<tr>
				<th scope="row">圧縮された TinyCAD <code>.dzn</code>ファイルの読み込み／保存</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> いいえ</span></td>
				<td>シミュレーション設定と任意の結果を含む、ZIPベースの回路図ファイルです。<a href="../Simulation/#dzn-simulation-drawings">シミュレーションファイル</a>を参照してください。</td>
		</tr>
		<tr>
				<th scope="row">プロジェクトフォルダー、Files パネル、ファイルタブ</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> いいえ</span></td>
				<td>ブラウザーでは、クラウドストレージ（Google Drive、Microsoft OneDrive、または Dropbox）が必要です。My Drive 内、または TinyCAD の OneDrive／Dropbox アプリフォルダー内のフォルダーを直接選択してください。デスクトップ版と Workspace では、ローカルフォルダーを開けます。ローカルファイルを Files パネルにドロップすると、プロジェクトにコピーされます。<a href="../Projects/">プロジェクト</a>を参照してください。</td>
		</tr>
		<tr>
				<th scope="row">プロジェクト固有のカスタムライブラリ</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> いいえ</span></td>
				<td>ブラウザーでは、クラウドストレージ（Google Drive、Microsoft OneDrive、または Dropbox）が必要です。プロジェクトモードでは、フォルダーごとにカスタムライブラリの一覧が記憶されます。すべてのエディションで通常のカスタムライブラリも使用できます。</td>
		</tr>
		<tr>
				<th scope="row">Git ソース管理の統合</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> いいえ</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> いいえ</span></td>
				<td>Git がインストールされている場合、プロジェクトモードで利用できます。<a href="../Project-Source-Control/">プロジェクトのソース管理</a>を参照してください。</td>
		</tr>
		<tr>
			<th scope="row">テキストボックス内の Markdown 書式</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> いいえ</span></td>
				<td>以前のバージョンではプレーンテキストを使用します。<a href="../Text/#markdown-text-boxes">Markdown テキストボックス</a>を参照してください。</td>
		</tr>
		<tr>
			<th scope="row">インターフェース言語のサポート</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> いいえ</span></td>
				<td><a href="../Language-translation/">言語の翻訳</a>を参照してください。</td>
		</tr>
		<tr>
				<th scope="row">TinyCAD ライブラリ <code>.tclib</code>ファイルの読み込み／編集</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td><a href="../Custom-symbol-libraries/">カスタムライブラリ</a>を参照してください。</td>
		</tr>
		<tr>
			<th scope="row">同梱の機器／モデルライブラリとサンプルブラウザー</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> いいえ</span></td>
				<td><a href="../Bundled-Libraries/">同梱ライブラリ</a>と<a href="../Bundled-Examples/">サンプル</a>を参照してください。</td>
		</tr>
		<tr>
			<th scope="row">TinyCAD.net からシンボルをインポート</th>
				<td><div class="feature-detail"><span class="feature-detail-title">組み込み検索</span><span class="feature-detail-copy">Web アプリで検索します。コピーと貼り付けも使用できます。</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">組み込み検索</span><span class="feature-detail-copy">デスクトップアプリで検索します。コピーと貼り付けも使用できます。</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">オンライン検索</span><span class="feature-detail-copy">TinyCAD.net で検索し、デスクトップ版にコピーして貼り付けます。</span></div></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">KiCad からシンボルをインポート</th>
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
			<th scope="row">回路図の検索</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td></td>
		</tr>
		<tr>
			<th scope="row">設計ルールチェック</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> いいえ</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td>デスクトップ版では <a href="../Design-Rules-Check/">Tools → Check Design Rules</a> を使用します。TinyCAD Web では、<a href="../Netlist-Editor/">ネットリストを確認</a>してください。</td>
			</tr>
		<tr>
				<th scope="row">ネットリストの生成</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td></td>
		</tr>
		<tr>
				<th scope="row">複数項目へのスタイル設定</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> いいえ</span></td>
				<td>Web アプリでは、複数の注釈項目を選択し、共通のスタイルと塗りつぶしを適用できます。</td>
		</tr>
		<tr>
				<th scope="row">自動接続点配置</th>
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
				<td><div class="feature-detail"><span class="feature-detail-title">PDF エクスポート</span><span class="feature-detail-copy">ブラウザーまたは任意のPDFビューアーから印刷します。</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">直接印刷</span><span class="feature-detail-copy">オペレーティングシステムのプリンタードライバーを使用します。</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Direct printing</span><span class="feature-detail-copy">オペレーティングシステムのプリンタードライバーを使用します。</span></div></td>
				<td></td>
		</tr>
		<tr>
				<th scope="row">画像にエクスポート</th>
				<td><div class="feature-detail"><span class="feature-detail-title">SVG</span><span class="feature-detail-copy">ブラウザーや最新の設計ツール向けのベクター出力です。</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">SVG</span><span class="feature-detail-copy">ブラウザーや最新の設計ツール向けのベクター出力です。</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">PNG</span><span class="feature-detail-copy">ラスター形式でエクスポートします。</span></div></td>
				<td>無料のSVGからPNGへの変換ツールをオンラインで利用できます。</td>
		</tr>
		<tr>
				<th scope="row">PDF にエクスポート</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--partial"><span aria-hidden="true">!</span> 一部対応</span></td>
				<td>TinyCAD v3 では「PDF に印刷」を使用します。</td>
		</tr>

			<tr class="comparison-table-section">
				<th scope="rowgroup" colspan="5">高度な機能</th>
		</tr>
		<tr>
				<th scope="row">アナログ SPICE シミュレーションの統合</th>
				<td><div class="feature-detail"><span><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></span><span class="feature-detail-copy">WebAssembly ngspice</span></div></td>
				<td><div class="feature-detail"><span><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></span><span class="feature-detail-copy">ネイティブ ngspice</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> いいえ</span></td>
				<td><a href="../Simulation/">シミュレーションシート、グラフ、測定、解析</a>を参照してください。</td>
		</tr>
		<tr>
				<th scope="row">イベント駆動型 XSPICE シミュレーション</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> いいえ</span><sup><a href="#xspice-browser-note">1</a></sup></td>
				<td><div class="feature-detail"><span><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></span><span class="feature-detail-copy">同梱のコードモデル</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> いいえ</span></td>
				<td></td>
		</tr>
		<tr>
				<th scope="row">仮想計測器のポップアウト表示</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> いいえ</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> いいえ</span></td>
				<td></td>
		</tr>
		<tr>
				<th scope="row">SPICE シミュレーションファイル出力</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td></td>
		</tr>
		<tr>
				<th scope="row">VHDL ファイル出力</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td>デスクトップ版または接続済みのクラウドプロバイダーで保存先を選択します。ローカルファイル版のブラウザーでは、出力ファイルがダウンロードされます。<a href="../VHDL-output/">VHDL 出力</a>を参照してください。</td>
		</tr>
		<tr>
				<th scope="row">複数ファイルの階層回路図</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td>ブラウザーでは、クラウドストレージ（Google Drive、Microsoft OneDrive、または Dropbox）が必要です。v4 では <a href="../Hierarchical-Designs/">プロジェクトモード</a>を使用してください。v3 では <a href="/v3/Using-multiple-sheet-schematics/#using-hierarchical-designs">従来の階層コマンド</a>を使用してください。</td>
		</tr>
		<tr>
				<th scope="row">階層パネルと子設計ファイルの選択画面</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> いいえ</span></td>
				<td>ブラウザーでは、クラウドストレージ（Google Drive、Microsoft OneDrive、または Dropbox）が必要です。プロジェクトモードで、リンクされた回路図を参照、検索、配置できます。</td>
		</tr>
		<tr>
				<th scope="row">同梱のステレオアンププロジェクト</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> はい</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> いいえ</span></td>
				<td>ブラウザーでは、クラウドストレージ（Google Drive、Microsoft OneDrive、または Dropbox）が必要です。このサンプルは、リンクされた3つの回路図を新しいプロジェクトフォルダーにコピーします。<a href="../Bundled-Examples/#stereo-transistor-headphone-amplifier-project">同梱サンプル</a>を参照してください。</td>
		</tr>

			<tr class="comparison-table-section">
				<th scope="rowgroup" colspan="5">プラットフォームとインストール</th>
		</tr>
		<tr>
				<th scope="row">Windows のサポート</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> 完全対応</span></td>
				<td><div class="feature-detail"><span class="feature-detail-title">ネイティブアプリ</span><span class="feature-detail-copy">Windows ではデスクトップ版をインストールできます。</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> 完全対応</span></td>
				<td>Windows での推奨インストール方法：<a href="https://apps.microsoft.com/detail/9NZQ1M56NM3V">Microsoft Store</a>。</td>
		</tr>
		<tr>
				<th scope="row">Mac のサポート</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> 完全対応</span></td>
				<td><div class="feature-detail"><span class="feature-detail-title">ネイティブアプリ</span><span class="feature-detail-copy">macOS の App Store から入手できます。</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--partial"><span aria-hidden="true">!</span> 一部対応</span></td>
				<td>TinyCAD v3 は macOS 上で Wine の互換機能に依存します。</td>
		</tr>
		<tr>
				<th scope="row">Linux のサポート</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> 完全対応</span></td>
				<td><div class="feature-detail"><span class="feature-detail-title">デスクトップ版のインストール</span><span class="feature-detail-copy">Snap ストアまたは .dep パッケージから入手できます。</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--partial"><span aria-hidden="true">!</span> 一部対応</span></td>
				<td>TinyCAD v3 は Linux 上で Wine の互換機能に依存します。</td>
		</tr>
		<tr>
				<th scope="row">Chrome OS のサポート</th>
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
				<th scope="row">インストールの必要性</th>
				<td><div class="feature-detail"><span class="feature-detail-title">不要</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">必要</span><span class="feature-detail-copy">アプリストアまたはインストーラーパッケージを使用します。</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">必要</span><span class="feature-detail-copy">インストーラーパッケージが必要です。</span></div></td>
				<td></td>
		</tr>
		</tbody>
	</table>
</div>

<p id="xspice-browser-note"><sup>1</sup> ブラウザー版では、以前保存した XSPICE の結果を含む回路図を開いて閲覧できます。XSPICE の実行には TinyCAD Desktop が必要です。</p>
